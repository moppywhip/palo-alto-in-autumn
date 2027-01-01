// @ts-check
// Cab profiles referenced to the Palo Alto station test photograph.
// The lower edge of the windscreen and the diagonal lamps are part
// of the curved face, following its taper instead of a flat billboard.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Material} from '../types/geometry.js' */
import {M,abs,pi,mix,clamp} from './palette.js'
import {sign} from './atlas.js'
import {numberInk} from './caltrainDisplay.js'
import {coupling} from './caltrainCoupler.js'
import {logo} from './caltrainDecals.js'

const white=0xf3f2ee,red=0xd21f24,black=0x0d131a,rubber=0x22262a,steel=0x858e94
const grey=0x46515a,glass=0x192632,silver=0xb9bec1

// Height, longitudinal profile, half width.
const profile=[
 [.377,12.221,1.196],[.508,12.499,1.284],[.774,12.709,1.32],
 [1.226,12.84,1.396],[1.461,12.864,1.401],[2.068,12.782,1.421],
 [2.229,12.726,1.434],[3.622,12.061,1.428],[3.987,11.873,1.382],
 [4.146,11.754,1.344],[4.379,11.518,1.287],[4.577,11.193,1.21],
 [4.682,10.851,1.079],[4.737,10.529,.968]
]
/** @param {number} y @param {number} k */
function at(y,k){
 for(let j=1;j<profile.length;j++){
  const a=profile[j-1],b=profile[j]
  if(y<=b[0])return mix(a[k],b[k],clamp((y-a[0])/(b[0]-a[0])))
 }
 return profile[profile.length-1][k]
}
/** @param {number} u @param {number} y @param {number} [raise] */
function depth(u,y,raise=0){
 const a=u/at(y,2)
 return at(y,1)-.199*a*a-.201*a**8+raise
}

/** @param {Frame} q @param {Detail} l */
function mask(q,l){
 const n=l===2?24:12
 /** @param {number} j @param {number} t */
 function point(j,t){
  const h=profile[j][0]
  const y=h+(j===4?.451:j===5?.283:j===6?.241:0)*abs(t)
  const z=at(y,2)*t
  return q.p(depth(z,y),y,z)
 }
 for(let j=1;j<profile.length;j++){
  for(let v=-n;v<n;v++){
   const a=v/n,b=(v+1)/n,t=abs((v+.5)/n)
   if(j<=3&&t<.5)continue
   let color=white,material=/** @type {Material} */(M.VEHICLE_PAINT)
   if(j===4)color=red
   if(j>=5&&t>.916)color=red
   if(j>=6&&j<=8&&t<.787){
    color=j===7&&t<.735?glass:black
    if(j!==7)material=M.MATTE
   }
   if(j>8&&t<.751)color=t<.313&&j<11?black:0x898e94
   q.b.quad(point(j-1,a),point(j,a),point(j,b),point(j-1,b),color,material)
  }
  for(const s of [-1,1]){
   /** @param {number} i */
   const back=i=>q.p(10.194,profile[i][0],s*(i<=10?1.49:at(profile[i][0],2)))
   const a=back(j-1),b=back(j),c=point(j,s),d=point(j-1,s)
   if(j<=3){
    // Return the cheek into the recess on each side of the shank.
    const e=point(j-1,s*.5),g=point(j,s*.5)
    const i=q.p(12.032,profile[j-1][0],.625*s),k=q.p(12.032,profile[j][0],.625*s)
    if(s>0)q.b.quad(e,i,k,g,white,M.VEHICLE_PAINT)
    else q.b.quad(g,k,i,e,white,M.VEHICLE_PAINT)
   }
   const color=j<=3?white:red
   if(s>0)q.b.quad(a,d,c,b,color,M.VEHICLE_PAINT)
   else q.b.quad(b,c,d,a,color,M.VEHICLE_PAINT)
  }
 }
 q.flat(10.291,4.734,0,.658,1.979,silver,M.METAL)
}

/** @param {Frame} q @param {number} s @param {boolean} head @param {Detail} l */
function lamps(q,s,head,l){
 // The glass covers the whole raked housing. Each lamp has a dark outer
 // ring, a reflector and a separate lens, sitting just inside the cover.
 const corners=[[.425,1.291],[1.181,1.304],[1.235,1.367],[1.241,1.716],
  [1.192,1.78],[.554,1.599],[.481,1.541]]
 /** @param {number} u @param {number} y @param {number} h */
 const pt=(u,y,h)=>q.p(depth(u,y,h),y,s*u)
 for(const scale of [1,.904]){
  const col=scale===1?rubber:black,h=scale===1?.016:.032
  const ctr=pt(.903,1.491,h)
  const rim=corners.map(([x,y])=>pt(mix(.882,x,scale),mix(1.49,y,scale),h))
  for(let j=0;j<rim.length;j++){
   const a=rim[j],b=rim[(j+1)%rim.length]
   if(s<0)q.b.tri(a,b,ctr,col,M.VEHICLE_PAINT)
   else q.b.tri(b,a,ctr,col,M.VEHICLE_PAINT)
  }
 }
 for(const [i,[u,y,r]] of [[1.047,1.528,.126],[.791,1.46,.078],[.616,1.423,.044]].entries()){
  const x=depth(u,y,.048)
  const lens=q.sub(x,s*u,-pi*.5+s*(i===0?.308:.158),y)
  lens.disk(0,0,0,r,r,0x33383e,M.METAL,12)
  if(l===2)lens.disk(0,0,.004,r*.79,r*.79,i===0?steel:grey,M.CHROME,12)
  const hue=head?i===0?0xfff2d9:0xf5eddf:0xd62724
  const material=head?M.HEADLIGHT:M.TAILLIGHT
  if(l<2)lens.disk(0,0,.012,r*.63,r*.63,hue,material,12)
  else{
   lens.disk(0,0,.012,r*.719,r*.719,0x24292c,M.VEHICLE_PAINT,16)
   lens.disk(0,0,.016,r*.218,r*.218,hue,material,8)
   for(let j=0;j<6;j++){
    const u=r*.462*Math.cos(j*pi/3),v=r*.462*Math.sin(j*pi/3)
    lens.disk(u,v,.015,r*.211,r*.211,steel,M.CHROME,7)
    lens.disk(u,v,.018,r*.154,r*.154,hue,material,7)
   }
  }
 }
}

/** @param {Frame} q @param {number} key @param {Detail} l */
export function cab(q,key,l){
 const head=key!==15
 mask(q,l)
 const f=q.sub(12.82,0,-pi/2)
 f.front(0,1.803,.026,.963,.474,0xffffff,M.SIGN,logo())
 coupling(q,l)
 const route=q.sub(depth(0,3.797,.034),0,-pi/2,3.797)
 route.box(0,0,-.039,1.786,.232,.146,black,M.MATTE)
 if(l)sign(route,0,0,.046,1.572,.139,head?key===19?'SAN FRANCISCO':'SAN JOSE':'CALTRAIN',0xffbc4f,'Narrow',638,4,true)
 for(const s of [-1,1]){
  lamps(q,s,head,l)
  const side=q.sub(10.184,0,s===1?0:pi)
  const cabWindow=[[.048,2.498,1.5],[.113,2.397,1.5],[1.871,2.396,1.456],
   [1.391,3.394,1.469],[1.27,3.507,1.477],[.152,3.506,1.499],[.048,3.432,1.5]]
  const edge=cabWindow.map(([x,y,z])=>side.p(x*s,y,z+.011))
  for(let j=1;j<edge.length-1;j++){
   const [a,b,c]=[edge[0],edge[j],edge[j+1]]
   if(s>0)q.b.tri(a,b,c,glass,M.VEHICLE_PAINT)
   else q.b.tri(c,b,a,glass,M.VEHICLE_PAINT)
  }
  if(!l)continue
  const r=q.sub(depth(.162,4.215,.024),s*.162,-pi/2,4.215)
  r.disk(0,0,0,.083,.074,black,M.METAL,12)
  r.disk(0,0,.018,.052,.045,head?0xffeacb:0x80232a,head?M.HEADLIGHT:M.TAILLIGHT,10)
  const stroke=(/** @type {number} */ z,/** @type {number} */ h)=>/** @type {const} */ ([depth(z,h,.035),h,z])
  q.pipe(stroke(-.048*s,2.236),stroke(.488*s,2.625),.012,grey,M.METAL,.012,7)
  q.pipe(stroke(.488*s,2.625),stroke(.086*s,2.466),.013,rubber,M.MATTE,.012,6)
  q.pipe(stroke(.488*s,2.625),stroke(.932*s,2.793),.013,rubber,M.MATTE,.012,6)
  for(let i=1;i<edge.length;i++)q.b.tube(edge[i-1],edge[i],.019,.019,black,M.MATTE,6)
  q.b.tube(edge[0],edge.at(-1)||edge[0],.019,.019,black,M.MATTE,6)
  side.box(.661*s,2.947,1.505,.042,1.105,.028,rubber)
  sign(side,.314*s,2.104,1.516,.445,.237,numberInk(),white)
  for(let j=0;j<6;j++)side.disk(.264*s,.621+j*.101,1.529,.014,.014,grey,M.METAL,7)
  if(l===2){
   side.box(.047*s,1.798,1.506,.018,2.397,.012,0x9c2828)
   side.box(.105*s,1.946,1.511,.12,.048,.056,steel,M.METAL)
   side.box(.751*s,1.135,1.497,1.376,.036,.098,white,M.METAL)
  }
 }
 if(l)sign(f,.274,1.361,.063,.311,.165,numberInk(),black)
}
