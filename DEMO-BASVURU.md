# Canlı demo başvurusu — izole aday
Ana sayfa ve 5 ürün sayfası ortak demo-basvuru.js betiğiyle çalışır. Eski kısa örnek demolar ve kapalı tam program bağlantıları değiştirilmez. Form varsayılan kapalıdır. Kişisel veri adres çubuğuna veya yerel saklamaya yazılmaz; doğrulanmış sunucu yanıtı olmadan başarı gösterilmez.
 
## Test
- node --test demo-form.test.mjs (DOM taklidi, gerçek ağ yok)
- node demo-ui.test.mjs (Playwright kurulu ortamda; site ve API isteklerinin tamamı test betiğiyle taklit edilir; mobil ve masaüstü). E2E_BROWSER=webkit ile mobil WebKit koşusu. Bu ortamda tarayıcı ikilisi bulunamadı, gerçek ekran testi tamamlanmadı.
 
## Açma koşulları (bu PR yayın değildir)
Yönetim Merkezi adayının SQL/Edge/e-posta testlerini bitir. Başkan ve hukukçu veri sorumlusu ve başvuruya özgü metni, saklama süresini, alıcı ve gerçek API adresini onaylamadan yayına alma. ayar.js içinde taslak=false, gerçek unvan/adres, KVKK veya genel iletişim e-postası, hukukçu onaylı hak başvuru usulü (hakBasvuru) ve tam aydınlatma (metin) gerekir. demoBasvuru.baskanOnaySurum ve hukukOnaySurum değerlerinin ikisi de surum ile eşleşmeli; aliciDogrulandi=true ancak alıcı doğrulanınca yazılır; saklamaGun ile onaySaklamaGun aynı olmalı. Bu alanlar gerçek onay yerine geçmez; yönetim sunucusunun bağımsız kapısı da gerekir. Mevcut portföy modu diğer formları açmaz. Altı sayfanın CSP connect-src alanını yalnız onaylanan HTTPS uç kaynağıyla değiştir. Yönetim DB ayar metin sürümünü aynı yap, test bildirimini doğrula. Kapatmak için hem site anahtarını hem DB demo_acik ayarını kapat. Hiçbir API anahtarı veya bildirim alıcısı siteye yazılmaz. Açık durumdaki gizlilik metni ve form aynı aydınlatma sürümünü, veri sorumlusunu, başvuru kanalını ve saklama süresini gösterir. Kapalı durumda önceki örnek demo metni korunur. Aynı kişi/ürün yedi gün içinde tekrar başvurursa yeni fırsat açılmaz; doğrulanmamış kanaldan ilk tercihlerin değiştirilmemesi için birleştirme ve düzeltme kanalı açıkça gösterilir.

01.01 dar düzeltme: 8/8 DOM taklitli test geçti; gerçek Chromium ikilisi yok, WebKit ve gerçek tarayıcı kanıtı bekliyor.
