// Peery Family Center. The pool fits in the space between two gyms.
// Roof eaves are fitted from outside wall faces, separate from the
// overhanging outlines in the old building survey.
import {M,cos,sin,rng,pi,TAU,atan2,tint,abs,hypot,min,max,sqrt,round} from './palette.js'
import {campus,schoolPoint,schoolRect,onCampus} from './schoolFrame.js'
import {sign,pic,textFit} from './atlas.js'
import {hipTile} from './palyClass.js'
import {ironwork,vault} from './mission.js'
import {pitched,cap,plaster,wall} from './clay.js'
import {bush,greens} from './garden.js'
import {fenceRun,lightTower} from './sport.js'
const iron=0x3c3632,umber=0x533724,frame=0x343332,trim=0xc6ab8c,patina=0x487666,
  cream=0xf5e9db,glazing=0x525457,silver=0xaba69f,terr=0xb35e36
const arcFace=162.485,portalZ=-88.426
const platform=.619
const faces=[
 [162.921,-134.117,217.799,-92.282,4.195],
 [217.713,-117.862,221.816,-92.282,4.199],
 [166.062,-93.194,215.382,-87.221,4.206],
 [164.322,-94.168,170.525,-47.14,4.237],
 [164.302,-49.719,182.363,-9.059,4.289],
 [174.199,-44.751,219.526,-17.514,4.313],
 [170.366,-33.8,196.349,-9.097,4.293],
 [195.811,-38.102,229.455,-6.844,4.29]
]
const masts=[[177.25,-85.359],[177.91,-52.797],[218.571,-83.223],[218.861,-52.455]]
const hydrants=[[151.996,-81.633],[237.814,-108.221]]
const plot=[[229.358,-105.171,1.871,2.028],[229.411,-116.381,1.911,2.189],[229.612,-96.791,1.876,2.117],[225.131,-82.952,2.863,3.852],[228.219,-57.493,4.766,3.178]]
const withPool=b=>campus(b).sub(197.325,-68.774,-.0035)
export function peeryGrade(x,z){
 if(x< -492||x> -455||z<1112||z>1173)return null
 let [u,v]=onCampus(x,z)
 if(u<160.625||u>194.228||v< -11.697||v> -4.103)return null
 if(u<166.516){
  if(v< -8.282)return null
  return .139+(u-160.625)*.48/5.891
 }
 return platform
}
export function peeryFootprint(g){
 const f=campus(null)
 for(let p of faces)schoolRect(g,...p.slice(0,4))
 for(let [a,b,c,d] of [
  [162.528,-134.042,163.002,-93.082],
  [163.999,-86.049,164.517,-50.094],[163.889,-50.643,164.523,-10.66],
  [163.089,portalZ-2.869,165.162,portalZ+2.865],
  [217.199,-134.109,217.976,-118.675],[224.923,-79.622,231.881,-59.624],[193.664,-8.921,196.513,-4.063]
 ])schoolRect(g,a,b,c,d)
 for(let s of [-1,1])schoolRect(g,161.29,portalZ+(s>0?2.853:-4.672),165.039,portalZ+(s>0?4.672:-2.853))
 for(let z of [-8.297,-4.104]){
  let end=z< -6?164.169:194.106
  g.wall(...schoolPoint(160.623,z),...schoolPoint(end,z),.036)
 }
 g.wall(...schoolPoint(194.115,-4.107),...schoolPoint(194.117,-9.091),.034)
 for(let [x,z] of hydrants)g.post(f,x,z,.165)
 for(let [x,z] of masts)g.post(f,x,z,.314)
 for(let [x,z,w,d] of plot)g.rect(f,x,z,w,d,.029)
 for(let z of [-134.219,-126.141,-117.992])g.rect(f,221.717,z,.926,.91,.035)
 pool(null,0,g)
}
function lantern(f,x,y,z,l){
 let t=f.sub(x,z,0,y)
 t.box(0,0,.047,.182,.395,.109,iron,M.METAL)
 t.box(0,.234,.236,.059,.062,.441,iron,M.METAL)
 t.pole(0,.341,-.156,.342,.109,0xecc78d,20,.148,6)
 t.pole(0,.341,.193,.083,.178,iron,M.METAL,.055,6)
 t.pole(0,.341,-.23,.067,.084,iron,M.METAL,.138,6)
 if(l>1){
  for(let j=0;j<6;j++){
   let a=TAU*j/6,s=sin(a),c=cos(a)
   t.pipe([c*.126,-.179,.341+s*.126],[c*.153,.196,.341+s*.153],.012,iron,M.METAL)
  }
  t.ring(0,.293,.349,.052,.082,.012,iron,M.METAL,11,0,TAU)
  const at=j=>[0,.472+.136*sin(pi*j/8),.149+.146*cos(pi*j/8)]
  for(let j=0;j<8;j++)t.pipe(at(j),at(j+1),.017,iron,M.METAL)
  t.pole(0,.294,.219,.278,.013,iron,M.METAL)
 }
}
// The broad low spring line makes a different profile from the tall
// semicircular openings on the east and west sides of the tower.
function arcadeBay(q,w,h,l,base=.893,y=1.812,rise=1.701,door=false,side=false){
 const r=(w-1.993)*.5,outer=r+.497,v=.431,a=outer-r
 const n=l===2?24:14
 let lip=rise+.418
 // Solid pier and curved soffit in front of a recessed dark bronze frame.
 q.box(0,base*.5-.012,-v*.5+.009,w,base+.038,v,cream,M.STUCCO)
 for(let s of [-1,1]){
  let d=w/2-outer
  q.box((w*.5-d*.5)*s,(base+h)/2,0,d,h-base,.136,cream,M.STUCCO)
  q.box((w*.5-(d+a)*.5)*s,(y+base)/2,-v*.5,(d+a),y-base,v,cream,M.STUCCO)
  q.box(s*(outer+.03),(base+y)*.5,.041,.063,y-base,.076,wall,M.STUCCO)
  q.box(s*(r-.034),(base+y)*.5,-.318,.079,y-base,.168,frame,M.METAL)
 }
 vault(q,0,y,.068,2*outer,h-y,.161,cream,n,lip)
 vault(q,0,y,-.067,2*r,h-y,.362,wall,n,rise)
 for(let s of [-1,1])q.box(s*(w*.5-(a+w*.5-outer)*.5),(h+y)*.5,-.249,a+w*.5-outer,h-y,.343,wall,M.STUCCO)
 q.ring(0,y,.076,outer,lip,.059,cream,M.STUCCO,n)
 q.ring(0,y,-.301,r-.096,rise-.085,.093,frame,M.METAL,n)
 q.front(0,.5*(y+base),-.365,r*2,y-base,glazing,M.GLASS)
 let normal=[-q.v,0,q.u]
 for(let i=0;i<n;i++){
  let p=j=>q.p(r*cos(pi*j/n),y+rise*sin(pi*j/n),-.367)
  q.b.tri(q.p(0,y,-.368),p(i),p(i+1),glazing,M.GLASS,normal)
 }
 q.box(0,base+.037,-.287,2*r,.117,.157,frame,M.METAL,31)
 q.box(0,y-.024,-.283,r*2,.089,.16,frame,M.METAL,31)
 q.box(0,base-.067,-.095,r*2+.147,.097,.616,trim,M.STUCCO)
 if(!l)return
 let count=w>7?6:5
 for(let j=1;j<count;j++){
  let x=r*(2*j/count-1)
  let top=y+rise*sqrt(1-x*x/(r*r))-.049
  q.box(x,(base+top)/2,-.278,.064,top-base,.14,frame,M.METAL,31)
  if(l>1)q.front(x-.034,(base+top)/2,-.201,.009,top-base,0x776a59,M.METAL)
 }
 if(l>1)for(let j=0;j<count;j+=2){
  let x=r*(2*(j+.5)/count-1)
  q.front(x,y-.176,-.296,.105,.035,0xae9f8c,M.METAL)
 }
 if(!side)lantern(q,-w/2,2.462,.075,l)
}
function wallRun(f,x,z,a,w,bays,l,base=.893,raise=0){
 const t=f.sub(x,z,a,raise)
 let width=w/bays,top=4.254-raise
 for(let i=0;i<bays;i++){
  const q=t.sub((i+.5)*width-w*.5,0)
  arcadeBay(q,width,top,l,base,1.81,1.74-raise*.199,false,i===0)
 }
 t.box(0,top-.307,.005,w+.213,.118,.215,wall,M.STUCCO)
 t.box(0,top-.13,.054,w+.358,.125,.329,0xf1dbc2,M.STUCCO)
 t.box(0,.255,.087,w,.309,.146,0xd2bda7,M.STUCCO)
 if(l)for(let s of [-1,1]){
  t.pole(s*(w*.5-.147),.172,.138,top-.171,.047,cream,M.METAL)
  t.pipe([s*(w*.5-.147),top-.327,.17],[s*(w*.5-.147),top-.068,.581],.048,cream,M.METAL)
 }
}
function pair(q,l,h=2.571){
 q.front(0,h/2+.115,.006,2.565,h,0x2d2824,M.METAL)
 for(let s of [-1,1]){
  let x=s*.603
  q.front(x,h/2+.119,.022,1.182,h-.087,0x39352e,M.METAL)
  q.front(x,h/2+.205,.032,1.011,h-.549,0x5e6062,M.GLASS)
  if(l){
   q.box(x,1.023,.051,1.16,.131,.074,iron,M.METAL)
   q.pole(.172*s,.149,.966,.451,.018,silver,M.CHROME)
   q.box(x,.362,.046,1.084,.198,.033,0x4f4a43,M.METAL)
   for(let y of [.966,1.415])q.pipe([.172*s,y,.028],[.172*s,y,.148],.019,silver,M.CHROME)
  }
 }
}
function entry(q,l){
 const w=9.304,r=2.877
 for(let s of [-1,1]){
  q.box((r+.891)*s,2.342,-1.909,1.812,4.655,3.834,cream,M.STUCCO)
  lantern(q,3.738*s,2.41,.003,l)
 }
 vault(q,0,1.847,.019,2*r,2.831,3.829,cream,27,1.845)
 q.box(0,2.316,-2.887,5.827,4.708,2.017,0xd3bda9,M.STUCCO)
 pitched(q.sub(0,-2.337),w,4.666,4.683,6.573,l,terr,cream,.206,.2,true)
 for(let s of [-1,1]){
  q.beam([0,6.328,.083],[s*w/2,4.448,.083],.147,.153,trim,M.STUCCO)
  q.beam([0,6.533,.119],[s*w/2,4.65,.119],.164,.272,umber,M.PLANK)
 }
 for(let s of [-1,1])pair(q.sub(1.322*s,-1.851),l)
 for(let s of [-1,1]){
  q.front(1.322*s,2.996,-1.857,2.547,.549,0x3f3c33,M.METAL)
  q.front(1.322*s,2.989,-1.848,2.386,.423,0x5e6261,M.GLASS)
  q.box(1.322*s,2.991,-1.789,.068,.551,.093,frame,M.METAL)
 }
 q.box(0,.143,-.71,5.916,.118,2.293,0xc8baaa,M.CONCRETE)
 sign(q,0,4.13,.087,4.744,.443,'PEERY FAMILY CENTER',0x4d4136,'Serif',700,0,false,true)
 if(!l)return
 let m=q.sub(0,.054,0,5.207)
 for(let i=-1;i<=1;i++){
  m.box(i*.289,0,.067,.042,1.127,.063,0x6f5e4a,M.METAL)
  m.box(0,i*.278,.125,1.117,.054,.055,0x746654,M.METAL)
 }
 for(let i of [-1,1])for(let j of [-1,1])m.box(i*.417,j*.394,.018,.183,.179,.064,0xa6996e,M.STONE)
 m.disk(0,0,.164,.181,.181,patina,M.METAL)
 m.ring(0,0,.19,.136,.136,.014,0xdec794,M.METAL,19,0,TAU)
}
function west(q,l){
 // Nineteen feet to the projecting entry bay. The face of each low
 // arch is forward of the unbroken wall, enough to see its deep jamb.
 wallRun(q,arcFace,-113.711,pi/2,41.097,5,l)
 wallRun(q,163.891,-48.702,pi/2,69.773,9,l)
 entry(q.sub(161.282,portalZ,pi/2),l)
 wallRun(q,222.247,-105.731,-pi/2,24.411,3,l)
 for(let z of [-134.219,-126.141,-117.992])q.box(221.713,2.116,z,.918,4.231,.913,cream,M.STUCCO)
 q.box(219.845,4.204,-126.05,5.039,.166,16.804,cream,M.STUCCO)
 for(let z of [-130.183,-122.106]){
  let f=q.sub(222.214,z,-pi/2)
  vault(f,0,1.461,0,7.218,2.774,.914,cream,22,2.097)
  f.ring(0,1.473,.029,3.629,2.107,.158,wall,M.STUCCO,24)
  pair(f.sub(0,-4.212),l)
 }
 let g=q.sub(222.268,-116.786,-pi/2)
 g.box(0,2.092,-.295,2.456,4.184,.61,cream,M.STUCCO)
 g.box(0,1.641,.021,1.045,2.908,.044,iron,M.METAL)
 g.front(0,1.735,.053,.889,2.411,glazing,M.GLASS)
 g.box(0,1.327,.074,.919,.08,.053,frame,M.METAL)
 g.box(1.044,2.018,.047,.743,.943,.127,0xd5c5a8,M.METAL)
 sign(g,1.04,2.198,.126,.631,.26,'GYM',0x34493a,'Sans',700,5)
 q.box(218.976,2.116,-134.183,5.233,4.223,.855,cream,M.STUCCO)
 wallRun(q,191.329,-134.547,pi,44.115,6,l)
 wallRun(q,191.217,-86.801,0,47.906,6,l)
 wallRun(q,200.961,-45.172,pi,36.837,5,l)
}

function walk(q,l){
 let w=27.665,h=4.484
 // Behind the hoops a single concrete landing stretches past three
 // shallow arches. It is high enough for a continuous dark picket rail.
 let f=q.sub((166.516+194.181)*.5,-8.274)
 f.box(0,.334,-.087,27.646,.571,8.55,0xcbbeab,M.CONCRETE)
 let slope=q.sub(160.625,-6.166)
 slope.b.quad(slope.p(0,.14,2.084),slope.p(5.891,.619,2.084),slope.p(5.891,.619,-2.084),slope.p(0,.14,-2.084),0xcdbfae,M.CONCRETE)
 for(let s of [-1,1]){
  let z=2.066*s
  slope.beam([0,.119,z],[5.891,.595,z],.116,.133,0xc6b6a5,M.CONCRETE)
  let x=s>0?5.89:3.724
  for(let t of [1.127,.762])slope.pipe([0,t,z],[x,t+.0813*x,z],.026,frame,M.METAL)
  for(let j=0;j<x;j+=1.234)slope.pole(j,z,.136+j*.08131,1.008,.028,iron,M.METAL)
 }
 ironwork(f.sub(0,4.168,0,platform),27.651,1.086,l,frame)
 ironwork(f.sub(w/2,1.812,-pi/2,platform),4.717,1.066,l,frame)
 for(let x of [166.647,193.971]){
  pair(q.sub(x,-9.041,0,platform),l,2.431)
  q.box(x,3.411,-8.981,2.672,.127,.231,trim,M.STUCCO)
 }
 wallRun(q,180.368,-8.633,0,23.632,3,l,.736,.481)
 for(let i=0;i<7;i++)q.box(203.663+i*3.599,.319,-6.298,3.184,.453,.971,0xb1a698,M.CONCRETE)
 if(l){
  for(let j=0;j<=8;j++)f.flat(j*3.058-12.281,.621,1.739,.017,4.65,0x888278)
  f.flat(0,.623,3.943,27.366,.151,0xbaaf9e,M.AGGREGATE)
  for(let z of [-16,-24,-32])pair(q.sub(229.471,z,-pi/2),l)
 }
}
function poolroom(f,l){
 let q=f.sub(228.443,-69.668,-.016)
 q.box(0,1.939,0,6.883,3.766,19.797,0xe1e1d7,M.STUCCO)
 q.box(0,3.831,0,7.173,.242,20.083,0xada89f,M.METAL)
 for(let j=0;j<5;j++){
  const t=q.sub(-3.452,(j-2)*3.622,pi/2)
  if(j===0||j===4)pair(t,l)
  else{
   t.front(0,1.993,0,3.167,1.322,0x2c3835,M.METAL)
   if(l)for(let k=0;k<14;k++)t.box(0,1.381+.092*k,.031,3.136,.041,.074,0xc9bba4,M.METAL)
  }
 }
 for(let i=0;i<3;i++){
  let t=q.sub(3.462,4.3*i-4.3,-pi*.5)
  t.box(0,1.465,.016,1.256,2.734,.129,0xd0cbbc,M.METAL)
  if(l)t.box(-.474,1.066,.144,.216,.127,.186,silver,M.METAL)
 }
 q.box(0,2.495,-9.954,6.592,1.192,.122,0x345644,M.METAL)
 sign(q.sub(0,-10.028,pi),0,2.522,0,5.862,.566,'AQUATICS',cream,'Sans',760,8)
}
function pool(b,l,g=null){
 let q=withPool(b),f=campus(b)
 // The storage and plant building stands on the other side of the
 // fence line. Leave a real opening for the walk from the SE court.
 for(let [x,z,X,Z] of [
  [215.261,-90.883,223.844,-90.883],[223.836,-90.883,223.836,-56.96],
  [223.836,-54.147,223.836,-44.721],[223.836,-44.721,219.395,-44.721]
 ])fenceRun(f,g,x,z,X,Z,2.478,l,false,iron)
 if(g){
  g.rect(q,0,0,35.546,22.891,.02)
  for(let i=0;i<16;i++)g.rect(q,(i-7.5)*2.22,-11.858,.648,.838,.045)
  for(let j of [-1,1])g.rect(q,-19.092,j*3.588,2.436,.759,.086)
  for(let s of [-1,1])for(let j of [-1,1])g.post(q,s*18.017,j*6.872,.086)
  return
 }
 poolroom(f,l)
 for(let s of [-1,1]){
  q.box(s*17.945,.157,0,.433,.122,23.608,cream,M.CONCRETE)
  q.box(0,.162,s*11.591,35.694,.117,.382,cream,M.CONCRETE)
  q.box(0,.168,s*11.834,36.471,.1,.105,0x999c89,M.METAL)
  // Sagging pennant line at five yards. Split geometry keeps the rope
  // silhouette fine enough to see the water between the triangles.
  for(let i of [-1,1])q.pole(i*18.017,s*6.872,.143,3.364,.048,silver,M.CHROME)
  for(let i=-36;i<36;i++){
   let y=x=>2.99+.48*(x/18)**2,x=i*.5,z=s*6.872
   q.pipe([x,y(x),z],[x+.5,y(x+.5),z],.009,0x807669,M.METAL,.01,4,false)
   q.b.tri(q.p(x,y(x)-.011,z),q.p(x+.27,y(x)-.332,z-.041*cos(i)),q.p(x+.452,y(x+.452),z),i%2?0x2b674f:0xf9efdb,M.FABRIC)
  }
  let D=q.sub(-19.226,s*3.588)
  D.box(.586,1.176,0,4.922,.094,.554,0x86aa98,M.MATTE)
  D.box(-1.799,.611,0,.469,.922,.716,0x929c92,M.METAL)
  D.box(-.46,.87,0,.383,.519,.617,0x3f7564,M.METAL)
  for(let v of [-1,1]){
   D.pipe([-1.814,1.083,v*.373],[-1.814,2.014,v*.373],.025,silver,M.CHROME)
   D.pipe([-1.814,2.014,v*.373],[.284,1.588,v*.373],.025,silver,M.CHROME)
   D.pipe([.285,1.591,v*.373],[.285,1.179,v*.373],.025,silver,M.CHROME)
  }
 }
 for(let i=0;i<16;i++){
  let x=(i-7.5)*2.22,t=q.sub(x,-11.858)
  t.box(0,.556,0,.184,.727,.233,0xbfc6bf,M.METAL)
  t.box(0,.774,.053,.57,.339,.746,0xe6e6db,M.METAL)
  t.box(0,.968,.079,.604,.062,.797,0x266454,M.MATTE)
  if(l)sign(t,0,.769,.431,.329,.271,String(i+1),0x324339,'Narrow',750)
  if(l>1){
   for(let s of [-1,1])t.pole(.268*s,.333,.359,.446,.023,0x909792,M.CHROME)
   t.pipe([-.275,.413,.361],[.275,.413,.361],.02,silver,M.CHROME)
  }
 }
 for(let i=-8;i<=8;i++){
  let x=i*2.22,s=l?48:6
  for(let j=0;j<s;j++){
   let z=j*22.856/s-11.428
   let c=j<.172*s||j>=s*.828?0xad4937:(j%4<2?0xf4f0df:0x275944)
   q.pipe([x,.174,z],[x,.174,z+22.84/s],.062,c,M.MATTE,.062,l?7:4,false)
  }
 }
}
function chillers(q,x,z,y,w,d,count,l){
 q.box(x,y+.525,z,w,1.126,d,0x9e9687,M.METAL)
 q.box(x,y+1.14,z,w+.129,.148,d+.128,0xb7b5aa,M.METAL)
 if(!l)return
 for(let i=0;i<count;i++){
  let a=x+w*((i+.5)/count-.5)
  q.pole(a,z,y+1.226,.073,.713,0x54544d,M.METAL,.714,13)
  for(let j=-3;j<=3;j++)q.box(a,y+1.306,z+j*.187,1.45,.028,.025,silver,M.METAL)
 }
 for(let j=0;j<7;j++)q.box(x,y+.214+.113*j,z+d/2+.044,w-.176,.037,.073,0x696961,M.METAL)
}
export function peeryCenter(b,l){
 const f=campus(b)
 for(let [x,z,X,Z,h] of faces)f.box((x+X)/2,h/2,(z+Z)/2,X-x,h,Z-z,cream,M.STUCCO)
 hipTile(f.sub(192.303,-112.602),61.388,45.609,4.217,3.721,5.933,l,terr)
 hipTile(f.sub(190.609,-92.419),52.71,11.413,4.25,3.137,5.525,l,terr)
 pitched(f.sub(167.438,-66.983),7.091,49.133,4.23,6.761,l,terr,cream,.659,.32)
 hipTile(f.sub(179.634,-28.964),33.371,42.392,4.269,3.712,5.901,l,terr)
 hipTile(f.sub(196.919,-31.157),47.542,29.145,4.289,3.724,5.932,l,terr)
 let s=f.sub(212.707,-22.375,pi/2)
 pitched(s,31.472,33.643,4.27,14.612,l,terr,cream,.521,.398)
 s.box(0,4.239,0,31.567,.184,34.127,0x985037,M.TILE)
 west(f,l)
 walk(f,l)
 if(l){
  for(let x of [188.621,210.317]){
   f.box(x,8.276,-112.991,1.372,.624,26.844,0xbdb3a1,M.METAL)
   f.box(x,8.318,-100.582,7.085,.683,1.314,silver,M.METAL)
   for(let i=0;i<4;i++)chillers(f,x+1.781,-122.771+6.111*i,7.926,3.711,2.895,2,l)
  }
  chillers(f,177.837,-25.802,7.976,9.872,3.532,4,l)
 }
 pool(b,l)
 for(let [x,z] of masts)lightTower(f.sub(x,z,atan2(x-197,-(z+68))),l,12.634,3)
 for(let [x,z] of hydrants)hydrant(f.sub(x,z,.04),l)
 for(let [x,z,w,d] of plot){
  let q=f.sub(x,z)
  q.box(0,.187,0,w,.183,d,0xab9d88,M.CONCRETE)
  q.flat(0,.287,0,w-.244,d-.241,0x806749,M.SOIL)
  if(!l||z< -94)continue
  let r=rng(1052+z*13)
  for(let j=0;j<11;j++)bush(q,r.b(-.39,.39)*w,.271,r.b(-.35,.35)*d,.477,r.b(.377,.893),r.pick(greens),r,l,r()<.39?0xa6422e:0)
 }
 // Small gym. The long side is relatively plain stucco with matching
 // pilasters, expansion joints, downpipes, paired exit doors and vents.
 const south=f.sub(212.683,-6.819)
 for(let x of [-15.891,-8.29,-.008,8.271,15.791]){
  south.box(x,2.17,0,.429,4.107,.267,cream,M.STUCCO)
  south.box(x,.411,-.03,.58,.567,.364,trim,M.STUCCO)
  south.box(x,3.966,.039,.542,.223,.331,wall,M.STUCCO)
  if(l){
   lantern(south,x,2.513,.143,l)
   south.pole(x+.36,.198,.28,3.782,.061,trim,M.METAL)
   south.pipe([x+.36,4.054,.211],[x+.36,4.18,.669],.062,trim,M.METAL)
  }
 }
 for(let x of [-12.54,11.968])pair(south.sub(x,0),l)
 for(let x of [-4.22,4.11]){
  south.box(x,2.712,.021,2.153,.722,.062,0x746654,M.METAL)
  if(l)for(let j=0;j<8;j++)south.box(x,2.414+j*.082,.062,2.159,.05,.126,0xc6bca8,M.METAL)
 }
}
function hydrant(f,l){
 const red=0x9b3325
 f.pole(0,0,.14,.718,.109,red,M.METAL,.118,9)
 f.pole(0,0,.814,.049,.16,0x722a22,M.METAL,.157,9)
 f.ball(0,.862,0,.132,red,M.METAL,.089,.128,8)
 f.pole(0,0,.909,.086,.052,iron,M.METAL,.047,6)
 for(let i of [-1,1]){
  f.pipe([0,.707,0],[i*.26,.707,0],.054,red,M.METAL)
  f.pipe([i*.222,.707,0],[i*.261,.707,0],.087,iron,M.METAL)
  f.pole(i*.514,0,.133,.673,.042,0xad4a39,M.METAL)
  if(l)for(let j=0;j<10;j++)f.pipe([i*(.208+.013*sin(j*.487)),.697-.046*j,0],[i*(.211+.016*sin((j+1)*.487)),.661-.046*j,.011],.0057,silver,17)
 }
}

