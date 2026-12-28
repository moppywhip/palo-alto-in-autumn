// 635 Waverley. The green outer panes and their narrow fins run almost
// uninterrupted from sill to roof. The middle of the marquee projects
// farther than its two shoulders, curving over the double glass door.
import {clippedBed} from './understory.js'
import {Frame,unit} from './mesh.js'
import {M,pi,rng,sin,cos,abs,tint,clamp} from './palette.js'
import {pair,border} from './eastHomeParts.js'
import {cypress} from './eastHomePorches.js'
import {parkKip} from './eastHomeKipling.js'
import {bush,tuft} from './garden.js'
import {ivy} from './eastBank.js'
import {sign} from './atlas.js'
import {surveyAprons} from './surveyAprons.js'

const h=pi/2,x0=367.473,z0=222.327,x1=392.175,W=13.819,L=x1-x0
const paint=0xe6e6db,shadow=0x3d3a32,iron=0x302d29,bronze=0x5b5144
const brass=0xbd9861,stone=0xcaba9e,base=0x928a76,putty=0xded6c5
const pane=0x394643,moss=0x425732,grass=0x788444,soil=0x624e3b
const roof=0xd8d3c4,tar=0x656561,chip=0x958974
const cream=0xd6cbb9,oxide=0x6d6755,ink=0x454541

const row=[]
for(let x of [396.215,407.034])for(let i=0;i<6;i++)
 row.push([x,215.833+i*2.705,x>400?0:pi])
export const cars635=[
 [356.512,216.904,-h+.017,2,0x343436,.148],
 [357.173,227.903,h+.041,0,0x565550,.148],
 [361.969,217.043,-h-.009,7,0x292c3d,.148],
 ...[0,1,3,5,7,8,11].map((u,i)=>{
  const [x,z,a]=row[u]
  return [x+(i%3-.8)*.138,z+.065*sin(u),a+(i%3===0?pi:0)+.018*sin(i),[0,9,6,8,2,0,3][i],
   [0x3f4751,0xc8c1b4,0xdadada,0x4e6976,0x9f2931,0x39383a,0xf3f2ef][i],.127]
 })
]
export function survey635(data){
 const r=data.b.find(b=>b[0]===51727)
 if(!r)return
 const n=z0-W/2,s=z0+W/2
 r[4]=[x0,n,x0,s,x1,s,x1,n]
 if(data.lots)data.lots=data.lots.filter(([,p])=>!(p.length===8&&p[0]===391.4&&p[1]===233.64))
 // The high return at the north corner belongs to a narrow cypress,
 // measured separately from the large plane over the lot.
 const tree=data.t?.find(([x,z])=>x===368.35&&z===213.56)
 if(tree)data.t.splice(data.t.indexOf(tree),1)
 if(!data.k||!data.s)return
 surveyAprons(data,[
  [347.832,203.024,-h-.00115,4.574,1.493,.534],
  [347.809,222.147,-h-.00115,2.848,1.493,.466]
 ],51727)
}
export function grade635(x,z){
 if(x<352.408||x>393.704||z<197.984||z>233.861)return null
 if(z<208.61&&x<359.187)return .141
 if(z<213.103)return null
 if(x<x0+.321&&z<230.43){
  if(x>365.216&&abs(z-z0)<3.196)return .149+.118*clamp((x-365.216)/1.079)
  return .149
 }
 if(z>=230.4&&x>355.964)return .13
 if(x>x0-.032&&x<393.397)return .14
 return null
}
function officePane(q,l,w,R,clear,panel){
 const t=5.908,b=.544
 if(!l){
  q.front(0,(t+b)/2,-.038,w+.011,t-b+.018,clear?0x384740:0x929c83,clear?M.GLASS:M.FABRIC)
  return
 }
 q.front(0,(b+t)/2,-.022,w+.033,t-b+.025,(clear?168:49)<<16,78,clear?[-3,0,-2,1]:[-1,0,0,1])
 q.front(0,(b+t)/2,-.097,w+.024,t-b+.033,tint(clear?0x596158:0xa8b39a,R.b(.951,1.032)),clear?M.BLINDS:M.FABRIC,[0,0,1,t-b])
 q.box(-w/2,(t+b)/2,.043,.058,t-b,.141,iron,M.METAL,13)
 q.box(-w/2,(t+b)/2,.121,.078,t-b,.039,bronze,M.METAL,13)
 q.box(0,panel,.025,w-.045,.072,.118,iron,M.METAL)
 if(l===2){
  q.front(0,panel+.071,.007,w-.053,.062,shadow,M.METAL)
  q.front(0,b+.069,.054,w-.052,.068,bronze,M.METAL)
 }
}
function curtain(f,l,R,w,n,clear=0){
 const d=w/n
 for(let i=0;i<n;i++){
  const q=f.sub(-w/2+d*(i+.5),0)
  officePane(q,l,d,R,clear&&(i%4!==1),4.146)
 }
 if(l)f.box(w/2,3.221,.049,.07,5.384,.143,iron,M.METAL,13)
 f.box(0,.324,-.022,w,.452,.308,base,M.STONE,31)
 f.box(0,.554,.03,w,.089,.293,putty,M.STONE)
}
function door(f,l,front){
 const panel=front?paint:oxide
 f.front(0,1.473,-.027,1.914,2.532,0x3b4546,M.GLASS)
 f.box(0,2.618,.006,2.018,.115,.206,panel,M.METAL)
 f.box(0,.277,.034,1.973,.055,.202,base,M.STONE)
 for(let s of pair){
  f.box(s*.963,1.442,.014,.102,2.355,.185,panel,M.METAL,13)
  f.box(s*.031,1.448,.022,.048,2.339,.155,panel,M.METAL,13)
  f.box(s*.474,.38,.043,.904,.166,.148,panel,M.METAL,17)
  if(!l)continue
  let q=f.sub(.478*s,.047)
  q.box(0,1.497,0,.034,2.093,.062,panel,M.METAL,13)
  for(let j=0;j<3;j++)q.box(0,.944+.542*j,.015,.882,.036,.068,panel,M.METAL,19)
  q.pipe([-.326*s,1.018,.102],[-.326*s,1.537,.102],.022,brass,M.METAL,.022,7)
  for(let y of [1.073,1.474])q.pipe([-.326*s,y,.014],[-.326*s,y,.111],.019,brass,M.METAL)
  if(l===2)for(let y of [.516,1.457,2.266])q.box(.412*s,y,.091,.034,.093,.025,iron,M.METAL)
 }
}
// The front rib is 1.7 m from the plane of the building. It dies into
// a shorter, pitched hood on either side of the arch. The angular folds
// and the glass skin are all independent of the flat lintel behind it.
function marquee(f,l){
 const n=l===2?18:l?12:8,r=1.287,spring=4.282,D=1.685
 const arc=(i,d,a=0)=>{
  let v=i*pi/n
  return [(r+a)*cos(v),spring+(r+a)*sin(v)-.237*d+.234,d]
 }
 const glass=0x37413c
 for(let i=0;i<n;i++){
  const a=arc(i,D),b=arc(i+1,D),c=arc(i+1,.034),e=arc(i,.034)
  f.b.quad(f.p(...a),f.p(...b),f.p(...c),f.p(...e),glass,M.GLASS)
  f.beam(a,b,.102,.085,iron,M.METAL)
  if(!l)continue
  f.beam(arc(i,.788),arc(i+1,.788),.052,.046,iron,M.METAL)
  f.beam(arc(i,.076),arc(i+1,.076),.084,.077,bronze,M.METAL)
  if(i%3===0)f.beam(a,e,.055,.05,bronze,M.METAL)
 }
 for(let s of pair){
  const a=[s*r,4.131,D],b=[s*2.924,4.03,.94],c=[s*2.924,4.659,.031],d=[s*1.083,5.146,.031]
  f.b.quad(f.p(...a),f.p(...b),f.p(...c),f.p(...d),glass,M.GLASS)
  f.beam(a,b,.086,.081,iron,M.METAL)
  f.beam(b,c,.065,.079,bronze,M.METAL)
  f.beam(c,d,.073,.069,iron,M.METAL)
  if(!l)continue
  f.beam(a,d,.067,.054,iron,M.METAL)
  f.beam(a,[s*r,3.589,.095],.044,.054,bronze,M.METAL)
  f.beam(b,[s*2.924,3.566,.092],.061,.045,iron,M.METAL)
  const p=(a,b)=>a.map((v,i)=>(v+b[i])*.5)
  f.beam(p(a,b),p(c,d),.049,.041,iron,M.METAL)
  f.beam([s*r,3.589,.096],[s*r,4.115,.103],.094,.168,iron,M.METAL)
 }
 if(l)f.box(0,4.091,.204,1.863,.079,.251,0x4a453c,M.METAL)
}
function portal(f,l){
 f.box(0,3.031,-.277,5.841,5.79,.197,0x57554e,M.STUCCO,31)
 f.front(0,4.246,-.116,5.822,3.437,0x48514e,M.BLINDS,[0,0,1,3.438])
 f.front(0,4.258,-.036,5.834,3.418,163<<16,78,[-3,0,-2,1])
 for(let x of [-2.893,-1.284,1.284,2.893])f.box(x,3.024,.016,.122,5.762,.204,iron,M.METAL,13)
 for(let x of [-.428,.428])f.box(x,4.261,.013,.043,3.324,.093,bronze,M.METAL,13)
 for(let y of [2.696,4.151])f.box(0,y,.021,5.783,.065,.104,iron,M.METAL,17)
 if(l){
  f.box(0,3.264,.024,2.543,.032,.047,bronze,M.METAL)
  for(let s of pair)f.box(2.063*s,3.411,.015,.041,1.454,.108,bronze,M.METAL)
 }
 f.front(0,1.387,-.069,2.571,2.456,ink,M.GLASS)
 for(let s of pair){
  const q=f.sub(s*2.083,0)
  q.front(0,1.362,-.112,1.564,2.455,0x746c5d,M.STUCCO)
  q.front(0,1.729,-.022,1.324,1.32,pane,M.GLASS)
  for(let t of pair)q.box(t*.672,1.729,.03,.065,1.336,.119,paint,M.METAL,13)
  for(let y of [1.067,1.614,2.394])q.box(0,y,.041,1.374,.067,.136,paint,M.METAL)
  q.box(0,1.729,.048,.069,1.362,.097,paint,M.METAL,13)
  q.box(0,.981,.031,1.542,.118,.27,base,M.STONE)
  if(l)q.box(-s*.89,1.528,.081,.164,.258,.092,bronze,M.METAL)
 }
 door(f,l,true)
 sign(f,0,2.91,.036,.657,.244,'635',paint,'Sans',566,4)
 marquee(f,l)
}

function equipment(f,l){
 const aluminum=0xafa995,hood=0xd9d6c9
 // The two mirrored ducts, heat exchangers and machinery sit well back
 // from the front edge. Leave a strip of white roof around each one.
 for(let [x,z,w,d,H] of [
  [376.115,221.925,3.416,2.344,7.19],
  [380.879,220.354,1.955,7.662,7.53],
  [383.186,217.973,2.679,1.732,7.488],
  [383.126,223.048,2.38,1.811,7.983],
  [386.322,221.694,2.291,2.28,7.932],
  [388.94,224.193,1.912,6.514,7.697],
  [386.68,226.661,2.673,1.789,7.622]
 ]){
  const q=f.sub(x,z)
  q.box(0,(H+6.211)/2,0,w,H-6.211,d,aluminum,M.METAL,31)
  if(!l)continue
  q.box(0,H+.023,0,w+.128,.074,d+.106,hood,M.METAL)
  if(w>2.83||d>2.08&&w>2){
   for(let i=0;i<6;i++)q.front(0,H-.184-i*.116,d*.5+.009,w-.203,.075,oxide,M.METAL)
   q.pole(0,0,H+.066,.064,.617,oxide,M.METAL,.621,14)
   if(l===2)for(let j=0;j<7;j++){
    const u=(j-3)*.141
    q.box(u,H+.139,0,.026,.025,2*Math.sqrt(.355-u*u),aluminum,M.METAL)
   }
  }else if(l===2)for(let k=0;k<d-.756;k+=.84)
    q.box(0,H+.067,k-d*.5+.466,w+.129,.031,.037,aluminum,M.METAL,29)
 }
 f.box(370.54,6.39,220.247,.854,.442,.811,aluminum,M.METAL)
 f.box(370.54,6.659,220.247,.96,.095,.918,hood,M.METAL)
 f.pole(374.76,225.241,6.203,.835,.139,hood,M.METAL,.141,10)
 f.pole(374.76,225.241,7.031,.094,.193,aluminum,M.METAL,.159,10)
}
function shell(f,l){
 const R=rng(635)
 const front=f.sub(x0,z0,h),back=f.sub(x1,z0,-h)
 for(let s of pair){
  const wing=(W-5.818)/2
  curtain(front.sub(s*(2.909+wing/2),0),l,R,wing,3)
  curtain(back.sub(s*(W*.25+.611),0),l,R,W/2-1.222,4,true)
  curtain(f.sub(x0+L/2,z0+s*W/2,s>0?0:pi),l,R,L,13,true)
  for(let x of [x0,x1]){
   const q=f.sub(x,z0+s*W/2)
   q.box(0,3.016,0,.211,5.753,.216,shadow,M.METAL,15)
   if(l)q.box(0,3.057,0,.154,5.655,.255,bronze,M.METAL,15)
  }
 }
 portal(front,l)
 const q=back.sub(0,.081)
 q.front(0,3.001,-.112,2.491,5.786,pane,M.GLASS)
 for(let u of [2.691,4.127])q.box(0,u,.021,2.44,.064,.167,bronze,M.METAL)
 q.box(0,.214,.263,2.379,.091,.629,base,M.STONE)
 door(q,l,false)
 q.box(0,3.051,.642,2.852,.135,1.386,bronze,M.METAL)
 if(l)for(let t of pair)q.pipe([t*1.109,3.925,.021],[t*1.109,3.123,1.218],.026,iron,M.METAL)
 const t=f.sub((x0+x1)/2,z0)
 t.box(0,5.985,0,L+.353,.24,W+.299,shadow,M.METAL)
 t.box(0,6.155,0,L+.886,.154,W+.626,roof,M.METAL)
 if(l){
  t.box(0,6.245,0,L+.921,.042,W+.691,paint,M.METAL,15)
  t.flat(0,6.248,0,L+.924,W+.694,roof,M.CONCRETE)
  for(let s of pair)for(let x of [.371,L-.294])
   f.pole(x0+x,z0+s*(W/2+.179),.232,5.795,.059,bronze,M.METAL,.058,8)
 }
 equipment(f,l)
}

function urn(q,l,s){
 // Wide fluted stone bowls rather than clipped box plants either side
 // of the door. The narrow foot separates the bowl from its paving.
 const R=rng(63534+s)
 for(let [y,r,t,d,c] of [[.162,.449,.439,.133,base],[.293,.335,.32,.074,stone],
  [.362,.387,.684,.439,putty],[.797,.688,.701,.065,stone],[.864,.718,.715,.056,putty],
  [.924,.654,.649,.022,soil]])q.pole(0,0,y,d,r,c,M.STONE,t,l?17:8)
 if(!l)return
 for(let i=0;i<11;i++){
  let a=i*2.399,r=.448*Math.sqrt(i/11)
  bush(q,r*cos(a),.908,r*sin(a),R.b(.16,.26),R.b(.218,.421),R.pick([moss,grass,0x6e7732]),R,l,i%2?0xdbb58b:0)
 }
 if(l===2)for(let j=0;j<32;j++){
  let a=j*pi/16
  q.pipe([.38*cos(a),.383,.38*sin(a)],[.652*cos(a),.788,.652*sin(a)],.034,putty,M.STONE,.055,6)
 }
}
function boxLamp(q,l){
 const stem=0x272620
 q.box(0,1.757,0,.789,.104,.811,base,M.STONE)
 q.pole(0,0,1.807,.14,.142,stem,M.METAL,.064,8)
 q.pole(0,0,1.941,.103,.074,iron,M.METAL,.165,4)
 q.pole(0,0,2.049,.381,.174,0xf6d7ae,M.GLOW,.237,4)
 q.pole(0,0,2.431,.054,.278,stem,M.METAL,.255,4)
 q.pole(0,0,2.485,.173,.25,iron,M.METAL,.039,4)
 if(!l)return
 for(let i=0;i<4;i++){
  const a=i*h
  q.pipe([.167*cos(a),2.021,.167*sin(a)],[.247*cos(a),2.452,.247*sin(a)],.014,stem,M.METAL)
 }
 q.ball(0,2.683,0,.046,stem,M.METAL,.067,.048)
}
// The sheared hedge on the street has short sprays on a tight grid.
// Keep each sprig's outward normal close to the plane of the hedge so
// the two darker returns read separately from the afternoon-lit face.
function trimVine(q,l,w,b,t,seed){
 q.front(w/2,(t+b)/2,0,w,t-b,moss,M.MOSS,[0,0,w/2.043,t/2.043])
 if(!l)return
 const R=rng(seed)
 const n=Math.ceil(w/(l===2?.135:.271)),m=Math.ceil((t-b)/(l===2?.142:.298))
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const x=(j+R.b(.273,.768))*w/n,y=b+(i+R.b(.265,.781))*(t-b)/m
  const a=q.a+R.b(-.579,.579),p=q.p(x,y,R.b(.029,.079))
  const d=R.b(.224,.294)*(l===2?1:1.679)
  const c=tint(R.pick([0x59683c,0x485d32,0x44572f,0x6d773b]),R.b(.889,1.112))
  q.b.spray(p,a,R.b(-.38,.27),d,d*R.b(.888,1.071),R.b(-.678,.678),c,M.SHRUB,
   unit(-sin(a),R.b(.264,.563),cos(a)),R.b(.841,1.02),i%2)
 }
}
function clipped(q,l,w,d,H,seed){
 if(q.b.growth)return clippedBed(q,0,0,w,H,moss,l,d,seed,.124)
 q.box(0,.124+H/2,0,w,H,d,moss,M.MOSS,31)
 if(!l)return
 const R=rng(seed),n=Math.round(w/.214)
 for(let s of pair){
  if(w<8)trimVine(q.sub(s<0?w/2:-w/2,s*(d/2+.011),s<0?pi:0),l,w,.137,H+.134,seed+s)
  else ivy(q.sub(s<0?w/2:-w/2,s*(d/2-.084),s<0?pi:0),l,w,H+.134,x=>.169,seed+s)
 }
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  tuft(q,u,H+.102,R.b(-.178,.178)*d,R.b(.174,.311),R.b(.087,.144),R.pick([moss,grass,0x5a672a]),R)
 }
}
function grille(q,l,w){
 q.box(0,.512,0,w,.794,.381,stone,M.TRAVERTINE,31)
 q.box(0,.908,0,w+.035,.072,.44,cream,M.STONE)
 for(let y of [1.021,1.637])q.box(0,y,0,w,.048,.063,iron,M.METAL)
 if(!l)return
 let n=Math.round(w/.151)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5),d=j%9===0?.05:.024
  q.box(x,1.331,.008,d,.842,d,iron,M.METAL,31)
  if(j%9===0&&l===2)q.ball(x,1.769,.011,.034,bronze,M.METAL,.058,.031,6)
 }
}
function entryGarden(f,l){
 for(let s of pair){
  const post=f.sub(353.464,z0+s*2.655,h)
  post.box(0,.934,0,.673,1.634,.69,stone,M.TRAVERTINE,15)
  boxLamp(post.sub(0,0,pi/4),l)
  for(let i=0;i<4;i++)trimVine(post.sub(0,0,h*i).sub(-.349,.359),l,.698,.161,1.729,635+i+s*8)
  const q=f.sub(353.408,z0+s*6.276,h)
  grille(q,l,6.593)
  clipped(q.sub(0,.131),l,6.603,.518,.689,642+s)
  if(l)for(let j=0;j<2;j++){
   const p=post.sub(0,0,s*h)
   p.box(.228,1.49-j*.939,-s*.37,.068,.151,.071,bronze,M.METAL)
  }
  urn(f.sub(365.092,z0+s*1.947),l,s)
  cypress(f.sub(367.235,z0+s*(s<0?7.705:7.154)),l,s<0?14.295:8.441,s<0?.835:.613,635+s)
  border(f.sub(366.176,z0+s*5.229,h),l,3.431,1.299,.63,moss,0,670+s)
  f.box(365.452,.225,z0+s*5.197,.153,.186,3.572,base,M.STONE)
 }
 // Stone piers mark the ends of the fences along the two driveways.
 f.box(353.741,.896,212.44,1.427,1.572,.697,stone,M.TRAVERTINE,31)
 f.box(353.723,1.726,212.461,1.487,.133,.84,putty,M.STONE)
 const q=f.sub(353.684,212.09,pi)
 ivy(q.sub(-.792,0),l,1.583,1.793,u=>u>.319&&u<1.099?1.426:.13,624)
 clipped(f.sub(372.847,212.481),l,36.714,.955,1.492,1134)
 border(f.sub(359.738,213.62),l,11.767,1.02,.595,0x63723c,0,6356)
 border(f.sub(355.451,231.825),l,4.49,1.74,.749,moss,0,6249)
 border(f.sub(361.37,233.138),l,7.868,1.126,1.557,0x466338,0,6607,true)
}

function court(f,l){
 // Ground beneath the front parking is light, in contrast to the
 // narrow asphalt lane behind the planting and the rear parking.
 f.flat(355.756,.141,203.354,6.746,10.691,0x888378,M.CONCRETE)
 f.flat(354.276,.135,209.853,3.649,2.357,tar,M.ROAD)
 f.flat(360.128,.149,221.768,15.246,17.302,cream,M.CONCRETE)
 const q=f.sub(x0,z0,h)
 q.box(0,.198,-.106,6.391,.138,2.367,putty,M.STONE)
 q.b.quad(q.p(-3.195,.151,2.258),q.p(3.195,.151,2.258),q.p(3.195,.268,1.079),q.p(-3.195,.268,1.079),putty,M.STONE)
 for(let s of pair)q.b.tri(q.p(3.193*s,.149,1.061),q.p(3.193*s,.151,2.258),q.p(3.193*s,.266,1.061),stone,M.STONE)
 f.flat(375.385,.13,232.097,38.836,3.465,tar,M.ROAD)
 f.flat(379.947,.14,229.964,25.606,.912,chip,M.CONCRETE)
 f.flat(379.83,.14,214.366,25.311,1.938,chip,M.CONCRETE)
 f.flat(392.781,.143,z0,1.215,15.91,putty,M.CONCRETE)
 if(l){
  for(let x of [354.494,357.258,360.022,362.786,365.55])
   f.flat(x,.153,221.916,.019,16.974,base,M.CONCRETE)
  for(let z of [214.222,217.017,219.832,222.593,225.356,228.146])
   f.flat(359.429,.154,z,12.156,.023,base,M.CONCRETE)
  for(let x of [353.964,355.737,357.435])f.flat(x,.145,203.477,.02,10.354,tar,M.CONCRETE)
  for(let z of [206.212,209.031]){
   f.box(354.231,.249,z,.854,.243,.187,chip,M.CONCRETE)
   f.flat(354.195,.371,z,.689,.142,0xcbb695,M.STONE)
  }
 }
 for(let s of pair){
  for(let j=0;j<4;j++){
   const x=354.216+j*2.742
   f.flat(x,.156,z0+s*5.485,.071,4.197,paint,M.WHITELINE)
   if(j===3)continue
   f.box(x+1.334,.216,z0+s*7.353,1.74,.133,.175,0xa29986,M.CONCRETE)
  }
  if(l)for(let i=0;i<6;i++)f.flat(365.49,.156,z0+s*(3.101+.652*i),.105,.391,base,M.STONE)
 }
 for(let [x,z,a] of row){
  const t=f.sub(x,z,a)
  t.flat(0,.134,a?1.352:-1.352,5.212,.084,paint,M.WHITELINE)
  t.box(1.948,.193,0,.189,.132,1.672,0xb0a594,M.CONCRETE)
  if(l)t.flat(1.957,.261,0,.138,1.673,0xd7cebd,M.STONE)
 }
 for(let [x,z,a] of [row[5],row[11]])f.sub(x,z,a).flat(0,.134,a?-1.352:1.352,5.212,.081,paint,M.WHITELINE)
 f.box(410.026,.204,223.101,.208,.172,21.061,chip,M.CONCRETE)
 f.box(410.63,1.001,223.143,.159,1.82,21.661,0x775b3d,M.PLANK,31)
 for(let z of [212.433,216.62,220.033,223.437,226.846,230.269,233.591])
  f.box(410.489,1.036,z,.15,1.895,.153,0x8e6946,M.PLANK)
 clipped(f.sub(401.767,212.49),l,17.009,.526,1.68,665)
 // Narrow planted strip runs along the south flank above the drive.
 const R=rng(64579)
 if(l)for(let j=0;j<23;j++){
  const x=368.093+j*1.046,k=R.b(.287,.487)
  bush(f,x,.146,229.827,k,R.b(.428,.769),R.pick([moss,grass,0x546b3c]),R,l)
 }
 // A green two-hour pole and the red curb tips bracketing
 // the driveway into the office. The trees are retained in the survey.
 const t=f.sub(348.366,225.983,h-.027)
 t.pole(0,0,.115,2.725,.072,0x6d806a,M.METAL,.051,9)
 for(let a of [-.716,pi-.693]){
  const p=t.sub(0,0,a).sub(0,.065)
  p.box(0,2.422,0,.361,.571,.024,paint,M.METAL)
  if(!l)continue
  p.front(0,2.571,.015,.347,.24,0x39855d)
  sign(p,0,2.565,.026,.247,.174,'2P',paint,'Sans',786,3)
  for(let k of [0,1,3,4])p.front(0,2.412-k*.051,.017,k%2?.198:.289,.015,0x467050)
 }
 for(let z of [218.749,225.64]){
  f.flat(347.82,.147,z,.154,1.257,0xb14c3a,M.CONCRETE)
  f.sub(347.735,z,h).front(0,.089,0,1.255,.118,0xb14c3a,M.CONCRETE)
 }
}
function obstacles(f,g){
 g.rect(f,353.481,z0-6.019,.821,7.229,.063)
 g.rect(f,353.481,z0+6.019,.821,7.229,.063)
 g.rect(f,372.162,212.431,38.301,.955,.07)
 g.rect(f,401.767,212.49,17.009,.533,.063)
 g.rect(f,355.17,231.825,4.208,1.669,.058)
 g.rect(f,361.37,233.138,7.868,1.016,.073)
 g.rect(f,410.532,223.129,.254,21.715,.061)
 g.disc(348.366,225.983,.092)
 for(let s of pair){
  g.disc(365.092,z0+s*1.947,.688)
  g.rect(f,366.351,z0+s*5.197,1.807,3.57,.061)
  g.disc(367.235,z0+s*(s<0?7.705:7.154),s<0?.529:.39)
 }
 for(let car of cars635)parkKip(g,car)
}
export function office635(b,r,l,g){
 const f=new Frame(b,0,0)
 if(g){obstacles(f,g);return}
 shell(f,l)
 court(f,l)
 entryGarden(f,l)
}
