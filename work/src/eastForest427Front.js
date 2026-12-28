// Street end of the 1950 apartments. The last three metres of the
// garage apron slope down to a pair of overhead doors. The narrow
// access along the west wall stays at sidewalk level.
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {pair} from './eastHomeParts.js'
import {surveyAprons} from './surveyAprons.js'
import {bush} from './garden.js'

const stucco=0xefe9db,paint=0xf4efe6,glass=0x819491
const brown=0x824d36,ash=0x866d58,silver=0xb1aa9c,metal=0x67635b
const shadow=0x54463e,slab=0xc0b3a2,x=430.032,X=440.716,z=271.471,Z=274.617
const cx=(x+X)*.5,span=X-x,start=x+.315,end=X-.316
const rise=[[271.167,-.306],[271.794,-.256],[272.545,-.149],[273.467,.004],[274.102,.096],[Z,.143]]
function grade(z){
 if(z<=rise[0][0])return rise[0][1]
 for(let j=1;j<rise.length;j++){
  const [v,y]=rise[j-1],[V,Y]=rise[j]
  if(z<=V)return y+(Y-y)*(z-v)/(V-v)
 }
 return .143
}
export function garageGrade(x,z){
 if(x<start||x>end||z<271.16||z>Z)return null
 return grade(z)
}
function notch(data){
 // Preserve any other openings on this tile, notably the gate west
 // of the Victorian on Waverley and the two other curb ramps.
 for(let [i,[k,p]] of data.s.entries()){
  if(k!==0&&k!==2||p[0]!==380||p[2]!==380||p[4]!==456)continue
  if(p[1]<227||p[1]>273||p[3]<277.451||p[3]>277.481)continue
  const edits=data.cutwalk[i]||[data.s[i]]
  const row=edits[0],a=start-.062,b=end+.061
  if(!k)row.push([a,271.096,b,271.096,b,Z,a,Z])
  else{
   // The outer ring returns from east to west along the property.
   const r=row[1],height=u=>272.76-.0025*(u-380)
   row[1]=r.concat(b,height(b),b,Z,a,Z,a,height(a))
  }
  data.cutwalk[i]=edits
 }
}
export function survey427(data){
 const r=data.b.find(a=>a[0]===51734)
 if(!r)return
 // The extra sixty centimetres on the west belongs to the eave.
 r[4]=[x,z,X,z,X,261.526,...r[4].slice(10,-2),x,261.526]
 r[6]=5.856
 r[7]=[0]
 const t=data.t?.find(a=>a[0]===427.75&&a[1]===228.25)
 if(t)t[0]=426.302
 if(!data.s||!data.k)return
 surveyAprons(data,[
  [428.197,277.343,pi-.002439,1.732,1.382,.361],
  [435.359,277.325,pi-.002439,5.187,1.417,.446]
 ],51734)
 notch(data)
}
function incline(f,l){
 for(let i=1;i<rise.length;i++){
  const [a,b]=rise[i-1],[A,B]=rise[i]
  const L=start-.091,R=end+.091
  f.b.quad([L,B,A],[R,B,A],[R,b,a],[L,b,a],slab,M.CONCRETE)
  if(l){
   f.flat(cx,b+.004,a,end-start,.015,0x8d8378,M.CONCRETE)
   for(let x of [start+.096,432.968,cx,437.927,end-.097])f.beam([x,b+.003,a],[x,B+.003,A],.008,.012,0x978879,M.CONCRETE)
  }
 }
 for(let s of pair){
  const x=s<0?start-.121:end+.121
  f.box(x,-.102,272.642,.242,.495,2.92,0xb9aa94,M.STONE,31)
  f.box(x,.083,272.42,.223,.149,1.927,silver,M.STONE,31)
  const t=f.sub(x,z)
  for(let a of [.133,1.367])t.pole(0,a,.143,.847,.021,metal,M.METAL,.021,7)
  for(let y of [.391,.929])t.pipe([0,y,0],[0,y+.038,1.382],.022,metal,M.METAL,.022,7)
 }
 if(l){
  f.flat(cx,-.239,271.847,end-start-.026,.122,metal,M.METAL)
  if(l===2)for(let i=0;i<102;i++)f.flat(start+.121+i*.097,-.23,271.846,.017,.085,shadow,M.METAL)
 }
}
function strip(q,l,width,y){
 const t=q.sub(0,0,0,y),h=.609
 t.box(0,0,.042,width+.096,h+.109,.103,shadow,M.METAL,29)
 t.box(0,0,.066,width+.058,h+.073,.083,paint,M.METAL,29)
 let u=-width/2
 for(let r of [.237,.131,.241,.248,.143]){
  const w=r*width
  let x=u+w/2
  t.front(x,0,.111,w-.147,h-.113,glass,M.WINDOW,[0,0,1,1])
  if(l){
   t.box(u,0,.134,.103,h+.043,.057,paint,M.METAL,29)
   t.box(x,h/2,.143,w,.062,.094,silver,M.METAL,29)
   t.box(x,-h/2,.14,w,.076,.101,paint,M.METAL,29)
   if(l===2)t.front(x,.217,.116,w-.162,.034,0x7c807e,M.METAL)
  }
  u+=w
 }
 t.box(width/2,0,.134,.103,h+.043,.057,paint,M.METAL,29)
}
function doors(q,l){
 const y0=-.316,top=1.764
 for(let s of pair){
  const frame=q.sub(s*2.483,0),d=4.697
  frame.front(0,.71,-.176,d+.218,2.178,shadow)
  frame.box(0,.71,-.116,d,2.015,.064,paint,M.METAL,29)
  frame.box(0,top,-.033,d+.201,.092,.345,metal,M.METAL)
  for(let j of pair)frame.box(j*(d*.5+.05),.704,-.034,.093,2.097,.346,metal,M.METAL)
  if(!l)continue
  // Shallow joints in the white panels read chiefly at street level.
  for(let i=0;i<4;i++){
   let y=-.038+i*.499
   frame.box(0,y,-.064,d-.038,.478,.052,tint(paint,.967+(i%2)*.017),M.METAL,29)
   if(l===2)for(let j=0;j<8;j++){
    let x=(j-3.5)*(d-.095)/8
    frame.front(x,y,-.034,.516,.327,tint(paint,.926),M.METAL)
    frame.front(x,y,-.031,.49,.291,paint,M.METAL)
   }
  }
  frame.box(0,-.284,-.048,d-.023,.037,.176,shadow,M.METAL)
 }
 q.box(0,.738,-.184,.217,top-y0,.427,stucco,M.STUCCO,21)
 q.box(0,2.392,.136,.201,.107,.271,silver,M.METAL)
 q.box(0,2.341,.217,.161,.033,.171,0xffebcc,M.GLOW)
 if(l)sign(q,0,2.114,.014,.673,.13,'427 – 453',metal,'Sans',616,4)
}
function bamboo(f,l){
 if(!l)return
 const R=rng(4279)
 for(let j=0;j<(l===2?26:14);j++){
  let x=R.b(441.669,442.414),z=R.b(269.716,271.436),h=R.b(2.763,4.067)
  let dx=R.b(-.632,.527),dz=R.b(-.381,.41)
  f.pipe([x,.133,z],[x+dx,h,z+dz],.019,R.pick([0x817946,0x908348,0x6e783b]),M.PLANK,.008,5)
  for(let k=0;k<5;k++){
   let t=R.b(.41,.978)
   f.b.spray([x+dx*t,h*t,z+dz*t],R.b(-1.42,1.563),R.b(-.412,.26),.697,1.141,R.b(-1.232,1.471),R.pick([0x64703d,0x718547,0x7f8531,0x596337]),M.SHRUB)
  }
 }
 bush(f,441.187,.133,272.232,.722,.921,0x4e6339,R,l,0)
}
export function front427(f,l,g){
 if(g){
  g.rect(f,441.654,271.173,1.156,2.431,.041)
  g.rect(f,441.187,272.178,.809,.661,.072)
  for(let u of [start-.121,end+.121])g.rect(f,u,272.674,.231,2.548,.036)
  return
 }
 const q=f.sub(cx,z)
 q.box(0,4.519,-4.9725,span,5.44,9.945,stucco,M.STUCCO,31)
 q.box(0,.723,-5.0825,span,2.161,9.725,stucco,M.STUCCO,30)
 for(let s of pair)q.box(s*5.211,.748,-.103,.262,2.144,.215,stucco,M.STUCCO,31)
 strip(q,l,4.227,3.912)
 strip(q,l,4.239,6.613)
 doors(q,l)
 incline(f,l)
 // This overhang ends partway across the facade.
 q.box(-1.897,7.29,.434,7.833,.214,.691,paint,M.CONCRETE)
 q.box(-1.903,7.395,.771,7.887,.121,.113,silver,M.METAL)
 q.box(-1.897,7.431,.461,7.854,.041,.688,0xcbc7bc,M.CONCRETE)
 f.flat(441.686,.162,270.575,1.763,3.896,0x644a31,M.SOIL)
 bamboo(f,l)
}

function louvre(q,l,w,t){
 q.box(0,0,.036,w+.121,t+.092,.113,brown,M.PLANK,29)
 if(!l)return
 q.front(0,0,.099,w,t,shadow)
 const n=Math.max(5,Math.round(w/.082))
 for(let i=0;i<n;i++)q.box((i+.5)*w/n-w/2,0,.117,w/n-.013,t,.067,tint(brown,i%3?.901:1.147),M.PLANK,29)
}
function slit(q,l,w,h){
 const p=q.sub(0,.061)
 p.front(0,0,0,w+.132,h+.128,shadow)
 p.front(0,0,.021,w+.112,h+.079,paint)
 p.front(0,0,.028,w,h,glass,M.WINDOW,[0,0,1,1])
 if(!l)return
 for(let s of pair){
  p.box((w/2+.018)*s,0,.048,.04,h+.072,.052,paint,M.METAL,29)
  p.box(0,(h/2+.013)*s,.062,w+.118,.058,.104,paint,M.METAL,29)
 }
}
export function west427(q,l,d,raised){
 // Narrow pairs at the white drive. The bottom brown doors are
 // screened enclosures, immediately beneath the paired windows.
 const m=raised?d*.257:d*.272
 if(raised){
  louvre(q.sub(0,0,0,1.019),l,2.609,1.65)
  louvre(q.sub(0,0,0,2.746),l,1.71,.912)
  louvre(q.sub(0,0,0,5.487),l,1.71,.887)
  for(let s of pair)for(let u of [-.469,.469])slit(q.sub(m*s+u,0,0,4.106),l,.401,1.315)
  q.box(0,4.875,.099,d,.126,.246,silver,M.PLANK,31)
  for(let j=-2;j<=2;j++)slit(q.sub(j*.919,0,0,6.447),l,.739,.703)
  if(l){
   q.box(0,1.977,.137,2.831,.089,.368,tint(ash,1.061),M.PLANK)
   for(let s of pair)q.box(s*1.383,.968,.161,.093,1.819,.129,brown,M.PLANK,29)
  }
 }else{
  for(let s of pair){
   const x=s*d*.227
   louvre(q.sub(x,0,0,3.916),l,1.342,.83)
   for(let u of [-.609,.018,.645])slit(q.sub(x+u,0,0,5.073),l,.521,.673)
   slit(q.sub(x-.103,0,0,1.813),l,.647,1.148)
  }
  q.box(0,3.21,.124,d,.089,.325,silver,M.PLANK)
 }
}
