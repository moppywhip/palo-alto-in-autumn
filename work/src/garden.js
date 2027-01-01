// @ts-check
/** @import {Detail,Point,Vector} from '../types/geometry.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Random} from './palette.js' */
import {cluster,smallTree} from './understory.js'
import {unit,add} from './mesh.js'
import {pi,TAU,cos,sin,round,clamp,max,min,rng,M,tint} from './palette.js'
export const greens=[0x4d6a37,0x73913e,0x4a6334,0x617e3f,0x8f9833,0x587551,0x8e9447,0x486744]
export const blooms=[0xe77551,0xffcc64,0xfff1d4,0xe1b0b2,0xe9945b,0xcc3f25,0xeac2ad,0xa08fc1,0xebc090]
/**
 * @param {Frame} f @param {number} x @param {number} y @param {number} z @param {number} r @param {number} h
 * @param {number} c @param {Random} R @param {Detail} [q] @param {number} [flowers]
 */
export function bush(f,x,y,z,r,h,c,R,q=2,flowers=0){
 const b=f.b,p=f.p(x,y+h*.42,z)
 if(b.growth){
  // Preserve the caller's seeded sequence across mesh and instance passes.
  const seed=R()
  for(let j=0;j<(q===2?66:30);j++)R()
  const type=flowers?3:seed<.42?0:seed<.76?1:seed<.931?2:3
  cluster(b,p[0],p[1]-h*.42,p[2],r,h,c,type,flowers)
  return
 }
 if(q===2)b.ball(p,r*.807,h*.438,r*.785,tint(c,.731),M.MOSS,7,4,.861)
 const n=q===2?11:5
 const a=R()*TAU
 for(let j=0;j<n;j++){
  let A=a+j*2.399,V=R.b(-.32,.98),rr=Math.sqrt(1-V*V)
  let N=unit(rr*cos(A),V,rr*sin(A))
  const s=add(p,[N[0]*r*.632,N[1]*h*.32,N[2]*r*.632])
  let w=q===2?r*1.39:r*1.871
  b.spray(s,A-pi/2+R.b(-.68,.68),-V*.94,w*R.b(.86,1.14),h*.84+R()*.21,R.b(-.79,.79),tint(c,R.b(.86,1.19)),M.SHRUB,N,.848+V*.187,j%2===1)
  if(flowers&&j%3===0){
   b.spray(add(s,[N[0]*r*.222,h*.084,N[2]*r*.222]),A-pi/2,-V*.95,r*.83,h*.5,A,flowers,M.FLOWER,N)
  }
 }
}
/**
 * @param {Frame} f @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h
 * @param {number} c @param {Random} r
 */
export function tuft(f,x,y,z,w,h,c,r){
 // All four fans begin in the dirt. Vary the lean independently of
 // their azimuth so the bunch is visible from above and beside it.
 // Keep exactly three samples per fan for the surrounding yard seed.
 const a0=x*2.186+z*3.713+f.a
 for(let j=0;j<4;j++){
  const a=a0+j*2.399963,dy=h*r.b(.892,1.152),s=r.b(-.19,.19)
  const lean=j===0?.094:.342+s,cs=cos(a),sn=sin(a),light=r.b(.82,1)
  // The root must fit the measured width. Reserve at most 10% of
  // the diameter on either side beyond that for the leaning tips.
  const width=w*(.969+.14*s),d=lean*w*.49,root=y-.021-.025*h
  const p=f.p(x,root,z),u=-sn*width*.5,v=cs*width*.5
  /** @type {Point} */
  const q=[p[0]+cs*d+u*s*.339,p[1]+dy*(1-.481*lean),p[2]+sn*d+v*s*.339]
  /** @param {Vector} t @param {number} k @returns {Point} */
  const end=(t,k)=>[t[0]+u*k,t[1],t[2]+v*k]
  f.b.quad(end(p,-1),end(p,1),end(q,1),end(q,-1),c,M.WEED,
    unit(cs,1.403,sn),s<0?[1,0,0,1]:[0,0,1,1],[.643,.643,light+.12,light+.12])
 }
}
/**
 * @param {Frame} f @param {number} x @param {number} z @param {Random} r @param {Detail} [level]
 * @param {number} [k] @param {number} [flowers] @param {number} [y]
 */
export function pots(f,x,z,r,level=2,k=1,flowers=0,y=.149){
 const h=.53*k,w=.32*k,c=r.pick([0xbb7547,0x995133,0x634434,0x435963,0x596157,0x9b5e48])
 f.pole(x,z,y,h,w*.74,c,M.STONE,w,10)
 f.pole(x,z,y+h-.079*k,.086*k,w*1.092,tint(c,1.19),M.STUCCO,w*1.099,10)
 f.pole(x,z,y+h+.006,.015,w*.92,0x4c392e,M.SOIL,w*.92,10)
 bush(f,x,y+h-.061*k,z,w*1.33,r.b(.39,.77)*k,r.pick(greens),r,level,flowers)
}
/**
 * @param {Frame} f @param {number} x @param {number} y @param {number} z @param {number} w @param {number} d
 * @param {Detail} level @param {Random} R @param {number} [flowers]
 */
export function bed(f,x,y,z,w,d,level,R,flowers=0){
 const shrubH=R.b(.52,1.32),n=clamp(round(w/1.11),1,14)
 const color=R.pick(greens)
 f.flat(x,y+.005,z,w,d,0x7a563d,M.SOIL)
 f.box(x,y+.02,z+d*.5,w,.114,.086,0x926f56,M.BRICK,29)
 let r=rng(f.x*14+f.z+w*16+2)
 for(let j=0;j<n;j++){
  let D=(j+.5)*w/n-w*.5+x
  bush(f,D,y+.025,z+r.b(-.16,.11),min(.933,r.b(.542,.894))*min(d,1.12),shrubH*r.b(.76,1.18),tint(color,r.b(.83,1.25)),r,level,flowers&&r()>.29?flowers:0)
  if(level===2&&r()>.24)tuft(f,D+.4,y+.044,z+d*.34,.74,.258,r.pick(greens),r)
 }
}
/**
 * @param {Frame} f @param {number} w @param {false|0} gate @param {number} wood @param {Random} r
 * @param {Detail} [level] @param {number} [tall]
 */
export function fence(f,w,gate,wood,r,level=2,tall=.82){
 if(w<.35)return
 let n=max(1,round(w/1.98))
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  f.box(x,.165+tall/2,0,.106,tall+.146,.112,wood,M.PLANK,31)
  if(level===2)f.box(x,.246+tall,0,.142,.071,.146,wood,0,31)
 }
 for(let y of [.21,.79])f.box(0,.17+y*tall,-.041,w,.09,.082,wood,M.PLANK,31)
 const step=w/Math.ceil(w/.168)
 for(let a=-w/2+.055;a<w/2;a+=step){
  f.box(a,.16+tall/2,.043,.112,tall-.046,.049,wood,0,29)
  if(level===2)f.b.tri(f.p(a-.056,tall+.136,.068),f.p(a+.056,tall+.136,.068),f.p(a,tall+.213,.068),wood)
 }
}
/** @param {Frame} f @param {number} x @param {number} z @param {number} c @param {Detail} [level] */
export function mailbox(f,x,z,c,level=2){
 let a=f.sub(x,z)
 a.box(0,.72,0,.104,1.14,.113,c,M.PLANK)
 a.box(0,1.185,.144,.121,.089,.588,c,M.PLANK)
 a.box(0,1.361,.174,.258,.257,.504,0x44524a,M.METAL)
 a.pipe([0,1.473,-.078],[0,1.473,.426],.132,0x44524a,M.METAL,.132,10)
 a.box(.145,1.512,.281,.026,.258,.033,0xbc4227)
 a.box(.145,1.61,.33,.026,.076,.121,0xc84b28)
 a.box(0,1.521,.444,.061,.02,.083,0xdb9b68,M.METAL)
}
// Multi-stem garden trees. Smaller than street trees, with broad, flat
// sprays and gaps through which the house behind is still visible.
/**
 * @param {Frame} f @param {number} x @param {number} z @param {number} h @param {number} spread
 * @param {number} tone @param {number} seed @param {Detail} [l] @param {number} [blossom]
 * @param {boolean} [sparse]
 */
export function gardenTree(f,x,z,h,spread,tone,seed,l=2,blossom=0,sparse=false){
 if(!l)return
 if(f.b.growth&&f.b.expandGarden)return smallTree(f,x,z,h,spread,tone,seed,blossom,sparse)
 const q=f.sub(x,z),b=f.b,R=rng(seed),S=rng(seed+10),dark=0x584437
 const lean=R.b(-.081,.081)*h
 /** @param {Vector} a @param {Vector} b @param {number} r @param {number} s */
 const stem=(a,b,r,s)=>q.pipe(a,b,r,dark,M.BARK,s,l>1?6:4,false)
 stem([0,.109,0],[lean,h*.278,.026],h*.025,h*.016)
 for(let j=0;j<8;j++){
  let a=j*2.39996+R.b(-.431,.431)
  let d=(j<6?1:.44)*spread*R.b(.473,.745)
  let dv=R.b(-.414,.414)
  let K=h*(.55+.054*j+R.b(-.083,.053))
  /** @param {number} u @param {number} y @param {number} [v] @returns {Point} */
  const pos=(u,y,v=0)=>[lean+d*u*cos(a+dv*u)-v*sin(a),K*y,d*u*sin(a+dv*u)+v*cos(a)]
  const fork=pos(.382,.677)
  stem([lean,h*.274,.023],fork,h*.013,.009*h)
  for(let k=-1;k<2;k++){
   let w=k*d*R.b(.257,.557)
   let C=pos(R.b(.789,1.081),R.b(.866,1.12),w),D=pos(.641,.77,w*.826)
   stem(fork,D,h*.008,.019)
   stem(D,C,.022,.006)
   const origin=q.p(...C)
   if(l===2)for(let v of [-1,1])stem(D,[C[0]+.23*v,C[1]-.081,C[2]-.182*v],.016,.007)
   const U=spread*R.b(.516,.911),V=h*R.b(.135,.234)
   const color=tint(tone,R.b(.806,1.164))
   for(let i=0;i<(l===2?7:3);i++){
    const angle=i*2.397+a
    let e=S.b(.078,.51)
    const v=unit(e*cos(angle),S.b(.15,.65),e*sin(angle))
    const p=add(origin,[v[0]*U*.38,v[1]*V*.513,v[2]*U*.39])
    b.spray(p,angle,S.b(-1.48,-.19),U*S.b(.74,1.177),V*S.b(.754,1.236),S.b(-.73,.73),tint(color,S.b(.819,1.103)),seed%3?M.ORANGE:M.LEAF,v,.856+.144*v[1],i%2===1)
    if(l===2&&blossom&&i===2)b.spray(p,angle,-1.153,U*.566,V*.758,a,blossom,M.FLOWER,v)
   }
  }
 }
}

// Broken fieldstone. Ring heights, bevels and lean are independent so
// a dry-stacked border can follow a sloping bed without a repeated seam.
/**
 * @param {Frame} q @param {number} x @param {number} y @param {number} z
 * @param {number} w @param {number} h @param {number} d @param {number} c
 * @param {Random} r
 */
export function fieldstone(q,x,y,z,w,h,d,c,r){
 const n=7,a0=r.b(-.27,.28),dx=r.b(-.266,.157),dz=r.b(-.139,.213)
 const f=q.sub(x,z,r.b(-.9,.9),y)
 const rows=Array.from({length:n},(_,i)=>{
  const a=a0+i*TAU/n+r.b(-.166,.166),radius=r.b(.448,.583)
  const u=radius*cos(a),v=radius*-sin(a),k=r.b(.448,.872)
  return [f.p(w*(.861*u-dx*.174),-h*.543,d*(v*.823-dz*.171)),
   f.p(w*u,h*r.b(-.137,.183),d*v),f.p(w*(k*u+dx*.57),h*r.b(.301,.506),d*(k*v+dz*.57))]
 })
 const p=f.p(w*dx*.416,h*.51,d*dz*.52)
 for(let j=0;j<n;j++){
  const a=rows[j],b=rows[(j+1)%n]
  for(let i=0;i<2;i++){
   const color=tint(c,(i?.996:.814)*r.b(.903,1.053))
   q.b.tri(a[i],b[i],b[i+1],color,M.PEBBLE)
   q.b.tri(a[i],b[i+1],a[i+1],color,M.PEBBLE)
  }
  q.b.tri(a[2],b[2],p,tint(c,r.b(.977,1.149)),M.PEBBLE)
 }
}
