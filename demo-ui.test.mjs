import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const engine = playwright[process.env.E2E_BROWSER || "chromium"];
// Yalnız yerel tarayıcı: her istek taklit edilir, gerçek internet bağlantısı yok.
const browser=await engine.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,...(process.env.E2E_BROWSER==="webkit"?{}:{args:["--no-sandbox"]})});
const names=["index","mizaniq","feras","tasniq","konfexa","mihenk"];
try {
for (const width of [390,1440]) {
  const page=await browser.newPage({viewport:{width,height:850}});
  let acik=false, hata=false, merged=false, requests=[], exceptions=[];
  page.on("pageerror", e=>exceptions.push(e.message));
  await page.route("**/*", async route=>{
    const u=new URL(route.request().url());
    if(u.origin==="https://demo.example.test"){
      if(route.request().method()==="OPTIONS")return route.fulfill({status:204,headers:{"access-control-allow-origin":"https://asyavus.com","access-control-allow-headers":"content-type","access-control-allow-methods":"POST, OPTIONS"}});
      requests.push(route.request().postDataJSON());
      return route.fulfill({status:hata?503:200,headers:{"access-control-allow-origin":"https://asyavus.com","content-type":"application/json"},body:JSON.stringify(hata?{hata:"gecici_kesinti"}:{tamam:true,no:"DT-00042",birlestirildi:merged})});
    }
    if(u.origin!=="https://asyavus.com")return route.abort();
    const path=u.pathname.slice(1)||"index.html";
    if(path==="ayar.js"){
      let s=await readFile(new URL(path,import.meta.url),"utf8");
      if(acik)s+='\nObject.assign(window.ASYAVUS_AYAR,{taslak:false,unvan:"SENTETİK TEST",adres:"Sentetik adres",kvkkEposta:"hak@example.test",demoBasvuru:{acik:true,saklamaGun:30,onaySaklamaGun:30,baskanOnaySurum:"TEST",hukukOnaySurum:"TEST",aliciDogrulandi:true,hakBasvuru:"hak@example.test",uc:"https://demo.example.test/functions/v1/demo",surum:"TEST",metin:"SENTETİK TEST METNİ — gerçek veri girmeyin."}});';
      return route.fulfill({contentType:"application/javascript",body:s});
    }
    if(path.endsWith(".html")){
      let s=await readFile(new URL(path,import.meta.url),"utf8");
      if(acik)s=s.replace("connect-src 'none'","connect-src https://demo.example.test");
      return route.fulfill({contentType:"text/html; charset=utf-8",body:s});
    }
    if(path==="demo-basvuru.js")return route.fulfill({contentType:"application/javascript",body:await readFile(new URL(path,import.meta.url),"utf8")});
    return route.fulfill({status:204,body:""});
  });
  for(const name of names){
    acik=false;merged=false;await page.goto("https://asyavus.com/"+name+".html");assert.equal(await page.locator(".db-panel").count(),0,name+" kapalı");assert.match(await page.locator('article[data-doc="gizlilik"]').textContent(),/Kişisel veri toplanmaz/);
    acik=true;await page.reload();
    const form=page.locator(".db-panel form");await form.waitFor({state:"attached"});
    assert.equal(await form.locator("[name=urun]").inputValue(),name==="index"?"":name);
    const gizlilik=await page.locator('article[data-doc="gizlilik"]').textContent();assert.ok(!gizlilik.includes("Kişisel veri toplanmaz"));assert.ok(!gizlilik.includes("kuruluşu tamamlandığında"));assert.match(gizlilik,/30 gün/);assert.match(gizlilik,/hak@example.test/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+" yatay taşma");
    assert.equal(await page.locator("[name=bilgi]").isChecked(),false);
    if(name==="index")await form.locator("[name=urun]").selectOption("feras");
    if(await page.locator("#ck").isVisible())await page.locator('#ck [data-ck="tamam"]').click().catch(()=>{});
    await form.locator("[name=ad]").fill("Sentetik Kişi");await form.locator("[name=firma]").fill("Sentetik Firma");
    await form.locator("[name=eposta]").fill("ornek@example.test");await form.locator("[name=bilgi]").check();
    hata=true;await form.locator("button").click();await page.waitForFunction(()=>document.querySelector(".db-status")?.textContent.includes("Başvuru kaydı doğrulanamadı."));
    const uuid=requests.at(-1).istek;assert.equal(await form.locator("[name=ad]").inputValue(),"Sentetik Kişi");
    hata=false;merged=true;await form.locator("button").click();await page.waitForFunction(()=>document.querySelector(".db-status")?.textContent.includes("DT-00042"));
    assert.match(await page.locator(".db-status").textContent(),/tercihleri değişmedi/);assert.equal(requests.at(-1).istek,uuid);assert.equal(await form.locator("[name=ad]").inputValue(),"");
    assert.ok(!page.url().includes("ornek")); console.log(width,name,"kapalı/aktif, kayıt reddi, yeniden deneme, başarı OK");
  }
  assert.deepEqual(exceptions,[]);await page.close();
}
} finally{await browser.close();}
