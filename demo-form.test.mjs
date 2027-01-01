import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const script=readFileSync(new URL("demo-basvuru.js",import.meta.url),"utf8");
const sayfalar=["index","mizaniq","feras","tasniq","konfexa","mihenk"];
function fixture({acik=true,path="index",taslak=false,ayar={},config={},noPrivacy=false}={}){
  const e=Object.fromEntries(["ad","firma","eposta","telefon","urun","gun","saat","bilgi"].map(k=>[k,{value:"",add(){}}]));
  const durum={textContent:""},button={disabled:false},read={},head={nextElementSibling:{}};
  let submit, inserted=0, requests=[], fail=true, merged=false;
  const form={elements:e,querySelector:s=>s==="button"?button:durum,addEventListener:(n,v)=>submit=v,reportValidity:()=>true,reset:()=>Object.values(e).forEach(x=>x.value="")};
  const panel={querySelector:s=>s==="form"?form:read};
  const section={querySelector:s=>s==="#h-demo"?head:{append:()=>inserted++}};
  const headings=["Kişisel veri toplanmaz","Ürün demoları","Çerezler","Haklarınız","Değişiklik"].map(textContent=>({textContent,nextElementSibling:{textContent:"kapalı",after(n){this.ayrinti=n;}}}));
  const tanitim={textContent:"kuruluş tamamlanınca"};
  const privacy={querySelectorAll:()=>headings,querySelector:()=>({nextElementSibling:tanitim})};
  const document={querySelector:s=>s==="#demo"?section:s==='article[data-doc="gizlilik"]'&&!noPrivacy?privacy:null,createElement:s=>s==="div"?panel:{},head:{append(){}}};
  const window={ASYAVUS_AYAR:{taslak,unvan:"Sentetik",adres:"Sentetik adres",kvkkEposta:"hak@example.test",...ayar,demoBasvuru:{acik,uc:"https://demo.example.test/functions/v1/demo",surum:"test-1",metin:"Sentetik veri",saklamaGun:30,baskanOnaySurum:"test-1",hukukOnaySurum:"test-1",onaySaklamaGun:30,aliciDogrulandi:true,hakBasvuru:"hak@example.test üzerinden sentetik başvuru",...config}}};
  const ctx={document,window,location:{pathname:"/"+path+".html"},URL,Option:class{},crypto,Intl,Date,setTimeout,clearTimeout,AbortController,fetch:async(u,o)=>{requests.push(JSON.parse(o.body));return fail?Response.json({hata:"gecici_kesinti"},{status:503}):Response.json({tamam:true,no:"DT-00042",birlestirildi:merged});}};
  vm.runInNewContext(script,ctx);
  return {e,durum,requests,button,headings,tanitim,read,get inserted(){return inserted;},go:()=>submit({preventDefault(){}}),success:(m=false)=>{fail=false;merged=m;}};
}
test("altı sayfa form betiğini içeriyor, varsayılan ayar ve CSP kapalı",()=>{for(const p of sayfalar){const s=readFileSync(new URL(p+".html",import.meta.url),"utf8");assert.ok(s.includes('src="demo-basvuru.js"'));assert.ok(s.includes("connect-src 'none'"));if(p!=="index")assert.ok(s.includes('id="canli"'));}assert.match(readFileSync(new URL("ayar.js",import.meta.url),"utf8"),/demoBasvuru: \{ acik: false/);});
test("kapalı veya taslakken form oluşturulmaz",()=>{assert.equal(fixture({acik:false}).inserted,0);assert.equal(fixture({taslak:true}).inserted,0);});
test("ürün sayfasında otomatik ürün",()=>{for(const p of sayfalar.slice(1)){const f=fixture({path:p});assert.equal(f.inserted,1);assert.equal(f.e.urun.value,p);}});
test("başarısız cevap başarı değildir; aynı başvuru kimliğiyle tekrar, sonra temizle",async()=>{const f=fixture({path:"feras"});f.e.ad.value="Sentetik Kişi";f.e.firma.value="Sentetik Firma";f.e.eposta.value="ornek@example.test";await f.go();assert.match(f.durum.textContent,/doğrulanamadı/);assert.equal(f.e.ad.value,"Sentetik Kişi");f.success();await f.go();assert.match(f.durum.textContent,/DT-00042/);assert.equal(f.requests[0].istek,f.requests[1].istek);assert.equal(f.e.ad.value,"");assert.equal(f.e.urun.value,"feras");});
test("iletişim yoksa istek yok",async()=>{const f=fixture();f.e.ad.value="Sentetik Kişi";f.e.firma.value="Sentetik Firma";await f.go();assert.equal(f.requests.length,0);});

test("onay, alıcı doğrulaması, gerçek iletişim, saklama veya yasal bölüm eksikse kapalı metin korunur",()=>{
  for(const options of [
    {config:{baskanOnaySurum:""}},{config:{hukukOnaySurum:"eski"}},{config:{aliciDogrulandi:false}},
    {config:{saklamaGun:31}},{config:{onaySaklamaGun:null}},{config:{hakBasvuru:""}},
    {ayar:{adres:""}},{ayar:{kvkkEposta:""}},{noPrivacy:true}
  ]) {const f=fixture(options);assert.equal(f.inserted,0);assert.equal(f.headings[0].textContent,"Kişisel veri toplanmaz");}
});
test("açık metin veri sorumlusu, hak kanalı, saklama ve örnek ayrımını içerir",()=>{
  for(const path of sayfalar){const f=fixture({path});assert.equal(f.inserted,1);assert.match(f.tanitim.textContent,/Sentetik adres/);assert.equal(f.headings[0].textContent,"Canlı demo başvurusu ve kişisel veriler");assert.match(f.headings[0].nextElementSibling.textContent,/30 gün/);assert.match(f.headings[1].nextElementSibling.textContent,/ayrı form/);assert.match(f.headings[3].nextElementSibling.textContent,/hak@example.test/);assert.match(f.read.textContent,/test-1/);}
});
test("birleştirilen başvuru ilk bilgilerin değişmediğini ve düzeltme kanalını gösterir",async()=>{
  const f=fixture({path:"feras"});f.e.ad.value="Sentetik Kişi";f.e.firma.value="Sentetik Firma";f.e.eposta.value="ornek@example.test";f.e.telefon.value="+905000000000";f.success(true);await f.go();
  assert.match(f.durum.textContent,/birleştirildi/);assert.match(f.durum.textContent,/tercihleri değişmedi/);assert.match(f.durum.textContent,/hak@example.test/);assert.match(f.durum.textContent,/DT-00042/);
});
