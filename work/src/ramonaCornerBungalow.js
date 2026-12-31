// The one-storey street house at 1000 Ramona. Its east roof covers the
// porch. A lower perpendicular gable runs back from the west valley.
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {sign} from './atlas.js'
import {wall} from './roof.js'
import {sconce,downspout,transomDoor} from './woodwork.js'
import {A,both,axis,groundPlan,entry,roofing,sill,chalk,glass,white,ink} from './ramonaCornerTrim.js'

const shake=0xaaa99e,linen=0xddd7c6,roof=0x695c51
const cement=0xa59d8e,clay=0x915a48,dust=0x908773,green=0x617157
const N=716.159,S=725.209,E=70.917,W=58.036,F=72.427,P=720.675
const origin=b=>axis(b,66.933,720.682,.01629)
export const streetPlan=groundPlan(origin(null),[
 [W,N],[W,716.527],[55.647,716.527],[55.647,721.96],[W,721.96],
 [W,S],[61.434,S],[61.434,726.304],[62.748,726.304],[62.748,S],
 [64.011,S],[64.011,727.209],[67.417,727.209],[67.417,S],[E,S],[E,N]
])

const frontSteps=entry(origin(null).sub(F,P,-A),S-N,E-F,F-E+.064,.671,1.927,4,.315,clay,cement,true)
const backSteps=entry(origin(null).sub(55.647,720.981,A),1.161,0,.019,.359,1.161,2,.313,clay,cement)
export const streetEntries=[frontSteps,backSteps]

function roofLines(f,l){
 const front=73.267,back=57.053,heel=60.788,ridge=67.034
 const eave=3.357,H=6.101,K=5.718,x=66.168,Z=720.871
 const n=715.211,s=726.138
 roofing(f,l,[
  [back,n,3.205],[heel,n,3.237],[ridge,n,H],[front,n,eave],
  [front,s,eave],[ridge,s,H],[heel,s,3.388],[back,s,3.365],
  [back,Z,K-.034],[x,Z,K]
 ],[[.004,.444,0,1,9,8],[.445,0,1,2,5,6,9],
  [-(H-eave)/(front-ridge),0,2,3,4,5],[.004,-.441,6,7,8,9]],
 [0,1,2,3,4,5,6,7,8],roof,linen)

 // The little dormer is a shallow shed over the porch, partly embedded
 // in the east roof. Its cheeks disappear at the high end.
 const D=f.sub(70.568,P,-A)
 D.box(0,4.751,-.342,3.177,.65,.704,shake,M.SHAKE,13)
 roofing(D,l,[[-1.841,-2.891,5.831],[1.841,-2.891,5.831],
  [1.841,.259,5.141],[-1.841,.259,5.141]],[[0,-.219,0,1,2,3]],[0,1,2,3],roof,linen)
 for(const s of both){
  const u=s*1.58
  D.b.tri(D.p(u,4.48,-.01),D.p(u,5.709,-2.719),D.p(u,5.061,-.01),shake,M.SHAKE,
    [D.u*s,0,D.v*s],[0,0,-1.2,.5,0,.24])
 }
 sash(D,0,4.797,.021,2.869,.353,4,white,l,-3,glass,false)
 // A shed along the little west addition and two different lower
 // eaves facing the garden. The short west bay is just one room wide.
 roofing(f,l,[[55.248,716.022,2.919],[58.095,716.022,3.595],
  [58.095,722.143,3.595],[55.248,722.143,2.919]],[[.237,0,0,1,2,3]],[0,1,2,3],roof,linen)
 for(const [x,X,z,y,H]of [[63.744,67.723,727.608,3.299,4.023],[61.174,63.044,726.718,3.31,3.948]]){
  roofing(f,l,[[x,725.065,H],[X,725.065,H],[X,z,y],[x,z,y]],
   [[0,(y-H)/(z-725.065),0,1,2,3]],[0,1,2,3],roof,linen)
 }
 // The brick flue sits on the north verge, just east of the ridge.
 const a=f.sub(68.102,715.713)
 a.box(0,5.459,0,.571,1.857,.47,clay,M.BRICK,31)
 a.box(0,6.369,0,.642,.216,.526,tint(clay,.941),M.BRICK)
 a.box(0,6.492,0,.706,.081,.577,cement,M.STONE)
 if(!l)return
 a.box(0,6.552,0,.434,.141,.339,ink,M.METAL,31)
 for(let i=0;i<4;i++)a.box(0,6.517+i*.036,0,.475,.014,.376,dust,M.METAL,31)
 a.box(0,6.652,0,.559,.07,.451,0x514b42,M.METAL)
 f.pole(61.219,716.846,3.864,1.046,.087,dust,M.METAL)
 f.pole(61.219,716.846,4.859,.091,.167,ink,M.METAL,.057,9)
}

function vent(q,l,x=0,y=5.298){
 q.box(x,y,.048,1.128,.392,.119,linen,M.PLANK,31)
 for(const s of both){
  const u=x+s*.263
  q.front(u,y,.117,.432,.267,ink,M.IRON)
  if(l)for(let i=1;i<5;i++)q.front(u-.218+i*.087,y,.124,.017,.267,dust,M.PLANK)
 }
 if(l)sill(q,x,y-.201,1.22,chalk,l)
}

function gableEnd(f,l,s){
 const q=f.sub(67.034,s>0?S:N,s>0?0:pi)
 const k=s>0?.408:.417,u=s*(W-67.034),v=s*(F-67.034)
 const knots=[[u,3.709],[s*-5.326,3.709],[0,6.037],[v,3.677]].sort((a,b)=>a[0]-b[0])
 wall(q,knots,.471,shake,M.SHAKE,null)
 q.box((u+v)/2,.258,-.032,F-W,.459,.091,cement,M.STUCCO,31)
 q.box((u+v)/2,.505,.021,F-W,.119,.136,linen,M.PLANK)
 q.box(v-s*.048,2.041,.026,.146,3.121,.113,chalk,M.PLANK,29)
 vent(q,l)
 for(const j of both){
  q.beam([0,5.857,.794],[j*6.168,3.133,.794],.211,.114,chalk,M.PLANK)
  if(!l)continue
  for(const x of [1.322,3.041,4.896]){
   const y=5.826-x*.443
   q.box(x*j,y-.068,.518,.173,.212,1.15,linen,M.PLANK)
   q.box(x*j,y-.215,.412,.157,.094,.911,linen,M.PLANK)
   q.beam([x*j,y-.633,.061],[x*j,y-.164,.757],.099,.154,chalk,M.PLANK)
   if(l===2){
    q.box(x*j,y-.143,1.054,.139,.058,.143,white,M.PLANK)
    q.beam([x*j,y-.201,1.047],[x*j,y-.127,1.108],.041,.127,chalk,M.PLANK)
   }
  }
 }
 // Three-light casements along the enclosed end of the porch.
 sash(q,s*3.626,1.988,.019,2.635,1.492,3,chalk,l,3,glass)
 if(s<0){
  sash(q,2.402,1.987,.019,1.928,1.492,2,chalk,l,3,glass)
  sash(q,6.179,1.948,.019,1.803,1.279,2,chalk,l,2,glass)
  sash(q,-.879,2.255,.019,1.433,1.002,2,chalk,l,2,glass)
 }
 if(s>0)sash(q,-7.114,2.049,.019,1.942,1.199,2,chalk,l,2,glass)
 if(!l)return
 const a=q.sub(s*-7.981,.518)
 for(let i=0;i<6;i++)a.beam([(i*.516-1.027)*s,3.528,-.518],[(i*.516-1.027)*s,3.112,k],.119,.079,linen,M.PLANK)
 q.box(0,5.576,.447,.201,.263,.979,chalk,M.PLANK)
}

function gardenSide(f,l){
 for(const [x,X,z,y] of [[64.011,67.417,727.209,3.342],[61.434,62.748,726.304,3.382]]){
  const w=X-x,d=z-S,q=f.sub((x+X)/2,z)
  q.box(0,.266,-d/2,w,.501,d,cement,M.STUCCO,13)
  q.box(0,(y+.51)/2,-d/2,w,y-.51,d,shake,M.SHAKE,13)
  q.box(0,.506,-d/2,w+.063,.14,d+.084,linen,M.PLANK,31)
  sash(q,0,2.229,.026,w-.373,w>2?1.215:1.349,w>2?4:1,chalk,l,w>2?2:3,glass)
  for(const j of both){
   const a=q.sub(j*w/2,-d/2,-j*A),H=x>63?3.961:3.806
   q.box(j*(w/2-.034),1.966,.056,.114,y-.595,.119,chalk,M.PLANK,29)
   a.b.tri(a.p(-j*d/2,y-.05,.006),a.p(j*d/2,y-.05,.006),a.p(j*d/2,H,.006),
    shake,M.SHAKE,[-a.v,0,a.u],[0,0,d*.45,0,d*.45,.33])
   if(w>2)sash(a,0,2.229,.021,d-.654,1.215,2,chalk,l,2,glass)
  }
 }
 downspout(f.sub(63.952,727.209),.176,.022,3.243,dust,l,.418)
}
function backWing(f,l){
 const q=f.sub(W,720.871,A)
 wall(q,[[-4.712,3.648],[0,5.66],[4.338,3.781]],.424,shake,M.SHAKE,cement)
 vent(q,l,0,4.945)
 sash(q,2.776,1.965,.021,1.652,1.367,2,chalk,l,2,glass)
 const a=f.sub(55.647,719.244,A)
 const d=2.418
 a.box(0,.31,-d/2,5.434,.496,d,cement,M.STUCCO,13)
 a.box(0,1.691,-d/2,5.434,2.584,d,shake,M.SHAKE,13)
 for(const s of both){
  const t=a.sub(s*2.717,-d/2,-s*A)
  wall(t,[[-s*d/2,2.98],[s*d/2,3.521]].sort((u,v)=>u[0]-v[0]),2.922,shake,M.SHAKE,null)
  sash(t,0,1.94,.027,1.589,1.145,2,white,l,2,glass)
 }
 transomDoor(a.sub(1.737,0),0,.354,green,chalk,l,3)
 backSteps.draw(f.b,l)
 sash(a,-.683,1.942,.017,2.368,1.166,3,chalk,l,3,glass)
 downspout(a,-2.526,.017,2.871,dust,l,.414)
}

function porch(f,l){
 const q=f.sub(F,P,-A),d=F-E,w=S-N
 q.box(0,.342,-d/2,w,.523,d+.132,shake,M.SHAKE,31)
 q.box(0,.61,-d/2,w+.08,.122,d+.232,dust,M.PLANK,31)
 q.box(0,1.957,-d-.062,w,2.812,.143,shake,M.SHAKE,15)
 q.box(0,3.417,-d/2,w,.164,d+.174,tint(linen,.841),M.PLANK)
 q.box(0,3.368,.084,w+.067,.323,.209,chalk,M.PLANK)
 q.box(0,3.518,.078,w+.116,.213,.267,shake,M.SHAKE)
 frontSteps.draw(f.b,l)
 transomDoor(q,-d+.061,.662,green,chalk,l,4)
 for(const j of both){
  sash(q,j*2.817,1.943,-d+.038,2.037,1.619,2,white,l,3,glass)
  sash(q,j*.879,1.955,-d+.038,.409,1.638,1,chalk,l,-2,glass)
  q.box(j*2.805,.937,.002,2.97,.739,.241,shake,M.SHAKE,31)
  q.box(j*2.805,1.305,.004,3.002,.117,.342,chalk,M.PLANK)
  q.box(j*2.805,.293,.083,.556,.242,.045,ink,M.IRON)
  for(const x of [1.258,4.274]){
   q.box(j*x,.824,.028,.49,1.421,.505,shake,M.SHAKE,31)
   q.box(j*x,1.542,.028,.556,.143,.552,linen,M.PLANK)
   q.box(j*x,2.429,.028,.283,1.709,.29,chalk,M.PLANK,15)
   q.box(j*x,3.146,.028,.384,.143,.361,linen,M.PLANK)
   if(l)q.box(j*x,1.621,.033,.37,.105,.352,chalk,M.PLANK)
  }
  if(l)for(let i=0;i<6;i++)q.box(j*2.804+(i-2.5)*.079,.29,.113,.023,.224,.022,dust,M.PLANK,29)
 }
 if(!l)return
 sconce(q,1.349,2.345,-d+.079,l)
 sign(q,-1.259,2.441,.187,.243,.104,'1000',ink,'Serif',740,2)
 for(let i=0;i<18;i++){
  const x=(i-8.5)*.545
  q.beam([x,3.486,.047],[x,3.114,.824],.124,.085,linen,M.PLANK)
  q.box(x,3.107,.782,.092,.085,.152,chalk,M.PLANK,47)
 }
 downspout(q,4.389,.138,3.231,dust,l,.711)
}
export function bungalow(b,rec,l,g){
 const f=origin(b)
 if(g){
  const deck=f.sub(F,P,-A)
  frontSteps.walls(g)
  for(const s of both){
   g.rect(deck,s*2.737,.025,3.471,.375,.047)
   g.rect(deck,s*4.473,(E-F)*.5,.123,F-E,.064)
  }
  return
 }
 roofLines(f,l)
 for(const j of both)gableEnd(f,l,j)
 porch(f,l)
 gardenSide(f,l)
 backWing(f,l)
}
