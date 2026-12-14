/* Integration checks against a mocked Supabase transport. Never contacts production. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const screenshotPath=name=>require('node:path').join(require('node:os').tmpdir(),name);
const catalog=JSON.parse(readFileSync(require('node:path').join(__dirname,'../orders-catalog.json'),'utf8'));
let catalogOffline=false;
const mock=`window.supabase={createClient(){
  const owner='00000000-0000-4000-8000-000000000001';
  const seed={workspaces:[{user_id:owner,clients:[],quotes:[],settings:{modelRate:10,renderRate:5,personalization:5,paymentThreshold:50,paypalPercent:6,paypalFixed:.3,validDays:7,nextNumber:1,rates:{USD:1,BRL:5.4,ARS:1300}}}],receipts:[],cults_sales:[],cults_sync_state:[]};
  window.testDB=JSON.parse(sessionStorage.getItem('testDB')||'null')||seed;
  const persist=()=>sessionStorage.setItem('testDB',JSON.stringify(window.testDB));window.persistTestDB=persist;
  function from(table){let mode='select',payload,filters=[],single=false,offset=0,end=100000;
    const chain={select(){return chain},eq(k,v){filters.push([k,v]);return chain},order(){return chain},range(a,b){offset=a;end=b;return chain},limit(n){end=n-1;return chain},maybeSingle(){single=true;return chain},single(){single=true;return chain},insert(x){mode='insert';payload=x;return chain},upsert(x){mode='upsert';payload=x;return chain},update(x){mode='update';payload=x;return chain},then(resolve,reject){return Promise.resolve().then(()=>{
      const rows=window.testDB[table];let data=rows.filter(r=>filters.every(([k,v])=>r[k]===v));
      if(mode==='upsert'){window.testDB[table]=[structuredClone(payload)];data=[payload];persist();}
      if(mode==='insert'){
        if(rows.some(r=>r.id===payload.id))return {data:null,error:{code:'23505',message:'Duplicate'}};
        const r={...structuredClone(payload),user_id:owner,number:'JG3D-R-TEST-'+(rows.length+1),status:'paid',gross_usd:payload.items.reduce((s,i)=>s+i.quantity*i.unitUsd,0),issued_at:new Date().toISOString()};rows.push(r);data=[r];persist();
        if(window.loseNextReceipt){window.loseNextReceipt=false;return {data:null,error:{message:'Connection lost after commit'}};}
      }
      if(mode==='update'){data.forEach(r=>Object.assign(r,payload));persist();}
      data=data.slice(offset,end+1);return {data:single?data[0]||null:structuredClone(data),error:null};
    }).then(resolve,reject)}};return chain;
  }
  return {from,auth:{getSession:async()=>({data:{session:{user:{id:owner,email:'test@example.com'}}},error:null}),signOut:async()=>({})},functions:{invoke:async()=>({data:{active:0},error:null})}};}};`;
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});const page=await browser.newPage({viewport:{width:1440,height:1100}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept('Prueba de anulación'));
  page.setDefaultTimeout(10000);
  await page.route('**/*',async route=>{
    const url=route.request().url();if(url.startsWith('http://127.0.0.1:8765/'))return route.continue();
    if(url.includes('supabase-js'))return route.fulfill({contentType:'application/javascript',body:mock});
    if(url.endsWith('/catalog/data.js'))return catalogOffline?route.fulfill({status:503,body:'Unavailable'}):route.fulfill({contentType:'text/javascript',body:'const CATALOG = '+JSON.stringify(catalog.products.map(p=>({s:p.id,n:p.name,p:p.price,u:p.url,b:p.brand,v:p.vehicle,t:p.category})))+';'});
    if(url.includes('dolarapi'))return route.fulfill({json:{casa:'blue',venta:1300,fechaActualizacion:new Date().toISOString()}});
    if(url.includes('open.er-api'))return route.fulfill({json:{result:'success',base_code:'USD',rates:{USD:1.1,BRL:5.4},time_last_update_unix:Math.floor(Date.now()/1000)}});
    return route.fulfill({status:200,body:''});
  });
  await page.goto('http://127.0.0.1:8765/');
  try{await page.locator('#appShell').waitFor({state:'visible'});}catch(error){console.error('Test app failed to start:',await page.locator('#authMessage').textContent(),errors);await browser.close();throw error;}
  await page.locator('[data-view="orders"]').click();
  await page.locator('#orderNew').click();await page.locator('#oName').fill('Cliente de prueba');await page.locator('#oEmail').fill('cliente@example.com');
  const gol='injepro-t3k-t4k-t5k-dashboard-instrument-panel-vw-gol-g2-parati-saveiro';
  await page.locator('#oSearch').fill('g2 painel injepro');
  await page.locator('[data-o-product="'+gol+'"]').waitFor();assert.equal(await page.locator('[data-o-product]').count(),1);
  await page.locator('[data-o-product="'+gol+'"]').click();assert.equal(await page.locator('[data-o-price]').inputValue(),'30');
  assert.equal(await page.locator('[data-o-product="'+gol+'"]').isDisabled(),true);
  await page.locator('#oSearch').press('Enter');assert.equal(await page.locator('#previewModal.open').count(),0);assert.equal(await page.evaluate(()=>window.testDB.workspaces[0].quotes.length),0);
  await page.locator('[data-o-remove]').click();assert.equal(await page.locator('[data-o-product="'+gol+'"]').isEnabled(),true);
  for(const query of ['e36 nano pro','ft 450 gol g3','difusor audi 52 mm','conector 44 pines']){await page.locator('#oSearch').fill(query);assert.ok(await page.locator('[data-o-product]').count()>0,query);}
  await page.locator('#oSearch').fill('https://cults3d.com/en/3d-model/tool/'+gol);assert.equal(await page.locator('[data-o-product]').count(),1);
  await page.locator('#oSearchClear').click();assert.equal(await page.locator('[data-o-product]').count(),12);
  await page.locator('#oSearchMore').click();assert.equal(await page.locator('[data-o-product]').count(),24);assert.match(await page.locator('#oSearchCount').textContent(),/24 de 140/);
  await page.locator('[data-o-search="nano pro e36"]').click();assert.equal(await page.locator('[data-o-product]').count(),1);
  await page.locator('#oSearch').fill('no-existe-zz987654');assert.equal(await page.locator('[data-o-product]').count(),0);assert.match(await page.locator('#oSearchCount').textContent(),/Sin coincidencias/);assert.equal(await page.locator('#oManual').isVisible(),true);
  catalogOffline=true;await page.locator('#oReloadCatalog').click();await page.locator('#oCatalogStatus').filter({hasText:'Copia del catálogo del 2026-12-14'}).waitFor();
  await page.locator('#oSearch').fill('tablero injepro gol g2');assert.equal(await page.locator('[data-o-product]').count(),1);assert.equal(await page.locator('[data-o-product="'+gol+'"]').count(),1);
  catalogOffline=false;await page.locator('#oReloadCatalog').click();await page.locator('#oCatalogStatus').filter({hasText:'catálogo actualizado'}).waitFor();
  await page.locator('#oSearch').fill('Chevette');await page.locator('[data-o-product]').first().click();await page.locator('[data-o-price]').fill('20');
  await page.locator('#oManual').click();await page.locator('[data-o-name]').last().fill('Producto manual <sin HTML>');await page.locator('[data-o-price]').last().fill('15');
  await page.locator('#oPersonalized').selectOption('1');await page.locator('#oDiscount').fill('5');await page.locator('#oLicense').selectOption('commercial');
  assert.match(await page.locator('#oTotals').textContent(),/39,69/);
  assert.match(await page.locator('.order-client-summary').textContent(),/2,31/);
  await page.screenshot({path:screenshotPath('orders-desktop.png'),fullPage:true});
  await page.locator('#oSave').click();await page.locator('#previewModal.open').waitFor();
  assert.equal(await page.evaluate(()=>window.testDB.receipts.length),0);assert.equal(await page.evaluate(()=>window.testDB.workspaces[0].quotes.filter(q=>q.kind==='file_order').length),1);
  assert.match(await page.locator('#quoteDocument').textContent(),/Personalização da marca/);
  assert.match(await page.locator('#quoteDocument').textContent(),/Desconto especial do pacote/);
  assert.match(await page.locator('#quoteDocument').textContent(),/2,31/);
  assert.doesNotMatch(await page.locator('#quoteDocument').textContent(),/Subtotal com ajustes|USD 37,00|USD 5,00/);
  await page.keyboard.press('Escape');await page.reload();await page.locator('#appShell').waitFor({state:'visible'});await page.locator('[data-view="orders"]').click();
  await page.locator('[data-o-pay]').click();await page.locator('#orderPayment').waitFor({state:'visible'});await page.locator('#opClose').click();assert.equal(await page.evaluate(()=>window.testDB.receipts.length),0);
  await page.locator('[data-o-pay]').click();await page.locator('#opPaid').fill('20');await page.locator('#opConfirmed').check();await page.locator('#opSave').click();await page.locator('#opError').filter({hasText:'No se confirmó'}).waitFor();assert.equal(await page.evaluate(()=>window.testDB.receipts.length),0);
  await page.locator('#opPaid').fill('39.69');await page.locator('#opConfirmed').check();await page.evaluate(()=>window.loseNextReceipt=true);await page.locator('#opSave').click();await page.locator('#previewModal.open').waitFor();assert.equal(await page.evaluate(()=>window.testDB.receipts.length),1);
  assert.match(await page.locator('#quoteDocument').textContent(),/Produto|Producto manual/);
  await page.keyboard.press('Escape');assert.equal(await page.locator('[data-o-pay]').count(),0);await page.locator('[data-o-deliver]').click();await page.locator('#oRows').filter({hasText:'Entregado'}).waitFor();assert.equal(await page.evaluate(()=>window.testDB.receipts.length),1);
  await page.locator('[data-view="dashboard"]').click();assert.match(await page.locator('#incomeMetrics').textContent(),/37,01/);
  await page.locator('[data-view="orders"]').click();await page.locator('[data-o-pdf]').click();await page.locator('#previewModal.open').waitFor();
  const print=await page.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));return {pages:document.querySelectorAll('.receipt-print-page').length,heights:[...document.querySelectorAll('.receipt-print-page article')].map(a=>a.offsetHeight)};});assert.ok(print.pages>=1);assert.ok(print.heights.every(h=>h<1030));
  await page.screenshot({path:screenshotPath('orders-document.png'),fullPage:true});await page.keyboard.press('Escape');
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:screenshotPath('orders-mobile.png'),fullPage:true});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.setViewportSize({width:1440,height:1100});
  await page.evaluate(()=>{window.testDB.workspaces[0].settings.paypalPercent=5.4;window.persistTestDB();});
  await page.reload();await page.locator('#appShell').waitFor({state:'visible'});await page.locator('[data-view="orders"]').click();
  await page.locator('#orderNew').click();await page.locator('#oName').fill('Ejemplo paquete 103 USD');
  for(const [name,price] of [['Archivo A','80'],['Archivo B','23']]){await page.locator('#oManual').click();await page.locator('[data-o-name]').last().fill(name);await page.locator('[data-o-price]').last().fill(price);}
  await page.locator('#oDiscount').fill('15');await page.locator('#oLicense').selectOption('commercial');
  assert.match(await page.locator('#oTotals').textContent(),/Neto deseado: USD 88,00/);
  assert.match(await page.locator('.order-client-summary').textContent(),/9,65[\s\S]*93,35/);
  await page.locator('#oSave').click();await page.locator('#previewModal.open').waitFor();
  const example=await page.locator('#quoteDocument').textContent();
  assert.match(example,/Subtotal dos arquivos[\s\S]*103,00[\s\S]*Desconto especial do pacote[\s\S]*9,65/);
  assert.match(example,/Total final via PayPal · taxas incluídas[\s\S]*93,35/);assert.doesNotMatch(example,/Subtotal com ajustes|USD 88,00|USD 15,00/);
  assert.match(example,/Equivalente aproximado: BRL 504,09/);
  await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.locator('#copyWhatsapp').click();
  const message=await page.evaluate(()=>navigator.clipboard.readText());assert.match(message,/9,65[\s\S]*93,35/);assert.doesNotMatch(message,/USD 88,00|USD 15,00/);
  const examplePrint=await page.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));return {pages:document.querySelectorAll('.receipt-print-page').length,text:document.querySelector('#quotePrintSheet').textContent};});
  assert.equal(examplePrint.pages,1);assert.match(examplePrint.text,/9,65[\s\S]*93,35/);assert.doesNotMatch(examplePrint.text,/USD 88,00|USD 15,00/);
  await page.screenshot({path:screenshotPath('orders-customer-example.png'),fullPage:true});
  assert.deepEqual(errors,[]);console.log('PASS: multilingual keyword search, models, exact Cults URL, show more, clear, selection/remove, Enter and offline fallback; catalog + manual item; persistence; review/cancel/partial block; lost-response retry; paid and delivered once; balance; print; mobile; 103 USD customer PDF + copied WhatsApp + FX.');
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});


