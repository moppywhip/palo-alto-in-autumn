import {pi,TAU,cos,sin,abs,hypot,min,max,tint,round,rng,M} from './palette.js'
import {ironwork,schoolPane} from './mission.js'
import {bush,greens} from './garden.js'
import {campus,schoolPoint,chairs,doorsill,terraceEdge,terraceL,terraceR} from './schoolFrame.js'

const stone=0xddcdb4,trim=0xf1dec2,light=0xeee7d1,concrete=0xc9b8a3,coal=0x322f2b,sand=0xcaa57c,brick=0xb77148
function balustrade(q,w,l){
 q.box(0,.116,0,w,.239,.317,stone,M.STUCCO)
 q.box(0,.241,0,w,.061,.355,trim,M.STONE)
 q.box(0,.854,0,w,.107,.361,trim,M.STONE)
 q.box(0,.934,0,w,.086,.384,stone,M.STONE)
 let bays=Math.ceil(w/3.141),n=round(w/bays/.342)
 for(let i=0;i<=bays;i++){
  let x=-w*.5+w*i/bays
  q.box(x,.526,0,.398,1.076,.386,stone,M.STUCCO)
  q.box(x,1.032,0,.476,.113,.488,trim,M.STONE)
  q.box(x,1.14,0,.491,.115,.51,stone,M.STONE)
  if(i===bays||!l)continue
  for(let j=1;j<n;j++){
   let a=x+w/bays*j/n
   if(l<2){q.pole(a,0,.264,.541,.096,stone,M.STONE,.064,6);continue}
   for(let [y,h,r,R] of [[.266,.047,.107,.101],[.313,.036,.064,.072],[.349,.088,.075,.112],[.437,.116,.112,.066],[.553,.135,.066,.047],[.688,.067,.047,.081],[.755,.054,.112,.119]]){
    q.pole(a,0,y,h,r,stone,M.STUCCO,R,9,false)
   }
  }
 }
}
function outdoor(q,l,bag){
 const dark=0x373a37
 q.box(0,.441,-.012,.578,.069,.528,0x42403a,M.METAL)
 q.beam([0,.442,-.27],[0,.852,-.352],.052,.481,dark,M.METAL)
 for(let s of [-1,1]){
  let x=s*.254
  q.pipe([x,.038,.226],[x,.454,.206],.021,dark,M.METAL)
  q.pipe([x,.024,-.236],[x,.885,-.317],.022,dark,M.METAL)
  q.pipe([x,.836,-.281],[x,.638,.119],.019,dark,M.METAL)
  q.pipe([x,.638,.119],[x,.413,.166],.019,dark,M.METAL)
 }
 q.box(0,.866,-.321,.564,.064,.056,coal,M.METAL)
 if(l){
  for(let i=-5;i<=5;i++){
   let x=i*.0436
   q.pipe([x,.454,-.273],[x,.846,-.321],.014,dark,M.METAL)
  }
 }
 if(l>1&&bag){
  q.ball(.426,.283,0,.117,bag,M.FABRIC,.292,.194,10)
  q.ball(.482,.194,.049,.092,0x69382a,M.FABRIC,.118,.146,9)
  q.ring(.422,.535,0,.039,.047,.011,coal,M.FABRIC,9)
 }
}
function table(q,l,k){
 q.box(0,.768,0,1.344,.073,.736,0x494641,M.METAL)
 for(let s of [1,-1]){
  q.box(.568*s,.382,0,.058,.757,.086,coal,M.METAL)
  q.box(.568*s,.032,0,.071,.061,.669,coal,M.METAL)
 }
 if(l){
  for(let i=-4;i<5;i++)q.flat(0,.806,.077*i,1.311,.006,0x292926)
  q.pole(.297,0,.806,.288,.042,k?0x917135:0x394652,M.METAL)
  q.pole(.297,0,1.085,.044,.035,coal,M.METAL)
  let t=q.sub(-.262,.063,.158)
  t.box(0,.817,0,.246,.024,.282,k?0x724635:0x43586a,M.FABRIC)
  t.box(0,.846,0,.216,.032,.272,0xe3dac3,M.STUCCO)
  t.box(0,.866,0,.238,.009,.278,k?0xb66e33:0x526a8d,M.MATTE)
 }
}
function ramp(f,x,X,y,h,l){
 const v=terraceEdge,u=-12.926,slant=(p,k)=>f.p(p,k,v)
 f.b.quad(f.p(x,y,v),f.p(X,h,v),f.p(X,h,u),f.p(x,y,u),concrete,M.CONCRETE)
 for(let a of [v,u]){
  f.b.quad(f.p(x,.106,a),f.p(X,.106,a),f.p(X,h,a),f.p(x,y,a),stone,M.STUCCO)
  f.beam([x,y+.099,a],[X,h+.099,a],.193,.187,trim,M.STONE)
  for(let k of [.531,.914])f.pipe([x,y+k,a],[X,h+k,a],.026,coal,M.METAL)
  let n=round(abs(X-x)/1.53)
  for(let i=0;i<=n;i++)f.pole(x+(X-x)*i/n,a,y+(h-y)*i/n,.927,.021,coal,M.METAL)
 }
}
function deck(b,_,l){
 const f=campus(b)
 const z=terraceEdge,d=-12.83-z,center=(terraceL+terraceR)*.5,width=terraceR-terraceL
 f.box(center,.512,z+d*.5,width,.872,d,concrete,M.CONCRETE)
 f.box(center,.68,z+.204,width,.493,.416,sand,M.STUCCO)
 if(l){
  for(let i=1;i<20;i++)f.flat(terraceL+i*width/20,.95,z+d*.5,.018,d,0x897761,M.CONCRETE)
  for(let i=1;i<4;i++)f.flat(center,.951,z+i*d/4,width,.018,0x897761,M.CONCRETE)
 }
 for(let j=1;j<=6;j++){
  let v=z-3.471+(j-.5)*.5785,y=.139+j*.134833
  f.box(4.19,(y+.099)/2,v,33.68,y-.099,.586,0xd2b498,M.STUCCO)
  f.flat(4.19,y+.001,v,33.68,.581,stone,M.STONE)
  f.box(4.19,y-.019,v-.292,33.706,.043,.043,0xe4c9a3,M.STONE)
  for(let p of [-12.614,-.891,10.803,21.014]){
   f.flat(p+(p>20?-.277:p<-12?.277:0),y+.003,v-.194,.563,.131,0x47453f,M.MATTE)
  }
 }
 for(let x of [-12.614,-.891,10.803,21.014]){
  const q=f.sub(x,z)
  q.pipe([0,1.888,.371],[0,1.888,-.183],.027,coal,M.METAL)
  q.pipe([0,1.888,-.183],[0,1.069,-3.398],.027,coal,M.METAL)
  q.pipe([0,1.069,-3.398],[0,1.069,-3.662],.027,coal,M.METAL)
  for(let [k,h] of [[.371,1.888],[-1.763,1.465],[-3.662,1.069]])q.pole(0,k,.134,h-.134,.023,coal,M.METAL)
 }
 balustrade(f.sub(26.053,z,0,.945),9.676,l)
 balustrade(f.sub(-13.842,z,0,.946),2.283,l)
 ramp(f,-25,terraceL,.139,doorsill,l)
 ramp(f,terraceR,35.388,doorsill,.139,l)
 for(let i=0;i<chairs.length;i++){
  let [u,v,a]=chairs[i]
  outdoor(f.sub(u,v,a+pi,doorsill),l,i===2?0x284a45:i===11?0x903e29:0)
 }
 for(let [i,u] of [-12.631,-.596,5.578,11.864,16.342].entries())table(f.sub(u-.119,-17.547,.062*cos(i*.93),doorsill),l,i%2)
 if(l){
  const r=rng(4440)
  for(let [u,v] of [[24.747,-22.429],[-18.428,-22.153]]){
   f.box(u,.164,v,6.342,.121,1.611,0x584134,M.SOIL)
   for(let i=-3;i<=3;i++)bush(f,u+i*.883,.237,v+r.b(-.24,.21),.592,.551,r.pick(greens),r,l,r()>.51?0xdf9c5f:0)
  }
 }
}
export function quadDeck(w,insert){
 insert(...schoolPoint(2,-17.352),deck,null,37)
}

