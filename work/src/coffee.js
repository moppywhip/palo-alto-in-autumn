// Cup shuttle inside 170. The SCARA arm and rail run on the game clock.
// Like the pedestrians, both editions share a set of affine transforms.
// Positive x on the workbench runs along the track into the cafe.
import {pi,TAU,M,sin,cos,smooth,clamp} from './palette.js'
import {iron,silver} from './millwork.js'
import {pic} from './atlas.js'

const black=0x211e1d,slate=0x555558,wood=0xd7ac77,rim=0xbab29f,on=0x9bff9a
const A=.252,B=.192,G=.138,reach=.537,service=-1.328
export const coffeeX=-35.76,coffeeZ=11.445,coffeeFloor=.162
const X=coffeeX+1.731,Z=coffeeZ+12.813,Y=coffeeFloor+1.023,rail=.053,depth=1.704
export const spout170=[X+A+B+G,Y+.17,Z]
const stations=[1.171,.487,-.192,-1.094]
export const marker=12288,cartJoints=11
const clampAngle=x=>Math.acos(clamp(x,-1,1))
// The server reaches over from the adjacent work bay as the wrist
// retracts. Keep a single cup and use the same target for both rigs.
export const server=[-34.332,22.319]
export function handoff(t){
 const pick=smooth(29.008,30.458,t),place=smooth(31.873,33.625,t)
 const lift=.148*(smooth(30.467,31.065,t)-smooth(33.023,33.765,t))
 const sweep=smooth(30.947,32.03,t)
 const x=X-reach+sweep*.171+place*.196
 const y=Y+lift-.123*place
 const z=Z+service-.288*sweep-.064*place
 return {x,y,z,reach:pick*(1-smooth(33.96,34.885,t))}
}
// Solve the shoulder and elbow along a radial path, keeping the gripper
// level. The drink stays on its pad while the arm returns to the stack.
export function brewState(t){
 t=(t%42+42)%42
 const phase=(s,d=1.49)=>smooth(s,s+d,t)
 let rail=stations[0]
 for(let i=0;i<3;i++)rail+=(stations[i+1]-stations[i])*phase([2,7,13.4][i])
 rail+=(service-stations[3])*phase(23.7)+(stations[0]-service)*phase(37.6)
 const spin=-pi*(phase(23.8,2.37)-phase(35.728,2.32))
 let lift=.082*(phase(.646,.893)-phase(3.581,.821)+phase(5.947,.93)-phase(8.615,.839)+phase(12.484,.796)-phase(15.237,.899)+phase(22.759,.886)-phase(26.48,1.031)+phase(35.122,.64)-phase(39.191,1.455))
 const open=phase(27.587,.692)-phase(41.567,.369)
 const d=reach-G-.135*(phase(28.382,1.076)-phase(40.539,.976))
 const elbow=clampAngle((d*d-A*A-B*B)/(2*A*B))
 const a=spin-Math.atan2(B*sin(elbow),A+B*cos(elbow)),b=a+elbow
 const x=X,z=Z+rail
 const e=[x+cos(a)*A,z-sin(a)*A]
 const w=[e[0]+cos(b)*B,e[1]-sin(b)*B]
 const grip=[w[0]+G*cos(spin),w[1]-G*sin(spin)]
 const carry=handoff(t)
 const cup=t<28?[...grip,lift]:t<37?[carry.x,carry.z,carry.y-Y]:[X+reach,Z+stations[0],.282*(1-phase(37,1.214))]
 const fill=t>=37?.025:.025+.022*phase(4.399,1.24)+.041*phase(9.508,2.754)+.039*phase(16.428,5.994)
 return {x,z,rail,lift,e,w,grip,cup,a,b,spin,open,fill}
}
export function barista(q,t){
 t=(t%42+42)%42
 const phase=(s,d)=>smooth(s,s+d,t)
 const {x,z,lift,e,w,cup,a,b,spin,open,fill}=brewState(t)
 function bind(j,k,x,z,y,r=0,vertical=1){
  const o=12*j,c=cos(r),s=sin(r)
  q[o]=c;q[o+1]=0;q[o+2]=s;q[o+3]=x-c*(X+k)-s*Z
  q[o+4]=0;q[o+5]=vertical;q[o+6]=0;q[o+7]=y+(1-vertical)*(Y+.028)
  q[o+8]=-s;q[o+9]=0;q[o+10]=c;q[o+11]=z+s*(X+k)-c*Z
 }
 bind(0,0,x,z,0)
 bind(1,0,x,z,lift,a)
 bind(2,A,e[0],e[1],lift,b)
 bind(3,A+B,w[0],w[1],lift,spin)
 for(let d of [-1,1]){
  let u=d*open*.033
  bind(d<0?4:5,A+B,w[0]+sin(spin)*u,w[1]+cos(spin)*u,lift,spin)
 }
 // Flow starts only with the drink stopped under the selected head.
 for(let i=0;i<3;i++){
  let d=[4.399,9.508,16.428][i],e=d+[1.24,2.754,5.994][i]
  const f=phase(d,.133)*(1-phase(e-.091,.091))
  const p=12*(8+i)
  bind(8+i,0,X,Z,0,0,.02+f)
  q[p+7]=(1-(.02+f))*(Y+.283)
 }
 bind(6,A+B+G,cup[0],cup[1],cup[2])
 bind(7,A+B+G,cup[0],cup[1],cup[2],0,fill/.112)
 return 12*cartJoints
}
function arm(f,l){
 let first=f.b.vi
 function attach(k){
  const b=f.b
  for(let j=first;j<b.vi;j++){
   b.v[j*5+3]=marker+k;b.v[j*5+4]=marker
  }
  first=b.vi
 }
 f.box(0,.053,0,.164,.097,.24,iron,17)
 f.pipe([0,.079,.037],[0,.079,.178],.069,black,17,.069,15)
 f.disk(0,.079,.18,.041,.041,slate,17)
 f.box(0,.396,0,.073,.692,.061,black,17)
 for(let d of [-1,1]){
  f.box(d*.022,.393,-.034,.008,.632,.011,rim,19)
  f.pole(d*.045,0,.106,.589,.012,slate,19)
  f.box(d*.023,.396,.032,.011,.649,.008,slate,19)
 }
 f.box(0,.733,0,.1,.053,.076,iron,17)
 f.pole(0,0,.756,.019,.018,0xcc241f,20)
 attach(0)
 f.pole(0,0,.354,.125,.072,black,17,.072,12)
 f.pole(0,0,.435,.022,.073,slate,19,.073,14)
 function link(q,len,h,w){
  q.box(0,h,-len/2,w,.058,len,black,17)
  q.box(0,h+.012,-len/2,w+.001,.014,len,rim,19)
  for(let z of [0,-len]){
   q.pole(0,z,h-.033,.071,w/2,black,17,w/2,16)
   q.pole(0,z,h+.003,.012,w/2+.001,silver,19,w/2+.001,16)
   if(l===2)for(let d of [-1,1])q.pole(d*w*.264,z,h+.038,.002,.004,slate,19,.004,5)
  }
 }
 link(f,A,.403,.105)
 attach(1)
 const elbow=f.sub(0,-A)
 elbow.pole(0,0,.288,.116,.039,slate,19)
 link(elbow,B,.313,.082)
 attach(2)
 const v=f.sub(0,-A-B)
 v.pole(0,0,.177,.15,.041,black,17,.041,14)
 v.pole(0,0,.229,.016,.044,slate,19,.044,14)
 v.box(0,.159,0,.103,.059,.057,black,17)
 v.disk(0,.171,.029,.008,.008,on,20)
 for(let i=0;i<10;i++){
  const bend=a=>[.022+.031*sin(a),.265+.061*sin(a),.033-.052*cos(a)]
  v.pipe(bend(i*pi/10),bend((i+1)*pi/10),.0028,0xb62c1d,17,.0028,5)
 }
 attach(3)
 for(let d of [-1,1]){
  v.box(d*.044,.133,-.056,.023,.029,.104,iron,17)
  v.box(d*.054,.128,-.14,.019,.03,.071,black,17)
  v.box(d*.047,.128,-.126,.009,.024,.047,slate,17)
  attach(d===-1?4:5)
 }
 const u=v.sub(0,-G)
 u.pole(0,0,.022,.008,.036,0xbfb9aa,19,.036,16)
 u.pole(0,0,.157,.008,.049,0xd6d1bb,19,.047,19)
 u.pole(0,0,.165,.005,.047,0xf1eae0,17,.046,19)
 for(let i=0;i<16;i++){
  const p=(j,y,r)=>u.p(r*cos(TAU*j/16),y,r*sin(TAU*j/16))
  const c=i%4===0?0x6794af:0xb4a797
  u.b.quad(p(i,.028,.035),p(i,.156,.046),p(i+.109,.156,.046),p(i+.109,.028,.035),c,19)
 }
 attach(6)
 u.pole(0,0,.028,.109,.034,0xacb264,M.MATTE,.045,16)
 u.pole(0,0,.137,.003,.045,0xeee4bd,M.MATTE,.045,16)
 attach(7)
 for(let i=1;i<=3;i++){
  f.pole(stations[i],-reach,.065,.219,.008,[0,0xf4d8ad,0x8d6740,0xb5cf62][i],17,.005,8)
  attach(7+i)
 }
}
function panel(){
 return pic('drinkControls',146,93,(c,w,h)=>{
  c.fillStyle='#0f1219';c.fillRect(0,0,w,h)
  c.fillStyle='#87bbd8';c.fillRect(3,3,w-6,5)
  for(let i=0;i<12;i++){
   const x=9+i%4*34,y=14+24*Math.floor(i/4)
   c.strokeStyle='#8cb8e8';c.strokeRect(x,y,29,21)
   c.fillStyle=i%3===1?'#8ad6ac':'#ffffff'
   c.fillRect(x+11,y+6,7,9)
   c.fillRect(x+9,y+5,11,2)
   c.fillStyle='#36586f';c.fillRect(x+10,y+17,10,1)
  }
 })
}
function brewer(f,l,i){
 f.box(0,.483,-.838,.636,1.063,.315,i===1?0x353437:black,17)
 f.box(0,.668,-.607,.621,.612,.287,i===3?0x474542:iron,17)
 f.box(0,.603,-.452,.605,.031,.036,slate,19)
 if(i!==0){
  f.pole(0,-reach,.299,.083,.032,slate,19)
  f.pole(0,-reach,.277,.041,.017,black,17)
 }else f.pole(0,-reach,.344,.068,.068,iron,17)
 f.box(0,.373,-.48,.431,.009,.021,0xb2e5f5,20)
 f.box(0,.596,-.405,.535,.297,.103,black,17)
 if(i===2){
  for(let j of [-1,1]){
   f.box(.136*j,.656,-.335,.269,.211,.04,iron,17)
   f.front(.136*j,.656,-.314,.246,.178,0xcef7ff,22,panel())
   f.box(.145*j,.983,-.638,.251,.321,.393,0x4d4037,17)
   f.box(.145*j,1.154,-.638,.263,.041,.401,black,17)
  }
 }else{
  f.front(.117,.657,-.352,.211,.141,0xd1feff,22,panel())
  f.box(-.13,.59,-.341,.181,.221,.023,black,17)
  for(let j=0;j<3;j++)f.disk(-.189+j*.042,.631,-.327,.011,.011,j===1?on:slate,20)
  if(i===0){
   for(let j=-1;j<=1;j++){
    f.pole(j*.139,-.728,.989,.347,.064,0x606260,19,.066)
    for(let k=0;k<(l===2?15:3);k++)f.pole(j*.139,-.728,1.081+.024*k,.009,.069,0xaaada9,19,.068,12)
   }
  }else{
   f.box(0,.97,-.664,.639,.055,.573,slate,19)
   f.box(-.024,.907,-.652,.495,.102,.495,black,17)
  }
 }
 if(l===2){
  for(let j=0;j<7;j++)f.front(0,.106+j*.019,-.673,.556,.008,silver,17)
  f.box(0,.921,-.447,.087,.014,.043,rim,19)
 }
}
export function machine(q,l){
 const f=q.sub(-1.731,-12.813,-pi/2,1.023)
 const length=depth*2
 f.box(0,-.077,0,length,.152,1.859,wood,M.MAPLE)
 f.box(0,-.583,0,length-.075,.937,1.837,black,17)
 // Narrow notch for the toothed belt.
 f.box(0,.003,0,length-.111,.011,rail,black,17)
 for(let x of [-1,1]){
  f.box(1.547*x,.017,0,.127,.034,.112,iron,17)
  f.pole(1.547*x,0,.036,.01,.04,silver,19)
 }
 for(let d of [-1,1])f.box(0,.01,d*.042,3.144,.017,.018,silver,19)
 for(let i=0;i<4;i++)brewer(f.sub(stations[i],0),l,i)
 for(let i=0;i<5;i++){
  let x=-1.284+.642*i
  f.box(x,-.38,.923,.62,.449,.028,0x383633,17)
  f.box(x,-.808,.923,.62,.374,.029,0x333231,17)
  for(let j=0;j<2;j++){
   let h=-.231-j*.472
   for(let d of [-1,1])f.box(x+d*.121,h,.957,.019,.018,.071,iron,17)
   f.box(x,h,.988,.273,.023,.023,slate,19)
  }
 }
 f.box(-.154,.012,.573,2.794,.017,.306,0x33302f,18)
 for(let j=0;j<5;j++){
  let v=f.sub(service+j*.561,.536,-pi/2)
  v.pole(0,0,.021,.001,.082,0xa09988,17,.082,22)
  v.pole(0,0,.022,.001,.076,0x2a2826,18,.076,22)
  if(l===2)v.pole(0,0,.023,.001,.022,0x554c3a,17,.022,10)
 }
 arm(f,l)
}
