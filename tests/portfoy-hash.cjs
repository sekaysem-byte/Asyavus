'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const names=['index.html','mizaniq.html','feras.html','tasniq.html','konfexa.html','mihenk.html'];
let count=0;
function eq(a,b){assert.equal(a,b);count++}
function boot(code,store,taslak=true,hash='',blocked=false){
 const listeners={},clicks=[],chip={hidden:true,textContent:'',addEventListener(n,f){if(n==='click')clicks.push(f)}},dlg={hidden:true},miss={innerHTML:''};
 const loc={hash,pathname:'/product.html',search:'?x=1'},ctx={A:{taslak},LBL:{},$:(s)=>({'#draftChip':chip,'#missList':miss,'#draft':dlg})[s],location:loc,
 localStorage:{setItem(k,v){if(blocked)throw Error('blocked');store[k]=v},removeItem(k){if(blocked)throw Error('blocked');delete store[k]},getItem(k){if(blocked)throw Error('blocked');return store[k]??null}},
 history:{replaceState(n,t,url){eq(url,'/product.html?x=1');loc.hash=''}},addEventListener:(n,f)=>listeners[n]=f,openDlg:(id)=>{eq(id,'draft');dlg.hidden=false},closeDlg:d=>d.hidden=true};
 vm.runInNewContext(code,ctx);
 return {chip,dlg,loc,click:()=>clicks.forEach(f=>f()),nav:h=>{loc.hash=h;listeners.hashchange()},countClicks:()=>clicks.length}
}
for(const name of names){
 const html=fs.readFileSync(path.join(__dirname,'..',name),'utf8');
 const start=html.indexOf('/* Yerel taslak gösterim tercihi;'),end=html.indexOf('\n\n\n',start);
 assert(start>=0&&end>start,name);const code=html.slice(start,end),store={};
 let p=boot(code,store);eq(p.chip.hidden,true);eq(store.asyavus_yonetici,undefined);
 p.nav('#yonetici');eq(p.chip.hidden,false);eq(store.asyavus_yonetici,'1');eq(p.loc.hash,'');eq(p.countClicks(),1);p.click();eq(p.dlg.hidden,false);
 p.nav('#yonetici-cikis');eq(p.chip.hidden,true);eq(p.dlg.hidden,true);eq(store.asyavus_yonetici,undefined);
 p.nav('#yonetici');eq(p.chip.hidden,false);eq(p.countClicks(),1);
 p.nav('#kurulum');eq(p.chip.hidden,false);eq(p.loc.hash,'#kurulum');
 let q=boot(code,store);eq(q.chip.hidden,false);q.nav('#yonetici-cikis');eq(q.chip.hidden,true);eq(boot(code,store).chip.hidden,true);
 eq(boot(code,{},true,'#yonetici').chip.hidden,false);
 eq(boot(code,{},false,'#yonetici').chip.hidden,true);
 p=boot(code,{},true,'',true);p.nav('#yonetici');eq(p.chip.hidden,false);p.nav('#yonetici-cikis');eq(p.chip.hidden,true);
}
console.log(count+' kontroller PASS — altı sayfa: aynı belge giriş/çıkış, sekmeler arası tercih, açık panel kapanışı, taslak=false, depolama engeli, diğer hash ve tek dinleyici');
