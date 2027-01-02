// node test/spesa.js : controlla la lista della spesa contenuta in index.html. Dati inventati.
const fs=require('fs'),path=require('path'),assert=require('assert');
const h=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),a=h.indexOf('/*SPESA'),b=h.indexOf('/*FINE*/');
const nf=(x,d=1)=>Number(x).toLocaleString('it-IT',{maximumFractionDigits:d});
const{listaSpesa,quanto}=new Function('nf',h.slice(a,b)+';return{listaSpesa,quanto}')(nf);
const sp={reparti:['Frutta','Banco'],max:{X:1},fissi:[['Sale',0,'','Dispensa']],gruppi:[
  {id:'g1',n:'Uno',tot:7,vari:3,v:[{id:'a',n:'A',c:'X',i:[['Mela',100,'g','Frutta']]},{id:'b',n:'B',c:'Y',i:[['Mela',150,'g','Frutta'],['Uova',2,'','Banco']]},{id:'c',n:'C',c:'Y'},{id:'d',n:'D',c:'Z'},{id:'e',n:'E',c:'W',nuovo:1}]},
  {id:'g2',n:'Due',tot:2,v:[{id:'f',n:'F',c:'X'},{id:'g',n:'G',c:'Y'}]}]};
const ok=(n,f)=>{f();console.log('ok ',n)};
ok('lista: somma e ordina per reparto',()=>{const L=listaSpesa(sp,{a:1,b:2});assert.deepEqual(L.map(g=>g.r),['Frutta','Banco','Dispensa']);assert.equal(L[0].v[0].q,400);assert.equal(L[1].v[0].q,4)});
ok('lista: porzioni; i fissi sono senza quantità',()=>{const L=listaSpesa({...sp,fissi:[['Olio',10,'g','Dispensa']]},{b:1},1.5);assert.deepEqual(L.flatMap(g=>g.v).map(x=>x.q),[225,3,0])});
ok('lista vuota senza piatti',()=>assert.deepEqual(listaSpesa(sp,{}),[]));
ok('quantità',()=>assert.deepEqual([[5,'g'],[215,'g'],[1230,'g'],[2,'']].map(([q,u])=>quanto({q,u})),['5 g','220 g','1,25 kg','2']));
