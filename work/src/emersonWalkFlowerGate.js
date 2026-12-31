// A covered pedestrian gate in the cedar fence on Addison. Build the
// painted flowers directly on the door so they follow the open leaf.
import {M,pi,cos,sin,hypot,round,tint,rng} from './palette.js'
import {wood} from './porchFrame.js'
import {sign} from './atlas.js'

const cedar=0x896349,light=0xa17a54,rail=0x735139,iron=0x39372e
const enamel=0x292b27,wheat=0xf1cc72,brass=0xc49756
const width=1.852

// Paint lines with smoothly joined edges and a dark keyline. A curve
// carries a single strip across the boards even through tight loops.
function vine(q,l,points){
 const pairs=[],n=l===2?8:5
 for(let j=2;j<points.length;j+=6){
  let [x,y,X,Y,u,v,U,V]=points.slice(j-2,j+6)
  for(let i=j===2?0:1;i<=n;i++){
   const t=i/n,s=1-t
   const p=(a,b,c,d)=>s*s*s*a+3*(s*s*t*b+s*t*t*c)+t*t*t*d
   const d=(a,b,c,d)=>s*s*(b-a)+2*s*t*(c-b)+t*t*(d-c)
   const dx=d(x,X,u,U),dy=d(y,Y,v,V),len=hypot(dx,dy)||1
   pairs.push([p(x,X,u,U),p(y,Y,v,V),dy/len,-dx/len])
  }
 }
 for(let [r,z,c] of [[.019,.049,enamel],[.009,.052,0xd88d46]]){
  const p=(a,s)=>q.p(a[0]+s*r*a[2],a[1]+s*r*a[3],z)
  for(let i=1;i<pairs.length;i++){
   const a=pairs[i-1],b=pairs[i]
   q.b.quad(p(a,-1),p(a,1),p(b,1),p(b,-1),c,M.PLA,[-q.v,0,q.u])
  }
 }
}

function leaf(q,x,y,a,w,h,c,l){
 const at=(i,j,z)=>q.p(x+i*cos(a)-j*sin(a),y+i*sin(a)+j*cos(a),z)
 const points=l===2?6:4
 for(let [scale,z,paint] of [[1,.056,enamel],[.816,.059,c]]){
  for(let s of [-1,1]){
   const tone=paint===enamel?paint:tint(paint,s>0?1.141:.867)
   const edge=(i,t)=>{
    const u=i/points-.5
    return at(t*scale*w*(1-4*u*u)*(.834+.32*u)+scale*.26*w*u,scale*u*h,z)
   }
   for(let i=0;i<points;i++){
    if(!i)q.b.tri(edge(i,0),edge(i+1,s),edge(i+1,0),tone,M.PLA,[-q.v,0,q.u])
    else if(i===points-1)q.b.tri(edge(i,0),edge(i,s),edge(i+1,0),tone,M.PLA,[-q.v,0,q.u])
    else q.b.quad(edge(i,0),edge(i,s),edge(i+1,s),edge(i+1,0),tone,M.PLA,[-q.v,0,q.u])
   }
  }
 }
}

function flower(q,x,y,r,l){
 const n=[-q.v,0,q.u],gold=y<1?0xeaaf38:0xf0be43
 for(let i=0;i<4;i++){
  const a=i*pi*.5-.082
  for(let [s,z,c] of [[r,.064,enamel],[r*.82,.067,gold]]){
   const p=(u,v)=>q.p(x+s*(cos(a)*u-sin(a)*v),y+s*(sin(a)*u+cos(a)*v),z)
   q.b.quad(p(.014,.079),p(1.01,.022),p(.978,.829),p(.181,.739),c,M.PLA,n)
   q.b.quad(p(.075,.159),p(.923,.183),p(.851,1.03),p(.033,.949),c,M.PLA,n)
   if(c!==enamel&&l===2)q.b.tri(p(.063,.08),p(.693,.48),p(.4,.69),0xc38332,M.PLA,n)
  }
 }
 q.disk(x,y,.073,.448*r,.448*r,enamel,M.PLA,9)
 q.disk(x,y,.076,.24*r,.24*r,0xffe4a1,M.PLA,7)
 if(l===2)for(let i=0;i<4;i++){
  const a=i*pi*.5+.693
  q.disk(x+.61*r*cos(a),y+.61*r*sin(a),.074,.111*r,.111*r,enamel,M.PLA,6)
 }
}

function paintedPanel(q,l){
 vine(q,l,[-.67,.379,-.834,.94,-.259,.917,.023,.721,
   .215,.583,-.162,.536,-.066,.694, .104,.974,.761,.793,.666,1.334,
   .592,1.77,.21,1.303,.077,1.654])
 vine(q,l,[.59,.405,.343,.173,-.239,.315,-.302,.643,
   -.353,.927,.091,1.066,.327,1.21, .661,1.416,-.074,1.547,-.039,1.317,
   .011,1.073,.298,1.418,.046,1.369])
 vine(q,l,[-.681,1.764,-.434,1.546,-.829,1.367,-.456,1.157,
   -.168,.979,-.644,.844,-.655,1.263, -.689,1.575,-.079,1.604,-.227,1.78])
 const sage=0x8f9b55
 for(let [x,y,a,w,h,c] of [
  [.545,.524,-.91,.111,.355,sage],[.662,.659,.756,.087,.272,0x576d40],
  [-.093,.409,.703,.09,.263,sage],[-.386,.528,.433,.115,.341,0x95a163],
  [-.618,.708,-.768,.089,.29,0x5d733f],[-.687,1.315,.236,.098,.282,sage],
  [-.544,1.507,-.704,.095,.292,0x627f46],[.593,1.358,-1.01,.109,.292,sage],
  [.437,1.514,.453,.131,.374,0x627536],[.683,1.541,-.327,.094,.278,sage]
 ])leaf(q,x,y,a,w,h,c,l)
 for(let [x,y,r] of [[-.667,.414,.122],[.315,.432,.118],[.687,.363,.101],
  [-.686,1.128,.114],[-.694,.894,.113],[.681,.919,.114],[.684,1.141,.117],
  [-.684,1.733,.113],[-.434,1.644,.108],[.678,1.759,.121]])flower(q,x,y,r,l)
}

function door(q,l){
 const paint=0x975e39,base=.189,top=1.949
 const rise=u=>top+.174*(1-(2*u/width)**2)
 for(let j=-3;j<=3;j++){
  const x=j*width/7,d=width/14-.0035,c=tint(paint,1+.048*(j%2))
  const at=(u,y,s)=>q.p(u,y,.0415*s)
  const crown=(u,s)=>at(u,rise(u),s)
  for(let s of [-1,1]){
   const u=x+s*d,v=x-s*d
   q.b.quad(at(v,base,s),at(u,base,s),crown(u,s),crown(v,s),c,M.PLANK)
   q.b.quad(at(u,base,s),at(u,base,-s),crown(u,-s),crown(u,s),tint(c,.83),M.PLANK)
  }
  q.b.quad(crown(x-d,1),crown(x+d,1),crown(x+d,-1),crown(x-d,-1),light,M.PLANK)
  q.flat(x,base,0,d*2,.083,rail,M.PLANK)
 }
 for(let y of [base+.091,top-.094])wood(q,0,y,-.059,width,.102,.068,rail)
 if(!l)return
 q.beam([-.844,.291,-.062],[.844,1.846,-.062],.093,.069,rail,M.PLANK)
 for(let s of [-1,1]){
  wood(q,s*.808,1.06,.047,.022,1.643,.011,enamel)
  wood(q,0,1.074+s*.811,.047,1.625,.022,.011,enamel)
  q.box(.823,1.024+s*.541,.074,.24,.055,.051,iron,M.METAL)
  q.pole(.922,.028,.974+s*.541,.119,.028,iron,M.METAL)
 }
 paintedPanel(q,l)
 q.box(-.867,1.127,.061,.057,.306,.069,iron,M.METAL)
 q.pipe([-.864,1.019,.128],[-.864,1.219,.128],.022,iron,M.METAL)
 for(let s of [-1,1])q.pipe([-.866,1.117+.09*s,.073],[-.866,1.117+.09*s,.138],.019,iron,M.METAL)
 // Oval-ended number plaque on the arched top rail.
 for(let [z,r,c] of [[.078,.106,brass],[.082,.099,enamel]]){
  q.front(0,1.862,z,.408,2*r,c,M.METAL)
  for(let s of [-1,1])q.disk(.204*s,1.862,z,r,r,c,M.METAL,14)
  q.disk(0,1.862,z,.137,r+.049,c,M.METAL,18)
 }
 sign(q,0,1.917,.085,.183,.117,'181',wheat,'Serif',590,6)
 sign(q,0,1.818,.085,.493,.055,'ADDISON AVENUE',wheat,'Serif',570,9)
}

function pendant(f,l){
 const q=f.sub(0,.016)
 wood(q,0,2.478,0,.119,.343,.088,iron)
 q.box(0,2.289,0,.247,.268,.247,l?0xffe0a4:0xe2cfab,M.GLASS)
 for(let s of [-1,1])q.box(0,2.292+s*.127,0,.297,.034,.296,iron,M.METAL)
 if(!l)return
 for(let s of [-1,1])for(let t of [-1,1]){
  const x=.121*s,z=.121*t
  q.box(x,2.296,z,.022,.257,.021,iron,M.METAL)
  q.box(x,2.296,z*.419,.015,.261,.014,iron,M.METAL)
  q.box(x*.399,2.296,z,.013,.256,.015,iron,M.METAL)
 }
 q.box(0,2.373,0,.267,.016,.269,iron,M.METAL)
}

function roof(f,l){
 const c=0x685044
 for(let s of [-1,1]){
  f.beam([0,2.966,0],[s*1.319,2.383,0],.101,1.947,c,M.ROOF)
  wood(f,s*.966,2.407,0,.159,.178,1.811,rail)
  for(let z of [-.884,.889])f.beam([0,2.863,z],[s*1.304,2.286,z],.132,.111,cedar,M.PLANK)
  if(!l)continue
  for(let i=0;i<7;i++){
   const x=.101+i*.186,y=3.037-.442*x
   f.beam([s*(x-.101),y+.035,0],[s*(x+.101),y-.054,0],.045,1.952,tint(c,1+.034*(i%3)),M.SHAKE)
  }
  wood(f,s*1.296,2.359,0,.097,.109,1.962,light)
 }
 wood(f,0,3.064,0,.154,.082,1.984,rail)
 for(let z of [-.773,.654])wood(f,0,2.488,z,2.195,.158,.143,cedar)
 wood(f,0,2.708,0,.175,.16,1.905,rail)
 pendant(f,l)
}

// Dog-eared cedar planks. Only the nearest pass needs bevelled ends.
export function pickets(f,w,h,l,nav,color=cedar){
 if(nav){nav.rect(f,0,0,w,.142,.031);return}
 const s=rng(w*425+.791)
 if(!l){wood(f,0,.119+h/2,0,w,h,.057,color);return}
 const n=round(w/.164),step=w/n
 for(let i=0;i<n;i++){
  const x=((i+.5)/n-.5)*w,c=tint(color,s.b(.855,1.144)),a=.116,b=a+h+s.b(-.021,.015)
  const rise=l===2?.04:0,y=b-rise,d=step*.478
  wood(f,x,(y+a)/2,0,d*2,y-a,.049,c)
  if(!rise)continue
  // The crown follows a pair of clipped 45 degree ends.
  const at=(u,H,v)=>f.p(x+u,H,v*.0245)
  for(let side of [-1,1]){
   const r=d*side,k=(d-rise)*side
   f.b.quad(at(-r,y,side),at(r,y,side),at(k,b,side),at(-k,b,side),c,M.PLANK)
   f.b.quad(at(r,y,side),at(r,y,-side),at(k,b,-side),at(k,b,side),c,M.PLANK)
  }
  f.flat(x,b,0,2*(d-rise),.049,light,M.PLANK)
  f.disk(x,b-.129,.026,.008,.008,iron,M.METAL,5)
 }
 for(let y of [.264,h-.019])wood(f,0,y,-.057,w,.077,.077,tint(color,.857))
 const posts=Math.max(1,round(w/2.176))
 for(let i=0;i<posts;i++)wood(f,((i+.5)/posts-.5)*w,h/2+.054,-.108,.116,h-.02,.112,rail)
}

export function flowerGate(f,l,nav){
 const doorframe=f.sub(.916,-1.222,1.206).sub(-width*.5,0)
 for(let s of [-1,1]){
  const side=f.sub(s*1.029,-.607,s*pi/2)
  pickets(side,1.204,1.938,l,nav)
  if(!nav)for(let z of [-1.221,-.072])wood(f,1.029*s,1.271,z,.164,2.426,.161,rail)
 }
 if(nav){
  nav.rect(doorframe,0,0,width,.084,.026)
  return
 }
 door(doorframe,l)
 for(let s of [-1,1])f.box(.975,1.024+s*.541,-1.193,.142,.064,.116,iron,M.METAL)
 roof(f.sub(0,-.648),l)
 const box=f.sub(1.472,0)
 box.box(0,1.412,.109,.547,.266,.183,0x313633,M.METAL)
 box.box(0,1.536,.113,.582,.041,.219,0x384342,M.METAL)
 if(l){
  box.box(0,1.451,.208,.187,.059,.024,0x385576,M.METAL)
  for(let s of [-1,1])box.disk(s*.066,1.449,.225,.008,.008,iron,M.METAL,6)
  box.front(0,1.503,.205,.41,.019,0x222723)
 }
}
