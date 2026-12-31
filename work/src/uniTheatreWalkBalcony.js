// Across the rear of the theatre the upper seats are visible from the
// orchestra. The front rail bends gently forward around the side blocks.
import {M,pi,TAU,sin,cos,abs} from './palette.js'
import {pic} from './atlas.js'
import {house,galleryStart,stepPitch,loge,upperRows,soffit,balconyNose} from './uniTheatreWalkHousePlan.js'
import {ebony,oak,honey,bronze,walnut,cream,plaster,gild} from './uniTheatreWalkDecor.js'
import {pendant} from './uniTheatreWalkCeiling.js'
const sides=[-1,1],wood=M.PLANK,casting=M.STUCCO,metal=M.METAL
const {half}=house
const shell=0xdba878,straw=0xe3bd88

function stencil(){
 return pic('221 balcony palmettes',464,258,(g,w,h)=>{
  g.fillStyle='#e7bf92';g.fillRect(0,0,w,h)
  for(let i=0;i<2;i++){
   g.save();g.translate(116+i*232,145)
   const c=i?'#a35d3c':'#81865e'
   g.strokeStyle=c;g.lineWidth=5
   g.beginPath();g.moveTo(0,-93);g.lineTo(0,71);g.stroke()
   for(let j=0;j<3;j++)for(let s of sides){
    g.save();g.translate(0,j*31-46);g.scale(s,1)
    const d=j===1?61:51
    g.beginPath();g.moveTo(0,13);g.bezierCurveTo(12,-3,28,9,d,-16)
    g.bezierCurveTo(d-26,21,12,5,0,13);g.stroke()
    g.fillStyle=c;g.beginPath();g.ellipse(d,-12,8,17,.968,0,TAU);g.fill()
    g.restore()
   }
   for(let j=-2;j<=2;j++){
    g.save();g.translate(0,-63);g.rotate(.506*j)
    g.fillStyle=c;g.beginPath();g.ellipse(0,-24,8,21,0,0,TAU);g.fill()
    g.restore()
   }
   g.beginPath();g.arc(0,41,11,0,TAU);g.fillStyle=c;g.fill()
   for(let s of sides){
    g.beginPath();g.moveTo(0,33);g.bezierCurveTo(s*53,7,s*41,74,s*64,48)
    g.bezierCurveTo(s*57,85,s*27,33,s*36,36);g.stroke()
   }
   g.restore()
  }
 })
}

const nose=x=>balconyNose+.0055*x*x
function apron(q,l){
 const n=l===2?14:6
 const p=(x,y,t=0)=>q.p(x,y,-nose(x)-t)
 q.box(0,3.981,-balconyNose*.5,2*half,.578,balconyNose,0xd2a17b,casting,45)
 q.box(0,3.452,-8.657,2*half,.471,.638,0xc18c61,casting,47)
 for(let j=0;j<n;j++){
  const x=half*(j*2/n-1),X=x+half*2/n
  const A=nose(x),B=nose(X)
  const strip=(d2,x2,y,w,c,m)=>{
   q.b.quad(p(X,y,d2),p(x,y,d2),p(x,y+w,x2),p(X,y+w,x2),c,m)
  }
  strip(0,0,3.37,1.208,shell,casting)
  q.b.quad(p(x,3.37),p(X,3.37),q.p(X,3.37,-13.647),q.p(x,3.37,-13.647),shell,casting)
  q.b.quad(q.p(x,3.37,-13.647),q.p(X,3.37,-13.647),q.p(X,3.776,-13.647),q.p(x,3.776,-13.647),shell,casting)
  q.b.quad(p(x,4.576,-.225),p(X,4.576,-.225),p(X,4.576),p(x,4.576),straw,casting)
  q.b.quad(p(x,4.187,-.225),p(X,4.187,-.225),p(X,4.576,-.225),p(x,4.576,-.225),shell,casting)
  if(l<2)continue
  q.b.quad(p(X,3.507,.012),p(x,3.507,.012),p(x,4.476,.012),p(X,4.476,.012),
   0xfff2d6,M.SIGN,null,stencil())
  for(let [y,r,c]of [[3.421,.097,honey],[3.51,.026,gild],[4.514,.061,gild],[4.574,.068,walnut]]){
   q.beam([x,y,-A],[X,y,-B],r,.083,c,wood)
  }
  q.pipe([x,4.776,-A+.034],[X,4.776,-B+.034],.044,walnut,wood,.044,7,false)
  q.pole(x,-A+.034,4.575,.203,.026,bronze,metal,.023,6,false)
 }
 if(l===2)for(let d of soffit)for(let x of [-5.201,0,5.201]){
  pendant(q.sub(x,-d,0,3.49),l,true)
 }
}

function upperDeck(q,l){
 const d=(i,x)=>galleryStart+stepPitch/2-i*stepPitch+.0055*x*x
 const h=i=>loge(i)
 const p=(x,i,y)=>q.p(x,y,-d(i,x))
 const slab=(i,j,a,b,low,top)=>{
  const n=Math.ceil((b-a)/1.597)
  for(let k=0;k<n;k++){
   const x=a+(b-a)*k/n,X=a+(b-a)*(k+1)/n
   q.b.quad(p(x,j,top),p(X,j,top),p(X,i,top),p(x,i,top),0x7f3832,M.FABRIC)
   q.b.quad(p(X,i,low),p(x,i,low),p(x,i,top),p(X,i,top),0x71322d,wood)
  }
 }
 for(let i=0;i<upperRows;i++){
  const opening=i>=2&&i<11,top=h(i),bottom=i?h(i-1):4.127
  for(let s of sides){
   slab(i,i+1,s<0?-half:4.683,s<0?-4.683:half,bottom,top)
   slab(i,i+1,s<0?-3.324:opening?1.662:0,s<0?opening?-1.662:0:3.324,bottom,top)
   const a=s<0?-4.683:3.324,b=s<0?-3.324:4.683
   slab(i,i+.5,a,b,bottom,(bottom+top)*.5)
   slab(i+.5,i+1,a,b,(bottom+top)*.5,top)
   if(l===2){
    const m=(bottom+top)*.5
    for(let [j,y]of [[i,m],[i+.5,top]]){
     q.b.quad(p(a,j+.035,y+.003),p(b,j+.035,y+.003),p(b,j,y+.003),p(a,j,y+.003),honey,metal)
    }
   }
  }
 }
 // The stair opening between the two centre blocks cuts down to the
 // illuminated landing. Keep its enclosure above the cross-aisle ceiling.
 for(let s of sides){
  const a=s*1.608
  for(let t of sides){
   const x=a+t*.064
   q.b.quad(q.p(x,4.148,-11.894),q.p(x,4.148,-4.078),q.p(x,7.692,-4.078),q.p(x,4.992,-11.894),0xbb8358,casting,[t,0,0])
  }
  q.beam([a,4.992,-11.887],[a,7.59,-4.139],.125,.197,walnut,wood)
 }
 q.box(0,7.168,-4.858,3.296,.902,2.627,oak,wood)
 q.box(0,5.474,-4.798,3.162,2.719,2.529,plaster,casting,9)
 q.box(0,6.843,-6.118,3.282,.297,.134,walnut,wood)
 q.box(0,4.411,-11.953,3.401,.504,.117,shell,casting,15)
 q.box(0,4.682,-11.944,3.488,.087,.222,walnut,wood,31)
 q.box(0,7.49,-2.079,2*half,.337,1.84,0x7c3c32,wood,17)
}
function projection(q,l){
 const p=q.sub(0,-1.284,pi)
 p.box(0,10.551,-.235,21.165,5.952,.47,plaster,casting,29)
 p.box(0,11.254,.043,7.536,2.767,.14,0xe5be8b,casting,29)
 for(let s of sides){
  p.box(s*3.752,11.183,.108,.127,2.898,.268,honey,wood,29)
  p.box(s*7.473,9.965,.009,4.772,4.442,.126,straw,casting,29)
  p.box(s*7.475,9.973,.079,4.392,4.155,.044,0xe7c7a4,casting,1)
 }
 p.box(0,12.618,.139,7.665,.117,.271,honey,wood,45)
 for(let [x,y,w,h]of [[-2.943,11.89,.574,.509],[-2.064,11.238,.352,.29],[-1.501,11.89,.613,.496],
  [-.583,11.184,.363,.301],[.089,11.89,.548,.476],[.915,11.132,.449,.287],[1.611,11.861,.488,.411],[2.749,11.557,1.291,.739]]){
  p.box(x,y,.139,w+.094,h+.092,.11,walnut,wood,61)
  p.front(x,y,.201,w,h,0x312729,M.MATTE)
  p.front(x,y+.039,.208,w-.047,h-.078,0x191e20,metal)
  if(l===2&&w>.529){
   p.disk(x,y,.214,.109,.111,bronze,metal,10)
   p.disk(x,y,.221,.076,.076,0x364549,M.CHROME,9)
   p.disk(x-.019,y+.018,.227,.018,.018,0xffcd94,M.GLOW,6)
  }
 }
 for(let s of sides)p.beam([0,13.618,.098],[s*10.413,12.336,.098],.24,.38,honey,casting)
}

export function balcony(q,l){
 apron(q,l)
 if(l<2)return
 upperDeck(q,l)
 projection(q,l)
}
