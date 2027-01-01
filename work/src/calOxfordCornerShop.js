// In the October 2025 view the old corner retail space is between
// tenants. White sheets cover the lower panes and a lighter rectangle
// is all that remains of the sign in the center of the blue canvas.
import {M,cos,sin,tint} from './palette.js'
import {pic,textFit} from './atlas.js'
import {glazing,room,entry} from './display.js'
import {canopy,entryCheeks} from './calOxfordWestCanvas.js'
import {tiledReturn} from './calOxfordCornerTile.js'
import {block,lid,cuts,face,elbow,front,chamfer,bronze,ink,cream,chalk,ledge} from './calOxfordWestPlan.js'

const blue=0x195a9b,brick=0xcab28d,paper=0xd5d8cf,stone=0x938577
function notice(){
 return pic('2098 Premier window card',188,118,(c,w,h)=>{
  c.fillStyle='#f3f1ed'
  c.fillRect(0,0,w,h)
  c.fillStyle='#303e47';c.fillRect(9,10,w-18,26)
  textFit(c,'FOR LEASE',94,23,127,16,'Helvetica Neue',700,'#fff',6)
  textFit(c,'2098 EL CAMINO REAL',94,54,162,15,'Helvetica Neue',600,'#283844')
  textFit(c,'RETAIL',94,73,77,9,'Helvetica Neue',500,'#3d494c',5)
  c.fillStyle='#97735b';c.fillRect(51,86,86,1.4)
  textFit(c,'PREMIER',94,100,76,12,'Times New Roman',500,'#413a36',6)
 })
}
function showcase(q,l,a,b,n,card){
 const w=b-a,x=(a+b)/2,pitch=w/n
 glazing(q,x,w,.519,3.191,n,bronze,l,0,0,.069,.296)
 q.box(x,.254,-.109,w+.128,.528,.319,brick,M.BRICK,29)
 q.box(x,.489,.051,w+.138,.072,.116,stone,M.CONCRETE,61)
 for(let j=0;j<n;j++){
  const u=a+(j+.5)*pitch,H=2.132+.023*sin(5*j+u)
  const c=tint(paper,1+.02*cos(j+u))
  q.front(u,(H+.47)/2,-.047,pitch-.028,H-.47,c,M.MATTE)
  if(!l)continue
  q.front(u,H-.006,-.042,pitch-.042,.016,0xe7e9dc,M.MATTE)
  for(let k of [-1,1]){
   q.front(u+k*.337*pitch,H-.016,-.038,.123,.039,0xccbea1,M.MATTE)
   q.front(u+k*.391*pitch,.691,-.04,.029,.192,0xcfccb9,M.MATTE)
  }
  if(j===card)q.front(u,H+.163,-.028,.586,.372,chalk,M.SIGN,notice())
  if(l===2){
   q.front(u,.938,-.039,pitch-.061,.006,0xbcc2bf,M.MATTE)
   q.front(u+.033,1.266,-.043,.009,H-1.211,0xcccfc6,M.MATTE)
  }
 }
}
function signShadow(q,l){
 q.front(1.27,3.874,1.554,3.738,.513,0x4a78a5,M.FABRIC)
 if(!l)return
 for(let x of [-.507,1.331,3.06])for(let h of [3.665,4.094]){
  q.disk(x,h,1.559,.017,.017,0x183d6b,M.MATTE,6)
 }
 // Two darker runoff lines streak the lower part of the valance.
 for(let x of [-5.91,-3.437,.013,2.879,4.128])
  q.front(x,3.387,1.552,.042,.283,0x1a5590,M.FABRIC)
}
function vacant(q,l){
 const e=q.len/2
 // A real setback leaves the corner glass visible obliquely.
 room(q,q.len-.264,3.272,7.362,0xad9e89,0x8d8271,0xcbbca6,.15)
 for(const z of [-1.426,-3.831,-6.208]){
  q.box(0,3.139,z,q.len-.369,.079,.056,0x786e61,M.METAL)
  if(l)for(let i=-2;i<=2;i++){
   q.pole(3.117*i,z,3.008,.143,.069,0x454038,M.METAL,.077,7)
   q.pole(3.117*i,z,3.005,.016,.046,0xa3957d,M.MATTE,.05,6)
  }
 }
 for(const s of [-1,1]){
  q.box(s*(e-.219),1.747,-.193,.429,3.562,.445,brick,M.BRICK,13)
  q.box(s*1.262,1.602,-.115,.29,3.193,.314,brick,M.BRICK,13)
 }
 showcase(q,l,-e+.447,-1.446,4,2)
 showcase(q,l,1.446,e-.449,4,1)
 entryCheeks(q,l,0,2.246,.905,3.19,brick,M.BRICK)
 entry(q,0,-.904,2.113,3.189,bronze,l,'2098',true,2.481,ledge)
 for(const s of [-1,1])
  q.front(s*.529,1.294,-.971,.978,1.819,0xced1cc,M.MATTE)
 if(l)q.front(.534,1.716,-.849,.44,.289,chalk,M.SIGN,notice())
 // The header masks the low incline tucked behind the parapet.
 q.box(0,5.014,-.151,q.len-.008,3.732,.31,0xe2d3bf,M.STUCCO,7)
 q.box(0,6.894,-.147,q.len-.009,.106,.461,cream,M.CONCRETE,61)
 q.front(0,6.795,.042,q.len-.073,.062,0xb8a893,M.STUCCO)
 for(let i=1;i<7;i++){
  const x=q.len*(i/7-.5)
  q.front(x,6.017,.011,.028,1.476,0xb9a692,M.STUCCO)
 }
}
export function cornerShop(f,l,g){
 tiledReturn(f,l,g)
 if(g)return block(g,f,0,0,2.235,.89)
 const q=front(f,0),r=chamfer(f)
 lid(f,l,0)
 vacant(q,l)
 r.box(0,3.426,-.091,r.len,6.897,.211,cream,M.STUCCO,15)
 r.box(0,6.893,-.086,r.len+.06,.123,.311,chalk,M.CONCRETE,61)
 // Brick just around the return is visible below the canopy.
 r.box(.065,1.572,.036,r.len-.127,3.204,.056,brick,M.BRICK,13)
 const end=face(cuts[1]+.049)
 canopy(f,l,[[-155.632,-318.686],elbow,face(cuts[0]),end],3.126,4.388,.921,1.547,blue)
 signShadow(q,l)
 if(!l)return
 for(let x of [-6.43,-3.62,0,3.62,6.43]){
  q.pole(x,.779,3.089,.04,.101,ink,M.METAL,.104,9)
  q.pole(x,.779,3.085,.013,.081,0xf9e8c5,M.MATTE,.089,8)
 }
}
