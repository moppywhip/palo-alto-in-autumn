// Mayfield facing the backs of 406 and 414 California. Door and lintel
// geometry belongs to the Cal Avenue sites. Only the canopy, meters,
// cart enclosures, lane equipment and planting are added here.
import {M,pi,rng} from './palette.js'
import {awning} from './calParkSpans.js'
import {tuft} from './garden.js'
import {sign} from './atlas.js'

const chrome=0xadae9d,iron=0x4a5049
function freezer(f,l,g){
 const p=f.sub(-6.812,-49.386,pi+.014,.133),width=2.479
 if(g){g.rect(p,0,0,width,3.147,.057);return}
 p.box(0,1.227,0,width,2.307,3.129,0xd2ccb7,M.METAL)
 p.box(0,2.443,0,2.539,.127,3.202,0xe1dfd2,M.METAL)
 p.box(0,.081,0,2.439,.162,3.094,0x716e60,M.METAL,31)
 if(!l)return
 for(let a of [0,pi,pi/2,-pi/2]){
  const side=a&&Math.abs(a)<pi
  const q=p.sub(0,0,a),n=side?14:11,d=side?width/2:1.565,w=side?3.129:width
  q.box(0,.135,d,w-.346,.084,.049,0x847861,M.METAL,3)
  for(let s of [-1,1]){
   q.box(s*(w/2-.111),1.287,d+.019,.079,2.343,.058,0xe7e0c7,M.METAL,3)
   q.front(s*(w/2-.064),2.421,d+.067,.067,.051,0x7e7c6b,M.MATTE)
  }
  if(l===2)for(let j=1;j<n;j++)q.box(w*(j/n-.5),1.292,d,.067,2.209,.056,0xc3bca7,M.METAL,15)
 }
 for(let y of [1.282,1.913])p.front(1.035,y,1.602,.447,.143,0x42618a,M.MATTE)
 for(let j=0;j<2;j++){
  const q=p.sub(0,-1.599,-pi)
  q.box(j*1.122-.523,1.194,.036,1.08,2.145,.079,0xaaa696,M.METAL)
 }
}
function disposal(q,l,g){
 if(g){g.rect(q,0,0,1.89,1.107,.047);return}
 const c=0x316cab
 q.box(0,.676,0,1.864,.994,1.114,c,M.METAL)
 q.box(0,1.162,.007,1.975,.119,1.18,0x356098,M.METAL)
 q.box(0,1.267,.012,1.944,.122,1.174,iron,M.MATTE)
 for(let s of [-1,1]){
  q.box(s*.949,.782,0,.142,.207,.852,c,M.METAL)
  for(let u of [-1,1])q.pipe([s*.756,.11,u*.408],[s*.814,.11,u*.408],.109,0x343135,M.MATTE,.109,7)
 }
 if(!l)return
 if(l===2)for(let j=-7;j<=7;j++)q.box(.125*j,1.332,.009,.059,.062,1.061,0x3c4043,M.MATTE)
 q.front(0,.926,.563,.638,.278,0xddd8bc,M.MATTE)
 sign(q,0,.946,.567,.483,.071,'RECYCLE',0x254673,'Sans',700,1)
}
function meters(p,l){
 // Space between the three existing service doors.
 for(let x of [-2.047,-1.248,1.036,2.347,2.921,3.586]){
  const w=x===1.036?1.125:.489
  p.box(x,1.402,.121,w,1.142,.226,0x8d9ca0,M.METAL)
  if(!l)continue
  for(let s of [-1,1])p.pole(x+s*w*.286,.168,.089,.812,.028,0x868170,M.METAL,.028,6)
  p.front(x,1.171,.237,w-.064,.461,0x6c7873,M.METAL)
  p.disk(x,1.72,.241,.124,.124,0x4e5250,M.METAL,8)
  p.disk(x,1.72,.248,.091,.091,0xc2c8b0,M.MATTE,8)
  if(l===2)p.front(x,1.75,.253,.109,.053,0x4c5350,M.MATTE)
 }
}
export function backApron(f,l,g){
 freezer(f,l,g)
 disposal(f.sub(-5.874,-52.154,pi-.054,.133),l,g)
 const p=f.sub(-7.185,-44.31,pi)
 for(let i of [1.839,3.05]){
  const q=p.sub(i,6.742-.063*i,-.268*i,.133)
  if(g){g.post(q,0,0,.142);continue}
  q.box(0,.032,0,.384,.063,.384,0x59473b,M.MATTE,31)
  q.pole(0,0,.057,.589,.151,0xe87526,M.MATTE,.035,7)
  if(l)q.pole(0,0,.405,.085,.085,0xf4e2ca,M.MATTE,.07,7)
 }
 const q=f.sub(-8.498,-50.131,pi,.133)
 if(g){
  g.rect(q,0,0,.883,1.156)
  g.rect(p,.55,.116,6.944,.211)
  return
 }
 q.box(0,.513,0,.895,1.026,1.167,0xb7ac93,M.METAL,31)
 q.box(0,1.071,0,.918,.091,1.19,0xcebc9f,M.METAL)
 if(l)for(let j=0;j<9;j++)q.front(0,.175+j*.093,.587,.798,.061,0x695f52,M.METAL)
 awning(p,l,.04,13.513,3.29,0x295452,1.001,1.624)
 meters(p,l)
 if(l){
  sign(p,.004,4.763,.035,.606,.201,'406',0x373535,'Sans',610,1)
  for(let j of [0,1,2])p.pole(-4.416-j*.275,.183,.13,1.902,.057,chrome,M.METAL,.056,7)
 }
 const r=rng(406)
 for(let [x,z]of [[-52.98,-51.43],[-42.66,-52.59],[-22.84,-51.77]]){
  for(let t=0;t<(l?11:4);t++){
   const a=2*pi*t/11
   tuft(f,x+.65*Math.cos(a),.157,z+.645*Math.sin(a),r.b(.139,.322),r.b(.191,.434),r.pick([0x79805b,0x777737,0x58592c]),r)
  }
 }
}
