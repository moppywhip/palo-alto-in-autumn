// Lincoln toward Webster. A fieldstone boundary and a porch with a
// skylight and balcony. Both approaches share their gate geometry with
// the collision map.
import {unit} from './mesh.js'
import {M,pi,sin,cos,tint} from './palette.js'
import {dividedLight as light,doorLight,wood,frontWalk,squarePost,fascia} from './porchFrame.js'
import {sash,pediment,spindles,skirt} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {sign} from './atlas.js'

const cream=0xf1ecdf,linen=0xdcd7ca,drift=0xaca292,grey=0x878579
const ink=0x292a26,woodland=0x405a28,olive=0x657839,cedar=0x624130,clay=0xab5d43
const dark=0x383631,ecru=0xd2c9b4,plum=0x722543,glass=0x768583,stone=0x9b8669
export const easternLincoln={
 51036:{side:M.CLAP,color:0xcfc8b7,trim:cream,shingles:0x75675d,lap:.148,
  base:.749,ceiling:2.864,foundation:0x915338,plinth:M.BRICK,inset:[.241,1.94,.182],
  deck:linen,panes:-2,step:[1.085,1.794,4,.322],landing:1.124,treads:clay,stepMaterial:M.BRICK,
  walk:0xb6694e,walkMaterial:M.BRICKWALK,sideLights:{1:false,2:false,5:false,0:false},
  court:[-13.635,9.374,16.503,-7.769],detail:fieldstone},
 51042:{side:M.CLAP,color:0xd7d0c3,trim:linen,shingles:0x615b55,casing:dark,panes:0,lap:.194,
  base:.537,ceiling:3.349,foundation:grey,sideLights:{1:false,7:false},
  streetDrive:[-7.861,18.79,2.601],tree:[651.5,833.5,655.14,832.92],detail:veranda}
}

// Mortar core with irregular cobbles. The tapered faces meet at a
// shallow bevel so each stone catches a little of the low evening sun.
function rocks(f,lo,hi,z,l,nav,r){
 const w=hi-lo,x=(lo+hi)/2,y=.957
 if(nav){nav.rect(f,x,z,w,.345);return}
 f.box(x,.551,z,w,.912,.265,0x5e5146,M.CUT_STONE)
 if(!l)return
 const stones=[0x96785f,0xaba292,0xb9946e,0xb1977e,0x866e54,0x7d7361,0xc7ad88]
 const rows=l===2?4:3
 for(let row=0;row<rows;row++){
  const q=y/rows
  let a=lo
  while(hi-a>.038){
   const d=hi-a<.49?hi-a:r.b(.195,.438),c=tint(r.pick(stones),r.b(.862,1.121))
   const X=a+d*.5,Y=.117+(row+.492)*q+r.b(-.013,.012)
   const front=.172+r.b(.008,.047)
   // Triangles in each bevel share normals, and the bedding crosses
   // the entire block. The back of the top course is visible over the
   // mortar from the sidewalk, too.
   const points=[]
   for(let j=0;j<8;j++){
    const t=j*pi/4+r.b(-.163,.162),u=cos(t),v=sin(t)
    const ease=x=>Math.sign(x)*Math.pow(Math.abs(x),.665)
    points.push([.483*ease(u)*d,.485*ease(v)*q,u,v])
   }
   const b=f.b
   for(let s of [-1,1]){
    const corner=(x,y,t,u,v,h)=>{
     const p=f.p(X+x,Y+y,z+t*s)
     return b.vert(p,unit(f.u*u-f.v*h*s,v,f.v*u+f.u*h*s),c,M.CUT_STONE,X+x,Y+y)
    }
    b.space(17,72)
    const centre=corner(0,0,front,0,0,1)
    for(let [x0,y0,u,v] of points){
     corner(x0*.74,y0*.713,front-.013,u*.279,v*.228,1)
     corner(x0,y0,.12,u,v,.299)
    }
    for(let j=0;j<8;j++){
     const L=centre+1+2*j,R=centre+1+2*((j+s+8)%8)
     b.idx(centre,L,R)
     b.idx(L,L+1,R+1)
     b.idx(L,R+1,R)
    }
   }
   if(row===rows-1){
    // Continue the uppermost stones across the full wall thickness.
    for(let j=0;j<4;j++){
     const [u,v]=points[j],[U,V]=points[j+1]
     f.b.quad(f.p(X+U,Y+V,z+.12),f.p(X+u,Y+v,z+.12),
      f.p(X+u,Y+v,z-.12),f.p(X+U,Y+V,z-.12),c,M.CUT_STONE)
    }
   }
   a+=d
  }
 }
}

function fieldstone({f,rear},o,l,nav,r){
 const x=1.085,z=15.832
 rocks(f,-9.62,-.894,z,l,nav,r)
 rocks(f,3.061,9.513,z,l,nav,r)
 for(let s of [-1,1]){
  const X=x+s*1.881
  if(nav){
   nav.rect(f,X,z-.921,.203,2.146)
   continue
  }
  wood(f,X,.679,z,.227,1.239,.236,cedar)
  wood(f,X,1.284,z,.266,.118,.279,tint(cedar,1.291))
  const q=f.sub(X,z-.984,pi/2)
  for(let y of [.389,1.103])wood(q,0,y,0,1.739,.077,.09,cedar)
  for(let j=0;j<14;j++)wood(q,.122*(j-6.5),.687,-s*.061,.119,1.075,.054,tint(cedar,r.b(.832,1.183)))
  q.beam([-.819,.31,0],[.814,1.108,0],.068,.062,cedar,M.PLANK)
 }
 clipped(f,l,nav,[[8.191,1.726,8.067,13.821,1.787,1.302],[-8.929,4.182,-7.021,12.395,.638,1.006]],woodland)
 if(nav){
  nav.rect(f,x,.558,2.114,1.146)
  nav.post(f,-2.877,6.94,.126)
  nav.post(f,5.118,12.071,.158)
  return
 }
 // A front door with a narrow glazed strip on each side. The little
 // gable has a white horizontal return across the underside.
 doorLight(rear,x,o.base,0x222523,cream,l,0)
 for(let s of [-1,1]){
  sash(rear,x+s*.679,1.844,.084,.229,1.937,1,cream,l,0,0x4c534e,false)
  wood(rear,x+s*.207,1.94,.179,.372,1.429,.062,0x1b1e1d)
  squarePost(f,x+s*.886,1.082,.747,2.929,.152,cream,l)
 }
 f.box(x,.37,.552,2.166,.717,1.122,clay,M.BRICK)
 wood(f,x,.718,.56,2.214,.094,1.218,linen)
 f.box(x,2.955,.635,2.223,.131,1.423,cream,M.PLANK)
 pediment(f,x,3.077,1.414,2.593,.663,1.677,cream,linen,o.shingles,l)
 for(let X of [-4.185,-1.568,3.816]){
  light(f,X,1.844,1.349,1.811,2,-2,cream,l)
  light(f,X,4.23,.927,1.419,1,-3,cream,l)
 }
 light(f,x,4.383,.969,1.046,1,-3,cream,l)
 const side=f.sub(-7.115,-2.99),end=f.sub(-8.581,-5.328,pi/2),far=f.sub(6.958,-3.34)
 light(side,0,1.924,2.345,1.16,2,0,cream,l)
 light(side,.133,3.111,1.583,.514,2,-3,cream,l)
 for(let j of [-1.376,0,1.376])light(end,j,1.866,1.167,1.185,1,0,cream,l)
 light(far,0,2.083,1.517,1.551,2,1,cream,l)
 f.box(-.558,6.861,-4.183,.483,2.606,.671,clay,M.BRICK)
 f.box(-.56,8.072,-4.187,.559,.163,.767,0x854539,M.BRICK)
 if(!l)return
 fascia(f,.281,10.927,5.12,linen,l)
 fascia(f,-7.129,3.049,3.665,cream,l)
 f.flat(x,.147,15.461,3.911,2.061,clay,M.BRICKWALK)
 for(let s of [-1,1]){
  downspout(f,s*5.547,.061,s===1?5.062:3.021,drift,l)
  sconce(f,x+s*1.363,2.201,.032,l)
  pots(f,x+s*1.394,1.717,r,l,.787,0xbe7345)
 }
 sign(f,x+1.167,1.726,.076,.412,.124,'539',ink,'Serif',590,1)
 gardenTree(f,-2.877,6.94,6.859,3.113,0x666937,53931,l)
 gardenTree(f,5.118,12.071,7.756,2.632,0x9b6518,53932,l)
 for(let j=0;j<38;j++){
  let X=r.b(-8.479,7.842)
  if(Math.abs(X-x)<1.663)continue
  bush(f,X,.133,r.b(1.621,14.312),r.b(.492,1.059),r.b(.391,1.513),j%3?woodland:olive,r,l,j%5===1?plum:0)
 }
}

// A divided half-round transom opens onto the tiny rail. Four tall
// panes on the ground floor turn the corner to the side entry.
function veranda({f},o,l,nav,r){
 const side=f.sub(-4.816,-1.577,pi/2)
 const walk={...o,step:[0,1.53,2,.327],depth:2.35,treads:0x9e8d7d,curved:true}
 frontWalk(side,walk,l,nav)
 clipped(f,l,nav,[[4.573,1.793,4.259,4.262,.939,.787]],woodland)
 if(nav)return
 const c=1.196
 doorLight(side,0,.537,0x704e3a,linen,l,1)
 sash(f,c,2.027,.061,1.912,1.37,2,dark,l,0,glass,false)
 const glassDoor=f.sub(c,.059)
 sash(glassDoor,0,4.747,.04,2.075,2.016,2,linen,l,0,glass,false)
 glassDoor.disk(0,5.736,.063,1.094,.962,glass,M.WINDOW,32)
 glassDoor.ring(0,5.736,.128,1.049,.952,.113,linen,M.PLANK,24)
 for(let j=1;j<=5;j++){
  const a=pi*j/6
  glassDoor.beam([0,5.736,.14],[1.053*cos(a),5.736+.949*sin(a),.139],.038,.033,linen,M.PLANK)
 }
 wood(glassDoor,0,5.737,.174,2.203,.103,.127,linen)
 for(let s of [-1,1])wood(glassDoor,s*1.041,4.759,.177,.126,2.069,.131,linen)
 wood(f,c,3.646,.259,2.322,.153,.552,ecru)
 spindles(f,c,.49,3.728,2.227,1.006,linen,l,false)
 for(let s of [-1,1])wood(f,c+s*1.038,4.226,.279,.089,.992,.405,cream)
 for(let j=0;j<4;j++){
  const u=-4.391+j*1.004
  sash(f,u,2.049,.06,.853,2.219,1,drift,l,1,glass,false)
  wood(f,u-.488,1.997,.166,.073,2.541,.106,cream)
 }
 // The left pair is one storey back above the low porch roof.
 const upper=f.sub(-2.834,-1.783)
 for(let x of [-.973,.929])sash(upper,x,5.159,.049,.797,1.432,1,dark,l,0,glass,false)
 skirt(f,-2.791,4.562,3.471,.314,-1.897,.734,0x655e57,cream,l)
 for(let s of [-1,1]){
  const x=s===1?4.988:-.91,y=s===1?5.115:6.504
  f.beam([1.104,8.671,.153],[x,y,.153],.143,.223,linen,M.PLANK)
  f.beam([1.104,8.574,.147],[x,y-.088,.149],.058,.149,0x7f7465,M.PLANK)
 }
 light(f.sub(4.813,-7.334,-pi/2),0,2.133,2.031,1.088,2,0,dark,l)
 if(!l)return
 for(let i=0;i<2;i++){
  const u=-3.212+i*1.084
  for(let s of [-1,1]){
   f.beam([u+s*.474,3.816,-.285],[u+s*.474,4.117,-1.193],.071,.156,dark,M.METAL)
   wood(f,u,3.968+s*.147,-.739-.435*s,.971,.118,.082,dark)
  }
  f.b.quad(f.p(u-.467,3.852,-.308),f.p(u+.467,3.852,-.308),f.p(u+.467,4.134,-1.154),f.p(u-.467,4.134,-1.154),0x91a4ad,M.GLASS)
 }
 for(let s of [-1,1]){
  downspout(f,s*4.68,.019,s===1?5.214:3.363,linen,l)
  wood(f,c+s*1.199,2.802,.048,.115,5.161,.081,cream)
 }
 sign(side,.588,1.818,.182,.318,.116,'585',linen,'Sans',490,1)
 sconce(side,-.829,2.167,.043,l)
 side.flat(0,.149,1.021,1.378,1.294,stone,M.CONCRETE)
 f.flat(-6.131,.153,1.793,1.162,7.887,stone,M.CONCRETE)
 for(let i=0;i<21;i++){
  const x=r.b(-4.008,4.179),z=r.b(1.349,4.479)
  if(Math.hypot(x-2.974,z-3.931)<.918)continue
  bush(f,x,.133,z,r.b(.347,.815),r.b(.493,1.453),i%4?woodland:olive,r,l,i%4?0:plum)
  tuft(f,x+.18,.142,z+.497,.581,.665,olive,r)
 }
}
