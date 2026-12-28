// Lane 30 enters between 425 University and the small parking wing to
// its north. Reconstruct the vehicle opening and service return in place
// of the scanner's flat 5 m wall. All doors on the lane stay shut.
import {M,pi,rng,sin,cos,ceil} from './palette.js'
import {sign} from './atlas.js'
import {unit} from './mesh.js'
import {wall,openings,sides,grille} from './eastMasonry.js'
import {silver,iron,paper} from './millwork.js'
import {fins,alloy,smoke} from './kiplingGlass.js'
import {W,D,core,floors} from './university429Plan.js'

const ash=0x94938a,white=0xd9d2c4,caramel=0xdcc7ac
function garage(q,l){
 const h=q.h-q.s
 q.front(0,q.s+h*.5,0,q.w,h,0x3c4140,M.METAL)
 q.box(0,q.s+.051,.044,q.w,.098,.118,iron,M.METAL)
 for(let s of sides)q.box(s*(q.w*.5-.039),q.s+h*.5,.027,.081,h,.163,smoke,M.METAL)
 if(!l)return
 for(let i=0,n=l===2?32:16;i<n;i++){
  const x=0,y=q.s+h*(i+.5)/n
  q.front(x,y,.009,q.w-.082,h/n-.013,0x595e5d,M.METAL)
  q.front(x,y+.021,.012,q.w-.087,.008,0x828785,M.METAL)
 }
 q.box(0,q.h-.04,.187,q.w+.027,.112,.392,ash,M.METAL)
 q.front(0,q.h-.054,.384,q.w-.042,.044,0x5f615b)
 for(let i=-6;i<7;i+=2){
  let x=i*.349
  q.front(x,q.h-.054,.386,.113,.044,0xe4b140)
 }
}
function fire(q,l,number){
 q.front(0,(q.s+q.h)/2,0,q.w,q.h-q.s,0x4d504d,M.METAL)
 const n=q.w>1.64?2:1,w=q.w/n
 for(let i=0;i<n;i++){
  const v=q.sub(w*(i+.5)-q.w*.5,.012)
  v.front(0,1.349,0,w-.051,2.333,i===0?0x838682:0x7b807e,M.METAL)
  v.front(0,.246,.003,w-.061,.113,alloy,M.METAL)
  if(!l)continue
  grille(v,0,2.069,.024,w-.228,.513,0x676f6b,l)
  let x=(i?-1:1)*(w/2-.137)
  v.disk(x,1.133,.026,.052,.052,iron,M.METAL,9)
  v.pipe([x,1.133,.019],[x,1.133,.083],.019,silver,M.CHROME)
  v.pipe([x,1.133,.081],[x+(i?.122:-.122),1.133,.081],.017,silver,M.CHROME)
  if(number&&!i){
   v.front(0,1.563,.024,.295,.179,paper)
   sign(v,0,1.57,.026,.237,.096,number,iron,'Sans',600,4)
  }
 }
}
function wallPack(q,l,x,y){
 q.box(x,y,.111,.286,.153,.241,smoke,M.METAL)
 if(!l)return
 q.box(x,y-.088,.114,.252,.059,.199,0xead9b8,M.GLOW)
 q.box(x,y+.083,.127,.317,.046,.263,0x585c54,M.METAL)
}
function meters(q,l){
 if(!l)return
 grille(q,0,2.711,.016,2.441,.991,0x77776f,l)
 q.box(0,1.396,.087,1.984,1.123,.192,0x898b84,M.METAL)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.489
  q.box(x,1.383,.172,.463,1.072,.053,i%2?0x9e9e97:0x999991,M.METAL)
  q.front(x,1.131,.203,.163,.033,iron)
  q.pole(x-.141,.126,.124,.733,.031,alloy,M.METAL)
  if(l!==2)continue
  q.pipe([x,1.586,.185],[x,1.586,.272],.111,smoke,M.METAL,.106,11)
  q.disk(x,1.586,.279,.096,.096,0xafbcb1,M.GLASS,11)
  q.front(x,1.591,.282,.097,.044,0x494845)
  q.front(x,1.279,.207,.166,.061,0xcdac52)
  q.pole(x,.125,.111,.744,.017,ash,M.METAL)
 }
}
function trellis(v,l){
 // Irrigation and the cable run for a young vine. A full green wall
 // would cover the meters and obscure the recessed service doors.
 if(!l)return
 const R=rng(425.9)
 v.box(0,.337,.143,2.432,.418,.341,ash,M.METAL,15)
 v.flat(0,.537,.146,2.394,.289,0x4f4836,M.SOIL)
 v.box(0,.544,.304,2.474,.038,.033,alloy,M.METAL)
 for(let y of [.481,1.534,2.587,3.644])v.box(0,y,.083,2.25,.028,.037,smoke,M.METAL)
 for(let i=-3;i<=3;i++){
  const x=i*.363
  v.pole(x,.094,.536,3.103,.009,alloy,M.CHROME,.009,4,false)
  if(l===2&&i%2){
   let last=[x,.523,.131]
   for(let j=0,n=ceil(R.b(4,13));j<n;j++){
    let a=x+R.b(-.061,.075),b=.748+j*.195
    v.pipe(last,[a,b,.14],.011,0x4d562f,M.BARK,.006,4,false)
    for(let k=0;k<4;k++){
     let A=v.a+R.b(-.68,.65)
     v.b.spray(v.p(a+R.b(-.113,.114),b-R.b(0,.195),R.b(.142,.227)),A,R.b(-.3,.281),.214,.192,R.b(-2,2),
      R.pick([0x5c7133,0x626f33,0x354827,0x667237]),M.SHRUB,unit(-sin(A),.218,cos(A)),.916)
    }
    last=[a,b,.137]
   }
  }
 }
}
export function service429(f,l){
 const b=f.sub(core,-D,pi),w=core-.36
 const [equipment,rollup]=openings(b,w,0,4.572,caramel,M.LIMESTONE,[
  [9.836,12.366,.136,2.613,.162],[20.375,25.794,.129,3.091,.254]
 ])
 fire(equipment,l)
 garage(rollup,l)
 const v=b.sub(18.842,0)
 v.front(0,1.364,.004,1.38,2.524,0x656863,M.METAL)
 const q=v.sub(0,.017)
 q.w=1.243;q.s=.143;q.h=2.566
 fire(q,l,'425')
 wallPack(b,l,11.095,3.162)
 wallPack(b,l,18.83,3.182)
 meters(b.sub(4.303,0),l)
 trellis(b.sub(7.925,0),l)
 if(l){
  for(let x of [1.314,15.337]){
   b.pole(x,.106,.131,4.473,.056,alloy,M.METAL,.057,7)
   for(let y of [.693,2.637,4.018])b.box(x,y,.09,.184,.034,.178,smoke,M.METAL)
  }
  for(let x of [13.71,14.475,16.27,17.067])b.box(x,1.333,.081,.661,1.705,.194,ash,M.METAL)
  b.front(19.916,1.743,.01,.459,.678,paper)
  sign(b,19.916,1.885,.012,.408,.117,'NO',0xa83526,'Sans',750,2)
  sign(b,19.916,1.771,.012,.428,.089,'PARKING',0xa83526,'Sans',710,3)
  b.box(19.924,1.166,.058,.21,.316,.086,iron,M.METAL)
  if(l===2)for(let j=0;j<12;j++)b.front(19.919+(j%3-1)*.041,1.211-Math.floor(j/3)*.035,.104,.033,.023,silver,M.METAL)
 }
 const bays=[[.698,3.167],[3.94,5.715],[6.462,8.433],[10.028,12.108],[13.531,15.844],[17.127,18.94],[19.633,21.617],[22.63,24.948]]
 for(let q of openings(b,w,4.572,floors[2],caramel,M.LIMESTONE,bays.map(a=>[...a,5.073,7.535,.164])))
  fins(q,l,2,false,6.986)
 for(let x of [9.51,12.734]){
  b.box(x,4.139,.074,.471,8.126,.172,white,M.LIMESTONE)
  b.front(x,4.141,.164,.357,8.011,0xd5c8b8,M.STONE)
 }
 const z=D-.978
 const corner=f.sub(W,-z,pi)
 const [d]=openings(corner,W-core,0,8.23,white,M.LIMESTONE,[
  [.79,2.981,.171,2.623,.142]
 ])
 fire(d,l,'450')
 wallPack(corner,l,1.915,2.982)
 grille(corner,1.891,5.644,.017,2.224,1.013,ash,l)
 wall(f.sub(core,-z,-pi/2),0,.978,0,8.23,white,M.LIMESTONE)
 wall(f.sub(.36,-D,pi/2),0,D-27.42,0,8.23,0xc3b09b,M.STUCCO)
}
