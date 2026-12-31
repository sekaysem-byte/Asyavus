# Canlı demo başvurusu — izole aday
Ana sayfa ve 5 ürün sayfası ortak demo-basvuru.js betiğiyle çalışır. Eski kısa örnek demolar ve kapalı tam program bağlantıları değiştirilmez. Form varsayılan kapalıdır. Kişisel veri adres çubuğuna veya yerel saklamaya yazılmaz; doğrulanmış sunucu yanıtı olmadan başarı gösterilmez.
 
## Test
- node --test demo-form.test.mjs (DOM taklidi, gerçek ağ yok)
- node demo-ui.test.mjs (Playwright kurulu ortamda; site ve API isteklerinin tamamı test betiğiyle taklit edilir; mobil ve masaüstü). E2E_BROWSER=webkit ile mobil WebKit koşusu. Bu ortamda tarayıcı ikilisi bulunamadı, gerçek ekran testi tamamlanmadı.
 
## Açma koşulları (bu PR yayın değildir)
Yönetim Merkezi adayının SQL/Edge/e-posta testlerini bitir. Başkan ve hukukçu veri sorumlusu ve başvuruya özgü metni, saklama süresini, alıcı ve gerçek API adresini onaylamadan yayına alma. ayar.js içinde demoBasvuru.acik, uc, surum, metin; taslak=false ve doğrulanmış unvan gerekir. Mevcut portföy modu diğer formları açmaz. Altı sayfanın CSP connect-src alanını yalnız onaylanan HTTPS uç kaynağıyla değiştir. Yönetim DB ayar metin sürümünü aynı yap, test bildirimini doğrula. Kapatmak için hem site anahtarını hem DB demo_acik ayarını kapat. Hiçbir API anahtarı siteye yazılmaz.
