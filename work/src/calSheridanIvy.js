// 2701 El Camino. The street frontage turns into a pair of short wings
// around the Sheridan drive. Storey four steps back behind two shallow
// roof terraces. Each run goes clockwise on the site plan, from the west.
import {M,pi,min,rng,tint} from './palette.js'
import {span,ring,panes} from './willowApproachCraft.js'
import {hips} from './calWestGrantHouses.js'

export const cream=0xf0e6d5,brick=0xa26048,bronze=0x514844
const tan=0xd8bda2,pearl=0xcdbda9,iron=0x312e2b,flashing=0xd1c4ae
const floor=[.017,3.256,6.304,9.352,12.363]
// A bay count belongs to the wall starting at that point. J marks
// the shallow black Juliet railings on the middle two storeys.
const entry=[
 [-171.91,322.06,1],[-168.78,319.23,1],[-165.62,319.23,0],
 [-165.62,317.525,2,'J'],[-158.34,317.525,0],[-158.34,319.326,2],
 [-152.865,319.326,4,'J'],[-152.865,335.162,3],
 [-141.23,335.162,0],[-141.23,334.4,0,'lobby'],[-132.47,334.4,0],
 [-132.47,335.162,2],[-125.842,335.162,2,'J'],[-125.842,326.23,1],
 [-121.245,326.23,0],[-121.245,325.633,2,'J'],[-113.77,325.633,0],
 [-113.77,326.455,1],[-109.046,326.455,2,'board'],
 [-101.771,326.455,0],[-101.771,332.594,2,'end'],
 [-98.684,332.594,2,'end'],[-98.684,339.091,1,'end'],
 [-100.279,339.091,2,'end'],[-100.279,345.608,5],
 [-116.815,345.608,1],[-116.815,350.771,12],
 [-159.963,350.771,1],[-159.963,346.125,4],[-171.91,346.125,7,'J']]
const top=[
 [-171.261,322.414,1],[-168.39,320.06,5],[-153.49,320.06,4],
 [-153.49,335.654,3],[-140.83,335.654,1],[-140.83,338.96,2],
 [-133.344,338.96,1],[-133.344,335.654,3],[-122.41,335.654,2],
 [-122.41,327.255,3],[-111.572,327.255,1],[-111.572,332.877,3],
 [-102.466,332.877,3],[-102.466,345.617,4],[-116.991,345.617,1],
 [-116.991,349.935,12],[-159.32,349.935,1],[-159.32,345.28,3],[-171.261,345.28,6]]
const trace=path=>path.flatMap(([x,z])=>[x,z])

function juliet(q,l,x,y,w){
 const b=q.sub(x,.048,0,y),d=.337
 b.box(0,-.031,d*.51,w+.14,.069,d,iron,M.METAL)
 b.box(0,.633,d,w+.108,.045,.05,iron,M.METAL)
 b.box(0,.086,d,w+.103,.031,.031,iron,M.METAL)
 const n=Math.ceil(w/(l?.122:.221))
 for(let j=0;j<=n;j++)b.box((j/n-.5)*(w+.071),.321,d,.021,.618,.022,iron,M.METAL,15)
 for(let s of [-1,1]){
  b.box(s*(w+.071)/2,.633,d*.49,.032,.038,d*.91,iron,M.METAL,15)
  if(l)b.box(s*(w+.071)/2,.318,d*.498,.022,.601,.021,iron,M.METAL,15)
 }
}
function windows(q,l,index,n,style){
 const y=floor[index],h=floor[index+1]-y
 const board=index===3||style==='board'||style==='end'
 const first=index===0,rails=style==='J'&&!first
 const c=first&&style!=='board'?brick:board?pearl:tan
 const surface=first&&style!=='board'?M.BRICK:board?M.VERTICAL_SIDING:M.CLAP
 q.front(0,y+h/2,0,q.len,h,c,surface)
 if(!n)return
 const dx=q.len/n,wide=dx>3.57&&board
 const r=rng(713*q.x+67*q.z+index)
 if(first||index===2){
  q.front(0,y+h-.106,.021,q.len,.172,flashing,M.PLANK)
  q.front(0,y+h-.016,.026,q.len,.038,cream,M.PLANK)
 }
 for(let j=0;j<n;j++){
  const x=dx*(j+.5-n/2),w=min(dx-.535,wide?2.605:rails?2.18:1.925)
  const sill=rails?.38:first?.727:board?.756:.821
  const high=first?2.625:board?2.494:2.408,mid=y+(high+sill)/2
  const shade=r.pick([.035,0,0,.124,.397,.462,.667,.976]),split=wide?3:2
  panes(q,x,mid,w,high-sill,split,l,cream,shade,.098,.064)
  if(l&&shade<.7)q.front(x,y+sill+(high-sill)*.532,.124,w-.094,.033,cream,M.METAL)
  if(l===2){
   q.box(x,y+sill-.034,.071,w+.145,.065,.183,board?flashing:cream,M.STONE,61)
   if(first)q.box(x,y+high+.105,.047,w+.246,.206,.113,tint(brick,1.153),M.BRICK,61)
  }
  if(rails)juliet(q,l,x,y+.093,w)
 }
 if(l&&q.len>1.5)for(let s of [-1,1])
  q.front(s*(q.len/2-.084),y+h*.5,.008,.123,h-.049,first?0xac6951:cream,surface)
}

function eaves(f,l){
 // The tall part has two long parallel ridges over the west wing and
 // a series of shorter returns around the mechanical wells. Tops at
 // different heights keep the valleys clean where the hips meet.
 const cover=(x,z,X,Z,eave,peak)=>{
  const westEast=X-x>Z-z
  const w=westEast?Z-z:X-x,d=westEast?X-x:Z-z
  hips(f.sub((x+X)/2,(z+Z)/2,westEast?-pi/2:0),l,w/2,d/2,eave,peak,0x827464,cream)
 }
 cover(-172.188,320.398,-164.253,346.276,12.378,13.584)
 cover(-161.053,319.74,-152.604,342.774,12.407,13.699)
 cover(-170.521,319.215,-153.709,327.824,12.39,13.566)
 cover(-171.75,339.85,-151.446,346.713,12.446,13.552)
 cover(-159.471,334.861,-140.568,342.459,12.368,13.681)
 cover(-133.873,334.884,-114.204,342.176,12.384,13.646)
 cover(-160.552,342.307,-116.3,351.143,12.409,13.938)
 cover(-123.364,326.531,-110.972,334.684,12.444,13.62)
 cover(-123.052,328.53,-115.784,339.115,12.417,13.516)
 cover(-119.799,332.123,-101.518,339.024,12.409,13.53)
 cover(-108.331,334.383,-101.607,346.611,12.398,13.539)
 cover(-121.122,339.826,-102.14,346.569,12.432,13.721)
 for(const [x,z,w,d,h]of [[-141.114,349.22,6.55,4.911,15.047],[-109.524,343.677,3.205,5.642,15.142]]){
  f.box(x,(h+12)/2,z,w,h-12,d,pearl,M.VERTICAL_SIDING,15)
  f.box(x,h-.046,z,w+.264,.092,d+.264,0xbab0a0,M.METAL,31)
 }
 if(l){
  for(const [x,z]of [[-162.402,331.18],[-162.466,338.743],[-112.46,338.693],[-128.537,343.711],[-149.71,344.178]]){
   f.box(x,12.821,z,1.774,.904,1.106,0xb6ac9c,M.METAL,31)
   f.pole(x,z,13.273,.123,.397,0x534d46,M.METAL,.395,10,'end')
  }
 }
}
// Miter the outside corners and inside returns, including the diagonal
// facing El Camino. The projecting ledge casts a continuous line of shade.
function ledge(f,path,base,depth,h,c){
 const dir=([x,z],[X,Z])=>{
  const d=Math.hypot(X-x,Z-z)
  return [(Z-z)/d,(x-X)/d]
 }
 const lip=path.map((p,i)=>{
  const a=dir(path[(i+path.length-1)%path.length],p),b=dir(p,path[(i+1)%path.length])
  const d=depth/(1+a[0]*b[0]+a[1]*b[1])
  return [p[0]+d*(a[0]+b[0]),p[1]+d*(a[1]+b[1])]
 })
 const at=(p,y)=>f.p(p[0],y,p[1])
 for(let i=0;i<path.length;i++){
  const j=(i+1)%path.length,a=path[i],b=path[j],A=lip[i],B=lip[j]
  const y=base,Y=y+h
  f.b.quad(at(B,y),at(A,y),at(A,Y),at(B,Y),c,M.PLANK)
  f.b.quad(at(b,Y),at(B,Y),at(A,Y),at(a,Y),tint(c,.853),M.METAL)
  f.b.quad(at(a,y),at(A,y),at(B,y),at(b,y),tint(c,.91),M.PLANK)
 }
}
export function ivyHouse(f,l){
 ledge(f,entry,9.213,.638,.182,cream)
 ledge(f,entry,9.403,.697,.079,0xbaa993)
 for(const [path,first,last]of [[entry,0,3],[top,3,4]]){
  const points=ring(f,trace(path))
  f.b.poly([points],floor[last],last===3?0xad9d86:0x958779,M.ROOF)
  for(let i=0;i<path.length;i++){
   const [x,z,n,style]=path[i],[X,Z]=path[(i+1)%path.length]
   const q=span(f,X,Z,x,z)
   for(let level=first;level<last;level++){
    if(style==='lobby'&&!level)continue
    windows(q,l,level,n,style)
   }
  }
 }
 eaves(f,l)
}
export function ivyWalls(g,f){
 g.poly(ring(f,trace(entry)),.052)
}
