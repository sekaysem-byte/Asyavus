/* =====================================================================
   ASYAVUS — SİTE AYARLARI
   Yayına almadan önce yalnızca bu bloğu doldurmanız yeterli.
   Boş bırakılan bilgiler yasal metinlerde sarı [eksik] etiketiyle görünür.
   Hepsi tamamlanınca  taslak: false  yapın; kontrol paneli kaybolur.
   ===================================================================== */
window.ASYAVUS_AYAR = {
  taslak: true,                 // yayında false yapın

  /* Şirket bilgileri (künye ve yasal metinler) */
  unvan: '',                    // örn. "Asyavus Yazılım Anonim Şirketi"
  mersis: '',
  sicilNo: '',
  vergiDairesi: '',
  vergiNo: '',
  adres: '',
  telefon: '',
  eposta: '',                   // genel iletişim
  kep: '',                      // kayıtlı elektronik posta adresi
  kvkkEposta: '',               // KVKK başvuruları (boşsa genel e-posta kullanılır)

  /* Kapalı aday. Yalnız Başkan / hukuk onayı ve doğrulanmış sunucu ucu ile açılır. */
  demoBasvuru: { acik: false, uc: '', surum: '', metin: '', saklamaGun: null,
    baskanOnaySurum: '', hukukOnaySurum: '', onaySaklamaGun: null, aliciDogrulandi: false,
    hakBasvuru: '' }, // hakBasvuru: hukukçu onaylı, işleyen başvuru kanalı ve usulü

  /* Demo talepleri nereye gitsin? (en az biri) */
  demoEposta: '',               // örn. demo@alanadiniz.com.tr
  demoWhatsapp: '',             // ülke koduyla, sadece rakam: 905xxxxxxxxx

  /* Barındırma (aydınlatma metninde yazar) */
  barindirmaFirma: '',          // örn. barındırma şirketinin adı
  barindirmaUlke: '',           // "Türkiye" ise yurt dışı aktarım cümlesi görünmez

  /* Hukuki tercihler — hukukçunuzla belirleyin */
  saklamaSuresi: '',            // örn. "1 yıl"
  yetkiliMahkeme: '',           // örn. "İstanbul (Çağlayan)"

  /* Çerezler: analitik/reklam aracı eklerseniz true yapın.
     İkisi de false iken site çerez kullanmaz ve sadece bilgilendirme notu çıkar.
     Biri true olunca kabul / ret / tercih bandı kendiliğinden açılır.
     Aracın kodunu <script type="text/plain" data-cerez="analitik"> içine koyun;
     yalnızca ziyaretçi onay verirse çalışır. */
  analitik: false, analitikAraci: '', analitikSure: '',
  pazarlama: false, pazarlamaAraci: '', pazarlamaSure: '',

  /* Metin sürümü: değiştirirseniz çerez bildirimi herkese yeniden gösterilir */
  metinSurumu: '1.0',
  metinTarihi: '06.12.2026'
};
