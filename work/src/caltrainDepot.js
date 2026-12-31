// The former Mayfield depot has five arches facing the platform. Their
// centre bay opens onto the street. The two end bays form a ticket aisle.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bush} from './garden.js'
import {tintedPane} from './shuttleCabin.js'
import {calOffset} from './calUnderCuts.js'
const stucco=0xe4d9be,base=0xbeb598,reveal=0x985643,trim=0x8a3630,black=0x2d3537,steel=0x959c9b
const length=14.278,width=5.184,eave=3.069,ridge=4.715
const homeX=-205.277,homeZ=2519.31+calOffset

function arcade(f,l,g,span,holes,windows=[]){
 const depth=.248,a=.124
 function pier(left,right){
  if(right-left<.001)return
  const x=(left+right)*.5,w=right-left
  if(g){g.rect(f,x,0,w,depth,.032);return}
  const window=windows.find(u=>u-.329>left&&u+.329<right)
  function full(x,X){
   f.box((x+X)*.5,eave*.5,0,X-x,eave,depth,stucco,M.STUCCO)
  }
  if(window==null)full(left,right)
  else{
   // Keep the end and street-facing windows visible from the arcade.
   // Both reveals meet the same recessed frame and transom.
   full(left,window-.329)
   full(window+.329,right)
   f.box(window,.296,0,.658,.592,depth,stucco,M.STUCCO,19)
   f.box(window,(eave+2.43)*.5,0,.658,eave-2.43,depth,stucco,M.STUCCO,35)
   serviceWindow(f,window,l)
  }
  if(l){
   f.box(x,.073,0,w+.019,.146,depth+.038,base,M.STUCCO)
   f.box(x,2.547,a+.002,w,.009,.006,base,M.STUCCO)
  }
 }
 let last=-span/2
 for(const [x,r,h] of holes){
  pier(last,x-r);last=x+r
  if(g)continue
  const count=l===2?24:l?16:9
  const tile=(i,s,R=r)=>f.p(x-R*cos(i*pi/count),h+R*sin(i*pi/count),s*a)
  const top=(i,s)=>f.p(x-r*cos(i*pi/count),eave,s*a)
  for(let i=0;i<count;i++){
   for(const s of [-1,1])f.b.quad(tile(i,s),tile(i+1,s),top(i+1,s),top(i,s),stucco,M.STUCCO,[-f.v*s,0,f.u*s])
   const color=tint(reveal,.923+.034*((i>>1)%4))
   f.b.quad(tile(i,-1),tile(i+1,-1),tile(i+1,1),tile(i,1),color,M.STUCCO)
   if(l===2&&i>0&&!(i%2)){
    const seam=(k,s)=>tile(i+k*.029,s,r-.002)
    f.b.quad(seam(-1,-1),seam(1,-1),seam(1,1),seam(-1,1),0xb6957e)
   }
  }
  for(const s of [-1,1]){
   f.box(x+s*(r-.005),h*.5,0,.014,h,depth+.006,reveal,M.STUCCO)
   if(l===2)for(let j=.197;j<h;j+=.208)f.box(x+s*(r-.013),j,0,.004,.008,depth+.008,0xb6957e)
   if(l===2){
    const u=x+s*(r-.481)
    f.beam([x+s*r,2.547,.129],[u,2.547,.129],.009,.006,base)
    f.beam([u,2.547,.129],[u-s*.151,2.396,.129],.009,.006,base)
   }
  }
 }
 pier(last,span/2)
}
function roof(f,l){
 const H=eave+.044,R=ridge-H,w=length/2+.087,d=width/2+.089
 const paint=0x9d5845,n=l===2?11:l?8:1
 f.box(0,eave-.04,0,w*2,.116,d*2,stucco,M.STUCCO)
 f.box(0,eave+.018,0,w*2+.045,.086,d*2+.046,trim,M.METAL)
 f.box(0,eave-.115,0,length-.435,.046,width-.441,0xbeaf99,M.STUCCO)
 for(const turn of [0,pi]){
  const q=f.sub(0,0,turn)
  // Overlapping courses, each tapered toward the measured ridge.
  for(let i=0;i<n;i++){
   const k=i/n,K=(i+1)/n
   const p=(s,t,j=0)=>q.p(s*(w-d*t),H+R*t+j,d*(1-t))
   const end=(s,t,j=0)=>q.p(w-d*t,H+R*t+j,s*d*(1-t))
   const color=tint(paint,.94+.033*(i%3)),drop=l?.031:0
   f.b.quad(p(-1,k),p(1,k),p(1,K,-drop),p(-1,K,-drop),color,M.ROOF)
   if(i===n-1)f.b.tri(end(1,k),end(-1,k),end(1,K,-drop),color,M.ROOF)
   else f.b.quad(end(1,k),end(-1,k),end(-1,K,-drop),end(1,K,-drop),color,M.ROOF)
   if(i){
    f.b.quad(p(-1,k,-drop),p(1,k,-drop),p(1,k),p(-1,k),0x713f31,M.TILE)
    f.b.quad(end(1,k,-drop),end(-1,k,-drop),end(-1,k),end(1,k),0x713f31,M.TILE)
   }
  }
  if(!l)continue
  for(const s of [-1,1])q.pipe([s*w,H+.011,d],[s*(w-d),ridge+.017,0],.077,0xa86852,M.TILE,.071,7)
  q.box(w-.149,1.572,d-.089,.088,3.076,.081,0xd2c4a8,M.METAL)
  q.box(-w+.113,1.558,d-.125,.075,3.022,.081,0xd2c4a8,M.METAL)
 }
 f.pipe([d-w-.053,ridge+.019,0],[w-d+.053,ridge+.019,0],.087,0xaa6248,M.TILE,.087,l?9:5)
}
function namePlaque(q,l){
 const n=l?14:8
 const p=(i,z,dy)=>{
  const t=(i/n-.5)*2
  return [t*1.301,3.808-.31*t*t+dy,z]
 }
 q.box(0,3.02,.169,2.57,.527,.125,stucco,M.STUCCO)
 for(let i=0;i<n;i++){
  const a=p(i,.237,0),b=p(i+1,.237,0)
  const P=(r,y=r[1])=>q.p(r[0],y,r[2])
  const a1=p(i,-.332,0),b1=p(i+1,-.332,0)
  q.b.quad(P(a,3.135),P(b,3.135),P(b),P(a),stucco,M.STUCCO)
  q.b.quad(P(b1,3.135),P(a1,3.135),P(a1),P(b1),base,M.STUCCO)
  q.b.quad(P(a),P(b),P(b1),P(a1),0xd4c4aa,M.STUCCO)
  q.beam(p(i,.198,-.012),p(i+1,.198,-.012),.102,.181,0xece1cb,M.STUCCO)
 }
 for(const s of [-1,1])q.box(1.277*s,3.304,-.039,.091,.397,.546,stucco,M.STUCCO)
 const name=pic('cal-avenue-raised',432,112,(c,w)=>{
  const txt='CALIFORNIA AVENUE'
  for(let i=0;i<txt.length;i++){
   const t=i/(txt.length-1)*2-1
   if(txt[i]===' ')continue
   c.save();c.translate(w*.5+t*w*.451,32+46*t*t);c.rotate(.426*t)
   textFit(c,txt[i],0,0,23,32,'Narrow',750,'#fff',0)
   c.restore()
  }
 })
 sign(q,0,3.428,.247,2.405,.502,name,0x26232a)
 sign(q,0,2.963,.24,1.867,.231,'TRAIN  STATION',0x292629,'Narrow',760,5,false,true)
}
function serviceWindow(q,x,l){
 const dark=0x353b3e
 for(const d of [-1,1]){
  q.box(x+d*.311,1.511,.032,.036,1.838,.064,dark,M.METAL)
  q.box(x,1.511+d*.901,.032,.586,.036,.064,dark,M.METAL)
  if(l===2){
   q.box(x+d*.288,1.511,.031,.011,1.773,.042,steel,M.METAL)
   q.box(x+d*.321,1.511,-.018,.016,1.821,.03,base,M.STUCCO)
  }
 }
 q.box(x,.609,0,.696,.046,.289,base,M.STUCCO)
 q.box(x,2.144,.032,.586,.037,.064,dark,M.METAL)
 tintedPane(q,x,1.511,.028,.59,1.779,.736)
 if(l){
  q.box(x,2.148,.067,.595,.016,.011,steel,M.METAL)
  q.box(x,.634,.079,.612,.013,.117,0x737472,M.METAL)
 }
}
function utilities(f,l){
 for(const s of [-1,1]){
  const q=f.sub((length*.5-.124)*s,0,-s*pi/2)
  sign(q,1.196*s,2.329,.138,1.372,.136,'CALIFORNIA   AVENUE',0x302f2f,'Narrow',730,2)
  q.box(1.824*s,2.784,.156,.886,.245,.065,0xf0eee3,M.METAL)
  sign(q,1.824*s,2.785,.196,.821,.159,'TICKETS',0x252729,'Narrow',680,2)
  if(s<0||!l)continue
  for(let i of [.996,1.707]){
   q.box(i,1.657,.157,.488,.727,.073,0xc9bfa8,M.METAL)
   q.disk(i,1.771,.239,.11,.11,steel,M.METAL,11)
   q.disk(i,1.773,.247,.083,.083,base,M.GLASS,11)
   q.box(i,1.109,.161,.04,.444,.035,steel,M.METAL)
  }
  q.box(.54,1.505,.19,.045,2.965,.047,steel,M.METAL)
  if(l===2){
   q.box(.539,2.871,.191,.127,.266,.096,steel,M.METAL)
   q.box(1.707,.832,.164,.686,.253,.079,base,M.STUCCO)
   q.box(.844,.317,.148,2.392,.035,.048,0xc8c1a9,M.METAL)
   q.box(-.311,.317,.166,.123,.118,.066,steel,M.METAL)
   for(const x of [.996,1.707]){
    q.box(x,.608,.155,.026,.574,.027,base,M.METAL)
    q.box(x,.447,.168,.075,.039,.048,steel,M.METAL)
    q.disk(x,1.772,.25,.061,.061,0xc8c9bd,M.MATTE,11)
    q.front(x,1.774,.252,.073,.025,black)
   }
  }
 }
 const q=f.sub(0,-width*.5+.124,pi)
 if(l){
  q.box(-6.123,2.787,.156,.872,.244,.065,0xf0eee3,M.METAL)
  sign(q,-6.123,2.788,.196,.821,.159,'TICKETS',0x252729,'Narrow',680,2)
  q.box(-5.024,2.484,.16,.042,1.103,.045,0x71716b,M.METAL)
  q.box(-5.024,2.612,.165,.097,.214,.061,steel,M.METAL)
 }
 for(let i=0;i<4;i++){
  const x=-6.548+.748*i
  q.box(x,1.739,.233,.641,.607,.225,i===2?0x767977:steel,M.METAL)
  if(l){
   q.box(x,.709,.198,.04,1.422,.04,steel,M.METAL)
   q.box(x-.204,1.722,.355,.061,.113,.022,black,M.METAL)
  }
 }
}

function walls(f,l,g){
 const W=width*.5-.124,L=length*.5-.124
 arcade(f.sub(0,W),l,g,length,[[-5.382,.897,1.492],[-2.69,.901,1.492],[0,.901,1.492],[2.69,.901,1.492],[5.382,.897,1.492]])
 arcade(f.sub(0,-W,pi),l,g,length,[[0,.904,1.497]],[-2.745,2.745])
 for(const side of [-1,1])arcade(f.sub(L*side,0,-side*pi*.5),l,g,width-.498,[[-1.207*side,.669,1.727]],[.147*side])
 if(g){
  // The two low hedge beds leave the central entrance flush to the curb.
  for(const s of [-1,1])g.rect(f,4.115*s,-3.018,5.931,.736,.044)
 }
}
function depotMesh(b,_,l){
 const f=new Frame(b,homeX,homeZ,-pi/2,.455)
 walls(f,l,null)
 roof(f,l)
 namePlaque(f.sub(0,width*.5-.124),l)
 namePlaque(f.sub(0,-width*.5+.124,pi),l)
 utilities(f,l)
 if(!l)return
 // Matte concrete continues through the arcade. Each control joint
 // meets a bay axis, with two short end panels beside the side doors.
 const L=length*.5-.249,W=width*.5-.248
 const seams=[-L,-5.382,-2.69,0,2.69,5.382,L]
 f.flat(0,.004,0,L*2,W*2,0x716b61)
 for(let j=1;j<seams.length;j++){
  const left=seams[j-1],right=seams[j]
  for(const s of [-1,1]){
   const color=tint(0x9e988d,.978+.009*((j*7+s)%5))
   f.flat((left+right)*.5,.006,s*W*.5,right-left-.013,W-.011,color,M.AGGREGATE)
  }
 }
 for(let j=-2;j<=2;j++){
  const x=j*2.692
  for(const s of [-1,1]){
   f.box(x,2.899,.907*s,1.156,.071,.184,0x8c8880,M.METAL)
   f.box(x,2.858,.907*s,1.046,.031,.136,0xffe5b9,M.GLOW)
  }
 }
 // A worn stripe across the second bay and a flush drainage channel
 // along the outside of the shelter, between the bins and the platform.
 f.flat(-2.69,.009,2.474,.099,6.258,0xdca83c,M.WHITELINE)
 f.flat(0,.011,3.894,15.122,.132,0x6c6f6d,M.METAL)
 if(l===2){
  for(const s of [-1,1]){
   f.flat(0,.013,3.894+s*.061,15.121,.017,steel,M.METAL)
   f.flat(0,.013,3.894+s*.023,15.121,.018,0x454848)
  }
  for(let j=-7;j<=7;j++)f.flat(j,.014,3.894,.023,.138,0x929289,M.METAL)
 }
 const R=rng(621115)
 for(const s of [-1,1]){
  const q=f.sub(4.115*s,-3.052)
  q.box(0,.018,0,5.9,.183,.755,0x978373,M.CONCRETE)
  q.flat(0,.115,0,5.771,.663,0x533829,M.SOIL)
  for(let j=0;j<8;j++)bush(q,(j-3.5)*.725,.113,0,.436,.936+.207*R(),[0x576234,0x9b3e2a,0x834439,0x484a2b][(j+(s>0?1:0))%4],R,l,0xdc3b26)
 }
}
export function calDepot(insert,world){
 insert(homeX,homeZ,depotMesh,0,10)
 if(world?.nav)walls(new Frame(null,homeX,homeZ,-pi/2,.455),2,world.nav)
 for(const dz of [-4.6,0,4.6])world?.light?.add(homeX,homeZ+dz,4.878,.807)
}
