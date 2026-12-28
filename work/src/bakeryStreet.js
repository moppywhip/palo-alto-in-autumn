// Folded blue steel on the Coastal Oak side. The orange chairs around
// the corner have a different profile, with a stamped fan at the back.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {sign} from './atlas.js'
import {tuft} from './garden.js'
import {croissant} from './manresaPastry.js'
import {bagel} from './boichikRack.js'
import {windowLogo} from './boichikArt.js'
import {bagelFrame,breadFrame} from './bakeryPlan.js'
const blue=0x233656,steel=0x414544,white=0xf2eee4,rust=0xc84d24,teak=0x835029
const bag=bagelFrame.sub(0,0,0,-.012),bread=breadFrame.sub(0,0,0,-.012)
const tables=[],plantings=[]
function set(q,x,z,a,models,round=false){
 const f=q.sub(x,z,a)
 const spots=[[.532,-.012,1.565],[-.557,.008,-1.672],[-.039,.561,3.031],[.061,-.536,.088]]
 const chairs=models.map((k,i)=>{
  const [u,v,p]=spots[i]
  return {k,q:f.sub(u,v,p+sin(x+2*i)*.098)}
 })
 tables.push({q:f,chairs,round})
}
// Leave the middle of the shaded walk clear in both directions.
set(bag,.263,3.276,.076,[0,0],true)
set(bag,2.117,3.308,-.083,[26,31],true)
set(bread,-3.235,.542,-.063,[24,32])
set(bread,-1.383,.488,.037,[0,20])
set(bread,.562,.501,.029,[27,0])
set(bread,-3.727,3.442,-.048,[22,0])
set(bread,-1.484,3.494,.119,[0,35,21])
set(bread,.394,3.392,-.106,[23,29,30])
plantings.push([bag,-.632,2.043,3.735,4.898],[bag,2.057,3.454,3.695,4.025],
 [bread,-4.346,-1.108,4.421,5.024])
function bistro(q,l){
 const m=M.GLAZE
 for(let i=-2;i<=2;i++)q.box(0,.447,i*.074,.404,.022,.059,blue,m)
 for(let t=0;t<2;t++)q.box(0,.721+.094*t,-.217-.033*t,.442,.068,.019,blue,m)
 for(let k of [-1,1]){
  q.beam([k*.177,.015,.215],[k*.177,.847,-.261],.019,.013,blue,m)
  q.beam([k*.194,.014,-.204],[k*.194,.438,.161],.018,.011,blue,m)
  if(!l)continue
  q.box(k*.178,.428,-.006,.022,.033,.363,blue,m)
  q.pipe([k*.176,.244,-.006],[k*.208,.244,-.006],.012,0xa9a59f,M.CHROME,.01,6)
  for(let z of [-.204,.215])q.box(k*.185,.009,z,.034,.017,.064,white,M.MATTE)
 }
 q.box(0,.141,.147,.373,.018,.014,blue,m)
 q.box(0,.267,.011,.384,.01,.011,blue,m)
 q.box(0,.143,-.097,.389,.012,.013,blue,m)
}
export function tolix(q,l){
 const m=M.GLAZE
 q.box(0,.423,0,.4,.066,.408,rust,m)
 q.box(0,.461,0,.366,.017,.378,tint(rust,1.079),m)
 if(l)for(let i=-1;i<=1;i++)q.flat(0,.47,.059*i,.128,.011,tint(rust,.481),M.METAL)
 for(let s of [-1,1])for(let v of [-1,1]){
  const x=s*.209,z=v*.201
  q.beam([x,.015,z],[s*.166,.426,v*.152],.031,.033,rust,m)
  if(l){
   q.box(x,.013,z,.034,.028,.035,steel,M.METAL)
   q.beam([s*.18,.279,v*.178],[0,.373,0],.018,.018,rust,m)
  }
 }
 const pts=[]
 for(let i=0;i<=12;i++){
  let a=i*pi/12
  pts.push([.221*cos(a),.687+.164*sin(a),-.077-.201*sin(a)])
 }
 for(let i=1;i<pts.length;i++)q.pipe(pts[i-1],pts[i],.013,rust,m,.013,6)
 for(let i of [-1,1])q.pipe([i*.17,.409,-.063],[i*.221,.688,-.077],.014,rust,m,.013,6)
 const tab=(h,x)=>q.p(x*(.076+.018*h),.421+.421*h,-.197-.077*h)
 q.b.quad(tab(0,-1),tab(0,1),tab(1,1),tab(1,-1),rust,m)
 if(l)for(let k of [-1,1])q.beam([k*.071,.451,-.206],[k*.091,.838,-.277],.019,.012,rust,m)
}
function setting(q,l,round){
 const h=.749
 if(round){
  q.pole(0,0,h-.031,.029,.321,blue,M.GLAZE,.323,19)
  for(let s of [-1,1]){
   q.beam([-.22,.011,s*.145],[.169,.724,s*.145],.016,.012,blue,M.METAL)
   q.beam([.206,.011,s*.158],[-.172,.727,s*.158],.016,.012,blue,M.METAL)
   q.box(s*.14,.135,0,.021,.012,.324,blue,M.METAL)
  }
  q.box(0,.421,0,.023,.019,.316,steel,M.METAL)
 }else{
  q.box(0,h-.063,0,.684,.082,.679,0x603f2d,M.PLANK)
  for(let i=-2;i<=2;i++)q.box(.146*i,h-.015,0,.144,.028,.727,tint(teak,1+.124*sin(i*74)),M.PLANK)
  for(let x of [-.292,.292])for(let z of [-.286,.286])q.box(x,.349,z,.06,.692,.06,teak,M.PLANK)
 }
}
function serve(q,round,id,l){
 const k=id%4
 q.box(0,.007,0,.171,.012,.165,white,M.FABRIC)
 if(round){
  bagel(q,0,.041,.002,rng(22+id),k,2,.964,-pi*.5)
 }else{
  q.pole(0,0,.01,.017,.078,0xcfbaa5,M.STONE,.102,12)
  q.pole(0,0,.027,.002,.096,white,M.STONE,.096,12)
  croissant(q.sub(.003,0,id*.174,.03),l,rng(id+88),id%3===0)
 }
 const c=!round&&id%2?0xd59c5f:white
 const cup=q.sub(-.129,-.013,0,.004)
 cup.pole(0,0,0,.12,.036,c,M.MATTE,.042,10)
 cup.pole(0,0,.12,.013,.045,steel,M.METAL,.044,10)
 cup.pole(0,0,.133,.005,.042,steel,M.METAL,.037,10)
 if(round)cup.front(0,.064,.041,.058,.048,0xffffff,M.SIGN,windowLogo())
 if(l===2&&id%3===0){
  q.box(.115,.011,.012,.054,.02,.142,0xd4c4ac,M.FABRIC)
  q.box(.116,.021,.011,.006,.004,.151,0xb9b3a4,M.CHROME)
 }
}
function arcadeTables(b,t,l){
 const f=t=>new Frame(b,t.x,t.z,t.a,t.y)
 setting(f(t.q),l,t.round)
 for(let i=0;i<t.chairs.length;i++){
  const {k,q}=t.chairs[i],seat=f(q)
  if(t.round)bistro(seat,l)
  else tolix(seat,l)
  if(k&&l)serve(f(t.q).sub(...[[.161,0,-pi/2],[-.161,0,pi/2],[0,.164,0],[0,-.161,pi]][i],.749),t.round,k,l)
 }
}
function planted(b,t,l){
 const [a,x,X,z,Z]=t,f=new Frame(b,a.x,a.z,a.a,a.y),w=X-x,d=Z-z,u=(x+X)/2,v=(z+Z)/2
 const r=rng(w*31)
 f.box(u,.021,v,w,.041,d,0x8a7965,M.CONCRETE)
 f.flat(u,.043,v,w-.032,d-.031,0x66482e,M.SOIL)
 for(let i=0;i<Math.ceil(14*w*d);i++){
  const x0=r.b(x+.091,X-.089),z0=r.b(z+.096,Z-.087),h=r.b(.412,.738)
  const c=r.pick([0x677030,0x778238,0x929748,0x55612c,0x495832])
  tuft(f,x0,.028,z0,.452,h,c,r)
  if(l===2)for(let j=0;j<11;j++){
   const a=r.b(0,2*pi),k=r.b(.15,.69)*h,t=r.b(.63,1.137)*h
   const p=(u,v,y)=>f.p(x0+u*sin(a)+v*cos(a),.035+y,z0+u*cos(a)-v*sin(a))
   const C=tint(c,r.b(.839,1.247))
   b.quad(p(0,-.016,0),p(0,.016,0),p(k*.37,.008,t*.73),p(k*.37,-.008,t*.73),C,M.MATTE)
   b.tri(p(k*.37,-.008,t*.73),p(k*.37,.008,t*.73),p(k,.003,t),tint(C,1.2),M.MATTE)
  }
 }
}
export function pastryWalk(g,insert){
 g.rect(bag,-1.8865,.884,3.471,.155,.078)
 for(const [q,x,X,z,Z]of plantings){
  const u=(x+X)/2,v=(z+Z)/2,p=q.sub(u,v)
  insert(p.x,p.z,planted,[q,x,X,z,Z],2.684)
  g.rect(q,u,v,X-x,Z-z,.047)
 }
 for(const t of tables){
  const q=t.q
  insert(q.x,q.z,arcadeTables,t,1.65)
  g.rect(q,0,0,.639,.642,.046)
  for(let p of t.chairs)g.rect(p.q,0,-.017,.443,.465,.039)
 }
}
export function pastryGuests(dine){
 for(const t of tables)for(const {k,q}of t.chairs)if(k)dine(q,k)
}

// The timber brace, carriage bolts, and pergola sit above the line of
// parked cars. The slatted opening lines up with the pair of black doors.
export function openTimbers(q,a,b,d,y,l){
 const x=(a+b)/2,w=b-a,T=0x786a5b
 q.box(x,y-.29,d,w,.299,.259,T,M.PLANK)
 q.box(x,y-.16,d+.068,w,.083,.357,tint(T,.79),M.PLANK)
 q.box(x,y-.304,.107,w,.275,.192,T,M.PLANK)
 q.box(b-1.064,y-.296,d+.136,2.119,.234,.036,tint(T,1.13),M.PLANK)
 for(let i=0;i<=11;i++){
  const u=a+.057+i*(w-.114)/11
  q.beam([u,y-.238,d+.189],[u,y+.152,-.112],.152,.119,0x978a76,M.PLANK)
  if(l)q.box(u,y-.237,d+.193,.153,.157,.018,0x645644,M.PLANK)
 }
 for(let i=0;i<4;i++){
  const z=.528+i*.893
  q.box(x,y+.169-z*.107,z,w,.091,.113,0xb5a890,M.PLANK)
 }
}
export function bakeryPost(f,l,h,bagel,notice){
 const c=bagel?0x918b7d:0xa09686,r=bagel?.126:.144,bolt=0x574f47
 f.box(0,(h+.159)*.5,0,r*2,h-.159,.303,c,M.PLANK,15)
 f.box(0,h-.013,0,1.171,.31,.333,c,M.PLANK)
 if(!l)return
 if(bagel){
  f.box(0,.49,0,.271,.409,.324,0x6c6459,M.METAL,15)
  for(let s of [-1,1]){
   f.beam([s*.019,h-.384,.165],[s*.418,h+.093,.355],.031,.036,c,M.METAL)
   f.box(s*.102,.473,.162,.021,.394,.021,0x514d45,M.METAL)
  }
  for(let y of [.389,.601])f.disk(0,y,.166,.023,.021,bolt,M.METAL,6)
 }
 for(let j of [-1,1])for(let i=0;i<4;i++){
  const x=(.177+i*.106)*j
  f.disk(x,h+.051,.169,.023,.021,bolt,M.METAL,8)
  f.disk(x,h+.051,.172,.016,.017,tint(c,.934),M.METAL,6)
 }
 if(!notice)return
 const q=f.sub(0,.178)
 q.box(0,2.128,0,.297,.513,.019,0xd9d5c7,M.METAL)
 q.front(0,2.127,.011,.29,.497,white,M.MATTE)
 q.front(0,2.321,.013,.29,.11,0x813421,M.MATTE)
 q.front(0,1.935,.013,.29,.114,0xdab151,M.MATTE)
 sign(q,0,2.324,.015,.253,.048,'Town & Country',white,'Serif',570,1)
 for(let [y,h,s]of [[2.213,.068,'30'],[2.153,.041,'Minute Limit'],[2.088,.04,'This Space'],[2.042,.036,'11 am to 2 pm']])
  sign(q,0,y,.014,.219,h,s,0x282126,'Sans',680,2)
 if(l===2)for(let i=0;i<3;i++)q.front(0,1.961-.018*i,.015,.212-i*.038,.006,0x745336,M.MATTE)
}
