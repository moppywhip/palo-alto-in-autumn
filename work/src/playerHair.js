import {pi,TAU,sin,cos,smooth,tint,blend,rng,max,mix} from './palette.js'
import {curve,patch,bell} from './tailor.js'
import {roots,strands} from './locks.js'

// Open, side-swept part, close over the ears and tapered into the neck.
// The rear of the skull has considerably less depth at the nape than
// above the ear. Sections run from the neckline up to the crown.
const cut=[
 [29,-37,92,54],[41,-45,94,60],[55,-57,96,68],[66,-73,97,72],
 [81,-87,99,74],[96,-95,102,76],[110,-99,103,77],[124,-101,102,79],
 [139,-99,102,81],[155,-93,104,82],[170,-85,103,83],[186,-75,96,78],
 [203,-62,80,69],[218,-44,65,54],[226,-29,51,39],[231,-17,37,24],
 [233.4,-3,22,10],[234,8,11,1]
]
const part=.376
function boundary(a){
 const c=cos(a),s=sin(a)
 const nape=48+12*smooth(-1,-.592,c)+47*smooth(-.661,-.091,c)
 const temple=8*bell(c+.08,.182)-15*bell(c-.209,.124)
 const brow=154-7.4*bell(s+.344,.393)+9.26*bell(s-part,.253)
 return mix(nape+temple,brow,smooth(.194,.844,c))+1.7*sin(6*a+.412)+1.24*cos(13*a)
}
export function tousle(b,world,tone,hair,fine,rig){
 const r=rng(214116)
 const scalp=(a,t,add=0)=>{
  const line=boundary(a)
  const u=sin(t*1.566)
  let y=mix(line,234,u)
  const [lo,hi,w]=curve(cut,y)
  const face=cos(a),side=sin(a),round=Math.sqrt(max(.0001,1-u*u))
  const near=smooth(.2,.71,face)
  const turn=sin(a-part),lift=smooth(.011,.198,t)
  const ripple=1.87*sin(a*9-u*4.32)+.85*cos(a*18-u*7.11)
  const swept=-sin(2.398*a+.731)*near*4.211
  const divide=-4.49*bell(turn+.149*u,.107)*near
  const mass=round*(.341+.659*lift)*(ripple+swept+divide)
  const taper=(1-smooth(-.017,.168,t))*(1-near)
  const height=add+mass-6.149*taper
  const delta=round*height
  const span=face>0?face**.766:face
  let x=mix(lo,hi,.5+.5*span)+delta*face
  let z=(w+delta)*side
  // One whorl, with a little weight falling over the parting.
  z-=3.503*u*u
  y+=u*(height+2.194*round*(1-turn))
  return world(x,y,z)
 }
 const base=blend(hair,0x58362a,.186)
 patch(b,fine?112:36,fine?29:12,(s,v)=>{
  const a=s*TAU,u=v*.999
  const at=scalp(a,u)
  const fade=(1-smooth(.014,.198,u))*(1-smooth(.184,.703,cos(a)))
  const color=tint(base,.864+.069*cos(19*a+4*v)+.087*cos(8*a-v*2))
  return [at,blend(color,tone,.293*fade),roots,.671+.282*smooth(0,.228,v)]
 })
 // tip, height of root, turn toward part, curvature, width, volume.
 // Each lock has a rolled shoulder and narrows into the adjacent one.
 function lock(a,tip,root,sweep,bow,width,lift,shade,light=false){
  const first=b.vi,cols=fine?light?2:5:3,rows=fine?light?8:13:6
  const spring=cos(a)>.51
  const wind=r.b(.57,.988)*(spring?1:.656)
  const color=tint(base,shade)
  patch(b,cols,rows,(u,v)=>{
   const curl=sin(pi*v)
   const belly=sin(pi*v**.992)**.842
   const roll=sin(pi*u)**.747
   const h=a+sweep*v+bow*curl+.026*sin(3*pi*v+a*7)
   const w=(.017+belly)*(u-.5)
   const k=h+w*width
   const l=mix(tip,root,v)+.018*w*curl
   const d=lift*(.351+.669*roll)*belly+(.186-1.41*v*v)+.813*roll
   const dye=.842+.246*roll+.056*curl-.146*v*v
   return [scalp(k,l,d),tint(color,dye),strands,u]
  },false)
  // The tapered ends can lift independently. The roots never slip.
  if(fine)rig.push([first,b.vi,18,i=>wind*(1-smooth(.015,.736,Math.floor(i/(cols+1))/rows))])
 }
 const ring=(n,low,high,upper,offset)=>{
  for(let j=0;j<n;j++){
   const a=TAU*(j+r.b(-.35,.35)+offset)/n
   const dir=sin(a-part)>0?-1:1
   const tip=r.b(low,high),lo=cos(a)<.179&&tip<.065
   const turn=dir*r.b(.121,.442)+.091+.344*bell(cos(a)+1,.521)
   const bow=r.b(-.181,.149)
   lock(a,tip,r.b(upper-.164,upper),turn,bow,TAU/n*r.b(1.523,2.48),
    (lo?.736:1)*r.b(3.23,7.82),r.b(.901,1.364))
  }
 }
 ring(39,-.017,.089,.558,.432)
 ring(26,.089,.277,.829,.7)
 ring(21,.266,.487,.982,.236)
 // The long forelock curves away from the part. Hand-set the paths
 // here so the openings over the temples survive a change of distance.
 for(const [a,t,h,s,w,f,l] of [
  [-.986,.011,.758,.931,-.105,.287,9.826],[-.798,-.054,.721,.763,-.109,.259,8.76],
  [-.64,-.073,.612,.85,-.068,.286,7.912],[-.518,-.164,.648,.726,.104,.265,10.127],
  [-.362,-.116,.615,.682,.119,.323,11.687],[-.194,-.043,.816,.505,.079,.225,12.21],
  [-.063,.021,.803,.382,.078,.273,8.56],[.088,.017,.603,.199,.044,.227,7.971],
  [.219,.034,.741,.198,-.085,.196,9.089],[.503,-.035,.669,-.165,-.071,.229,8.32],
  [.632,-.031,.634,-.26,-.046,.281,9.338],[.845,-.014,.55,-.454,.122,.261,8.02],
  [1.017,.086,.7,-.547,.055,.331,8.031]
 ])lock(a,t,h,s,w,f,l,r.b(1.059,1.433))
 if(!fine)return
 // Brush fine strands in families. Vary length and tone within each
 // group so the part, crown and haircut read from the back in motion.
 for(let j=0;j<83;j++){
  const a=(j+r())/83*TAU,dir=sin(a-part)>0?-1:1
  const hanging=cos(a)>.679
  const root=r.b(.299,.918),offset=r.b(-.037,.236)
  const tip=offset-(hanging?.077*bell(sin(a)+.422,.24):.006)
  const arc=dir*r.b(.139,.547)
  const bow=r.b(-.114,.114)
  for(let k=0;k<3;k++)lock(a+r.b(-.052,.052),tip+r.b(-.018,.063),max(.381,root-r.b(0,.191)),
   arc+r.b(-.071,.071),bow+r.b(-.034,.05),r.b(.011,.059),r.b(2.374,9.526),r.b(.942,1.594),true)
 }
 // Split the long sweep into tapered groups. Let some follow the ear
 // and others escape the curl over the forehead.
 for(let j=0;j<46;j++){
  const a=r.b(-.812,.237),t=-.04-.109*bell(a+.51,.214)
  lock(a,t+r.b(-.038,.051),r.b(.44,.781),r.b(.5,.77)-a*.126,
   r.b(-.111,.132),r.b(.014,.063),r.b(6.381,13.14),r.b(1.106,1.635),true)
 }
 // A few stray tips lift above the silhouette, with both ends tapered.
 for(let j=0;j<31;j++){
  const a=TAU*r()
  lock(a,r.b(.071,.438),r.b(.61,.946),r.b(-.521,.498),r.b(-.142,.224),
   r.b(.009,.032),r.b(9.786,15.78),r.b(1.24,1.606),true)
 }
}
