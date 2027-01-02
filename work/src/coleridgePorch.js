// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {transomDoor} from './woodwork.js'
import {pots} from './garden.js'
import {registerYard} from './stoops.js'

// A white fanlight under a curved, railed porch, set slightly east of
// the surveyed wall centre. Coordinates here are local to the front door.
export const axis=.119,walk=.144
const warm=0xfff7de,white=0xf6f4e6,shadow=0xb3a99b,brick=0xa55036
const bronze=0x453a2a,glaze=0x3e4944
const deck=.618,radius=1.694,landing=1.488,half=.922,post=1.057,zPost=1.059
const run=.313,steps=3,rise=(deck-walk)/steps,soffit=3.581
export const firstStep=landing+run*steps

/** @param {Obstacles} nav @param {Placement} f */
export function porchWalls(nav,f){
 for(const s of [-1,1]){
  nav.post(f,post*s,zPost,.139)
  nav.post(f,s*1.373,.293,.17)
 }
 registerYard(nav,f,[-radius,0,radius,firstStep],(x,z)=>{
  if(Math.hypot(x,z)<=radius&&z<=landing)return deck
  if(Math.abs(x)>half)return null
  if(z<landing)return deck
  return deck-rise*Math.min(steps-1,Math.floor((z-landing)/run))
 })
}

/** @param {Frame} q @param {Detail} l */
function fanlight(q,l){
 transomDoor(q,.013,deck,0xece6d9,warm,l,0)
 const spring=deck+2.277
 for(const s of [-1,1]){
  q.box(s*.77,deck+1.166,.063,.352,2.224,.104,warm,M.PLANK)
  q.front(s*.771,deck+1.398,.125,.206,1.419,glaze,M.WINDOW)
  q.box(s*1.015,deck+1.242,.091,.131,2.452,.17,white,M.PLANK)
  if(l){
   for(const y of [.066,.585,2.229])q.box(s*.777,deck+y,.146,.387,.064,.067,warm,M.PLANK)
   for(const x of [.713,.832])q.front(s*x,deck+.338,.126,.093,.396,shadow,M.PLANK)
  }
 }
 const n=l===2?16:8
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  q.b.tri(q.p(0,spring,.096),q.p(.91*Math.cos(a),spring+.386*Math.sin(a),.096),
   q.p(.91*Math.cos(b),spring+.386*Math.sin(b),.096),glaze,M.GLASS)
  if(l===2&&i&&i%4===0)q.beam([0,spring,.131],[.917*Math.cos(a),spring+.387*Math.sin(a),.131],.023,.024,white,M.PLANK)
 }
 q.ring(0,spring,.142,.898,.365,.079,warm,M.PLANK,n)
 q.box(0,spring,.139,2.15,.07,.104,warm,M.PLANK)
 if(l<2)return
 for(const sign of [-1,1])for(const [y,h] of [[.339,.411],[.94,.563],[1.664,.711]]){
  q.front(sign*.225,deck+y,.173,.357,h,0xc9bda4,M.PLANK)
  q.box(sign*.225,deck+y,.177,.321,h-.044,.019,0xf7efdc,M.PLANK)
 }
 q.box(-.421,deck+1.064,.196,.09,.223,.031,bronze,M.METAL)
 q.pipe([-.421,deck+1.06,.211],[-.421,deck+1.06,.295],.041,0xbca26c,M.METAL,.058,10)
 q.ring(0,deck+1.524,.231,.057,.083,.018,bronze,M.METAL,14,0,2*pi)
 q.box(0,deck+1.6,.212,.096,.059,.083,bronze,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
function portico(f,l){
 // The two slim Tuscan supports are freestanding. The rectangular
 // pilasters against the siding carry the two ends of the cornice.
 for(const s of [-1,1]){
  const x=s*post,h=soffit-deck
  f.pole(x,zPost,deck,h,.091,white,M.PLANK,.076,l===2?13:8,false)
  f.box(x,deck+.092,zPost,.287,.184,.286,warm,M.STONE)
  f.box(x,soffit-.051,zPost,.254,.102,.254,white,M.PLANK)
  f.box(s*1.484,deck+h/2,.076,.237,h,.179,white,M.PLANK)
  if(l){
   for(const [y,d,r] of [[deck+.18,.043,.147],[deck+.218,.04,.115],[soffit-.131,.043,.119],[soffit-.184,.032,.093]])
    f.pole(x,zPost,y,d,r,white,M.PLANK,r,12)
   f.box(s*1.484,soffit-.051,.084,.334,.102,.245,warm,M.PLANK)
  }
  if(l===2)pots(f,s*1.373,.293,rng(508+s),2,.69,1,deck)
 }
 const n=l===2?34:l?22:12
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  const u=Math.cos(a),v=Math.sin(a),U=Math.cos(b),V=Math.sin(b)
  // A shallow lead roof inside the upper railing and a projecting
  // curved fascia. Cut the brick landing flat where the treads meet it.
  for(const [r,y,Y,c,m] of /** @type {const} */ ([[radius,.068,deck,brick,M.BRICK],
      [1.753,soffit,3.893,white,M.PLANK],[1.815,3.864,3.981,warm,M.PLANK]])){
   const z=Math.min(y<1?landing:r,r*v),Z=Math.min(y<1?landing:r,r*V)
   f.b.quad(f.p(r*U,y,Z),f.p(r*u,y,z),f.p(r*u,Y,z),f.p(r*U,Y,Z),c,m)
   if(y<1||Y>3.9)f.b.tri(f.p(0,Y,0),f.p(r*U,Y,Z),f.p(r*u,Y,z),y<1?0xa15b45:0x706a61,y<1?M.BRICKWALK:M.METAL)
   if(y===soffit)f.b.tri(f.p(0,y,0),f.p(r*u,y,z),f.p(r*U,y,Z),0xd6c8b2,M.PLANK)
  }
  if(l){
   for(const [r,y,h,d] of [[1.766,3.632,.039,.052],[1.789,3.816,.044,.071],[1.71,4.084,.055,.073],[1.71,4.568,.082,.085]])
    f.beam([u*r,y,v*r],[U*r,y,V*r],h,d,warm,M.PLANK)
   f.pole(1.71*u,1.71*v,3.963,.604,i%Math.floor(n/2)===0?.044:.021,white,M.PLANK,.022,5,false)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
export function porch(f,l){
 portico(f,l)
 fanlight(f,l)
 for(let i=0;i<steps;i++){
  const z=landing+run*(i+1),y=deck-rise*i
  f.box(0,(y+.013)/2,z-run*.5,half*2,y-.119,run,brick,M.BRICK)
  f.box(0,y-.028,z-run*.5+.008,half*2+.043,.056,run+.018,0xaf6746,M.BRICKWALK)
  if(l===2)for(let k=-8;k<=8;k++){
   const x=k*.106
   f.front(x,y-.029,z+.019,.005,.055,shadow,M.STONE)
   f.flat(x,y+.002,z-.072,.005,.173,tint(shadow,.82),M.STONE)
  }
 }
}
