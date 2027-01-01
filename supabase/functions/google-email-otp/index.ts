import { createClient } from "npm:@supabase/supabase-js@2";

const renderOrigin = "https://aura-market-j8fs.onrender.com";
const allowedOrigins = new Set([
  renderOrigin,
  "http://localhost:8000",
  "http://127.0.0.1:8000",
  "http://localhost:8100",
  "http://127.0.0.1:8100"
]);

function responseHeaders(origin: string | null): Headers {
  return new Headers({
    "Access-Control-Allow-Origin": origin || renderOrigin,
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
    "Vary": "Origin"
  });
}

function jsonResponse(body: Record<string, unknown>, status: number, headers: Headers): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

function generateOtp(): string {
  const range = 0x1_0000_0000;
  const limit = Math.floor(range / 1_000_000) * 1_000_000;
  const values = new Uint32Array(1);
  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);
  return String(values[0] % 1_000_000).padStart(6, "0");
}

async function hashOtp(secret: string, userId: string, email: string, code: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${userId}:${email}:${code}`)
  );
  return Array.from(new Uint8Array(signature), value => value.toString(16).padStart(2, "0")).join("");
}

async function handleRequest(request: Request, origin: string | null, headers: Headers): Promise<Response> {
  if (origin && !allowedOrigins.has(origin)) {
    return jsonResponse({ error: "origin_not_allowed" }, 403, headers);
  }
  if (request.method === "OPTIONS") return new Response("ok", { headers });
  if (request.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405, headers);

  const authorization = request.headers.get("Authorization");
  const accessToken = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!authorization || !accessToken) {
    return jsonResponse({ error: "authentication_required" }, 401, headers);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const hmacSecret = Deno.env.get("OTP_HMAC_SECRET");
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !hmacSecret || new TextEncoder().encode(hmacSecret).length < 32) {
    console.error("Google email OTP server configuration is incomplete.");
    return jsonResponse({ error: "verification_service_unavailable" }, 503, headers);
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: { headers: { Authorization: authorization } }
  });
  const { data: { user }, error: userError } = await userClient.auth.getUser(accessToken);
  if (userError || !user) return jsonResponse({ error: "authentication_required" }, 401, headers);

  const appProviders = user.app_metadata?.providers;
  const hasGoogleIdentity = user.app_metadata?.provider === "google"
    || (Array.isArray(appProviders) && appProviders.includes("google"))
    || (Array.isArray(user.identities) && user.identities.some(identity => identity.provider === "google"));
  const email = user.email?.trim().toLowerCase();
  if (!hasGoogleIdentity || !email || !user.email_confirmed_at) {
    return jsonResponse({ error: "google_email_not_verified" }, 403, headers);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_request" }, 400, headers);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ error: "invalid_request" }, 400, headers);
  }
  const action = (payload as Record<string, unknown>).action;
  if (action !== "send" && action !== "verify") {
    return jsonResponse({ error: "invalid_action" }, 400, headers);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  if (action === "send") {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("GOOGLE_OTP_FROM_EMAIL");
    if (!resendApiKey || !fromEmail) {
      return jsonResponse({ error: "email_delivery_not_configured" }, 503, headers);
    }

    const code = generateOtp();
    const codeHash = await hashOtp(hmacSecret, user.id, email, code);
    const { error: issueError } = await adminClient.rpc("issue_google_email_otp", {
      p_user_id: user.id,
      p_email: email,
      p_code_hash: codeHash
    });
    if (issueError) {
      if (issueError.message === "otp_cooldown") {
        return jsonResponse({ error: "otp_cooldown" }, 429, headers);
      }
      if (issueError.message === "otp_hourly_limit") {
        return jsonResponse({ error: "otp_hourly_limit" }, 429, headers);
      }
      if (issueError.message === "google_email_already_verified") {
        return jsonResponse({ error: "google_email_already_verified" }, 409, headers);
      }
      if (issueError.message === "google_profile_not_eligible") {
        return jsonResponse({ error: "google_profile_not_eligible" }, 403, headers);
      }
      console.error("Could not store Google email OTP:", issueError.message);
      return jsonResponse({ error: "verification_service_unavailable" }, 500, headers);
    }

    let emailResponse: Response;
    try {
      emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: "رمز تأكيد بريد AURA",
          text: `رمز التحقق الخاص بك هو ${code}. صالح لمدة 10 دقائق. لا تشارك هذا الرمز مع أي شخص.`,
          html: `<div dir="rtl" style="font-family:Arial,sans-serif"><h2>تأكيد بريد AURA</h2><p>رمز التحقق:</p><p style="font-size:28px;font-weight:700;letter-spacing:6px">${code}</p><p>الرمز صالح لمدة 10 دقائق. لا تشاركه مع أي شخص.</p></div>`
        })
      });
    } catch (error) {
      const { error: invalidationError } = await adminClient.rpc("invalidate_google_email_otp", {
        p_user_id: user.id,
        p_email: email,
        p_code_hash: codeHash
      });
      if (invalidationError) console.error("Could not invalidate undelivered OTP:", invalidationError.message);
      console.error("Google OTP email provider request failed:", error instanceof Error ? error.message : "unknown error");
      return jsonResponse({ error: "email_delivery_failed" }, 502, headers);
    }

    if (!emailResponse.ok) {
      const { error: invalidationError } = await adminClient.rpc("invalidate_google_email_otp", {
        p_user_id: user.id,
        p_email: email,
        p_code_hash: codeHash
      });
      if (invalidationError) console.error("Could not invalidate undelivered OTP:", invalidationError.message);
      console.error("Google OTP email provider returned status:", emailResponse.status);
      return jsonResponse({ error: "email_delivery_failed" }, 502, headers);
    }
    return jsonResponse({ sent: true, expiresInSeconds: 600 }, 200, headers);
  }

  const code = (payload as Record<string, unknown>).code;
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) {
    return jsonResponse({ error: "invalid_code" }, 400, headers);
  }
  const codeHash = await hashOtp(hmacSecret, user.id, email, code);
  const { data: verified, error: verifyError } = await adminClient.rpc("verify_google_email_otp", {
    p_user_id: user.id,
    p_email: email,
    p_code_hash: codeHash
  });
  if (verifyError) {
    console.error("Could not verify Google email OTP:", verifyError.message);
    return jsonResponse({ error: "verification_service_unavailable" }, 500, headers);
  }
  return jsonResponse({ verified: verified === true }, 200, headers);
}

Deno.serve(async request => {
  const origin = request.headers.get("Origin");
  const headers = responseHeaders(origin && allowedOrigins.has(origin) ? origin : null);
  try {
    return await handleRequest(request, origin, headers);
  } catch (error) {
    console.error("Unhandled Google email OTP error:", error instanceof Error ? error.message : "unknown error");
    return jsonResponse({ error: "verification_service_unavailable" }, 500, headers);
  }
});
