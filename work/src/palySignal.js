// Embarcadero School / Town & Country. Four mast arms at the vehicle
// entrance, a second signal at the high-visibility student crossing.
import {village,villagePos} from './villagePlan.js'
import {turn,eastPoint,east,west,cross,embarcaderoLights,marketAprons,schoolAprons} from './losTrancosPlan.js'
import {head,pedestrian} from './junctions.js'
import {sign} from './atlas.js'
import {M,pi,TAU,cos,sin,mix,tint,rng} from './palette.js'
import {arrow} from './macArthurPaving.js'

const steel=0x868984,bright=0xb9b7af,black=0x30332e,cream=0xede8d9,amber=0xf1bc4f
const half=pi*.5
// The positive local z of a head looks toward traffic. Use the same
// signalPhase axes as the queues, regardless of the skew in plan.
const masts=[
 [154.03,123.377,west-half,6.541,true,true],
 [187.577,140.48,east+half,6.517,true,true],
 [161.27,139.5,pi,5.633,false,false],
 [184.011,124.37,-.026,10.423,false,false],
 [246.57,129.06,east-half,5.783,true,false,half],
 [252.64,145.041,east+half,6.256,true,false,half]
]
const pushbuttons=[
 [157.03,122.251,-half,true],[183.633,122.967,half,true],
 [165.424,140.208,-half,true],[178.827,141.03,half,true]
]
const bases=[[154.03,123.377],[184.011,124.37],[246.57,129.06]]
export function signalBase(q,l,h){
 const taper=h>5?.142:.103
 q.pole(0,0,0,h,taper,steel,M.METAL,.07,l===2?12:7)
 q.pole(0,0,-.022,.153,taper+.115,0xaaa493,M.CONCRETE,taper+.106,8)
 q.pole(0,0,.126,.095,taper+.094,bright,M.METAL,taper+.094,8)
 q.pole(0,0,.217,.135,taper+.036,steel,M.METAL,taper+.009,9)
 if(!l)return
 q.pole(0,0,h-.042,.117,.084,bright,M.METAL,.057,8)
 if(l===2)for(let j=0;j<4;j++){
  const x=(taper+.044)*cos(j*half),z=(taper+.044)*sin(j*half)
  q.pole(x,z,.204,.067,.019,black,M.METAL,.019,6)
  q.pole(x,z,.218,.028,.038,bright,M.METAL,.038,6)
 }
}
function mast(b,[x,z,a,L,main,light,button],l){
 signalMast(village(b,.139).sub(x,z,a),l,L,main,light,button)
}
export function signalMast(q,l,L,main,light,button){
 const H=light?9.333:6.489
 signalBase(q,l,H)
 const near=[0,5.283,0],end=[-L,6.137,0]
 q.pipe(near,end,.123,steel,M.METAL,.061,10)
 q.pipe([0,4.621,0],end,.065,bright,M.METAL,.039)
 for(let f of [.252,.453,.637])q.pipe([-f*L,mix(4.621,6.137,f),0],[-f*L,mix(5.283,6.137,f),0],.023,steel,M.METAL)
 for(let [u,h,v] of [[0,3.952,.085],[-L,6.074,.042]]){
  const s=q.sub(u,v,0,h)
  if(l){
   s.box(0,0,-.029,.724,1.411,.063,black,M.METAL)
   if(l===2){
    for(let d of [-1,1]){
     s.box(.339*d,0,.006,.019,1.382,.007,0xc4ad52,M.METAL)
     s.box(0,.682*d,.006,.661,.02,.007,0xc4ad52,M.METAL)
     s.box(0,.416*d,-.093,.397,.075,.063,bright,M.METAL)
    }
   }
  }
  head(s,l,main)
 }
 if(light){
  q.pipe([0,H-.417,0],[-1.591,H+.449,0],.059,steel,M.METAL,.043)
  q.pipe([-1.591,H+.449,0],[-2.974,H+.484,0],.043,steel,M.METAL,.036)
  q.box(-3.169,H+.467,0,.761,.128,.327,bright,M.METAL)
  q.box(-3.231,H+.384,0,.521,.047,.244,0xffebc1,M.GLOW)
 }
 if(button)pedestrian(q.sub(0,0,button),l,false)
 if(l)for(let y of [1.83,3.338,4.543,5.462,H-.218]){
  q.pole(0,0,y,.052,.165-.063*y/H,bright,M.METAL,.162-.063*y/H,9)
 }
}
function pedestal(b,[x,z,a,axis],l){
 const q=village(b,.139).sub(x,z,a)
 signalBase(q,l,3.071)
 pedestrian(q,l,axis)
}
function stop(b,[x,z,a],l){
 const q=village(b,.169).sub(x,z,a)
 q.box(0,1.258,0,.073,2.51,.054,steel,M.METAL)
 q.pole(0,0,0,.167,.123,0xaaa397,M.CONCRETE,.114,8)
 for(let [r,z,c]of [[.427,.038,steel],[.421,.046,0xb5231d],[.398,.054,cream],[.38,.061,0xc12924]]){
  const p=j=>q.p(r*cos(TAU*(j+.5)/8),2.256+r*sin(TAU*(j+.5)/8),z)
  for(let i=0;i<8;i++)q.b.tri(p(i),p(i+1),q.p(0,2.256,z),c)
 }
 sign(q,0,2.252,.066,.659,.237,'STOP',cream,'Narrow',659,4)
 if(l)for(let i=0;i<19;i++)q.front(0,.257+.074*i,.029,.023,.018,0x56554e)
}
function streets(b,[base,a,beg,end,side],l){
 const [x,z]=base,q=village(b).sub(x,z,a)
 const stripe=(u,v,t,color,width=.095,h=.015)=>q.flat((u+v)*.5,h,t,v-u,width,color,M.WHITELINE)
 for(let i of [-1,1]){
  stripe(beg,end,.101*i,amber,.092)
  for(let k=beg+2;k<end-3.1;k+=8)stripe(k,k+2.95,i*3.56,cream)
 }
 if(!l)return
 // Concrete patch seams left by induction loops on the approach.
 if(side)for(let s of [1.68,4.81]){
  const start=side>0?beg+4.41:end-4.41
  for(let k of [-1,1]){
   stripe(start-1.113,start+1.113,-s*side+.891*k,0x393734,.022,.007)
   q.flat(start+1.113*k,.007,-s*side,.021,1.803,0x393734,M.ROAD)
  }
 }
}
function schoolPaint(b,market,l){
 const t=village(b),road=t.sub(...turn,east),back=t.sub(...turn,west),school=road.sub(cross,0)
 const bar=(f,u,s)=>f.flat(u,.024,3.33*s,.376,6.473,cream,M.WHITELINE)
 const [[,,T,U],[,,K,L]]=embarcaderoLights
 if(!market){
  bar(back,-T,1);bar(road,U,-1)
  arrow(back.sub(-T-18.884,1.592,half),-1,.025)
  arrow(road.sub(U+4.038,-1.574,-half),-1,.025)
  turnPocket(t,l)
 }else{
  bar(school,-K,1);bar(school,L,-1)
  // Long bars parallel with traffic, with a continuous yellow edge.
  let r=rng(5343)
  for(let i=0;i<16;i++){
   const t=(i+.5)*.821-.821*8
   school.flat(0,.02,t,3.751,.392,tint(0xe8b746,r.b(.885,1.041)),M.WHITELINE)
  }
  for(let i of [-1,1])school.flat(i*1.934,.019,0,.11,13.117,0xe1b54a,M.WHITELINE)
 }
 if(!l)return
 for(let [x,z,a,w,d,taper]of market?marketAprons.slice(0,2):schoolAprons){
  const q=t.sub(x,z,a)
  const p=(u,v,k=0)=>q.p(u,.028+.119*(v-.032)/(d-.032)+k,v)
  const r=w-taper-.088
  b.quad(p(-r,1.003),p(r,1.003),p(r,.306),p(-r,.306),0xeeb335,M.MATTE)
  for(let i=0;i<48;i++)for(let j=0;j<8;j++){
   const u=((i+.5)/24-1)*r,v=.316+j*.087
   if(l===1)q.flat(u,.035+.119*(v-.032)/(d-.032),v,.046,.042,amber)
   else q.pole(u,v,.027+.119*(v-.032)/(d-.032),.009,.021,amber,M.MATTE,.016,5)
  }
 }
}
export function schoolSignals(world,insert){
 const item=(r,draw,rad)=>insert(...villagePos(...r),draw,r,rad)
 const post=(r,draw,rad,w)=>{
  item(r,draw,rad)
  world.nav.disc(...villagePos(...r),w)
 }
 for(const r of masts)post(r,mast,12,.248)
 for(const r of pushbuttons)post(r,pedestal,4,.195)
 for(const r of bases)world.light.add(...villagePos(...r),8.331,.484)
 post([252.672,118.389,pi-.122],stop,4,.103)
 insert(...villagePos(...eastPoint(cross)),schoolPaint,true,16)
 insert(...villagePos(...turn),schoolPaint,false,34)
 const q=splitter(null),end=q.sub(0,splitLength)
 world.nav.wall(q.x,q.z,end.x,end.z,.602)
 const [[,,T,U],[,,K,L]]=embarcaderoLights
 for(let [a,start,end,s] of [[west,-130.985,-T-.27,-1],[east,U+.288,cross-K-.272,1],[east,cross+L+.298,95.593,1]]){
  const n=Math.ceil((end-start)/56)
  for(let i=0;i<n;i++){
   const q=mix(start,end,i/n),p=mix(start,end,(i+1)/n),h=(q+p)*.5
   insert(...villagePos(turn[0]+h*cos(a),turn[1]+h*sin(a)),streets,[turn,a,q,p,i===(s<0?n-1:0)?s:0],.5*(p-q)+1)
  }
 }
}

// Concrete splitter and the paired, repeated arrows on Tower Drive.
// The straight and right-turn lane is shared, with a left-only lane
// against the island. There is no painted transverse zebra here.
const splitLength=14.039
const splitter=b=>village(b).sub(170.724,146.083,-.012)
function turnPocket(q,l){
 const t=splitter(q.b),d=splitLength
 t.box(0,.103,.5*d,1.161,.194,d,0xb5aa94,M.CONCRETE,31)
 for(let z of [0,d])t.pole(0,z,.009,.187,.581,0xb5aa94,M.CONCRETE,.568,l?21:9)
 t.sub(1.112,-1.634,-.011).flat(0,.024,0,11.417,.274,cream,M.WHITELINE)
 t.flat(3.424,.023,6.119,.138,15.244,cream,M.WHITELINE)
 for(let z of [2.33,11.511]){
  arrow(t.sub(1.963,z),-1,.026)
  arrow(t.sub(4.871,z),2,.026)
 }
 if(!l)return
 for(let s of [-1,1])t.flat(.527*s,.204,d*.5,.04,d,0xc0b69f,M.CONCRETE)
 for(let z=.525;z<d;z+=1.983)t.flat(0,.205,z,1.014,.021,0x837d6b,M.CONCRETE)
 t.pole(0,8.176,.194,1.047,.042,steel,M.METAL)
 for(let z of [7.909,8.527])t.box(0,.887,z,.044,.602,.068,black,M.METAL)
 for(let s of [-1,1]){
  const a=t.sub(.057*s,8.123,-half*s)
  a.box(0,1.054,0,1.132,.323,.031,black,M.METAL)
  a.front(0,1.054,.02,1.081,.278,cream,M.METAL)
  if(l===2){
   a.front(0,1.054,.023,.753,.067,black)
   const x=-s
   q.b.tri(a.p(.449*x,1.054,.026),a.p(.282*x,1.173,.026),a.p(.282*x,.936,.026),black,M.METAL)
  }
 }
}
