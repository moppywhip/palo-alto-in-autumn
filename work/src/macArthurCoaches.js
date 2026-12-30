// Full-size low-floor buses. Local +X on export matches motors.js.
// Each wheel's local axle is packed like the moving cars. A parked
// vehicle instead bakes to the same block as its bay and ignores spin.
import {Frame} from './mesh.js'
import {M,pi,TAU,abs,sin,cos,max,min,clamp,mix,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {body,glass,blue,deep,red,cardinal,ivory,powder,silver,ink,grey,livery,display,access} from './macArthurCoachPaint.js'
import {shuttleCabin,tintedPane} from './shuttleCabin.js'
import {coachNose} from './macArthurCoachNose.js'
const tyre=0x222628,black=0x171b21,orange=0xf79935
const BW=1.284,R=.485
export const coachSpecs=[
 {len:18.31,axles:[-6.055,.846,6.484],joint:-1.348,doors:[-4.009,2.1,7.844],rapid:true,
  route:'522',label:'522  RAPID  EASTRIDGE',low:0xbec5cc,top:blue},
 {len:18.32,axles:[-6.091,.807,6.462],joint:-1.374,doors:[-4.154,2.27,7.849],sam:true,
  route:'ECR',label:'ECR  DALY CITY',low:deep,top:ivory},
 {len:11.196,axles:[-2.89,3.24],doors:[-1.473,4.478],card:true,route:'RP',label:'RP   RESEARCH PARK',low:ivory,top:ivory},
 {len:12.23,axles:[-3.216,3.46],doors:[-1.66,4.911],route:'21',label:'21   SANTA CLARA',low:ivory,top:blue},
 {len:11.196,axles:[-2.89,3.24],doors:[-1.473,4.478],card:true,route:'X',label:'X    CAMPUS',low:ivory,top:ivory},
 {len:11.196,axles:[-2.89,3.24],doors:[-1.473,4.478],card:true,route:'P',label:'P   CAMPUS OVAL',low:ivory,top:ivory}
]
function wheel(f,z,l,s,steer,move){
 // Section through the sidewall. Split the bevel from the tread
 // and from the bright rolled lip of the aluminium hub.
 const q=f.sub(s*(BW-.195),z,-s*pi/2),n=l>1?28:l?16:9
 const b=f.b,first=b.vi
 // Flat, untextured discs share their rim vertices. A convex fan from
 // one rim point keeps the circular outline and the same face normal.
 const disk=(x,y,z,w,h,c,m,N)=>{
  const start=b.vi,normal=[-q.v,0,q.u]
  b.space(N,3*(N-2))
  for(let k=0;k<N;k++){
   const angle=k*TAU/N,dx=w*cos(angle),dy=h*sin(angle)
   b.vert(q.p(x+dx,y+dy,z),normal,c,m,w+dx,h+dy,1)
   if(k>1)b.idx(start,start+k-1,start+k)
  }
 }
 q.pipe([0,R,-.176],[0,R,.108],R,tyre,M.MATTE,R,n,'start')
 q.pipe([0,R,.108],[0,R,.152],R,tyre,M.MATTE,R-.036,n,false)
 q.pipe([0,R,.152],[0,R,.172],R-.036,0x2c3032,M.MATTE,R-.095,n,'end')
 disk(0,R,.174,.302,.302,0x787e7e,M.METAL,n)
 if(l){
  q.ring(0,R,.176,.319,.319,.037,0x1a1d1e,M.MATTE,n,0,TAU)
  q.ring(0,R,.181,.256,.256,.044,0xd5d8d3,M.CHROME,n,0,TAU)
  disk(0,R,.185,.249,.249,steer?0xbec0bb:0x878b88,M.METAL,n)
  for(let j=0;j<10;j++){
   const a=(j+.27)*TAU/10
   disk(.197*cos(a),R+.197*sin(a),.188,.043,.043,0x292f32,M.MATTE,l>1?8:5)
   if(l>1)disk(.114*cos(a),R+.114*sin(a),.191,.013,.013,0xd1d2cb,M.CHROME,6)
  }
  q.pipe([0,R,.185],[0,R,steer?.241:.208],.099,0xa5aaa9,M.METAL,.093,12,'end')
  disk(0,R,steer?.243:.21,.069,.069,0x777b7a,M.CHROME,10)
  if(l>1){
   for(let a of [.39,.415])q.ring(0,R,.17,a,a,.008,0x1a1c1c,M.MATTE,n,0,TAU)
   disk(0,R,steer?.244:.214,.029,.029,silver,M.METAL,9)
  }
 }
 if(move)for(let i=first;i<b.vi;i++){
  b.v[i*5+3]=64+z
  b.v[i*5+4]=R
 }
}
function skirt(q,x,X,c,l){
 if(X-x<.01)return
 const w=X-x,u=(x+X)*.5
 q.box(u,.652,-.073,w,.822,.146,c,body,63,.907)
 q.box(u,.236,-.049,w,.058,.096,ink,M.MATTE)
 if(!l)return
 const n=max(1,Math.round(w/1.485))
 for(let i=0;i<n;i++){
  const v=x+(i+.5)*w/n
  if(i>0)q.front(x+i*w/n,.673,.012,.013,.754,grey)
  if(w/n>.512){
   q.front(v,.38,.012,.143,.032,grey,M.METAL)
   q.disk(v,.379,.014,.011,.011,ink,M.METAL,6)
  }
 }
 q.front(u,.296,.012,w,.029,tint(c,.738),M.METAL)
}
function arch(q,x,c,l){
 const radius=.579
 const p=(a,z)=>q.p(x+radius*cos(a),R+radius*sin(a),z)
 const n=l>1?16:8
 for(let i=0;i<n;i++){
  const a=i*pi/n,b=(i+1)*pi/n
  const t=p(a,0),u=p(b,0)
  const y=R+radius
  if(i!==n/2&&i+1!==n/2)q.b.quad(t,q.p(x+radius*cos(a),y,0),q.p(x+radius*cos(b),y,0),u,c,body)
  else if(i===n/2)q.b.tri(t,q.p(x+radius*cos(b),y,0),u,c,body)
  else q.b.tri(t,q.p(x+radius*cos(a),y,0),u,c,body)
  q.b.quad(t,u,p(b,-.31),p(a,-.31),0x22292d,M.MATTE)
 }
 q.ring(x,R,.018,.559,.559,.055,0x41474a,M.METAL,n,0,pi)
 if(l)q.ring(x,R,.021,.566,.566,.016,silver,M.METAL,n,0,pi)
 for(let s of [-1,1])q.box(x+.583*s,.346,.008,.052,.275,.04,0x44454a,M.MATTE)
}
function glassBay(f,x,X,o,i,l){
 if(X-x<.023)return
 const w=X-x,u=(x+X)*.5
 if(o.cabin&&w>.197){
  // Rail ends terminate inside the posts. The back and front of each
  // sash remain visible from the aisle and the street respectively.
  f.box(x+.021,1.823,.003,.046,1.453,.059,black,M.METAL)
  f.box(X-.021,1.823,.003,.046,1.453,.059,black,M.METAL)
  f.box(u,1.16,.007,w-.074,.118,.046,black,M.METAL,51)
  f.box(u,2.508,.007,w-.074,.063,.046,black,M.METAL,51)
  tintedPane(f,u,1.846,.033,w-.076,1.272)
 }else{
  f.front(u,1.828,.029,w,1.461,black,M.METAL)
  if(w<.197)return
  f.front(u,1.846,.033,w-.077,1.267,i%4===1?0x223548:0x263d4c,glass)
 }
 if(!l)return
 f.front(u,2.447,.039,w-.094,.061,0x142637,M.METAL)
 f.front(u,1.196,.044,w-.082,.036,0x1d272d,M.METAL)
 if(i%3!==1||o.card){
  f.front(u,2.201,.039,w-.082,.037,0x12191e,M.METAL)
  f.front(u,2.23,.041,w-.082,.011,0x626868,M.METAL)
 }
 if(l>1&&w>.531){
  f.front(x+.052,1.793,.039,.014,1.153,0x454950,M.METAL)
  f.front(X-.048,1.793,.039,.011,1.15,0x565657,M.METAL)
  if(i%2===0){
   f.front(x+.155,2.308,.047,.11,.054,0xb1ada3)
   f.front(x+.155,2.308,.049,.092,.022,0x932e26)
  }
 }
}
function door(q,x,l,contact,moving,cabin){
 // Recessed vestibule, step nosings, yellow rail and request box.
 // Each half of the powered door shares its motion with its own
 // glazing, notices and metal centre seal in the vehicle shader.
 if(!moving)q.box(x,1.415,.046,1.099,2.265,.064,0x192127,M.METAL)
 else{
  if(!cabin){
   q.front(x,1.394,.033,1.098,2.202,0x142028,M.MATTE)
   q.front(x,1.625,.034,.93,1.27,0x374140,M.MATTE)
   q.front(x,.605,.036,1.013,.442,0x4d5455,M.METAL)
  }
  q.box(x,.333,-.021,1.07,.047,.201,0xe6ba52,M.METAL)
  for(let s of [-1,1]){
   q.box(x+.53*s,1.343,.048,.052,2.17,.046,ink,M.METAL)
   q.pipe([x+.37*s,.543,.058],[x+.37*s,2.295,.058],.023,0xefb936,M.METAL,.023,6)
  }
  q.box(x-.354,1.284,.067,.121,.174,.037,0x1e2d3d,M.METAL)
  q.front(x-.354,1.307,.088,.084,.046,0x73a9a8,M.GLOW)
 }
 for(let s of [-1,1]){
  const u=x+.266*s,first=q.b.vi
  if(moving){
   if(cabin){
    q.box(u+.244*s,1.393,.098,.055,2.141,.042,ink,M.METAL)
    q.box(u,.363,.098,.544,.123,.042,ink,M.METAL)
    q.box(u,2.356,.098,.544,.112,.042,ink,M.METAL)
   }else q.box(u,1.415,.098,.534,2.119,.033,0x192127,M.METAL)
   q.box(x+.016*s,1.356,.121,.031,2.104,.017,ink,M.METAL)
  }
  const panel=moving?q.sub(0,.039):q
  if(cabin)tintedPane(panel,u,1.361,.082,.47,1.926,.411)
  else panel.front(u,1.361,.082,.47,1.926,0x28404d,glass)
  panel.front(u,1.147,.085,.501,.063,black,M.METAL)
  if(l){
   panel.front(u,.424,.091,.429,.043,0xc9b877,M.METAL)
   panel.front(u-.181*s,1.423,.091,.022,1.116,0x8e7748,M.METAL)
   panel.front(u-.182*s,1.944,.093,.033,.059,0x54524f,M.METAL)
   panel.front(u,2.151,.085,.124,.07,ivory,M.MATTE)
   panel.front(u,2.154,.087,.094,.05,red,M.MATTE)
   panel.front(u,2.153,.089,.066,.011,ivory,M.MATTE)
   panel.front(u,1.148,.089,.197,.026,silver,M.METAL)
  }
  if(moving)for(let i=first;i<q.b.vi;i++)q.b.v[i*5+3]=s<0?-82:-83
 }
 q.box(x,.273,.062,1.094,.076,.072,grey,M.METAL)
 if(!moving)q.box(x,1.374,.076,.043,2.164,.032,ink,M.METAL)
 if(l){
  q.box(x,2.481,.068,1.12,.135,.089,black,M.METAL)
  q.front(x,2.433,.116,.81,.033,0xf4dc9d,M.GLOW)
  if(!contact)sign(q,x,2.502,.116,.399,.077,'EXIT',0xe5e2cd,'Narrow',740,4)
  else access(q,x-.682,1.333,.101,.166)
 }
}
function side(f,s,o,l,moving){
 const q=f.sub(s*BW,0,-s*pi/2),start=-o.len/2+.391,end=o.len/2-.665
 const a=s<0?start:-end,b=s<0?end:-start
 const axles=o.axles.map(z=>-s*z).sort((a,b)=>a-b)
 const panel=(x,X)=>{
  let t=x
  if(o.cabin&&s===-1)for(const [a,v] of [[-2.016,-.932],[3.852,b]]){
   if(v<=x||a>=X)continue
   skirt(q,t,a,o.low,l)
   if(a-t>.01)q.box((a+t)/2,1.11,-.043,a-t,.1,.086,o.low,body)
   t=v
  }
  skirt(q,t,X,o.low,l)
  if(o.cabin&&s===-1&&X-t>.01)q.box((t+X)/2,1.11,-.043,X-t,.1,.086,o.low,body)
 }
 let x=a
 for(let u of axles){
  panel(x,u-.579)
  arch(q,u,o.low,l)
  x=u+.579
 }
 panel(x,b)
 if(!o.cabin||s>0)q.box((a+b)*.5,1.11,-.043,b-a,.1,.086,o.low,body)
 else for(const u of axles)q.box(u,1.11,-.043,1.158,.1,.086,o.low,body)
 q.box((a+b)*.5,2.792,-.042,b-a,.523,.084,o.top,body)
 q.box((a+b)*.5,2.553,.022,b-a,.074,.04,ink,M.METAL)
 const ends=s<0?o.doors.map((z,i)=>i<o.doors.length-1?[z-.556,z+.556]:[z-.556,b]):[]
 x=a
 let count=0
 for(let [u,v] of [...ends,[b,b]]){
  let n=max(1,Math.round((u-x)/1.208))
  for(let j=0;j<n;j++)glassBay(q,mix(x,u,j/n),mix(x,u,(j+1)/n),o,count++,l)
  if(v>u)door(q,(v-u<1.1?v-.55:(u+v)/2),l,v>b-.529,moving,o.cabin)
  x=v
 }
 livery(q,s,o,l)
 if(o.rapid||o.sam){
  let p=-s*o.joint
  // Accordion extends past the painted belt on both sides. Each
  // fold has a lit return and a narrow rubber trough.
  q.box(p,1.703,.031,1.168,2.959,.157,0x343638,M.MATTE)
  const n=l?17:8
  for(let i=0;i<n;i++){
   const x=p+1.097*((i+.5)/n-.5)
   q.box(x,1.719,.133,.714*1.097/n,2.908,.109,0x555a5f,M.MATTE)
   if(l>1)q.front(x-.013,1.736,.191,.011,2.834,0x70767b,M.METAL)
  }
  for(let j of [-1,1])q.box(p+.573*j,1.716,.108,.037,2.952,.142,0x848787,M.METAL)
  q.box(p,1.711,.172,.102,2.983,.059,0x86888a,M.METAL)
 }
 if(!l)return
 const lampColor=0xe39128
 for(let u of [a+.197,(a+b)/2,b-.193]){
  q.front(u,2.864,.026,.103,.057,lampColor,60)
  q.front(u,.521,.021,.083,.049,orange,60)
 }
 const rear=s*(o.len/2-1.14)
 q.box(rear,1.813,.046,1.149,1.383,.075,o.card?ivory:o.low,body)
 q.front(rear,1.809,.088,.91,.889,ink,M.MATTE)
 for(let j=0;j<(l>1?18:9);j++)q.front(rear,1.415+j*(l>1?.045:.09),.092,.911,.025,grey,M.METAL)
 q.front(rear,2.377,.09,.942,.064,ink,M.METAL)
 if(s<0){
  const u=o.doors.at(-1)-1.298
  display(q,u,2.271,.092,1.357,.26,o.label,l)
 }
}
function deck(q,l,o){
 const {len,top,card}=o,D=len/2
 // Roof rail and curved covers over the condensers.
 q.box(0,2.93,-.179,2.45,.328,len-.94,top,body)
 q.box(0,3.114,-.164,2.286,.089,len-.884,top,body)
 for(let s of [-1,1]){
  q.pipe([s*1.166,3.025,-D+.298],[s*1.166,3.025,D-.68],.118,top,body,.113,l?8:5)
  if(l)q.box(s*1.281,2.578,-.15,.041,.04,len-.832,grey,M.METAL)
 }
 const z=card?.743:-D+2.265,w=card?1.936:2.036,d=card?4.864:3.395
 q.box(0,3.23,z,w,.194,d,top,body)
 q.box(0,3.374,z-.135,w-.18,.152,d-.352,top,body)
 for(let s of [-1,1]){
  q.beam([0,3.188,z+s*d/2],[0,3.383,z+s*(d/2-.324)],.126,w-.059,top,body)
  q.box(s*(w/2-.077),3.334,z,.132,.167,d-.468,top,body)
 }
 if(o.joint)q.box(0,3.189,o.joint,2.786,.125,1.101,grey,M.MATTE)
 if(l){
  for(let s of [-1,1]){
   q.flat(.488*s,3.451,z,.713,d-.837,grey,M.METAL)
   for(let j=0;j<14;j++)q.flat(.488*s,3.46,z+(d-.82)*(j/14-.482),.617,.086,ink,M.METAL)
  }
  for(let z of card?[-3.883]:[-.049,D-2.514]){
   q.box(0,3.25,z,.917,.192,1.062,silver,M.METAL)
   q.box(0,3.348,z,.734,.045,.981,ivory,M.METAL)
  }
 }
}
function tail(f,l,o){
 const q=f.sub(0,-o.len/2,pi)
 q.box(0,1.66,-.268,2.461,2.989,.459,o.low,body)
 q.box(0,2.731,-.234,2.442,.738,.412,o.top,body)
 q.box(0,.32,-.033,2.521,.151,.106,ink,M.METAL)
 for(let s of [-1,1]){
  q.box(s*1.207,1.693,-.313,.141,2.783,.401,o.low,body)
  q.front(s*1.014,.943,-.026,.24,.875,ink,M.METAL)
  for(let j=0;j<3;j++){
   q.disk(1.015*s,1.223-j*.236,-.019,.091,.091,j===0?0xde2a23:j===2?ivory:orange,j===2?60:61,l?12:6)
  }
 }
 q.front(0,2.132,-.017,2.222,1.128,ink,M.MATTE)
 q.front(0,2.151,-.014,2.11,.995,0x243443,glass)
 display(q,0,2.491,-.008,.561,.241,o.route,l)
 if(!l)return
 q.front(0,1.106,-.02,1.546,.614,0x222932,M.MATTE)
 for(let i=0;i<11;i++)q.front(0,.86+i*.05,-.017,1.563,.031,grey,M.METAL)
 q.front(.52,.583,-.02,.291,.153,ivory)
 sign(q,0,1.811,-.006,1.109,.28,o.sam?'samTrans':o.card?'Marguerite':'VTA',ivory,'Sans',704,0)
 q.front(0,.543,-.021,.359,.038,0x932e2c,61)
}
function vehicle(f,l,type,moving=false,destination=''){
 const o=moving&&type>=4?{...coachSpecs[type],cabin:true}:coachSpecs[type]
 if(destination&&o.cabin)o.label=destination
 if(o.cabin)shuttleCabin(f,l,o)
 else{
  f.box(0,1.826,-.108,2.393,1.525,o.len-.759,0x1a2127,M.MATTE)
  f.box(0,.741,-.144,1.691,.952,o.len-.711,0x282f33,M.MATTE)
  f.box(0,.304,-.12,1.784,.118,o.len-.785,0x171c20,M.MATTE)
 }
 for(const s of [-1,1]){
  side(f,s,o,l,moving)
  for(let a of o.axles)wheel(f,a,l,s,a>2,moving)
 }
 deck(f,l,o)
 tail(f,l,o)
 coachNose(f,l,o)
}
export function drawCoach(b,level,type=4,destination=''){
 vehicle(new Frame(b,0,0,-pi/2),level,type,true,destination)
}
// Front doors sit just behind the transverse pedestrian band at bay 10.
// The west-side bus is pointed up the island, towards the layover loop.
export const vehicles=[
 [-243.168,-155.328,.079,0],
 [-243.521,-175.457,.0907,1],
 [-243.767,-219.781,.107,2],
 [-259.982,-239.884,pi+.117,3]
]
export function coaches(world,insert){
 for(const [x,z,a,type] of vehicles){
  const o=coachSpecs[type]
  const g=world.nav,f=new Frame(null,x,z,a,.124)
  g.rect(f,0,0,2.557,o.len-.083,.043)
  g.rect(f,0,o.len/2+.064,1.524,.187,.029)
  insert(x,z,(b,_,l)=>vehicle(new Frame(b,x,z,a,.124),l,type),null,o.len/2+2)
 }
}
