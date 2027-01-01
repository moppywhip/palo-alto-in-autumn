// The projecting white fins of 550 South California cast individual
// shadows onto the dark bronze windows. The lower walls step back a
// second time, leaving the entrance doors inside the drip line.
import {M,pi,rng} from './palette.js'
import {verge550} from './calYaleSouthVerge.js'
import {gums} from './calYaleSouthGums.js'
import {sign} from './atlas.js'
import {room,entry,glazing} from './display.js'
import {ash,apron,site,solids} from './calAshPlan.js'
import {units,shutter,service,sash,aluminum,ink} from './calAshMasonry.js'
import {station,panels,planter,bench} from './calYaleDesk.js'
import {tarmac,lot,row,access,stripedLot,hedge,bed,lip} from './calYaleLots.js'

const chalk=0xe3ded1,stone=0xc9c0b0,bark=0x66564c,bronze=0x342e2c,blue=0x283744
const W=39.526,D=19.941,h=11.438,T=3.393
const building=f=>f.sub(-290.914,-20.403,.01254)
const glassLine=.923,groundLine=1.206
const lotCars=lot(
 row(-266.517,-17.953,0,-3.138,pi,[[2,1],0,0,[3,2],[1,14],[3,0]],5.057),
 row(-254.245,-18.512,0,-3.258,0,[0,[8,14],0,0,[1,4],[0,7],0,[4,12]],5.075),
 row(-306.569,-34.633,3.396,.013,.921,[[3,8],0,[6,11],[2,1],0,[1,7],[10,13],[4,4],0]),
 row(-305.584,-42.429,3.485,.031,-.921,[0,0,[3,12],0,[1,5],0,[0,1],[2,4],0])
)
const yard=apron()
yard.slab(-310.682,-251.552,-45.459,-30.079,0x625f5e,M.ROAD,tarmac)
yard.slab(-271.817,-251.185,-30.086,-10.353,0x6e6862,M.ROAD,tarmac+.001)
// The mouth is west of the aisle. Keep the walk behind the dip
// level, then angle the apron between the curb returns.
yard.put(ash(null),[-268.138,-7.504,-260.297,-7.375,-257.219,-10.358,
 -266.926,-10.358],.15,0xbcb0a1,M.CONCRETE)
yard.put(ash(null),[-311.804,-40.568,-311.792,-35.965,-310.664,-35.403,
 -310.664,-41.285],.148,0xbfb5a3,M.CONCRETE)
yard.slab(-270.339,-269.529,-29.227,-14.791,0xbab09d,M.CONCRETE,.159)
yard.slab(-309.01,-273.052,-32.022,-29.06,0xb7a997,M.CONCRETE,.155)
yard.slab(-310.834,-270.715,-11.682,-9.732,0xbeb29c,M.CONCRETE,.152)
yard.slab(-293.642,-288.318,-11.919,-8.812,0xc4baaa,M.TRAVERTINE,.165)
yard.slab(-272.759,-268.989,-26.563,-21.763,0xc3b7a4,M.CONCRETE,.161)
bed(yard,-310.508,-293.843,-11.786,-9.663)
bed(yard,-288.24,-267.462,-11.627,-9.888)
bed(yard,-257.207,-251.238,-15.497,-9.817)
bed(yard,-270.911,-269.901,-21.509,-12.199)
bed(yard,-271.852,-269.069,-44.975,-41.038)
bed(yard,-271.852,-269.069,-36.191,-32.336)
bed(yard,-310.433,-288.205,-46.633,-45.346)
bed(yard,-287.532,-273.148,-47.842,-45.079)
bed(yard,-310.719,-309.128,-35.219,-31.422)
bed(yard,-310.977,-309.38,-30.927,-11.79)
function paving(f,l,g){
 gums(f,l,g)
 verge550(f,l,g)
 const strip=(x,z,X,Z,w,h)=>hedge(f,g,l,x,z,X,Z,w,h)
 strip(-310.171,-10.807,-294.618,-10.688,1.067,.543)
 strip(-287.772,-10.665,-268.21,-10.486,1.036,.576)
 strip(-256.457,-10.833,-252.311,-13.747,1.606,.891)
 strip(-270.434,-21.228,-270.498,-12.748,.778,.874)
 strip(-270.429,-44.417,-270.517,-41.756,1.288,1.337)
 strip(-270.529,-35.662,-270.548,-33.206,1.288,1.337)
 strip(-309.776,-46.044,-289.082,-45.935,.911,.971)
 strip(-286.873,-46.513,-274.044,-46.39,1.393,1.047)
 for(let [x,z]of [[-307.443,-10.881],[-301.346,-10.791],[-296.205,-10.763],[-286.049,-10.659],[-280.741,-10.75],[-274.557,-10.673]]){
  strip(x,z,x+.133,z+.033,.926,1.742)
 }
 for(let E of [[-310.506,-9.694,-293.837,-9.676],[-288.205,-9.864,-267.496,-9.858],
  [-267.468,-9.88,-267.432,-11.901,.191],[-257.188,-9.833,-257.22,-15.537],
  [-269.935,-21.522,-269.899,-12.186],[-269.068,-44.944,-269.114,-41.046],[-269.112,-36.194,-269.098,-32.346],
  [-310.424,-45.298,-288.182,-45.344],[-287.594,-45.083,-273.155,-45.099]])
  lip(f,g,l,...E)
 if(g){lotCars.block(g);return}
 lotCars.mark(f,l)
 if(l){
  const gravel=(a,b)=>f.flat((a+b)/2,.202,-10.044,b-a,.409,0xaba99c,M.PEBBLE)
  gravel(-310.412,-293.883)
  gravel(-288.224,-267.771)
  access(f.sub(-267.119,-24.256,pi))
  stripedLot(f.sub(-267.279,-21.083),l,5.012,2.161)
 }
}
function fin(q,l,x,b,t){
 // Each sunscreen tapers away from the wall to a shallow blade.
 const p=(s,i)=>q.p(x+s*(i===1||i===2?.073:.099),[b,b,t,t][i],[.03,.693,.897,.036][i])
 const A=p(-1,0),B=p(-1,1),C=p(-1,2),D=p(-1,3)
 const E=p(1,0),F=p(1,1),G=p(1,2),H=p(1,3)
 q.b.quad(B,F,G,C,chalk,M.STUCCO)
 if(l){
  q.b.quad(A,B,C,D,stone,M.STUCCO)
  q.b.quad(F,E,H,G,stone,M.STUCCO)
 }
}
function upper(q,l,w,n,y,t,seed){
 const step=w/n,rand=rng(seed)
 const shades=[0x333d43,0x2e3d46,0x44433f,0x354653,0x33424b]
 const r=q.sub(0,-glassLine)
 r.front(0,(y+t)/2,-.086,w,t-y+.044,blue,M.WINDOW)
 for(let i=0;i<n;i++){
  const u=(i+.5)*step-w/2,h=t-y
  r.front(u,(y+t)/2,-.078,step-.079,h,rand.pick(shades),M.WINDOW)
  if(l){
   r.box(u,(y+t)/2,-.034,.044,h,.102,bronze,M.METAL,13)
   if(rand()<.427){
    const height=h*rand.b(.157,.96)
    r.front(u,t-height/2,-.031,step-.157,height,rand.pick([0x978c7e,0xbcb3a3,0xac9e8d]),M.BLINDS)
   }
  }
  fin(r,l,u-step*.5,y,t)
 }
 fin(r,l,w/2,y,t)
}
function lower(q,l,w,n,entrance=false,offer=false){
 const r=q.sub(0,-groundLine),step=w/n,half=w/2
 for(let i=0;i<=n;i++){
  const x=i*step-half
  if(entrance&&i===n/2)continue
  r.box(x,1.718,.158,.59,3.355,.721,chalk,M.STUCCO,13)
  if(l)r.box(x,1.717,.509,.118,3.351,.352,0xd4d0c4,M.STUCCO,13)
 }
 for(let i=0;i<n;i++){
  const x=(i+.5)*step-half
  if(entrance&&Math.abs(i+.5-n/2)<1)continue
  const u=r.sub(x,0)
  if(l&&offer&&(i===n/2-2||i===n/2+1||i===n-2)){
   glazing(u,0,step-.454,.239,T,2,bronze,l,-.068,2.643,.066,.733)
   // Pull back the short return at the glazed corner. Its walls
   // abut the California display without crossing through it.
   const v=u.sub(0,-.134),corner=n===6&&i===1
   room(v,step-.102,T-.046,corner?2.316:5.375,0xd8d2c5,0x897c73,0xe2dacf)
   station(v.sub(.107,corner?-1.148:-2.413,pi-.137),l,1.774,0x544a42)
   if(!corner)panels(v,l,0,-2.962,1,1,3.227)
   panels(v,l,0,-.883,1,1,3.225)
  }else{
   u.front(0,1.755,-.076,step-.335,3.294,i%3?0x263845:0x3e3e39,M.WINDOW)
   if(l){
    u.box(0,1.736,-.042,.053,3.301,.127,bronze,M.METAL,13)
    u.box(0,2.651,.031,step-.492,.052,.109,bronze,M.METAL,45)
    if(i%4===2)u.front(-.043,2.031,-.018,step-.593,2.526,0x878273,M.BLINDS)
   }
  }
 }
 if(entrance){
  const v=r.sub(0,-.398)
  if(l){
   for(let s of [-1,1]){
    const side=(step-1.511)
    glazing(v,s*(1.177+side/2),side,.177,3.289,1,bronze,l,0,2.49,.067,.624)
   }
   entry(v,0,0,2.183,3.291,bronze,l,'550',true,2.486,.169,true)
   const hall=v.sub(0,-.229)
   room(hall,2*step-.193,3.311,6.832,0xe3dfd2,0xa79d8d,0xf0e5d1)
   hall.front(0,1.721,-6.79,4.309,3.148,0x8c725d,M.PLANK)
   hall.box(0,1.304,-6.608,1.642,2.354,.101,aluminum,M.METAL,29)
   hall.front(0,1.305,-6.555,.042,2.341,sash,M.METAL)
   hall.front(0,2.676,-6.556,.459,.153,ink,M.METAL)
   bench(hall.sub(-1.941,-3.344,-pi/2),l,0x626764)
   for(let z of [-1.221,-3.373,-5.465])panels(hall,l,0,z,2.417,2,3.182)
   planter(hall.sub(1.844,-1.631),l,0xc49768)
   v.box(0,.171,.382,2.231,.033,.734,0x79746e,M.MATTE,31)
  }else v.front(0,1.671,0,2*step-.218,3.273,0x223039,M.WINDOW)
  sign(q,0,3.913,.059,1.192,.489,'550',bronze,'Sans',620,8,false,true)
 }
}
function draw(f,l){
 const q=building(f),cut=.98,wall=D/2-cut
 q.box(0,.017,0,W-1.96,.277,D-1.941,stone,M.CONCRETE,31)
 for(let [y,b]of [[T,4.392],[6.921,7.849],[10.537,h]]){
  q.box(0,(b+y)/2,0,W,b-y,D,chalk,M.STUCCO,63)
  q.box(0,y+.038,0,W+.052,.071,D+.071,stone,M.METAL,13)
 }
 for(let [r,w,n,e,o]of [
  [q.sub(0,D/2),W-2.448,14,true,true],[q.sub(0,-D/2,pi),W-2.448,14,false,false],
  [q.sub(W/2,0,-pi/2),D-2.448,6,true,true],[q.sub(-W/2,0,pi/2),D-2.448,6,false,true]
 ]){
  lower(r,l,w,n,e,o)
  upper(r,l,w+.526,n*2,4.377,6.947,n+((r.a*768)|0))
  upper(r,l,w+.526,n*2,7.821,10.574,n+((r.a*637)|0))
 }
 q.flat(0,h+.007,0,W-.355,D-.35,0xb9b5a8,M.ROOF)
 q.box(2.864,12.472,-.614,13.844,2.462,14.712,0xccc0a7,M.STUCCO,31)
 q.box(2.865,13.723,-.626,13.977,.194,14.907,0xb9b6ab,M.METAL,31)
 q.flat(2.872,13.825,-.629,13.487,14.438,0x8e887f,M.ROOF)
 units(q,l,13.812,[[8.256,.817,2.204,4.983,.493],[-2.213,-3.243,2.116,3.336,.356],
  [3.23,4.512,4.732,1.718,.184],[1.712,-1.96,2.42,3.638,.13]])
 if(l){
  const mechanical=q.sub(2.874,6.824)
  for(let x of [-4.566,-2.033,3.682])shutter(mechanical,l,x,12.689,.005,2.059,1.302,bark)
  service(mechanical.sub(0,0,0,h+.012),l,.665,-.035,bark)
 }
 paving(f,l)
}
function walls(f,g){
 const q=building(f)
 solids(g,q,[[-W/2+groundLine-.289,W/2-groundLine+.296,-D/2+groundLine-.302,D/2-groundLine+.297]])
 paving(f,0,g)
}
export const office550={...site(44343,draw,walls,yard),extra:lotCars.add}
