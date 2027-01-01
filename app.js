const STORAGE_KEY = "aura-preferences-v1";
const LEGACY_STORAGE_KEY = "dukkane-market-v1";
const copy = {
  "سوق محلي، تجربة أقرب": ["Mahallenizin pazarı, size daha yakın", "Your local market, closer to you"],
  "القائمة الرئيسية": ["Ana menü", "Main menu"],
  "الواجهة": ["Görünüm", "Workspace"],
  "زبون": ["Müşteri", "Customer"],
  "بائع": ["Satıcı", "Seller"],
  "مؤسس تجريبي": ["Deneme kurucusu", "Demo founder"],
  "مؤسس المنصة": ["Platform kurucusu", "Platform founder"],
  "زبون تجريبي": ["Deneme müşterisi", "Demo customer"],
  "بائع تجريبي": ["Deneme satıcısı", "Demo seller"],
  "واجهة التسوق": ["Alışveriş arayüzü", "Shopping workspace"],
  "إدارة المحل": ["Mağaza yönetimi", "Store workspace"],
  "إدارة AURA": ["AURA yönetimi", "AURA administration"],
  "طلباتي": ["Siparişlerim", "My orders"],
  "لوحة البائع": ["Satıcı paneli", "Seller dashboard"],
  "طلبات المحل": ["Mağaza siparişleri", "Store orders"],
  "منتجاتي": ["Ürünlerim", "My products"],
  "تصفح المحلات القريبة": ["Yakındaki mağazaları keşfedin", "Browse nearby stores"],
  "سوق حارتك.. أقرب مما تتخيل": ["Mahallenizin pazarı, düşündüğünüzden daha yakın", "Your neighborhood market, closer than ever"],
  "كل احتياجات البيت من محلات حارتك، بطلب واحد وتوصيل لباب البيت.": ["Evinizin tüm ihtiyaçları, tek siparişle mahalle mağazalarından kapınıza.", "Everything your home needs from neighborhood shops, in one order delivered to your door."],
  "استكشف المنتجات": ["Ürünleri keşfet", "Explore products"],
  "محلات مختارة": ["Öne çıkan mağazalar", "Featured stores"],
  "تسوق من المحلات القريبة": ["Yakındaki mağazalardan alışveriş", "Shop nearby stores"],
  "الأكثر طلباً": ["En çok tercih edilenler", "Popular picks"],
  "وصلت طلبات جديدة": ["Yeni siparişler geldi", "New orders received"],
  "منتجات نشطة": ["Aktif ürünler", "Active products"],
  "مبيعات محلك": ["Mağaza satışları", "Store sales"],
  "أهلاً بك في لوحة محلك": ["Mağaza panelinize hoş geldiniz", "Welcome to your store dashboard"],
  "تابع طلباتك ومنتجاتك من مكان واحد.": ["Siparişlerinizi ve ürünlerinizi tek yerden yönetin.", "Manage your orders and products in one place."],
  "اختر محلك": ["Mağazanızı seçin", "Select your store"],
  "إدارة المنتجات والأسعار والتوفر": ["Ürünleri, fiyatları ve stok durumunu yönetin", "Manage products, prices, and availability"],
  "عرض الطلبات": ["Siparişleri görüntüle", "View orders"],
  "جاهز للاستلام من محلك": ["Mağazanızdan teslim alınmaya hazır", "Ready for pickup from your store"],
  "طلبات تستحق المتابعة": ["Takip edilmesi gereken siparişler", "Orders needing attention"],
  "بانتظار تجهيزك": ["Hazırlamanız bekleniyor", "Waiting for you to prepare"],
  "تجهيز الطلب": ["Siparişi hazırla", "Start preparing"],
  "تأكيد جاهزية الطلب": ["Siparişi hazır olarak işaretle", "Mark order ready"],
  "بانتظار بقية المحلات": ["Diğer mağazalar bekleniyor", "Waiting for other stores"],
  "جاهز، بانتظار السائق": ["Hazır, sürücü bekleniyor", "Ready, waiting for driver"],
  "محتويات طلبك من هذا المحل": ["Bu mağazadan siparişiniz", "Your items from this store"],
  "مساحة البائع": ["Satıcı alanı", "Seller workspace"],
  "طلب من عدة محلات": ["Birden fazla mağazadan sipariş", "Order from multiple stores"],
  "طلب من محلك": ["Mağazanızdan sipariş", "Order from your store"],
  "ما عندك طلبات لسه": ["Henüz siparişiniz yok", "You don't have any orders yet"],
  "لما تطلب من محلات حارتك، رح تتابع حالة طلبك هون.": ["Mahalle mağazalarından sipariş verdiğinizde durumunu buradan takip edebilirsiniz.", "Orders from neighborhood shops will appear here so you can track them."],
  "ما في طلبات للمحل حالياً": ["Mağazanız için henüz sipariş yok", "No orders for your store right now"],
  "رح تظهر هون أول ما يطلب زبون من منتجاتك.": ["Bir müşteri ürünlerinizi sipariş ettiğinde burada görünür.", "Orders will appear here when a customer buys your products."],
  "سجّل محلك من واجهة المؤسس أولاً.": ["Önce kurucu arayüzünden mağazanızı ekleyin.", "Add your store from the founder workspace first."],
  "ما في محل مرتبط بهالواجهة": ["Bu çalışma alanına bağlı mağaza yok", "No store is linked to this workspace"],
  "بدّل إلى واجهة الزبون لإنشاء طلب تجريبي.": ["Deneme siparişi oluşturmak için müşteri görünümüne geçin.", "Switch to the customer workspace to create a demo order."],
  "تم تأكيد جاهزية طلب المحل.": ["Mağaza siparişinin hazır olduğu onaylandı.", "Store order marked ready."],
  "بدأ تجهيز طلب المحل.": ["Mağaza siparişinin hazırlığı başladı.", "Store order preparation started."],
  "كل الأدوار في هذه النسخة للمعاينة فقط؛ لا يوجد تسجيل دخول حقيقي بعد.": ["Bu sürümdeki tüm roller yalnızca önizleme içindir; henüz gerçek giriş yoktur.", "All roles in this preview are for demonstration only; there is no real sign-in yet."],
  "نظرة عامة": ["Genel bakış", "Overview"],
  "تسوّق من محلات الحي": ["Mahalle esnafından alışveriş", "Shop neighborhood stores"],
  "إدارة الطلبات": ["Sipariş yönetimi", "Order management"],
  "إدارة المحلات والمنتجات": ["Mağaza ve ürün yönetimi", "Store and product management"],
  "السائقون والتوصيل": ["Sürücüler ve teslimat", "Drivers and delivery"],
  "إعدادات المنصة": ["Platform ayarları", "Platform settings"],
  "كل المحلات": ["Tüm mağazalar", "All stores"],
  "الكل": ["Tümü", "All"],
  "خضار وفواكه": ["Sebze ve meyve", "Produce"],
  "مواد غذائية": ["Gıda ürünleri", "Groceries"],
  "بهارات": ["Baharatlar", "Spices"],
  "مكسرات وموالح": ["Kuruyemiş ve atıştırmalık", "Nuts and snacks"],
  "ألبان وأجبان": ["Süt ürünleri ve peynir", "Dairy and cheese"],
  "بانتظار المحلات": ["Mağazalar bekleniyor", "Waiting for stores"],
  "قيد التجهيز": ["Hazırlanıyor", "Preparing"],
  "جاهز للاستلام": ["Teslim alınmaya hazır", "Ready for pickup"],
  "بانتظار السائق": ["Sürücü bekleniyor", "Waiting for driver"],
  "السائق يجمع الطلب": ["Sürücü siparişi topluyor", "Driver collecting order"],
  "مع السائق": ["Sürücüde", "With driver"],
  "تم التسليم": ["Teslim edildi", "Delivered"],
  "ملغي": ["İptal edildi", "Cancelled"],
  "مرعش · خدمتك قريبة": ["Maraş · Hizmetiniz yakınınızda", "Maraş · Nearby service"],
  "خدمتك قريبة": ["Hizmetiniz yakınınızda", "Nearby service"],
  "AURA - الصفحة الرئيسية": ["AURA - Ana sayfa", "AURA - Home"],
  "سوق الحي، أقرب إليك": ["Mahalle pazarı, size daha yakın", "Your neighborhood market, closer to you"],
  "من محلات حارتك": ["Mahallenizin esnafından", "From your neighborhood stores"],
  "اطلب من أكثر من محل، ودع سائقنا يجمعها لك.": ["Birden fazla mağazadan sipariş verin, sürücümüz hepsini sizin için toplasın.", "Order from multiple stores and let our driver collect everything for you."],
  "ابدأ التسوّق": ["Alışverişe başla", "Start shopping"],
  "مدير السوق": ["Pazar yöneticisi", "Market manager"],
  "إدارة المنصة": ["Platform yönetimi", "Platform administration"],
  "الرئيسية": ["Ana sayfa", "Home"],
  "تسوّق": ["Alışveriş", "Shop"],
  "الطلبات": ["Siparişler", "Orders"],
  "المحلات": ["Mağazalar", "Stores"],
  "السائقون": ["Sürücüler", "Drivers"],
  "السائق": ["Sürücü", "Driver"],
  "الإعدادات": ["Ayarlar", "Settings"],
  "لغة التطبيق": ["Uygulama dili", "App language"],
  "تغيير المظهر": ["Görünümü değiştir", "Toggle appearance"],
  "AURA | سوق الحي": ["AURA | Mahalle pazarı", "AURA | Local market"],
  "سوق محلي يجمع محلات الحي بطلب واحد وتوصيل محلي": ["Mahalle mağazalarını tek sipariş ve yerel teslimatla buluşturan pazar", "A local marketplace bringing neighborhood stores together for one order and local delivery"],
  "المنتج": ["Ürün", "Product"],
  "＋ منتج جديد": ["＋ Yeni ürün", "＋ New product"],
  "＋ إضافة منتج جديد": ["＋ Yeni ürün ekle", "＋ Add a product"],
  "إضافة منتج جديد": ["Yeni ürün ekle", "Add a new product"],
  "تم تفعيل الوضع الداكن.": ["Koyu tema açıldı.", "Dark mode enabled."],
  "تم تفعيل الوضع الفاتح.": ["Açık tema açıldı.", "Light mode enabled."],
  "السلة": ["Sepet", "Cart"],
  "إغلاق": ["Kapat", "Close"],
  "تقليل": ["Azalt", "Decrease"],
  "زيادة": ["Artır", "Increase"],
  "محل محلي": ["Yerel mağaza", "Local store"],
  "معاينة صورة المنتج": ["Ürün görseli önizlemesi", "Product image preview"],
  " أُضيف للسلة.": [" sepete eklendi.", " added to the cart."],
  "حذف المنتج «": ["Ürünü sil: “", "Delete product “"],
  "»؟": ["”?", "”?"],
  "تأكيد تسليم الطلب وقبض ": ["Sipariş teslimini ve tahsilatı onayla: ", "Confirm order delivery and collect "],
  " نقداً؟": [" nakit olarak?", " in cash?"],
  "أهلاً بك في سوقك 👋": ["Pazarınıza hoş geldiniz 👋", "Welcome to your market 👋"],
  "تابع حركة الطلبات والمحلات في ": ["Siparişleri ve mağazaları takip edin: ", "Track orders and stores in "],
  "طلبات اليوم": ["Bugünkü siparişler", "Today's orders"],
  "طلبات قيد التنفيذ": ["Devam eden siparişler", "Active orders"],
  "إجمالي المحلات": ["Toplam mağaza", "Total stores"],
  "مبيعات تم تسليمها": ["Teslim edilen satışlar", "Delivered sales"],
  "من كل المحلات": ["Tüm mağazalardan", "Across all stores"],
  "اليوم": ["Bugün", "Today"],
  "تحتاج متابعة وتنسيق": ["Takip ve koordinasyon gerekiyor", "Needs follow-up and coordination"],
  "محلات نشطة في المنطقة": ["Bölgede aktif mağazalar", "Active stores in the area"],
  "المبالغ المسجلة للطلبات المكتملة": ["Tamamlanan siparişlerin kayıtlı tutarı", "Recorded total for completed orders"],
  "أحدث الطلبات": ["Son siparişler", "Recent orders"],
  "تابع الطلبات وحالتها الحالية": ["Siparişleri ve güncel durumlarını takip edin", "Track orders and their current status"],
  "كل الطلبات ←": ["Tüm siparişler ←", "All orders ←"],
  "ما في طلبات لسه": ["Henüz sipariş yok", "No orders yet"],
  "ابدأ بتجربة طلب من صفحة التسوّق.": ["Alışveriş sayfasından bir deneme siparişi oluşturun.", "Try placing an order from the shop page."],
  "محلات الحي": ["Mahalle mağazaları", "Neighborhood stores"],
  "المحلات المتاحة حالياً": ["Şu anda açık mağazalar", "Stores currently available"],
  "إدارة المحلات ←": ["Mağazaları yönet ←", "Manage stores ←"],
  "مفتوح": ["Açık", "Open"],
  "موقوف": ["Kapalı", "Paused"],
  "تابع حركة الطلبات والمحلات في مرعش.": ["Maraş sipariş ve mağaza hareketlerini takip edin.", "Track orders and stores in Maraş."],
  "طلب جديد": ["Yeni sipariş", "New order"],
  "اختار أغراضك من كذا محل بسلة واحدة، والتوصيل علينا.": ["Birden fazla mağazadan ürünleri tek sepette toplayın, teslimatı biz yapalım.", "Add items from multiple stores to one cart; we'll deliver them."],
  "دوّر على منتج أو محل...": ["Ürün veya mağaza ara...", "Search products or stores..."],
  "السلة · ": ["Sepet · ", "Cart · "],
  "لكل ": [" / ", " per "],
  "أضف ": ["Ekle: ", "Add "],
  "ما لقينا منتجات مطابقة": ["Aramanızla eşleşen ürün bulunamadı", "No matching products found"],
  "جرّب تغيّر البحث أو التصنيف.": ["Aramayı veya kategoriyi değiştirmeyi deneyin.", "Try changing your search or category."],
  "كل طلبات الزبائن والمحلات والسائقين بمكان واحد.": ["Müşteri, mağaza ve sürücü siparişlerini tek yerden yönetin.", "Manage customer, store, and driver orders in one place."],
  "إنشاء طلب تجريبي": ["Deneme siparişi oluştur", "Create demo order"],
  "لسه ما في طلبات": ["Henüz sipariş yok", "No orders yet"],
  "أنشئ طلباً من صفحة التسوّق لتجربة سير العمل.": ["İş akışını denemek için alışveriş sayfasından sipariş oluşturun.", "Create an order from the shop page to try the workflow."],
  "راجع تفاصيل كل طلب، أكّد تجهيز المحلات، وتابع التسليم.": ["Sipariş ayrıntılarını inceleyin, mağaza hazırlığını onaylayın ve teslimatı takip edin.", "Review orders, confirm store preparation, and track delivery."],
  "تأكيد المحلات": ["Mağazaları onayla", "Confirm stores"],
  "إلغاء": ["İptal", "Cancel"],
  "المحلات جهّزت": ["Mağazalar hazırladı", "Stores are ready"],
  "اختار سائق": ["Sürücü seçin", "Select driver"],
  "إلغاء الإسناد": ["Atamayı kaldır", "Unassign"],
  "المحلات: ": ["Mağazalar: ", "Stores: "],
  " · السائق: ": [" · Sürücü: ", " · Driver: "],
  "نقداً عند الاستلام": ["Kapıda nakit", "Cash on delivery"],
  "توصيل ": ["Teslimat ", "Delivery "],
  " محل": [" mağaza", " store"],
  " · المقبوض ": [" · Tahsil edilen ", " · Cash collected "],
  " × ": [" × ", " × "],
  "أضف المحلات، حمّل صور المنتجات، وحدّث الأسعار والتوفر.": ["Mağaza ekleyin, ürün fotoğrafları yükleyin, fiyatları ve stok durumunu güncelleyin.", "Add stores, upload product photos, and update prices and availability."],
  "إضافة محل": ["Mağaza ekle", "Add store"],
  " منتج": [" ürün", " products"],
  "حالة المحل: ": ["Mağaza durumu: ", "Store status: "],
  "إدارة المنتجات": ["Ürünleri yönet", "Manage products"],
  "تعديل": ["Düzenle", "Edit"],
  "إيقاف": ["Durdur", "Pause"],
  "تفعيل": ["Etkinleştir", "Activate"],
  "منتج": ["Ürün", "Product"],
  "منتجات": ["ürün", "products"],
  "التصنيف": ["Kategori", "Category"],
  "السعر": ["Fiyat", "Price"],
  "الوحدة": ["Birim", "Unit"],
  "ليتر": ["litre", "liter"],
  "كغ": ["kg", "kg"],
  "علبة": ["paket", "pack"],
  "250 غ": ["250 g", "250 g"],
  "100 غ": ["100 g", "100 g"],
  "متوفر": ["Stokta", "Available"],
  "إجراءات": ["İşlemler", "Actions"],
  "تغيير توفر": ["Stok durumunu değiştir", "Toggle availability"],
  "حذف": ["Sil", "Delete"],
  "ما في منتجات بهذا المحل. أضف أول منتج.": ["Bu mağazada ürün yok. İlk ürünü ekleyin.", "This store has no products. Add the first one."],
  "إضافة سائق": ["Sürücü ekle", "Add driver"],
  "طلبات التوصيل": ["Teslimat siparişleri", "Delivery orders"],
  "اقبل الطلب، اجمعه من المحلات، ثم سجّل المبلغ النقدي عند التسليم": ["Siparişi kabul edin, mağazalardan alın ve teslimatta tahsil edilen nakdi kaydedin.", "Accept the order, collect it from stores, then record cash on delivery."],
  "ما في توصيلات مسندة": ["Atanmış teslimat yok", "No assigned deliveries"],
  "أسند طلباً جاهزاً لسائق من صفحة الطلبات.": ["Siparişler sayfasından hazır bir siparişi sürücüye atayın.", "Assign a ready order to a driver from Orders."],
  "فريق التوصيل": ["Teslimat ekibi", "Delivery team"],
  " سائق متاح": [" uygun sürücü", " available drivers"],
  "أضف سائقاً لبدء التوصيل.": ["Teslimata başlamak için sürücü ekleyin.", "Add a driver to start deliveries."],
  "متاح": ["Uygun", "Available"],
  "السائق متاح الآن.": ["Sürücü artık müsait.", "Driver is now available."],
  "تم إيقاف السائق.": ["Sürücü devre dışı bırakıldı.", "Driver has been paused."],
  "أضف محلاً لبدء التوصيل.": ["Teslimata başlamak için mağaza ekleyin.", "Add a store to get started."],
  "حدّد منطقة الإطلاق وأجور التوصيل التي تظهر للزبون قبل تأكيد الطلب.": ["Başlangıç bölgesini ve müşteriye sipariş öncesinde gösterilecek teslimat ücretlerini belirleyin.", "Set the launch area and delivery fees shown before checkout."],
  "إعدادات التشغيل": ["Operasyon ayarları", "Operating settings"],
  "التغييرات تُطبّق على الطلبات الجديدة فقط": ["Değişiklikler yalnızca yeni siparişlerde geçerlidir", "Changes apply to new orders only"],
  "منطقة الخدمة": ["Hizmet bölgesi", "Service area"],
  "أجرة التوصيل الأساسية (₺)": ["Temel teslimat ücreti (₺)", "Base delivery fee (₺)"],
  "إضافة لكل محل إضافي (₺)": ["Her ek mağaza için ek ücret (₺)", "Extra fee per additional store (₺)"],
  "حفظ الإعدادات": ["Ayarları kaydet", "Save settings"],
  "الدفع والتسويات": ["Ödeme ve mutabakat", "Payments and reconciliation"],
  "الطريقة المعتمدة في النسخة التجريبية": ["Deneme sürümündeki ödeme yöntemi", "Payment method in this demo"],
  "سلة التسوّق": ["Alışveriş sepeti", "Shopping cart"],
  "مجموع المنتجات": ["Ürünler toplamı", "Items subtotal"],
  "التوصيل · ": ["Teslimat · ", "Delivery · "],
  "المجموع المتوقع": ["Tahmini toplam", "Estimated total"],
  "اسم المستلم": ["Alıcının adı", "Recipient name"],
  "مثال: محمد أحمد": ["Örnek: Mehmet Yılmaz", "Example: Alex Smith"],
  "عنوان التوصيل": ["Teslimat adresi", "Delivery address"],
  "الحي، الشارع، رقم البناء، علامة مميزة": ["Mahalle, sokak, bina numarası, tarif", "Neighborhood, street, building number, directions"],
  "الدفع نقداً عند الاستلام. قد يتغيّر المجموع إذا لم يتوفر منتج؛ سيتواصل المحل لتأكيد البديل.": ["Kapıda nakit ödeme. Ürün yoksa toplam değişebilir; mağaza alternatif için sizinle iletişime geçer.", "Pay cash on delivery. The total may change if an item is unavailable; the store will contact you about a replacement."],
  "تأكيد الطلب · ": ["Siparişi onayla · ", "Place order · "],
  "السلة فاضية": ["Sepetiniz boş", "Your cart is empty"],
  "أضف منتجات من أكثر من محل، وبتجمعهم بطلب واحد.": ["Birden fazla mağazadan ürün ekleyin; hepsi tek siparişte toplansın.", "Add items from multiple stores and combine them into one order."],
  "إضافة محل جديد": ["Yeni mağaza ekle", "Add a new store"],
  "تعديل بيانات المحل": ["Mağaza bilgilerini düzenle", "Edit store details"],
  "اسم المحل": ["Mağaza adı", "Store name"],
  "مثال: دكان أبو أحمد": ["Örnek: Ahmet'in Bakkalı", "Example: Corner Market"],
  "التخصص": ["Uzmanlık alanı", "Category"],
  "الحي": ["Mahalle", "Neighborhood"],
  "اسم الحي": ["Mahalle adı", "Neighborhood name"],
  "رمز المحل (إيموجي)": ["Mağaza simgesi (emoji)", "Store icon (emoji)"],
  "حفظ التعديل": ["Değişiklikleri kaydet", "Save changes"],
  "إضافة المحل": ["Mağazayı ekle", "Add store"],
  "اسم المنتج": ["Ürün adı", "Product name"],
  "اسم واضح للمنتج": ["Ürün için açık bir ad", "A clear product name"],
  "السعر (₺)": ["Fiyat (₺)", "Price (₺)"],
  "كغ، علبة، قطعة...": ["kg, paket, adet...", "kg, pack, item..."],
  "رمز المنتج (إيموجي)": ["Ürün simgesi (emoji)", "Product icon (emoji)"],
  "صورة المنتج (اختياري)": ["Ürün fotoğrafı (isteğe bağlı)", "Product photo (optional)"],
  "إضافة المنتج": ["Ürünü ekle", "Add product"],
  "إضافة السائق": ["Sürücüyü ekle", "Add driver"],
  "اسم السائق": ["Sürücü adı", "Driver name"],
  "المركبة": ["Araç", "Vehicle"],
  "دراجة نارية": ["Motosiklet", "Motorcycle"],
  "سيارة": ["Araba", "Car"],
  "قبول التوصيلة": ["Teslimatı kabul et", "Accept delivery"],
  "تأكيد استلام ": ["Teslim alındı: ", "Confirm pickup from "],
  "المحل": ["mağaza", "store"],
  "تأكيد التسليم النقدي": ["Nakit teslimatı onayla", "Confirm cash delivery"],
  "تم تسجيل القبض ": ["Tahsilat kaydedildi: ", "Cash collection recorded: "],
  "تم قبول التوصيلة. استلم الطلب من كل محل بالترتيب.": ["Teslimat kabul edildi. Siparişi mağazalardan sırayla alın.", "Delivery accepted. Collect the order from each store in sequence."],
  "اكتمل استلام الطلب من كل المحلات.": ["Sipariş tüm mağazalardan alındı.", "Order collected from all stores."],
  "تم تسجيل استلام الطلب من المحل.": ["Siparişin mağazadan alındığı kaydedildi.", "Pickup from the store recorded."],
  "تم إلغاء الطلب.": ["Sipariş iptal edildi.", "Order cancelled."],
  "تم تحديث حالة الطلب.": ["Sipariş durumu güncellendi.", "Order status updated."],
  "تم إسناد الطلب للسائق.": ["Sipariş sürücüye atandı.", "Order assigned to driver."],
  "عاد الطلب لقائمة الإسناد.": ["Sipariş atama listesine geri döndü.", "Order returned to the assignment queue."],
  "تم تسجيل الطلب ": ["Sipariş kaydedildi: ", "Order placed: "],
  " · الدفع نقداً عند الاستلام.": [" · Kapıda nakit ödeme.", " · Pay cash on delivery."],
  "تمت إضافة المحل.": ["Mağaza eklendi.", "Store added."],
  "تم تحديث بيانات المحل.": ["Mağaza bilgileri güncellendi.", "Store details updated."],
  "تمت إضافة المنتج للمحل.": ["Ürün mağazaya eklendi.", "Product added to the store."],
  "تم تحديث المنتج.": ["Ürün güncellendi.", "Product updated."],
  "تم حذف المنتج.": ["Ürün silindi.", "Product deleted."],
  "تم حفظ إعدادات التوصيل.": ["Teslimat ayarları kaydedildi.", "Delivery settings saved."],
  "تم تفعيل المحل.": ["Mağaza etkinleştirildi.", "Store activated."],
  "تم إيقاف المحل.": ["Mağaza duraklatıldı.", "Store paused."],
  "المنتج متوفر الآن.": ["Ürün artık stokta.", "Product is now available."],
  "تم إخفاء المنتج من السوق.": ["Ürün pazardan gizlendi.", "Product hidden from the market."],
  "أضف محلاً أولاً.": ["Önce bir mağaza ekleyin.", "Add a store first."],
  "أدخل سعراً صحيحاً أكبر من صفر.": ["Sıfırdan büyük geçerli bir fiyat girin.", "Enter a valid price greater than zero."],
  "حجم الصورة أكبر من 8 ميغابايت.": ["Görsel boyutu 8 MB'tan büyük.", "Image is larger than 8 MB."],
  "الملف المختار ليس صورة.": ["Seçilen dosya bir görsel değil.", "The selected file is not an image."],
  "تعذرت قراءة الصورة.": ["Görsel okunamadı.", "Could not read the image."],
  "تعذر فتح الصورة.": ["Görsel açılamadı.", "Could not open the image."],
  "تعذّر حفظ التغيير. قد تكون مساحة التخزين ممتلئة.": ["Değişiklik kaydedilemedi. Depolama alanı dolu olabilir.", "Could not save the change. Storage may be full."],
  "تعذّر قراءة البيانات المحفوظة؛ تم تحميل بيانات تجريبية جديدة.": ["Kayıtlı veriler okunamadı; yeni deneme verileri yüklendi.", "Saved data could not be read; fresh demo data was loaded."],
  "لا توجد طلبات مسندة": ["Atanmış sipariş yok", "No assigned orders"],
  "Theme": ["Tema", "Theme"],
  "إعداد آمن للحسابات": ["Güvenli hesap kurulumu", "Secure account setup"],
  "اربط مشروع Supabase للمتابعة": ["Devam etmek için Supabase projenizi bağlayın", "Connect your Supabase project to continue"],
  "تعذر تحميل مكتبة Supabase. تحقق من اتصال الإنترنت ثم أعد فتح الصفحة.": ["Supabase kitaplığı yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yeniden açın.", "Could not load the Supabase library. Check your internet connection and reopen the page."],
  "التسجيل محجوب حتى تجهّز ربط Supabase. لن نعرض بيانات المعاينة أو نسمح بتبديل الأدوار كبديل عن تسجيل الدخول.": ["Supabase bağlantısı kurulana kadar kayıt kapalıdır. Önizleme verileri gösterilmez ve giriş yerine rol değiştirmeye izin verilmez.", "Sign-up is disabled until Supabase is configured. Preview data and role switching are unavailable as a substitute for sign-in."],
  "أنشئ مشروعاً في Supabase، ثم نفّذ ملف": ["Supabase'te bir proje oluşturun ve şu dosyayı çalıştırın:", "Create a Supabase project, then run"],
  "من SQL Editor.": ["SQL Editor'de.", "in the SQL Editor."],
  "ضع Project URL ومفتاح publishable أو anon في": ["Project URL ve publishable veya anon anahtarını şuraya ekleyin:", "Add your Project URL and publishable or anon key to"],
  "فعّل طرق الدخول المطلوبة من إعدادات Authentication في Supabase.": ["Supabase ayarlarında gerekli giriş yöntemlerini etkinleştirin.", "Enable the required sign-in methods in Supabase Authentication settings."],
  "لا تضع service_role key في المتصفح أو في ملفات الواجهة. الصلاحيات تعتمد على سياسات RLS في قاعدة البيانات.": ["service_role anahtarını tarayıcıya veya istemci dosyalarına koymayın. Yetkiler veritabanındaki RLS politikalarıyla korunur.", "Never put the service_role key in the browser or client files. Database access is protected by RLS policies."],
  "فتح لوحة Supabase": ["Supabase panelini aç", "Open Supabase dashboard"],
  "تعذر تحميل بيانات الحساب": ["Hesap bilgileri yüklenemedi", "Could not load account data"],
  "إعادة المحاولة": ["Yeniden dene", "Retry"],
  "الاسم الكامل": ["Ad soyad", "Full name"],
  "البريد الإلكتروني": ["E-posta", "Email"],
  "كلمة المرور": ["Şifre", "Password"],
  "إنشاء حساب زبون": ["Müşteri hesabı oluştur", "Create customer account"],
  "أنشئ حسابك": ["Hesabınızı oluşturun", "Create your account"],
  "أهلاً بعودتك": ["Tekrar hoş geldiniz", "Welcome back"],
  "حسابات البائعين والسائقين تحتاج مراجعة الإدارة.": ["Satıcı ve sürücü hesapları yönetim incelemesi gerektirir.", "Seller and driver accounts require administrative review."],
  "تعذر التحقق من مستوى أمان الحساب:": ["Hesap güvenlik düzeyi doğrulanamadı:", "Could not verify the account security level:"],
  "تعذر تحميل عوامل التحقق:": ["Doğrulama faktörleri yüklenemedi:", "Could not load verification factors:"],
  "تعذر إعادة تهيئة التحقق بخطوتين:": ["İki aşamalı doğrulama yeniden başlatılamadı:", "Could not reset two-step verification:"],
  "تعذر إعداد التحقق بخطوتين:": ["İki aşamalı doğrulama ayarlanamadı:", "Could not set up two-step verification:"],
  "سجّل كزبون للطلب من محلات حارتك. حسابات البائعين والسائقين تحتاج مراجعة الإدارة.": ["Mahalle mağazalarından sipariş vermek için müşteri olarak kaydolun. Satıcı ve sürücü hesapları yönetim incelemesi gerektirir.", "Sign up as a customer to order from neighborhood stores. Seller and driver accounts require administrative review."],
  "سجّل كزبون للطلب من محلات حارتك. حسابات البائعين تحتاج موافقة المؤسس.": ["Mahalle mağazalarından sipariş vermek için müşteri olarak kaydolun. Satıcı hesapları kurucu onayı gerektirir.", "Sign up as a customer to order from neighborhood stores. Seller accounts require founder approval."],
  "سجّل كزبون للطلب من محلات حارتك. حسابات البائعين والسائقين تحتاج موافقة المؤسس.": ["Mahalle mağazalarından sipariş vermek için müşteri olarak kaydolun. Satıcı ve sürücü hesapları kurucu onayı gerektirir.", "Sign up as a customer to order from neighborhood stores. Seller and driver accounts require founder approval."],
  "سجّل دخولك كزبون أو بائع أو سائق لمتابعة حسابك وطلباتك.": ["Hesabınızı ve siparişlerinizi görmek için müşteri, satıcı veya sürücü olarak giriş yapın.", "Sign in as a customer, seller, or driver to access your account and orders."],
  "سجّل دخولك لمتابعة طلباتك ومحلك.": ["Siparişlerinizi ve mağazanızı görmek için giriş yapın.", "Sign in to view your orders and store."],
  "لديك حساب بالفعل؟": ["Zaten hesabınız var mı?", "Already have an account?"],
  "ليس لديك حساب؟": ["Hesabınız yok mu?", "Don't have an account?"],
  "لا يمكن إنشاء حساب مؤسس من التسجيل العام. يحدد دور الحساب الخادم وليس المتصفح.": ["Genel kayıttan kurucu hesabı oluşturulamaz. Hesap rolünü tarayıcı değil sunucu belirler.", "Founder accounts cannot be created through public sign-up. The server, not the browser, determines account roles."],
  "الحساب": ["Hesap", "Account"],
  "طلبك قيد المراجعة": ["Başvurunuz inceleniyor", "Your application is under review"],
  "إعادة تقديم طلب بائع": ["Satıcı başvurusunu yeniden gönder", "Resubmit seller application"],
  "اطلب الانضمام كبائع": ["Satıcı olmak için başvur", "Apply to become a seller"],
  "طلب الانضمام كبائع": ["Satıcı başvurusu", "Seller application"],
  "بعد إرسال الطلب، يراجعه المؤسس قبل تفعيل حساب البائع.": ["Başvurunuz gönderildikten sonra satıcı hesabınız etkinleştirilmeden önce kurucu tarafından incelenir.", "After submission, the founder reviews your application before activating your seller account."],
  "إرسال طلب الانضمام": ["Başvuruyu gönder", "Submit application"],
  "وصل طلبك للمؤسس للمراجعة.": ["Başvurunuz incelenmek üzere kurucuya iletildi.", "Your application was sent to the founder for review."],
  "تمت الموافقة وإنشاء حساب البائع.": ["Başvuru onaylandı ve satıcı hesabı oluşturuldu.", "Application approved and seller account created."],
  "تم رفض طلب البائع.": ["Satıcı başvurusu reddedildi.", "Seller application rejected."],
  "تعذر إرسال طلب البائع:": ["Satıcı başvurusu gönderilemedi:", "Could not submit seller application:"],
  "تعذر تسجيل الطلب:": ["Sipariş oluşturulamadı:", "Could not place order:"],
  "تعذر حفظ بيانات المحل:": ["Mağaza bilgileri kaydedilemedi:", "Could not save store details:"],
  "تعذر حفظ المنتج:": ["Ürün kaydedilemedi:", "Could not save product:"],
  "تعذر رفع صورة المنتج:": ["Ürün görseli yüklenemedi:", "Could not upload product image:"],
  "تعذر إضافة السائق:": ["Sürücü eklenemedi:", "Could not add driver:"],
  "تعذر حفظ إعدادات التوصيل:": ["Teslimat ayarları kaydedilemedi:", "Could not save delivery settings:"],
  "توصيلاتي": ["Teslimatlarım", "My deliveries"],
  "سجل التوصيل": ["Teslimat geçmişi", "Delivery history"],
  "طلبات السائقين": ["Sürücü başvuruları", "Driver applications"],
  "السجل": ["Geçmiş", "History"],
  "سائق": ["Sürücü", "Driver"],
  "واجهة السائق": ["Sürücü arayüzü", "Driver workspace"],
  "توصيل آمن": ["Güvenli teslimat", "Safe delivery"],
  "شارك موقعك فقط أثناء التوصيل النشط.": ["Konumunuzu yalnızca aktif teslimat sırasında paylaşın.", "Share your location only during an active delivery."],
  "راجع بيانات السائق والمركبة قبل تفعيل حسابه.": ["Hesabı etkinleştirmeden önce sürücü ve araç bilgilerini inceleyin.", "Review driver and vehicle details before activating the account."],
  "موافقة وتفعيل حساب السائق": ["Onayla ve sürücü hesabını etkinleştir", "Approve and activate driver account"],
  "رفض الطلب": ["Başvuruyu reddet", "Reject application"],
  "لا توجد طلبات سائقين معلّقة": ["Bekleyen sürücü başvurusu yok", "No pending driver applications"],
  "ستظهر طلبات الانضمام الجديدة هنا.": ["Yeni başvurular burada görünür.", "New applications will appear here."],
  "طلب الانضمام كسائق": ["Sürücü başvurusu", "Driver application"],
  "رقم الهاتف": ["Telefon numarası", "Phone number"],
  "يراجع المؤسس الطلب قبل تفعيل حساب السائق.": ["Kurucu, sürücü hesabını etkinleştirmeden önce başvuruyu inceler.", "The founder reviews the application before activating the driver account."],
  "إرسال طلب السائق": ["Sürücü başvurusunu gönder", "Submit driver application"],
  "طلب السائق قيد المراجعة": ["Sürücü başvurunuz inceleniyor", "Driver application under review"],
  "إعادة تقديم طلب سائق": ["Sürücü başvurusunu yeniden gönder", "Resubmit driver application"],
  "التقديم للانضمام كسائق": ["Sürücü olmak için başvur", "Apply to become a driver"],
  "تمت الموافقة؛ سجّل الخروج ثم ادخل لتفعيل حساب السائق.": ["Başvurunuz onaylandı. Sürücü hesabını etkinleştirmek için çıkış yapıp tekrar giriş yapın.", "Approved. Sign out and back in to activate your driver account."],
  "تم إرسال طلب السائق للمراجعة.": ["Sürücü başvurusu incelemeye gönderildi.", "Driver application submitted for review."],
  "تمت الموافقة وتفعيل حساب السائق.": ["Başvuru onaylandı ve sürücü hesabı etkinleştirildi.", "Driver application approved and account activated."],
  "تعذر مراجعة طلب السائق:": ["Sürücü başvurusu incelenemedi:", "Could not review driver application:"],
  "تتبع التوصيلة": ["Teslimatı takip et", "Track delivery"],
  "بانتظار قبول السائق؛ سيظهر موقعه بعد بدء التوصيل.": ["Sürücü kabulü bekleniyor; teslimat başladığında konumu görünür.", "Waiting for driver acceptance; their location appears when delivery starts."],
  "يظهر موقع السائق أثناء التوصيل النشط.": ["Sürücünün konumu aktif teslimat boyunca görünür.", "The driver's location appears during active delivery."],
  "تُحدّث الخريطة تلقائياً. قد يتوقف التحديث إذا أغلق السائق التطبيق أو فقد الاتصال.": ["Harita otomatik güncellenir. Sürücü uygulamayı kapatırsa veya bağlantı kesilirse güncellemeler durabilir.", "The map updates automatically. Updates may stop if the driver closes the app or loses connection."],
  "لا توجد توصيلات نشطة": ["Aktif teslimat yok", "No active deliveries"],
  "ستظهر هنا الطلبات التي يسندها المؤسس إلى حسابك.": ["Kurucunun hesabınıza atadığı siparişler burada görünür.", "Orders assigned to your account by the founder appear here."],
  "الطلب النشط": ["Aktif sipariş", "Active order"],
  "مشاركة الموقع متوقفة مؤقتاً.": ["Konum paylaşımı geçici olarak duraklatıldı.", "Location sharing is paused."],
  "تبدأ مشاركة الموقع بعد قبول التوصيلة.": ["Konum paylaşımı teslimatı kabul ettikten sonra başlar.", "Location sharing starts after you accept the delivery."],
  "عنوان التسليم": ["Teslimat adresi", "Delivery address"],
  "عنوان الزبون": ["Müşteri adresi", "Customer address"],
  "موقع السائق": ["Sürücü konumu", "Driver location"],
  "موقعك": ["Konumunuz", "Your location"],
  "موقع المحل": ["Mağaza konumu", "Store location"],
  "تم الاستلام": ["Teslim alındı", "Picked up"],
  "تأكيد استلام": ["Teslim alındığını onayla", "Confirm pickup"],
  "قبول التوصيلة وبدء مشاركة الموقع": ["Teslimatı kabul et ve konum paylaşımını başlat", "Accept delivery and start sharing location"],
  "بانتظار إذن الموقع لتحديث مسار التوصيل.": ["Teslimat rotasını güncellemek için konum izni bekleniyor.", "Waiting for location permission to update the delivery route."],
  "تعذر تحديث الموقع. تحقق من الاتصال.": ["Konum güncellenemedi. Bağlantınızı kontrol edin.", "Could not update location. Check your connection."],
  "تعذر الوصول للموقع. اسمح بإذن الموقع من إعدادات المتصفح.": ["Konuma erişilemiyor. Tarayıcı ayarlarından konum izni verin.", "Location unavailable. Allow location access in browser settings."],
  "موقعك مباشر للزبون والمؤسس.": ["Konumunuz müşteri ve kurucuya canlı gösteriliyor.", "Your live location is visible to the customer and founder."],
  "يشارك التطبيق موقعك مع هذا الزبون والمؤسس فقط أثناء التوصيل النشط. يتطلب التتبع إذن الموقع واتصالاً بالإنترنت.": ["Konumunuz yalnızca aktif teslimat sırasında bu müşteri ve kurucuyla paylaşılır. İzleme için konum izni ve internet gerekir.", "Your location is shared only with this customer and the founder during an active delivery. Tracking requires location permission and internet access."],
  "استئناف مشاركة الموقع": ["Konum paylaşımını sürdür", "Resume location sharing"],
  "إيقاف مشاركة الموقع مؤقتاً": ["Konum paylaşımını duraklat", "Pause location sharing"],
  "قبول التوصيلة أولاً": ["Önce teslimatı kabul edin", "Accept the delivery first"],
  "المبلغ النقدي عند التسليم": ["Teslimatta alınacak nakit", "Cash due on delivery"],
  "لا يوجد سجل توصيل بعد.": ["Henüz teslimat geçmişi yok.", "No delivery history yet."],
  "نقطة التسليم على الخريطة": ["Haritada teslimat noktası", "Delivery point on map"],
  "استخدم موقعي الحالي": ["Mevcut konumumu kullan", "Use my current location"],
  "اسمح بإذن الموقع، ثم حرّك العلامة أو اضغط على الخريطة لتصحيح النقطة.": ["Konum izni verin; ardından işareti sürükleyin veya noktayı düzeltmek için haritaya dokunun.", "Allow location access, then drag the marker or click the map to adjust the pin."],
  "أوافق على مشاركة موقع التسليم مع السائق المكلّف والمؤسس لمتابعة هذا الطلب.": ["Bu sipariş için teslimat konumumun atanmış sürücü ve kurucuyla paylaşılmasını kabul ediyorum.", "I agree to share this delivery location with the assigned driver and founder for this order."],
  "تُرسل إحداثيات الطلب إلى قاعدة بيانات AURA، ويستطيع مزوّد الخريطة معرفة المنطقة الظاهرة عبر طلبات الخرائط.": ["Sipariş koordinatları AURA veritabanına gönderilir; harita sağlayıcısı döşeme isteklerinden görüntülenen bölgeyi görebilir.", "Order coordinates are sent to AURA's database; the map provider can infer the displayed area from tile requests."],
  "اضغط على الخريطة أو اسحب العلامة لتحديد مدخل المحل. يلزم تحديد مواقع المحلات قبل إسناد الطلب.": ["Mağaza girişini işaretlemek için haritaya dokunun veya işareti sürükleyin. Sipariş atamadan önce mağazaların konumları gereklidir.", "Click the map or drag the marker to set the store entrance. Store locations are required before assigning deliveries."],
  "تعذر تحميل مكتبة الخرائط. تحقق من الاتصال ثم أعد فتح الصفحة.": ["Harita kitaplığı yüklenemedi. Bağlantınızı kontrol edip sayfayı yeniden açın.", "Could not load the map library. Check your connection and reopen the page."],
  "حدد نقطة التسليم على الخريطة قبل تأكيد الطلب.": ["Siparişi onaylamadan önce haritada teslimat noktasını seçin.", "Choose a delivery point on the map before confirming the order."],
  "وافق على مشاركة موقع الطلب مع السائق المكلّف لإكمال التوصيل.": ["Teslimat için konum paylaşımını onaylayın.", "Consent to location sharing with the assigned driver to complete delivery."],
  "إحداثيات موقع المحل غير صالحة.": ["Mağaza koordinatları geçersiz.", "Store coordinates are invalid."],
  "المتصفح لا يدعم تحديد الموقع.": ["Tarayıcı konum belirlemeyi desteklemiyor.", "This browser does not support geolocation."],
  "تم تحديد موقعك. اسحب العلامة أو اضغط على الخريطة لتعديله.": ["Konumunuz bulundu. Düzeltmek için işareti sürükleyin veya haritaya dokunun.", "Your location is set. Drag the marker or click the map to adjust it."],
  "لم نتمكن من تحديد موقعك. اسمح بالوصول للموقع أو اختر نقطة على الخريطة.": ["Konumunuz belirlenemedi. Konum izni verin veya haritada bir nokta seçin.", "Could not determine your location. Allow access or choose a point on the map."],
  "إدارة السائقين وتأكيد استلام الطلبات ومبالغ الدفع عند التسليم.": ["Sürücüleri yönetin; sipariş alımlarını ve kapıda tahsilatı doğrulayın.", "Manage drivers, pickups, and cash collection at delivery."],
  "طلبات انضمام السائقين": ["Sürücü başvuruları", "Driver applications"],
  "يجب تحديد مواقع المحلات قبل إسناد الطلب.": ["Sipariş atamadan önce mağaza konumları belirlenmelidir.", "Store locations must be set before assigning the delivery."],
  "تعذر حساب مسار الطرق؛ يعرض التطبيق نقاط التوقف والمسار التقريبي.": ["Yol rotası hesaplanamadı; duraklar ve yaklaşık rota gösteriliyor.", "Road routing failed; showing stops and an approximate route."],
  "غير متوفر": ["Kullanılamıyor", "Unavailable"],
  "أماكن قريبة": ["Yakındaki yerler", "Nearby places"],
  "نوع المكان": ["Yer türü", "Place type"],
  "كل الأماكن": ["Tüm yerler", "All places"],
  "مطاعم ومقاهي": ["Restoran ve kafeler", "Restaurants and cafes"],
  "بقالات وسوبرماركت": ["Market ve süpermarketler", "Groceries and supermarkets"],
  "محطات وقود": ["Akaryakıt istasyonları", "Fuel stations"],
  "فنادق": ["Oteller", "Hotels"],
  "صالات رياضية": ["Spor salonları", "Gyms"],
  "مشافٍ حكومية": ["Devlet hastaneleri", "Public hospitals"],
  "مشافٍ خاصة": ["Özel hastaneler", "Private hospitals"],
  "تأجير سيارات": ["Araç kiralama", "Car rentals"],
  "أماكن قريبة في تركيا": ["Türkiye'de yakındaki yerler", "Nearby places in Türkiye"],
  "استكشف الخدمات القريبة في المنطقة التي تختارها على الخريطة.": ["Haritada seçtiğiniz bölgedeki yakın hizmetleri keşfedin.", "Explore nearby services in the map area you choose."],
  "استخدم موقعي": ["Konumumu kullan", "Use my location"],
  "موقعك الحالي": ["Mevcut konumunuz", "Your current location"],
  "يرسل مزود بلاطات الخريطة المنطقة الظاهرة أثناء العرض. لا يُرسل نطاق المنطقة إلى Overpass إلا بعد موافقتك والضغط على البحث. الموقع الجغرافي لا يُطلب إلا عند ضغط زر استخدام موقعي.": ["Harita döşeme sağlayıcısı, haritayı görüntülerken gösterilen alanı alır. Bölge sınırı yalnızca onay verip arama düğmesine bastığınızda Overpass'a gönderilir. Konumunuz yalnızca Konumumu kullan düğmesine bastığınızda istenir.", "The map-tile provider receives the visible area while the map is displayed. The viewport is sent to Overpass only after you consent and press Search. Device location is requested only when you press Use my location."],
  "ابحث في المنطقة الظاهرة": ["Görüntülenen alanda ara", "Search this map area"],
  "تغطية OpenStreetMap قد تكون ناقصة. قد لا تتوفر بيانات بعض الأماكن، وتصنيف المشافي الحكومية والخاصة يعتمد على الوسوم التي أضافها المساهمون.": ["OpenStreetMap verileri eksik olabilir. Bazı yerler bulunmayabilir; devlet/özel hastane sınıflandırması katkıda bulunanların eklediği etiketlere bağlıdır.", "OpenStreetMap coverage may be incomplete. Some places may be missing, and public/private hospital classification depends on contributor-added tags."],
  "الخريطة تغطي تركيا. قرّب إلى الحي، وافق على مشاركة المنطقة، ثم ابحث.": ["Harita Türkiye'yi gösterir. Mahalleye yakınlaştırın, alan paylaşımına izin verin ve arayın.", "The map covers Türkiye. Zoom to a neighborhood, consent to sharing the area, then search."],
  "قرّب الخريطة إلى مستوى الحي لعرض الأماكن القريبة.": ["Yakındaki yerleri görmek için haritayı mahalle düzeyine yakınlaştırın.", "Zoom in to neighborhood level to view nearby places."],
  "جارٍ البحث في OpenStreetMap عن الأماكن ضمن المنطقة الظاهرة...": ["Görüntülenen alandaki yerler OpenStreetMap'te aranıyor...", "Searching OpenStreetMap for places in the visible area..."],
  "خدمة الخرائط مزدحمة. انتظر قليلاً ثم أعد المحاولة.": ["Harita hizmeti yoğun. Biraz bekleyip tekrar deneyin.", "The map service is busy. Wait a moment and try again."],
  "انتهت مهلة البحث. حرّك الخريطة أو أعد البحث بعد قليل.": ["Arama zaman aşımına uğradı. Haritayı hareket ettirin veya biraz sonra tekrar arayın.", "The search timed out. Move the map or try again shortly."],
  "لم نعثر على أماكن مدرجة في هذه المنطقة.": ["Bu bölgede listelenmiş yer bulunamadı.", "No mapped places found in this area."],
  "تعذر تحميل الأماكن. تحقق من الاتصال وحاول مجدداً.": ["Yerler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.", "Places could not be loaded. Check your connection and try again."],
  "مشفى (التصنيف غير معروف)": ["Hastane (türü bilinmiyor)", "Hospital (classification unknown)"],
  "عرض على OpenStreetMap": ["OpenStreetMap'te görüntüle", "View on OpenStreetMap"],
  "جارٍ تحديد موقعك...": ["Konumunuz belirleniyor...", "Locating you..."],
  "تم تحديد موقعك. قرّب الخريطة وابحث بعد الموافقة.": ["Konumunuz bulundu. Haritayı yakınlaştırıp onay verdikten sonra arayın.", "Your location is set. Zoom in and search after consenting."],
  "تعذر تحديد موقعك. اسمح بإذن الموقع أو حرّك الخريطة يدوياً.": ["Konumunuz belirlenemedi. Konum izni verin veya haritayı elle hareket ettirin.", "Could not locate you. Allow location access or move the map manually."],
  "تمت إضافة الرصيد الترويجي.": ["Promosyon bakiyesi eklendi.", "Promotional credit granted."],
  "أدخل قيمة ترويجية صحيحة أكبر من صفر.": ["Sıfırdan büyük geçerli bir promosyon tutarı girin.", "Enter a valid promotional amount greater than zero."],
  "تم إيقاف البحث ومشاركة المنطقة الظاهرة.": ["Arama ve görüntülenen alan paylaşımı durduruldu.", "Search and sharing of the visible area have stopped."],
  "تم العثور على": ["Bulunan yer sayısı:", "Places found:"],
  "مكاناً في المنطقة الظاهرة.": ["görüntülenen alanda.", "in the visible area."],
  "استخدم رصيداً ترويجياً": ["Promosyon bakiyesi kullan", "Use promotional credit"],
  "المتاح": ["Kullanılabilir", "Available"],
  "الرصيد المستخدم": ["Kullanılan bakiye", "Credit used"],
  "رصيد مستخدم في الطلب": ["Siparişte kullanılan bakiye", "Credit used on order"],
  "رصيد مسترجع بعد إلغاء الطلب": ["Sipariş iptali sonrası iade edilen bakiye", "Credit refunded after order cancellation"],
  "المتبقي نقداً عند الاستلام": ["Teslimatta kalan nakit", "Cash due on delivery"],
  "إجمالي الطلب": ["Sipariş toplamı", "Order total"],
  "الدفع المتبقي نقداً عند الاستلام.": ["Kalan tutar kapıda nakit ödenir.", "The remaining balance is cash on delivery."],
  "يُخصم الرصيد الترويجي من الإجمالي، وتدفع الباقي نقداً عند الاستلام. قد يتغيّر المجموع إذا لم يتوفر منتج؛ سيتواصل المحل لتأكيد البديل.": ["Promosyon bakiyesi toplamdan düşülür; kalan tutarı kapıda nakit ödersiniz. Ürün yoksa toplam değişebilir; mağaza alternatif için sizinle iletişime geçer.", "Promotional credit is deducted from the total, and you pay the rest in cash on delivery. If an item is unavailable, the total may change and the store will contact you about a replacement."],
  "Credit applied to order": ["Siparişte promosyon bakiyesi kullanıldı", "Promotional credit applied to order"],
  "Credit refunded after order cancellation": ["İptal edilen siparişin promosyon bakiyesi iade edildi", "Promotional credit refunded after order cancellation"],
  "تسجيل الدخول باستخدام Google": ["Google ile giriş yap", "Sign in with Google"],
  "تعذّر تسجيل الدخول بالهاتف. تأكد من تفعيل Phone وربط مزوّد SMS في Supabase؛ وإن كان الرقم جديداً فاختر إنشاء حساب. استخدم البريد الإلكتروني أو Google مؤقتاً.": ["Telefonla giriş başarısız. Supabase'te Phone'un etkin ve bir SMS sağlayıcısının bağlı olduğunu kontrol edin; numara yeniyse hesap oluşturmayı seçin. Şimdilik e-posta veya Google kullanın.", "Phone sign-in failed. Check that Phone is enabled and an SMS provider is connected in Supabase; if this is a new number, choose Create account. Use email or Google for now."],
  "تحقق من بريدك الإلكتروني عبر رسالة التأكيد قبل تسجيل الدخول.": ["Giriş yapmadan önce onay e-postasındaki bağlantıyı açın.", "Confirm your email using the message sent to your inbox before signing in."],
  "البريد الإلكتروني أو كلمة المرور غير صحيحة.": ["E-posta adresi veya parola yanlış.", "The email or password is incorrect."],
  "تأكيد إضافي للحساب": ["Ek hesap doğrulaması", "Additional account verification"],
  "إعداد التحقق بخطوتين": ["İki aşamalı doğrulamayı ayarlayın", "Set up two-step verification"],
  "رمز QR لإعداد Authenticator": ["Authenticator kurulumu için QR kodu", "Authenticator setup QR code"],
  "امسح رمز QR بتطبيق Authenticator، ثم أدخل الرمز المكوّن من ستة أرقام.": ["QR kodunu bir kimlik doğrulayıcı uygulamayla tarayın, ardından altı haneli kodu girin.", "Scan the QR code with an authenticator app, then enter the six-digit code."],
  "أدخل الرمز الحالي من تطبيق Authenticator لتأكيد حسابك.": ["Hesabınızı doğrulamak için kimlik doğrulayıcı uygulamanızdaki güncel kodu girin.", "Enter the current code from your authenticator app to verify your account."],
  "المفتاح اليدوي لإعداد Authenticator": ["Authenticator kurulumu için manuel anahtar", "Manual authenticator setup key"],
  "رمز Authenticator المكوّن من ستة أرقام": ["Altı haneli Authenticator kodu", "Six-digit authenticator code"],
  "تأكيد الرمز والمتابعة": ["Kodu doğrula ve devam et", "Verify code and continue"],
  "رمز التحقق غير صحيح أو انتهت صلاحيته. تحقق من تطبيق Authenticator وحاول مجدداً.": ["Doğrulama kodu yanlış veya süresi dolmuş. Authenticator uygulamanızı kontrol edip tekrar deneyin.", "The verification code is incorrect or expired. Check your authenticator app and try again."],
  "تعذر بدء التحقق بخطوتين. تحقق من الاتصال وحاول مجدداً.": ["İki aşamalı doğrulama başlatılamadı. Bağlantınızı kontrol edip tekrar deneyin.", "Could not start two-step verification. Check your connection and try again."],
  "تعذر عرض رمز QR. أدخل المفتاح اليدوي في تطبيق Authenticator.": ["QR kodu gösterilemiyor. Manuel anahtarı Authenticator uygulamanıza girin.", "Could not display the QR code. Enter the manual key in your authenticator app."],
  "يتعذر التحقق الآن. تحقق من الوقت واتصال الإنترنت وحاول مجدداً.": ["Şu anda doğrulanamıyor. Saati ve internet bağlantınızı kontrol edip tekrar deneyin.", "Could not verify right now. Check your device time and internet connection, then try again."],
  "جارٍ التحقق من الرمز...": ["Kod doğrulanıyor...", "Verifying code..."],
  "تاريخ الميلاد": ["Doğum tarihi", "Date of birth"],
  "يجب أن يكون عمرك 15 عاماً على الأقل لإكمال التسجيل.": ["Kaydı tamamlamak için en az 15 yaşında olmalısınız.", "You must be at least 15 years old to complete registration."],
  "أكمل بيانات حسابك": ["Hesap bilgilerinizi tamamlayın", "Complete your account"],
  "أضف تاريخ ميلادك لإكمال التسجيل. يجب أن يكون عمرك 15 عاماً على الأقل.": ["Kaydı tamamlamak için doğum tarihinizi ekleyin. En az 15 yaşında olmalısınız.", "Add your date of birth to complete registration. You must be at least 15."],
  "حفظ تاريخ الميلاد والمتابعة": ["Doğum tarihini kaydet ve devam et", "Save date of birth and continue"],
  "تعذر حفظ تاريخ الميلاد. تحقق من إعداد قاعدة البيانات وحاول مجدداً.": ["Doğum tarihi kaydedilemedi. Veritabanı ayarlarını kontrol edip tekrar deneyin.", "Could not save your date of birth. Check the database setup and try again."],
  "أدخل تاريخ ميلاد صالحاً.": ["Geçerli bir doğum tarihi girin.", "Enter a valid date of birth."],
  "تثبيت AURA على الجهاز": ["AURA'yı cihaza yükle", "Install AURA on this device"],
  "افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».": ["Tarayıcı menüsünü açıp “Ana ekrana ekle” veya “Uygulamayı yükle” seçeneğini seçin.", "Open your browser menu and choose “Add to Home Screen” or “Install app”."],
  "تم تثبيت AURA على الجهاز.": ["AURA cihaza yüklendi.", "AURA has been installed on this device."],
  "لم يكتمل تثبيت التطبيق. يمكنك المحاولة مجدداً من قائمة المتصفح.": ["Uygulama yüklenmedi. Tarayıcı menüsünden tekrar deneyebilirsiniz.", "App installation was not completed. You can try again from the browser menu."],
  "تعذر فتح خيار تثبيت التطبيق.": ["Uygulama yükleme seçeneği açılamadı.", "Could not open the app installation prompt."],
  "تأكيد بريد Google": ["Google e-postasını doğrula", "Verify Google email"],
  "اطلب رمز التحقق من الزر أدناه، ثم أدخله لإكمال تسجيل الدخول.": ["Doğrulama kodunu aşağıdaki düğmeden isteyin, ardından girişinizi tamamlamak için kodu girin.", "Request a verification code with the button below, then enter it to finish signing in."],
  "أدخل رمز التحقق المرسل إلى بريد Google لإكمال تسجيل الدخول.": ["Girişi tamamlamak için Google e-postanıza gönderilen doğrulama kodunu girin.", "Enter the verification code sent to your Google email to finish signing in."],
  "رمز البريد المكوّن من ستة أرقام": ["Altı haneli e-posta kodu", "Six-digit email code"],
  "تأكيد البريد والمتابعة": ["E-postayı doğrula ve devam et", "Verify email and continue"],
  "إرسال أو إعادة إرسال الرمز": ["Kodu gönder veya yeniden gönder", "Send or resend code"],
  "يتم إرسال رمز التحقق...": ["Doğrulama kodu gönderiliyor...", "Sending verification code..."],
  "أُرسل الرمز. أدخله خلال عشر دقائق.": ["Kod gönderildi. On dakika içinde girin.", "Code sent. Enter it within ten minutes."],
  "تعذر إرسال الرمز. تحقق من إعداد خدمة البريد وحاول مجدداً.": ["Kod gönderilemedi. E-posta hizmeti ayarlarını kontrol edip tekrar deneyin.", "Could not send the code. Check the email service setup and try again."],
  "انتظر دقيقة قبل طلب رمز آخر.": ["Yeni kod istemeden önce bir dakika bekleyin.", "Wait one minute before requesting another code."],
  "انتظر قليلاً قبل طلب رمز جديد.": ["Yeni kod istemeden önce biraz bekleyin.", "Wait a little before requesting another code."],
  "يتم التحقق...": ["Doğrulanıyor...", "Verifying..."],
  "الرمز غير صحيح أو انتهت صلاحيته. تحقق منه وحاول مجدداً.": ["Kod yanlış veya süresi dolmuş. Kontrol edip tekrar deneyin.", "The code is incorrect or expired. Check it and try again."],
  "أدخل رمزاً مكوّناً من ستة أرقام.": ["Altı haneli bir kod girin.", "Enter a six-digit code."],
  "تعذر التحقق الآن. حاول مجدداً بعد قليل.": ["Doğrulama şu anda yapılamıyor. Biraz sonra tekrar deneyin.", "Could not verify right now. Try again shortly."],
  "لا يمكن استخدام هذا الحساب. تحقق من بريد Google أو تواصل مع الدعم.": ["Bu hesap kullanılamıyor. Google e-postanızı kontrol edin veya destekle iletişime geçin.", "This account can't be used. Check your Google email or contact support."]
};
const localeOptions = { ar: "ar-TR", tr: "tr-TR", en: "en-TR" };
const copyKeys = Object.keys(copy).sort((a, b) => b.length - a.length);
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
function translateText(value) {
  const language = state?.settings?.language || "ar";
  if (language === "ar") return value;
  const exact = copy[value];
  if (exact) return exact[language === "tr" ? 0 : 1];
  return copyKeys.reduce((text, source) => {
    const target = copy[source][language === "tr" ? 0 : 1];
    const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const leftBoundary = source.startsWith(" ") ? "" : "(?<![\\p{L}\\p{N}])";
    const rightBoundary = source.endsWith(" ") ? "" : "(?![\\p{L}\\p{N}])";
    const bounded = new RegExp(`${leftBoundary}${escaped}${rightBoundary}`, "gu");
    return text.replace(bounded, target);
  }, value);
}
function translateDom(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("#language-select, [data-no-translate]")) continue;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    node.nodeValue = translateText(originalText.get(node));
  }
  root.querySelectorAll("[placeholder], [aria-label], [title]").forEach(element => {
    if (element.closest("[data-no-translate]") || (element.matches("option") && element.closest("#language-select"))) return;
    if (!originalAttributes.has(element)) originalAttributes.set(element, {});
    const originals = originalAttributes.get(element);
    for (const attribute of ["placeholder", "aria-label", "title"]) {
      if (element.hasAttribute(attribute)) {
        if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
        element.setAttribute(attribute, translateText(originals[attribute]));
      }
    }
  });
}
const categories = ["الكل", "خضار وفواكه", "مواد غذائية", "بهارات", "مكسرات وموالح", "ألبان وأجبان"];
const nearbyCategories = [
  ["all", "كل الأماكن"],
  ["restaurants", "مطاعم ومقاهي"],
  ["groceries", "بقالات وسوبرماركت"],
  ["fuel", "محطات وقود"],
  ["hotels", "فنادق"],
  ["gyms", "صالات رياضية"],
  ["public-hospitals", "مشافٍ حكومية"],
  ["private-hospitals", "مشافٍ خاصة"],
  ["car-rental", "تأجير سيارات"]
];
const statusLabels = {
  new: ["بانتظار المحلات", "warning"],
  preparing: ["قيد التجهيز", "info"],
  ready: ["جاهز للاستلام", "info"],
  assigned: ["بانتظار السائق", "warning"],
  accepted: ["السائق يجمع الطلب", "info"],
  picked: ["مع السائق", "info"],
  delivered: ["تم التسليم", "success"],
  cancelled: ["ملغي", "danger"]
};
const viewTitles = {
  overview: "نظرة عامة", market: "تسوّق من محلات الحي", orders: "إدارة الطلبات",
  shops: "إدارة المحلات والمنتجات", drivers: "السائقون والتوصيل", settings: "إعدادات المنصة",
  "customer-home": "الرئيسية", "customer-orders": "طلباتي", "seller-overview": "لوحة البائع",
  "seller-orders": "طلبات المحل", "seller-products": "منتجاتي", "seller-applications": "طلبات البائعين",
  "driver-home": "توصيلاتي", "driver-history": "سجل التوصيل", "driver-applications": "طلبات السائقين",
  "nearby-map": "خريطة العالم"
};
const roleProfiles = {
  customer: {
    name: "زبون تجريبي", subtitle: "واجهة التسوق", home: "customer-home",
    views: ["customer-home", "market", "customer-orders", "nearby-map"],
    navigation: [["customer-home", "⌂", "الرئيسية"], ["market", "▦", "تسوّق"], ["nearby-map", "⌖", "خريطة العالم"], ["customer-orders", "▤", "طلباتي"]],
    noteTitle: "من محلات حارتك", noteCopy: "اطلب من أكثر من محل، ودع سائقنا يجمعها لك.",
    noteAction: "ابدأ التسوّق", noteView: "market"
  },
  seller: {
    name: "بائع تجريبي", subtitle: "إدارة المحل", home: "seller-overview",
    views: ["seller-overview", "seller-orders", "seller-products"],
    navigation: [["seller-overview", "⌂", "لوحة البائع"], ["seller-orders", "▤", "طلبات المحل"], ["seller-products", "▦", "منتجاتي"]],
    noteTitle: "مساحة محلك", noteCopy: "حدّث منتجاتك وتابع طلبات زبائنك من مكان واحد.",
    noteAction: "إدارة المنتجات", noteView: "seller-products"
  },
  founder: {
    name: "مؤسس المنصة", subtitle: "إدارة AURA", home: "overview",
    views: ["overview", "orders", "shops", "drivers", "settings", "seller-applications", "driver-applications"],
    navigation: [["overview", "⌂", "نظرة عامة"], ["orders", "▤", "الطلبات"], ["shops", "⌂", "المحلات"], ["seller-applications", "✓", "طلبات البائعين"], ["driver-applications", "✓", "طلبات السائقين"], ["drivers", "➤", "السائقون"], ["settings", "⚙", "الإعدادات"]],
    noteTitle: "إدارة السوق", noteCopy: "راجع الطلبات والمحلات والتوصيل من لوحة المنصة.",
    noteAction: "عرض الطلبات", noteView: "orders"
  },
  driver: {
    name: "سائق", subtitle: "واجهة السائق", home: "driver-home",
    views: ["driver-home", "driver-history"],
    navigation: [["driver-home", "➤", "توصيلاتي"], ["driver-history", "▤", "السجل"]],
    noteTitle: "توصيل آمن", noteCopy: "شارك موقعك فقط أثناء التوصيل النشط.",
    noteAction: "عرض توصيلاتي", noteView: "driver-home"
  }
};
const seed = {
  settings: { area: "مرعش", deliveryFee: 150, extraShopFee: 30, language: "ar", theme: "light", activeRole: "customer", sellerStoreId: "s1" },
  stores: [
    { id: "s1", name: "دكان أبو أحمد", category: "مواد غذائية", neighborhood: "يني شهير", emoji: "🏪", active: true },
    { id: "s2", name: "محمصة الربيع", category: "مكسرات وموالح", neighborhood: "دولقدير أوغلو", emoji: "🥜", active: true },
    { id: "s3", name: "بهارات الشام", category: "بهارات", neighborhood: "يني شهير", emoji: "🌶️", active: true },
    { id: "s4", name: "خيرات الدار", category: "خضار وفواكه", neighborhood: "أون إيكي شباط", emoji: "🍎", active: true }
  ],
  products: [
    { id: "p1", storeId: "s1", name: "زيت زيتون بكر", category: "مواد غذائية", unit: "ليتر", price: 185, emoji: "🫒", active: true },
    { id: "p2", storeId: "s1", name: "برغل خشن", category: "مواد غذائية", unit: "كغ", price: 42, emoji: "🌾", active: true },
    { id: "p3", storeId: "s1", name: "عدس أحمر", category: "مواد غذائية", unit: "كغ", price: 55, emoji: "🫘", active: true },
    { id: "p4", storeId: "s1", name: "زعتر أخضر", category: "مواد غذائية", unit: "علبة", price: 68, emoji: "🌿", active: true },
    { id: "p5", storeId: "s2", name: "فستق حلبي", category: "مكسرات وموالح", unit: "250 غ", price: 140, emoji: "🥜", active: true },
    { id: "p6", storeId: "s2", name: "بزر دوار الشمس", category: "مكسرات وموالح", unit: "كغ", price: 95, emoji: "🌻", active: true },
    { id: "p7", storeId: "s2", name: "ذرة محمصة", category: "مكسرات وموالح", unit: "250 غ", price: 48, emoji: "🍿", active: true },
    { id: "p8", storeId: "s3", name: "بهار مشكل", category: "بهارات", unit: "100 غ", price: 38, emoji: "🫙", active: true },
    { id: "p9", storeId: "s3", name: "سماق بلدي", category: "بهارات", unit: "100 غ", price: 45, emoji: "🧂", active: true },
    { id: "p10", storeId: "s3", name: "كمون مطحون", category: "بهارات", unit: "100 غ", price: 32, emoji: "🌶️", active: true },
    { id: "p11", storeId: "s4", name: "طماطم طازجة", category: "خضار وفواكه", unit: "كغ", price: 32, emoji: "🍅", active: true },
    { id: "p12", storeId: "s4", name: "تفاح أحمر", category: "خضار وفواكه", unit: "كغ", price: 49, emoji: "🍎", active: true }
  ],
  drivers: [
    { id: "d1", name: "محمد الخطيب", phone: "05xx xxx xx 14", vehicle: "دراجة نارية", active: true },
    { id: "d2", name: "أحمد العلي", phone: "05xx xxx xx 27", vehicle: "سيارة", active: true }
  ],
  orders: []
};

function loadState() {
  const freshState = structuredClone(seed);
  let preferences = {};
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      preferences = parsed.settings || parsed;
    }
  } catch (error) {
    console.error("تعذر تحميل تفضيلات AURA:", error);
  }
  freshState.settings.language = ["ar", "tr", "en"].includes(preferences.language) ? preferences.language : "ar";
  freshState.settings.theme = ["light", "dark"].includes(preferences.theme) ? preferences.theme : "light";
  freshState.stores = [];
  freshState.products = [];
  freshState.drivers = [];
  freshState.orders = [];
  freshState.sellerApplications = [];
  freshState.driverApplications = [];
  freshState.driverLocations = [];
  freshState.driverLocationPoints = [];
  freshState.nearbyPlaces = [];
  return freshState;
}

let state = loadState();
let currentUser = null;
let currentProfile = null;
let activeRole = "customer";
let activeView = roleProfiles.customer.home;
let authMode = "login";
let authMethod = "email";
let authOtpSent = false;
let authPendingPhone = "";
let authPendingBirthDate = "";
let authPendingDisplayName = "";
let deferredInstallPrompt = null;
let googleEmailOtpBusy = false;
let founderMfaBusy = false;
let founderMfaState = null;
let authMessage = null;
let authMessageType = "error";
let profileLoadingUserId = null;
let sellerApplication = null;
let driverApplication = null;
let currentDriver = null;
let selectedCategory = "الكل";
let selectedStoreId = "";
let selectedMarketStore = "all";
let productSearch = "";
let cart = {};
let toastTimer;
let driverWatchId = null;
let watchedOrderId = null;
let driverTrackingPaused = false;
let lastLocationSentAt = 0;
let trackingChannels = [];
let nearbyCategory = "all";
let nearbyConsent = false;
const mapInstances = new Map();
const supabaseConfig = window.AURA_SUPABASE_CONFIG || {};
function normalizeTurkeyPhone(value) {
  let digits = String(value).replace(/\D/g, "");
  if (digits.startsWith("90")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (!/^5\d{9}$/.test(digits)) return null;
  return `+90${digits}`;
}
function createSupabaseClient() {
  if (!window.supabase?.createClient || !supabaseConfig.url || !supabaseConfig.anonKey) return null;
  try {
    const endpoint = new URL(supabaseConfig.url);
    const localEndpoint = ["localhost", "127.0.0.1", "::1"].includes(endpoint.hostname);
    if (endpoint.protocol !== "https:" && !(endpoint.protocol === "http:" && localEndpoint)) {
      throw new Error("يجب استخدام HTTPS لرابط Supabase.");
    }
    return window.supabase.createClient(endpoint.toString(), supabaseConfig.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
  } catch (error) {
    console.error("إعداد Supabase غير صالح:", error);
    return null;
  }
}
const supabaseClient = createSupabaseClient();
const mapTileUrl = supabaseConfig.mapTileUrl || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const mapAttribution = supabaseConfig.mapAttribution
  || '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors';
const routingUrl = String(supabaseConfig.routingUrl || "").replace(/\/+$/, "");
const overpassUrl = supabaseConfig.overpassUrl || "https://overpass-api.de/api/interpreter";
const defaultMapCenter = [37.5753, 36.9228];
const worldMapCenter = [20, 0];

function clearMaps() {
  for (const mapState of mapInstances.values()) {
    if (mapState.nearbyTimer) clearTimeout(mapState.nearbyTimer);
    mapState.nearbyAbort?.abort();
    mapState.map.remove();
  }
  mapInstances.clear();
}
function clearMap(id) {
  const mapState = mapInstances.get(id);
  if (mapState) {
    if (mapState.nearbyTimer) clearTimeout(mapState.nearbyTimer);
    mapState.nearbyAbort?.abort();
    mapState.map.remove();
    mapInstances.delete(id);
  }
}
function scheduleMapResize(key, map, delay = 100) {
  window.setTimeout(() => {
    if (mapInstances.get(key)?.map === map) map.invalidateSize();
  }, delay);
}
function clearTrackingChannels() {
  trackingChannels.forEach(channel => supabaseClient?.removeChannel(channel));
  trackingChannels = [];
}
function stopDriverLocationTracking() {
  if (driverWatchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(driverWatchId);
  driverWatchId = null;
  watchedOrderId = null;
}
function makeMap(container, center, zoom = 14) {
  if (!window.L) {
    container.innerHTML = `<div class="map-error">${translateText("تعذر تحميل مكتبة الخرائط. تحقق من الاتصال ثم أعد فتح الصفحة.")}</div>`;
    return null;
  }
  const map = window.L.map(container, { scrollWheelZoom: false }).setView(center, zoom);
  window.L.tileLayer(mapTileUrl, {
    maxZoom: 19,
    attribution: mapAttribution
  }).addTo(map);
  return map;
}
function mapIcon(emoji, kind = "") {
  return window.L.divIcon({
    className: `aura-map-icon ${kind}`,
    html: `<span>${emoji}</span>`,
    iconSize: [34, 40],
    iconAnchor: [17, 36]
  });
}
function setMapMarker(mapState, key, latitude, longitude, emoji, title, draggable = false) {
  const coordinates = [latitude, longitude];
  if (mapState.markers[key]) {
    mapState.markers[key].setLatLng(coordinates);
    if (title && mapState.markers[key].getPopup()) mapState.markers[key].setPopupContent(escapeHtml(title));
    return mapState.markers[key];
  }
  const marker = window.L.marker(coordinates, {
    icon: mapIcon(emoji, key === "driver" ? "driver" : key === "destination" ? "destination" : "stop"),
    draggable
  }).addTo(mapState.map);
  if (title) marker.bindPopup(escapeHtml(title));
  mapState.markers[key] = marker;
  return marker;
}
function nearbyTagSelectors(category) {
  const groups = {
    restaurants: [["amenity", "restaurant"], ["amenity", "cafe"], ["amenity", "fast_food"]],
    groceries: [["shop", "supermarket"], ["shop", "convenience"]],
    fuel: [["amenity", "fuel"]],
    hotels: [["tourism", "hotel"], ["tourism", "motel"], ["tourism", "guest_house"]],
    gyms: [["leisure", "fitness_centre"]],
    "public-hospitals": [["amenity", "hospital"]],
    "private-hospitals": [["amenity", "hospital"]],
    "car-rental": [["amenity", "car_rental"]]
  };
  return category === "all" ? Object.values(groups).flat() : (groups[category] || []);
}
function nearbyFeatureCategory(tags) {
  if (tags.amenity === "hospital") {
    const publicText = `${tags["operator:type"] || ""} ${tags.ownership || ""} ${tags.operator || ""}`.toLowerCase();
    if (/public|government|ministry|devlet|sağlık bakanlığı/.test(publicText)) return "public-hospitals";
    if (/private|for-profit|özel/.test(publicText)) return "private-hospitals";
    return "hospital-unknown";
  }
  if (["restaurant", "cafe", "fast_food"].includes(tags.amenity)) return "restaurants";
  if (["supermarket", "convenience"].includes(tags.shop)) return "groceries";
  if (tags.amenity === "fuel") return "fuel";
  if (["hotel", "motel", "guest_house"].includes(tags.tourism)) return "hotels";
  if (tags.leisure === "fitness_centre") return "gyms";
  if (tags.amenity === "car_rental") return "car-rental";
  return "";
}
function nearbyFeatureLabel(category) {
  return nearbyCategories.find(([id]) => id === category)?.[1] || "مشفى (التصنيف غير معروف)";
}
function setNearbyMapStatus(message) {
  const status = document.querySelector("#nearby-map-status");
  if (status) status.textContent = translateText(message);
}
function nearbyQuery(bounds, zoom) {
  if (zoom < 12) return null;
  const center = bounds.getCenter();
  const south = Math.max(bounds.getSouth(), center.lat - 0.18);
  const north = Math.min(bounds.getNorth(), center.lat + 0.18);
  const west = Math.max(bounds.getWest(), center.lng - 0.18);
  const east = Math.min(bounds.getEast(), center.lng + 0.18);
  const box = [south, west, north, east].map(value => Number(value).toFixed(5)).join(",");
  const selectors = nearbyTagSelectors(nearbyCategory).map(([key, value]) =>
    `node["${key}"="${value}"](${box});way["${key}"="${value}"](${box});relation["${key}"="${value}"](${box});`
  ).join("");
  return `[out:json][timeout:25];(${selectors});out center tags;`;
}
function scheduleNearbySearch(mapState) {
  if (!nearbyConsent || !mapState.map.getContainer().isConnected) return;
  if (mapState.nearbyTimer) clearTimeout(mapState.nearbyTimer);
  mapState.nearbyTimer = setTimeout(() => fetchNearbyPlaces(mapState), 900);
}
async function fetchNearbyPlaces(mapState) {
  const requestId = mapState.nearbyRequestId = (mapState.nearbyRequestId || 0) + 1;
  const query = nearbyQuery(mapState.map.getBounds(), mapState.map.getZoom());
  if (!query) {
    setNearbyMapStatus("قرّب الخريطة إلى مستوى الحي لعرض الأماكن القريبة.");
    return;
  }
  const wait = Math.max(0, 1500 - (Date.now() - (mapState.lastNearbyRequestAt || 0)));
  if (wait) await new Promise(resolve => setTimeout(resolve, wait));
  if (requestId !== mapState.nearbyRequestId || !nearbyConsent || !mapState.map.getContainer().isConnected) return;
  mapState.nearbyAbort?.abort();
  const controller = new AbortController();
  mapState.nearbyAbort = controller;
  mapState.lastNearbyRequestAt = Date.now();
  const timeout = setTimeout(() => controller.abort(), 30000);
  setNearbyMapStatus("جارٍ البحث في OpenStreetMap عن الأماكن ضمن المنطقة الظاهرة...");
  try {
    const response = await fetch(overpassUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: `data=${encodeURIComponent(query)}`,
      signal: controller.signal
    });
    if (!response.ok) {
      if (response.status === 429) throw new Error("خدمة الخرائط مزدحمة. انتظر قليلاً ثم أعد المحاولة.");
      console.error("Overpass HTTP error:", response.status, response.statusText);
      throw new Error("تعذر تحميل الأماكن. تحقق من الاتصال وحاول مجدداً.");
    }
    const result = await response.json();
    if (controller.signal.aborted || requestId !== mapState.nearbyRequestId || !mapState.map.getContainer().isConnected) return;
    mapState.nearbyLayer.clearLayers();
    const places = (result.elements || []).flatMap(element => {
      const latitude = element.lat ?? element.center?.lat;
      const longitude = element.lon ?? element.center?.lon;
      if (!validCoordinates(Number(latitude), Number(longitude))) return [];
      const category = nearbyFeatureCategory(element.tags || {});
      if (!category) return [];
      if (nearbyCategory === "public-hospitals" && category !== "public-hospitals") return [];
      if (nearbyCategory === "private-hospitals" && category !== "private-hospitals") return [];
      const name = element.tags?.name || nearbyFeatureLabel(category);
      return [{ element, category, name, latitude: Number(latitude), longitude: Number(longitude) }];
    });
    state.nearbyPlaces = places;
    for (const place of places) {
      const icon = category => ({
        restaurants: "🍽️", groceries: "🛒", fuel: "⛽", hotels: "🏨", gyms: "🏋️",
        "public-hospitals": "🏥", "private-hospitals": "🏥", "hospital-unknown": "🏥",
        "car-rental": "🚗"
      })[category] || "•";
      const marker = window.L.marker([place.latitude, place.longitude], { icon: mapIcon(icon(place.category), "stop") });
      const osmUrl = `https://www.openstreetmap.org/${encodeURIComponent(place.element.type)}/${Number(place.element.id)}`;
      marker.bindPopup(`<strong>${escapeHtml(place.name)}</strong><br><span>${translateText(nearbyFeatureLabel(place.category))}</span><br><a href="${osmUrl}" target="_blank" rel="noreferrer">${translateText("عرض على OpenStreetMap")}</a>`);
      marker.addTo(mapState.nearbyLayer);
    }
    const countMessage = places.length ? `تم العثور على ${places.length} مكاناً في المنطقة الظاهرة.` : "لم نعثر على أماكن مدرجة في هذه المنطقة.";
    setNearbyMapStatus(countMessage);
  } catch (error) {
    if (error.name === "AbortError") {
      if (requestId === mapState.nearbyRequestId && mapState.map.getContainer().isConnected) {
        setNearbyMapStatus("انتهت مهلة البحث. حرّك الخريطة أو أعد البحث بعد قليل.");
      }
      return;
    }
    console.error("تعذر تحميل الأماكن القريبة:", error);
    setNearbyMapStatus(error.message === "خدمة الخرائط مزدحمة. انتظر قليلاً ثم أعد المحاولة."
      ? error.message
      : "تعذر تحميل الأماكن. تحقق من الاتصال وحاول مجدداً.");
  } finally {
    clearTimeout(timeout);
  }
}
function mountNearbyMap() {
  const container = document.querySelector("#nearby-map");
  if (!container) return;
  const map = makeMap(container, worldMapCenter, 2);
  if (!map) return;
  map.setMinZoom(2);
  const mapState = { map, markers: {}, nearbyLayer: window.L.layerGroup().addTo(map) };
  mapInstances.set("nearby-map", mapState);
  map.on("moveend", () => scheduleNearbySearch(mapState));
  scheduleMapResize("nearby-map", map);
  if (nearbyConsent) scheduleNearbySearch(mapState);
}
function validCoordinates(latitude, longitude) {
  return Number.isFinite(latitude) && Number.isFinite(longitude)
    && latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
}
function hasStoredCoordinates(latitude, longitude) {
  return latitude !== null && latitude !== undefined && latitude !== ""
    && longitude !== null && longitude !== undefined && longitude !== ""
    && validCoordinates(Number(latitude), Number(longitude));
}
function readCoordinates(latitudeInput, longitudeInput) {
  const latitudeValue = String(latitudeInput?.value || "").trim();
  const longitudeValue = String(longitudeInput?.value || "").trim();
  if (!latitudeValue || !longitudeValue) return null;
  const latitude = Number(latitudeValue);
  const longitude = Number(longitudeValue);
  return validCoordinates(latitude, longitude) ? [latitude, longitude] : null;
}
function optionalCoordinate(value) {
  const text = String(value || "").trim();
  if (!text) return null;
  const coordinate = Number(text);
  return Number.isFinite(coordinate) ? coordinate : null;
}
function writeLocationInputs(latitudeInput, longitudeInput, latitude, longitude) {
  latitudeInput.value = latitude.toFixed(6);
  longitudeInput.value = longitude.toFixed(6);
}
function setPinnedLocation(mapState, latitudeInput, longitudeInput, latitude, longitude, title) {
  writeLocationInputs(latitudeInput, longitudeInput, latitude, longitude);
  setMapMarker(mapState, "pin", latitude, longitude, "⌖", title, true);
  mapState.map.setView([latitude, longitude], Math.max(mapState.map.getZoom(), 16));
  scheduleMapResize(mapState.mapKey, mapState.map, 50);
}
function mountCheckoutMap() {
  const container = document.querySelector("#checkout-location-map");
  if (!container) return;
  clearMap("checkout-location");
  const latitudeInput = document.querySelector("#delivery-latitude");
  const longitudeInput = document.querySelector("#delivery-longitude");
  const position = readCoordinates(latitudeInput, longitudeInput);
  const map = makeMap(container, position || defaultMapCenter, position ? 16 : 12);
  if (!map) return;
  const mapState = { map, markers: {}, mapKey: "checkout-location" };
  mapInstances.set("checkout-location", mapState);
  if (position) setMapMarker(mapState, "pin", position[0], position[1], "⌖", translateText("موقع التسليم"), true);
  map.on("click", event => setPinnedLocation(mapState, latitudeInput, longitudeInput, event.latlng.lat, event.latlng.lng, translateText("موقع التسليم")));
  const marker = mapState.markers.pin;
  if (marker) marker.on("dragend", event => {
    const point = event.target.getLatLng();
    setPinnedLocation(mapState, latitudeInput, longitudeInput, point.lat, point.lng, translateText("موقع التسليم"));
  });
  scheduleMapResize("checkout-location", map);
}
function mountStoreLocationMap(store) {
  const container = document.querySelector("#store-location-map");
  if (!container) return;
  clearMap("store-location");
  const latitudeInput = document.querySelector("#store-latitude");
  const longitudeInput = document.querySelector("#store-longitude");
  const position = store && hasStoredCoordinates(store.latitude, store.longitude)
    ? [Number(store.latitude), Number(store.longitude)]
    : null;
  const map = makeMap(container, position || defaultMapCenter, position ? 16 : 12);
  if (!map) return;
  const mapState = { map, markers: {}, mapKey: "store-location" };
  mapInstances.set("store-location", mapState);
  if (position) setMapMarker(mapState, "pin", position[0], position[1], store.emoji || "🏪", store.name, true);
  map.on("click", event => setPinnedLocation(mapState, latitudeInput, longitudeInput, event.latlng.lat, event.latlng.lng, translateText("موقع المحل")));
  const marker = mapState.markers.pin;
  if (marker) marker.on("dragend", event => {
    const point = event.target.getLatLng();
    setPinnedLocation(mapState, latitudeInput, longitudeInput, point.lat, point.lng, translateText("موقع المحل"));
  });
  scheduleMapResize("store-location", map);
}
function getCheckoutLocation() {
  if (!navigator.geolocation) {
    notify("المتصفح لا يدعم تحديد الموقع.");
    return;
  }
  navigator.geolocation.getCurrentPosition(position => {
    const latitudeInput = document.querySelector("#delivery-latitude");
    const longitudeInput = document.querySelector("#delivery-longitude");
    const mapState = mapInstances.get("checkout-location");
    if (mapState && latitudeInput && longitudeInput) {
      setPinnedLocation(mapState, latitudeInput, longitudeInput, position.coords.latitude, position.coords.longitude, translateText("موقع التسليم"));
      notify("تم تحديد موقعك. اسحب العلامة أو اضغط على الخريطة لتعديله.");
    }
  }, error => {
    console.error("تعذر تحديد موقع التسليم:", error);
    notify("لم نتمكن من تحديد موقعك. اسمح بالوصول للموقع أو اختر نقطة على الخريطة.");
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
}
function distanceBetween(a, b) {
  const radians = value => value * Math.PI / 180;
  const dLat = radians(b[0] - a[0]);
  const dLon = radians(b[1] - a[1]);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(radians(a[0])) * Math.cos(radians(b[0])) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}
function orderedRouteStores(order, origin) {
  const remaining = orderStoreIds(order).map(storeById).filter(store =>
    store && hasStoredCoordinates(store.latitude, store.longitude)
  );
  const ordered = [];
  let position = origin;
  while (remaining.length) {
    let nearestIndex = 0;
    if (position) {
      for (let index = 1; index < remaining.length; index++) {
        if (distanceBetween(position, [Number(remaining[index].latitude), Number(remaining[index].longitude)])
          < distanceBetween(position, [Number(remaining[nearestIndex].latitude), Number(remaining[nearestIndex].longitude)])) nearestIndex = index;
      }
    }
    const [next] = remaining.splice(nearestIndex, 1);
    ordered.push(next);
    position = [Number(next.latitude), Number(next.longitude)];
  }
  return ordered;
}
async function requestRoadRoute(mapState, coordinates) {
  if (!routingUrl || coordinates.length < 2) return;
  const requestId = mapState.routeRequestId = (mapState.routeRequestId || 0) + 1;
  if (mapState.lastRoutingRequestAt && Date.now() - mapState.lastRoutingRequestAt < 30000) return;
  mapState.lastRoutingRequestAt = Date.now();
  const path = coordinates.map(([latitude, longitude]) => `${longitude},${latitude}`).join(";");
  try {
    const response = await fetch(`${routingUrl}/route/v1/driving/${path}?overview=full&geometries=geojson`);
    if (!response.ok) throw new Error(`Routing service returned HTTP ${response.status}.`);
    const result = await response.json();
    const route = result.routes?.[0]?.geometry?.coordinates;
    if (result.code !== "Ok" || !route?.length) throw new Error("Routing service returned no road route.");
    if (requestId !== mapState.routeRequestId || !mapState.map.getContainer().isConnected) return;
    mapState.routeLine?.setLatLngs(route.map(([longitude, latitude]) => [latitude, longitude]));
    mapState.routeLine?.setStyle({ dashArray: null, color: "#277e56", weight: 5, opacity: 0.85 });
  } catch (error) {
    console.error("تعذر حساب المسار:", error);
    notify("تعذر حساب مسار الطرق؛ يعرض التطبيق نقاط التوقف والمسار التقريبي.");
  }
}
function orderDestination(orderId) {
  return state.orders.find(order => order.id === orderId);
}
function trackingPosition(location) {
  return location && hasStoredCoordinates(location.latitude, location.longitude)
    ? [Number(location.latitude), Number(location.longitude)]
    : null;
}
function trackLocationRow(row, mapState) {
  const position = trackingPosition(row);
  if (!position) return;
  state.driverLocations = state.driverLocations.filter(item => item.driver_id !== row.driver_id);
  state.driverLocations.push(row);
  const timestamp = row.recorded_at
    ? new Date(row.recorded_at).toLocaleTimeString(localeOptions[state.settings.language] || localeOptions.ar)
    : "";
  setMapMarker(mapState, "driver", position[0], position[1], "🏍️",
    `${translateText("موقع السائق")}${timestamp ? ` · ${timestamp}` : ""}`);
  const order = orderDestination(mapState.orderId);
  if (order && mapState.routeLine) {
    const stores = orderedRouteStores(order, position);
    const destination = hasStoredCoordinates(order.deliveryLatitude, order.deliveryLongitude)
      ? [[Number(order.deliveryLatitude), Number(order.deliveryLongitude)]]
      : [];
    const planned = [
      position,
      ...stores.map(store => [Number(store.latitude), Number(store.longitude)]),
      ...destination
    ];
    mapState.routeLine.setLatLngs(planned);
    requestRoadRoute(mapState, planned);
  }
}
function trackPointRow(row, mapState) {
  const position = trackingPosition(row);
  if (!position) return;
  if (row.id && state.driverLocationPoints.some(point => point.id === row.id)) return;
  state.driverLocationPoints.push(row);
  const points = state.driverLocationPoints
    .filter(point => point.order_id === row.order_id)
    .map(point => [Number(point.latitude), Number(point.longitude)]);
  mapState.actualLine?.setLatLngs(points);
}
function subscribeToOrderTracking(order, mapState) {
  if (!order.driverId) return;
  const channel = supabaseClient.channel(`aura-track-${order.id}-${makeId("c")}`)
    .on("postgres_changes", {
      event: "*", schema: "public", table: "driver_locations",
      filter: `driver_id=eq.${order.driverId}`
    }, payload => {
      if (payload.eventType === "DELETE") {
        state.driverLocations = state.driverLocations.filter(item => item.driver_id !== order.driverId);
        mapState.markers.driver?.remove();
        delete mapState.markers.driver;
      } else if (payload.new?.order_id === order.id) {
        trackLocationRow(payload.new, mapState);
      }
    })
    .on("postgres_changes", {
      event: "INSERT", schema: "public", table: "driver_location_points",
      filter: `order_id=eq.${order.id}`
    }, payload => trackPointRow(payload.new, mapState))
    .subscribe();
  trackingChannels.push(channel);
}
function subscribeToOrderChanges(column, value) {
  if (!value) return;
  const channel = supabaseClient.channel(`aura-orders-${makeId("c")}`)
    .on("postgres_changes", {
      event: "INSERT", schema: "public", table: "order_tracking_updates",
      filter: `${column}=eq.${value}`
    }, () => reloadRemoteState())
    .subscribe();
  trackingChannels.push(channel);
}
function mapFit(mapState, positions) {
  if (positions.length > 1) mapState.map.fitBounds(window.L.latLngBounds(positions), { padding: [28, 28], maxZoom: 16 });
  else if (positions.length === 1) mapState.map.setView(positions[0], 15);
}
function mountCustomerTrackingMap(order) {
  const container = document.getElementById(`customer-map-${order.id}`);
  if (!container) return;
  const destination = hasStoredCoordinates(order.deliveryLatitude, order.deliveryLongitude)
    ? [Number(order.deliveryLatitude), Number(order.deliveryLongitude)]
    : null;
  const latestLocation = state.driverLocations.find(item => item.driver_id === order.driverId && item.order_id === order.id);
  const driverPosition = trackingPosition(latestLocation);
  const center = driverPosition || destination || defaultMapCenter;
  const map = makeMap(container, center, 14);
  if (!map) return;
  const mapState = { map, markers: {}, actualLine: null, routeLine: null, orderId: order.id };
  mapInstances.set(container.id, mapState);
  const positions = [];
  if (destination) {
    setMapMarker(mapState, "destination", destination[0], destination[1], "⌂", translateText("عنوان التسليم"));
    positions.push(destination);
  }
  const points = state.driverLocationPoints.filter(point => point.order_id === order.id)
    .map(point => [Number(point.latitude), Number(point.longitude)]);
  mapState.actualLine = window.L.polyline(points, { color: "#277e56", weight: 5, opacity: 0.8 }).addTo(map);
  if (driverPosition) {
    setMapMarker(mapState, "driver", driverPosition[0], driverPosition[1], "🏍️", translateText("موقع السائق"));
    positions.push(driverPosition);
  }
  const stores = orderedRouteStores(order, driverPosition);
  stores.forEach(store => {
    const point = [Number(store.latitude), Number(store.longitude)];
    setMapMarker(mapState, `store-${store.id}`, point[0], point[1], store.emoji || "🏪", store.name);
    positions.push(point);
  });
  const routeCoordinates = [
    ...(driverPosition ? [driverPosition] : []),
    ...stores.map(store => [Number(store.latitude), Number(store.longitude)]),
    ...(destination ? [destination] : [])
  ];
  mapState.routeLine = window.L.polyline(routeCoordinates, {
    color: "#9a7b32", weight: 3, opacity: 0.7, dashArray: routingUrl ? null : "6 8"
  }).addTo(map);
  mapFit(mapState, positions);
  if (routingUrl) requestRoadRoute(mapState, routeCoordinates);
  subscribeToOrderTracking(order, mapState);
  scheduleMapResize(container.id, map);
}
function mountDriverRouteMap(order) {
  const container = document.querySelector("#driver-route-map");
  if (!container) return;
  const location = state.driverLocations.find(item => item.driver_id === currentDriver?.id && item.order_id === order.id);
  const driverPosition = trackingPosition(location);
  const destination = hasStoredCoordinates(order.deliveryLatitude, order.deliveryLongitude)
    ? [Number(order.deliveryLatitude), Number(order.deliveryLongitude)]
    : null;
  const stores = orderedRouteStores(order, driverPosition);
  const firstStore = stores[0];
  const center = driverPosition || (firstStore ? [Number(firstStore.latitude), Number(firstStore.longitude)] : destination || defaultMapCenter);
  const map = makeMap(container, center, 14);
  if (!map) return;
  const mapState = { map, markers: {}, actualLine: null, routeLine: null, orderId: order.id };
  mapInstances.set(container.id, mapState);
  const positions = [];
  stores.forEach((store, index) => {
    const point = [Number(store.latitude), Number(store.longitude)];
    setMapMarker(mapState, `store-${store.id}`, point[0], point[1], store.emoji || "🏪", `${index + 1}. ${store.name}`);
    positions.push(point);
  });
  if (destination) {
    setMapMarker(mapState, "destination", destination[0], destination[1], "⌂", translateText("عنوان التسليم"));
    positions.push(destination);
  }
  if (driverPosition) {
    setMapMarker(mapState, "driver", driverPosition[0], driverPosition[1], "🏍️", translateText("موقعك"));
    positions.push(driverPosition);
  }
  const history = state.driverLocationPoints.filter(point => point.order_id === order.id)
    .map(point => [Number(point.latitude), Number(point.longitude)]);
  mapState.actualLine = window.L.polyline(history, { color: "#277e56", weight: 5, opacity: 0.85 }).addTo(map);
  const planned = [...(driverPosition ? [driverPosition] : []), ...stores.map(store => [Number(store.latitude), Number(store.longitude)]), ...(destination ? [destination] : [])];
  mapState.routeLine = window.L.polyline(planned, {
    color: "#9a7b32", weight: 3, opacity: 0.7, dashArray: routingUrl ? null : "6 8"
  }).addTo(map);
  mapFit(mapState, positions);
  if (routingUrl) requestRoadRoute(mapState, planned);
  subscribeToOrderTracking(order, mapState);
  scheduleMapResize(container.id, map);
}
function mountPageMaps(view) {
  if (activeRole === "customer" && view === "nearby-map") {
    mountNearbyMap();
  } else if (activeRole === "driver") {
    subscribeToOrderChanges("driver_id", currentDriver?.id);
    if (view === "driver-home") {
      const order = state.orders.find(item => ["assigned", "accepted", "picked"].includes(item.status));
      if (order) mountDriverRouteMap(order);
    }
  } else if (activeRole === "customer" && view === "customer-orders") {
    subscribeToOrderChanges("customer_id", currentUser?.id);
    state.orders.filter(order => ["assigned", "accepted", "picked"].includes(order.status))
      .forEach(mountCustomerTrackingMap);
  }
}
function updateDriverMapLocation(orderId, row) {
  for (const mapState of mapInstances.values()) {
    if (mapState.orderId !== orderId) continue;
    trackLocationRow(row, mapState);
  }
}
function syncDriverLocationTracking() {
  const order = activeRole === "driver"
    ? state.orders.find(item => ["accepted", "picked"].includes(item.status))
    : null;
  if (!order) {
    driverTrackingPaused = false;
    stopDriverLocationTracking();
    return;
  }
  if (driverTrackingPaused) {
    stopDriverLocationTracking();
    return;
  }
  if (driverWatchId !== null && watchedOrderId === order.id) return;
  stopDriverLocationTracking();
  if (!navigator.geolocation) {
    const status = document.querySelector("#driver-location-status");
    if (status) status.textContent = translateText("المتصفح لا يدعم تحديد الموقع.");
    return;
  }
  watchedOrderId = order.id;
  const status = document.querySelector("#driver-location-status");
  if (status) status.textContent = translateText("بانتظار إذن الموقع لتحديث مسار التوصيل.");
  driverWatchId = navigator.geolocation.watchPosition(async position => {
    const now = Date.now();
    if (now - lastLocationSentAt < 8000) return;
    lastLocationSentAt = now;
    const coordinates = {
      driver_id: currentDriver.id,
      order_id: order.id,
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
      recorded_at: new Date().toISOString()
    };
    const { error } = await supabaseClient.rpc("driver_update_location", {
      p_order_id: order.id,
      p_latitude: coordinates.latitude,
      p_longitude: coordinates.longitude,
      p_accuracy: coordinates.accuracy
    });
    if (error) {
      console.error("تعذر إرسال موقع السائق:", error);
      if (status) status.textContent = translateText("تعذر تحديث الموقع. تحقق من الاتصال.");
      return;
    }
    state.driverLocations = state.driverLocations.filter(item => item.driver_id !== currentDriver.id);
    state.driverLocations.push(coordinates);
    updateDriverMapLocation(order.id, coordinates);
    if (status) status.textContent = translateText("موقعك مباشر للزبون والمؤسس.");
  }, error => {
    console.error("تعذر تتبع موقع السائق:", error);
    if (status) status.textContent = translateText("تعذر الوصول للموقع. اسمح بإذن الموقع من إعدادات المتصفح.");
  }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function money(value) {
  const locale = localeOptions[state?.settings?.language] || localeOptions.ar;
  return new Intl.NumberFormat(locale, {
    style: "currency", currency: "TRY", currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0, maximumFractionDigits: 2
  }).format(value);
}
function makeId(prefix) { return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`; }
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      language: state.settings.language,
      theme: state.settings.theme
    }));
  }
  catch (error) {
    console.error("تعذّر حفظ بيانات المنصة:", error);
    notify("تعذّر حفظ التغيير. قد تكون مساحة التخزين ممتلئة.");
  }
}
function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = translateText(message);
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}
function storeById(id) { return state.stores.find(store => store.id === id); }
function productById(id) { return state.products.find(product => product.id === id); }
function orderSubtotal(order) { return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0); }
function deliveryForStoreCount(count) {
  return Number(state.settings.deliveryFee) + Math.max(0, count - 1) * Number(state.settings.extraShopFee);
}
function cartStoreCount() {
  return new Set(Object.keys(cart).filter(id => cart[id] > 0).map(id => productById(id)?.storeId).filter(Boolean)).size;
}
function cartSubtotal() {
  return Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = productById(id);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
}
function statusBadge(status) {
  const [label, color] = statusLabels[status] || ["غير معروف", ""];
  return `<span class="badge ${color}">${label}</span>`;
}
function orderStoreIds(order) {
  return [...new Set(order.items.map(item => item.storeId))];
}
function storeOrderStatus(order, storeId) {
  const status = order.storeStatuses?.[storeId];
  if (status) return status;
  if (["assigned", "accepted", "picked", "delivered"].includes(order.status)) return "ready";
  return order.status;
}
function updateOverallOrderStatus(order) {
  const statuses = orderStoreIds(order).map(storeId => storeOrderStatus(order, storeId));
  if (statuses.length && statuses.every(status => status === "ready")) order.status = "ready";
  else if (statuses.includes("preparing")) order.status = "preparing";
  else if (statuses.every(status => status === "new")) order.status = "new";
}
function activeProducts() { return state.products.filter(product => product.active && storeById(product.storeId)?.active); }
function filteredMarketProducts() {
  return activeProducts().filter(product =>
    (selectedMarketStore === "all" || product.storeId === selectedMarketStore) &&
    (selectedCategory === "الكل" || product.category === selectedCategory) &&
    (!productSearch || `${product.name} ${storeById(product.storeId)?.name} ${product.category}`.toLowerCase().includes(productSearch.toLowerCase()))
  );
}
function updateChrome() {
  if (!currentProfile) return;
  const profile = roleProfiles[activeRole];
  document.querySelector("#page-name").textContent = viewTitles[activeView] || viewTitles[profile.home];
  document.querySelector("#area-label").textContent = `${state.settings.area} · خدمتك قريبة`;
  document.querySelector("#cart-badge").textContent = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const displayName = currentProfile.display_name || currentUser.email;
  document.querySelector("#profile-name").textContent = displayName;
  document.querySelector("#profile-role").textContent = profile.subtitle;
  document.querySelector(".avatar").textContent = displayName.slice(0, 1);
  document.querySelector(".top-avatar").textContent = displayName.slice(0, 1);
  document.querySelector(".account-button").title = currentUser.email;
  document.querySelector("#sidebar-note-title").textContent = profile.noteTitle;
  document.querySelector("#sidebar-note-copy").textContent = profile.noteCopy;
  const noteAction = document.querySelector("#sidebar-note-action");
  noteAction.dataset.view = profile.noteView;
  noteAction.innerHTML = `${profile.noteAction} <span>←</span>`;
  document.querySelector("#cart-shortcut").hidden = activeRole !== "customer";
  document.querySelector(".main-nav").innerHTML = profile.navigation.map(([view, icon, label]) => {
    const count = view === "orders" || view === "seller-orders"
      ? state.orders.filter(order => !["delivered", "cancelled"].includes(order.status)).length
      : view === "driver-home"
        ? state.orders.filter(order => ["assigned", "accepted", "picked"].includes(order.status)).length
      : view === "seller-applications" ? state.sellerApplications.length
        : view === "driver-applications" ? state.driverApplications.length : 0;
    return `<button data-view="${view}" class="${activeView === view ? "active" : ""}"><span>${icon}</span>${label}${count ? `<b class="nav-count">${count}</b>` : ""}</button>`;
  }).join("");
}
function applyPreferences() {
  const language = state.settings.language;
  const theme = state.settings.theme;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = theme;
  const languageSelect = document.querySelector("#language-select");
  const authLanguageSelect = document.querySelector("#auth-language-select");
  if (languageSelect) languageSelect.value = language;
  if (authLanguageSelect) authLanguageSelect.value = language;
  const toggle = document.querySelector(".theme-toggle");
  toggle.textContent = theme === "dark" ? "☀" : "☾";
  toggle.setAttribute("aria-label", "تغيير المظهر");
  toggle.title = "تغيير المظهر";
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#101713" : "#174f3a";
  document.title = translateText("AURA | سوق الحي");
  document.querySelector('meta[name="description"]').content = translateText("سوق محلي يجمع محلات الحي بطلب واحد وتوصيل محلي");
}
function renderAuthFrame(content) {
  const root = document.querySelector("#auth-root");
  document.querySelector(".mobile-nav")?.remove();
  document.querySelector("#app-shell").hidden = true;
  root.innerHTML = `<section class="auth-page"><div class="auth-topline"><a class="auth-brand" href="#"><span class="brand-mark">A</span><strong>AURA</strong></a><div class="auth-controls"><select id="auth-language-select" class="language-select" aria-label="لغة التطبيق"><option value="ar">العربية</option><option value="tr">Türkçe</option><option value="en">English</option></select><button class="icon-button theme-toggle" data-action="toggle-theme" aria-label="تغيير المظهر">☾</button></div></div>${content}</section>`;
  applyPreferences();
  translateDom(root);
}
function renderSetupScreen() {
  const sdkMissing = !window.supabase?.createClient;
  renderAuthFrame(`<article class="auth-card setup-card"><div class="auth-kicker">AURA · ${translateText("إعداد آمن للحسابات")}</div><h1>${translateText("اربط مشروع Supabase للمتابعة")}</h1><p>${translateText(sdkMissing ? "تعذر تحميل مكتبة Supabase. تحقق من اتصال الإنترنت ثم أعد فتح الصفحة." : "التسجيل محجوب حتى تجهّز ربط Supabase. لن نعرض بيانات المعاينة أو نسمح بتبديل الأدوار كبديل عن تسجيل الدخول.")}</p><ol class="auth-setup-list"><li>${translateText("أنشئ مشروعاً في Supabase، ثم نفّذ ملف") } <code>supabase/schema.sql</code> ${translateText("من SQL Editor.")}</li><li>${translateText("ضع Project URL ومفتاح publishable أو anon في") } <code>supabase-config.js</code>.</li><li>${translateText("فعّل طرق الدخول المطلوبة من إعدادات Authentication في Supabase.")}</li></ol><div class="auth-note">${translateText("لا تضع service_role key في المتصفح أو في ملفات الواجهة. الصلاحيات تعتمد على سياسات RLS في قاعدة البيانات.")}</div><p class="auth-switch"><a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">${translateText("فتح لوحة Supabase")}</a></p></article>`);
}
function isAtLeast15(birthDateValue) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDateValue)) return false;
  const [year, month, day] = birthDateValue.split("-").map(Number);
  const birthDate = new Date(year, month - 1, day);
  if (birthDate.getFullYear() !== year || birthDate.getMonth() !== month - 1 || birthDate.getDate() !== day) return false;
  const today = new Date();
  let age = today.getFullYear() - year;
  if (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day)) age--;
  return age >= 15;
}
function renderBirthDateScreen(errorMessage = "") {
  const message = errorMessage
    ? `<div class="auth-error" role="alert">${translateText(errorMessage)}</div>`
    : "";
  const accountLabel = currentUser?.email || currentUser?.phone || "";
  renderAuthFrame(`<article class="auth-card"><div class="auth-kicker">AURA · ${translateText("سوق الحي")}</div><h1>${translateText("أكمل بيانات حسابك")}</h1><p>${translateText("أضف تاريخ ميلادك لإكمال التسجيل. يجب أن يكون عمرك 15 عاماً على الأقل.")}</p>${accountLabel ? `<p data-no-translate>${escapeHtml(accountLabel)}</p>` : ""}${message}<form id="birth-date-form" class="auth-form"><div class="field"><label for="auth-birth-date">${translateText("تاريخ الميلاد")}</label><input class="input" id="auth-birth-date" name="birth_date" type="date" required></div><button class="button" type="submit">${translateText("حفظ تاريخ الميلاد والمتابعة")}</button></form><div class="auth-switch"><button type="button" data-action="sign-out">${translateText("تسجيل الخروج")}</button></div></article>`);
}
function renderGoogleEmailOtpScreen(messageText = "", messageType = "error") {
  const message = messageText
    ? `<div class="auth-${messageType}" role="${messageType === "error" ? "alert" : "status"}">${translateText(messageText)}</div>`
    : "";
  const email = currentUser?.email || "";
  renderAuthFrame(`<article class="auth-card"><div class="auth-kicker">AURA · ${translateText("سوق الحي")}</div><h1>${translateText("تأكيد بريد Google")}</h1><p>${translateText("اطلب رمز التحقق من الزر أدناه، ثم أدخله لإكمال تسجيل الدخول.")}</p><p data-no-translate>${escapeHtml(email)}</p>${message}<form id="google-email-otp-form" class="auth-form"><div class="field"><label for="google-email-otp">${translateText("رمز البريد المكوّن من ستة أرقام")}</label><input class="input" id="google-email-otp" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxlength="6" required></div><button class="button" type="submit" ${googleEmailOtpBusy ? "disabled" : ""}>${translateText("تأكيد البريد والمتابعة")}</button></form><button class="button secondary google-email-otp-send" type="button" data-action="google-email-otp-send" ${googleEmailOtpBusy ? "disabled" : ""}>${translateText("إرسال أو إعادة إرسال الرمز")}</button><div class="auth-switch"><button type="button" data-action="sign-out">${translateText("تسجيل الخروج")}</button></div></article>`);
}
function renderMfaScreen(messageText = "", messageType = "error") {
  const enrolling = founderMfaState?.mode === "enroll";
  const message = messageText
    ? `<div class="auth-${messageType}" role="${messageType === "error" ? "alert" : "status"}">${translateText(messageText)}</div>`
    : "";
  const qrCode = founderMfaState?.qrCode;
  const safeQrCode = typeof qrCode === "string" && /^data:image\/svg\+xml(?:;|,)/i.test(qrCode)
    ? `<img class="auth-mfa-qr" src="${escapeHtml(qrCode)}" alt="${translateText("رمز QR لإعداد Authenticator")}">`
    : "";
  const setupInstructions = enrolling
    ? `<p>${translateText("امسح رمز QR بتطبيق Authenticator، ثم أدخل الرمز المكوّن من ستة أرقام.")}</p>${safeQrCode || `<div class="auth-note">${translateText("تعذر عرض رمز QR. أدخل المفتاح اليدوي في تطبيق Authenticator.")}</div>`}<div class="field"><label>${translateText("المفتاح اليدوي لإعداد Authenticator")}</label><code class="auth-mfa-secret" data-no-translate>${escapeHtml(founderMfaState.secret || "")}</code></div>`
    : `<p>${translateText("أدخل الرمز الحالي من تطبيق Authenticator لتأكيد حسابك.")}</p>`;
  renderAuthFrame(`<article class="auth-card"><div class="auth-kicker">AURA · ${translateText("سوق الحي")}</div><h1>${translateText(enrolling ? "إعداد التحقق بخطوتين" : "تأكيد إضافي للحساب")}</h1>${setupInstructions}${message}<form id="mfa-form" class="auth-form"><div class="field"><label for="mfa-code">${translateText("رمز Authenticator المكوّن من ستة أرقام")}</label><input class="input" id="mfa-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxlength="6" required></div><button class="button" type="submit" ${founderMfaBusy ? "disabled" : ""}>${translateText("تأكيد الرمز والمتابعة")}</button></form><div class="auth-switch"><button type="button" data-action="sign-out" ${founderMfaBusy ? "disabled" : ""}>${translateText("تسجيل الخروج")}</button></div></article>`);
}
function isPwaInstalled() {
  return Boolean(window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true);
}
function renderInstallButton() {
  return isPwaInstalled()
    ? ""
    : `<button type="button" class="button secondary install-app-button" data-action="install-app">${translateText("تثبيت AURA على الجهاز")}</button>`;
}
function renderAuthScreen() {
  const signup = authMode === "signup";
  const message = authMessage
    ? `<div class="auth-${authMessageType}" role="${authMessageType === "error" ? "alert" : "status"}">${escapeHtml(translateText(authMessage))}</div>`
    : "";
  const tabs = `<div class="auth-method-tabs"><button type="button" class="${authMethod === "email" ? "active" : ""}" data-action="auth-method" data-method="email">${translateText("البريد الإلكتروني")}</button><button type="button" class="${authMethod === "phone" ? "active" : ""}" data-action="auth-method" data-method="phone">${translateText("رقم الهاتف")}</button></div>`;
  const identityField = authMethod === "phone"
    ? `<div class="field"><label for="auth-phone">${translateText("رقم الهاتف داخل تركيا")}</label><input class="input" id="auth-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+90 5xx xxx xx xx" required maxlength="18" ${authOtpSent ? "readonly" : ""} value="${escapeHtml(authPendingPhone)}"></div>`
    : `<div class="field"><label for="auth-email">${translateText("البريد الإلكتروني")}</label><input class="input" id="auth-email" name="email" type="email" autocomplete="email" required></div>`;
  const birthDateField = signup
    ? `<div class="field"><label for="auth-birth-date">${translateText("تاريخ الميلاد")}</label><input class="input" id="auth-birth-date" name="birth_date" type="date" value="${escapeHtml(authPendingBirthDate)}" required ${authOtpSent ? "readonly" : ""}></div>`
    : "";
  const phoneOtpField = authMethod === "phone" && authOtpSent
    ? `<div class="field"><label for="auth-otp">${translateText("رمز التأكيد المكوّن من ست أرقام")}</label><input class="input" id="auth-otp" name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxlength="6" required></div>`
    : "";
  const googleButton = `<button type="button" class="button secondary google-auth-button" data-action="auth-google"><span aria-hidden="true">G</span>${translateText("تسجيل الدخول باستخدام Google")}</button>`;
  const passwordMinLength = signup ? 'minlength="8"' : "";
  const accountForm = `<form id="auth-form" class="auth-form">${signup ? `<div class="field"><label for="auth-name">${translateText("الاسم الكامل")}</label><input class="input" id="auth-name" name="name" autocomplete="name" value="${escapeHtml(authPendingDisplayName)}" ${authOtpSent ? "readonly" : ""} required maxlength="100"></div>${birthDateField}` : ""}${identityField}${authMethod === "email" ? `<div class="field"><label for="auth-password">${translateText("كلمة المرور")}</label><input class="input" id="auth-password" name="password" type="password" autocomplete="${signup ? "new-password" : "current-password"}" required ${passwordMinLength}></div>` : ""}${phoneOtpField}<button class="button" type="submit">${authMethod === "phone" ? translateText(authOtpSent ? "تأكيد وتسجيل الدخول" : "إرسال رمز التأكيد") : translateText(signup ? "إنشاء حساب زبون" : "تسجيل الدخول")}</button>${authMethod === "phone" && authOtpSent ? `<button class="button secondary" type="button" data-action="auth-resend-phone">${translateText("إعادة إرسال الرمز")}</button>` : ""}</form>${googleButton}${renderInstallButton()}`;
  renderAuthFrame(`<article class="auth-card"><div class="auth-kicker">AURA · ${translateText("سوق الحي")}</div><h1>${translateText(signup ? "أنشئ حسابك" : "أهلاً بعودتك")}</h1><p>${translateText(signup ? "سجّل كزبون للطلب من محلات حارتك. حسابات البائعين والسائقين تحتاج مراجعة الإدارة." : "سجّل دخولك كزبون أو بائع أو سائق لمتابعة حسابك وطلباتك.")}</p>${tabs}${message}${accountForm}<div class="auth-switch">${translateText(signup ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟")} <button type="button" data-action="auth-mode" data-mode="${signup ? "login" : "signup"}">${translateText(signup ? "تسجيل الدخول" : "إنشاء حساب زبون")}</button></div></article>`);
}
function renderAuthError(error) {
  console.error("تعذر تحميل حساب AURA:", error);
  renderAuthFrame(`<article class="auth-card"><div class="auth-kicker">AURA</div><h1>${translateText("تعذر تحميل بيانات الحساب")}</h1><div class="auth-error" role="alert">${escapeHtml(error.message || String(error))}</div><div class="form-actions"><button class="button" data-action="retry-account">${translateText("إعادة المحاولة")}</button><button class="button secondary" data-action="sign-out">${translateText("تسجيل الخروج")}</button></div></article>`);
}
async function loadSellerApplication() {
  if (activeRole !== "customer") {
    sellerApplication = null;
    return;
  }
  const { data, error } = await supabaseClient.from("seller_applications")
    .select("id,store_name,category,neighborhood,status,created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  sellerApplication = data;
}
async function loadDriverApplication() {
  if (activeRole !== "customer") {
    driverApplication = null;
    return;
  }
  const { data, error } = await supabaseClient.from("driver_applications")
    .select("id,full_name,vehicle,status,created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  driverApplication = data;
}
function googleEmailOtpErrorMessage(error, sending) {
  const status = error?.context?.status;
  if (status === 429) return "انتظر قليلاً قبل طلب رمز جديد.";
  if (status === 403 || status === 409) return "لا يمكن استخدام هذا الحساب. تحقق من بريد Google أو تواصل مع الدعم.";
  return sending
    ? "تعذر إرسال الرمز. تحقق من إعداد خدمة البريد وحاول مجدداً."
    : "تعذر التحقق الآن. حاول مجدداً بعد قليل.";
}
async function sendGoogleEmailOtp() {
  if (googleEmailOtpBusy) return;
  if (!currentUser?.email) {
    renderGoogleEmailOtpScreen("لا يمكن استخدام هذا الحساب. تحقق من بريد Google أو تواصل مع الدعم.");
    return;
  }
  googleEmailOtpBusy = true;
  renderGoogleEmailOtpScreen("يتم إرسال رمز التحقق...", "success");
  const result = await runRemote(
    supabaseClient.functions.invoke("google-email-otp", { body: { action: "send" } }),
    "تعذر إرسال رمز Google:",
    { notifyUser: false }
  );
  googleEmailOtpBusy = false;
  if (!result.ok) {
    renderGoogleEmailOtpScreen(googleEmailOtpErrorMessage(result.error, true));
    return;
  }
  renderGoogleEmailOtpScreen("أُرسل الرمز. أدخله خلال عشر دقائق.", "success");
}
async function loadRemoteState() {
  if (activeRole === "driver") {
    const { data, error } = await supabaseClient.from("drivers")
      .select("*")
      .eq("user_id", currentUser.id)
      .eq("active", true)
      .single();
    if (error) throw error;
    currentDriver = data;
  } else {
    currentDriver = null;
  }
  const storeQuery = supabaseClient.from("stores").select("*").order("created_at", { ascending: true });
  if (activeRole === "customer") storeQuery.eq("active", true);
  if (activeRole === "seller") storeQuery.eq("owner_id", currentUser.id);
  const productQuery = supabaseClient.from("products").select("*").order("created_at", { ascending: true });
  const orderQuery = supabaseClient.from("orders")
    .select("id,customer_id,customer_name,phone,delivery_fee,total,status,payment_method,driver_id,picked_store_ids,cash_collected,created_at,delivered_at,order_items(*),order_store_statuses(*)")
    .order("created_at", { ascending: false });
  if (activeRole === "customer") orderQuery.eq("customer_id", currentUser.id);
  if (activeRole === "driver") orderQuery.eq("driver_id", currentDriver.id);
  const queries = [
    storeQuery,
    productQuery,
    orderQuery,
    supabaseClient.from("platform_settings").select("*").eq("id", 1).single()
  ];
  if (activeRole === "founder") {
    queries.push(supabaseClient.from("drivers").select("*").order("created_at", { ascending: true }));
    queries.push(supabaseClient.from("seller_applications")
      .select("*,profiles(display_name)")
      .eq("status", "pending")
      .order("created_at", { ascending: true }));
    queries.push(supabaseClient.from("driver_applications")
      .select("*,profiles(display_name)")
      .eq("status", "pending")
      .order("created_at", { ascending: true }));
  }
  const results = await Promise.all(queries);
  const failure = results.find(result => result.error);
  if (failure) throw failure.error;
  const [storesResult, productsResult, ordersResult, settingsResult] = results;
  const activeOrders = ordersResult.data.filter(order => ["assigned", "accepted", "picked"].includes(order.status));
  const orderIds = activeOrders.map(order => order.id);
  const destinationQuery = activeRole === "founder"
    ? supabaseClient.rpc("founder_order_addresses")
    : activeRole === "customer"
      ? supabaseClient.rpc("customer_order_destinations")
      : activeRole === "driver"
        ? supabaseClient.rpc("driver_order_destinations")
        : Promise.resolve({ data: [], error: null });
  const driverIds = [...new Set(activeOrders.map(order => order.driver_id).filter(Boolean))];
  const locationQuery = driverIds.length
    ? supabaseClient.from("driver_locations").select("*").in("driver_id", driverIds)
    : Promise.resolve({ data: [], error: null });
  const pointsQuery = orderIds.length
    ? supabaseClient.from("driver_location_points").select("*").in("order_id", orderIds)
      .order("recorded_at", { ascending: false }).limit(2000)
    : Promise.resolve({ data: [], error: null });
  const [destinationResult, locationResult, pointsResult] = await Promise.all([destinationQuery, locationQuery, pointsQuery]);
  const remoteFailure = [destinationResult, locationResult, pointsResult].find(result => result.error);
  if (remoteFailure) throw remoteFailure.error;
  const orderDestinations = Object.fromEntries(destinationResult.data.map(item => [item.order_id, item]));
  state.stores = storesResult.data.map(store => ({ ...store, ownerId: store.owner_id }));
  state.products = productsResult.data.map(product => ({
    ...product, storeId: product.store_id, image: product.image_url || ""
  }));
  state.orders = ordersResult.data.map(order => ({
    id: order.id,
    customer: order.customer_name,
    phone: order.phone,
    address: orderDestinations[order.id]?.address || "",
    deliveryLatitude: orderDestinations[order.id]?.latitude ?? null,
    deliveryLongitude: orderDestinations[order.id]?.longitude ?? null,
    deliveryFee: Number(order.delivery_fee),
    total: Number(order.total),
    status: order.status,
    paymentMethod: order.payment_method,
    driverId: order.driver_id,
    pickedStoreIds: order.picked_store_ids || [],
    cashCollected: order.cash_collected == null ? null : Number(order.cash_collected),
    createdAt: new Date(order.created_at).getTime(),
    deliveredAt: order.delivered_at ? new Date(order.delivered_at).getTime() : null,
    items: (order.order_items || []).map(item => ({
      productId: item.product_id,
      storeId: item.store_id,
      storeName: item.store_name,
      name: item.product_name,
      price: Number(item.unit_price),
      unit: item.unit,
      quantity: item.quantity
    })),
    storeStatuses: Object.fromEntries((order.order_store_statuses || []).map(item => [item.store_id, item.status]))
  }));
  state.settings.area = settingsResult.data.area;
  state.settings.deliveryFee = Number(settingsResult.data.delivery_fee);
  state.settings.extraShopFee = Number(settingsResult.data.extra_shop_fee);
  state.drivers = activeRole === "founder"
    ? results[4].data.map(driver => ({ ...driver }))
    : [];
  state.sellerApplications = activeRole === "founder" ? results[5].data : [];
  state.driverApplications = activeRole === "founder" ? results[6].data : [];
  state.driverLocations = locationResult.data || [];
  state.driverLocationPoints = [...(pointsResult.data || [])]
    .sort((a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime());
  if (!state.stores.some(store => store.id === selectedStoreId)) selectedStoreId = state.stores[0]?.id || "";
}
async function prepareFounderMfa() {
  const assuranceResult = await runRemote(
    supabaseClient.auth.mfa.getAuthenticatorAssuranceLevel(),
    "تعذر التحقق من مستوى أمان الحساب:"
  );
  if (!assuranceResult.ok) throw assuranceResult.error;
  if (assuranceResult.data?.currentLevel === "aal2" && assuranceResult.data?.nextLevel === "aal2") {
    founderMfaState = null;
    return true;
  }

  const factorsResult = await runRemote(
    supabaseClient.auth.mfa.listFactors(),
    "تعذر تحميل عوامل التحقق:"
  );
  if (!factorsResult.ok) throw factorsResult.error;
  const totpFactors = Array.isArray(factorsResult.data?.totp) ? factorsResult.data.totp : [];
  const verifiedFactor = totpFactors.find(factor => factor.status === "verified");
  if (verifiedFactor) {
    founderMfaState = { mode: "challenge", factorId: verifiedFactor.id };
    renderMfaScreen();
    return false;
  }

  const unverifiedFactor = totpFactors.find(factor => factor.status === "unverified");
  if (unverifiedFactor) {
    const removeResult = await runRemote(
      supabaseClient.auth.mfa.unenroll({ factorId: unverifiedFactor.id }),
      "تعذر إعادة تهيئة التحقق بخطوتين:"
    );
    if (!removeResult.ok) throw removeResult.error;
  }

  const enrollmentResult = await runRemote(
    supabaseClient.auth.mfa.enroll({ factorType: "totp", friendlyName: "AURA Admin" }),
    "تعذر إعداد التحقق بخطوتين:"
  );
  if (!enrollmentResult.ok) throw enrollmentResult.error;
  const factorId = enrollmentResult.data?.id;
  const totp = enrollmentResult.data?.totp;
  if (!factorId || !totp?.secret) throw new Error("تعذر إنشاء عامل Authenticator.");
  founderMfaState = {
    mode: "enroll",
    factorId,
    qrCode: totp.qr_code || "",
    secret: totp.secret
  };
  renderMfaScreen();
  return false;
}
async function activateSession(session) {
  const userId = session?.user?.id;
  if (!userId || profileLoadingUserId === userId) return;
  if (currentUser?.id === userId && currentProfile) return;
  if (currentUser?.id !== userId) founderMfaState = null;
  profileLoadingUserId = userId;
  try {
    currentUser = session.user;
    const { data: profile, error } = await supabaseClient.from("profiles")
      .select("id,display_name,role,status,email,google_id,avatar_url,birth_date,google_email_verified_at,google_email_verified_email")
      .eq("id", userId)
      .single();
    if (error) throw error;
    if (!roleProfiles[profile.role]) throw new Error("دور الحساب غير معروف. راجع سجل profiles في Supabase.");
    if (profile.status !== "active") throw new Error("الحساب موقوف حالياً. تواصل مع إدارة المنصة.");
    if (!profile.birth_date) {
      currentProfile = null;
      renderBirthDateScreen();
      return;
    }
    const appProviders = session.user.app_metadata?.providers;
    const isGoogleUser = Boolean(profile.google_id)
      || session.user.app_metadata?.provider === "google"
      || (Array.isArray(appProviders) && appProviders.includes("google"))
      || (Array.isArray(session.user.identities) && session.user.identities.some(identity => identity.provider === "google"));
    const verifiedGoogleEmail = profile.google_email_verified_at
      && profile.email
      && session.user.email
      && profile.google_email_verified_email?.toLowerCase() === profile.email.toLowerCase()
      && profile.email.toLowerCase() === session.user.email.toLowerCase();
    if (isGoogleUser && !verifiedGoogleEmail) {
      currentProfile = null;
      renderGoogleEmailOtpScreen();
      return;
    }
    if (profile.role === "founder") {
      currentProfile = null;
      const mfaReady = await prepareFounderMfa();
      if (!mfaReady) return;
    }
    currentProfile = profile;
    activeRole = profile.role;
    activeView = roleProfiles[activeRole].home;
    await loadRemoteState();
    await loadSellerApplication();
    await loadDriverApplication();
    document.querySelector("#auth-root").innerHTML = "";
    document.querySelector("#app-shell").hidden = false;
    render();
  } catch (error) {
    currentProfile = null;
    renderAuthError(error);
  } finally {
    profileLoadingUserId = null;
  }
}
function clearAuthenticatedSession() {
  stopDriverLocationTracking();
  clearTrackingChannels();
  clearMaps();
  driverTrackingPaused = false;
  lastLocationSentAt = 0;
  nearbyConsent = false;
  authOtpSent = false;
  authPendingPhone = "";
  authPendingBirthDate = "";
  authPendingDisplayName = "";
  googleEmailOtpBusy = false;
  founderMfaBusy = false;
  founderMfaState = null;
  currentUser = null;
  currentProfile = null;
  currentDriver = null;
  activeRole = "customer";
  activeView = roleProfiles.customer.home;
  selectedStoreId = "";
  cart = {};
  state.stores = [];
  state.products = [];
  state.orders = [];
  state.drivers = [];
  state.sellerApplications = [];
  state.driverApplications = [];
  state.driverLocations = [];
  state.driverLocationPoints = [];
  state.nearbyPlaces = [];
  sellerApplication = null;
  driverApplication = null;
  if (supabaseClient) renderAuthScreen();
}
async function initializeAuthentication() {
  applyPreferences();
  if (!supabaseClient) {
    renderSetupScreen();
    return;
  }
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      clearAuthenticatedSession();
    } else if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session) {
      setTimeout(() => activateSession(session), 0);
    }
  });
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    renderAuthScreen();
    setAuthMessage(error.message);
  } else if (data.session) {
    await activateSession(data.session);
  } else {
    renderAuthScreen();
  }
}
function authErrorMessage(error, fallback) {
  const message = String(error?.message || "").trim();
  const normalized = message.toLowerCase();
  if (normalized.includes("signups not allowed for otp")
    || normalized.includes("phone provider is disabled")
    || normalized.includes("phone provider is not enabled")) {
    return "تعذّر تسجيل الدخول بالهاتف. تأكد من تفعيل Phone وربط مزوّد SMS في Supabase؛ وإن كان الرقم جديداً فاختر إنشاء حساب. استخدم البريد الإلكتروني أو Google مؤقتاً.";
  }
  if (normalized.includes("email not confirmed")) {
    return "تحقق من بريدك الإلكتروني عبر رسالة التأكيد قبل تسجيل الدخول.";
  }
  if (normalized.includes("invalid login credentials")) {
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  }
  return message || fallback;
}
function setAuthMessage(message, type = "error") {
  authMessage = message;
  authMessageType = type;
  renderAuthScreen();
}
function pageHeading(title, description, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">سوق محلي، تجربة أقرب</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}
function renderOverview() {
  const today = new Date().toDateString();
  const todayOrders = state.orders.filter(order => new Date(order.createdAt).toDateString() === today);
  const revenue = state.orders.filter(order => order.status === "delivered").reduce((sum, order) => sum + order.total, 0);
  const openOrders = state.orders.filter(order => !["delivered", "cancelled"].includes(order.status)).length;
  const recent = [...state.orders].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);
  return `${pageHeading("أهلاً بك في سوقك 👋", `تابع حركة الطلبات والمحلات في ${escapeHtml(state.settings.area)}.`, '<button class="button" data-view="orders">عرض الطلبات ←</button>')}
    <section class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>طلبات اليوم</span><span class="stat-icon">▤</span></div><div class="stat-value">${todayOrders.length}</div><div class="stat-foot"><span class="positive">من كل المحلات</span> · اليوم</div></article>
      <article class="stat-card"><div class="stat-top"><span>طلبات قيد التنفيذ</span><span class="stat-icon">➤</span></div><div class="stat-value">${openOrders}</div><div class="stat-foot">تحتاج متابعة وتنسيق</div></article>
      <article class="stat-card"><div class="stat-top"><span>إجمالي المحلات</span><span class="stat-icon">⌂</span></div><div class="stat-value">${state.stores.filter(store => store.active).length}</div><div class="stat-foot">محلات نشطة في المنطقة</div></article>
      <article class="stat-card"><div class="stat-top"><span>مبيعات تم تسليمها</span><span class="stat-icon">₺</span></div><div class="stat-value">${money(revenue)}</div><div class="stat-foot">المبالغ المسجلة للطلبات المكتملة</div></article>
    </section>
    <section class="overview-grid">
      <article class="panel"><div class="panel-heading"><div><h2>أحدث الطلبات</h2><p>تابع الطلبات وحالتها الحالية</p></div><button class="plain-link" data-view="orders">كل الطلبات ←</button></div>
        <div class="order-list">${recent.length ? recent.map(order => `<div class="order-row"><div><div class="order-id">${escapeHtml(order.id)}</div><div class="order-caption"><span data-no-translate>${escapeHtml(order.customer)}</span> · ${order.items.length} منتجات</div></div><div class="order-total">${money(order.total)}</div>${statusBadge(order.status)}</div>`).join("") : '<div class="empty-state"><strong>ما في طلبات لسه</strong>ابدأ بتجربة طلب من صفحة التسوّق.</div>'}</div>
      </article>
      <article class="panel"><div class="panel-heading"><div><h2>محلات الحي</h2><p>المحلات المتاحة حالياً</p></div><button class="plain-link" data-view="shops">إدارة المحلات ←</button></div>
        <div class="store-list">${state.stores.filter(store => store.active).slice(0, 4).map(store => `<div class="store-mini"><span class="store-logo">${escapeHtml(store.emoji)}</span><span><strong data-no-translate>${escapeHtml(store.name)}</strong><small><span data-no-translate>${escapeHtml(store.neighborhood)}</span> · ${state.products.filter(p => p.storeId === store.id && p.active).length} منتج</small></span><span class="badge success">مفتوح</span></div>`).join("")}</div>
      </article>
    </section>`;
}
function renderCustomerHome() {
  const stores = state.stores.filter(store => store.active);
  return `<section class="customer-hero"><div class="customer-hero-copy"><div class="eyebrow">سوق محلي، تجربة أقرب</div><h1>سوق حارتك.. أقرب مما تتخيل</h1><p>كل احتياجات البيت من محلات حارتك، بطلب واحد وتوصيل لباب البيت.</p><button class="button hero-button" data-view="market">استكشف المنتجات <span>←</span></button><div class="hero-trust"><span>✓</span> الدفع نقداً عند الاستلام</div></div><div class="customer-hero-art" aria-hidden="true"><span class="hero-spark">✦</span><span class="hero-basket">🛍️</span><span class="hero-tomato">🍅</span><span class="hero-bread">🥖</span></div></section>
    <section class="customer-section"><div class="section-title"><div><span class="eyebrow">AURA · ${escapeHtml(state.settings.area)}</span><h2>محلات مختارة</h2><p>تسوق من المحلات القريبة</p></div><button class="plain-link" data-view="market">كل المحلات ←</button></div><div class="customer-store-grid">${stores.slice(0, 4).map(store => `<button class="customer-store-card" data-action="browse-store" data-id="${escapeHtml(store.id)}"><span class="customer-store-icon">${escapeHtml(store.emoji)}</span><span class="customer-store-copy"><strong data-no-translate>${escapeHtml(store.name)}</strong><small data-no-translate>${escapeHtml(store.neighborhood)}</small></span><span class="store-arrow">←</span></button>`).join("")}</div></section>
    <section class="customer-section"><div class="section-title"><div><span class="eyebrow">من محلات حارتك</span><h2>الأكثر طلباً</h2></div><button class="plain-link" data-view="market">عرض الكل ←</button></div><section class="product-grid">${renderProductCards(filteredMarketProducts().slice(0, 8))}</section></section>`;
}
function renderNearbyMap() {
  const options = nearbyCategories.map(([id, label]) =>
    `<option value="${id}" ${nearbyCategory === id ? "selected" : ""}>${translateText(label)}</option>`
  ).join("");
  return `${pageHeading("خريطة العالم والأماكن القريبة", "ابحث عن دولة أو مدينة أو مكان، واستكشف الخدمات حول المنطقة الظاهرة.")}
    <section class="panel nearby-panel maps-panel"><div class="nearby-searchbar"><input class="input" id="nearby-place-search" type="search" placeholder="${translateText("ابحث عن مدينة أو عنوان")}" autocomplete="off"><button class="button" data-action="nearby-place-search">${translateText("بحث")}</button><button class="button secondary" data-action="nearby-locate">${translateText("موقعي")}</button></div><div class="nearby-controls"><div class="field"><label for="nearby-category">${translateText("نوع المكان")}</label><select class="select" id="nearby-category">${options}</select></div></div>
      <label class="tracking-consent nearby-consent"><input id="nearby-consent-check" type="checkbox" ${nearbyConsent ? "checked" : ""}><span>${translateText("يرسل مزود بلاطات الخريطة المنطقة الظاهرة أثناء العرض. لا يُرسل نطاق المنطقة إلى Overpass إلا بعد موافقتك والضغط على البحث. الموقع الجغرافي لا يُطلب إلا عند ضغط زر استخدام موقعي.")}</span></label>
      <button class="button" id="nearby-search-button" data-action="nearby-consent" ${nearbyConsent ? "" : "disabled"}>${translateText("ابحث في المنطقة الظاهرة")}</button>
      <p class="map-privacy-note">${translateText("تغطية OpenStreetMap قد تكون ناقصة. قد لا تتوفر بيانات بعض الأماكن، وتصنيف المشافي الحكومية والخاصة يعتمد على الوسوم التي أضافها المساهمون.")}</p>
      <div class="live-map nearby-map" id="nearby-map"></div><p class="nearby-status" id="nearby-map-status" role="status" aria-live="polite">${translateText("الخريطة تغطي العالم. ابحث عن مكان، وافق على مشاركة المنطقة الظاهرة، ثم استكشف.")}</p>
      <div class="nearby-legend">${nearbyCategories.slice(1).map(([id,label]) => `<span>${translateText(label)}</span>`).join("")}</div>
    </section>`;
}
function renderCustomerOrders() {
  const orders = [...state.orders].sort((a, b) => b.createdAt - a.createdAt);
  return `${pageHeading("طلباتي", "تابع حالة طلباتك وتفاصيل توصيلها.", '<button class="button" data-view="market">＋ طلب جديد</button>')}
    ${orders.length ? `<section class="orders-grid">${orders.map(order => `<article class="customer-order-card"><div class="customer-order-head"><div><span class="eyebrow">${new Date(order.createdAt).toLocaleString(localeOptions[state.settings.language] || localeOptions.ar, { dateStyle: "medium", timeStyle: "short" })}</span><h2>${escapeHtml(order.id)}</h2></div>${statusBadge(order.status)}</div><div class="customer-order-items">${order.items.map(item => `<span class="order-item-pill"><span data-no-translate>${escapeHtml(item.name)}</span> × ${item.quantity}</span>`).join("")}</div><div class="customer-order-foot"><span>${orderStoreIds(order).length} محل · ${translateText("إجمالي الطلب")}</span><strong>${money(order.total)}</strong></div><div class="order-caption">${translateText("نقداً عند الاستلام")}</div>${["assigned", "accepted", "picked"].includes(order.status) ? `<section class="tracking-panel"><h3>${translateText("تتبع التوصيلة")}</h3><p>${order.status === "assigned" ? translateText("بانتظار قبول السائق؛ سيظهر موقعه بعد بدء التوصيل.") : translateText("يظهر موقع السائق أثناء التوصيل النشط.")}</p><div class="live-map" id="customer-map-${escapeHtml(order.id)}" data-customer-map="${escapeHtml(order.id)}"></div><small>${translateText("تُحدّث الخريطة تلقائياً. قد يتوقف التحديث إذا أغلق السائق التطبيق أو فقد الاتصال.")}</small></section>` : ""}</article>`).join("")}</section>` : '<div class="empty-state customer-empty"><strong>ما عندك طلبات لسه</strong>لما تطلب من محلات حارتك، رح تتابع حالة طلبك هون.</div>'}`;
}
function renderSellerOverview() {
  const store = storeById(selectedStoreId);
  if (!store) return `${pageHeading("أهلاً بك في لوحة محلك", "تابع طلباتك ومنتجاتك من مكان واحد.")}<div class="empty-state"><strong>ما في محل مرتبط بهالواجهة</strong>سجّل محلك من واجهة المؤسس أولاً.</div>`;
  const orders = state.orders.filter(order => orderStoreIds(order).includes(store.id) && !["delivered", "cancelled"].includes(order.status));
  const pending = orders.filter(order => storeOrderStatus(order, store.id) === "new").length;
  const preparing = orders.filter(order => storeOrderStatus(order, store.id) === "preparing").length;
  const revenue = state.orders.filter(order => order.status === "delivered").reduce((sum, order) =>
    sum + order.items.filter(item => item.storeId === store.id).reduce((subtotal, item) => subtotal + item.price * item.quantity, 0), 0);
  const storeOptions = state.stores.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === store.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("");
  return `${pageHeading("أهلاً بك في لوحة محلك", "تابع طلباتك ومنتجاتك من مكان واحد.", `<select id="seller-store-select" class="select" aria-label="اختر محلك">${storeOptions}</select>`)}
    <section class="seller-welcome"><span class="seller-store-icon">${escapeHtml(store.emoji)}</span><div><span class="eyebrow">مساحة البائع</span><h2 data-no-translate>${escapeHtml(store.name)}</h2><p><span data-no-translate>${escapeHtml(store.neighborhood)}</span> · ${store.active ? "مفتوح" : "موقوف"}</p></div><button class="button secondary" data-action="edit-shop" data-id="${escapeHtml(store.id)}">تعديل بيانات المحل</button></section>
    <section class="stats-grid seller-stats"><article class="stat-card"><div class="stat-top"><span>وصلت طلبات جديدة</span><span class="stat-icon">▤</span></div><div class="stat-value">${pending}</div><div class="stat-foot">بانتظار تجهيزك</div></article><article class="stat-card"><div class="stat-top"><span>قيد التجهيز</span><span class="stat-icon">◷</span></div><div class="stat-value">${preparing}</div><div class="stat-foot">طلبات تستحق المتابعة</div></article><article class="stat-card"><div class="stat-top"><span>منتجات نشطة</span><span class="stat-icon">▦</span></div><div class="stat-value">${state.products.filter(product => product.storeId === store.id && product.active).length}</div><div class="stat-foot">إدارة المنتجات والأسعار والتوفر</div></article><article class="stat-card"><div class="stat-top"><span>مبيعات محلك</span><span class="stat-icon">₺</span></div><div class="stat-value">${money(revenue)}</div><div class="stat-foot">الطلبات التي تم تسليمها</div></article></section>
    <section class="panel seller-queue"><div class="panel-heading"><div><h2>طلبات تستحق المتابعة</h2><p>${pending + preparing} طلب بانتظار إجراء من محلك</p></div><button class="plain-link" data-view="seller-orders">عرض الطلبات ←</button></div>${orders.length ? `<div class="seller-mini-orders">${orders.slice(0, 3).map(order => `<div class="seller-mini-order"><span class="order-mini-icon">▤</span><span><strong>${escapeHtml(order.id)}</strong><small><span data-no-translate>${escapeHtml(order.customer)}</span> · ${order.items.filter(item => item.storeId === store.id).length} منتجات</small></span>${statusBadge(storeOrderStatus(order, store.id))}</div>`).join("")}</div>` : '<div class="empty-state"><strong>ما في طلبات للمحل حالياً</strong>رح تظهر هون أول ما يطلب زبون من منتجاتك.</div>'}</section>`;
}
function renderSellerOrders() {
  const store = storeById(selectedStoreId);
  if (!store) return `${pageHeading("طلبات المحل", "تابع تجهيز طلبات زبائنك.")}<div class="empty-state">سجّل محلك من واجهة المؤسس أولاً.</div>`;
  const orders = [...state.orders].filter(order => orderStoreIds(order).includes(store.id) && !["delivered", "cancelled"].includes(order.status)).sort((a, b) => b.createdAt - a.createdAt);
  return `${pageHeading("طلبات المحل", "جهّز منتجاتك وأكّد جاهزيتها للسائق.", `<select id="seller-store-select" class="select" aria-label="اختر محلك">${state.stores.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === store.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select>`)}
    <section class="seller-orders">${orders.length ? orders.map(order => {
      const items = order.items.filter(item => item.storeId === store.id);
      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const status = storeOrderStatus(order, store.id);
      const action = status === "new"
        ? `<button class="button small" data-action="seller-order-status" data-next-status="preparing" data-store-id="${escapeHtml(store.id)}" data-id="${escapeHtml(order.id)}">تجهيز الطلب</button>`
        : status === "preparing"
          ? `<button class="button small" data-action="seller-order-status" data-next-status="ready" data-store-id="${escapeHtml(store.id)}" data-id="${escapeHtml(order.id)}">تأكيد جاهزية الطلب</button>`
          : '<span class="seller-ready-note">جاهز، بانتظار السائق</span>';
      return `<article class="seller-order-card"><div class="seller-order-top"><div><span class="eyebrow">${new Date(order.createdAt).toLocaleString(localeOptions[state.settings.language] || localeOptions.ar, { dateStyle: "medium", timeStyle: "short" })}</span><h2>${escapeHtml(order.id)}</h2></div>${statusBadge(status)}</div><div class="seller-customer"><strong data-no-translate>${escapeHtml(order.customer)}</strong><span data-no-translate>${escapeHtml(order.phone)}</span></div><div class="seller-order-items"><strong>محتويات طلبك من هذا المحل</strong>${items.map(item => `<div class="seller-order-item"><span><span data-no-translate>${escapeHtml(item.name)}</span> × ${item.quantity}</span><strong>${money(item.price * item.quantity)}</strong></div>`).join("")}</div><div class="seller-order-bottom"><div><span>${orderStoreIds(order).length > 1 ? "طلب من عدة محلات" : "طلب من محلك"}</span><strong>${money(subtotal)}</strong></div>${action}</div></article>`;
    }).join("") : '<div class="empty-state"><strong>ما في طلبات جديدة</strong>طلبات الزبائن من محلك رح تظهر هون.</div>'}</section>`;
}
function renderSellerProducts() {
  const store = storeById(selectedStoreId);
  if (!store) return `${pageHeading("منتجاتي", "أضف منتجات محلك وحدّث الأسعار والتوفر.")}<div class="empty-state">سجّل محلك من واجهة المؤسس أولاً.</div>`;
  const products = state.products.filter(product => product.storeId === store.id);
  const storeOptions = state.stores.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === store.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("");
  return `${pageHeading("منتجاتي", "أضف منتجات محلك وحدّث الأسعار والتوفر.", `<select id="seller-store-select" class="select" aria-label="اختر محلك">${storeOptions}</select>`)}
    <div class="seller-product-toolbar"><span><strong data-no-translate>${escapeHtml(store.name)}</strong> · ${products.length} منتج</span><button class="button" data-action="new-product">＋ منتج جديد</button></div>
    <section class="seller-product-grid">${products.length ? products.map(product => `<article class="seller-product-card"><div class="seller-product-art">${product.image ? `<img src="${product.image}" alt="${escapeHtml(product.name)}">` : escapeHtml(product.emoji || "🛍️")}</div><div class="seller-product-info"><span class="badge ${product.active ? "success" : "danger"}">${product.active ? "متوفر" : "موقوف"}</span><h3 data-no-translate>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.category)} · ${escapeHtml(product.unit)}</p><strong>${money(product.price)}</strong><div class="seller-product-actions"><button class="button small secondary" data-action="edit-product" data-id="${escapeHtml(product.id)}">تعديل</button><button class="button small ${product.active ? "danger" : ""}" data-action="toggle-product-button" data-id="${escapeHtml(product.id)}">${product.active ? "إيقاف" : "تفعيل"}</button></div></div></article>`).join("") : '<div class="empty-state"><strong>ما في منتجات بالمحل لسه</strong>أضف أول منتج حتى يظهر للزبائن.</div>'}</section>`;
}
function renderMarket() {
  const stores = state.stores.filter(store => store.active);
  const storeOptions = stores.map(store => `<option data-no-translate value="${escapeHtml(store.id)}" ${selectedMarketStore === store.id ? "selected" : ""}>${escapeHtml(store.name)}</option>`).join("");
  return `${pageHeading("تسوّق من محلات الحي", "اختار أغراضك من كذا محل بسلة واحدة، والتوصيل علينا.", '<button class="button secondary" data-action="open-cart">▣ السلة · ' + money(cartSubtotal()) + '</button>')}
    <div class="toolbar"><label class="search-wrap"><span class="search-icon">⌕</span><input class="input" id="product-search" placeholder="دوّر على منتج أو محل..." value="${escapeHtml(productSearch)}"></label><select class="select" id="market-store-filter"><option value="all" ${selectedMarketStore === "all" ? "selected" : ""}>كل المحلات</option>${storeOptions}</select></div>
    <div class="chips">${categories.map(category => `<button class="chip ${selectedCategory === category ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}</div>
    <section id="product-grid" class="product-grid">${renderProductCards(filteredMarketProducts())}</section>`;
}
function renderProductCards(products) {
  if (!products.length) return '<div class="empty-state"><strong>ما لقينا منتجات مطابقة</strong>جرّب تغيّر البحث أو التصنيف.</div>';
  return products.map(product => {
    const store = storeById(product.storeId);
    const quantity = cart[product.id] || 0;
    return `<article class="product-card"><div class="product-art">${product.image ? `<img src="${product.image}" alt="${escapeHtml(product.name)}">` : escapeHtml(product.emoji || "🛍️")}<span class="tag">${escapeHtml(product.category)}</span></div>
      <div class="product-info"><div class="product-store" data-no-translate>${escapeHtml(store?.name || "محل محلي")}</div><h3 data-no-translate>${escapeHtml(product.name)}</h3><span class="unit">لكل ${escapeHtml(product.unit)}</span>
        <div class="product-bottom"><span class="price">${money(product.price)}</span><button class="add-button" data-action="add-to-cart" data-id="${escapeHtml(product.id)}" aria-label="أضف ${escapeHtml(product.name)}" ${!product.active ? "disabled" : ""}>${quantity ? quantity : "+"}</button></div>
      </div></article>`;
  }).join("");
}
function renderOrders() {
  const orders = [...state.orders].sort((a, b) => b.createdAt - a.createdAt);
  if (!orders.length) return `${pageHeading("إدارة الطلبات", "كل طلبات الزبائن والمحلات والسائقين بمكان واحد.")}<div class="empty-state"><strong>لسه ما في طلبات</strong>بدّل إلى واجهة الزبون لإنشاء طلب تجريبي.</div>`;
  return `${pageHeading("إدارة الطلبات", "راجع تفاصيل كل طلب، أكّد تجهيز المحلات، وتابع التسليم.")}
    <div class="orders-grid">${orders.map(order => renderOrderCard(order, false)).join("")}</div>`;
}
function renderOrderCard(order, driverMode) {
  const driver = state.drivers.find(item => item.id === order.driverId);
  const shopIds = [...new Set(order.items.map(item => item.storeId))];
  const shopNames = [...new Set(order.items.map(item => storeById(item.storeId)?.name || item.storeName))].join("، ");
  const pills = order.items.map(item => `<span class="order-item-pill"><span data-no-translate>${escapeHtml(item.name)}</span> × ${item.quantity}</span>`).join("");
  let actions = "";
  if (driverMode) {
    if (order.status === "assigned") actions = `<button class="button small" data-action="driver-accept" data-id="${escapeHtml(order.id)}">قبول التوصيلة</button>`;
    if (order.status === "accepted") {
      const pendingStoreId = shopIds.find(storeId => !(order.pickedStoreIds || []).includes(storeId));
      const pendingStore = storeById(pendingStoreId);
      actions = pendingStoreId
        ? `<button class="button small" data-action="driver-pickup" data-store-id="${escapeHtml(pendingStoreId)}" data-id="${escapeHtml(order.id)}">تأكيد استلام ${escapeHtml(pendingStore?.name || "المحل")}</button>`
        : `<button class="button small" data-action="driver-deliver" data-id="${escapeHtml(order.id)}">تأكيد التسليم النقدي</button>`;
    }
    if (order.status === "picked") actions = `<button class="button small" data-action="driver-deliver" data-id="${escapeHtml(order.id)}">تأكيد التسليم النقدي</button>`;
  } else {
    if (order.status === "new") actions = `<button class="button small" data-action="order-status" data-status="preparing" data-id="${escapeHtml(order.id)}">تأكيد المحلات</button><button class="button small danger" data-action="order-status" data-status="cancelled" data-id="${escapeHtml(order.id)}">إلغاء</button>`;
    if (order.status === "preparing") actions = `<button class="button small" data-action="order-status" data-status="ready" data-id="${escapeHtml(order.id)}">المحلات جهّزت</button>`;
    if (order.status === "ready") actions = `<select class="select" data-assign-order="${escapeHtml(order.id)}"><option value="">اختار سائق</option>${state.drivers.filter(item => item.active).map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} · ${escapeHtml(item.vehicle)}</option>`).join("")}</select>`;
    if (["assigned", "accepted", "picked"].includes(order.status)) actions = `<button class="button small danger" data-action="unassign-driver" data-id="${escapeHtml(order.id)}">إلغاء الإسناد</button>`;
  }
  return `<article class="order-card"><div class="order-card-head"><div><h3>${escapeHtml(order.id)} <span class="muted">· <span data-no-translate>${escapeHtml(order.customer)}</span></span></h3><p><span data-no-translate>${escapeHtml(order.phone)} · ${escapeHtml(order.address)}</span><br><span>المحلات: </span><span data-no-translate>${escapeHtml(shopNames)}</span>${driver ? `<span> · السائق: </span><span data-no-translate>${escapeHtml(driver.name)}</span>` : ""}</p></div>${statusBadge(order.status)}</div>
    <div class="order-card-body">${pills}</div><div class="order-card-foot"><div><div class="order-total">${money(order.total)} <span class="muted">· ${translateText("إجمالي الطلب")}</span></div><div class="order-caption">${translateText("نقداً عند الاستلام")} · توصيل ${money(order.deliveryFee)} · ${shopIds.length} محل${driverMode && order.pickedStoreIds ? ` · تم الاستلام من ${order.pickedStoreIds.length}/${shopIds.length}` : ""} · ${new Date(order.createdAt).toLocaleString(localeOptions[state.settings.language] || localeOptions.ar, { dateStyle: "short", timeStyle: "short" })}${order.cashCollected != null ? ` · المقبوض ${money(order.cashCollected)}` : ""}</div></div><div class="order-actions">${actions}</div></div></article>`;
}
function renderShops() {
  const selected = storeById(selectedStoreId);
  const products = state.products.filter(product => product.storeId === selectedStoreId);
  return `${pageHeading("إدارة المحلات والمنتجات", "أضف المحلات، حمّل صور المنتجات، وحدّث الأسعار والتوفر.", '<button class="button" data-action="new-shop">＋ إضافة محل</button>')}
    <section class="shop-grid">${state.stores.map(store => `<article class="shop-card"><div class="shop-card-top"><span class="store-logo">${escapeHtml(store.emoji)}</span><div><h3 data-no-translate>${escapeHtml(store.name)}</h3><p><span data-no-translate>${escapeHtml(store.neighborhood)}</span> · ${escapeHtml(store.category)}</p></div><span class="badge ${store.active ? "success" : "danger"}">${store.active ? "مفتوح" : "موقوف"}</span></div><div class="shop-meta"><span>${state.products.filter(p => p.storeId === store.id).length} منتج</span><span>حالة المحل: ${store.active ? "مفتوح" : "موقوف"}</span></div><div class="shop-actions"><button class="button small secondary" data-action="select-shop" data-id="${escapeHtml(store.id)}">إدارة المنتجات</button><button class="button small secondary" data-action="edit-shop" data-id="${escapeHtml(store.id)}">تعديل</button><button class="button small ${store.active ? "danger" : ""}" data-action="toggle-shop" data-id="${escapeHtml(store.id)}">${store.active ? "إيقاف" : "تفعيل"}</button></div></article>`).join("")}</section>
    ${selected ? `<div class="shop-tabs"><select class="select" id="shop-select">${state.stores.map(store => `<option data-no-translate value="${escapeHtml(store.id)}" ${store.id === selectedStoreId ? "selected" : ""}>${escapeHtml(store.name)}</option>`).join("")}</select><div style="flex:1"></div><button class="button small" data-action="new-product">＋ منتج جديد</button></div>
    <div class="table-wrap"><table><thead><tr><th>المنتج</th><th>التصنيف</th><th>السعر</th><th>الوحدة</th><th>متوفر</th><th>إجراءات</th></tr></thead><tbody>${products.length ? products.map(product => `<tr><td><span class="table-product"><span class="table-emoji">${product.image ? `<img src="${product.image}" alt="" style="width:30px;height:30px;object-fit:cover;border-radius:8px">` : escapeHtml(product.emoji || "🛍️")}</span><span data-no-translate>${escapeHtml(product.name)}</span></span></td><td>${escapeHtml(product.category)}</td><td>${money(product.price)}</td><td>${escapeHtml(product.unit)}</td><td><input class="switch" type="checkbox" data-action="toggle-product" data-id="${escapeHtml(product.id)}" aria-label="تغيير توفر ${escapeHtml(product.name)}" ${product.active ? "checked" : ""}></td><td><div class="table-actions"><button class="button small secondary" data-action="edit-product" data-id="${escapeHtml(product.id)}">تعديل</button><button class="button small danger" data-action="delete-product" data-id="${escapeHtml(product.id)}">حذف</button></div></td></tr>`).join("") : '<tr><td colspan="6" class="muted">ما في منتجات بهذا المحل. أضف أول منتج.</td></tr>'}</tbody></table></div>` : '<div class="empty-state"><strong>ما في محلات مضافة</strong>أضف أول محل لتبدأ تجهيز السوق.</div>'}`;
}
function renderDrivers() {
  const assignedOrders = state.orders.filter(order => ["assigned", "accepted", "picked"].includes(order.status));
  return `${pageHeading("السائقون والتوصيل", "إدارة السائقين وتأكيد استلام الطلبات ومبالغ الدفع عند التسليم.", '<button class="button" data-view="driver-applications">طلبات انضمام السائقين</button>')}
    <div class="driver-grid"><section class="panel"><div class="panel-heading"><div><h2>طلبات التوصيل</h2><p>اقبل الطلب، اجمعه من المحلات، ثم سجّل المبلغ النقدي عند التسليم</p></div></div><div class="orders-grid">${assignedOrders.length ? assignedOrders.map(order => renderOrderCard(order, true)).join("") : '<div class="empty-state"><strong>ما في توصيلات مسندة</strong>أسند طلباً جاهزاً لسائق من صفحة الطلبات.</div>'}</div></section>
      <section class="panel"><div class="panel-heading"><div><h2>فريق التوصيل</h2><p>${state.drivers.filter(driver => driver.active).length} سائق متاح</p></div></div>${state.drivers.length ? state.drivers.map(driver => `<div class="driver-card"><span class="driver-avatar">${driver.vehicle.includes("دراجة") ? "🏍️" : "🚗"}</span><span><strong data-no-translate>${escapeHtml(driver.name)}</strong><small>${escapeHtml(driver.vehicle)} · <span data-no-translate>${escapeHtml(driver.phone)}</span></small></span><span class="badge ${driver.active ? "success" : ""}">${driver.active ? "متاح" : "موقوف"}</span><button class="button small secondary" data-action="toggle-driver" data-id="${escapeHtml(driver.id)}">${driver.active ? "إيقاف" : "تفعيل"}</button></div>`).join("") : '<div class="empty-state">أضف سائقاً لبدء التوصيل.</div>'}</section></div>`;
}
function renderSettings() {
  return `${pageHeading("إعدادات المنصة", "حدّد منطقة الإطلاق وأجور التوصيل التي تظهر للزبون قبل تأكيد الطلب.")}
    <div class="settings-grid"><section class="panel"><div class="panel-heading"><div><h2>إعدادات التشغيل</h2><p>التغييرات تُطبّق على الطلبات الجديدة فقط</p></div></div>
      <form id="settings-form" class="settings-form"><div class="field"><label for="settings-area">منطقة الخدمة</label><input class="input" id="settings-area" name="area" required value="${escapeHtml(state.settings.area)}"></div><div class="form-row"><div class="field"><label for="settings-fee">أجرة التوصيل الأساسية (₺)</label><input class="input" id="settings-fee" name="deliveryFee" type="number" min="0" step="1" required value="${Number(state.settings.deliveryFee)}"></div><div class="field"><label for="settings-extra">إضافة لكل محل إضافي (₺)</label><input class="input" id="settings-extra" name="extraShopFee" type="number" min="0" step="1" required value="${Number(state.settings.extraShopFee)}"></div></div><button class="button" type="submit">حفظ الإعدادات</button></form>
    </section><aside class="panel"><div class="panel-heading"><div><h2>الدفع والتسويات</h2><p>الطريقة المعتمدة في النسخة التجريبية</p></div></div><div class="note-box">يدفع الزبون كامل قيمة الطلب نقداً عند الاستلام.</div><p class="section-description" style="margin-top:14px">قبل تشغيل الدفع الإلكتروني، راجع المتطلبات المالية والتنظيمية في تركيا مع مختص ومزود دفع مرخّص.</p><hr class="privacy-divider"><div class="panel-heading"><div><h2>سجل حسابات الدخول</h2><p>ملف خاص بالمؤسس فقط</p></div></div><button class="button secondary" type="button" data-action="export-auth-log">تنزيل 145366.json</button></aside></div>`;
}
function renderSellerApplications() {
  return `${pageHeading("طلبات البائعين", "راجع طلبات الانضمام ووافق على المحلات المؤهلة.")}
    ${state.sellerApplications.length ? `<section class="seller-orders">${state.sellerApplications.map(application => `<article class="seller-order-card"><div class="seller-order-top"><div><span class="eyebrow">${new Date(application.created_at).toLocaleDateString(localeOptions[state.settings.language] || localeOptions.ar)}</span><h2 data-no-translate>${escapeHtml(application.store_name)}</h2></div><span class="badge warning">بانتظار المراجعة</span></div><p>${escapeHtml(application.category)} · <span data-no-translate>${escapeHtml(application.neighborhood)}</span></p><p class="muted">${escapeHtml(application.profiles?.display_name || application.user_id)}</p><div class="order-actions"><button class="button small" data-action="review-seller-application" data-id="${escapeHtml(application.id)}" data-approve="true">موافقة وإنشاء المحل</button><button class="button small danger" data-action="review-seller-application" data-id="${escapeHtml(application.id)}" data-approve="false">رفض الطلب</button></div></article>`).join("")}</section>` : '<div class="empty-state"><strong>ما في طلبات انضمام معلّقة</strong>طلبات البائعين الجديدة رح تظهر هون.</div>'}`;
}
function renderDriverApplications() {
  return `${pageHeading("طلبات السائقين", "راجع بيانات السائق والمركبة قبل تفعيل حسابه.")}
    ${state.driverApplications.length ? `<section class="seller-orders">${state.driverApplications.map(application => `<article class="seller-order-card"><div class="seller-order-top"><div><span class="eyebrow">${new Date(application.created_at).toLocaleDateString(localeOptions[state.settings.language] || localeOptions.ar)}</span><h2 data-no-translate>${escapeHtml(application.full_name)}</h2></div><span class="badge warning">${translateText("بانتظار المراجعة")}</span></div><p>${escapeHtml(application.vehicle)} · <span data-no-translate>${escapeHtml(application.phone)}</span></p><p class="muted">${escapeHtml(application.profiles?.display_name || application.user_id)}</p><div class="order-actions"><button class="button small" data-action="review-driver-application" data-id="${escapeHtml(application.id)}" data-approve="true">${translateText("موافقة وتفعيل حساب السائق")}</button><button class="button small danger" data-action="review-driver-application" data-id="${escapeHtml(application.id)}" data-approve="false">${translateText("رفض الطلب")}</button></div></article>`).join("")}</section>` : `<div class="empty-state"><strong>${translateText("لا توجد طلبات سائقين معلّقة")}</strong>${translateText("ستظهر طلبات الانضمام الجديدة هنا.")}</div>`}`;
}
function renderDriverHome() {
  const order = state.orders.find(item => ["assigned", "accepted", "picked"].includes(item.status));
  if (!order) return `${pageHeading("توصيلاتي", "لا توجد توصيلات مكلّف بها حالياً.")}<div class="empty-state"><strong>${translateText("لا توجد توصيلات نشطة")}</strong>${translateText("ستظهر هنا الطلبات التي يسندها المؤسس إلى حسابك.")}</div>`;
  const origin = trackingPosition(state.driverLocations.find(item => item.driver_id === currentDriver?.id && item.order_id === order.id));
  const stops = orderedRouteStores(order, origin);
  const picked = order.pickedStoreIds || [];
  const canPickup = ["accepted", "picked"].includes(order.status);
  const actions = order.status === "assigned"
    ? `<button class="button" data-action="driver-accept" data-id="${escapeHtml(order.id)}">${translateText("قبول التوصيلة وبدء مشاركة الموقع")}</button>`
    : order.status === "picked"
      ? `<button class="button" data-action="driver-deliver" data-id="${escapeHtml(order.id)}">${translateText("تأكيد التسليم النقدي")}</button>`
      : "";
  const trackingActive = ["accepted", "picked"].includes(order.status);
  const trackingStatus = driverTrackingPaused
    ? translateText("مشاركة الموقع متوقفة مؤقتاً.")
    : trackingActive ? "" : translateText("تبدأ مشاركة الموقع بعد قبول التوصيلة.");
  return `${pageHeading("توصيلاتي", "اجمع المنتجات من المحلات بالترتيب ثم سلّمها للزبون.")}
    <article class="driver-route-card"><div class="driver-route-heading"><div><span class="eyebrow">${translateText("الطلب النشط")}</span><h2>${escapeHtml(order.id)}</h2></div>${statusBadge(order.status)}</div>
      <p><strong data-no-translate>${escapeHtml(order.customer)}</strong> · <span data-no-translate>${escapeHtml(order.phone)}</span></p>
      <p>${translateText("عنوان التسليم")}: <span data-no-translate>${escapeHtml(order.address || translateText("غير متوفر"))}</span></p>
      <div class="route-stops">${stops.map((store,index)=>`<div class="route-stop ${picked.includes(store.id)?"completed":""}"><span>${index+1}</span><strong data-no-translate>${escapeHtml(store.name)}</strong>${picked.includes(store.id)?`<span class="badge success">${translateText("تم الاستلام")}</span>`:canPickup?`<button class="button small" data-action="driver-pickup" data-store-id="${escapeHtml(store.id)}" data-id="${escapeHtml(order.id)}">${translateText("تأكيد استلام")}</button>`:`<span class="muted">${translateText("اقبل التوصيلة أولاً")}</span>`}</div>`).join("")}<div class="route-stop destination"><span>⌂</span><strong>${translateText("عنوان الزبون")}</strong></div></div>
      <div class="live-map" id="driver-route-map"></div>
      <div class="tracking-controls"><span id="driver-location-status" class="muted">${trackingStatus}</span>${trackingActive ? `<button class="button small secondary" data-action="toggle-driver-tracking">${driverTrackingPaused?translateText("استئناف مشاركة الموقع"):translateText("إيقاف مشاركة الموقع مؤقتاً")}</button>` : ""}</div>
      <p class="tracking-consent-note">${translateText("يشارك التطبيق موقعك مع هذا الزبون والمؤسس فقط أثناء التوصيل النشط. يتطلب التتبع إذن الموقع واتصالاً بالإنترنت.")}</p>
      <div class="order-actions">${actions}</div>
      <div class="order-total">${translateText("المبلغ النقدي عند التسليم")}: ${money(order.total)}</div>
    </article>`;
}
function renderDriverHistory() {
  const orders = state.orders.filter(order => ["delivered", "cancelled"].includes(order.status));
  return `${pageHeading("سجل التوصيل", "التوصيلات المكتملة والملغاة لحسابك.")}${orders.length?`<section class="orders-grid">${orders.map(order=>`<article class="customer-order-card"><div class="customer-order-head"><h2>${escapeHtml(order.id)}</h2>${statusBadge(order.status)}</div><p><span data-no-translate>${escapeHtml(order.customer)}</span> · ${new Date(order.createdAt).toLocaleString(localeOptions[state.settings.language]||localeOptions.ar)}</p><strong>${money(order.total)}</strong></article>`).join("")}</section>`:`<div class="empty-state">${translateText("لا يوجد سجل توصيل بعد.")}</div>`}`;
}
function render() {
  applyPreferences();
  if (!roleProfiles[activeRole] || !roleProfiles[activeRole].views.includes(activeView)) {
    activeView = roleProfiles[activeRole]?.home || roleProfiles.customer.home;
  }
  updateChrome();
  const pages = {
    overview: renderOverview, market: renderMarket, orders: renderOrders, shops: renderShops,
    drivers: renderDrivers, settings: renderSettings, "customer-home": renderCustomerHome,
    "customer-orders": renderCustomerOrders,
    "nearby-map": renderNearbyMap,
    "seller-overview": renderSellerOverview,
    "seller-orders": renderSellerOrders, "seller-products": renderSellerProducts,
    "seller-applications": renderSellerApplications, "driver-applications": renderDriverApplications,
    "driver-home": renderDriverHome, "driver-history": renderDriverHistory
  };
  const view = activeView;
  clearMaps();
  clearTrackingChannels();
  document.querySelector("#app").innerHTML = (pages[view] || pages[roleProfiles[activeRole].home])();
  let mobileNav = document.querySelector(".mobile-nav");
  if (!mobileNav) {
    mobileNav = document.createElement("nav");
    mobileNav.className = "mobile-nav";
    mobileNav.setAttribute("aria-label", "تنقل");
    document.body.append(mobileNav);
  }
  mobileNav.style.gridTemplateColumns = `repeat(${roleProfiles[activeRole].navigation.length},minmax(0,1fr))`;
  mobileNav.innerHTML = roleProfiles[activeRole].navigation
    .map(([view, icon, label]) => `<button data-view="${view}" class="${activeView === view ? "active" : ""}"><span>${icon}</span>${label}</button>`).join("");
  translateDom(document.body);
  mountPageMaps(view);
  syncDriverLocationTracking();
}
function showModal(title, content) {
  clearMap("checkout-location");
  clearMap("store-location");
  document.querySelector("#modal-root").innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}"><header class="modal-head"><h2>${escapeHtml(title)}</h2><button class="close-button" data-action="close-modal" aria-label="إغلاق">×</button></header><div class="modal-body">${content}</div></section></div>`;
  translateDom(document.querySelector("#modal-root"));
}
function closeModal() {
  clearMap("checkout-location");
  clearMap("store-location");
  document.querySelector("#modal-root").innerHTML = "";
}
function openAccountMenu() {
  const sellerRequest = activeRole === "customer"
    ? sellerApplication?.status === "pending"
      ? `<div class="auth-note">${translateText("طلبك قيد المراجعة")}: <strong data-no-translate>${escapeHtml(sellerApplication.store_name)}</strong></div>`
      : `<button class="button secondary" data-action="apply-seller">${translateText(sellerApplication?.status === "rejected" ? "إعادة تقديم طلب بائع" : "اطلب الانضمام كبائع")}</button>`
    : "";
  const driverRequest = activeRole === "customer"
    ? driverApplication?.status === "pending"
      ? `<div class="auth-note">${translateText("طلب السائق قيد المراجعة")}: <strong data-no-translate>${escapeHtml(driverApplication.full_name)}</strong></div>`
      : driverApplication?.status === "approved"
        ? `<div class="auth-success">${translateText("تمت الموافقة؛ سجّل الخروج ثم ادخل لتفعيل حساب السائق.")}</div>`
        : `<button class="button secondary" data-action="apply-driver">${translateText(driverApplication?.status === "rejected" ? "إعادة تقديم طلب سائق" : "التقديم للانضمام كسائق")}</button>`
    : "";
  showModal("الحساب", `<div class="account-summary"><span class="avatar">${escapeHtml((currentProfile.display_name || currentUser.email).slice(0, 1))}</span><span><strong data-no-translate>${escapeHtml(currentProfile.display_name || currentUser.email)}</strong><small>${translateText(roleProfiles[activeRole].subtitle)} · <span data-no-translate>${escapeHtml(currentUser.email)}</span></small></span></div>${sellerRequest}${driverRequest}${renderInstallButton()}<button class="button danger account-signout" data-action="sign-out">${translateText("تسجيل الخروج")}</button>`);
}
function openSellerApplicationForm() {
  showModal("طلب الانضمام كبائع", `<form id="seller-application-form" class="settings-form"><div class="field"><label for="application-store-name">اسم المحل</label><input class="input" id="application-store-name" name="storeName" required maxlength="120"></div><div class="field"><label for="application-category">التخصص</label><select class="select" id="application-category" name="category">${categories.filter(item => item !== "الكل").map(item => `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}</select></div><div class="field"><label for="application-neighborhood">الحي</label><input class="input" id="application-neighborhood" name="neighborhood" required maxlength="120"></div><p class="section-description">${translateText("بعد إرسال الطلب، يراجعه المؤسس قبل تفعيل حساب البائع.")}</p><button class="button" type="submit">${translateText("إرسال طلب الانضمام")}</button></form>`);
}
function openDriverApplicationForm() {
  showModal("طلب الانضمام كسائق", `<form id="driver-application-form" class="settings-form"><div class="field"><label for="driver-application-name">${translateText("الاسم الكامل")}</label><input class="input" id="driver-application-name" name="name" autocomplete="name" required maxlength="100"></div><div class="field"><label for="driver-application-phone">${translateText("رقم الهاتف")}</label><input class="input" id="driver-application-phone" name="phone" type="tel" autocomplete="tel" required maxlength="50"></div><div class="field"><label for="driver-application-vehicle">${translateText("المركبة")}</label><select class="select" id="driver-application-vehicle" name="vehicle"><option value="دراجة نارية">${translateText("دراجة نارية")}</option><option value="سيارة">${translateText("سيارة")}</option></select></div><p class="section-description">${translateText("يراجع المؤسس الطلب قبل تفعيل حساب السائق.")}</p><button class="button" type="submit">${translateText("إرسال طلب السائق")}</button></form>`);
}
function reportBackendError(error, context) {
  console.error(context, error);
  notify(error.message || "تعذر إكمال العملية. تحقق من اتصال Supabase وصلاحيات قاعدة البيانات.");
}
async function reloadRemoteState() {
  try {
    await loadRemoteState();
    await loadSellerApplication();
    await loadDriverApplication();
    render();
    return true;
  } catch (error) {
    reportBackendError(error, "تعذر تحديث بيانات AURA:");
    return false;
  }
}
async function runRemote(query, context, { notifyUser = true } = {}) {
  try {
    const result = await query;
    if (result.error) throw result.error;
    return { ok: true, data: result.data };
  } catch (error) {
    if (notifyUser) reportBackendError(error, context);
    else console.error(context, error);
    return { ok: false, data: null, error };
  }
}
function openCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const lines = entries.map(([id, quantity]) => {
    const product = productById(id);
    if (!product) return "";
    return `<div class="cart-line"><div><strong data-no-translate>${escapeHtml(product.name)}</strong><small><span data-no-translate>${escapeHtml(storeById(product.storeId)?.name)}</span> · ${money(product.price)} / ${escapeHtml(product.unit)}</small></div><div class="quantity"><button data-action="cart-quantity" data-delta="-1" data-id="${escapeHtml(id)}" aria-label="تقليل">−</button><span>${quantity}</span><button data-action="cart-quantity" data-delta="1" data-id="${escapeHtml(id)}" aria-label="زيادة">+</button></div></div>`;
  }).join("");
  const fee = deliveryForStoreCount(cartStoreCount());
  const grossTotal = cartSubtotal() + fee;
  showModal("سلة التسوّق", entries.length ? `<div id="cart-content"><div class="cart-lines">${lines}</div><div class="summary-line"><span>مجموع المنتجات</span><strong>${money(cartSubtotal())}</strong></div><div class="summary-line"><span>التوصيل · ${cartStoreCount()} محل</span><strong>${money(fee)}</strong></div><div class="summary-line total"><span>المجموع المتوقع</span><strong>${money(grossTotal)}</strong></div>
    <form id="checkout-form" class="settings-form" style="margin-top:15px"><div class="field"><label for="customer-name">اسم المستلم</label><input class="input" id="customer-name" name="customer" required placeholder="مثال: محمد أحمد"></div><div class="field"><label for="customer-phone">رقم الهاتف</label><input class="input" id="customer-phone" name="phone" type="tel" required placeholder="05xx xxx xx xx"></div><div class="field"><label for="customer-address">عنوان التوصيل والوصف</label><textarea class="textarea" id="customer-address" name="address" required rows="2" placeholder="الحي، الشارع، رقم البناء، علامة مميزة"></textarea></div>
      <div class="field"><label>${translateText("نقطة التسليم على الخريطة")}</label><button class="button secondary" type="button" data-action="use-current-location">${translateText("استخدم موقعي الحالي")}</button><div class="live-map checkout-map" id="checkout-location-map"></div><input type="hidden" id="delivery-latitude" name="latitude"><input type="hidden" id="delivery-longitude" name="longitude"><small>${translateText("اسمح بإذن الموقع، ثم حرّك العلامة أو اضغط على الخريطة لتصحيح النقطة.")}</small></div>
      <label class="tracking-consent"><input type="checkbox" name="trackingConsent" required><span>${translateText("أوافق على مشاركة موقع التسليم مع السائق المكلّف والمؤسس لمتابعة هذا الطلب.")}</span></label>
      <p class="map-privacy-note">${translateText("تُرسل إحداثيات الطلب إلى قاعدة بيانات AURA، ويستطيع مزوّد الخريطة معرفة المنطقة الظاهرة عبر طلبات الخرائط.")}</p>
      <p class="section-description">${translateText("الدفع نقداً عند الاستلام. قد يتغيّر المجموع إذا لم يتوفر منتج؛ سيتواصل المحل لتأكيد البديل.")}</p><button class="button" type="submit">تأكيد الطلب · ${money(cartSubtotal() + fee)}</button></form></div>` : '<div class="empty-state"><strong>السلة فاضية</strong>أضف منتجات من أكثر من محل، وبتجمعهم بطلب واحد.</div>');
  if (entries.length) mountCheckoutMap();
}
function openShopForm(store) {
  const editing = Boolean(store);
  showModal(editing ? "تعديل بيانات المحل" : "إضافة محل جديد", `<form id="shop-form" data-id="${editing ? escapeHtml(store.id) : ""}"><div class="form-grid">
    <div class="field wide"><label for="shop-name">اسم المحل</label><input class="input" id="shop-name" name="name" required value="${editing ? escapeHtml(store.name) : ""}" placeholder="مثال: دكان أبو أحمد"></div>
    <div class="field"><label for="shop-category">التخصص</label><select class="select" id="shop-category" name="category">${categories.filter(item => item !== "الكل").map(item => `<option value="${escapeHtml(item)}" ${editing && store.category === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>
    <div class="field"><label for="shop-neighborhood">الحي</label><input class="input" id="shop-neighborhood" name="neighborhood" required value="${editing ? escapeHtml(store.neighborhood) : ""}" placeholder="اسم الحي"></div>
    <div class="field"><label for="shop-emoji">رمز المحل (إيموجي)</label><input class="input" id="shop-emoji" name="emoji" maxlength="8" value="${editing ? escapeHtml(store.emoji) : "🏪"}"></div>
    <input type="hidden" id="store-latitude" name="latitude" value="${editing && hasStoredCoordinates(store.latitude,store.longitude) ? Number(store.latitude) : ""}"><input type="hidden" id="store-longitude" name="longitude" value="${editing && hasStoredCoordinates(store.latitude,store.longitude) ? Number(store.longitude) : ""}">
    <div class="field wide"><label>${translateText("موقع المحل للتوصيل")}</label><div class="live-map store-map" id="store-location-map"></div><small>${translateText("اضغط على الخريطة أو اسحب العلامة لتحديد مدخل المحل. يلزم تحديد مواقع المحلات قبل إسناد الطلب.")}</small></div>
    </div><div class="form-actions"><button class="button" type="submit">${editing ? "حفظ التعديل" : "إضافة المحل"}</button><button class="button secondary" type="button" data-action="close-modal">إلغاء</button></div></form>`);
  mountStoreLocationMap(store);
}
function openProductForm(product) {
  if (!selectedStoreId) { notify("أضف محلاً أولاً."); return; }
  const editing = Boolean(product);
  showModal(editing ? "تعديل المنتج" : "إضافة منتج جديد", `<form id="product-form" data-id="${editing ? escapeHtml(product.id) : ""}"><div class="form-grid">
    <div class="field wide"><label for="product-name">اسم المنتج</label><input class="input" id="product-name" name="name" required value="${editing ? escapeHtml(product.name) : ""}" placeholder="اسم واضح للمنتج"></div>
    <div class="field"><label for="product-category">التصنيف</label><select class="select" id="product-category" name="category">${categories.filter(item => item !== "الكل").map(item => `<option value="${escapeHtml(item)}" ${editing && product.category === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>
    <div class="field"><label for="product-price">السعر (₺)</label><input class="input" id="product-price" name="price" type="number" min="0.01" step="0.01" required value="${editing ? Number(product.price) : ""}"></div>
    <div class="field"><label for="product-unit">الوحدة</label><input class="input" id="product-unit" name="unit" required value="${editing ? escapeHtml(product.unit) : ""}" placeholder="كغ، علبة، قطعة..."></div>
    <div class="field"><label for="product-emoji">رمز المنتج (إيموجي)</label><input class="input" id="product-emoji" name="emoji" maxlength="8" value="${editing ? escapeHtml(product.emoji || "🛍️") : "🛍️"}"></div>
    <div class="field wide"><label for="product-image">صورة المنتج (اختياري)</label><input class="input file-input" id="product-image" name="image" type="file" accept="image/*"><img class="image-preview" id="image-preview" alt="معاينة صورة المنتج"></div>
    </div><div class="form-actions"><button class="button" type="submit">${editing ? "حفظ التعديل" : "إضافة المنتج"}</button><button class="button secondary" type="button" data-action="close-modal">إلغاء</button></div></form>`);
  const preview = document.querySelector("#image-preview");
  if (editing && product.image) { preview.src = product.image; preview.style.display = "block"; }
}
async function compressImage(file) {
  if (!file.type.startsWith("image/")) throw new Error("الملف المختار ليس صورة.");
  if (file.size > 8 * 1024 * 1024) throw new Error("حجم الصورة أكبر من 8 ميغابايت.");
  const source = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("تعذرت قراءة الصورة."));
    reader.readAsDataURL(file);
  });
  const image = await new Promise((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("تعذر فتح الصورة."));
    element.src = source;
  });
  const scale = Math.min(1, 640 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.78);
}
async function setOrderStatus(id, status) {
  const result = await runRemote(
    supabaseClient.rpc("founder_set_order_status", { p_order_id: id, p_status: status }),
    "تعذر تحديث حالة الطلب:"
  );
  if (result.ok && await reloadRemoteState()) {
    notify(status === "cancelled" ? "تم إلغاء الطلب." : "تم تحديث حالة الطلب.");
  }
}

document.addEventListener("click", async event => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    if (roleProfiles[activeRole].views.includes(viewButton.dataset.view)) activeView = viewButton.dataset.view;
    render();
    return;
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) { selectedCategory = categoryButton.dataset.category; render(); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "close-modal") {
    if (event.target === button || button.classList.contains("close-button")) closeModal();
  } else if (action === "open-cart") openCart();
  else if (action === "toggle-theme") {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    saveState();
    if (currentProfile) render();
    else if (supabaseClient) renderAuthScreen();
    else renderSetupScreen();
  }
  else if (action === "auth-mode") {
    authMode = button.dataset.mode === "signup" ? "signup" : "login";
    authMessage = null;
    authOtpSent = false;
    authPendingPhone = "";
    authPendingBirthDate = "";
    authPendingDisplayName = "";
    renderAuthScreen();
  }
  else if (action === "auth-method") {
    authMethod = button.dataset.method === "phone" ? "phone" : "email";
    authMessage = null;
    authOtpSent = false;
    authPendingPhone = "";
    authPendingBirthDate = "";
    authPendingDisplayName = "";
    renderAuthScreen();
  }
  else if (action === "auth-google") {
    const result = await runRemote(
      supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: "https://aura-market-j8fs.onrender.com" }
      }),
      "تعذر بدء تسجيل الدخول عبر Google:",
      { notifyUser: false }
    );
    if (!result.ok) setAuthMessage(authErrorMessage(result.error, "تعذر بدء تسجيل الدخول عبر Google."), "error");
  }
  else if (action === "google-email-otp-send") {
    await sendGoogleEmailOtp();
  }
  else if (action === "install-app") {
    if (!deferredInstallPrompt) {
      notify("افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».");
      return;
    }
    const installPrompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome !== "accepted") {
        notify("لم يكتمل تثبيت التطبيق. يمكنك المحاولة مجدداً من قائمة المتصفح.");
      }
    } catch (error) {
      console.error("تعذر عرض مطالبة تثبيت AURA:", error);
      notify("تعذر فتح خيار تثبيت التطبيق.");
    }
  }
  else if (action === "auth-resend-phone") {
    if (!authPendingPhone) return;
    const result = await runRemote(
      supabaseClient.auth.signInWithOtp({ phone: authPendingPhone, options: { shouldCreateUser: false } }),
      "تعذر إعادة إرسال رمز الهاتف:",
      { notifyUser: false }
    );
    if (result.ok) setAuthMessage("أُرسل رمز تأكيد جديد إلى رقمك.", "success");
    else setAuthMessage(authErrorMessage(result.error, "تعذر إعادة إرسال رمز الهاتف. تحقق من إعدادات SMS وحاول مجدداً."));
  }
  else if (action === "export-auth-log") {
    if (activeRole !== "founder") return;
    const result = await runRemote(
      supabaseClient.rpc("founder_export_auth_activity"),
      "تعذر تنزيل سجل الحسابات:"
    );
    if (!result.ok) return;
    const payload = JSON.stringify({
      filename: "145366.json",
      exportedAt: new Date().toISOString(),
      note: "لا يتضمن كلمات المرور أو أكواد SMS.",
      records: result.data || []
    }, null, 2);
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "145366.json";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  else if (action === "use-current-location") getCheckoutLocation();
  else if (action === "nearby-place-search") {
    if (activeRole !== "customer" || activeView !== "nearby-map") return;
    const query = document.querySelector("#nearby-place-search")?.value.trim();
    if (!query) {
      setNearbyMapStatus("اكتب مدينة أو عنواناً للبحث.");
      return;
    }
    setNearbyMapStatus("جارٍ البحث عن الموقع...");
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`, {
        headers: { "Accept-Language": state.settings.language }
      });
      if (!response.ok) throw new Error("تعذر البحث عن المكان.");
      const results = await response.json();
      if (!results.length) {
        setNearbyMapStatus("لم نعثر على المكان المطلوب.");
        return;
      }
      const result = results[0];
      const mapState = mapInstances.get("nearby-map");
      if (mapState) {
        mapState.map.setView([Number(result.lat), Number(result.lon)], 13);
        setNearbyMapStatus(`تم الانتقال إلى ${result.display_name}`);
        if (nearbyConsent) fetchNearbyPlaces(mapState);
      }
    } catch (error) {
      console.error("تعذر البحث العالمي:", error);
      setNearbyMapStatus("تعذر البحث عن المكان. تحقق من الاتصال.");
    }
  }
  else if (action === "nearby-consent") {
    if (activeRole !== "customer" || activeView !== "nearby-map"
      || !document.querySelector("#nearby-consent-check")?.checked) return;
    nearbyConsent = true;
    const mapState = mapInstances.get("nearby-map");
    if (mapState) fetchNearbyPlaces(mapState);
  }
  else if (action === "nearby-locate") {
    if (!navigator.geolocation) {
      setNearbyMapStatus("المتصفح لا يدعم تحديد الموقع.");
    } else {
      setNearbyMapStatus("جارٍ تحديد موقعك...");
      navigator.geolocation.getCurrentPosition(position => {
        const mapState = mapInstances.get("nearby-map");
        if (mapState) {
          const coordinates = [position.coords.latitude, position.coords.longitude];
          mapState.userMarker?.setLatLng(coordinates)
            || (mapState.userMarker = window.L.circleMarker(coordinates, {
              radius: 8, color: "#fff", weight: 3, fillColor: "#277e56", fillOpacity: 1
            }).bindPopup(translateText("موقعك الحالي")).addTo(mapState.map));
          mapState.map.setView(coordinates, 14);
          setNearbyMapStatus("تم تحديد موقعك. قرّب الخريطة وابحث بعد الموافقة.");
        }
      }, error => {
        console.error("تعذر تحديد موقع الأماكن القريبة:", error);
        setNearbyMapStatus("تعذر تحديد موقعك. اسمح بإذن الموقع أو حرّك الخريطة يدوياً.");
      }, { enableHighAccuracy: false, maximumAge: 60000, timeout: 12000 });
    }
  }
  else if (action === "account-menu") openAccountMenu();
  else if (action === "apply-seller") openSellerApplicationForm();
  else if (action === "apply-driver") openDriverApplicationForm();
  else if (action === "toggle-driver-tracking") {
    driverTrackingPaused = !driverTrackingPaused;
    if (driverTrackingPaused) stopDriverLocationTracking();
    render();
  }
  else if (action === "sign-out") {
    const result = await runRemote(supabaseClient.auth.signOut(), "تعذر تسجيل الخروج:");
    if (result.ok) closeModal();
  }
  else if (action === "retry-account") {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) renderAuthError(error);
    else if (data.session) await activateSession(data.session);
    else renderAuthScreen();
  }
  else if (action === "review-seller-application") {
    const result = await runRemote(
      supabaseClient.rpc("review_seller_application", { p_application_id: id, p_approve: button.dataset.approve === "true" }),
      "تعذر مراجعة طلب البائع:"
    );
    if (result.ok && await reloadRemoteState()) notify(button.dataset.approve === "true" ? "تمت الموافقة وإنشاء حساب البائع." : "تم رفض طلب البائع.");
  }
  else if (action === "review-driver-application") {
    const result = await runRemote(
      supabaseClient.rpc("review_driver_application", { p_application_id: id, p_approve: button.dataset.approve === "true" }),
      "تعذر مراجعة طلب السائق:"
    );
    if (result.ok && await reloadRemoteState()) notify(button.dataset.approve === "true" ? "تمت الموافقة وتفعيل حساب السائق." : "تم رفض طلب السائق.");
  }
  else if (action === "browse-store") {
    selectedMarketStore = id;
    selectedCategory = "الكل";
    productSearch = "";
    activeView = "market";
    render();
  }
  else if (action === "seller-order-status") {
    const result = await runRemote(
      supabaseClient.rpc("set_store_order_status", { p_order_id: id, p_store_id: button.dataset.storeId, p_status: button.dataset.nextStatus }),
      "تعذر تحديث حالة طلب المحل:"
    );
    if (result.ok && await reloadRemoteState()) notify(button.dataset.nextStatus === "ready" ? "تم تأكيد جاهزية طلب المحل." : "بدأ تجهيز طلب المحل.");
  }
  else if (action === "toggle-product-button") {
    const product = productById(id);
    if (product && product.storeId === selectedStoreId) {
      const result = await runRemote(
        supabaseClient.from("products").update({ active: !product.active }).eq("id", id).select("id").single(),
        "تعذر تحديث توفر المنتج:"
      );
      if (result.ok && await reloadRemoteState()) notify(product.active ? "تم إخفاء المنتج من السوق." : "المنتج متوفر الآن.");
    }
  }
  else if (action === "add-to-cart") {
    const product = productById(id);
    if (product?.active && storeById(product.storeId)?.active) {
      cart[id] = (cart[id] || 0) + 1;
      notify(`${product.name} أُضيف للسلة.`);
      render();
    }
  } else if (action === "cart-quantity") {
    cart[id] = (cart[id] || 0) + Number(button.dataset.delta);
    if (cart[id] <= 0) delete cart[id];
    render(); openCart();
  } else if (action === "new-shop") openShopForm();
  else if (action === "edit-shop") openShopForm(storeById(id));
  else if (action === "new-product") openProductForm();
  else if (action === "edit-product") openProductForm(productById(id));
  else if (action === "select-shop") { selectedStoreId = id; render(); }
  else if (action === "toggle-shop") {
    const store = storeById(id);
    if (store) {
      const result = await runRemote(
        supabaseClient.rpc("founder_set_store_active", { p_store_id: id, p_active: !store.active }),
        "تعذر تحديث حالة المحل:"
      );
      if (result.ok && await reloadRemoteState()) notify(store.active ? "تم إيقاف المحل." : "تم تفعيل المحل.");
    }
  } else if (action === "toggle-driver") {
    const driver = state.drivers.find(item => item.id === id);
    if (driver) {
      const result = await runRemote(
        supabaseClient.rpc("founder_set_driver_active", { p_driver_id: id, p_active: !driver.active }),
        "تعذر تحديث حالة السائق:"
      );
      if (result.ok && await reloadRemoteState()) notify(driver.active ? "تم إيقاف السائق." : "السائق متاح الآن.");
    }
  } else if (action === "delete-product") {
    const product = productById(id);
    if (product && confirm(`${translateText("حذف المنتج «")}${product.name}${translateText("»؟")}`)) {
      const result = await runRemote(
        supabaseClient.from("products").delete().eq("id", id).select("id").single(),
        "تعذر حذف المنتج:"
      );
      if (result.ok && await reloadRemoteState()) { delete cart[id]; render(); notify("تم حذف المنتج."); }
    }
  } else if (action === "order-status") await setOrderStatus(id, button.dataset.status);
  else if (action === "driver-accept") {
    const order = state.orders.find(item => item.id === id);
    if (order?.status === "assigned") {
      const result = await runRemote(
        supabaseClient.rpc(activeRole === "driver" ? "driver_record_order_event" : "founder_record_driver_event", { p_order_id: id, p_event: "accept", p_store_id: null, p_cash_collected: null }),
        "تعذر قبول التوصيلة:"
      );
      if (result.ok && await reloadRemoteState()) notify("تم قبول التوصيلة. استلم الطلب من كل محل بالترتيب.");
    }
  } else if (action === "driver-pickup") {
    const order = state.orders.find(item => item.id === id);
    if (order?.status === "accepted" && !order.pickedStoreIds?.includes(button.dataset.storeId)) {
      const result = await runRemote(
        supabaseClient.rpc(activeRole === "driver" ? "driver_record_order_event" : "founder_record_driver_event", { p_order_id: id, p_event: "pickup", p_store_id: button.dataset.storeId, p_cash_collected: null }),
        "تعذر تسجيل استلام الطلب:"
      );
      if (result.ok && await reloadRemoteState()) notify("تم تسجيل استلام الطلب من المحل.");
    }
  } else if (action === "driver-deliver") {
    const order = state.orders.find(item => item.id === id);
    const cashDue = order ? order.total : 0;
    if (order?.status === "picked" && confirm(`${translateText("تأكيد تسليم الطلب وقبض ")}${money(cashDue)}${translateText(" نقداً؟")}`)) {
      const result = await runRemote(
        supabaseClient.rpc(activeRole === "driver" ? "driver_record_order_event" : "founder_record_driver_event", { p_order_id: id, p_event: "deliver", p_store_id: null, p_cash_collected: cashDue }),
        "تعذر تسجيل التسليم والتحصيل:"
      );
      if (result.ok && await reloadRemoteState()) notify(`تم تسجيل قبض ${money(cashDue)}.`);
    }
  } else if (action === "unassign-driver") {
    const order = state.orders.find(item => item.id === id);
    if (order) {
      const result = await runRemote(
        supabaseClient.rpc("founder_record_driver_event", { p_order_id: id, p_event: "unassign", p_store_id: null, p_cash_collected: null }),
        "تعذر إلغاء إسناد السائق:"
      );
      if (result.ok && await reloadRemoteState()) notify("عاد الطلب لقائمة الإسناد.");
    }
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "product-search") {
    productSearch = event.target.value;
    document.querySelector("#product-grid").innerHTML = renderProductCards(filteredMarketProducts());
    translateDom(document.querySelector("#product-grid"));
  }
});
document.addEventListener("change", async event => {
  if (event.target.id === "nearby-consent-check") {
    nearbyConsent = event.target.checked;
    const button = document.querySelector("#nearby-search-button");
    if (button) button.disabled = !nearbyConsent;
    if (!nearbyConsent) {
      const mapState = mapInstances.get("nearby-map");
      if (mapState) {
        mapState.nearbyRequestId = (mapState.nearbyRequestId || 0) + 1;
        if (mapState.nearbyTimer) clearTimeout(mapState.nearbyTimer);
        mapState.nearbyAbort?.abort();
      }
      setNearbyMapStatus("تم إيقاف البحث ومشاركة المنطقة الظاهرة.");
    }
  } else if (event.target.id === "nearby-category") {
    nearbyCategory = event.target.value;
    const mapState = mapInstances.get("nearby-map");
    if (mapState && nearbyConsent) scheduleNearbySearch(mapState);
  } else if (event.target.id === "auth-language-select" || event.target.id === "language-select") {
    state.settings.language = event.target.value;
    saveState();
    if (currentProfile) render();
    else if (supabaseClient) renderAuthScreen();
    else renderSetupScreen();
  } else if (event.target.id === "market-store-filter") {
    selectedMarketStore = event.target.value;
    document.querySelector("#product-grid").innerHTML = renderProductCards(filteredMarketProducts());
    translateDom(document.querySelector("#product-grid"));
  } else if (event.target.id === "shop-select") {
    selectedStoreId = event.target.value; render();
  } else if (event.target.id === "seller-store-select") {
    selectedStoreId = event.target.value;
    render();
  } else if (event.target.matches('[data-action="toggle-product"]')) {
    const product = productById(event.target.dataset.id);
    if (product) {
      const result = await runRemote(
        supabaseClient.from("products").update({ active: event.target.checked }).eq("id", product.id).select("id").single(),
        "تعذر تحديث توفر المنتج:"
      );
      if (result.ok && await reloadRemoteState()) notify(event.target.checked ? "المنتج متوفر الآن." : "تم إخفاء المنتج من السوق.");
    }
  } else if (event.target.matches("[data-assign-order]")) {
    const order = state.orders.find(item => item.id === event.target.dataset.assignOrder);
    if (order && event.target.value) {
      const result = await runRemote(
        supabaseClient.rpc("founder_assign_order", { p_order_id: order.id, p_driver_id: event.target.value }),
        "تعذر إسناد الطلب للسائق:"
      );
      if (result.ok && await reloadRemoteState()) notify("تم إسناد الطلب للسائق.");
    }
  } else if (event.target.id === "product-image" && event.target.files[0]) {
    try {
      const preview = document.querySelector("#image-preview");
      preview.src = await compressImage(event.target.files[0]);
      preview.style.display = "block";
    } catch (error) { notify(error.message); event.target.value = ""; }
  }
});

async function uploadProductImage(oldProduct) {
  const preview = document.querySelector("#image-preview");
  if (!preview?.src.startsWith("data:image/")) return oldProduct?.image || "";
  const blob = await fetch(preview.src).then(response => response.blob());
  const path = `${selectedStoreId}/${makeId("image")}.jpg`;
  const upload = await runRemote(
    supabaseClient.storage.from("aura-products").upload(path, blob, { contentType: "image/jpeg", upsert: false }),
    "تعذر رفع صورة المنتج:"
  );
  if (!upload.ok) return null;
  return supabaseClient.storage.from("aura-products").getPublicUrl(path).data.publicUrl;
}

document.addEventListener("submit", async event => {
  const form = event.target;
  const data = new FormData(form);
  if (form.id === "mfa-form") {
    event.preventDefault();
    if (founderMfaBusy) return;
    const code = String(data.get("code") || "").trim();
    if (!/^\d{6}$/.test(code)) {
      renderMfaScreen("أدخل رمزاً مكوّناً من ستة أرقام.");
      return;
    }
    const factorId = founderMfaState?.factorId;
    if (!factorId) {
      renderAuthError(new Error("عامل التحقق بخطوتين غير متاح. سجّل الدخول مجدداً."));
      return;
    }

    founderMfaBusy = true;
    renderMfaScreen("جارٍ التحقق من الرمز...", "success");
    const challengeResult = await runRemote(
      supabaseClient.auth.mfa.challenge({ factorId }),
      "تعذر بدء التحقق بخطوتين:"
    );
    if (!challengeResult.ok) {
      founderMfaBusy = false;
      renderMfaScreen("يتعذر التحقق الآن. تحقق من الوقت واتصال الإنترنت وحاول مجدداً.");
      return;
    }
    const challengeId = challengeResult.data?.id;
    if (!challengeId) {
      founderMfaBusy = false;
      renderAuthError(new Error("تعذر إنشاء تحدي التحقق بخطوتين."));
      return;
    }
    const verifyResult = await runRemote(
      supabaseClient.auth.mfa.verify({
        factorId,
        challengeId,
        code
      }),
      "تعذر التحقق من الرمز:"
    );
    founderMfaBusy = false;
    if (!verifyResult.ok) {
      renderMfaScreen("رمز التحقق غير صحيح أو انتهت صلاحيته. تحقق من تطبيق Authenticator وحاول مجدداً.");
      return;
    }

    founderMfaState = { mode: "challenge", factorId };
    const sessionResult = await runRemote(supabaseClient.auth.getSession(), "تعذر استعادة جلسة الحساب:");
    if (!sessionResult.ok || !sessionResult.data.session) {
      renderMfaScreen("يتعذر التحقق الآن. تحقق من الوقت واتصال الإنترنت وحاول مجدداً.");
      return;
    }
    founderMfaState = null;
    await activateSession(sessionResult.data.session);
  } else if (form.id === "google-email-otp-form") {
    event.preventDefault();
    if (googleEmailOtpBusy) return;
    const code = String(data.get("code") || "").trim();
    if (!/^\d{6}$/.test(code)) {
      renderGoogleEmailOtpScreen("أدخل رمزاً مكوّناً من ستة أرقام.");
      return;
    }
    googleEmailOtpBusy = true;
    renderGoogleEmailOtpScreen("يتم التحقق...", "success");
    const result = await runRemote(
      supabaseClient.functions.invoke("google-email-otp", { body: { action: "verify", code } }),
      "تعذر تأكيد بريد Google:"
    );
    googleEmailOtpBusy = false;
    if (!result.ok) {
      renderGoogleEmailOtpScreen(googleEmailOtpErrorMessage(result.error, false));
      return;
    }
    if (result.data?.verified !== true) {
      renderGoogleEmailOtpScreen("الرمز غير صحيح أو انتهت صلاحيته. تحقق منه وحاول مجدداً.");
      return;
    }
    const sessionResult = await runRemote(supabaseClient.auth.getSession(), "تعذر استعادة جلسة الحساب:");
    if (!sessionResult.ok || !sessionResult.data.session) {
      renderGoogleEmailOtpScreen("تعذر التحقق الآن. حاول مجدداً بعد قليل.");
      return;
    }
    await activateSession(sessionResult.data.session);
  } else if (form.id === "birth-date-form") {
    event.preventDefault();
    const birthDate = String(data.get("birth_date") || "").trim();
    if (!isAtLeast15(birthDate)) {
      renderBirthDateScreen("يجب أن يكون عمرك 15 عاماً على الأقل لإكمال التسجيل.");
      return;
    }
    const result = await runRemote(
      supabaseClient.rpc("complete_profile_birth_date", { p_birth_date: birthDate }),
      "تعذر حفظ تاريخ الميلاد:"
    );
    if (!result.ok) {
      renderBirthDateScreen("تعذر حفظ تاريخ الميلاد. تحقق من إعداد قاعدة البيانات وحاول مجدداً.");
      return;
    }
    const sessionResult = await runRemote(supabaseClient.auth.getSession(), "تعذر استعادة جلسة الحساب:");
    if (sessionResult.ok && sessionResult.data.session) await activateSession(sessionResult.data.session);
  } else if (form.id === "auth-form") {
    event.preventDefault();
    const birthDate = authMode === "signup" ? String(data.get("birth_date") || "").trim() : "";
    if (authMode === "signup" && !isAtLeast15(birthDate)) {
      setAuthMessage("يجب أن يكون عمرك 15 عاماً على الأقل لإكمال التسجيل.", "error");
      return;
    }
    const email = String(data.get("email") || "").trim();
    const phone = normalizeTurkeyPhone(data.get("phone"));
    const password = String(data.get("password"));
    if (authMethod === "phone") {
      if (!phone) {
        setAuthMessage("أدخل رقم هاتف تركياً صحيحاً يبدأ بـ 05 أو +90.", "error");
        return;
      }
      if (!authOtpSent) {
        const displayName = String(data.get("name") || "").trim();
        if (authMode === "signup" && displayName.length < 2) {
          setAuthMessage("أدخل الاسم الكامل لإنشاء الحساب.", "error");
          return;
        }
        const options = {
          shouldCreateUser: authMode === "signup",
          ...(authMode === "signup" ? { data: { display_name: displayName, birth_date: birthDate } } : {})
        };
        const result = await runRemote(
          supabaseClient.auth.signInWithOtp({ phone, options }),
          "تعذر إرسال رمز التأكيد:",
          { notifyUser: false }
        );
        if (!result.ok) {
          setAuthMessage(authErrorMessage(result.error, "تعذر إرسال رمز التأكيد. تحقق من إعدادات SMS وحاول مجدداً."));
          return;
        }
        authPendingPhone = phone;
        authPendingBirthDate = birthDate;
        authPendingDisplayName = displayName;
        authOtpSent = true;
        setAuthMessage("أُرسل رمز مكوّن من ست أرقام إلى رقم هاتفك.", "success");
        renderAuthScreen();
        return;
      }
      const otp = String(data.get("otp") || "").trim();
      if (!/^\d{6}$/.test(otp)) {
        setAuthMessage("أدخل رمز التأكيد المكوّن من ست أرقام.", "error");
        return;
      }
      const result = await runRemote(
        supabaseClient.auth.verifyOtp({ phone: authPendingPhone, token: otp, type: "sms" }),
        "تعذر تأكيد رقم الهاتف:",
        { notifyUser: false }
      );
      if (!result.ok) {
        setAuthMessage(authErrorMessage(result.error, "تعذر تأكيد رقم الهاتف. تحقق من الرمز وحاول مجدداً."));
        return;
      }
      authOtpSent = false;
      authPendingPhone = "";
      authPendingBirthDate = "";
      authPendingDisplayName = "";
      if (result.data.session) await activateSession(result.data.session);
      else setAuthMessage("تم تأكيد الرقم، ثم سجّل الدخول مجدداً.", "success");
      return;
    }
    const result = authMode === "signup"
      ? await runRemote(supabaseClient.auth.signUp({
        ...(authMethod === "phone" ? { phone } : { email }),
        password,
        options: {
          data: {
            display_name: String(data.get("name")).trim(),
            birth_date: birthDate
          },
          emailRedirectTo: window.location.origin
        }
      }), "تعذر إنشاء الحساب:", { notifyUser: false })
      : await runRemote(supabaseClient.auth.signInWithPassword(
        authMethod === "phone" ? { phone, password } : { email, password }
      ), "تعذر تسجيل الدخول:", { notifyUser: false });
    if (!result.ok) {
      setAuthMessage(authErrorMessage(result.error, "تعذر إكمال العملية. تحقق من البيانات وحاول مجدداً."));
      return;
    }
    if (result.data.session) await activateSession(result.data.session);
    else setAuthMessage(authMethod === "phone"
      ? "أُنشئ الحساب. أكمل تأكيد رقم الهاتف وفق إعدادات مزود SMS، ثم سجّل الدخول."
      : "أُنشئ الحساب. افحص بريدك الإلكتروني لتأكيده قبل تسجيل الدخول.", "success");
  } else if (form.id === "seller-application-form") {
    event.preventDefault();
    const result = await runRemote(
      supabaseClient.from("seller_applications").insert({
        user_id: currentUser.id,
        store_name: String(data.get("storeName")).trim(),
        category: data.get("category"),
        neighborhood: String(data.get("neighborhood")).trim(),
        status: "pending"
      }).select("id,store_name,category,neighborhood,status,created_at").single(),
      "تعذر إرسال طلب البائع:"
    );
    if (result.ok) {
      sellerApplication = result.data;
      closeModal(); render(); notify("وصل طلبك للمؤسس للمراجعة.");
    }
  } else if (form.id === "driver-application-form") {
    event.preventDefault();
    const result = await runRemote(
      supabaseClient.from("driver_applications").insert({
        user_id: currentUser.id,
        full_name: String(data.get("name")).trim(),
        phone: String(data.get("phone")).trim(),
        vehicle: data.get("vehicle"),
        status: "pending"
      }),
      "تعذر إرسال طلب السائق:"
    );
    if (result.ok && await reloadRemoteState()) {
      closeModal();
      notify("تم إرسال طلب السائق للمراجعة.");
    }
  } else if (form.id === "checkout-form") {
    event.preventDefault();
    const deliveryLocation = readCoordinates(form.querySelector("#delivery-latitude"), form.querySelector("#delivery-longitude"));
    if (!deliveryLocation) {
      notify("حدد نقطة التسليم على الخريطة قبل تأكيد الطلب.");
      return;
    }
    if (!form.querySelector('[name="trackingConsent"]').checked) {
      notify("وافق على مشاركة موقع الطلب مع السائق المكلّف لإكمال التوصيل.");
      return;
    }
    const items = Object.entries(cart).filter(([, quantity]) => quantity > 0)
      .map(([productId, quantity]) => ({ product_id: productId, quantity }));
    if (!items.length) { notify("السلة ما فيها منتجات متاحة."); closeModal(); render(); return; }
    const result = await runRemote(
      supabaseClient.rpc("place_order", {
        p_items: items,
        p_customer_name: String(data.get("customer")).trim(),
        p_phone: String(data.get("phone")).trim(),
        p_address: String(data.get("address")).trim(),
        p_latitude: deliveryLocation[0],
        p_longitude: deliveryLocation[1]
      }),
      "تعذر تسجيل الطلب:"
    );
    if (result.ok) {
      cart = {};
      closeModal();
      activeView = "customer-orders";
      await reloadRemoteState();
      notify(`تم تسجيل الطلب ${result.data} · الدفع المتبقي نقداً عند الاستلام.`);
    }
  } else if (form.id === "shop-form") {
    event.preventDefault();
    const id = form.dataset.id;
    const shopData = {
      name: String(data.get("name")).trim(),
      category: data.get("category"),
      neighborhood: String(data.get("neighborhood")).trim(),
      emoji: String(data.get("emoji")).trim() || "🏪",
      latitude: optionalCoordinate(data.get("latitude")),
      longitude: optionalCoordinate(data.get("longitude"))
    };
    if ((shopData.latitude === null) !== (shopData.longitude === null)
      || (shopData.latitude !== null && !validCoordinates(shopData.latitude, shopData.longitude))) {
      notify("إحداثيات موقع المحل غير صالحة.");
      return;
    }
    const query = id
      ? supabaseClient.from("stores").update(shopData).eq("id", id).select("id").single()
      : supabaseClient.from("stores").insert({ ...shopData, active: true }).select("id").single();
    const result = await runRemote(query, "تعذر حفظ بيانات المحل:");
    if (result.ok) {
      if (!id && activeRole === "founder") selectedStoreId = result.data?.id || selectedStoreId;
      closeModal();
      if (await reloadRemoteState()) notify(id ? "تم تحديث بيانات المحل." : "تمت إضافة المحل.");
    }
  } else if (form.id === "product-form") {
    event.preventDefault();
    const id = form.dataset.id;
    const old = id ? productById(id) : null;
    const productData = {
      name: String(data.get("name")).trim(),
      category: data.get("category"),
      price: Number(data.get("price")),
      unit: String(data.get("unit")).trim(),
      emoji: String(data.get("emoji")).trim() || "🛍️"
    };
    if (!Number.isFinite(productData.price) || productData.price <= 0) { notify("أدخل سعراً صحيحاً أكبر من صفر."); return; }
    const image = await uploadProductImage(old);
    if (image === null) return;
    const remoteProduct = { ...productData, image_url: image };
    const query = old
      ? supabaseClient.from("products").update(remoteProduct).eq("id", id).select("id").single()
      : supabaseClient.from("products").insert({ ...remoteProduct, store_id: selectedStoreId, active: true });
    const result = await runRemote(query, "تعذر حفظ المنتج:");
    if (result.ok) {
      closeModal();
      if (await reloadRemoteState()) notify(old ? "تم تحديث المنتج." : "تمت إضافة المنتج للمحل.");
    }
  } else if (form.id === "settings-form") {
    event.preventDefault();
    const result = await runRemote(
      supabaseClient.rpc("founder_update_settings", {
        p_area: String(data.get("area")).trim(),
        p_delivery_fee: Number(data.get("deliveryFee")),
        p_extra_shop_fee: Number(data.get("extraShopFee"))
      }),
      "تعذر حفظ إعدادات التوصيل:"
    );
    if (result.ok && await reloadRemoteState()) notify("تم حفظ إعدادات التوصيل.");
  }
});

initializeAuthentication().catch(error => renderAuthError(error));
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  document.querySelectorAll('[data-action="install-app"]').forEach(button => button.remove());
  notify("تم تثبيت AURA على الجهاز.");
});
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch(error => console.error("تعذر تسجيل عامل الخدمة:", error));
}
