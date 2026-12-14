const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../receipts-core.js');require('../orders-core.js');
const O=global.JG3DOrderCore,C=global.JG3DReceiptCore;
const order=()=>({id:'example',number:'JG3D-A-TEST',createdAt:'2026-09-22T00:00:00Z',validUntil:'2026-09-29',client:{name:'Cliente',country:'BR'},language:'pt',license:'commercial',personalized:true,items:[{name:'Archivo A',unitUsd:20},{name:'Archivo B',unitUsd:15}],discountUsd:5,paymentMethod:'paypal',paypalPercent:6,paypalFixed:.3});
test('logo precedes discount, and PayPal covers the net target after cent rounding',()=>{
  assert.deepEqual(O.validate(order()),{subtotalUsd:35,logoUsd:7,discountUsd:5,netUsd:37,grossUsd:39.69,feeUsd:2.68});
  const a=O.calculate(order());assert.ok(C.round(a.grossUsd-a.feeUsd)>=37);
});
test('rounding never underfunds the desired net across small and large orders',()=>{
  for(const price of [.01,.1,1,8,13,15,20,33.33,99.99,777.77])for(const rate of [0,3.49,6,10]){
    const o={...order(),items:[{name:'Archivo',unitUsd:price}],discountUsd:0,paypalPercent:rate};const a=O.calculate(o);
    assert.ok(C.round(a.grossUsd-a.feeUsd)>=a.netUsd,JSON.stringify({price,rate,a}));
  }
});
test('non-personalized transfer charges only files minus fixed discount',()=>{
  const a=O.calculate({...order(),personalized:false,paymentMethod:'other'});assert.equal(a.grossUsd,30);assert.equal(a.logoUsd,0);assert.equal(a.feeUsd,0);
});
test('rejects invalid amounts, empty orders and discounts consuming the total',()=>{
  for(const change of [{items:[]},{discountUsd:42},{discountUsd:43},{paypalPercent:100},{items:[{name:'A',unitUsd:NaN}]},{items:[{name:'A',unitUsd:-1}]},{items:[{name:'',unitUsd:1}]},{items:[{name:'A',unitUsd:1.005}]}])assert.throws(()=>O.validate({...order(),...change}));
});
test('documents and messages show customer breakdown and license in all three languages',()=>{
  for(const language of ['es','en','pt']){const o={...order(),language};const html=O.documentHTML(o,()=>''),text=O.message(o);for(const label of ['logo','packageDiscount','commercial']){assert.ok(html.includes(O.labels[language][label]));assert.ok(text.includes(O.labels[language][label]));}assert.ok(html.includes('39,69')||html.includes('39.69'));}
});
test('103 USD order shows 9.65 customer savings and 93.35 payable while keeping the 88 net private',()=>{
  for(const language of ['es','en','pt']){
    const o={...order(),language,personalized:false,items:[{name:'Archivo A',unitUsd:80},{name:'Archivo B',unitUsd:23}],discountUsd:15,paypalPercent:5.4};
    const original=structuredClone(o),a=O.calculate(o),customer=O.customerAmounts(o),m=n=>C.currency(n,'USD',language);
    assert.equal(a.netUsd,88);assert.equal(a.grossUsd,93.35);assert.equal(a.discountUsd,15);
    assert.deepEqual(customer,{discountUsd:9.65,paymentAdjustmentUsd:0,totalUsd:93.35});
    const html=O.documentHTML(o,()=>''),text=O.message(o);
    for(const output of [html,text]){
      for(const amount of [80,23,103,9.65,93.35])assert.ok(output.includes(m(amount)));
      for(const amount of [88,15])assert.ok(!output.includes(m(amount)));
      assert.ok(output.includes(O.labels[language].finalTotal));
      assert.ok(!output.includes(O.labels[language].adjusted));
    }
    assert.equal((html.match(/class="doc-total"/g)||[]).length,1);
    const receipt={number:'R-TEST',status:'paid',paid_date:'2026-12-14',payment_method:'paypal',paid_amount:93.35,currency:'USD'};
    const paidHTML=O.documentHTML(o,()=>'',o.items,1,1,receipt);
    assert.ok(paidHTML.includes(m(9.65)));assert.ok(!paidHTML.includes(m(88)));assert.ok(!paidHTML.includes(m(15)));
    assert.deepEqual(o,original);
  }
});
test('no or small internal discount shows a payment adjustment instead of fictitious customer savings',()=>{
  for(const discountUsd of [0,1,5]){
    const o={...order(),personalized:false,items:[{name:'Archivo',unitUsd:103}],discountUsd,paypalPercent:5.4};
    const a=O.calculate(o),customer=O.customerAmounts(o);
    assert.equal(customer.discountUsd,0);assert.equal(customer.paymentAdjustmentUsd,C.round(a.grossUsd-103));
    for(const output of [O.documentHTML(o,()=>''),O.message(o)]){
      assert.ok(output.includes(O.labels.pt.paymentAdjustment));assert.ok(!output.includes(O.labels.pt.packageDiscount));
    }
  }
});
test('customer breakdown balances to the cent for PayPal, transfer, logo and zero discounts',()=>{
  for(const paymentMethod of ['paypal','other'])for(const personalized of [false,true])for(const discountUsd of [0,.01,5,15])for(const paypalPercent of [0,5.4,6]){
    const o={...order(),paymentMethod,personalized,discountUsd,paypalPercent};
    const a=O.calculate(o),customer=O.customerAmounts(o);
    assert.equal(C.round(a.subtotalUsd+a.logoUsd-customer.discountUsd+customer.paymentAdjustmentUsd),a.grossUsd);
    assert.ok(!customer.discountUsd||!customer.paymentAdjustmentUsd);
    if(paymentMethod==='other'){assert.equal(customer.discountUsd,discountUsd);assert.equal(customer.paymentAdjustmentUsd,0);}
  }
  const o={...order(),paymentMethod:'other',discountUsd:0};
  for(const output of [O.documentHTML(o,()=>''),O.message(o)]){
    assert.ok(!output.includes(O.labels.pt.packageDiscount));assert.ok(!output.includes(O.labels.pt.paymentAdjustment));assert.ok(!output.includes(O.labels.pt.finalTotal));
  }
});
test('escapes names and notes instead of executing embedded HTML',()=>{
  const o=order();o.client.name='<img src=x onerror=alert(1)>';o.items[0].name='<script>alert(1)</script>';o.notes='<iframe src=x>';
  const html=O.documentHTML(o,()=> '');assert.ok(!html.includes('<script>'));assert.ok(!html.includes('<iframe'));assert.ok(html.includes('&lt;script&gt;'));
});
test('payment receipt validates full gross, rejects partial payment, and balance excludes voids',()=>{
  const o=order(),a=O.calculate(o),r={client:o.client,paid_date:'2026-09-22',language:'pt',currency:'USD',payment_method:'paypal',items:[{name:o.number,quantity:1,unitUsd:a.grossUsd}],exchange_rate:1,paid_amount:a.grossUsd,fee_amount:a.feeUsd,gross_usd:a.grossUsd,status:'paid'};
  C.validate(r);assert.throws(()=>C.validate({...r,paid_amount:20}));assert.equal(C.summarize([r,{...r,status:'void'}]).count,1);assert.equal(C.summarize([r]).net,37.01);
});
test('local equivalent follows country, includes PayPal gross and preserves the saved rate',async()=>{
  for(const [country,currency,rate] of [['BR','BRL',5],['AR','ARS',1000]]){
    const o=order();o.client.country=country;
    await O.ensureLocalReference(o,async code=>{assert.equal(code,currency);return {currency,rate};});
    assert.deepEqual(O.localReference(o),{currency,amount:C.round(39.69*rate)});
    await O.ensureLocalReference(o,async()=>{throw Error('Must preserve saved reference');});
    for(const language of ['es','en','pt']){
      o.language=language;const formatted=C.currency(C.round(39.69*rate),currency,language);
      assert.ok(O.documentHTML(o,()=> '').includes(formatted));assert.ok(O.message(o).includes(formatted));
    }
    o.items[0].unitUsd=25;
    assert.equal(O.localReference(o).amount,C.round(O.calculate(o).grossUsd*rate));
  }
});
test('old orders fetch a reference and a country change never relabels an old conversion',async()=>{
  const o=order();assert.equal(O.localReference(o),null);
  await O.ensureLocalReference(o,async()=>({currency:'BRL',rate:5}));
  o.client.country='AR';assert.equal(O.localReference(o),null);
  await O.ensureLocalReference(o,async()=>({currency:'ARS',rate:1000}));
  assert.equal(O.localReference(o).currency,'ARS');
  for(const country of ['US','OTHER']){
    o.client.country=country;await O.ensureLocalReference(o,async()=>{throw Error('USD needs no conversion');});
    assert.equal(O.localReference(o),null);assert.equal(o.localReference,undefined);
  }
});
test('unavailable or invalid rates never produce a local amount; receipts retain actual payment currency',async()=>{
  for(const ref of [{currency:'ARS',rate:1000},{currency:'BRL',rate:0},{currency:'BRL',rate:NaN}]){
    const o=order();await assert.rejects(O.ensureLocalReference(o,async()=>ref));assert.equal(O.localReference(o),null);
  }
  const o=order();await assert.rejects(O.ensureLocalReference(o,async()=>{throw Error('Offline');}));
  assert.ok(!O.documentHTML(o,()=> '').includes('Equivalente aproximado'));
  await O.ensureLocalReference(o,async()=>({currency:'BRL',rate:5}));
  const receipt={number:'R-TEST',status:'paid',paid_date:'2026-09-22',payment_method:'paypal',paid_amount:39.69,currency:'USD'};
  assert.ok(!O.documentHTML(o,()=> '',o.items,1,1,receipt).includes('Equivalente aproximado'));
});

