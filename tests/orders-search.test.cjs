const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../orders-search.js');
const S=global.JG3DOrderSearch,products=require('../orders-catalog.json').products,index=S.createIndex(products);
const gol='injepro-t3k-t4k-t5k-dashboard-instrument-panel-vw-gol-g2-parati-saveiro';
const e36='fueltech-wideband-nano-pro-nano-v2-mount-bmw-e36-clock-storage-compartment';
const gauge='gauge-air-vent-pod-52mm-audi-a3-s3-rs3-8v-2013-2020';
const ids=q=>S.search(index,q).map(p=>p.id);
test('matches words in any order across title, vehicle, category and verified translations',()=>{
  for(const query of ['painel gol g2 injepro','injepro g2 painel gol','tablero gol g2 injepro','dashboard injepro gol g2','t5k volkswagen g2'])assert.deepEqual(ids(query),[gol],query);
  for(const query of ['nano pro e36','E36 NÁNO-PRO','nanopro e36'])assert.deepEqual(ids(query),[e36],query);
  for(const query of ['difusor audi 52 mm','manómetro audi 52mm','audi gauge 52'])assert.deepEqual(ids(query),[gauge],query);
});
test('model spacing, punctuation and connective words do not depend on title formatting',()=>{
  assert.deepEqual(new Set(ids('ft 450 para gol g3')),new Set(ids('gol G3 FT450')));
  assert.deepEqual(ids('t 5 k gol g 2'),[gol]);
  assert.deepEqual(ids('adu 7'),ids('ADU7'));
  assert.deepEqual(ids('WB-02'),ids('WB O2'));
  assert.deepEqual(ids('difusor do audi para 52 mm'),[gauge]);
});
test('keeps car names and reference numbers distinct without invented fitment',()=>{
  const golfOnly=products.filter(p=>/\bgolf\b/i.test(p.name+' '+p.id)&&!/\bgol\b/i.test(p.name+' '+p.id));
  for(const p of golfOnly)assert.ok(!ids('gol').includes(p.id),p.id);
  assert.ok(!ids('gol g3 injepro').includes(gol));
  assert.deepEqual(ids('ft4500'),[]);
  assert.deepEqual(ids('nano pro g2 injepro'),[]);
  assert.deepEqual(ids('injepro gol g2 con wideband'),[]);
  assert.deepEqual(ids('injepro gol g2 sin wideband'),[gol]);
});
test('finds connector vocabulary, old Nano and visor terms only on matching products',()=>{
  assert.deepEqual(ids('conector 44 pines'),['fueltech-ft470-split-connector-backshell-amp-superseal-1-0-44-pin-1376886-1']);
  assert.deepEqual(ids('nano antiguo e36'),['fueltech-wideband-nano-wb-o2-mount-bmw-e36-clock-storage-compartment']);
  assert.deepEqual(ids('w4 visera'),['universal-adjustable-octtane-w4-wideband-mount-with-sun-visor']);
  assert.ok(ids('painéis').includes(gol));assert.ok(ids('conectores').length>0);
});
test('an exact slug or Cults URL resolves to one item without an external request',()=>{
  assert.deepEqual(ids(gol),[gol]);assert.deepEqual(ids(gol.toUpperCase()),[gol]);
  assert.deepEqual(ids('https://cults3d.com/en/3d-model/tool/'+gol+'?from=search#details'),[gol]);
  assert.deepEqual(ids('https://cults3d.com/pt/modelo-3d/ferramentas/'+gol+'/'),[gol]);
  assert.deepEqual(ids('https://example.com/'+gol),[]);
  assert.deepEqual(ids('https://cults3d.com/en/3d-model/tool/does-not-exist'),[]);
});
test('ranks literal matches ahead of alias-only matches and accepts word prefixes',()=>{
  const sample=[{id:'alias',name:'Generic Holder',category:'SOPORTES'},{id:'literal',name:'Mount for display',category:'SOPORTES'}];
  assert.equal(S.search(S.createIndex(sample),'mount')[0].id,'literal');
  assert.ok(ids('articul ft450').length>0);
});
test('all catalog entries remain reachable without a 12-item search limit or price mutations',()=>{
  const before=JSON.stringify(products);
  assert.deepEqual(S.search(index,''),products);assert.ok(S.search(index,'').length>=140);
  for(const product of products)assert.deepEqual(ids(product.id),[product.id]);
  assert.equal(S.search(index,'difusor audi 52mm')[0].price,6);
  assert.equal(S.search(index,'painel gol g2 injepro')[0].price,30);
  assert.deepEqual(ids('nada-xyz-987654'),[]);assert.deepEqual(ids('<script>alert(1)</script>'),[]);
  assert.equal(JSON.stringify(products),before);
});
