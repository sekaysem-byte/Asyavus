/* ASYAVUS demo başvurusu — varsayılan kapalı; hiçbir veri tarayıcıda kalıcı tutulmaz. */
(() => {
  "use strict";
  const A = window.ASYAVUS_AYAR || {}, cfg = A.demoBasvuru || {};
  const urunler = { mizaniq: "MizanIQ", feras: "FERAS", tasniq: "TasnIQ", konfexa: "KonfexA", mihenk: "Mihenk" };
  let endpoint;
  try { endpoint = new URL(cfg.uc); } catch { return; }
  if (cfg.acik !== true || A.taslak !== false || !A.unvan?.trim() || !cfg.metin?.trim() || !cfg.surum?.trim() || cfg.surum.length > 40 ||
      cfg.baskanOnaySurum !== cfg.surum || cfg.hukukOnaySurum !== cfg.surum || cfg.aliciDogrulandi !== true ||
      !Number.isInteger(cfg.saklamaGun) || cfg.saklamaGun < 1 || cfg.saklamaGun > 1095 || cfg.onaySaklamaGun !== cfg.saklamaGun ||
      !A.adres?.trim() || !cfg.hakBasvuru?.trim() || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(A.kvkkEposta || A.eposta || "") ||
      endpoint.protocol !== "https:" || endpoint.username || endpoint.password || endpoint.search || endpoint.hash) return;
  const section = document.querySelector("#demo");
  if (!section) return;
  const secili = location.pathname.split("/").pop().replace(/\.html$/, "");
  const privacy = document.querySelector('article[data-doc="gizlilik"]');
  // Metin ve form atomik: beklenen yasal bölümler yoksa form eklenmez.
  if (!privacy) return;
  const basliklar = Object.fromEntries([...privacy.querySelectorAll("h4")].map(h => [h.textContent.trim(), h]));
  const gerekli = ["Kişisel veri toplanmaz","Ürün demoları","Çerezler","Haklarınız","Değişiklik"];
  if (gerekli.some(k => !basliklar[k]?.nextElementSibling)) return;
  const sorumlu = "Veri sorumlusu: " + A.unvan + " — " + A.adres + ". İletişim: " + (A.kvkkEposta || A.eposta) + ".";
  const amac = "Ad, firma, iletişim kanalı, ürün ve isteğe bağlı randevu tercihi yalnız demo başvurusunu değerlendirmek ve görüşme için iletişim kurmak üzere işlenir.";
  const saklama = "Demo başvurusu kişisel bilgileri ilk kayıt tarihinden itibaren " + cfg.saklamaGun + " gün sonra silinir; müşteri ilişkisine dönüşen kayıtların işlenmesi ayrı aydınlatmaya tabidir.";
  const hak = "Hak başvurusu: " + cfg.hakBasvuru;
  const metin = [sorumlu, amac, saklama, hak, "Aydınlatma sürümü: " + cfg.surum, cfg.metin].join("\n\n");
  const privacyMeta = privacy.querySelector("p.meta");
  const tanitim = privacyMeta?.nextElementSibling;
  if (!tanitim || !section.querySelector("#h-demo") || !section.querySelector(".dm-l")) return;
  privacyMeta.textContent = "Başvuru aydınlatması sürümü " + cfg.surum;
  tanitim.textContent = "Bu site ASYAVUS ürünlerini tanıtır. " + sorumlu;
  basliklar["Kişisel veri toplanmaz"].textContent = "Canlı demo başvurusu ve kişisel veriler";
  basliklar["Kişisel veri toplanmaz"].nextElementSibling.textContent = amac + " " + saklama + " Sipariş ve ödeme formu bulunmaz.";
  const ayrinti = document.createElement("p"); ayrinti.className = "db-read"; ayrinti.textContent = metin;
  basliklar["Kişisel veri toplanmaz"].nextElementSibling.after(ayrinti);
  basliklar["Ürün demoları"].nextElementSibling.textContent = "Kısa örnek ürün demoları tarayıcınızda temsili verilerle çalışır; örneklerde girilen değerler gönderilmez. Kişiye özel demo başvurusu ayrı formdur.";
  basliklar["Haklarınız"].nextElementSibling.textContent = hak;
  basliklar["Çerezler"].nextElementSibling.textContent = "Kısa örnekler yerel çalışır. Canlı demo formu yalnız başvuru gönderildiğinde onaylı sunucuya bağlanır. Çerez tercihleri aşağıda açıklanır.";
  basliklar["Değişiklik"].nextElementSibling.textContent = "Başvuruya özel aydınlatma metni sürümü: " + cfg.surum + ".";
  const kunye = document.querySelector('article[data-doc="kunye"] p');
  if (kunye) kunye.textContent = sorumlu;
  const style = document.createElement("style");
  style.textContent = `
  .db-panel{margin-top:22px;max-width:100%;padding:20px;border:1px solid var(--line,#3e4354);border-radius:16px;background:var(--ink3,#111521)}
  .db-panel[hidden],.db-panel [hidden]{display:none!important}
  .db-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0}
  .db-panel label{display:flex;flex-direction:column;gap:6px;font-size:14px;color:inherit;min-width:0}
  .db-panel input:not([type=checkbox]),.db-panel select{width:100%;min-width:0;font:inherit;font-size:16px;color:#f3f4fa;background:#10131c;border:1px solid #676e80;padding:11px;border-radius:8px;box-sizing:border-box;color-scheme:dark}
  .db-panel input:focus,.db-panel select:focus,.db-panel button:focus-visible{outline:2px solid #a4b3ff;outline-offset:2px}
  .db-panel .db-wide{grid-column:1/-1}
  .db-panel .db-read{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;margin:10px 0;max-height:250px;overflow:auto}
  .db-panel .db-check{flex-direction:row;align-items:flex-start;margin:14px 0}
  .db-panel .db-check input{margin-top:4px}
  .db-status{margin:12px 0;min-height:1.5em;overflow-wrap:anywhere}
  .db-cta{margin-top:14px}
  @media(max-width:600px){.db-grid{grid-template-columns:minmax(0,1fr)}.db-panel{padding:15px}}
  `;
  document.head.append(style);
  const header = section.querySelector("#h-demo");
  header.textContent = "Canlı demo talep edin.";
  const intro = header.nextElementSibling;
  if (intro) intro.textContent = "İşletmenize uygun ürünü birlikte inceleyelim. Başvurunuzun ardından görüşme için size ulaşacağız; program hesabı otomatik açılmaz.";
  const panel = document.createElement("div");
  panel.className = "db-panel";
  panel.innerHTML = `<h3 id="db-heading">Demo başvurusu</h3><p>Adınız, firmanız ve en az bir iletişim kanalınız yeterli.</p>
    <form aria-labelledby="db-heading" autocomplete="off">
      <div class="db-grid">
        <label>Ad soyad<input name="ad" autocomplete="name" required minlength="2" maxlength="100"></label>
        <label>Firma adı<input name="firma" autocomplete="organization" required minlength="2" maxlength="200"></label>
        <label>E-posta<input name="eposta" autocomplete="email" type="email" maxlength="150"></label>
        <label>Telefon / WhatsApp<input name="telefon" autocomplete="tel" type="tel" maxlength="30"></label>
        <label class="db-wide">İlgilendiğiniz ürün<select name="urun" required><option value="">Ürün seçin</option></select></label>
        <label>Tercih edilen gün (isteğe bağlı)<input name="gun" type="date"></label>
        <label>Saat aralığı (isteğe bağlı)<select name="saat"><option value="">Fark etmez</option><option value="09-12">09.00–12.00</option><option value="12-15">12.00–15.00</option><option value="15-18">15.00–18.00</option></select></label>
      </div>
      <details><summary>KVKK aydınlatma metni</summary><div class="db-read"></div></details>
      <label class="db-check"><input name="bilgi" type="checkbox" required> Aydınlatma metnini okudum.</label>
      <button type="submit" class="btn btn-primary">Başvuruyu gönder</button>
      <p class="db-status" role="status" aria-live="polite"></p>
    </form>`;
  section.querySelector(".dm-l").append(panel);
  const f = panel.querySelector("form"), e = f.elements, durum = f.querySelector(".db-status"), b = f.querySelector("button");
  panel.querySelector(".db-read").textContent = metin;
  Object.entries(urunler).forEach(([k,v]) => e.urun.add(new Option(v,k)));
  if (Object.hasOwn(urunler,secili)) e.urun.value = secili;
  const ist = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const parca = t => ist.find(x => x.type === t).value;
  e.gun.min = parca("year")+"-"+parca("month")+"-"+parca("day");
  e.gun.max = new Date(Date.parse(e.gun.min)+60*864e5).toISOString().slice(0,10);
  // Başvuruya yönlendir, eski ürün örneği ve tam program engeli değişmez.
  const top = document.querySelector(".cta-row");
  if (top) {
    const link = document.createElement("a"); link.href = "#db-heading"; link.className = "btn btn-ghost db-cta"; link.textContent = "Canlı Demo Talep Et"; top.append(link);
  }
  let onceki = "", istek = null, gonderiliyor = false;
  const mesaj = { kapali:"Başvurular şu anda kapalı.", cok_fazla_istek:"Çok sayıda deneme yapıldı. Daha sonra tekrar deneyin.", metin_eski:"Aydınlatma metni güncellenmiş. Sayfayı yenileyip tekrar deneyin.", istek_cakismasi:"Başvuru doğrulanamadı. Bilgileri kontrol edip sayfayı yenileyin.", eksik_alan:"Bilgilerinizi, telefon ve tarih biçimini kontrol edin." };
  f.addEventListener("submit", async ev => {
    ev.preventDefault(); if (gonderiliyor) return;
    if (!f.reportValidity()) return;
    const payload = Object.fromEntries(["ad","firma","eposta","telefon","urun","gun","saat"].map(k => [k,e[k].value.trim()]));
    if (payload.ad.length < 2 || payload.firma.length < 2 || (!payload.eposta && !payload.telefon)) { durum.textContent = "Ad, firma ve en az bir iletişim kanalı yazın."; return; }
    const imza = JSON.stringify(payload);
    if (imza !== onceki || !istek) { istek = crypto.randomUUID(); onceki = imza; }
    gonderiliyor = true; b.disabled = true; durum.textContent = "Başvurunuz kaydediliyor…";
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(),15000);
    try {
      const res = await fetch(endpoint.href, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...payload,istek,metin:cfg.surum}), credentials:"omit", redirect:"error", cache:"no-store", signal:controller.signal});
      const j = await res.json().catch(() => null);
      if (!res.ok || j?.tamam !== true || !/^DT-\d{5,}$/.test(j.no ?? "") || typeof j.birlestirildi !== "boolean") { durum.textContent = mesaj[j?.hata] || "Başvuru kaydı doğrulanamadı. Bilgileriniz ekranda kaldı; tekrar deneyebilirsiniz."; return; }
      f.reset(); if (Object.hasOwn(urunler,secili)) e.urun.value = secili; onceki = ""; istek = null;
      durum.textContent = j.birlestirildi
        ? "Başvurunuz mevcut taleple birleştirildi. Başvuru numaranız: " + j.no + ". İlk başvurudaki iletişim ve randevu tercihleri değişmedi. Düzeltme için " + (A.kvkkEposta || A.eposta) + " adresinden başvuru numaranızla bize ulaşın."
        : "Başvurunuz alındı. Başvuru numaranız: " + j.no + ". Görüşme için sizinle iletişime geçeceğiz.";
    } catch { durum.textContent = "Başvuru kaydı doğrulanamadı. Bağlantınızı kontrol edip tekrar deneyin."; }
    finally { clearTimeout(timer); gonderiliyor = false; b.disabled = false; }
  });
})();
