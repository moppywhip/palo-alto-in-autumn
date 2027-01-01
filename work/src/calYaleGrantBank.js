// The corner bank at 2600 El Camino. The public face turns at the
// corner column. The entry and the pair of cash machines face the drive.
import {pi,M,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass,entry} from './display.js'
import {station,teller,bench,planter,panels} from './calYaleDesk.js'
import {facade,northFace,snow,limestone,bronze,champagne,pale} from './calYaleGrantCurtain.js'
import {bikeRack} from './calAshPatios.js'
import {solids,wall} from './calAshPlan.js'

export const podium=.521,bankFront=-219.632,bankNorth=147.742
const blue=0x1265aa,red=0xb71930,gold=0xba7846,copper=0xeb7224
function mark(q,l,x,y,z,w){
 const p=q.sub(x,z,0,y)
 p.box(0,0,-.053,w,w*.409,.12,blue,M.METAL,61)
 sign(p,-.161*w,0,.064,.454*w,.153*w,'BMO',snow,'Serif',705,1,false,true)
 p.disk(.264*w,0,.027,w*.143,w*.143,red,M.MATTE,l?24:10)
 p.front(.264*w,-w*.03,.045,.131*w,.033*w,snow,M.METAL)
 if(l)sign(p,.264*w,.022*w,.054,.122*w,.083*w,'M',snow,'Sans',870)
}
// The orange tapered planters occur in pairs out front and a smaller
// version appears on the rear walk. Each rosette is drawn as two fans
// of folded leaves, changing direction around each pot.
export function cycad(q,l,seed,scale=1){
 const r=rng(seed),p=q.sub(0,0,pi/4),s=scale
 p.pole(0,0,-.012,.939*s,.667*s,copper,M.MATTE,.804*s,4,false)
 p.pole(0,0,.925*s,.037*s,.811*s,0xef7920,M.MATTE,.812*s,4,'end')
 p.pole(0,0,.945*s,.029*s,.729*s,0x594332,M.SOIL,.736*s,4,'end')
 const n=[6,12,19][l]
 for(let i=0;i<n;i++){
  const a=r.b(-.165,.165)+i*2.399,f=q.sub(0,0,a),d=(.817-.467*i/n)*s,h=(1.412+i/n*.514)*s
  const base=f.p(.057*s,.963*s,0),v=f.p(d,h,0)
  const u=f.p(d*.603,h+.052*s,0),color=r.pick([0x36563c,0x3b563d,0x275744,0x466746,0x55714e])
  for(let m of [-1,1]){
   const tip=f.p(d*.676,h-.037*s,.156*s*m)
   if(m<0){
    f.b.tri(tip,base,u,color,M.MATTE)
    f.b.tri(tip,u,v,color,M.MATTE)
   }else{
    f.b.tri(tip,u,base,color,M.MATTE)
    f.b.tri(tip,v,u,color,M.MATTE)
   }
   if(l===2)f.b.tri(tip,m<0?v:base,m<0?base:v,0x253d31,M.MATTE)
  }
 }
}
export function storefront(q,l,n,base=podium,t=3.228,kick=.22){
 const w=q.len,h=t-base,y=(t+base)/2
 if(l)glass(q,0,w,base,t,0,.355)
 else q.front(0,y,0,w,h,0x657171,M.GLASS)
 q.front(0,base+kick/2,.009,w,kick,0x6b8181,M.GLASS)
 for(let i=0;i<=n;i++)q.box((i/n-.5)*w,y,.016,.059,h,.116,bronze,M.METAL,15)
 q.box(0,base+kick,.035,w-.093,.052,.123,bronze,M.METAL,51)
 q.box(0,t-.094,.037,w-.086,.063,.142,bronze,M.METAL,51)
 q.box(0,base+.043,.036,w-.098,.08,.146,bronze,M.METAL,51)
}
function machine(q,l){
 q.box(0,1.631,0,1.183,2.231,.164,blue,M.METAL)
 q.box(0,1.509,.105,1.029,1.783,.091,pale,M.METAL)
 q.front(0,1.576,.161,.915,1.368,0x636c71,M.METAL)
 q.box(-.147,1.931,.196,.563,.474,.129,bronze,M.METAL)
 q.front(-.147,1.928,.266,.475,.372,0x2b78bb,M.MATTE)
 q.box(-.135,1.621,.259,.544,.071,.343,champagne,M.METAL)
 q.box(.286,1.889,.189,.208,.141,.057,0x32363b,M.MATTE)
 q.front(.283,1.894,.223,.167,.023,0x74db80,M.GLOW)
 if(l){
  q.front(-.143,1.952,.275,.407,.159,0x9aadc2,M.GLASS)
  q.front(-.143,1.841,.275,.385,.039,snow,M.MATTE)
  for(let i=0;i<4;i++)q.flat(-.134,1.66,.332-i*.041,.133,.027,bronze,M.MATTE)
  q.box(-.019,1.364,.19,.638,.179,.053,bronze,M.MATTE)
  q.front(-.013,1.379,.222,.544,.044,pale,M.METAL)
  q.box(.198,1.8,.269,.034,.221,.178,blue,M.METAL,63)
 }
}
function atm(f,l){
 const q=northFace(f,147.529,-229.979,-226.964)
 q.box(0,1.604,-.266,3.031,2.45,.726,snow,M.METAL)
 q.front(0,1.699,.113,2.814,2.254,blue,M.METAL)
 for(let s of [-1,1])machine(q.sub(s*.644,.142),l)
 mark(q,l,0,2.576,.273,.819)
}
function branch(f,l){
 const q=facade(f,bankFront,bankNorth,168.504)
 storefront(q,l,12)
 const d=northFace(f,bankNorth,-232.973,bankFront)
 storefront(northFace(f,bankNorth,-232.972,-222.917),l,6,podium+.006)
 storefront(northFace(f,bankNorth,-220.521,bankFront+.015),l,1,podium-.007)
 entry(f.sub(-221.716,bankNorth,pi),0,.046,2.274,3.21,bronze,l,'',true,2.725,podium,true)
 mark(f.sub(-217.193,158.085,-pi/2),l,0,3.931,.057,2.715)
 atm(f,l)
 if(!l)return
 const v=q.sub(0,0,0,podium-.16)
 q.front(0,1.833,-10.176,q.len,3.083,0xc9c4b3,M.STUCCO)
 q.front(2.758,1.826,-10.118,6.603,2.516,blue,M.MATTE)
 mark(q,l,2.634,2.509,-9.946,1.606)
 d.front(0,1.87,-6.162,d.len-.327,2.988,0xcbd1cb,M.MATTE)
 f.box(-226.282,.455,158.224,13.275,.156,20.978,0xc2b598,M.TERRAZZO,16)
 f.box(-226.274,3.18,158.161,13.107,.153,20.882,0xe9dfd1,M.STUCCO,32)
 teller(v.sub(2.566,-7.005),l,6.306,0xd6b696,pale)
 for(let [x,z,a]of [[-7.848,-2.353,.121],[-4.618,-5.349,-.251],[-.367,-2.702,-.209],[4.666,-3.333,-pi/2]])
  station(v.sub(x,z,a),l,1.644,0x415b7d,gold)
 for(let x of [-5.636,1.787,8.154])planter(v.sub(x,-1.38),l,0xe2dac8)
 bench(v.sub(8.923,-3.957,-pi/2),l,0x52677e)
 bench(v.sub(-6.316,-4.137,pi/2),l,0x375679)
 for(let z of [-2.019,-5.422,-8.872])panels(q,l,0,z,3.483,6,3.027)
 for(let x of [-6.506,-3.209]){
  const p=v.sub(x,-4.641,-pi/2)
  glass(p,0,7.155,.159,2.728,.029,.272)
  for(let j of [-3.552,-1.182,1.182,3.552])p.box(j,1.452,0,.046,2.573,.077,bronze,M.METAL,15)
 }
}
const pillars=[148.569,153.344,158.085,162.873,167.686]
export function bank(f,l,g){
 for(let z of pillars){
  if(g)g.rect(f,-219.295,z,.791,.682,.031)
  else f.box(-219.295,1.833,z,.791,2.845,.682,limestone,M.TRAVERTINE,15)
 }
 for(let i=0;i<4;i++)for(let d of [-1,1]){
  const z=(pillars[i]+pillars[i+1])*.5+.928*d
  if(g)g.rect(f,-217.99,z,1.083,1.076,.041)
  else cycad(f.sub(-217.99,z,0,podium),l,19268+i*352+d)
 }
 for(let u of [-231.766,-230.747]){
  if(g)g.rect(f,u,146.349,.198,.924,.034)
  else bikeRack(f.sub(u,146.349,pi/2,podium),l)
 }
 if(g){
  solids(g,f,[[-233.145,bankFront,bankNorth,168.451],[-229.952,-226.932,147.034,147.876]])
  wall(g,f,-218.216,148.102,-218.196,168.083)
  wall(g,f,-217.229,147.677,-217.225,168.302)
  return
 }
 branch(f,l)
}
