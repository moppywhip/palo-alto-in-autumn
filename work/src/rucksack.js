import {Frame} from './mesh.js'
import {TAU,pi,cos,sin,abs,mix,max} from './palette.js'
import {lineOf,thread,curve,bell,patch} from './tailor.js'
import {belt,harness} from './webbing.js'
import {bind} from './person.js'

const canvas=0xbc6133,flame=0xc96d37,saddle=0x79412a,welt=0x854122,brass=0xc99852
const root=v=>Math.sign(v)*Math.pow(abs(v),.463)
const shape=x=>Math.pow(max(0,1-Math.pow(abs(x),2/.463)),.463/2)
const shell=[
 [.96,.176,.058,.115],[.982,.178,.071,.133],[1.021,.18,.085,.144],
 [1.057,.18,.088,.15],[1.118,.182,.087,.146],[1.165,.18,.086,.143],
 [1.199,.18,.083,.14],[1.276,.18,.08,.136],[1.327,.177,.075,.13],
 [1.371,.179,.053,.105]
]
const base=[
 [.949,.174,.052,.109],[.954,.178,.068,.128],[.966,.18,.078,.14],
 [.99,.181,.085,.147],[1.017,.181,.091,.152],[1.024,.181,.092,.153],
 [1.03,.181,.089,.151]
]
const flap=[
 [1.215,.187,.076,.125],[1.223,.189,.091,.144],[1.239,.187,.095,.146],
 [1.287,.185,.094,.147],[1.333,.184,.088,.146],[1.359,.183,.078,.141],
 [1.381,.181,.062,.131],[1.391,.18,.039,.117],[1.395,.181,.012,.106]
]
const pouch=[
 [1.042,.257,.013,.082],[1.048,.259,.03,.101],[1.063,.262,.039,.112],
 [1.092,.262,.045,.114],[1.133,.261,.041,.114],[1.159,.26,.039,.113],
 [1.167,.259,.035,.106],[1.174,.254,.019,.092]
]
// A single surface describes a panel and seats all hardware that goes
// through it. Width varies with height. The canvas is tight along the
// flap straps and bunches by the binding and the seams of the pocket.
function panel(q,l,cuts,c){
 const lo=cuts[0][0],hi=cuts[cuts.length-1][0]
 const evalAt=(x,y,k,r,w,f,extra=0)=>{
  const u=x/w,v=(y-lo)/(hi-lo)
  let dy=0,p=0,dye=1
  if(cuts===flap){
   const pull=bell(abs(x)-.082,.019),roll=bell(y-1.226,.006)
   const ripple=bell(y-1.31-.313*abs(x)+.006*cos(58*x),.019)
   dy=(-.009*pull+.007*u*u+.0034*sin(x*31+.42))*(1-v)
   p=(.0036*sin(62*x+y*12)-.005*pull+.0028*ripple-.0017*cos(83*x-4*y))*sin(pi*v)
   dye=.956+.051*v+.102*roll+.027*ripple-.143*pull
  }else if(cuts===shell){
   const wrinkle=bell(y-1.071+.037*u+.006*sin(31*x),.018)
   p=.0032*sin(x*77-y*15)+.0024*cos(58*x+43*y)+.0035*wrinkle
   dy=.0056*sin(x*23+y*3)
   dye=.991-.214*bell(y-1.224,.031)-.115*bell(y-1.024,.016)
  }else if(cuts===base){
   dy=.0034*v*v*(1-cos(u*3)+.3*sin(34*x))
   p=.0013*cos(47*x+y*42)*sin(pi*v)
   dye=.87+.163*v+.084*bell(abs(u)-.846,.139)
  }else{
   const band=bell(y-1.145+.007*u*u,.005)
   const pinch=bell(y-1.066-.018*abs(u),.012)
   p=sin(pi*v)*(.00183*cos(69*x+y*47)-.0026*pinch-.0022*band)
   dy=.00226*sin(31*x+.25)-.0049*u*u
   dye=.987-.138*band-.089*pinch
  }
  return [q.p(x,y+dy,k+(r+p)*f+extra),c,77,dye+.036*f]
 }
 const top=l===2,cols=top?60:l?32:16,rows=top?(cuts===base?12:24):l?11:5
 const around=(u,y)=>{
  const [k,r,w]=curve(cuts,y)
  return evalAt(-w*root(sin(u*TAU)),y,k,r,w,root(cos(u*TAU)))
 }
 patch(q.b,cols,rows,(u,v)=>around(u,mix(lo,hi,v)))
 for(let i of [0,1]){
  const y=mix(lo,hi,i),[k]=curve(cuts,y),center=q.p(0,y,k)
  for(let j=0;j<cols;j++){
   const a=around(j/cols,y)[0],b=around((j+1)/cols,y)[0]
   q.b.tri(center,i?b:a,i?a:b,c,77,[0,2*i-1,0])
  }
 }
 const front=(x,y,add=0)=>{
  const [k,r,w]=curve(cuts,y)
  return evalAt(x,y,k,r,w,shape(x/w),add)[0]
 }
 front.ring=(y,r,col,n=52)=>{
  const pts=Array.from({length:n},(_,i)=>around(i/n,y)[0])
  thread(q.b,pts,r,col,77,6,true)
 }
 return front
}

function stitch(b,n,path,c=0xc9955d,w=.00078){
 for(let i=0;i<n;i++)b.tube(path(i/n),path((i+.55)/n),w,w,c,77,5,false)
}
function raised(b,path,r,c,count=32,m=77){
 thread(b,lineOf(count,path),r,c,m,7)
}

function fasten(q,l,d,cover,body){
 const b=q.b,x=d*.082
 // Fold the tip back through a brass buckle. Follow the actual roll of
 // the flap instead of leaving a rigid strip suspended in front of it.
 const guide=[]
 for(const [h,w,t,part] of [
  [1.17,.004,.005,body],[1.175,.010,.006,body],[1.189,.011,.01,body],
  [1.203,.011,.018,body],[1.215,.011,.027,body],
  [1.23,.011,.008,cover],[1.253,.011,.005,cover],
  [1.281,.011,.004,cover],[1.306,.011,.004,cover],
  [1.318,.011,.003,cover],[1.326,.009,.003,cover],[1.33,.002,.002,cover]
 ]){
  const [X,Y,Z]=part(x,h,t)
  guide.push([X,Y,Z,-1,0,d*.044,w,.0033])
 }
 const strip=belt(b,guide,0x6e3824,l,36,0x955737,0xca9053)
 const rivet=(p,r,c)=>b.ball(p,.00173,r,r,c,17,12,7)
 const anchor=body(x,1.202,.026)
 const edge=(u,v,h=0)=>[anchor[0]-h-v*.334,anchor[1]+v,anchor[2]+u]
 const loop=lineOf(l===2?26:13,u=>edge(.0153*root(cos(u*TAU)),.0141*root(sin(u*TAU))))
 thread(b,loop,.00243,brass,17,8)
 b.tube(edge(.0005,-.014),edge(.0005,.015,.001),.00175,.00189,0xe1bc77,17,8,true)
 rivet(strip(.886)(0,1,.0008),.00338,brass)
 rivet(strip(.052)(0,1,.001),.00259,brass)
 if(l===2){
  for(let u of [.313,.392,.482])rivet(strip(u)(0,1),.00156,0x352217)
  patch(b,9,2,(u,v)=>[strip(.701+.041*v)(u*2.21-1.104,1,.0012),0x864727,77],false)
  for(let s of [-1,1]){
   b.tube(edge(s*.008,-.0143),edge(s*.0125,-.0143),.0034,.0031,0xe2b976,17,8,false)
  }
 }
}

function insignia(q,l,cover){
 const b=q.b
 // Cotton tape around an embroidered redwood and a little harvest sun.
 const badge=(u,v,extra=0)=>cover(u,1.294+v,.003+extra)
 const edge=t=>badge(.04*root(cos(TAU*t)),.028*root(sin(TAU*t)),.0009)
 patch(b,28,6,(u,v)=>[badge(.04*root(cos(TAU*u))*(.001+.999*v),.028*root(sin(TAU*u))*(.001+.999*v)),0x1e3b36,77],true,true)
 raised(b,edge,.00223,0xd5b880,l===2?43:23)
 function mark(points,c,z){
  const tip=badge(...points[0],z)
  for(let i=2;i<points.length;i++)b.tri(tip,badge(...points[i],z),badge(...points[i-1],z),c,77,[-1,0,0])
 }
 const trunk=-.0034
 mark([[trunk-.0016,-.022],[trunk+.0016,-.022],[trunk+.001,.012],[trunk-.001,.012]],0xcd9a57,.0019)
 for(let j=0;j<4;j++){
  const v=-.015+j*.0083,w=.023-.0041*j
  mark([[trunk,v+.0125],[trunk-w,v+.001],[trunk-w*.41,v],[trunk,v-.0008],[trunk+w*.716,v+.00064],[trunk+w,v+.0015]],j===3?0xffefbe:0xeaddb2,.00234+.0003*j)
 }
 if(l===2){
  const p=badge(.0197,.0117,.00248)
  b.ball(p,.00102,.00466,.00466,0xf7ad4b,77,16,8)
  stitch(b,41,t=>badge(.0367*root(cos(TAU*t)),.0246*root(sin(TAU*t)),.00064),0xbf9d69,.00053)
  for(let j=0;j<3;j++){
   const v=j*.0084-.0116,w=.0126-.003*j
   raised(b,t=>badge(trunk-w+2*t*w,v+.0015*(1-abs(2*t-1)),.0035),.00051,0xccab73,7)
  }
 }
}

function zipper(q,l,pocket){
 const b=q.b
 const zip=(t,h=0,z=0)=>{
  const u=2*t-1
  return pocket(.105*u,1.146-.0041*u*u+.0018*sin(5*u)+h,z)
 }
 raised(b,t=>zip(t,.0031,.00041),.0035,welt)
 raised(b,t=>zip(t,0,.0014),.00296,0x43271f)
 raised(b,t=>zip(t,.0066,.00079),.00177,0xe99152)
 if(l===2){
  for(let j=0;j<=51;j++){
   const t=j/51,s=j%2?1:-1
   b.tube(zip(t,.00069*s,.0041),zip(t+.0066,-.00088*s,.0049),.00103,.00104,j%2?brass:0x91633c,17,5,false)
  }
  for(let s of [1,-1])stitch(b,31,t=>zip(t,.0094*s,.00021),0xe0965b)
  stitch(b,28,t=>pocket(t*.196-.098,1.059,.0003))
  const [X,Y,Z]=zip(.786,.00031,.0065)
  q.box(Z,Y,-X,.011,.009,.006,brass,17)
  const ring=lineOf(17,t=>[X-.006-.005*sin(t*TAU),Y-.007+.009*cos(t*TAU),Z])
  thread(b,ring,.00171,0xbe8d54,17,7)
  const tag=[[.014,0,.003,.002],[.02,.001,.004,.0017],[.032,.006,.005,.0016],
   [.049,.011,.005,.0015],[.070,.015,.005,.0015],[.074,.016,.003,.0014]]
  belt(b,tag.map(([v,x,w,k])=>[X-.008-.006*sin(29*(v-.011)),Y-v,Z+x,-1,0,.1,w,k]),0x492b22,l,15,0x76452c)
  b.ball([X-.0124,Y-.021,Z+.0014],.0021,.0022,.0022,brass,17,9,6)
 }
}

function horizon(q,pocket){
 // A small enamel pin. Hill shadows, a streak of alpenglow and the sun.
 const [d,y,x]=pocket(-.058,1.103,.0017)
 const p=q.sub(x,-d,-.09,y)
 p.disk(0,0,.0005,.0177,.0177,0xc59758,17,28)
 p.disk(0,0,.0012,.0156,.0156,0x203448,77,28)
 p.disk(-.004,.0053,.002,.0054,.0054,0xffad34,77,20)
 for(let i of [-1,1]){
  const X=.004*i,k=.0026+i*.00031
  q.b.tri(p.p(X-.0094,-.006,k),p.p(X+.0094,-.006,k),p.p(X+.0017,.0039,k),i===1?0xd5dbad:0x629493,77,[-1,0,0])
 }
 p.front(0,-.008,.0033,.019,.0015,0xf3a361,77)
}

function flask(q,l){
 const t=q.sub(.154,.186),b=t.b,n=l===2?24:12
 const enamel=0x8caa9f
 t.pole(0,0,1.086,.137,.0312,0x829e97,17,.0312,n)
 t.pole(0,0,1.204,.021,.0336,enamel,17,.0336,n)
 t.pole(0,0,1.225,.014,.0336,enamel,17,.0256,n)
 t.pole(0,0,1.239,.009,.0253,0xcdc6ac,17,.0254,n)
 t.pole(0,0,1.245,.021,.027,0x293736,77,.027,n)
 t.pole(0,0,1.266,.004,.027,0x354643,77,.025,n)
 const hoop=t.sub(0,0,-.477)
 hoop.ring(0,1.267,0,.015,.018,.007,0x273632,77,16)
 if(l===2){
  for(let j=0;j<26;j++){
   const a=j*TAU/26,x=.027*cos(a),z=.027*sin(a)
   t.pipe([x,1.25,z],[x,1.263,z],.00086,0x43534e,77,.00086,4)
  }
 }
 // Gather the canvas under the elastic top band.
 const sleeve=(a,v,h=0)=>{
  const y=1.046+.128*v+.0064*v*sin(a*2-.213)
  const pull=.0025*bell(v-.884,.053)
  const r=.0394+.00281*sin(4.78*v)+sin(a*9+v*2.35)*.00135*v-pull+h
  return [t.p(cos(a)*r,y,sin(a)*r),0x9f492a,77,.86+.13*v-39*pull]
 }
 patch(b,l===2?36:18,l===2?15:7,(u,v)=>sleeve(u*TAU,v))
 t.pole(0,0,1.026,.022,.024,welt,77,.0394,n)
 for(let v of [.069,.926,.998])raised(b,t=>sleeve(t*TAU,v,.0002)[0],.00268,saddle,n+1)
 if(l===2)stitch(b,33,t=>sleeve(TAU*t,.075,.00281)[0],0xd6975e)
}

export function pack(b,l,bone){
 const k=b.vi,q=new Frame(b,0,0,pi*.5)
 const main=panel(q,l,shell,canvas),boot=panel(q,l,base,saddle)
 const cover=panel(q,l,flap,flame),pocket=panel(q,l,pouch,0xba5b31)
 if(l){
  harness(b,l)
  boot.ring(1.0236,.00378,0x81432a)
  cover.ring(1.226,.00333,0x873716)
  pocket.ring(1.067,.00234,0x893c24)
  for(let d of [-1,1])fasten(q,l,d,cover,main)
  insignia(q,l,cover)
  zipper(q,l,pocket)
  flask(q,l)
 }
 if(l===2){
  horizon(q,pocket)
  cover.ring(1.232,.00166,0xe68247)
  stitch(b,39,t=>boot(.268*t-.134,1.012,.0003),0xd08c51,.00071)
  stitch(b,39,t=>cover(.274*t-.137,1.235,.0002),0xffae66)
  for(let d of [-1,1]){
   raised(b,t=>main(.119*d,1.024+.206*t,.0013),.00226,0x873d20)
   raised(b,t=>cover((.123-.01*t**9)*d,1.229+.1648*t,.0016),.00263,0x984222)
  }
 }
 bind(b,k,bone)
}
