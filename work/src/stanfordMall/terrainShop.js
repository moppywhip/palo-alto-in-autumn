// Terrain occupies the southwest return, with the garden entrance off
// Pear Lane. Close spacing and small scale are important in this room.
// Gatherings of tiny terrariums, dried wreaths and table moss reference
// the Palo Alto shop, along with its open, dark painted roof steel.
import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {glass} from '../display.js'
import {sign} from '../atlas.js'
import {dd} from './ddPlan.js'
import {blades,drifts,urn} from './flowers.js'
import {rackway,stand,desk,casework,globe,runway} from './retail.js'
import {rail,wall,milk,brass,glow,chrome} from './shopfront.js'
import {leafPot,ring} from './salon.js'
import {crock,lantern} from './ddHome.js'

const pine=0x526533,sage=0x899053,teak=0xa77851,silt=0x936646,steel=0x383c3d,soil=0x50372a
const ceramic=[0xb86c4d,0xda8a62,0x8c6744,0xc5b99f,0x9a6a50,0xb79f80,0xd6d9ca]
const accents=[0xd99756,0xb35626,0x9e2633,0x829044,0xdaccb4]
const foliage=[0x699959,0x99a78c,0x46865e,0x477350,0x729774,0x758150]
const H=4.624
function roof(b,k,l){
 let f=dd(b),q=f.sub(-41.657,109.947)
 q.box(0,H,0,11.587,.171,10.843,0x595c59,M.METAL,32)
 for(let z of [-4.76,-2.34,0,2.21,4.724]){
  q.box(0,H-.247,z,11.49,.328,.063,steel,M.METAL)
  q.box(0,H-.431,z,11.59,.052,.163,0x495354,M.METAL)
 }
 q.box(5.741,2.281,0,.177,4.542,10.812,0x58615d,M.STUCCO)
 q.box(-4.466,2.287,-5.352,2.49,4.568,.164,0x6f776f,M.STUCCO)
 q.box(3.875,2.287,-5.352,3.888,4.568,.164,0x6f776f,M.STUCCO)
 rail(q,-3.211,1.955,3.316,.296,.506,0x393a33,-5.352)
 for(let side of [-3.21,1.922]){
  q.box(side,1.604,-5.352,.118,3.208,.336,steel,M.METAL)
 }
 if(!l)return
 for(let z of [0,pi])sign(q.sub(-.683,-5.353,z),0,3.369,.16,2.312,.551,'terrain',milk,'Serif',464,1)
 for(let x of [-4.201,-1.919,.337,2.469,4.581])q.box(x,H-.142,0,.087,.101,10.747,chrome,M.METAL)
 for(let x of [-3.696,-.167,3.761]){
  runway(q,l,x,-4.774,x,4.671,H-.501,5,steel)
  for(let z of [-3.343,.84,3.821]){
   let f=q.sub(x,z)
   f.pole(0,0,3.309,.899,.012,steel,M.METAL,.012,6)
   f.pole(0,0,3.132,.206,.41,0xa4aba3,M.METAL,.119,14)
   f.pole(0,0,3.107,.032,.388,glow,M.GLOW,.399,14)
  }
 }
 let frame=q.sub(4.593,-5.217)
 frame.box(0,1.512,.013,.784,1.546,.083,teak,M.MAPLE)
 frame.front(0,1.512,.056,.718,1.433,0xede7d2,M.FABRIC)
 sign(frame,0,2.017,.069,.606,.13,'terrain',soil,'Serif',487,4)
 wreath(frame.sub(0,.139,0,1.457),l,.251)
}
function growth(t,l,P,k,c){
 const a=P.pick(foliage)
 t.pole(0,0,0,.181*k,.097*k,c,M.MATTE,.144*k,8)
 t.pole(0,0,.164*k,.036*k,.146*k,tint(c,1.058),M.MATTE,.146*k,8)
 t.pole(0,0,.2*k,.004,.131*k,soil,M.SOIL,.13*k,8)
 blades(t,0,.203*k,0,.147*k,.291*k,a,P,l===2?10:5)
 if(l===2){
  for(let j=0;j<3;j++){
   let x=P.b(-.11,.107)*k,v=P.b(.257,.497)*k
   t.pipe([x*.301,.217*k,0],[x,v,.056*k],.004,pine,M.MATTE,.003,4,false)
   t.ball(x,v,.059*k,.037*k,P.pick(accents),M.MATTE,.027*k,.036*k,4)
  }
 }
}
function jars(t,l,w){
 const n=Math.floor(w/.321),P=rng(t.z+t.x)
 for(let j=0;j<n;j++){
  let f=t.sub(((j+.48)/n-.5)*w,.052)
  const c=P.pick([0x996c45,0xa29777,0x6e7946,0xbe8861]),h=P.b(.212,.426)
  f.pole(0,0,.008,h,.111,c,M.PEBBLE,.112,8)
  f.pole(0,0,.006,h+.048,.119,96<<16,78,.116,9,false)
  f.pole(0,0,h+.055,.029,.122,chrome,M.CHROME,.122,8)
  f.box(0,h*.58,.114,.109,.069,.014,0xf6e8d2,M.MATTE)
  if(l===2)f.box(0,h*.59,.126,.071,.013,.003,soil,M.MATTE)
 }
}
function shelves(t,l,w,mode=0){
 t.box(0,1.225,-.204,w,2.447,.068,0x718071,M.METAL)
 const R=rng(t.x+t.z)
 for(let j=0;j<4;j++){
  let f=t.sub(0,0,0,.216+j*.621)
  f.box(0,0,0,w,.044,.442,0x97948a,M.METAL)
  for(let s of [-1,1])f.box(s*(w*.5-.032),.218,.214,.032,.642,.038,steel,M.METAL)
  if(!l)continue
  const p=f.sub(0,0,0,.026)
  if(j===0&&mode===0||j===1&&mode===2)jars(p,l,w-.174)
  else{
   const n=Math.floor(w/.477)
   for(let i=0;i<n;i++){
    let x=((i+.5)/n-.5)*w,a=p.sub(x,0)
    if((i+j)%2===0||mode===1)growth(a,l,R,R.b(.811,1.239),R.pick(ceramic))
    else crock(a,R.pick(ceramic),l,R.b(.791,1.283),j%2)
   }
  }
 }
}
function wreath(t,l,r){
 const P=rng(t.x*31+t.z)
 ring(t,0,0,0,r,0x67572f,M.MATTE,.023,14)
 for(let i=0;i<16;i++){
  const a=TAU*i/16
  const x=r*cos(a),y=r*sin(a)
  blades(t,x,y,.017,.072,.093,P.pick(foliage),P,4)
  if(i%3===1)t.ball(x,y,.038,.027,0xa33730,M.MATTE,.029,.021,4)
 }
 t.box(0,r+.059,-.023,.041,.296,.027,0x963f26,M.FABRIC)
}
function suspended(t,l,k=1){
 t.pole(0,0,.134*k,1.541,.005,chrome,M.CHROME,.005,5)
 t.ball(0,0,0,.156*k,79<<16,78,.161*k,.151*k,8)
 t.pole(0,0,-.124*k,.036*k,.079*k,soil,M.SOIL,.109*k,8)
 blades(t,0,-.091*k,0,.089*k,.174*k,sage,rng(t.z),8)
 t.pole(0,0,.153*k,.058*k,.037*k,chrome,M.METAL,.043*k,7)
}
function table(t,l,w,d,floral=0){
 const P=rng(t.x+t.z*6)
 for(let s of [-1,1])for(let v of [-1,1]){
  t.box(s*(w*.5-.157),.408,v*(d*.5-.148),.056,.815,.054,steel,M.METAL,15)
 }
 for(let b of [.132,.826])t.box(0,b,0,w,.073,d,teak,M.PLANK)
 if(!l)return
 const n=Math.floor(w/.44)
 for(let i=0;i<n;i++){
  let x=((i+.5)/n-.5)*w
  const g=t.sub(x,-.233,0,.868)
  growth(g,l,P,P.b(.914,1.362),P.pick(ceramic))
  let f=t.sub(x,.217,0,.868)
  if(floral===1&&i%2===0)growth(f,l,P,.76,0xe2c597)
  else if(i%3===1)crock(f,P.pick(ceramic),l,1.281)
  else{
   const c=P.pick(ceramic)
   f.pole(0,0,0,.081,.117,c,M.MATTE,.122,9)
   f.pole(0,0,.081,.014,.109,0x675744,M.MATTE,.112,8)
   blades(f,0,.097,0,.133,.107,P.pick(foliage),P,8)
  }
  if(l===2)crock(t.sub(x,.079,0,.17),P.pick(ceramic),l,1.372,1)
 }
 if(l===2&&floral)for(let j=0;j<4;j++){
  suspended(t.sub((j-1.5)*w*.209,-.031,0,2.276+.14*sin(j*3.623)),l,.83)
 }
}
function center(b,k,l){
 const f=dd(b)
 table(f.sub(-38.983,111.285,pi*.5),l,3.137,1.01,1)
 table(f.sub(-44.341,110.541,pi*.5),l,2.367,1.01,0)
 shelves(f.sub(-36.289,109.589,pi*.5),l,3.283,0)
 shelves(f.sub(-36.294,113.231,pi*.5),l,3.149,1)
 shelves(f.sub(-38.18,104.959),l,2.92,2)
 desk(f.sub(-44.932,106.778,pi*.5),l,2.231,.872,0x9f784f,M.MAPLE,0xc0a578,'terrain',0x3f3528)
 if(!l)return
 urn(f,-45.988,.011,114.91,l,4,.891,0x9b6043)
 urn(f,-37.411,.011,114.592,l,0,.924,0xb7825d)
 leafPot(f.sub(-38.112,106.779),l,1.669,0x936647)
 for(let [x,z]of [[-44.361,114.311],[-40.043,114.271],[-46.524,110.644]])leafPot(f.sub(x,z),l,.979,0xa98b6d)
 const q=f.sub(-46.896,112.38,-pi*.5)
 for(let i=0;i<3;i++){
  q.box(i*.958-1.034,1.392,0,.041,2.784,.041,steel,M.METAL)
  for(let y of [.535,1.001,1.433]){
   let a=q.sub(i*.958-1.034,.091,0,y)
   for(let s of [-1,1])a.pipe([.002,0,0],[s*.352,.129,0],.023,teak,M.MAPLE,.014,6)
   a.ball(0,.069,.014,.047,brass,M.CHROME,.051,.049,5)
   if(y===1.433)wreath(a.sub(0,0,0,.421),l,.299)
  }
  q.box(i*.958-1.034,.05,0,.446,.098,.419,teak,M.MAPLE)
 }
}
export function terrainShop(plan){
 plan.add(-41.737,109.866,8.716,roof)
 plan.add(-41.813,110.166,8.089,center)
 const f=dd(null)
 rackway(plan,f,[
  [-35.916,109.947,.186,10.812],[-46.123,104.595,2.499,.173],[-37.779,104.595,3.836,.166],
  [-38.983,111.285,1.021,3.151],[-44.341,110.541,1.02,2.372],
  [-36.298,111.451,.489,6.862],[-38.18,104.959,2.938,.481],
  [-44.932,106.778,.874,2.243],[-38.112,106.779,1.119,1.089],
  [-46.89,112.38,.564,2.501],[-45.988,114.91,1.104,1.067],[-37.421,114.59,1.108,1.112]
 ])
 for(let [x,z]of [[-44.361,114.311],[-40.043,114.271],[-46.524,110.644]])plan.nav.push(g=>g.rect(f,x,z,.614,.627))
 for(let [x,z,a,k,c]of [[-45.964,106.663,.038,31,0x526849],[-43.806,106.622,3.028,21,0xc48255],[-43.381,110.63,3.068,23,0x746055],[-40.123,111.339,.178,34,0x919344],[-37.158,108.422,-.319,35,0xcbb8a1]])stand(plan,f,x,z,a,k,c)
 for(let [x,z]of [[-42.19,112.163],[-44.679,107.317],[-38.053,107.498],[-38.441,113.59]])plan.light(x,z,3.213,.924)
}
