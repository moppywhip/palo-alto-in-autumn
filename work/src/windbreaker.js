import {restingHand} from './hands.js'
import {fingers} from './wardrobe.js'
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,min,max,floor,smooth,mix,clamp,tint,blend,rng} from './palette.js'
import {patch,thread,lineOf,curve,bell} from './tailor.js'
import {bind,loft} from './person.js'
const hem=0xc3cbc8,ankle=0x344557,
      hardware=0xb8ae93,trim=0xa46431,lace=0xddd8c7,black=0x202122
const ecru=0xe3d8bf
// All cloth surfaces and stitches are sewn in bind space. Several base
// profiles are reused to inset the pocket lining and draw the raised hems.
function garment(b,cuts,n,m,style,color=0xffffff,mat=75,z=0){
 const sample=(a,y,h=0)=>{
  const [x,r,s]=curve(cuts,y)
  const C=cos(a),S=sin(a),[q,v,k,t=0]=style(a,y,C,S)
  return [[x+(r+q+h)*C,y+v,z+(s+q+h)*S+t],color,mat,k]
 }
 patch(b,n,m,(u,v)=>sample(u*TAU,mix(cuts[0][0],cuts[cuts.length-1][0],v)))
 return (a,y,h=0)=>sample(a,y,h)[0]
}
const bodyProfile=[
 [.863,-.006,.149,.202],[.889,-.007,.156,.208],[.923,-.007,.161,.204],
 [.949,-.005,.164,.199],[.977,-.011,.152,.186],[1.037,-.012,.132,.167],
 [1.092,-.006,.124,.16],[1.155,-.002,.133,.164],[1.23,.001,.137,.177],
 [1.305,.002,.143,.185],[1.348,-.004,.138,.188],[1.389,-.002,.113,.211],
 [1.416,.001,.094,.181],[1.442,.003,.079,.117],[1.451,.004,.071,.086]
]
function bodyFold(a,y,C,S){
 const side=S*S
 const k=bell(y-.98,.099)
 const edge=.0017*sin(13*a+y*4.03)+.00282*cos(8*a-12*y)
 const f=.0061*sin(y*118+4*S+1.98*cos(a*3+y*12))+.0049*cos(y*212-6*C+2.21*sin(4.4*y+5*a))
 const hem=bell(y-.94,.009)
 const placket=bell(a-6.283,.104)+bell(a,.104)
 const crease=.008*sin(201*(y-1.09)+sin(5*a)*4)*bell(y-1.084,.049)*side
 const fold=crease+f*k
 const pinch=bell(y-1.319-.058*C,.013)*side
 const offset=(edge+.004*placket+fold-.006*hem-.013*pinch)*smooth(.892,.964,y)
 const shift=.012*cos(a+.872)+.008*cos(3*a-.25)
 const dye=.947-.137*hem+fold*6.4-.135*pinch+.036*C-.058*side
 return [offset,shift*(1-smooth(1.015,1.43,y)),dye]
}
function fleece(b,l,tone){
 const n=l===2?64:28
 let k=b.vi
 loft(b,[[1.387,-.009,.084,.077,0,.63],[1.456,.002,.062,.061,0,.54],[1.499,.004,.055,.054,0,.785],[1.539,.014,.048,.046]],tone,76,25)
 bind(b,k,0,1,y=>.71*smooth(1.452,1.528,y))
 k=b.vi
 const jacket=garment(b,bodyProfile,n,l===2?64:32,bodyFold)
 const ring=(y,r,c,m=75)=>thread(b,lineOf(55,u=>jacket(TAU*u,y)),r,c,m,6)
 ring(.891,.00322,hem);ring(.904,.0021,0xa5b6b2);ring(.932,.0026,0xc2d3cc)
 if(l===2){
  // Center zip, tape, teeth and ribbed pull.
  for(let s of [-1,1])thread(b,lineOf(48,t=>jacket(s*.067,.891+t*.524,.001)),.0043,0xb5c6c3,75)
  thread(b,lineOf(54,t=>jacket(0,.891+t*.529,.002)),.0049,0x163837,77)
  for(let i=0;i<77;i++){
   const y=.897+i*.0065
   thread(b,[jacket(-.018,y,.007),jacket(.018,y+.002,.007)],.0011,0x9b9f84,17,4)
  }
  thread(b,[jacket(.007,1.348,.023),jacket(.001,1.396,.008)],.0051,hardware,17,7)
  for(let d of [-1,1]){
   const slit=t=>jacket(d*(.477+.592*t),.985+.126*t,.002)
   thread(b,lineOf(19,slit),.0063,0x0e2625,77)
   thread(b,lineOf(19,t=>jacket(d*(.452+.581*t),.997+t*.126,.003)),.0063,0xf3f6f3,75)
   thread(b,[slit(.93),slit(.713)],.00367,hardware,17)
  }
  // Woven chest patch with a short white ridgeline.
  patch(b,9,3,(u,v)=>[jacket(-.549+.38*u,1.249+.033*v,.0034),0xd9d4ba,77],false)
  thread(b,[[-.487,1.26],[-.395,1.273],[-.306,1.259],[-.246,1.269],[-.206,1.26]].map(([a,y])=>jacket(a,y,.006)),.00198,0x284541,77)
 }
 bind(b,k,0,2,y=>smooth(1.062,.9,y)*.813)
 // Folded hood wraps the collar and lies under the pack handle.
 k=b.vi
 const shape=(a,u)=>{
  let v=(1-cos(a))*.5,h=sin(a*5+u*1.5)
  return [.012+(.079+.083*v+.009*sin(u*pi)+.0057*h)*cos(a),
     1.406+.074*u+(.028-.021*u)*v+.0058*h-.009*sin(2*a-.413)-.028*bell(sin(a*.5),.314),
     (.116+.009*h+.026*sin(u*pi)-.037*u)*sin(a)]
 }
 patch(b,n,18,(t,u)=>[shape(t*TAU,u),u>.875?0xd0d6d1:0xeef1ea,75,.883-.074*cos(6*t*pi+u*9)])
 thread(b,lineOf(69,t=>shape(t*TAU,1)),.0096,0xd9e1db,75)
 for(let d of [-1,1]){
  const a=.372*d,p=shape(a,.949),end=1.244+d*.027
  b.ball(p,.009,.0069,.009,hardware,17,12,7)
  b.ball([p[0]+.0051,p[1],p[2]],.0056,.0046,.0056,0x463829,77,10,5)
  const cord=lineOf(21,t=>{
   const y=mix(p[1],end,t),x=jacket((.228+.05*cos(5.911*t+d*.689))*d,y,.0077)
   const along=smooth(0,.263,t)
   return [mix(p[0]+.005,x[0],along)+.0089*bell(t-.154,.14),y,mix(p[2],x[2],along)]
  })
  thread(b,cord,.0033,ecru,77,6)
  const cap=cord.at(-1),shoulder=cord.at(-3)
  b.tube(shoulder,cap,.00426,.00371,0xc19953,17,9,true)
  b.ball(cap,.00371,.0024,.00371,0xc9a369,17,8,5)
  if(l===2){
   const stem=cord.at(-2)
   for(const f of [.163,.422]){
    const k=stem.map((n,i)=>mix(shoulder[i],n,f))
    b.tube(k,[k[0],k[1]-.00131,k[2]],.00464,.00444,0x89693e,17,8,false)
   }
  }
 }
 bind(b,k,0)
}

const armpiece=[[.842,.002,.033,.035],[.861,.003,.035,.036],[.899,0,.043,.04],[.912,.002,.049,.05],
 [.954,.001,.051,.052],[1.009,.002,.061,.058],[1.082,.003,.061,.058],[1.112,.003,.058,.056],[1.213,.003,.071,.068],
 [1.323,.005,.068,.07],[1.359,.004,.066,.072],[1.389,.005,.061,.064],[1.411,0,.049,.054],[1.43,0,.012,.017]]
function hand(b,tone,d,z,grip){
 if(!grip)return restingHand(b,tone,d,z,true)
 loft(b,[[.751,.001,.036,.014,-d*.006,.924],[.768,.001,.039,.021],[.799,.001,.038,.023],[.832,0,.03,.02],[.868,0,.029,.026]],tone,76,17,z,.79)
 fingers(b,tone,d,z,grip,true)
}
function sleeve(b,l,tone,j,bike){
 const h=6+6*j,d=j*2-1,z=.194*d
 let k=b.vi
 const coat=garment(b,armpiece,l===2?39:21,l===2?63:25,(a,y,C,S)=>{
  const pull=bell(y-1.114,.057)
  const rumple=pull+.71*bell(y-.924,.052)+.314*bell(y-1.303,.079)
  const fld=rumple*(.0053*cos(139*y+C*4+d*S*3.3)+.00357*cos(195*y+4*sin(a*3+y*13)))
  const roll=smooth(.857,.894,y)*.00176*sin(8*a-y*6)
  const cuff=bell(y-.888,.006)
  const tab=.008*bell(y-1.378+.044*C,.015)*bell(S*d-.82,.47)
  return [(roll+fld-.006*cuff-tab)*smooth(1.427,1.4,y),.00385*pull*S,
    .972+fld*11.3-.172*cuff-.188*pull-.118*tab*100-.096*bell(y-1.381-.061*C,.012),-.048*d*smooth(1.325,1.452,y)]
 },0xfffef9,75,z)
 for(let y of [.853,.879])thread(b,lineOf(29,u=>coat(TAU*u,y,.001)),.00231,0xb6c4c1,75)
 thread(b,lineOf(48,t=>coat(pi+d*(.162+.48*t),.893+.484*t,.0003)),.00157,0xb5c5c0,75)
 if(d===1&&l===2){
  // Inset upper-arm pocket and a cord loop on the zipper slider.
  const edge=(s,t,h=.0024)=>{
   const a=pi*.5+(s-.5)*(.804-.134*Math.pow(2*t-1,6))
   return coat(a,1.181+t*.102,h)
  }
  patch(b,16,21,(s,t)=>[edge(s,t),0xb0cccb,75,.883+.046*t],false)
  for(let u of [0,1]){
   thread(b,lineOf(22,t=>edge(u,t,.0028)),.00186,0x81aaa9,75)
   thread(b,lineOf(14,t=>edge(t,u,.0028)),.00157,0xa6c8c6,75)
  }
  thread(b,lineOf(14,t=>edge(.14+.72*t,.817,.0034)),.00311,0x172d32)
  thread(b,lineOf(14,t=>edge(.14+.72*t,.856,.0036)),.00118,0xabbdaf)
  const ring=edge(.724,.821,.0058)
  b.ball(ring,.0038,.0044,.00294,hardware,17,9,6)
  thread(b,lineOf(17,t=>edge(.724+.038*sin(t*TAU),.716+.092*cos(t*TAU),.0074)),.00116,0xbe7438)
 }
 if(d===-1){
  loft(b,[[.833,.002,.035,.03],[.855,.001,.037,.034]],0x242725,77,20,z)
  b.ball([.002,.844,z-.031],.02,.02,.007,0x767169,17,14,6)
  b.ball([.002,.844,z-.036],.017,.017,.005,0x0f1416,18,14,6)
 }
 bind(b,k,h,h+1,y=>smooth(1.169,1.063,y))
 k=b.vi;hand(b,tone,d,z,bike);bind(b,k,h+2)
}
const denim=[[.107,.003,.051,.052],[.122,.001,.058,.054],[.163,-.001,.058,.055],
 [.197,.002,.059,.051],[.255,-.006,.056,.054],[.374,-.017,.068,.061],[.422,-.007,.068,.063],
 [.465,.005,.071,.066],[.5,.008,.073,.067],[.568,.006,.078,.069],[.673,.001,.088,.081],
 [.762,-.004,.098,.087],[.825,-.015,.111,.095],[.901,-.009,.103,.081],[.948,-.007,.084,.069]]
function jeans(b,l,j){
 const h=3+6*j,d=j*2-1,z=.089*d
 let k=b.vi
 const leg=garment(b,denim,l===2?38:19,l===2?87:31,(a,y,C,S)=>{
  const ankle=bell(y-.192,.061),knee=bell(y-.476,.064),cuffs=bell(y-.14,.025)
  const folds=(.0046*cos(161*y-C*4.62+cos(4*a+d))+.00235*sin(251*y+5*S))*(ankle+.925*knee)
  const crease=.0018*cos(a*7+y*9)+.002*cos(a*4-y*3)*smooth(.567,.813,y)
  const pocket=bell(y-.735+.061*C,.019)*smooth(.1,.91,S*d)
  const seam=bell(C,.076)*.00148
  const slope=smooth(.4,.83,y)
  const press=bell(y-.903+.122*S*d,.017)*C*C
  const shine=bell(y-.521,.128)*smooth(.39,.96,C)
  return [folds+crease+.00119*cuffs-.004*pocket+seam+.004*press,
    .0044*S*knee+.002*C*ankle,
    .975+folds*15-.232*pocket+.079*shine-.178*press-.062*cos(2*a)*slope-.261*bell(y-.13,.007),
    d*.003*slope]
 },ankle,77,z)
 thread(b,lineOf(40,t=>leg(pi*.5*d,.112+t*.75,.001)),.00188,0x596067)
 for(let y of [.117,.151])thread(b,lineOf(39,t=>leg(t*TAU,y,.0006)),.0029,0x535f68)
 if(l===2){
  for(let i=0;i<55;i++){
   let y=.172+i*.011
   thread(b,[leg(pi*.5*d-.049,y,.0019),leg(pi*.5*d-.049,y+.0048,.0019)],.00061,0xb68854,77,4)
  }
  const edge=t=>.748+.023*abs(2*t-1)
  const down=(t,h)=>leg(pi+.58*(2*t-1),mix(edge(t),.872,h),.00174)
  patch(b,18,16,(s,t)=>[down(s,t),0x324050,77,.934+.082*t],false)
  for(let i of [0,1]){
   thread(b,lineOf(16,t=>down(i,t)),.0012,0x7f6b55)
   thread(b,lineOf(19,t=>down(t,i)),.0012,0x877155)
   b.ball(down(i,1),.0032,.0032,.0032,hardware,17,7,4)
  }
 }
 bind(b,k,h,h+1,y=>smooth(.553,.414,y))
 k=b.vi
 shoes(b,l,z,d)
 bind(b,k,h+2)
}
function shoes(b,l,z,d){
 const n=l===2?28:14
 const q=new Frame(b,0,z)
 loft(b,[[.001,.058,.126,.046],[.006,.059,.132,.049],[.012,.059,.135,.051]],0x72533b,77,n,z,.652)
 loft(b,[[.011,.059,.135,.051],[.016,.059,.136,.052],[.032,.058,.135,.053],[.038,.057,.132,.052]],0xd3cdb7,77,n,z,.633)
 loft(b,[[.032,.058,.131,.051],[.045,.056,.131,.05],[.059,.051,.122,.049],[.069,.038,.106,.048],[.094,.011,.077,.046],[.107,.002,.065,.046],[.127,0,.06,.047]],ecru,77,n,z,.721)
 if(l<2)return
 // Reinforced toe, gum outsole, suede heel counter and eyelets.
 loft(b,[[.108,0,.065,.047],[.119,.003,.063,.047],[.13,.003,.059,.047]],0xbdb498,77,n,z,.727)
 q.box(-.07,.056,0,.01,.036,.051,0x32564e,77)
 q.box(-.068,.08,0,.009,.024,.034,0x719289,77)
 q.box(-.075,.047,0,.003,.008,.056,lace,77)
 for(let e of [-1,1]){
  q.pipe([-.034,.054,e*.05],[.035,.081,e*.049],.008,0x376459,77,.009,8)
  q.pipe([.031,.081,e*.049],[.096,.052,e*.05],.009,0x376459,77,.004,8)
  q.pipe([-.013,.044,e*.053],[.109,.044,e*.052],.0016,0x988779,77,.0018,6)
  for(let i=0;i<5;i++){
   const x=.058+.014*i,y=.109-.007*i
   q.ball(x,y,e*.031,.0048,0xa89b84,17,.003,.005,7)
   q.pipe([x,y+.003,e*.031],[x-.006,y+.012,.001],.00274,lace,77,.0029,6)
  }
 }
 for(let i=0;i<12;i++){
  const x=-.047+.019*i
  q.box(x,.0018,0,.009,.003,.076,0x4e4135,77)
 }
}
export function outerwear(b,l,tone,bike){
 fleece(b,l,tone)
 for(let i=0;i<2;i++){
  sleeve(b,l,tone,i,bike)
  jeans(b,l,i)
 }
}
