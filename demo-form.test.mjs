import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const script=readFileSync(new URL("demo-basvuru.js",import.meta.url),"utf8");
const sayfalar=["index","mizaniq","feras","tasniq","konfexa","mihenk"];
function fixture({acik=true,path="index",taslak=false}={}){
  const e=Object.fromEntries(["ad","firma","eposta","telefon","urun","gun","saat","bilgi"].map(k=>[k,{value:"",add(){}}]));
  const durum={textContent:""},button={disabled:false},read={},head={nextElementSibling:{}};
  let submit, inserted=0, requests=[], fail=true;
  const form={elements:e,querySelector:s=>s==="button"?button:durum,addEventListener:(n,v)=>submit=v,reportValidity:()=>true,reset:()=>Object.values(e).forEach(x=>x.value="")};
  const panel={querySelector:s=>s==="form"?form:read};
  const section={querySelector:s=>s==="#h-demo"?head:{append:()=>inserted++}};
  const document={querySelector:s=>s==="#demo"?section:null,querySelectorAll:()=>[],createElement:s=>s==="div"?panel:{},head:{append(){}}};
  const window={ASYAVUS_AYAR:{taslak,unvan:"Sentetik",demoBasvuru:{acik,uc:"https://demo.example.test/functions/v1/demo",surum:"test-1",metin:"Sentetik veri"}}};
  const ctx={document,window,location:{pathname:"/"+path+".html"},URL,Option:class{},crypto,Intl,Date,setTimeout,clearTimeout,AbortController,fetch:async(u,o)=>{requests.push(JSON.parse(o.body));return fail?Response.json({hata:"gecici_kesinti"},{status:503}):Response.json({tamam:true,no:"DT-00042"});}};
  vm.runInNewContext(script,ctx);
  return {e,durum,requests,button,get inserted(){return inserted;},go:()=>submit({preventDefault(){}}),success:()=>fail=false};
}
test("altı sayfa form betiğini içeriyor, varsayılan ayar ve CSP kapalı",()=>{for(const p of sayfalar){const s=readFileSync(new URL(p+".html",import.meta.url),"utf8");assert.ok(s.includes('src="demo-basvuru.js"'));assert.ok(s.includes("connect-src 'none'"));if(p!=="index")assert.ok(s.includes('id="canli"'));}assert.match(readFileSync(new URL("ayar.js",import.meta.url),"utf8"),/demoBasvuru: \{ acik: false/);});
test("kapalı veya taslakken form oluşturulmaz",()=>{assert.equal(fixture({acik:false}).inserted,0);assert.equal(fixture({taslak:true}).inserted,0);});
test("ürün sayfasında otomatik ürün",()=>{for(const p of sayfalar.slice(1)){const f=fixture({path:p});assert.equal(f.inserted,1);assert.equal(f.e.urun.value,p);}});
test("başarısız cevap başarı değildir; aynı başvuru kimliğiyle tekrar, sonra temizle",async()=>{const f=fixture({path:"feras"});f.e.ad.value="Sentetik Kişi";f.e.firma.value="Sentetik Firma";f.e.eposta.value="ornek@example.test";await f.go();assert.match(f.durum.textContent,/doğrulanamadı/);assert.equal(f.e.ad.value,"Sentetik Kişi");f.success();await f.go();assert.match(f.durum.textContent,/DT-00042/);assert.equal(f.requests[0].istek,f.requests[1].istek);assert.equal(f.e.ad.value,"");assert.equal(f.e.urun.value,"feras");});
test("iletişim yoksa istek yok",async()=>{const f=fixture();f.e.ad.value="Sentetik Kişi";f.e.firma.value="Sentetik Firma";await f.go();assert.equal(f.requests.length,0);});
