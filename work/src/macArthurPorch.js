import {Frame,unit} from './mesh.js'
import {M,pi,TAU,abs,min,max,cos,sin,tint,rng} from './palette.js'
import {post,cream,white,brown,batten,seam,cinder,iron,navy,brass,glass,pendant,sash,field,cherry} from './macArthurMillwork.js'
import {macFloor,front,landing,stairEnd,step,porch,ramp,veranda,hall,incline} from './macArthurPlan.js'
import {sign,textFit,pic} from './atlas.js'
const brick=0x984b3b,rose=0xa45640,brickTop=0xa45345
const steel=0x202732,onyx=0x24262c,slat=0x4a3633
const F=macFloor
function hangingBoard(f,l){
 f.box(0,3.187,0,3.568,.349,.079,0x162337,M.PLANK)
 f.box(0,3.187,.036,3.506,.316,.014,0x334154)
 const face=pic('MacArthur raised serif',762,64,(c,w,h)=>{
  c.save()
  for(let [u,v,col] of [[3,4,'#121821'],[1.6,2,'#976234'],[0,0,'#e3ad60'],[-.55,-.85,'#f6d88c']])textFit(c,'MACARTHUR PARK',w*.5+u,h*.49+v,730,51,'Georgia',500,col,3)
  c.restore()
 })
 sign(f,0,3.187,.046,3.444,.288,face)
 for(let d of [-1,1]){
  f.box(0,3.187+d*.151,.045,3.462,.009,.009,0x182536)
  f.box(d*1.731,3.187,.045,.009,.309,.011,0x182536)
  f.pipe([.99*d,3.355,0],[.99*d,3.511,-.134],.006,brass,M.METAL)
  if(l===2)for(let j=0;j<5;j++)f.ring(.99*d,3.373+j*.025,-.003-.022*j,.009,.015,.005,brass,M.METAL,8,0,TAU)
 }
 for(let i=-1;i<=1;i++){
  const q=f.sub(i*1.049,.021,0,3.38)
  q.pole(0,0,.024,.124,.052,iron,M.METAL,.052,8)
  q.pipe([0,.101,0],[0,.101,.04],.021,iron,M.METAL)
  q.pipe([0,.101,.04],[0,.161,.083],.014,cream,M.METAL)
  q.pipe([0,.161,.083],[0,.161,.274],.014,cream,M.METAL)
  q.pipe([0,.161,.274],[0,.066,.306],.014,white,M.METAL)
  q.pipe([0,.097,.3],[0,.036,.275],.037,post,M.METAL,.043,l?12:6)
  q.pipe([0,.037,.277],[0,-.04,.246],.041,white,M.METAL,.115,l?17:8,false)
  q.pipe([0,-.028,.251],[0,-.045,.244],.112,cream,M.METAL,.114,l?18:8,false)
  q.ball(0,-.033,.251,.085,0xffe6b2,M.GLOW,.037,.087,8)
 }
}
function door(f,l){
 const h=2.169,W=1.19
 for(let d of [-1,1]){
  f.box(.592*d,h/2,-.053,.077,h+.101,.245,onyx,M.PLANK)
  f.box(1.059*d,h/2,-.063,.121,h+.219,.269,post)
 }
 f.box(0,h+.029,-.055,1.26,.089,.244,onyx)
 f.box(0,h+.096,-.067,2.373,.14,.298,post)
 f.box(0,.02,-.055,1.239,.041,.281,brass,M.METAL)
 // Pivot is on the left as seen from outside. The reveal stays clear
 // down to the brass kick plate at the threshold.
 const q=f.sub(-.575,.024,1.701)
 q.box(.566,1.114,0,1.134,2.127,.06,onyx,M.PLANK)
 for(let d of [-1,1]){
  let t=q.sub(.566,d*.034,d>0?0:pi)
  const col=d<0?0xbfb099:0x29292c
  t.front(0,1.117,0,1.127,2.116,col,M.PLANK)
  for(let s of [-1,1])t.box(s*.505,1.109,.01,.112,2.14,.032,d>0?0x27262a:cream)
  for(let [y,h]of [[.148,.165],[.872,.129],[2.118,.123]])t.box(0,y,.012,1.011,h,.036,d>0?0x21242a:cream)
  if(l){
   for(let y of [.229,.808,.935,2.048])t.box(0,y,.018,.914,.026,.039,d<0?cream:0x161e27)
   for(let j=-4;j<=4;j++)for(let [y,h]of [[1.493,1.09],[.518,.557]])t.box(j*.097,y,.006,.008,h,.011,tint(col,.817))
   t.box(0,.102,.038,.987,.071,.008,0xb39669,M.METAL)
  }
 }
 q.pipe([.185,.983,-.134],[.97,.983,-.134],.022,brass,M.METAL,.022,10)
 for(let x of [.147,.994]){
  q.box(x,1.022,-.063,.089,.226,.057,brass,M.METAL)
  q.pipe([x,1.046,-.082],[x,.982,-.14],.022,brass,M.METAL,.027,9)
  q.ball(x,.985,-.141,.025,brass,M.METAL)
 }
 q.box(.932,2.067,-.054,.298,.064,.079,iron,M.METAL)
 q.pipe([.945,2.107,-.091],[.237,2.113,-.12],.012,iron,M.METAL)
 q.pipe([.225,2.11,-.124],[.012,2.129,-.326],.012,iron,M.METAL)
 q.box(1.027,.887,.075,.104,.271,.019,brass,M.METAL)
 q.ball(1.019,.904,.128,.044,brass,M.METAL,.045,.036,8)
}
function badges(f,l){
 f.disk(1.259,1.187,.047,.083,.057,brass,M.METAL,24)
 f.disk(1.259,1.187,.05,.077,.051,0x705030,M.METAL,24)
 sign(f,1.259,1.187,.053,.136,.056,'1918',0xf2cd83,'Georgia',500,3)
 f.box(.833,.436,.045,.266,.062,.034,brass,M.METAL)
 if(l){
  f.box(.833,.444,.068,.225,.023,.016,0x996233,M.METAL)
  f.box(.833,.452,.073,.229,.017,.016,0xffd796,M.METAL)
  f.front(.844,1.502,-.026,.2,.261,0xf0ead6)
  f.front(.844,1.592,-.024,.181,.055,0x337e4e)
  sign(f,.844,1.591,-.021,.156,.046,'PASS',white,'Sans',700,3)
  for(let j=0;j<6;j++)f.front(.844,1.529-j*.023,-.021,.145-.027*(j%2),.006,0x3d3d36)
  f.disk(-.884,.732,-.024,.065,.063,0x96251e,M.MATTE,16)
  f.front(-.883,.733,-.023,.067,.014,white)
  f.front(.894,.7,-.026,.113,.057,cream)
  f.box(2.061,1.375,.042,.293,.415,.044,brass,M.METAL)
  f.front(2.061,1.375,.068,.264,.384,0xe3c37e)
  const tea=pic('MacArthur menu small',121,174,(c,w,h)=>{
   const menu=['DINNER','GREENS','FROM THE GRILL','SIDES','DESSERTS']
   for(let j=0;j<5;j++){
    textFit(c,menu[j],60,13+j*32,102,11,'Georgia',600,'#362515',4)
    for(let a=0;a<3;a++){c.fillStyle='#695039';c.fillRect(14,21+j*32+4*a,83-a*5,1.8)}
   }
  })
  sign(f,2.061,1.375,.071,.259,.378,tea)
 }
}
function bench(f,l){
 const w=2.486
 for(let s of [-1,1]){
  for(let d of [-1,1])f.box(s*w*.47,d<0?.519:.322,.189*d,.073,d<0?.988:.592,.077,slat,M.PLANK)
  f.box(s*w*.47,.62,0,.107,.059,.547,slat,M.PLANK)
 }
 f.box(0,.368,0,w-.126,.097,.404,slat,M.PLANK)
 for(let i=0;i<5;i++)f.box(0,.438,(i-2)*.091,w-.118,.049,.079,0x654840,M.PLANK)
 f.box(0,.931,-.194,w-.113,.084,.061,slat,M.PLANK)
 if(l)for(let i=-11;i<=11;i++)f.box(i*.093,.695,-.183,.046,.454,.048,0x513a33,M.PLANK)
}
function topiary(q,l,seed){
 const R=rng(seed),c=0xcfc1cf
 q.pole(0,0,0,.031,.194,c,M.STONE,.201,16)
 q.pole(0,0,.039,.313,.151,c,M.STONE,.217,l?19:9)
 q.pole(0,0,.327,.051,.221,0xe1d6df,M.STONE,.219,17,false)
 q.pole(0,0,.356,.009,.2,0x36291f,M.SOIL,.206,13)
 q.pole(0,-.043,.341,1.394,.139,0x204129,M.MOSS,.008,9)
 const leaf=(x,y,z,w,h,a,t,c)=>{
  q.b.spray(q.p(x,y,z),a,t,w,h,R.b(-.69,.69),c,M.SHRUB,unit(-sin(a),.463,cos(a)))
 }
 for(let j=0;j<(l===2?85:27);j++){
  const a=j*2.399,u=R(),r=(1-Math.pow(u,2))*.117
  leaf(-r*sin(a),.568+u*1.113,r*cos(a)-.037,.208*(1-u*.674),R.b(.246,.478),a,.08,R.pick([0x184328,0x255133,0x1b3b26,0x285535]))
 }
 for(let j=0;j<(l===2?31:15);j++){
  const a=2.399*j,x=sin(a)*R.b(.143,.279),z=cos(a)*R.b(.138,.269),y=R.b(.413,.622)
  leaf(x,y-.044,z,.208,.201,-a,-.569,R.pick([0x214f2e,0x385838,0x34652c]))
  const hue=R.pick([0xf44b97,0xfcb0d3,0xffedf0,0xbe1f40,0xe7276d])
  const n=l===2?4:2
  for(let i=0;i<n;i++){
   const b=TAU*i/n+a+pi/4,r=.023
   q.ball(x+r*cos(b),y+r*sin(b),z+.024,r,hue,M.MATTE,.02,.014,4)
  }
  if(l===2)q.ball(x,y,z+.042,.008,0xe5cc67,M.MATTE,.009,.008,4)
 }
}
function frontWall(q,l){
 const f=q.sub(0,front)
 const windows=[
  [-9.636,1.451,F,3.009],[-6.351,1.459,F,3.009],[-3.135,1.226,F,2.904],
  [-.831,.472,F,2.897],[0,1.198,F,2.991],[.831,.472,F,2.897],
  [3.135,1.226,F,2.904],[6.351,1.459,F,3.009],[9.636,1.451,F,3.009]
 ]
 field(f,-hall,hall,F-.011,3.761,windows,l,0x987364,post)
 for(let p of windows)if(p[0])sash(f,...p,l,abs(p[0])<1?2:4,4,.575,0x53ff01)
 const t=f.sub(0,0,0,F)
 door(t,l)
 badges(t,l)
 for(let d of [-1,1]){
  pendant(f,d*1.687,2.438,.048,l)
  pendant(f,d*4.867,2.432,.047,l)
  pendant(f,d*8.141,2.432,.047,l)
  topiary(t.sub(d*1.469,.263),l,519+d)
  bench(t.sub(d*(d>0?3.987:3.79),.52),l)
 }
 f.box(0,3.117,.052,hall*2+.134,.166,.153,post)
}

function landingStairs(q,l){
 const south=(landing+front)*.5
 q.box(0,.436,south,hall*2,.676,landing-front+.003,brick,M.BRICK)
 q.flat(0,F,south,hall*2,landing-front+.004,brickTop,M.BRICKWALK)
 for(let j=1;j<=3;j++){
  const z=landing+(j-.5)*step,h=F-.156*j
  q.box(0,h-.126,z,porch*2,.243,step+.001,brick,M.BRICK)
  q.flat(0,h,z,porch*2,step+.005,rose,M.BRICKWALK)
  q.box(0,h-.011,z+step/2,porch*2+.011,.023,.048,0xc7765c,M.BRICK)
 }
 // Brick coursing and narrow mortar joints match the nosings.
 if(l>1)for(let j=0;j<4;j++){
  const y=F-.156*j,z=landing+j*step
  for(let i=-38;i<=38;i++)q.front(i*.104,y-.083,z+(j?.004:.0027),.004,.129,0xbc8980)
  q.front(0,y-.078,z+.005,porch*2,.01,0xb48b82)
 }
 for(let x of [-3.924,-1.956,0,1.956,3.924]){
  const rail=(a,y,z,Y,Z)=>q.pipe([x,y,z],[x,Y,Z],a,steel,M.METAL,a,l?9:6)
  const r=.023
  rail(r,F+.85,11.924,F+.85,12.286)
  rail(r,F+.85,12.286,1.017,13.606)
  rail(r,1.017,13.606,1.017,13.826)
  rail(r,1.017,13.826,.166,13.826)
  rail(r,F,12.151,F+.848,12.151)
  rail(.017,F-.277,12.881,F+.524,12.881)
  if(x===0)rail(r,F+.85,11.915,F+.73,11.915)
  for(let [y,z]of [[1.017,13.826],[1.017,13.606],[F+.85,12.286]])q.ball(x,y,z,.025,steel,M.METAL,.025,.025,5)
  for(let [y,z]of [[.154,13.826],[F,12.151]])q.pole(x,z,y,.024,.058,steel,M.METAL,.054,10)
 }
}
function inclineRails(q,l){
 const [a,b,u,v]=ramp,Y=incline(a),y=incline(b)
 const r=(x,z,h)=>q.p(x,h,z)
 const head=a+.73
 q.flat((a+head)/2,Y,(u+v)/2,head-a,v-u,0xd3bfaa,M.CONCRETE)
 q.b.quad(r(head,v,Y),r(b,v,y),r(b,u,y),r(head,u,Y),0xd3bfaa,M.CONCRETE)
 q.b.quad(r(a,v,.098),r(head,v,.098),r(head,v,Y),r(a,v,Y),0x896e5d,M.STONE)
 q.b.quad(r(head,v,.098),r(b,v,.098),r(b,v,y),r(head,v,Y),0x896e5d,M.STONE)
 q.b.quad(r(a,u,.095),r(a,v,.095),r(a,v,Y),r(a,u,Y),0xb28d70,M.STONE)
 q.flat((a+5.69)*.5,F,(landing+u)*.5,5.69-a,u-landing,brickTop,M.BRICKWALK)
 const count=5
 for(let j=0;j<=count;j++){
  const x=a+(b-a)*j/count
  for(let z of [u,v]){
   if(z===u&&!j)continue
   q.box(x,(incline(x)+1.134)*.5,z,.119,incline(x)+.94,.121,post)
   q.box(x,incline(x)+1.041,z,.163,.067,.163,cream)
  }
 }
 for(let z of [u,v]){
  const start=z===u?a+(b-a)/count:head
  if(z===v){
   for(let h of [.121,.921])q.beam([a,Y+h,z],[head,Y+h,z],.103,.114,post)
   q.pipe([a,Y+.846,z-.083],[head,Y+.846,z-.083],.024,iron,M.METAL)
  }
  for(let h of [.121,.921]){
   q.beam([start,incline(start)+h,z],[b,y+h,z],.103,.114,post)
  }
  q.pipe([start,incline(start)+.846,z+(z===u?.083:-.083)],[b,y+.846,z+(z===u?.083:-.083)],.024,iron,M.METAL)
  for(let j=0;j<40;j++){
   const x=a+(b-a)*(j+.5)/40
   if(z===u&&j<8)continue
   q.box(x,incline(x)+.511,z,(b-a)/40-.004,.771,.072,brown,M.PLANK)
   if(l)q.box(x-(b-a)/80,incline(x)+.523,z,.032,.754,.095,batten,M.PLANK)
  }
 }
 // Short rail protecting the closed side of the head of the ramp.
 q.box(a-.082,Y+.488,(u+v)*.5,.085,.865,v-u,batten,M.PLANK)
 q.box(a-.082,Y+.938,(u+v)*.5,.137,.076,v-u+.072,post)
}
function canopy(q,l){
 for(let x of veranda){
  q.box(x,2.102,11.933,.183,2.679,.196,post)
  q.box(x,.817,11.933,.208,.095,.223,cream)
  q.box(x,3.337,11.933,.229,.217,.283,post)
  if(l>0){
   q.box(x,3.203,11.933,.259,.029,.241,cream)
   q.beam([x,3.191,11.944],[x,3.53,11.714],.091,.062,cream)
  }
 }
 for(let [x,u]of [[-hall,-3.987],[5.546,hall]])for(let y of [.921,1.704]){
  q.box((x+u)*.5,y,12.017,u-x,.097,.126,post)
  if(y>1)for(let j=x+.091;j<u;j+=.127)q.box(j,1.333,12.017,.041,.711,.049,cream)
 }
 q.box(0,3.459,11.928,23.782,.17,.242,cream)
 q.box(0,3.535,12.027,23.822,.061,.106,post)
 q.box(0,3.614,10.21,23.721,.136,.201,post)
 q.pipe([-11.981,3.161,10.926],[11.981,3.161,10.926],.027,cream,M.METAL)
 if(l)for(let j=-9;j<=9;j++){
  const x=1.208*j
  q.pipe([x,3.164,10.923],[x,3.597,10.923],.012,cream,M.METAL)
  if(j%2===0){
   q.box(x,3.364,10.347,.281,.055,.283,0x463630)
   q.ball(x,3.318,10.347,.095,0xffd18a,M.GLOW,.059,.095,7)
  }
 }
 hangingBoard(q.sub(0,11.847),l)
}
export function porchWork(q,l){
 frontWall(q,l)
 landingStairs(q,l)
 inclineRails(q,l)
 canopy(q,l)
}
