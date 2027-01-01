// Both tree wells sit on the curb side of the glass. The well beside
// the gallery is open soil. The second has a two-piece metal cover.
import {M,pi,rng,sin} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {tuft} from './garden.js'
import {hydrant} from './hydrant.js'
import {cobraLight} from './calOxfordBeacons.js'
import {sign} from './atlas.js'
import {landing} from './calOxfordWestPlan.js'

const grey=0x8e8a80,iron=0x635b53,steel=0xaca99d,black=0x3b332f,wood=0x745138
const wells=[null,[-144.806,-344.091,1.545,.997],[-140.11,-362.498,1.397,.904]]
const light=f=>f.sub(-146.729,-336.176,pi+.248,.139)
const well=(f,i)=>f.sub(wells[i][0],wells[i][1],-1.3211)
const feed=[-222.084,9.636,-315.935],stone=[-192.58,10.069,-315.58],corner=[-163.56,10.463,-315.59]

export function paving(i){
 const p=landing(i)
 if(i){
  const [,,w,d]=wells[i]
  p.put(well(ash(null),i),square(0,0,w,d),.144,i===1?0x785541:0x413a33,M.SOIL)
 }
 return p
}
function grate(q,l,i){
 const [,,w,d]=wells[i]
 for(let s of [-1,1]){
  q.box(s*w*.5,.149,0,.022,.018,d+.056,grey,M.METAL,31)
  q.box(0,.15,s*d*.5,w-.016,.016,.024,iron,M.METAL,31)
 }
 if(!l)return
 if(i===1){
  const r=rng(3351)
  for(let n=0;n<8;n++)tuft(q,(n%2?1:-1)*r.b(.361,.707),.144,r.b(-.412,.42),
    r.b(.086,.163),r.b(.129,.24),r.pick([0x889149,0x9d8447,0x6d722c]),r)
  return
 }
 for(let s of [-1,1]){
  for(let x of [-.645,.645])q.pole(x,s*.392,.15,.009,.018,grey,M.METAL,.018,6)
  q.flat(s*.257,.152,0,.035,.56,iron,M.METAL)
  q.flat(0,.153,s*.274,.491,.032,iron,M.METAL)
  for(let j=0;j<4;j++){
   const u=.309+j*.104
   q.flat(s*u,.155,0,.029,d-.031,iron,M.METAL)
  }
  for(let j=-7;j<=7;j++){
   const x=s*(Math.abs(j)>4?.343:.477)
   q.flat(x,.15,.057*j,Math.abs(j)>4?.672:.404,.032,0x716b62,M.METAL)
  }
 }
}
function wire(f,a,b,sag,r){
 const pt=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-4*sag*t*(1-t),a[2]+(b[2]-a[2])*t]
 for(let j=0;j<12;j++)f.pipe(pt(j/12),pt((j+1)/12),r,black,M.MATTE,r,4,false)
}
function support(f,l,[x,h,z],withLamp){
 const q=f.sub(x,z)
 q.pole(0,0,.076,h-.121,.174,wood,M.BARK,.11,l?10:6)
 q.box(0,h-.204,0,.173,.174,1.19,0x79553b,M.PLANK)
 if(!l)return
 for(let y of [1.041,1.277,6.212,7.717,h-.881]){
  const r=y<2?.173:.138
  q.pole(0,0,y,y<2?.059:.038,r,y<2?0xe5b646:iron,M.METAL,r,11,false)
 }
 for(let j of [-1,0,1]){
  const z=.412*j
  q.pole(0,z,h-.121,.151,.056,0x66574c,M.GLAZE,.067,8)
  if(j)q.pipe([0,h-.904,0],[0,h-.217,z],.023,steel,M.METAL,.022,5,false)
 }
 if(!withLamp)return
 q.pipe([.123,.171,.082],[.098,7.331,.094],.022,iron,M.METAL,.019,7)
 q.box(.14,2.249,.091,.126,.385,.119,grey,M.METAL)
 q.box(0,7.46,.121,.166,.586,.077,iron,M.METAL)
 const arc=t=>[0,7.423+1.335*sin(t*pi*.51),.122+4.782*t]
 q.pipe([0,6.972,.117],arc(.482),.032,steel,M.METAL,.029,6)
 for(let i=0;i<7;i++)q.pipe(arc(i/7),arc((i+1)/7),.048,steel,M.METAL,.044,7,false)
 q.ball(0,8.736,5.172,.217,grey,M.METAL,.129,.421,10)
 q.ball(0,8.658,5.233,.178,0xffebc4,M.GLOW,.071,.306,8)
}
function circuit(f,l,from,to,last){
 support(f,l,to,last)
 if(!l)return
 for(let j of [-1,0,1]){
  const pin=([x,y,z])=>[x,y,z+j*.412]
  wire(f,pin(from),pin(to),.776,.014)
 }
 const drop=([x,y,z])=>[x,y-2.109,z+.107]
 wire(f,drop(from),drop(to),.539,.021)
 if(last)for(let sign of [-1,1]){
  const a=[to[0],9.213,to[2]],b=[to[0]+sign*3.277,.162,-315.55]
  wire(f,a,b,.022,.009)
  f.pipe(b,[b[0]-sign*.507,1.559,b[2]-.005],.026,0xaaa08e,M.METAL,.021,6)
 }
}

export function westLight(w){
 const f=ash(null),p=light(f).sub(-3.68,0),q=f.sub(corner[0],corner[2]+5.233)
 w.light?.add(p.x,p.z,10.331,.584)
 w.light?.add(q.x,q.z,8.647,.532)
}
export function frontWalk(f,l,g,i){
 if(i){
  if(!g)grate(well(f,i),l,i)
  if(i===1){
   const lamp=light(f)
   if(g)bollard(g,lamp,0,0,.216)
   else{
    cobraLight(lamp,l)
    if(l){
     const q=lamp.sub(0,0,pi/2)
     q.box(0,2.485,.141,.313,.476,.034,0xd9dbcd,M.METAL)
     sign(q,0,2.602,.164,.26,.124,'2 HR',0x206141,'Narrow',700)
     sign(q,0,2.488,.165,.27,.064,'PARKING',0x206141,'Narrow',700)
    }
   }
  }
  return
 }
 if(g){
  bollard(g,f,-159.217,-315.485,.21)
  bollard(g,f,corner[0],corner[2],.175)
  for(let s of [-1,1])bollard(g,f,corner[0]+s*3.277,-315.55,.054)
  return
 }
 hydrant(f.sub(-159.217,-315.485,.031,.139),l,9)
 circuit(f,l,stone,corner,true)
}
export function stoneWalk(f,l,g){
 if(g)bollard(g,f,stone[0],stone[2],.171)
 else circuit(f,l,feed,stone,false)
}
