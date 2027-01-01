create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  email text,
  google_id text,
  avatar_url text,
  birth_date date,
  google_email_verified_at timestamptz,
  google_email_verified_email text,
  role text not null default 'customer' check (role in ('customer', 'seller', 'founder', 'driver')),
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists google_id text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists birth_date date;
alter table public.profiles add column if not exists google_email_verified_at timestamptz;
alter table public.profiles add column if not exists google_email_verified_email text;

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('customer', 'seller', 'founder', 'driver'));

create table if not exists public.auth_activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  event_type text not null check (event_type in ('account_created', 'email_confirmed', 'phone_confirmed', 'sign_in')),
  identifier text not null,
  display_name text not null default '',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists auth_activity_log_created_idx
  on public.auth_activity_log (created_at desc);

create table if not exists public.google_email_otp_challenges (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  code_hash text,
  expires_at timestamptz not null,
  attempt_count smallint not null default 0 check (attempt_count between 0 and 5),
  sent_at timestamptz not null default now(),
  window_started_at timestamptz not null default now(),
  send_count smallint not null default 1 check (send_count between 1 and 5),
  created_at timestamptz not null default now()
);

alter table public.google_email_otp_challenges enable row level security;
revoke all on public.google_email_otp_challenges from anon, authenticated;

create or replace function public.current_app_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role
  from public.profiles p
  where p.id = (select auth.uid())
    and p.status = 'active'
    and p.birth_date <= (current_date - interval '15 years')::date
    and (
      not exists (
        select 1
        from auth.users u
        where u.id = p.id
          and (
            u.raw_app_meta_data ->> 'provider' = 'google'
            or (coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google')
          )
      )
      or (
        p.google_email_verified_at is not null
        and lower(p.google_email_verified_email) = lower(p.email)
      )
    )
    and (p.role <> 'founder' or (auth.jwt() ->> 'aal') = 'aal2')
$$;

create or replace function public.is_founder()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_app_role() = 'founder', false)
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_provider text := coalesce(new.raw_app_meta_data ->> 'provider', '');
  v_is_google boolean := v_provider = 'google'
    or (coalesce(new.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google');
  v_birth_date date;
begin
  if new.phone is not null and (new.phone !~ '^\+905[0-9]{9}$') then
    raise exception 'Only Turkish mobile phone numbers are allowed.';
  end if;
  if not v_is_google then
    v_birth_date := nullif(new.raw_user_meta_data ->> 'birth_date', '')::date;
    if v_birth_date is null then
      raise exception 'A birth date is required to create an account.';
    end if;
    if v_birth_date > (current_date - interval '15 years')::date then
      raise exception 'You must be at least 15 years old to create an account.';
    end if;
  end if;
  insert into public.profiles (id, display_name, birth_date)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''), v_birth_date)
  on conflict (id) do update
  set display_name = coalesce(nullif(excluded.display_name, ''), public.profiles.display_name),
      birth_date = coalesce(public.profiles.birth_date, excluded.birth_date);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.sync_auth_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_provider text := coalesce(new.raw_app_meta_data ->> 'provider', '');
  v_is_google boolean := v_provider = 'google'
    or (coalesce(new.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google');
  v_display_name text := coalesce(
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'name', ''),
    nullif(new.raw_user_meta_data ->> 'display_name', '')
  );
  v_google_id text;
  v_avatar_url text;
begin
  if v_is_google then
    v_google_id := coalesce(
      nullif(new.raw_user_meta_data ->> 'sub', ''),
      nullif(new.raw_user_meta_data ->> 'provider_id', '')
    );
    v_avatar_url := coalesce(
      nullif(new.raw_user_meta_data ->> 'avatar_url', ''),
      nullif(new.raw_user_meta_data ->> 'picture', '')
    );
  end if;

  insert into public.profiles (id, display_name, email, google_id, avatar_url)
  values (new.id, coalesce(v_display_name, ''), nullif(new.email, ''), v_google_id, v_avatar_url)
  on conflict (id) do update
  set display_name = coalesce(nullif(excluded.display_name, ''), public.profiles.display_name),
      email = coalesce(excluded.email, public.profiles.email),
      google_id = coalesce(excluded.google_id, public.profiles.google_id),
      avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
      google_email_verified_at = case
        when excluded.email is not null
          and lower(excluded.email) is distinct from lower(public.profiles.email)
          then null
        else public.profiles.google_email_verified_at
      end,
      google_email_verified_email = case
        when excluded.email is not null
          and lower(excluded.email) is distinct from lower(public.profiles.email)
          then null
        else public.profiles.google_email_verified_email
      end;
  return new;
end;
$$;

drop trigger if exists on_auth_user_profile_sync on auth.users;
create trigger on_auth_user_profile_sync
  after insert or update of email, raw_user_meta_data, raw_app_meta_data on auth.users
  for each row execute function public.sync_auth_user_profile();

insert into public.profiles (id, display_name, email, google_id, avatar_url)
select
  u.id,
  coalesce(
    nullif(u.raw_user_meta_data ->> 'full_name', ''),
    nullif(u.raw_user_meta_data ->> 'name', ''),
    nullif(u.raw_user_meta_data ->> 'display_name', ''),
    ''
  ),
  nullif(u.email, ''),
  case
    when u.raw_app_meta_data ->> 'provider' = 'google'
      or (coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google')
      then coalesce(
        nullif(u.raw_user_meta_data ->> 'sub', ''),
        nullif(u.raw_user_meta_data ->> 'provider_id', '')
      )
    else null
  end,
  case
    when u.raw_app_meta_data ->> 'provider' = 'google'
      or (coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google')
      then coalesce(
        nullif(u.raw_user_meta_data ->> 'avatar_url', ''),
        nullif(u.raw_user_meta_data ->> 'picture', '')
      )
    else null
  end
from auth.users u
on conflict (id) do nothing;

create or replace function public.complete_profile_birth_date(p_birth_date date)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Authentication is required.';
  end if;
  if p_birth_date is null or p_birth_date > current_date then
    raise exception 'Enter a valid birth date.';
  end if;
  if p_birth_date > (current_date - interval '15 years')::date then
    raise exception 'You must be at least 15 years old to complete registration.';
  end if;

  update public.profiles
  set birth_date = p_birth_date
  where id = v_user_id and (birth_date is null or birth_date = p_birth_date);
  if not found then
    if exists (select 1 from public.profiles where id = v_user_id) then
      raise exception 'The birth date cannot be changed after registration.';
    end if;
    raise exception 'The account profile does not exist.';
  end if;
end;
$$;

create or replace function public.issue_google_email_otp(
  p_user_id uuid,
  p_email text,
  p_code_hash text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_sent_at timestamptz;
  v_window_started_at timestamptz;
  v_send_count smallint;
begin
  if p_user_id is null
     or nullif(trim(p_email), '') is null
     or length(p_email) > 320
     or p_code_hash is null
     or p_code_hash !~ '^[a-f0-9]{64}$' then
    raise exception using errcode = 'P0001', message = 'invalid_otp_request';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text, 0));

  if not exists (
    select 1 from public.profiles
    where id = p_user_id
      and status = 'active'
      and birth_date <= (current_date - interval '15 years')::date
      and google_id is not null
      and lower(email) = lower(p_email)
  ) then
    raise exception using errcode = 'P0001', message = 'google_profile_not_eligible';
  end if;
  if exists (
    select 1 from public.profiles
    where id = p_user_id
      and google_email_verified_at is not null
      and lower(google_email_verified_email) = lower(p_email)
  ) then
    raise exception using errcode = 'P0001', message = 'google_email_already_verified';
  end if;

  select sent_at, window_started_at, send_count
  into v_sent_at, v_window_started_at, v_send_count
  from public.google_email_otp_challenges
  where user_id = p_user_id
  for update;

  if found then
    if v_sent_at > now() - interval '60 seconds' then
      raise exception using errcode = 'P0001', message = 'otp_cooldown';
    end if;
    if v_window_started_at > now() - interval '1 hour' then
      if v_send_count >= 5 then
        raise exception using errcode = 'P0001', message = 'otp_hourly_limit';
      end if;
      v_send_count := v_send_count + 1;
    else
      v_window_started_at := now();
      v_send_count := 1;
    end if;

    update public.google_email_otp_challenges
    set email = lower(trim(p_email)),
        code_hash = p_code_hash,
        expires_at = now() + interval '10 minutes',
        attempt_count = 0,
        sent_at = now(),
        window_started_at = v_window_started_at,
        send_count = v_send_count
    where user_id = p_user_id;
  else
    insert into public.google_email_otp_challenges
      (user_id, email, code_hash, expires_at, attempt_count, sent_at, window_started_at, send_count)
    values
      (p_user_id, lower(trim(p_email)), p_code_hash, now() + interval '10 minutes', 0, now(), now(), 1);
  end if;
end;
$$;

create or replace function public.verify_google_email_otp(
  p_user_id uuid,
  p_email text,
  p_code_hash text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text;
  v_code_hash text;
  v_expires_at timestamptz;
  v_attempt_count smallint;
begin
  if p_user_id is null or p_email is null or p_code_hash is null or p_code_hash !~ '^[a-f0-9]{64}$' then
    return false;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text, 0));
  select email, code_hash, expires_at, attempt_count
  into v_email, v_code_hash, v_expires_at, v_attempt_count
  from public.google_email_otp_challenges
  where user_id = p_user_id
  for update;

  if not found
     or v_code_hash is null
     or v_expires_at <= now()
     or v_attempt_count >= 5
     or lower(v_email) <> lower(p_email) then
    return false;
  end if;

  if v_code_hash <> p_code_hash then
    update public.google_email_otp_challenges
    set attempt_count = (v_attempt_count + 1)::smallint,
        code_hash = case when v_attempt_count + 1 >= 5 then null else code_hash end
    where user_id = p_user_id;
    return false;
  end if;

  update public.profiles
  set google_email_verified_at = now(),
      google_email_verified_email = lower(p_email)
  where id = p_user_id
    and status = 'active'
    and birth_date <= (current_date - interval '15 years')::date
    and google_id is not null
    and lower(email) = lower(p_email);
  if not found then
    return false;
  end if;

  update public.google_email_otp_challenges
  set code_hash = null, expires_at = now()
  where user_id = p_user_id;
  return true;
end;
$$;

drop function if exists public.invalidate_google_email_otp(uuid, text);

create or replace function public.invalidate_google_email_otp(p_user_id uuid, p_email text, p_code_hash text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.google_email_otp_challenges
  set code_hash = null, expires_at = now()
  where user_id = p_user_id and email = lower(p_email) and code_hash = p_code_hash
$$;

create or replace function public.handle_auth_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_identifier text;
  v_display_name text;
  v_event text;
begin
  v_identifier := coalesce(nullif(new.email, ''), nullif(new.phone, ''), '');
  v_display_name := coalesce(new.raw_user_meta_data ->> 'display_name', '');

  if tg_op = 'INSERT' then
    v_event := 'account_created';
  elsif new.phone_confirmed_at is distinct from old.phone_confirmed_at and new.phone_confirmed_at is not null then
    v_event := 'phone_confirmed';
  elsif new.email_confirmed_at is distinct from old.email_confirmed_at and new.email_confirmed_at is not null then
    v_event := 'email_confirmed';
  elsif new.last_sign_in_at is distinct from old.last_sign_in_at and new.last_sign_in_at is not null then
    v_event := 'sign_in';
  else
    return new;
  end if;

  insert into public.auth_activity_log
    (user_id, event_type, identifier, display_name, details)
  values (
    new.id,
    v_event,
    v_identifier,
    v_display_name,
    jsonb_build_object(
      'method', case when new.phone is not null then 'phone' else 'email' end,
      'phoneConfirmed', new.phone_confirmed_at is not null,
      'emailConfirmed', new.email_confirmed_at is not null,
      'confirmedAt', coalesce(new.phone_confirmed_at, new.email_confirmed_at)
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_activity on auth.users;
create trigger on_auth_activity
  after insert or update on auth.users
  for each row execute function public.handle_auth_activity();

create or replace function public.founder_export_auth_activity()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_agg(
    jsonb_build_object(
      'eventType', log.event_type,
      'identifier', log.identifier,
      'displayName', log.display_name,
      'details', log.details,
      'createdAt', log.created_at
    )
    order by log.created_at desc
  )
  from public.auth_activity_log log
  where public.is_founder();
$$;

create table if not exists public.platform_settings (
  id smallint primary key default 1 check (id = 1),
  area text not null default 'مرعش',
  delivery_fee numeric(10, 2) not null default 150 check (delivery_fee >= 0),
  extra_shop_fee numeric(10, 2) not null default 30 check (extra_shop_fee >= 0),
  updated_at timestamptz not null default now()
);

insert into public.platform_settings (id) values (1) on conflict (id) do nothing;

create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles (id) on delete set null,
  name text not null,
  category text not null,
  neighborhood text not null,
  emoji text not null default '🏪',
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint stores_coordinates_pair_check check ((latitude is null) = (longitude is null))
);

alter table public.stores add column if not exists latitude double precision check (latitude between -90 and 90);
alter table public.stores add column if not exists longitude double precision check (longitude between -180 and 180);
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.stores'::regclass and conname = 'stores_coordinates_pair_check'
  ) then
    alter table public.stores add constraint stores_coordinates_pair_check
      check ((latitude is null) = (longitude is null));
  end if;
end;
$$;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores (id) on delete cascade,
  name text not null,
  category text not null,
  unit text not null,
  price numeric(10, 2) not null check (price > 0),
  emoji text not null default '🛍️',
  image_url text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  name text not null,
  phone text not null,
  vehicle text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.drivers add column if not exists user_id uuid references public.profiles (id) on delete set null;
create unique index if not exists drivers_user_id_uidx on public.drivers (user_id) where user_id is not null;

create or replace function public.current_driver_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select d.id
  from public.drivers d
  where d.user_id = (select auth.uid())
    and d.active
    and public.current_app_role() = 'driver'
$$;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id),
  customer_name text not null,
  phone text not null,
  address text not null,
  delivery_latitude double precision check (delivery_latitude between -90 and 90),
  delivery_longitude double precision check (delivery_longitude between -180 and 180),
  delivery_fee numeric(10, 2) not null check (delivery_fee >= 0),
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'new'
    check (status in ('new', 'preparing', 'ready', 'assigned', 'accepted', 'picked', 'delivered', 'cancelled')),
  payment_method text not null default 'cash' check (payment_method = 'cash'),
  driver_id uuid references public.drivers (id) on delete set null,
  picked_store_ids uuid[] not null default '{}',
  cash_collected numeric(10, 2),
  created_at timestamptz not null default now(),
  delivered_at timestamptz,
  constraint orders_delivery_coordinates_pair_check
    check ((delivery_latitude is null) = (delivery_longitude is null))
);

alter table public.orders add column if not exists delivery_latitude double precision check (delivery_latitude between -90 and 90);
alter table public.orders add column if not exists delivery_longitude double precision check (delivery_longitude between -180 and 180);
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.orders'::regclass and conname = 'orders_delivery_coordinates_pair_check'
  ) then
    alter table public.orders add constraint orders_delivery_coordinates_pair_check
      check ((delivery_latitude is null) = (delivery_longitude is null));
  end if;
end;
$$;

create table if not exists public.order_tracking_updates (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  customer_id uuid references public.profiles (id) on delete cascade,
  driver_id uuid references public.drivers (id) on delete set null,
  status text not null check (status in ('new', 'preparing', 'ready', 'assigned', 'accepted', 'picked', 'delivered', 'cancelled')),
  updated_at timestamptz not null default now(),
  constraint order_tracking_updates_recipient_check
    check (customer_id is not null or driver_id is not null)
);
create index if not exists order_tracking_updates_customer_idx
  on public.order_tracking_updates (customer_id, updated_at desc) where customer_id is not null;
create index if not exists order_tracking_updates_driver_idx
  on public.order_tracking_updates (driver_id, updated_at desc) where driver_id is not null;
create index if not exists order_tracking_updates_order_idx
  on public.order_tracking_updates (order_id, updated_at desc);

create or replace function public.sync_order_tracking_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.order_tracking_updates (order_id, customer_id, driver_id, status)
  values (new.id, new.customer_id, new.driver_id, new.status);
  if tg_op = 'UPDATE' then
    if old.driver_id is not null and old.driver_id is distinct from new.driver_id then
      insert into public.order_tracking_updates (order_id, customer_id, driver_id, status)
      values (new.id, null, old.driver_id, new.status);
    end if;
  end if;
  delete from public.order_tracking_updates
  where updated_at < now() - interval '30 days';
  return new;
end;
$$;

drop trigger if exists sync_order_tracking_update on public.orders;
create trigger sync_order_tracking_update
  after insert or update of customer_id, driver_id, status on public.orders
  for each row execute function public.sync_order_tracking_update();

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  store_id uuid not null references public.stores (id),
  product_name text not null,
  store_name text not null,
  unit text not null,
  unit_price numeric(10, 2) not null check (unit_price > 0),
  quantity integer not null check (quantity between 1 and 99)
);

create table if not exists public.order_store_statuses (
  order_id uuid not null references public.orders (id) on delete cascade,
  store_id uuid not null references public.stores (id),
  status text not null default 'new' check (status in ('new', 'preparing', 'ready', 'cancelled')),
  updated_at timestamptz not null default now(),
  primary key (order_id, store_id)
);

create table if not exists public.seller_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  store_name text not null,
  category text not null,
  neighborhood text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create unique index if not exists one_pending_seller_application_per_user
  on public.seller_applications (user_id) where status = 'pending';

create table if not exists public.driver_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  full_name text not null,
  phone text not null,
  vehicle text not null check (vehicle in ('دراجة نارية', 'سيارة')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create unique index if not exists one_pending_driver_application_per_user
  on public.driver_applications (user_id) where status = 'pending';

create table if not exists public.driver_locations (
  driver_id uuid primary key references public.drivers (id) on delete cascade,
  order_id uuid not null references public.orders (id) on delete cascade,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  accuracy double precision check (accuracy is null or accuracy >= 0),
  recorded_at timestamptz not null default now()
);

create table if not exists public.driver_location_points (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references public.drivers (id) on delete cascade,
  order_id uuid not null references public.orders (id) on delete cascade,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  accuracy double precision check (accuracy is null or accuracy >= 0),
  recorded_at timestamptz not null default now()
);

create index if not exists driver_location_points_order_recorded_idx
  on public.driver_location_points (order_id, recorded_at);

create or replace function public.owns_store(p_store_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.stores
    where id = p_store_id
      and owner_id = (select auth.uid())
      and public.current_app_role() = 'seller'
  )
$$;

create or replace function public.is_order_customer(p_order_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.orders
    where id = p_order_id
      and customer_id = (select auth.uid())
      and public.current_app_role() = 'customer'
  )
$$;

create or replace function public.can_access_order(p_order_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.orders o
    where o.id = p_order_id
      and (
        public.is_order_customer(o.id)
        or public.is_founder()
        or (
          public.current_app_role() = 'seller'
          and exists (
            select 1
            from public.order_items oi
            join public.stores s on s.id = oi.store_id
            where oi.order_id = o.id and s.owner_id = (select auth.uid())
          )
        )
        or (
          public.current_app_role() = 'driver'
          and o.driver_id = public.current_driver_id()
        )
      )
  )
$$;

drop function if exists public.place_order(jsonb, text, text, text);
drop function if exists public.place_order(jsonb, text, text, text, double precision, double precision);

create or replace function public.place_order(
  p_items jsonb,
  p_customer_name text,
  p_phone text,
  p_address text,
  p_latitude double precision,
  p_longitude double precision
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order_id uuid := gen_random_uuid();
  v_subtotal numeric(10, 2);
  v_store_count integer;
  v_delivery_fee numeric(10, 2);
begin
  if (select auth.uid()) is null or public.current_app_role() is distinct from 'customer' then
    raise exception 'Only customer accounts can place orders.';
  end if;
  if p_items is null or jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'The cart must be an array of products.';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'The cart is empty.';
  end if;
  if length(trim(coalesce(p_customer_name, ''))) = 0
     or length(trim(coalesce(p_phone, ''))) = 0
     or length(trim(coalesce(p_address, ''))) = 0
     or length(p_customer_name) > 100
     or length(p_phone) > 50
     or length(p_address) > 500 then
    raise exception 'Recipient name, phone, and address are required.';
  end if;
  if p_latitude is null or p_longitude is null
     or p_latitude not between -90 and 90
     or p_longitude not between -180 and 180 then
    raise exception 'A valid delivery location is required.';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
    left join public.products p on p.id = i.product_id
    left join public.stores s on s.id = p.store_id
    where i.product_id is null or i.quantity is null or i.quantity not between 1 and 99
       or p.id is null or not p.active or s.id is null or not s.active
  ) then
    raise exception 'The cart contains an unavailable product or invalid quantity.';
  end if;
  if (
    select count(*) from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  ) <> (
    select count(distinct product_id) from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  ) then
    raise exception 'Duplicate products are not allowed in the cart.';
  end if;

  select sum(p.price * i.quantity), count(distinct p.store_id)
    into v_subtotal, v_store_count
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  join public.products p on p.id = i.product_id
  join public.stores s on s.id = p.store_id
  where p.active and s.active;

  select ps.delivery_fee + greatest(v_store_count - 1, 0) * ps.extra_shop_fee
    into v_delivery_fee
  from public.platform_settings ps where ps.id = 1;

  insert into public.orders (
    id, customer_id, customer_name, phone, address, delivery_latitude, delivery_longitude,
    delivery_fee, total, status, payment_method
  ) values (
    v_order_id, (select auth.uid()), trim(p_customer_name), trim(p_phone), trim(p_address),
    p_latitude, p_longitude,
    v_delivery_fee, v_subtotal + v_delivery_fee, 'new', 'cash'
  );

  insert into public.order_items (
    order_id, product_id, store_id, product_name, store_name, unit, unit_price, quantity
  )
  select v_order_id, p.id, p.store_id, p.name, s.name, p.unit, p.price, i.quantity
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  join public.products p on p.id = i.product_id
  join public.stores s on s.id = p.store_id;

  insert into public.order_store_statuses (order_id, store_id, status)
  select v_order_id, p.store_id, 'new'
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  join public.products p on p.id = i.product_id
  group by p.store_id;

  return v_order_id;
end;
$$;

create or replace function public.set_store_order_status(
  p_order_id uuid,
  p_store_id uuid,
  p_status text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_total integer;
  v_ready integer;
  v_has_preparing boolean;
begin
  if public.current_app_role() is distinct from 'seller'
     and public.current_app_role() is distinct from 'founder' then
    raise exception 'Only sellers and founders can update store orders.';
  end if;
  if public.current_app_role() = 'seller' and not public.owns_store(p_store_id) then
    raise exception 'You do not own this store.';
  end if;
  if p_status not in ('preparing', 'ready') then
    raise exception 'Invalid store order status.';
  end if;
  update public.order_store_statuses
    set status = p_status, updated_at = now()
    where order_id = p_order_id and store_id = p_store_id
      and status in ('new', 'preparing', 'ready');
  if not found then
    raise exception 'Store order not found or no longer available.';
  end if;

  select count(*), count(*) filter (where status = 'ready'),
         coalesce(bool_or(status = 'preparing'), false)
    into v_total, v_ready, v_has_preparing
  from public.order_store_statuses where order_id = p_order_id;

  update public.orders
  set status = case
    when status in ('assigned', 'accepted', 'picked', 'delivered', 'cancelled') then status
    when v_total > 0 and v_ready = v_total then 'ready'
    when v_has_preparing then 'preparing'
    else 'new'
  end
  where id = p_order_id;
end;
$$;

create or replace function public.founder_set_order_status(p_order_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  if p_status not in ('preparing', 'ready', 'cancelled') then
    raise exception 'Invalid order status.';
  end if;
  select * into v_order
  from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'Order not found or cannot be changed from its current state.';
  end if;
  if p_status = 'cancelled' then
    update public.orders
    set status = p_status, picked_store_ids = '{}'
    where id = p_order_id and status not in ('delivered', 'cancelled');
  else
    update public.orders set status = p_status
    where id = p_order_id and status in ('new', 'preparing', 'ready');
  end if;
  if not found then
    raise exception 'Order not found or cannot be changed from its current state.';
  end if;
  if p_status = 'cancelled' then
    delete from public.driver_locations where order_id = p_order_id;
  end if;
  update public.order_store_statuses
  set status = p_status, updated_at = now()
  where order_id = p_order_id;
end;
$$;

create or replace function public.review_seller_application(p_application_id uuid, p_approve boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_application public.seller_applications%rowtype;
  v_profile_role text;
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  select * into v_application
  from public.seller_applications
  where id = p_application_id and status = 'pending'
  for update;
  if not found then
    raise exception 'Application not found or already reviewed.';
  end if;

  update public.seller_applications
  set status = case when p_approve then 'approved' else 'rejected' end,
      reviewed_at = now()
  where id = p_application_id;

  if p_approve then
    select p.role into v_profile_role
    from public.profiles p
    where p.id = v_application.user_id and p.status = 'active'
    for update;
    if not found or v_profile_role is distinct from 'customer' then
      raise exception 'This account is no longer eligible for seller approval.';
    end if;
    update public.profiles set role = 'seller' where id = v_application.user_id;
    insert into public.stores (owner_id, name, category, neighborhood, active)
    values (v_application.user_id, v_application.store_name, v_application.category, v_application.neighborhood, true);
  end if;
end;
$$;

create or replace function public.review_driver_application(p_application_id uuid, p_approve boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_application public.driver_applications%rowtype;
  v_profile_role text;
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  select * into v_application
  from public.driver_applications
  where id = p_application_id and status = 'pending'
  for update;
  if not found then
    raise exception 'Application not found or already reviewed.';
  end if;

  if p_approve then
    select p.role into v_profile_role
    from public.profiles p
    where p.id = v_application.user_id and p.status = 'active'
    for update;
    if not found or v_profile_role is distinct from 'customer' then
      raise exception 'This account is no longer eligible for driver approval.';
    end if;
  end if;

  update public.driver_applications
  set status = case when p_approve then 'approved' else 'rejected' end,
      reviewed_at = now()
  where id = p_application_id;

  if p_approve then
    update public.profiles set role = 'driver' where id = v_application.user_id;
    insert into public.drivers (user_id, name, phone, vehicle, active)
    values (v_application.user_id, v_application.full_name, v_application.phone, v_application.vehicle, true);
  end if;
end;
$$;

create or replace function public.founder_set_driver_active(p_driver_id uuid, p_active boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  perform 1 from public.drivers where id = p_driver_id for update;
  if not found then
    raise exception 'Driver not found.';
  end if;
  if not p_active and exists (
    select 1 from public.orders
    where driver_id = p_driver_id and status in ('assigned', 'accepted', 'picked')
  ) then
    raise exception 'Complete or unassign the active delivery before disabling this driver.';
  end if;
  if p_active and not exists (
    select 1 from public.drivers d
    join public.profiles p on p.id = d.user_id
    where d.id = p_driver_id and p.role = 'driver' and p.status = 'active'
  ) then
    raise exception 'The driver account must be active before enabling deliveries.';
  end if;
  update public.drivers set active = p_active where id = p_driver_id;
end;
$$;

create or replace function public.founder_assign_order(p_order_id uuid, p_driver_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  perform 1
  from public.drivers d
  join public.profiles p on p.id = d.user_id
  where d.id = p_driver_id and d.active and p.role = 'driver' and p.status = 'active'
  for update;
  if not found then
    raise exception 'The selected driver is unavailable.';
  end if;
  if exists (
    select 1 from public.orders
    where driver_id = p_driver_id and id <> p_order_id
      and status in ('assigned', 'accepted', 'picked')
  ) then
    raise exception 'This driver already has an active delivery.';
  end if;
  if exists (
    select 1
    from public.order_items oi
    join public.stores s on s.id = oi.store_id
    where oi.order_id = p_order_id
      and (s.latitude is null or s.longitude is null)
  ) then
    raise exception 'Add map locations to every store in this order before assigning a driver.';
  end if;
  update public.orders
  set driver_id = p_driver_id, status = 'assigned', picked_store_ids = '{}'
  where id = p_order_id and status = 'ready'
    and delivery_latitude is not null and delivery_longitude is not null;
  if not found then
    raise exception 'The order is not ready or has no delivery location.';
  end if;
  delete from public.driver_locations where driver_id = p_driver_id;
end;
$$;

create or replace function public.driver_order_destinations()
returns table (order_id uuid, address text, latitude double precision, longitude double precision)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_driver_id uuid := public.current_driver_id();
begin
  if v_driver_id is null then
    raise exception 'An active driver account is required.';
  end if;
  return query
    select o.id, o.address, o.delivery_latitude, o.delivery_longitude
    from public.orders o
    where o.driver_id = v_driver_id
      and o.status in ('assigned', 'accepted', 'picked');
end;
$$;

create or replace function public.customer_order_destinations()
returns table (order_id uuid, address text, latitude double precision, longitude double precision)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.current_app_role() is distinct from 'customer' then
    raise exception 'Customer access is required.';
  end if;
  return query
    select o.id, o.address, o.delivery_latitude, o.delivery_longitude
    from public.orders o
    where o.customer_id = (select auth.uid());
end;
$$;

create or replace function public.driver_update_location(
  p_order_id uuid,
  p_latitude double precision,
  p_longitude double precision,
  p_accuracy double precision
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_driver_id uuid := public.current_driver_id();
begin
  if v_driver_id is null then
    raise exception 'An active driver account is required.';
  end if;
  if p_latitude is null or p_longitude is null
     or p_latitude not between -90 and 90
     or p_longitude not between -180 and 180
     or (p_accuracy is not null and p_accuracy < 0) then
    raise exception 'Invalid location coordinates.';
  end if;
  if not exists (
    select 1 from public.orders
    where id = p_order_id and driver_id = v_driver_id
      and status in ('assigned', 'accepted', 'picked')
  ) then
    raise exception 'This delivery is not active for the signed-in driver.';
  end if;

  insert into public.driver_locations (driver_id, order_id, latitude, longitude, accuracy, recorded_at)
  values (v_driver_id, p_order_id, p_latitude, p_longitude, p_accuracy, now())
  on conflict (driver_id) do update
    set order_id = excluded.order_id,
        latitude = excluded.latitude,
        longitude = excluded.longitude,
        accuracy = excluded.accuracy,
        recorded_at = excluded.recorded_at;

  insert into public.driver_location_points (driver_id, order_id, latitude, longitude, accuracy)
  values (v_driver_id, p_order_id, p_latitude, p_longitude, p_accuracy);

  delete from public.driver_location_points
  where recorded_at < now() - interval '30 days';
end;
$$;

create or replace function public.driver_record_order_event(
  p_order_id uuid,
  p_event text,
  p_store_id uuid default null,
  p_cash_collected numeric default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_driver_id uuid := public.current_driver_id();
  v_store_count integer;
begin
  if v_driver_id is null then
    raise exception 'An active driver account is required.';
  end if;
  select * into v_order
  from public.orders
  where id = p_order_id and driver_id = v_driver_id
  for update;
  if not found then
    raise exception 'Delivery not found for this driver.';
  end if;

  if p_event = 'accept' and v_order.status = 'assigned' then
    update public.orders set status = 'accepted', picked_store_ids = '{}' where id = p_order_id;
  elsif p_event = 'pickup' and v_order.status in ('accepted', 'picked') and p_store_id is not null then
    if not exists (select 1 from public.order_items where order_id = p_order_id and store_id = p_store_id) then
      raise exception 'This store is not part of the delivery.';
    end if;
    update public.orders
    set picked_store_ids = array(select distinct unnest(picked_store_ids || p_store_id))
    where id = p_order_id;
    select count(distinct store_id) into v_store_count
    from public.order_items where order_id = p_order_id;
    if (select cardinality(picked_store_ids) from public.orders where id = p_order_id) >= v_store_count then
      update public.orders set status = 'picked' where id = p_order_id;
    end if;
  elsif p_event = 'deliver' and v_order.status = 'picked'
        and p_cash_collected = v_order.total then
    update public.orders
    set status = 'delivered', cash_collected = p_cash_collected, delivered_at = now()
    where id = p_order_id;
    delete from public.driver_locations where driver_id = v_driver_id and order_id = p_order_id;
  else
    raise exception 'This driver action is not valid for the current order.';
  end if;
end;
$$;

create or replace function public.founder_set_store_active(p_store_id uuid, p_active boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  update public.stores set active = p_active where id = p_store_id;
  if not found then
    raise exception 'Store not found.';
  end if;
end;
$$;

create or replace function public.founder_record_driver_event(
  p_order_id uuid,
  p_event text,
  p_store_id uuid default null,
  p_cash_collected numeric default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_store_count integer;
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'Order not found.';
  end if;

  if p_event = 'accept' and v_order.status = 'assigned' then
    update public.orders set status = 'accepted', picked_store_ids = '{}' where id = p_order_id;
  elsif p_event = 'pickup' and v_order.status = 'accepted' and p_store_id is not null then
    if not exists (select 1 from public.order_items where order_id = p_order_id and store_id = p_store_id) then
      raise exception 'This store is not part of the order.';
    end if;
    update public.orders
    set picked_store_ids = array(select distinct unnest(picked_store_ids || p_store_id))
    where id = p_order_id;
    select count(distinct store_id) into v_store_count
    from public.order_items where order_id = p_order_id;
    if (select cardinality(picked_store_ids) from public.orders where id = p_order_id) >= v_store_count then
      update public.orders set status = 'picked' where id = p_order_id;
    end if;
  elsif p_event = 'deliver' and v_order.status = 'picked'
        and p_cash_collected = v_order.total then
    update public.orders
    set status = 'delivered', cash_collected = p_cash_collected, delivered_at = now()
    where id = p_order_id;
    delete from public.driver_locations
    where driver_id = v_order.driver_id and order_id = p_order_id;
  elsif p_event = 'unassign' and v_order.status = 'assigned' then
    update public.orders set status = 'ready', driver_id = null, picked_store_ids = '{}' where id = p_order_id;
    delete from public.driver_locations
    where driver_id = v_order.driver_id and order_id = p_order_id;
  else
    raise exception 'This driver action is not valid for the current order.';
  end if;
end;
$$;

create or replace function public.founder_update_settings(
  p_area text,
  p_delivery_fee numeric,
  p_extra_shop_fee numeric
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  if length(trim(coalesce(p_area, ''))) = 0 or p_delivery_fee < 0 or p_extra_shop_fee < 0 then
    raise exception 'Invalid platform settings.';
  end if;
  update public.platform_settings
  set area = trim(p_area), delivery_fee = p_delivery_fee,
      extra_shop_fee = p_extra_shop_fee, updated_at = now()
  where id = 1;
end;
$$;

create or replace function public.founder_order_addresses()
returns table (order_id uuid, address text, latitude double precision, longitude double precision)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_founder() then
    raise exception 'Founder access is required.';
  end if;
  return query
    select o.id, o.address, o.delivery_latitude, o.delivery_longitude
    from public.orders o;
end;
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_platform_settings_updated_at on public.platform_settings;
create trigger set_platform_settings_updated_at before update on public.platform_settings
for each row execute function public.set_updated_at();

create index if not exists stores_owner_id_idx on public.stores (owner_id);
create index if not exists products_store_active_idx on public.products (store_id, active);
create index if not exists orders_customer_created_idx on public.orders (customer_id, created_at desc);
create index if not exists order_items_order_store_idx on public.order_items (order_id, store_id);
create index if not exists seller_applications_status_created_idx on public.seller_applications (status, created_at);

alter table public.profiles enable row level security;
alter table public.auth_activity_log enable row level security;
alter table public.platform_settings enable row level security;
alter table public.stores enable row level security;
alter table public.products enable row level security;
alter table public.drivers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_store_statuses enable row level security;
alter table public.seller_applications enable row level security;
alter table public.driver_applications enable row level security;
alter table public.driver_locations enable row level security;
alter table public.driver_location_points enable row level security;
alter table public.order_tracking_updates enable row level security;

drop policy if exists profiles_read_own_or_founder on public.profiles;
create policy profiles_read_own_or_founder on public.profiles
for select to authenticated
using (id = (select auth.uid()) or public.is_founder());

drop policy if exists auth_activity_log_founder_only on public.auth_activity_log;
create policy auth_activity_log_founder_only on public.auth_activity_log
for select to authenticated
using (public.is_founder());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

drop policy if exists settings_read_authenticated on public.platform_settings;
create policy settings_read_authenticated on public.platform_settings
for select to authenticated using (true);

drop policy if exists settings_update_founder on public.platform_settings;
create policy settings_update_founder on public.platform_settings
for update to authenticated using (public.is_founder()) with check (public.is_founder());

drop policy if exists stores_read_active_or_owned on public.stores;
create policy stores_read_active_or_owned on public.stores
for select to authenticated
using (
  active
  or (public.current_app_role() = 'seller' and owner_id = (select auth.uid()))
  or public.is_founder()
  or (
    public.current_app_role() = 'driver'
    and exists (
      select 1
      from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where oi.store_id = stores.id
        and o.driver_id = public.current_driver_id()
        and o.status in ('assigned', 'accepted', 'picked')
    )
  )
);

drop policy if exists stores_insert_founder on public.stores;
create policy stores_insert_founder on public.stores
for insert to authenticated with check (public.is_founder());

drop policy if exists stores_update_founder_or_owner on public.stores;
create policy stores_update_founder_or_owner on public.stores
for update to authenticated
using (
  public.is_founder()
  or (public.current_app_role() = 'seller' and owner_id = (select auth.uid()))
)
with check (
  public.is_founder()
  or (public.current_app_role() = 'seller' and owner_id = (select auth.uid()))
);

drop policy if exists stores_delete_founder on public.stores;
create policy stores_delete_founder on public.stores
for delete to authenticated using (public.is_founder());

drop policy if exists products_read_active_or_owned on public.products;
create policy products_read_active_or_owned on public.products
for select to authenticated
using (
  active or public.is_founder()
  or exists (
    select 1 from public.stores s
    where s.id = store_id and s.owner_id = (select auth.uid())
      and public.current_app_role() = 'seller'
  )
);

drop policy if exists products_insert_owner_or_founder on public.products;
create policy products_insert_owner_or_founder on public.products
for insert to authenticated
with check (public.is_founder() or public.owns_store(store_id));

drop policy if exists products_update_owner_or_founder on public.products;
create policy products_update_owner_or_founder on public.products
for update to authenticated
using (public.is_founder() or public.owns_store(store_id))
with check (public.is_founder() or public.owns_store(store_id));

drop policy if exists products_delete_owner_or_founder on public.products;
create policy products_delete_owner_or_founder on public.products
for delete to authenticated
using (public.is_founder() or public.owns_store(store_id));

drop policy if exists drivers_founder_all on public.drivers;
drop policy if exists drivers_read_owner_or_founder on public.drivers;
create policy drivers_read_owner_or_founder on public.drivers
for select to authenticated
using (public.is_founder() or user_id = (select auth.uid()));

drop policy if exists drivers_write_founder on public.drivers;
create policy drivers_write_founder on public.drivers
for all to authenticated
using (public.is_founder()) with check (public.is_founder());

drop policy if exists orders_read_participant on public.orders;
create policy orders_read_participant on public.orders
for select to authenticated using (public.can_access_order(id));

drop policy if exists orders_update_founder on public.orders;
create policy orders_update_founder on public.orders
for update to authenticated
using (public.is_founder()) with check (public.is_founder());

drop policy if exists order_items_read_participant on public.order_items;
create policy order_items_read_participant on public.order_items
for select to authenticated
using (
  public.is_order_customer(order_id)
  or public.is_founder()
  or (public.current_app_role() = 'seller' and public.owns_store(store_id))
  or (public.current_app_role() = 'driver' and public.can_access_order(order_id))
);

drop policy if exists order_statuses_read_participant on public.order_store_statuses;
create policy order_statuses_read_participant on public.order_store_statuses
for select to authenticated
using (
  public.is_order_customer(order_id)
  or public.is_founder()
  or (public.current_app_role() = 'seller' and public.owns_store(store_id))
  or (public.current_app_role() = 'driver' and public.can_access_order(order_id))
);

drop policy if exists applications_read_owner_or_founder on public.seller_applications;
create policy applications_read_owner_or_founder on public.seller_applications
for select to authenticated
using (user_id = (select auth.uid()) or public.is_founder());

drop policy if exists applications_insert_customer on public.seller_applications;
create policy applications_insert_customer on public.seller_applications
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and public.current_app_role() = 'customer'
  and status = 'pending'
);

drop policy if exists applications_update_founder on public.seller_applications;
create policy applications_update_founder on public.seller_applications
for update to authenticated
using (public.is_founder()) with check (public.is_founder());

drop policy if exists driver_applications_read_owner_or_founder on public.driver_applications;
create policy driver_applications_read_owner_or_founder on public.driver_applications
for select to authenticated
using (user_id = (select auth.uid()) or public.is_founder());

drop policy if exists driver_applications_insert_customer on public.driver_applications;
create policy driver_applications_insert_customer on public.driver_applications
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and public.current_app_role() = 'customer'
  and status = 'pending'
);

drop policy if exists driver_applications_update_founder on public.driver_applications;
create policy driver_applications_update_founder on public.driver_applications
for update to authenticated
using (public.is_founder()) with check (public.is_founder());

drop policy if exists driver_locations_read_participant on public.driver_locations;
create policy driver_locations_read_participant on public.driver_locations
for select to authenticated
using (
  public.is_founder()
  or driver_id = public.current_driver_id()
  or exists (
    select 1 from public.orders o
    where o.id = order_id and o.driver_id = driver_locations.driver_id
      and o.customer_id = (select auth.uid())
      and o.status in ('assigned', 'accepted', 'picked')
  )
);

drop policy if exists driver_location_points_read_participant on public.driver_location_points;
create policy driver_location_points_read_participant on public.driver_location_points
for select to authenticated
using (
  public.is_founder()
  or driver_id = public.current_driver_id()
  or exists (
    select 1 from public.orders o
    where o.id = order_id and o.driver_id = driver_location_points.driver_id
      and o.customer_id = (select auth.uid())
      and o.status in ('assigned', 'accepted', 'picked')
  )
);

drop policy if exists order_tracking_updates_read_participant on public.order_tracking_updates;
create policy order_tracking_updates_read_participant on public.order_tracking_updates
for select to authenticated
using (
  public.is_founder()
  or customer_id = (select auth.uid())
  or driver_id = public.current_driver_id()
);

revoke all on public.profiles, public.platform_settings, public.stores, public.products,
  public.drivers, public.orders, public.order_items, public.order_store_statuses,
  public.auth_activity_log,
  public.seller_applications, public.driver_applications,
  public.driver_locations, public.driver_location_points, public.order_tracking_updates from anon, authenticated;

revoke select on public.orders from authenticated;
revoke select (address) on public.orders from authenticated;

grant select on public.profiles, public.platform_settings, public.stores, public.products,
  public.order_items, public.order_store_statuses, public.seller_applications,
  public.driver_applications, public.driver_locations, public.driver_location_points,
  public.order_tracking_updates
  to authenticated;
grant select (
  id, customer_id, customer_name, phone, delivery_fee, total, status,
  payment_method, driver_id, picked_store_ids, cash_collected,
  created_at, delivered_at
) on public.orders to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant update (area, delivery_fee, extra_shop_fee) on public.platform_settings to authenticated;
grant insert, delete on public.stores to authenticated;
grant update (name, category, neighborhood, emoji, active, latitude, longitude) on public.stores to authenticated;
grant insert, update, delete on public.products to authenticated;
grant select, insert on public.drivers to authenticated;
grant update (status, driver_id, picked_store_ids, cash_collected, delivered_at) on public.orders to authenticated;
grant insert on public.seller_applications to authenticated;
grant update (status, reviewed_at) on public.seller_applications to authenticated;
grant insert on public.driver_applications to authenticated;
grant update (status, reviewed_at) on public.driver_applications to authenticated;

revoke all on function public.current_app_role() from public, anon;
revoke all on function public.is_founder() from public, anon;
revoke all on function public.current_driver_id() from public, anon;
revoke all on function public.owns_store(uuid) from public, anon;
revoke all on function public.is_order_customer(uuid) from public, anon;
revoke all on function public.can_access_order(uuid) from public, anon;
revoke all on function public.place_order(jsonb, text, text, text, double precision, double precision) from public, anon;
revoke all on function public.founder_export_auth_activity() from public, anon;
revoke all on function public.set_store_order_status(uuid, uuid, text) from public, anon;
revoke all on function public.founder_set_order_status(uuid, text) from public, anon;
revoke all on function public.review_seller_application(uuid, boolean) from public, anon;
revoke all on function public.review_driver_application(uuid, boolean) from public, anon;
revoke all on function public.founder_set_driver_active(uuid, boolean) from public, anon;
revoke all on function public.founder_assign_order(uuid, uuid) from public, anon;
revoke all on function public.driver_order_destinations() from public, anon;
revoke all on function public.customer_order_destinations() from public, anon;
revoke all on function public.driver_update_location(uuid, double precision, double precision, double precision) from public, anon;
revoke all on function public.driver_record_order_event(uuid, text, uuid, numeric) from public, anon;
revoke all on function public.founder_set_store_active(uuid, boolean) from public, anon;
revoke all on function public.founder_record_driver_event(uuid, text, uuid, numeric) from public, anon;
revoke all on function public.founder_update_settings(text, numeric, numeric) from public, anon;
revoke all on function public.founder_order_addresses() from public, anon;
revoke all on function public.sync_order_tracking_update() from public, anon, authenticated;
revoke all on function public.sync_auth_user_profile() from public, anon, authenticated;
revoke all on function public.complete_profile_birth_date(date) from public, anon;
revoke all on function public.issue_google_email_otp(uuid, text, text) from public, anon, authenticated;
revoke all on function public.verify_google_email_otp(uuid, text, text) from public, anon, authenticated;
revoke all on function public.invalidate_google_email_otp(uuid, text, text) from public, anon, authenticated;

grant execute on function public.current_app_role() to authenticated;
grant execute on function public.complete_profile_birth_date(date) to authenticated;
grant execute on function public.issue_google_email_otp(uuid, text, text) to service_role;
grant execute on function public.verify_google_email_otp(uuid, text, text) to service_role;
grant execute on function public.invalidate_google_email_otp(uuid, text, text) to service_role;
grant execute on function public.is_founder() to authenticated;
grant execute on function public.current_driver_id() to authenticated;
grant execute on function public.owns_store(uuid) to authenticated;
grant execute on function public.is_order_customer(uuid) to authenticated;
grant execute on function public.can_access_order(uuid) to authenticated;
grant execute on function public.place_order(jsonb, text, text, text, double precision, double precision) to authenticated;
grant execute on function public.founder_export_auth_activity() to authenticated;
grant execute on function public.set_store_order_status(uuid, uuid, text) to authenticated;
grant execute on function public.founder_set_order_status(uuid, text) to authenticated;
grant execute on function public.review_seller_application(uuid, boolean) to authenticated;
grant execute on function public.review_driver_application(uuid, boolean) to authenticated;
grant execute on function public.founder_set_driver_active(uuid, boolean) to authenticated;
grant execute on function public.founder_assign_order(uuid, uuid) to authenticated;
grant execute on function public.driver_order_destinations() to authenticated;
grant execute on function public.customer_order_destinations() to authenticated;
grant execute on function public.driver_update_location(uuid, double precision, double precision, double precision) to authenticated;
grant execute on function public.driver_record_order_event(uuid, text, uuid, numeric) to authenticated;
grant execute on function public.founder_set_store_active(uuid, boolean) to authenticated;
grant execute on function public.founder_record_driver_event(uuid, text, uuid, numeric) to authenticated;
grant execute on function public.founder_update_settings(text, numeric, numeric) to authenticated;
grant execute on function public.founder_order_addresses() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('aura-products', 'aura-products', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public, file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists aura_product_images_public_read on storage.objects;
create policy aura_product_images_public_read on storage.objects
for select to public using (bucket_id = 'aura-products');

drop policy if exists aura_product_images_owner_insert on storage.objects;
create policy aura_product_images_owner_insert on storage.objects
for insert to authenticated
with check (
  bucket_id = 'aura-products'
  and (
    public.is_founder()
    or public.owns_store(((storage.foldername(name))[1])::uuid)
  )
);

drop policy if exists aura_product_images_owner_update on storage.objects;
create policy aura_product_images_owner_update on storage.objects
for update to authenticated
using (
  bucket_id = 'aura-products'
  and (
    public.is_founder()
    or public.owns_store(((storage.foldername(name))[1])::uuid)
  )
)
with check (
  bucket_id = 'aura-products'
  and (
    public.is_founder()
    or public.owns_store(((storage.foldername(name))[1])::uuid)
  )
);

drop policy if exists aura_product_images_owner_delete on storage.objects;
create policy aura_product_images_owner_delete on storage.objects
for delete to authenticated
using (
  bucket_id = 'aura-products'
  and (
    public.is_founder()
    or public.owns_store(((storage.foldername(name))[1])::uuid)
  )
);

do $$
begin
  if exists (
    select 1 from pg_publication
    where pubname = 'supabase_realtime' and not puballtables
  ) then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'order_tracking_updates'
    ) then
      alter publication supabase_realtime add table public.order_tracking_updates;
    end if;
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'driver_locations'
    ) then
      alter publication supabase_realtime add table public.driver_locations;
    end if;
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'driver_location_points'
    ) then
      alter publication supabase_realtime add table public.driver_location_points;
    end if;
  end if;
end;
$$;
