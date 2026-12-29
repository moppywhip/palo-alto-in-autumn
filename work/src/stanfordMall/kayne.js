import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {milk,brass,chrome,black,glow,boards,wall,rail,letters,canopy} from './shopfront.js'
import {partitions,casework,display,rack,desk,runway,globe} from './retail.js'
import {shoe,stack,handbag} from './merch.js'
import {leafPot} from './salon.js'
import {fasciaY} from './gardenShell.js'

// The first enclosed mall shop by Standard Architecture. Oversize
// bleached walnut leaves pivot well above a conventional door head.
const cream=0xece4d6,wood=0xc49e76,plank=0xd8bc92,wallC=0xf2e9dc,iron=0x363330
const fibers=[0x594435,0x342e2c,0x292831,0x6e685f,0xb89977,0xdbc9ab,0xdec8b3,0xefe5d2,0xe0d6c4]
const width=1.892
function entry(q,l,{w,door}){
 const u=door-1.927,v=door+1.927,h=3.537
 wall(q,0,u,0,h,wallC,M.BRICK,.284,.157)
 wall(q,v,w,0,h,wallC,M.BRICK,.284,.157)
 wall(q,0,w,h,fasciaY-h,wallC,M.BRICK,.284,.157)
 let f=q.sub(door,-.102)
 const jamb=width*.5
 for(let s of [-1,1]){
  const x=s*1.434
  f.box(1.889*s,h*.5,.137,.073,h,.273,plank,M.MAPLE)
  glazing(f,x,.892,.071,h-.047,1,wood,l,.119,0,.063,.376)
  f.box(x,.051,.112,.932,.102,.181,plank,M.MAPLE)
  f.box(jamb*s,h*.5,.124,.096,h,.212,wood,M.MAPLE)
  const leaf=f.sub(s*(jamb-.034),.063,pi*.5+s*.027)
  boards(leaf,0,.871,.061,h-.173,.087,l,wood,.046,M.MAPLE,.137)
  leaf.box(.4355,h*.5,-.054,.871,h-.111,.027,plank,M.MAPLE,3)
  leaf.box(.429,.077,.013,.865,.083,.116,brass,M.METAL)
  if(l)for(let side of [-1,1]){
   leaf.box(.713,.996,.146*side,.044,.736,.035,brass,M.CHROME)
   leaf.box(.713,.878,.092*side,.036,.041,.124,brass,M.CHROME)
   leaf.box(.713,1.219,.092*side,.036,.039,.124,brass,M.CHROME)
  }
  q.box(door+s*2.461,1.572,.212,.141,.38,.139,iron,M.METAL)
  q.box(door+s*2.461,1.572,.288,.027,.299,.015,glow,M.GLOW)
 }
 rail(f,-1.931,1.931,h-.049,.285,.096,wood,.139,M.MAPLE)
 rail(f,-.93,.93,.021,.29,.026,brass,.019)
 canopy(q,u-.277,v+.277,.941,3.801,plank,wallC,l,{h:.204,n:3,lights:false,roof:cream})
 letters(q,door,4.334,.221,3.068,.442,'jenni kayne',black,'Serif',466,8,false)
}
function shelves(q,l,w,pages){
 casework(q,w,.482,.427,plank,M.MAPLE,plank)
 if(!l)return
 const P=rng(q.x+q.z*2)
 for(let i=0;i<4;i++){
  let y=.501+i*.469,p=q.sub(0,0,0,y)
  p.box(0,-.021,0,w,.044,.427,plank,M.MAPLE)
  p.box(0,.023,-.163,w-.028,.017,.038,glow,M.GLOW)
  const n=Math.floor(w/.461)
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*w,f=p.sub(x,-.035,P.b(-.27,.453)),c=P.pick(fibers)
   if(pages===1&&i===3)handbag(f,c,l,.872,1)
   else if(pages===1)shoe(f,c,l,.858,!!(i%2))
   else if((i+j)%3===0){
    for(let t=0;t<3;t++){
     const h=.237+t*.023
     f.box(t*.061-.047,h*.5+.018,0,.041,h,.207,t===2?iron:cream,M.MATTE)
     f.box(t*.061-.047,h-.064,.108,.031,.006,.009,brass,M.METAL)
    }
   }else if((i+j)%3===1){
    f.pole(0,0,.016,.161,.081,c,M.MATTE,.133,8)
    if(l===2)f.pole(0,0,.182,.013,.119,iron,M.MATTE,.119,8)
   }else if(i>=2)handbag(f,c,l,.873)
   else stack(f,c,l,P,3)
  }
 }
}
function branched(f,z,l){
 f=f.sub(3.519,z)
 const c=0x302f2e
 f.pole(0,0,3.12,1.716,.013,c,M.METAL,.013,6)
 for(let i=0;i<5;i++){
  const t=f.sub(0,0,i*1.257),y=3.121+i*.128
  t.pipe([0,y,0],[.651,y-.166,0],.014,c,M.METAL,.014,5)
  t.pole(.647,0,y-.227,.096,.028,c,M.METAL,.031,6)
  t.ball(.651,y-.269,0,.056,glow,M.GLOW,.074,.055,6)
 }
}
export const kayne={
 width,floor:0xdfd3bd,tile:M.TRAVERTINE,
 fixtures:[
  [.68,-.881,.905,1.31],[6.413,-.836,.907,1.248],[1.137,-1.967,1.531,.702],[5.969,-1.898,1.531,.702],
  [.563,-4.711,.752,3.991],[6.599,-4.611,.771,4.154],[3.633,-4.979,1.407,2.329],
  [3.317,-8.967,2.372,.837],[.552,-9.352,.767,3.937],[6.556,-9.334,.776,4.189],
  [2.163,-12.192,3.984,.641],[5.714,-12.194,2.132,.641],[6.116,-7.193,1.001,.653]
 ],
 guests:[[2.733,-9.977,pi*.448,23,0x342a2a],[1.788,-3.887,pi*.923,32,0xc09374],[5.588,-8.799,-.209,35,0x392c29]],
 bulbs:[[3.545,-2.432,3.525,.735],[3.519,-6.347,3.711,.961],[3.309,-10.343,3.942,.896]],
 draw(q,l,s){
  const {w,d}=s
  partitions(q,w,d,4.829,cream,M.STUCCO)
  entry(q,l,s)
  if(!l)return
  runway(q,l,.953,-1.43,.953,-11.117,4.78,7,cream)
  runway(q,l,6.076,-1.43,6.076,-11.117,4.78,7,cream)
  for(let i=0;i<3;i++)branched(q,-2.539-i*3.324,l)
  leafPot(q.sub(.627,-.872),l,1.127,0x855e47)
  leafPot(q.sub(6.387,-.817),l,1.173,0xaea48e)
  for(let [x,z] of [[1.137,-1.967],[5.969,-1.898]]){
   let f=q.sub(x,z)
   casework(f,1.521,.693,.723,cream,M.MAPLE,cream)
   leafPot(f.sub(.317,0,0,.698),l,.51,0xeee2ce,true)
   handbag(f.sub(-.271,-.006,-.237,.698),fibers[1],l,1.068,2)
   shoe(f.sub(-.517,.167,-.471,.698),wood,l,.872)
  }
  display(q.sub(3.633,-4.979,pi/2),2.322,1.398,.757,plank,l,fibers,1,true)
  leafPot(q.sub(3.721,-4.814,0,.762),l,.631,cream,true)
  for(let [x,z,a,k]of [[.521,-4.711,-pi/2,0],[6.599,-4.611,pi/2,3],[.538,-9.352,-pi/2,1],[6.556,-9.334,pi/2,2]]){
   const r=q.sub(x,z,a)
   rack(r,3.919,l,k%2?[...fibers].reverse():fibers,k,0xaa7d46,k===2?1.962:1.791)
   r.box(0,2.014,0,3.962,.081,.59,cream,M.MAPLE)
   r.box(0,1.958,.224,3.973,.023,.034,glow,M.GLOW)
   if(l===2)for(let i=0;i<5;i++){
    const f=r.sub(1.572-i*.76,0,.036,2.057)
    if(i%3===1)handbag(f,fibers[i],l,1.216)
    else shoe(f,fibers[i+2],l,1.122,false)
   }
  }
  desk(q.sub(3.317,-8.967),l,2.372,.837,plank,M.MAPLE,cream)
  leafPot(q.sub(2.611,-9.012,0,.948),l,.624,0xece4d6,true)
  shelves(q.sub(2.163,-12.192),l,3.891,0)
  shelves(q.sub(5.714,-12.194),l,2.06,1)
  q.box(6.116,.235,-7.193,.998,.47,.634,0xb1a397,M.FABRIC)
 }
}
