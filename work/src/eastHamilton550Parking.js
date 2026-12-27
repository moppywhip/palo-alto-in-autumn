// The two drives on Webster reach different aisles. A row of trees
// and perpendicular parking separate them. Hamilton also has a smaller
// lot, open at the back to the first of these drives.
import {Frame} from './mesh.js'
import {M,pi,abs,rng,tint} from './palette.js'
import {pic,sign} from './atlas.js'
import {parkKip} from './eastHomeKipling.js'
import {pair} from './eastHomeParts.js'
import {surveyAprons} from './surveyAprons.js'
import {greens,bush,tuft} from './garden.js'
import {paint} from './motors.js'

const h=pi*.5,curb=0xb5aa97,tar=0x555650,ash=0x9b9487
const chalk=0xe2e0d5,blue=0x3575a2,soil=0x605139
const bone=0xe6e1d7,white=0xf5f5ed,steel=0x626661,grey=0x989890
const garage=[589.17,184.768,597.401,184.755,597.415,193.836,589.132,193.815]
const screen=[596.712,210.33,613.831,210.534,613.825,210.715,596.712,210.517]
const pine=[
 [586.076,192.51,11.91,2.924,.356],
 [613.996,192.277,14.635,3.331,.471],
 [614.264,206.488,18.761,4.08,.597],
 [622.943,192.365,10.48,1.949,.223],
 [631.48,192.39,21.36,4.981,.648],
 [641.142,189.942,20.29,4.019,.559],
 [641.237,195.995,24.583,3.719,.787],
 [661.719,192.466,20.43,4.763,.711],
 [670.053,189.464,25.387,4.812,.874],
 [603.334,210.331,28.75,4.811,1.022],
 [613.154,210.854,32.787,5.488,1.183]
]
export function surveyLot550(data){
 // In the older outline 57627 fills the yard serving 545 Forest.
 // The lidar has ground returns clear across it. Keep the property
 // line screen, but return the rest of this court to the drive.
 const r=data.b.find(a=>a[0]===57627)
 if(r){
  r[4]=screen.slice()
  r[2]=1.954
  r[3]=0
 }
 if(!data.b.some(r=>r[0]===900550))
  data.b.push([900550,0,3.514,0,garage.slice(),0,31.54,[0],'',null,null,['',0,null]])
 if(data.lots)data.lots=data.lots.filter(([,p])=>!(p.length===16&&p[0]===678.75&&p[1]===210.53))
 const R=rng(55059)
 for(let [x,z,H,W,d] of pine){
  if(data.t.some(t=>abs(t[0]-x)<1&&abs(t[1]-z)<1))continue
  data.t.push([x,z,4,H,W,d,3,0,[4,...Array.from({length:6},()=>Math.round(R.b(-59,61)))]])
 }
 if(!data.k||!data.s)return
 surveyAprons(data,[
  [592.789,148.072,0,3.787,1.429,.481],
  [677.57,182.616,h-.002621,3.769,1.429,.482],
  [677.624,202.749,h-.002621,3.682,1.429,.469]
 ],57594)
 // Pull the original asphalt back behind the two Webster ramps.
 const i=data.s.findIndex(([k,p])=>k===6&&p[0]===608&&p[1]===177.92)
 if(i>=0)data.cutwalk[i]=[[6,[608,177.92,608,209.51,674.109,210.456,674.026,178.298]]]
}

// The first heading is perpendicular to the row. Each bay and its car
// share an axis even when the car is backed in. Missing indexes are
// deliberately empty. A few pairs are kept open for wheelchair access.
const rows=[
 // Reference axis, nose angle, pitch, count, occupied and accessible.
 [586.241,154.496,pi,2.747,11,[0,2,4,5,8,9]],
 [599.612,154.322,0,2.731,7,[0,1,4,6]],
 [600.161,186.276,pi,2.734,8,[1,3,6]],
 [604.781,177.411,-h,2.763,10,[1,2,4,5,7,8]],
 [648.018,177.41,-h,2.834,2,[0],[1]],
 [655.92,177.398,-h,2.814,4,[1,2],[0]],
 [615.212,189.164,h,2.685,5,[0,1,3,4]],
 [615.212,195.542,-h,2.685,5,[1,2]],
 [633.465,189.19,h,2.705,2,[0,1]],
 [633.465,195.558,-h,2.705,2,[1]],
 [643.552,189.203,h,2.719,4,[0,2],[3]],
 [643.552,195.642,-h,2.719,4,[1,2],[3]],
 [657.269,189.23,h,2.693,1,[],[0]],
 [657.269,195.686,-h,2.693,1,[],[0]],
 [663.136,189.297,h,2.533,2,[0]],
 [663.136,195.709,-h,2.497,4,[0,1,3]],
 [616.011,206.711,h,2.681,17,[0,1,3,6,7,11,13,14]]
]
const bays=[]
export const sullivanCars=[]
for(let [x,z,a,pitch,n,taken,access=[]] of rows){
 const R=rng(x+z*29.34)
 for(let k=0;k<n;k++){
  const f=new Frame(null,x+(abs(a)===h?(k+.5)*pitch:0),z+(abs(a)===h?0:(k+.5)*pitch),a)
  bays.push([f.x,f.z,a,pitch,access.includes(k),k===n-1])
  if(!taken.includes(k))continue
  const t=R.pick([0,0,1,2,2,3,5,6,6,8,10,11])
  const car=f.sub(R.b(-.12,.02),R.b(-.088,.077),R.b(-.017,.031)+(R()<.316?pi:0))
  const c=R()<.522?R.pick(paint):R.pick([0x262932,0xe5e6e6,0xafaead,0x344460,0x5d5f60,0xf8f5ec])
  sullivanCars.push([car.x,car.z,car.a,t,c,.145])
 }
}
const noParking=[
 [654.81,177.391,2.119,5.296],
 [655.854,189.173,2.546,5.268],
 [655.854,195.674,2.546,5.234],
 [668.185,177.398,1.584,5.317]
]
function accessIcon(q){
 const axis=q.sub(-1.461,0,h)
 axis.flat(0,.157,0,1.029,1.029,blue)
 axis.flat(0,.162,0,.967,.967,white,M.SIGN,pic('east-550-symbol',93,93,c=>{
  c.strokeStyle=c.fillStyle='#fff'
  c.lineWidth=6
  c.beginPath();c.arc(39,16,8,0,2*pi);c.fill()
  c.beginPath();c.moveTo(39,25);c.lineTo(43,48);c.lineTo(61,48);c.lineTo(72,67);c.lineTo(80,64);c.stroke()
  c.beginPath();c.moveTo(41,35);c.lineTo(58,35);c.stroke()
  c.beginPath();c.arc(36,57,21,.01*pi,1.443*pi);c.stroke()
 }))
}
function stalls(f,l){
 for(let [x,z,a,p,b,last] of bays){
  const q=f.sub(x,z,a)
  const c=b?blue:chalk
  const s=a===pi||a===h?-1:1
  q.flat(0,.149,-s*p/2,5.239,b?.097:.067,c,M.WHITELINE)
  if(last)q.flat(0,.149,s*p/2,5.239,b?.097:.067,c,M.WHITELINE)
  if(!l)continue
  q.box(1.906,.214,0,.165,.151,1.754,b?blue:curb,M.CONCRETE,31)
  if(l===2)for(let d of pair)q.box(1.818,.224,d*.662,.012,.032,.167,0xf0e2a4)
  if(b)accessIcon(q)
 }
 for(let [x,z,w,d] of noParking){
  const t=f.sub(x,z)
  for(let s of pair)t.flat(s*(w-.09)/2,.153,0,.091,d,blue,M.WHITELINE)
  for(let s of pair)t.flat(0,.155,s*d/2,w,.084,chalk,M.WHITELINE)
  if(!l)continue
  for(let j=-3;j<=3;j++){
   const a=j*.797,r=Math.max(-w*.5,-d*.5-a),R=Math.min(w*.5,d*.5-a)
   const q=t.sub((r+R)*.5,a+(r+R)*.5,pi*.25)
   q.flat(0,.16,0,Math.SQRT2*(R-r),.071,chalk,M.WHITELINE)
  }
 }
}

const islands=[
 [601.482,177.236,3.428,1.463],
 [600.102,185.191,5.689,1.692],
 [621.962,192.347,14.442,.989],
 [613.85,190.136,1.656,7.287],
 [631.409,192.416,3.099,10.474],
 [641.24,192.462,3.712,10.626],
 [648.243,192.416,10.259,1.084],
 [661.508,192.423,2.199,10.535],
 [670.743,176.761,2.749,3.218],
 [670.178,189.326,3.018,5.611],
 [613.355,206.612,3.112,5.449],
 [666.936,206.926,10.546,5.337]
]
function flowerIsland(q,l,w,d,R){
 q.box(0,.183,0,w,.188,d,curb,M.CONCRETE,31)
 q.flat(0,.282,0,w-.237,d-.236,soil,M.SOIL)
 if(!l)return
 let t=w>d?q:q.sub(0,0,h)
 const n=Math.ceil(Math.max(w,d)/1.294)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*Math.max(w,d)
  const a=R.b(-.27,.27)*Math.min(w,d)
  if(R()<.53)bush(t,x,.281,a,R.b(.393,.676),R.b(.345,.756),R.pick(greens),R,l)
  else if(l===2)tuft(t,x,.284,a,R.b(.325,.591),R.b(.242,.416),0x8d9044,R)
 }
}
function towNotice(q,l){
 q.pole(0,0,.14,1.733,.035,steel,M.METAL,.034,9)
 q.box(0,2.241,0,.568,.758,.04,grey,M.METAL)
 if(!l)return
 for(let side of [q,q.sub(0,0,pi)]){
  side.front(0,2.241,.027,.548,.739,white,M.METAL)
  sign(side,0,2.481,.037,.493,.076,'PRIVATE',blue,'Narrow',730,2)
  sign(side,0,2.389,.037,.508,.071,'PARKING',blue,'Narrow',730,2)
  sign(side,0,2.264,.037,.501,.044,'PERMIT REQUIRED',steel,'Narrow',659,1)
  side.front(0,2.178,.04,.401,.009,steel)
  sign(side,0,2.124,.041,.431,.046,'AT ALL TIMES',steel,'Narrow',619,2)
  side.front(0,2.077,.04,.401,.009,steel)
  for(let y of [1.914,2.569])side.disk(0,y,.045,.011,.011,grey,M.METAL,7)
  sign(side,0,1.985,.037,.508,.051,'TOW AWAY',0x9d4b45,'Narrow',730,2)
 }
}
function fence(q,w,l,r){
 const wood=0x926a4d,n=Math.ceil(w/.177)
 q.box(0,1.036,0,w,1.746,.087,0x68462e,M.PLANK,31)
 q.box(0,1.924,0,w+.038,.067,.159,0x826041,M.PLANK,31)
 if(!l)return
 for(let k=0;k<n;k++){
  const x=((k+.5)/n-.5)*w
  q.box(x,1.037,.002,w/n-.009,1.754,.106,tint(wood,r.b(.793,1.095)),M.MATTE,19)
 }
 const N=Math.ceil(w/2.931)
 for(let k=0;k<=N;k++)q.box((k/N-.5)*w,1.003,.022,.114,1.823,.182,0x835b42,M.PLANK,31)
 for(let y of [.424,1.688])q.box(0,y,.071,w,.092,.052,0x875d42,M.PLANK,31)
}
export function backyard550(b,r,l,g){
 const q=new Frame(b,605.271,210.538,.011931)
 if(g){
  g.rect(q,1.159,1.347,12.34,.815,.112)
  return
 }
 const R=rng(57627)
 fence(q,17.125,l,R)
 q.box(6.852,1.054,6.877,.135,1.828,13.604,0x8c694b,M.PLANK,31)
 if(!l)return
 for(let k=0;k<12;k++)bush(q,R.b(-5.664,7.109),.101,R.b(.863,1.319),R.b(.636,1.076),R.b(1.14,1.866),R.pick(greens),R,l)
 }
export function whiteGarage550(b,r,l,g){
 const f=new Frame(b),q=f.sub(593.284,184.771,pi-.00158)
 if(g){
  g.rect(f,586.307,194.876,6.101,1.855,.066)
  g.rect(f,586.015,198.614,7.118,.167,.094)
  return
 }
 const R=rng(184755)
 q.box(0,1.736,-4.496,8.259,3.312,9.03,bone,M.STUCCO,31)
 q.box(0,3.43,-4.54,8.341,.223,9.149,white,M.STUCCO)
 q.flat(0,3.548,-4.518,8.09,8.849,0xb7b5ac,M.ROOF)
 for(let j=-1;j<=1;j++){
  const t=q.sub(j*2.683,0)
  t.box(0,1.351,.023,2.376,2.421,.067,0x312e2a,M.METAL)
  t.box(0,1.378,.072,2.239,2.319,.066,0x4d504f,M.METAL)
  if(!l)continue
  for(let k=0;k<5;k++){
   t.box(0,.447+k*.457,.11,2.211,.437,.048,0x535451,M.METAL,29)
   for(let x of pair)t.box(.544*x,.424+k*.457,.131,.939,.291,.029,0x4b4f4d,M.METAL,31)
  }
  t.box(.976,.603,.162,.07,.171,.051,0x2f3333,M.METAL)
  t.front(0,.208,.154,2.226,.076,0x312e2a)
  t.box(0,2.668,.067,2.36,.065,.129,grey,M.METAL)
  if(j<1){
   t.box(1.346,2.369,.061,.127,.204,.068,steel,M.METAL)
   t.box(1.346,2.375,.139,.116,.163,.107,white,M.GLOW,31)
  }
 }
 q.box(.213,3.237,.164,.496,.102,.288,white,M.METAL)
 q.pole(.214,.284,3.118,.077,.078,0xffefcb,M.GLOW)
 q.flat(0,.152,.358,8.286,.735,ash,M.CONCRETE)
 fence(f.sub(586.119,198.554),7.236,l,R)
 f.box(593.319,.288,193.783,8.267,.338,.125,ash,M.CONCRETE)
 const east=f.sub(597.448,189.287,-h)
 east.box(0,.272,.03,8.948,.316,.101,curb,M.CONCRETE)
 for(let s of pair){
  east.box(s*4.177,1.696,.096,.111,3.313,.126,grey,M.METAL)
  if(l)for(let y of [.603,1.844,2.957])east.box(s*4.177,y,.077,.184,.029,.199,steel,M.METAL)
 }
 east.box(-2.437,1.613,.121,.586,.923,.194,grey,M.METAL)
 east.front(-2.438,1.631,.225,.561,.856,0x888b87,M.METAL)
 east.front(-2.417,1.782,.232,.192,.087,white,M.METAL)
 if(l)for(let s of pair)east.pole(-2.414+s*.168,.084,.136,3.142,.028,steel,M.METAL)
 if(!l)return
 for(let j=0;j<5;j++)bush(f,583.276+j*1.33,.135,R.b(194.166,195.365),R.b(.809,1.182),R.b(1.648,2.167),R.pick(greens),R,l)
}
const notices=[
 [588.461,151.986,pi],[672.964,178.55,-h-.456],[673.111,205.944,-h+.442]
]
export function lotLevel550(x,z){
 if(x<582.289||x>674.144||z<151.417||z>209.77)return null
 if(x<603.524&&z<=197.96||x>596.814&&z>174.241)return .141
 return null
}
export function lot550(f,l,g){
 if(g){
  for(let car of sullivanCars)parkKip(g,car)
  for(let [x,z,w,d] of islands)g.rect(f,x,z,w-.262,d-.255,.091)
  for(let [x,z] of notices)g.disc(x,z,.094)
  g.rect(f,644.014,210.98,60.358,.176,.086)
  g.rect(f,582.557,174.77,.084,46.714,.124)
  g.rect(f,612.123,217.418,.135,13.604,.107)
  return
 }
 const R=rng(550)
 // Preserve the slivers of sidewalk behind the swale on Webster and
 // along the south edge of Hamilton. The shared lane to Forest keeps
 // its lighter pavement on the far side of the garage.
 f.b.poly([[582.392,151.408,603.876,151.422,603.897,173.513,
   673.991,173.403,674.132,210.391,596.732,209.399,596.645,197.946,582.367,197.884]],.141,tar,M.ROAD)
 for(let [x,z,w,d] of islands)flowerIsland(f.sub(x,z),l,w,d,R)
 for(let a of notices)towNotice(f.sub(...a),l)
 fence(f.sub(644.011,210.978,pi+.01144),60.353,l,R)
 fence(f.sub(582.56,174.77,-h),46.725,l,R)
 stalls(f,l)
 if(l===2){
  // Three concrete joints continue up the throat of each driveway.
  for(let [x,z,a,w,d] of [[592.789,151.464,pi,6.816,.379],[674.112,182.607,-h,6.613,1.531],[674.127,202.744,-h,6.432,1.532]]){
   const t=f.sub(x,z,a)
   t.flat(0,.147,-d*.5,w,d,0xb5ab9c,M.CONCRETE)
   for(let k=-1;k<=1;k++)t.flat(k*w*.262,.155,-d*.5,.018,d,ash)
  }
 }
}
