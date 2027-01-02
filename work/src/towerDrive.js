import {Frame,segment} from './mesh.js'
import {M,sin,cos,atan2,hypot,min,max,abs,rng,pi,round} from './palette.js'
import {specs,paint} from './motors.js'
import {parkingBay} from './parking.js'
import {sign,pic,textFit} from './atlas.js'
import {campus,schoolPoint,stadiumFrame} from './schoolFrame.js'
import {driveCenter} from './stadiumDrive.js'
const white=0xe7e5d7,fire=0xbd503e,deep=0x134b3e,metal=0x988e80
function paintedHatch(q,w,d,color,pitch=.467){
 q.flat(0,.013,0,w,d,0x625f5c,M.ROAD)
 for(let x of [-w*.5,w*.5])q.flat(x,.015,0,.095,d,color,M.WHITELINE)
 for(let z of [-d*.5,d*.5])q.flat(0,.015,z,w,.096,color,M.WHITELINE)
 for(let a=-w*.5-d;a<w*.5;a+=pitch*1.414){
  let x=max(-w*.5,a),X=min(w*.5,a+d),v=hypot(X-x,X-x)
  if(v>.02)q.sub((x+X)*.5,(x+X)*.5-a-d*.5,pi*.25).flat(0,.016,0,v,.083,color,M.WHITELINE)
 }
}
function campusMarks(b,_,l){
 let q=campus(b),M0=M.WHITELINE
 const stripe=(x,z,X,Z,w,c,y=.013)=>{
  let f=segment(b,...schoolPoint(x,z),...schoolPoint(X,Z))
  f.flat(0,y,0,f.len,w,c,M0)
 }
 const zebra=(x,z,a,n,width=3.36)=>{
  const f=q.sub(x,z,a)
  const sp=.689
  for(let i=0;i<n;i++)f.flat(0,.014,(i+.5-.5*n)*sp,width,.263,white,M0)
  for(let k of [1,-1])f.flat(.504*width*k,.013,0,.091,n*sp,white,M0)
 }
 paintedHatch(q.sub(4.87,27.606,-.019),10.211,2.681,0xc8866a,.666)
 stripe(-48.525,29.174,-1.148,28.75,.107,white)
 stripe(9.852,28.553,25.684,32.275,.109,white)
 stripe(-48.901,26.412,-.173,25.987,.146,fire,.155)
 stripe(9.016,26.018,35.487,32.978,.122,fire,.157)
 for(let x of [-40.744,-33.523,-26.341,-19.095,-11.984])q.sub(x,27.634,-.009).flat(0,.013,0,.09,2.622,white,M0)
 zebra(-5.167,32.933,-.023,10,3.638)
 zebra(-5.224,50.011,-.013,8,3.465)
 zebra(32.87,39.536,-.033,16,4.465)
 zebra(-139.889,-31.635,-.194,11,3.155)
 zebra(-151.772,-27.73,.851,10,2.868)
 if(!l)return
 const stop=pic('campus stop bar',304,215,(c,w,h)=>textFit(c,'STOP',w/2,h/2,w,h,'Narrow',787,'#f6edcb',4))
 for(let [x,z,a] of [[26.196,41.307,pi/2],[-10.134,32.126,-pi/2],[.261,31.044,pi/2]]){
  let t=q.sub(x,z,a)
  t.flat(0,.016,0,2.543,1.165,white,M.SIGN,stop)
  t.flat(0,.016,-1.144,3.579,.182,white,M0)
 }
 for(let [x,z,a] of [[-28.33,48.902,-.033],[-82.72,46.082,-.033],[-118.43,34.934,pi-.02],[-123.06,54.232,-.031],[22.457,51.588,-.013],[-117.478,-35.54,.025],[-79.131,-29.113,.713]]){
  let t=q.sub(x,z,a)
  t.flat(0,.016,0,1.979,.162,white,M0)
  b.tri(t.p(.921,.016,-.469),t.p(.921,.016,.469),t.p(2.337,.016,0),white,M0,[0,1,0])
 }
}
function lotPost(b,[x,z,a,t],l){
 let q=new Frame(b,x,z,a,.121)
 q.pole(0,-.057,0,2.449,.03,metal,M.METAL)
 q.box(0,2.106,0,.573,.845,.052,0x928d81,M.METAL)
 const plate=pic('paly drive '+t,180,255,(c,w,h)=>{
  c.fillStyle='#f8f5eb';c.fillRect(0,0,w,h)
  let accent=t===0?'#ac3127':'#1b5946'
  c.lineWidth=4;c.strokeStyle=accent;c.strokeRect(5,5,w-10,h-10)
  c.fillStyle=accent;c.fillRect(11,12,w-22,55)
  textFit(c,t===0?'NO PARKING':'PALY',90,40,147,31,'Narrow',760,'#fff')
  const row=t===0?['LOADING','ZONE','ONLY']:t===1?['VISITOR','PARKING','30 MIN']:t===2?['STAFF','PARKING','ONLY']:['STUDENT','PERMIT','PARKING']
  row.forEach((p,i)=>textFit(c,p,90,99+45*i,145,i<2?31:28,'Narrow',750,accent,4))
 })
 sign(q,0,2.107,.028,.554,.821,plate)
 if(l)for(let y of [1.762,2.476])q.disk(0,y,.033,.011,.011,metal,M.METAL,6)
}
export function schoolParking(w,insert){
 const f=campus(null),nav=w.nav,R=rng(24561),used=[]
 let spots=0,count=0
 function car(q,t,base){
  const [L,W]=specs[t]
  for(let a of [-.43,0,.43])for(let v of [-.456,0,.456]){
   let [u,,z]=q.p(a*L,0,v*W)
   if(nav.inside(u,z)||nav.occupied(u,z,.153))return
  }
  nav.rect(q,0,0,L-.147,W-.059,.091)
  w.lotCars.push([q.x,q.z,q.a,t,R.pick(paint),base+.004])
  count++
 }
 function row(x,z,X,Z,ang,ada=[],chance=.639,base=0,frame=f){
  const D=hypot(X-x,Z-z),a=atan2(Z-z,X-x),N=max(1,Math.floor(D*abs(sin(ang))/2.684))
  for(let j=0;j<=N;j++){
   const q=frame.sub(x+(X-x)*j/N,z+(Z-z)*j/N,a+ang)
   const blue=ada.includes(j)
   let ok=true
   for(let u of [-2.028,0,2.028])for(let v of [-.769,.769]){
    let [a,,b]=q.p(u,0,v)
    if(nav.skin(a,b)!==(base?5:1)||nav.inside(a,b)||nav.occupied(a,b,.149))ok=false
   }
   if(!ok||used.some(([u,v])=>hypot(q.x-u,q.z-v)<2.682))continue
   used.push([q.x,q.z]);spots++
   insert(q.x,q.z,parkingBay,[q.x,q.z,q.a,blue,base])
   if(blue||R()>chance)continue
   let t=R.pick([0,0,1,1,1,2,2,3,4,5,6,6,8,8,9,10,11])
   car(q.sub(-.249+R.b(-.132,.089),R.b(-.096,.096),R.b(-.033,.041)+(R()<.061?pi:0)),t,base)
  }
 }
 const a=pi/2+.431,v=pi-a
 row(-183.227,58.07,-109.912,56.782,a,[],.79)
 row(-104.513,56.661,-10.175,54.752,pi/2,[],.722)
 row(-1.488,54.615,28.712,53.953,v,[],.526)
 row(-168.254,46.995,-114.478,45.264,v,[],.734)
 row(-168.483,40.168,-114.187,38.63,-a,[],.84)
 row(-167.39,30.496,-117.044,28.732,-a,[],.637)
 row(-96.372,41.997,-37.744,40.277,-v,[0,1],.753)
 row(-95.174,33.98,-39.869,32.84,v,[],.783)
 row(-19.411,37.894,1.117,37.312,a,[1],.713)
 row(-18.822,45.384,2.301,44.84,-v,[],.662)
 row(-130.991,-17.581,-103.916,-18.498,-pi/2,[],.57)
 row(-121.433,-9.101,-91.701,-9.42,pi/2,[0],.74)
 row(-114.129,-4.766,-92.289,-5.293,-pi/2,[],.813)
 row(-112.361,3.623,-91.457,3.181,pi/2,[],.518)
 row(-176.446,5.91,-162.914,18.844,-pi/2,[],.361)
 row(-79.147,-207.344,-79.036,-168.343,-pi/2,[1],.729,.127)
 row(-48.567,-214.816,78.591,-238.972,-pi/2,[],.661,.127)
 // The stalls face the planted divider. Keep the pedestrian openings
 // and both ladder crossings clear, including the swept corners.
 for(const [a,b] of [[-51.32,-48.56],[-41.48,-14.035],[-4.81,25.55],[34.53,40.05]])
  row(a,driveCenter(a)+7.073,b,driveCenter(b)+7.073,pi/2,[],.68,.127,stadiumFrame(null))
 row(302.91,45.148,428.839,43.388,pi/2,[0,1],.655,.127)
 row(305.027,-3.757,408.003,-7.631,-pi/2,[2],.521,.127)
 row(322.486,-140.932,367.28,-150.681,pi/2,[],.664,.127)
 row(321.084,-147.275,365.919,-157.017,-pi/2,[],.482,.127)
 row(105.078,-198.118,126.643,-198.157,pi/2,[],.734,.127)
 row(137.32,-182.916,171.97,-183.231,pi/2,[],.854,.127)
 row(143.96,-201.759,141.49,-217.472,pi/2,[],.752,.127)
 row(161.916,-204.131,159.023,-220.404,pi/2,[],.721,.127)
 for(let [x,z,t] of [[-44.156,27.852,9],[-37.068,27.686,2],[-22.786,27.592,0],[-9.07,27.452,6]]){
  car(f.sub(x,z,-.013),t,0)
 }
 for(let [x,z,a,t] of [[-45.776,25.263,0,1],[-77.151,30.771,-.147,2],[-173.543,28.076,.271,3],[-117.444,-22.085,0,2]]){
  let v=f.sub(x,z,a)
  insert(v.x,v.z,lotPost,[v.x,v.z,v.a,t]);nav.post(f,x,z,.054)
 }
 insert(...schoolPoint(1,29.211),campusMarks,null,178)
 w.towerLot={count,spots}
}
