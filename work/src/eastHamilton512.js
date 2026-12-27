// Hamilton, east of the Cowper crossing. Two old houses still read as a
// pair despite the little alterations for their present use as offices.
// Coordinates of the doorways are relative to each house's front wall.
import {sign} from './atlas.js'
import {Frame,unit} from './mesh.js'
import {M,pi,rng,tint,abs,hypot} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {sash,profile} from './carpentry.js'
import {downspout} from './woodwork.js'
import {cart,pair,skin} from './eastHomeParts.js'
import {parkKip} from './eastHomeKipling.js'
import {letters,grille} from './eastMasonry.js'
import {pots,tuft} from './garden.js'

const h=pi/2,white=0xeeeae0,bone=0xe3dfd4,iron=0x3e4040,ink=0x2e302a
const grey=0x898986,sky=0x92aab0,cap=0x696961,roof=0x625f5c
const earth=0x78533d,slab=0xb9ae9c,bed=0x6a4836
const steel=0x777970,blue=0x1a5c75
const joinery=[
 // Wall center, angle, porch axis, high landing, landing depth and tread width.
 [543.966,156.511,-3.1191,.208,.822,1.034,2.093],
 [557.027,156.647,-3.1244,-.007,.748,1.169,2.208]
]
const fronts=joinery.map(([x,z,a,u,y,d,w])=>[new Frame(null,x,z,a).sub(u,0),y,d,w])
const tread=.294,base=.154
export const clinicCars=[
 [535.625,159.407,h+.017,11,0xcf9527,.149],
 [541.521,178.552,-h+.024,1,0x30445c,.144],
 [547.188,178.49,h+.032,6,0xc9c7bd,.144]
]
function streetFrame(b,index){return new Frame(b,...joinery[index].slice(0,3))}
function plan(j,outline){
 const f=streetFrame(null,j)
 return outline.flatMap(([u,v])=>{let [x,,z]=f.p(u,0,v);return [x,z]})
}
export function officeLevel(x,z){
 if(x<533.987||x>562.869||z<151.404||z>182.41)return null
 if(z>172.3)return x>535?.144:null
 if(x<538.293&&z>155)return .149
 for(let [f,Y,d,w] of fronts){
  const v=(z-f.z)*f.u-(x-f.x)*f.v
  if(v<0||v>d+tread*3)continue
  const u=(x-f.x)*f.u+(z-f.z)*f.v
  if(abs(u)<(v<d?w*.5+.255:w*.5)){
   const step=v<=d?0:Math.ceil((v-d)/tread)
   return Y-(Y-base)*step*.25
  }
 }
 return base
}
export function surveyOffices(data){
 const pair512=data.b.find(a=>a[0]===57624),pair518=data.b.find(a=>a[0]===57625)
 if(!pair512||!pair518)return
 // In the source footprints the small projecting gables count as walls.
 // Give back the floor between the pillars on both landings.
 pair512[2]=6.085
 pair512[4]=plan(0,[[5.124,-14.58],[-5.129,-14.58],[-5.129,0],[5.124,0]])
 pair518[2]=6.794
 pair518[4]=plan(1,[[5.215,.009],[5.215,-6.341],[3.697,-6.341],[3.697,-15.327],
  [1.896,-15.327],[1.896,-17.386],[-5.149,-17.386],[-5.149,0]])
 // A single crown in the survey covers two separate trees. The wall of
 // the taller office stops just short of the eastern one.
 if(!data.t.some(([x,z])=>hypot(x-562.765,z-157.011)<1))
  data.t.push([562.765,157.011,3,13.348,4.628,.481,3,0,[3,46,-47,69,-31,-43,44]])
 if(!data.k||!data.s)return
 surveyAprons(data,[
  [536.278,148.087,0,2.246,1.436,.437],
  [564.981,148.081,0,2.882,1.429,.437]
 ],57624)
 // Lane 39 shares a concrete sidewalk at the corner. Cut the old road
 // polygon back as well as the soil or it floats over the lower apron.
 const index=data.s.findIndex(([k,p])=>k===5&&p[0]===562.48&&p[1]===148.08)
 if(index>=0)data.cutwalk[index]=[[5,[562.553,151.467,562.57,152,567.47,152,567.464,151.467]]]
}
function upperWindow(q,l,x,w,n,top=2.776,bottom=1.417,seed=51){
 const f=q.sub(x,0),H=top-bottom,y=(top+bottom)/2
 sash(f,0,y,.012,w,H,n,white,l,1,tint(0x889594,.937+.007*(seed%17)))
 if(l!==2)return
 const R=rng(seed),pitch=w/n
 for(let j=0;j<n;j++){
  const a=((j+.5)-n/2)*pitch
  let d=R.pick([.13,.207,.294,.576,.577])
  f.front(a,top-d*.5-.021,.04,pitch-.107,d,tint(0xc1bbad,R.b(.838,1.066)),M.BLINDS,[0,0,1,d*1.711])
  f.box(a,top-d-.025,.045,pitch-.114,.029,.022,0xa1998d,M.METAL,17)
  f.box(a+.048,y+.093,.101,.087,.033,.022,0x978971,M.METAL)
 }
}
function entryDoor(f,l,i){
 const brass=0xac8e55
 f.box(0,1.008,.028,1.123,2.151,.146,bone,M.PLANK)
 f.box(0,1.014,.102,.949,2.048,.057,white,M.PLANK)
 if(i){
  f.front(0,1.172,.139,.684,1.463,0x757a72,M.BLINDS,[0,0,1,1])
  for(let s of pair)f.box(s*.111,1.17,.154,.028,1.466,.029,white,M.PLANK,17)
  for(let k=0;k<=5;k++)f.box(0,.437+k*.294,.153,.719,.031,.034,white,M.PLANK,17)
  if(l){
   f.box(.051,.213,.149,.446,.075,.034,iron,M.METAL,17)
   f.box(.051,.22,.168,.433,.041,.019,brass,M.METAL)
   f.box(.057,1.068,.171,.216,.274,.018,white,M.PLA)
   f.front(.062,1.152,.182,.158,.037,blue)
   for(let j=0;j<3;j++)f.front(.054,1.09-j*.041,.184,.153,.009,steel)
  }
 }else{
  for(let s of pair)for(let [y,t]of [[.493,.766],[1.278,.622],[1.801,.264]]){
   f.box(.206*s,y,.132,.334,t,.042,bone,M.PLANK)
   f.box(.206*s,y,.155,.286,t-.051,.016,white,M.PLANK,17)
  }
  f.box(0,1.544,.177,.328,.199,.019,0xd4cdb9,M.METAL,17)
  for(let k=0;k<2;k++)f.front(0,1.573-k*.056,.19,.214,.011,steel)
 }
 for(let s of pair){
  f.box(.529*s,1.041,.119,.086,2.086,.109,white,M.PLANK)
  if(l)for(let y of [.286,.952,1.781])f.box(-s*.471,y,.141,.022,.113,.027,brass,M.METAL)
 }
 f.box(0,2.072,.118,1.151,.113,.108,white,M.PLANK)
 if(!l)return
 f.box(.414,.972,.169,.076,.179,.057,brass,M.METAL)
 f.pipe([.41,.982,.179],[.41,.984,.263],.041,brass,M.METAL,.039,9)
 f.ball(.409,.984,.272,.052,brass,M.METAL,.058,.045,8)
 f.pipe([.416,1.137,.156],[.416,1.137,.194],.029,brass,M.METAL)
 f.box(0,.012,.411,1.183,.022,.624,0x504236,M.FABRIC,17)
 f.box(0,.027,.147,1.121,.031,.212,0xbfa883,M.METAL)
}

function redwoodSeat(f,l){
 // Single white-painted two-person bench. The back is two short panels
 // separated by a center stile, with deep horizontal louvers.
 for(let s of pair){
  f.box(s*.539,.244,.189,.054,.493,.058,white,M.PLANK)
  f.beam([s*.539,.011,-.168],[s*.539,.829,-.237],.047,.064,bone,M.PLANK)
  f.box(s*.539,.379,.011,.055,.08,.424,bone,M.PLANK)
 }
 f.box(0,.439,.011,1.162,.043,.481,white,M.PLANK)
 f.box(0,.853,-.229,1.166,.048,.074,white,M.PLANK)
 if(!l){
  f.box(0,.658,-.217,1.142,.343,.05,bone,M.PLANK)
  return
 }
 f.beam([0,.432,-.192],[0,.847,-.227],.042,.06,bone,M.PLANK)
 for(let i=0;i<5;i++){
  f.box(0,.494+.072*i,-.189-.009*i,1.037,.056,.031,white,M.PLANK)
  f.box(0,.464,.184-.086*i,1.131,.016,.077,bone,M.PLANK)
 }
 for(let x of [-.49,.46])for(let y of [.502,.806])f.disk(x,y,-.168,.007,.007,iron,M.METAL,5)
}
function clinicSigns(f,l){
 // The small print on the three boards is unresolved. Use only current
 // organizations that publish this as their own office address.
 for(let j=0;j<3;j++){
  const y=2.47-.585*j
  f.box(0,y,.039,.661,.551,.061,bone,M.PLANK,29)
  f.front(0,y,.076,.625,.516,j===0?0xfff8ec:0xeaece9)
  if(!l)continue
  if(j===1){
   f.disk(0,y+.054,.085,.169,.172,0x224755)
   f.disk(.007,y+.048,.09,.087,.103,0x539496)
   for(let k=0;k<7;k++){
    let a=k*.957-.32
    f.disk(.009+.076*Math.cos(a),y+.056+.084*Math.sin(a),.095,.031,.029,0x8fb799,M.STUCCO,7)
   }
  }else{
   if(j===0){
    sign(f,-.021,y+.109,.083,.447,.062,'Parkinson’s Disease',0x784145,'Serif',583,.5)
    sign(f,0,y+.031,.083,.5,.059,'& Movement Disorder',ink,'Serif',525,.5)
    sign(f,0,y-.059,.083,.243,.065,'Center',ink,'Serif',524,1)
    for(let k=0;k<5;k++)f.disk(.211+.009*k,y+.228-.027*k,.086,.009,.012,0x994848,M.METAL,5)
   }else{
    sign(f,.03,y+.053,.084,.326,.138,'Neev',blue,'Serif',504,1)
    f.beam([-.19,y+.124,.084],[-.183,y-.082,.084],.009,.009,0x668549,M.METAL)
    for(let s of pair)f.disk(-.186+.027*s,y+.106+.038*s,.092,.025,.049,0x7d984b,M.MATTE,11)
    sign(f,.019,y-.079,.084,.488,.036,'PHYSICAL THERAPY AND WELLNESS',blue,'Sans',509,.9)
   }
  }
  for(let s of pair)f.disk(.291*s,y+.219,.096,.009,.009,iron,M.METAL,6)
  if(j===1)sign(f,0,y-.175,.091,.451,.069,'Baywell Psychiatry Group',blue,'Sans',615,1)
  else f.front(0,y-.182,.096,.388,.009,j===0?0x994848:blue)
 }
 for(let s of pair)f.box(.207*s,.68,.023,.041,1.076,.037,iron,M.METAL)
 f.box(0,.511,.278,.704,.667,.067,white,M.PLANK)
 f.disk(0,.529,.315,.201,.201,0x423d49,M.MATTE,24)
 f.disk(.043,.491,.319,.086,.133,bone,M.MATTE,17)
 f.front(0,.247,.318,.419,.015,ink)
}
function porch(q,l,g,i){
 const [,,,a,Y,D,W]=joinery[i],u=q.sub(a,0),Y0=(Y-base)/4
 const face=i?1.919:1.847,t=i?1.626:1.605,w=i?.494:.609
 if(g){
  for(let s of pair){
   g.rect(u,s*t,face-.324,w,.678,.024)
   g.rect(u,s*(W*.5-.068),D+.414,.038,1.123,.029)
   g.rect(u,s*(W*.5+.203),D*.5,.24,D,.023)
  }
  if(i){
   g.rect(u,3.445,.552,1.261,.622)
   g.rect(u,2.392,.445,.53,.592)
   g.rect(u,4.498,.382,.776,.562)
  }else{
   g.rect(u,t,face+.18,.773,.494)
   g.rect(u,-t,face+.326,.514,.493)
   g.rect(u,-2.39,1.684,.46,.093)
  }
  return
 }
 const color=i?sky:grey
 const dark=i?0x687c83:0x5c5e59
 const R=rng(i?518:512)
 u.box(0,(base+Y)*.5,D*.5,W+.654,Y-base,D,slab,M.CONCRETE,29)
 u.box(0,Y-.075,D*.5,W+.683,.149,D+.028,0xc4b69f,M.AGGREGATE,31)
 for(let j=1;j<=3;j++){
  let z=D+(j-.5)*tread,H=Y-Y0*j
  u.box(0,(base+H)*.5,z,W,H-base,tread+.007,slab,M.AGGREGATE,31)
  u.box(0,H-.029,z+.016,W+.046,.058,tread+.025,bone,M.CONCRETE,31)
  if(l)u.box(0,H-.007,z+.103,W-.047,.016,.044,0x847965,M.AGGREGATE,17)
 }
 for(let s of pair){
  skin(u,s*t,face-.321,w,.651,.142,3.332,color,M.STUCCO)
  if(i)u.box(s*t,2.866,face-.321,w+.076,.107,.736,color,M.STUCCO)
  let x=s*(W*.5-.068)
  const A=[x,Y+.857,D-.081],B=[x,Y+.857-3.227*Y0,D+3.116*tread]
  u.pipe(A,B,.027,iron,M.METAL,.027,8)
  for(let n of [0,3]){
   let z=D+(n-.414)*tread,y=Y-n*Y0
   u.pole(x,z,y,.821,.021,iron,M.METAL,.021,6)
   if(l)u.pole(x,z,y,.049,.049,iron,M.METAL,.049,9)
  }
  if(l)for(let k=0;k<2;k++){
   let p=k?B:A,Z=p[2]+(k?.067:-.065)
   u.pipe(p,[x,p[1]-.049,Z],.027,iron,M.METAL)
   u.pipe([x,p[1]-.049,Z],[x,p[1]-.174,Z],.025,iron,M.METAL)
   u.pipe([x,p[1]-.174,Z],[x,p[1]-.218,p[2]-.041*(k?1:-1)],.024,iron,M.METAL)
  }
 }
 if(!i){
  // A shallow peak at the middle of the header.
  for(let s of pair){
   let x=s*1.393
   for(let d of [face-.58,face+.017]){
    let A=u.p(0,3.379,d),B=u.p(x,3.379,d),C=u.p(x,2.963,d),E=u.p(0,3.102,d)
    u.b.quad(A,B,C,E,color,M.STUCCO,d===face-.58?[u.v,0,-u.u]:[-u.v,0,u.u])
   }
   u.b.quad(u.p(0,3.102,face+.017),u.p(x,2.963,face+.017),u.p(x,2.963,face-.58),u.p(0,3.102,face-.58),dark,M.STUCCO,[0,-1,0])
  }
  u.box(0,3.411,face-.316,3.824,.168,.637,color,M.STUCCO)
  for(let s of pair)u.box(s*1.812,3.231,.739,.218,.427,1.58,grey,M.STUCCO)
  u.box(0,3.31,.594,3.651,.105,1.279,0xb3ac9e,M.PLANK)
  profile(u.sub(0,face),[[-2.603,3.407],[0,4.676],[2.647,3.409]],5.214,roof,color,white,l,M.STUCCO,M.ROOF,.288)
  letters(u,0,3.67,face+.038,.626,.345,'512',white,'Serif',591,6)
  clinicSigns(u.sub(t,face),l)
  let f=u.sub(-2.39,1.684)
  f.pole(0,0,.151,1.571,.037,steel,M.METAL)
  f.box(0,1.679,.015,.419,.633,.076,white,M.METAL)
  if(l){
   sign(f,0,1.867,.061,.246,.064,'512',blue,'Serif',562,3)
   sign(f,0,1.767,.061,.35,.059,'Hamilton',iron,'Sans',555,3)
   sign(f,0,1.606,.061,.282,.135,'→',steel,'Sans',641,1)
   f.front(0,1.454,.062,.298,.012,blue)
  }
  if(l){
   pots(u,-t,face+.263,R,l,.814,0,base)
   pots(u,-t-.419,face+.072,R,l,.461,0xa84e4a,base)
  }
 }else{
  u.box(0,3.026,face-.293,3.903,.351,.593,color,M.STUCCO)
  for(let s of pair)u.box(s*1.776,3.039,.718,.187,.244,1.58,sky,M.STUCCO)
  u.box(0,3.038,.759,3.389,.156,1.542,0xc2c8be,M.PLANK)
  profile(u.sub(0,face),[[-2.301,3.137],[0,4.231],[2.293,3.137]],3.94,0x6f5544,color,white,l,M.STUCCO,M.TILE,.273)
  letters(u,0,3.398,face+.025,.618,.274,'518',iron,'Sans',615,7)
  const lantern=u.sub(-.349,.173)
  lantern.box(0,2.311,-.12,.144,.259,.126,ink,M.METAL)
  lantern.box(0,2.29,0,.148,.274,.142,0xe4dcc2,M.GLASS)
  for(let s of pair){
   lantern.box(0,2.288+s*.147,0,.207,.042,.193,iron,M.METAL)
   if(l)for(let k of pair)lantern.box(s*.079,2.29,k*.084,.019,.298,.015,iron,M.METAL)
  }
  lantern.pole(0,0,2.445,.101,.117,iron,M.METAL,.022,5)
  redwoodSeat(u.sub(3.445,.507,.028,base),l)
  if(l){
   pots(u,2.408,.448,R,l,.734,0,base)
   u.box(4.474,.336,.391,.761,.393,.518,earth,M.PLANK)
   u.flat(4.476,.538,.391,.678,.437,bed,M.SOIL)
   for(let j=0;j<3;j++)tuft(u,4.273+.19*j,.527,.411,.316,.283,0x536c46,R)
  }
 }
 entryDoor(u.sub(i?.581:0,0,0,Y),l,i)
}


function ridge512(f,l){
 // The main ridge runs across the street. The back gable is higher,
 // with a short hip returning to the lower ridge on the front.
 const X=5.436,H=5.134,A=3.146,B=3.206
 const F=.351,J=-4.064,K=-8.126,Z=-14.913,peak=5.713,MK=-5.331
 const p=(x,y,z)=>f.p(x,y,z)
 const line=(a,b,c=white,w=.115,d=.108)=>f.beam(a,b,w,d,c,M.PLANK)
 f.b.quad(p(-X,A,F),p(X,A,F),p(X,H,J),p(-X,H,J),roof,M.ROOF,unit(-f.v*(H-A),F-J,f.u*(H-A)),[0,0,4.719,2.115])
 f.flat(0,A-.093,.148,2*X,.382,bone,M.PLANK)
 f.box(0,A-.061,F,X*2+.046,.176,.125,white,M.PLANK)
 f.b.tri(p(-1.278,H,J),p(1.278,H,J),p(0,peak,MK),roof,M.ROOF,unit(-f.v*(peak-H),J-MK,f.u*(peak-H)),[0,0,1,0,.5,.558])
 for(let s of pair){
  let x=s*X,w=s*5.123
  f.b.tri(p(x,H,J),p(x,B,K),p(1.278*s,H,J),roof,M.ROOF,unit(f.v*(H-B),J-K,-f.u*(H-B)),[0,1.914,0,0,1.82,1.914])
  let N=unit(s*f.u*(peak-B),X,s*f.v*(peak-B))
  f.b.tri(p(x,B,K),p(s*1.278,H,J),p(0,peak,MK),roof,M.ROOF,N,[0,0,1.945,1.779,2.57,1.205])
  f.b.quad(p(x,B,K),p(0,peak,MK),p(0,peak,Z),p(x,B,Z),roof,M.ROOF,N,[0,2.944,2.57,4.149,2.57,0,0,0])
  for(let [xx,z,t] of [[w,F,A],[w,K,B]]){
   f.b.tri(p(xx,A-.086,z),p(xx,H,J),p(xx,A-.086,J),grey,M.STUCCO,[s*f.u,0,s*f.v])
   line([x,t-.042,z],[x,H-.042,J])
   f.b.quad(p(w,t-.09,z),p(x,t-.09,z),p(x,H-.09,J),p(w,H-.09,J),bone,M.PLANK,[0,-1,0])
  }
  f.b.tri(p(w,B,-14.577),p(0,B,-14.577),p(0,peak,-14.577),grey,M.STUCCO,[f.v,0,-f.u])
  line([0,peak-.027,Z],[x,B-.027,Z])
  line([1.278*s,H+.013,J],[0,peak+.013,MK],cap,.12,.09)
  line([x,B-.052,K],[x,B-.052,Z])
  f.flat(s*5.287,B-.14,(K+Z)*.5,.356,K-Z,bone,M.PLANK)
  if(l){
   let side=f.sub(w,J,-s*h)
   grille(side,0,4.084,.023,.319,.577,bone,l)
   f.box(x,B-.076,(K+Z)*.5,.149,.156,K-Z,white,M.METAL)
  }
 }
 f.box(0,H,J,2*X+.035,.106,.121,cap,M.ROOF)
 f.box(0,peak,(MK+Z)*.5,.121,.077,MK-Z,cap,M.ROOF)
}
function rear(q,l,index,w,y){
 const f=q.sub(index?-1.626:0,index?-17.386:-14.58,pi)
 for(let s of pair)upperWindow(f,l,w*.315*s,1.425,2,2.67,y+.525,52+index)
 let color=index?sky:grey
 f.box(0,1.024+y,.052,1.034,2.068,.143,bone,M.PLANK)
 f.front(0,.998+y,.138,.922,1.951,index?0x657576:0x877c70,M.PLANK)
 f.box(0,1.36+y,.155,.667,.88,.036,white,M.PLANK)
 f.front(0,1.361+y,.177,.575,.781,0x777f7a,M.BLINDS,[0,0,1,1])
 if(l)f.ball(.382,.952+y,.183,.045,iron,M.METAL)
 const R=rng(index+62)
 for(let s of pair)grille(f,w*.308*s,.443,.027,.432,.157,iron,l)
 f.box(0,(y+.128)/2,.396,1.416,y-.128,.815,0x9f9281,M.CONCRETE)
 for(let i=0;i<3;i++){
  let t=y+(.136-y)*(i+1)/4
  f.box(0,(t+.127)/2,.942+.273*i,1.318,t-.127,.288,slab,M.CONCRETE)
 }
 for(let s of pair){
  for(let [v,t] of [[.034,y],[.741,y],[1.413,y-.427]])f.pole(s*.63,v,t,.854,.026,iron,M.METAL)
  f.pipe([s*.63,y+.832,.048],[s*.63,y+.832,.781],.026,iron,M.METAL)
  f.pipe([s*.63,y+.832,.781],[s*.63,y+.356,1.547],.026,iron,M.METAL)
 }
 if(l){
  cart(f.sub(-w*.184,1.273,.114,.146),l,0x32563d)
  pots(f,1.214,.713,R,l,.739)
  for(let z of [.179,.416])f.pipe([w*.412,.38,z],[w*.412,1.34,z],.028,steel,M.METAL)
  f.box(w*.412,1.097,.317,.321,.492,.291,tint(color,1.38),M.METAL)
 }
}
function a512(q,l){
 skin(q,-.0025,-7.29,10.253,14.58,.142,3.21,grey,M.STUCCO)
 q.box(-.0025,.302,-7.29,10.266,.317,14.61,0x7a766c,M.STUCCO,15)
 for(let s of pair){
  upperWindow(q,l,s*3.43,1.837,2,2.778,1.432,11+s*4)
  let side=q.sub(5.127*s,0,-h*s)
  for(let [x,w,n,b,t]of [[2.671,2.858,4,1.414,2.765],[6.281,.781,1,1.682,2.749],[8.152,.841,1,1.815,2.758],[11.787,1.361,2,1.327,2.743]]){
   upperWindow(side,l,s*x,w,n,t,b,89+s+11*n)
   if(l)grille(side,s*x,.519,.022,.53,.129,iron,l)
  }
  downspout(side,s*.122,.064,3.21,bone,l,.207)
  if(l){
   side.pipe([s*.477,.383,.091],[s*13.658,.361,.092],.042,0xcbc7b6,M.METAL)
   for(let n=0;n<7;n++)side.box(s*(.497+2.158*n),.373,.104,.042,.148,.082,steel,M.METAL)
   side.box(s*9.483,1.241,.17,.32,.56,.271,0x98918a,M.METAL)
   side.disk(s*9.483,1.33,.316,.084,.089,slab,M.GLASS)
   side.pipe([s*9.483,1.503,.145],[s*9.483,3.19,.145],.031,steel,M.METAL)
  }
 }
 rear(q,l,0,10.252,.753)
 ridge512(q,l)
 q.box(1.431,5.261,-10.139,.546,1.481,.714,0xb99472,M.BRICK)
 q.box(1.431,6.031,-10.139,.638,.094,.819,slab,M.STONE)
 if(l)q.flat(1.431,6.081,-10.14,.428,.621,iron)
}
// The small western gable and main roof share a single front slope.
// Break the ridge where the smaller west wall turns the corner.
function ridge518(q,l){
 const L=-5.469,X=3.986,R=5.539,F=.309,J=-2.954,K=-5.897,B=-11.691,C=-6.516
 const H=6.211,A=3.147,D=3.21,Y=A+(H-A)*(F-J)/(F-K)
 const roof=0x725948
 const p=(x,y,z)=>q.p(x,y,z)
 const slope=(x,X,Z,y,z,t)=>{
  const a=Z-z,b=t-y,w=(X-x)/2.362,d=hypot(a,b)/2.277
  q.b.quad(p(x,y,Z),p(X,y,Z),p(X,t,z),p(x,t,z),roof,M.TILE,unit(-q.v*b,a,q.u*b),[0,0,w,0,w,d,0,d])
 }
 const wall=(x,s,f,y,z,t)=>{
  let N=unit(q.u*s,0,q.v*s)
  x-=s*.007
  q.b.quad(p(x,3.119,f),p(x,3.119,z),p(x,t,z),p(x,y,f),sky,M.STUCCO,N)
 }
 const rake=(x,w,f,y,z,t)=>{
  q.beam([x,y-.037,f],[x,t-.037,z],.142,.105,white,M.PLANK)
  q.b.quad(p(w,y-.109,f),p(x,y-.109,f),p(x,t-.109,z),p(w,t-.109,z),bone,M.PLANK,[0,-1,0])
  if(l)q.beam([x,y+.014,f],[x,t+.014,z],.051,.146,bone,M.PLANK)
 }
 slope(L,X,F,A,K,H)
 slope(X,R,F,A,J,Y)
 slope(L,X,K,H,B,D)
 slope(X,R,J,Y,C,D)
 wall(-5.147,-1,F,A,K,H)
 wall(-5.147,-1,K,H,B,D)
 wall(3.697,1,J,Y,K,H)
 wall(3.697,1,K,H,B,D)
 wall(5.215,1,F,A,J,Y)
 wall(5.215,1,J,Y,C,D)
 rake(L,-5.147,F,A,K,H)
 rake(L,-5.147,K,H,B,D)
 rake(R,5.215,F,A,J,Y)
 rake(R,5.215,J,Y,C,D)
 rake(X,3.697,J,Y,K,H)
 rake(X,3.697,K,H,B,D)
 for(let [x0,x1,y,z,d] of [[L,R,A,F,-.321],[L,X,D,B,.393],[X,R,D,C,.229]]){
  q.box((x0+x1)*.5,y-.087,z,x1-x0+.047,.179,.123,white,M.PLANK)
  q.flat((x0+x1)*.5,y-.166,z+d*.5,x1-x0,abs(d),bone,M.PLANK)
 }
 q.box((L+X)*.5,H,K,X-L+.052,.073,.143,roof,M.TILE)
 q.box((X+R)*.5,Y,J,R-X+.054,.072,.14,roof,M.TILE)
}
function a518(q,l){
 // Short cross-gable to the west and a deep rear ell. The lip at the
 // back of the cross-gable is more than a metre above the side sash.
 const body=(a,b,d,v=0)=>skin(q,(a+b)/2,-(d+v)/2,b-a,d-v,.112,3.209,sky,M.STUCCO)
 body(-5.149,5.215,6.341)
 body(-5.149,3.697,15.327,6.341)
 body(-5.149,1.896,17.386,15.327)
 const brown=0x735745
 ridge518(q,l)
 profile(q.sub(-.463,-15.327,pi),[[-3.97,3.111],[0,5.712],[4.995,3.167]],7.863,brown,sky,white,l,M.STUCCO,M.TILE,.32)
 for(let s of pair){
  upperWindow(q,l,s*3.34,1.877,2,2.774,1.473,41+s)
  downspout(q,s*5.077,.061,3.033,bone,l,.218)
  const t=q.sub(5.205*s,-.034,-h*s)
  if(s===1){
   upperWindow(t.sub(0,.014),l,2.746,.788,1,2.811,1.152,5)
   grille(t,3.114,3.658,.019,.285,.546,bone,l)
   let v=q.sub(3.698,-7.705,-h)
   upperWindow(v,l,.134,1.415,2,2.607,1.568,51)
   upperWindow(v,l,2.639,.854,1,2.717,1.704,39)
   v=q.sub(3.698,-13.194,-h)
   upperWindow(v,l,0,2.21,3,2.71,1.381,58)
  }else{
   for(let [x,w,n] of [[2.281,1.764,2],[5.982,2.535,3],[9.03,1.161,1],[12.003,2.377,3],[15.738,1.239,2]]){
    const v=t.sub(0,-.054)
    upperWindow(v,l,-x,w,n,2.728,x>8&&x<10?1.797:1.425,24+n*3+x)
    if(l)grille(v,-x,.49,.019,.522,.164,iron,l)
   }
   grille(t.sub(0,-.054),-5.945,4.552,.023,.433,.742,white,l)
   if(l){
    t.pipe([-.331,.348,.047],[-16.567,.348,.047],.049,steel,M.METAL)
    t.box(-6.71,1.012,.129,.423,.585,.24,0x858982,M.METAL)
    t.box(-13.633,.479,.228,.633,.719,.526,steel,M.METAL)
   }
  }
 }
 q.box(-1.628,3.257,-16.207,7.28,.186,2.89,bone,M.PLANK)
 q.flat(-1.629,3.353,-16.207,7.165,2.889,0x747365,M.ROOF)
 rear(q,l,1,7.036,.746)
 q.box(.071,6.054,-5.071,.439,1.252,.529,bone,M.STUCCO)
 q.box(.071,6.716,-5.071,.544,.109,.608,white,M.STONE)
 if(l)q.flat(.071,6.774,-5.071,.271,.36,iron)
}


function court(b,l,g){
 const f=new Frame(b)
 if(g){
  for(let car of clinicCars)parkKip(g,car)
  g.rect(f,548.183,181.967,23.452,.154,.021)
  g.rect(f,561.762,157.004,1.148,1.627,.027)
  return
 }
 // Brick forecourt from the end of the cream walk to the alley, and
 // all the way down between the windows. An open drive on the west
 // reaches the small shared parking area behind the two houses.
 f.flat(550.395,base,161.864,24.434,20.884,0xb46e56,M.BRICKWALK)
 f.flat(548.903,.144,177.402,27.866,10.223,0x81786c,M.AGGREGATE)
 f.flat(536.109,.149,162.526,4.913,22.199,0x8b796c,M.AGGREGATE)
 f.flat(536.38,.15,154.392,4.377,5.929,0xab6c52,M.BRICKWALK)
 f.flat(539.546,.148,148.797,1.978,1.424,slab,M.AGGREGATE)
 f.flat(543.821,.143,148.801,2.183,1.414,slab,M.AGGREGATE)
 f.flat(556.824,.143,148.801,1.847,1.414,slab,M.AGGREGATE)
 f.flat(550.462,.158,151.519,24.211,.163,0x8f523b,M.BRICK)
 f.box(548.183,.244,181.967,23.452,.253,.161,0xa99d8b,M.CONCRETE)
 const R=rng(57624)
 if(l){
  // Changes of bond and the diagonal seams between the paving bays.
  for(let x of [538.542,543.758,550.405,557.057,562.393]){
   f.flat(x,.158,154.601,.055,6.136,0x83523e,M.BRICKWALK)
   f.flat(x+.093,.159,154.602,.112,6.132,0xba785c,M.BRICKWALK)
  }
  for(let s of pair)for(let x of [543.758,557.057]){
   let g=f.sub(x+2.409*s,153.775,s<0?.652:-.652)
   g.flat(0,.161,0,5.847,.043,0x965238,M.BRICKWALK)
  }
  f.flat(550.459,.16,164.564,.086,15.411,0x88533e,M.BRICK)
  f.flat(550.459,.158,170.409,6.146,.126,0x8b5842,M.BRICK)
  for(let z of [152.977,154.193,155.409,156.625])f.sub(539.029,z,.492).flat(0,.165,0,1.67,.081,0xcfb77b,M.WHITELINE)
  for(let x of [538.385,539.68])f.flat(x,.165,154.704,.071,4.824,0xe2c583,M.WHITELINE)
  for(let i=0;i<=6;i++){
   let x=537.187+i*2.864
   f.flat(x,.15,179.024,.074,5.281,0xbeb8a4,M.WHITELINE)
   if(i===6)continue
   f.box(x+1.432,.216,180.62,1.51,.136,.166,slab,M.CONCRETE,31)
   if(l===2)for(let s of pair)f.pole(x+1.432+.467*s,180.62,.281,.014,.034,iron,M.IRON)
  }
  f.flat(562.251,.158,157.112,1.071,1.364,bed,M.SOIL)
  f.flat(537.562,.152,165.099,1.972,2.642,bed,M.SOIL)
  f.flat(559.862,.156,178.027,2.936,3.731,bed,M.SOIL)
  for(let [x,z]of [[537.65,165.134],[559.896,178.071],[562.275,156.982]]){
   for(let i=0;i<7;i++){
    let a=i*pi/3.5,r=R.b(.308,.754)
    tuft(f,x+r*Math.cos(a),.16,z+r*Math.sin(a),R.b(.318,.496),R.b(.243,.586),R.pick([0x727d47,0x807435,0x535d3a]),R)
   }
  }
 }
}
function clinics(b,rec,l,g){
 const i=rec[0]===57624?0:1,q=streetFrame(b,i)
 if(!i)court(b,l,g)
 porch(q,l,g,i)
 if(g){
  const r=q.sub(i?-1.626:0,i?-17.386:-14.58,pi)
  g.rect(r,0,.801,1.338,1.69)
  g.rect(r,i?-1.294:-1.887,1.273,.628,.748)
  return
 }
 if(i)a518(q,l)
 else a512(q,l)
}
export const oldHamilton={57624:clinics,57625:clinics}
