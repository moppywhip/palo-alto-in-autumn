// Finishes, seating, hand-made pearl station, tea urns and counter
// equipment. Product colors are independent of the order screen art.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {silver,iron} from './millwork.js'
import {sunAt,teaRegister,teaTables,teaBar} from './university436Plan.js'
import {sunLogo,teaMenu} from './varsityDessertArt.js'

const milk=0xf7eddb,oak=0xb28454,dark=0x342924,black=0x272221
const red=0xbc3e32,ceramic=M.GLAZE,metal=M.METAL,wood=M.PLANK
const sides=[-1,1]
function coldTea(q,l,index,empty=false){
 const colors=[0xd48c43,0x884f34,0xd19693,0x9fba73,0xe7b97a,0xe0a947]
 const pearls=[0x4d2826,0x502927,0x9a3632,0x381e18,0x693527,0xcf572b]
 const i=index%6,c=colors[i],n=l===2?10:7,h=.158
 q.pole(0,0,.004,.15,.037,c,ceramic,.046,n)
 q.pole(0,0,.011,.042,.038,tint(pearls[i],1.375),ceramic,.041,n)
 q.pole(0,0,.102,.042,.044,tint(c,1.19),ceramic,.046,n)
 q.pole(0,0,.151,.006,.047,milk,metal,.048,n)
 q.pole(0,0,h,.002,.048,empty?milk:red,ceramic,.046,n)
 if(!empty)q.pipe([0,h,0],[.014,.24,.015],.007,i%2?0xb62835:milk,metal,.007,5)
 if(l===2){
  for(let j=0;j<11;j++){
   const a=j*TAU/11
   q.ball(.035*cos(a),.02+.007*(j%4),.035*sin(a),.007,pearls[i],ceramic,.008,.007,4)
  }
  for(let a of [0,pi]){
   const f=q.sub(0,0,a)
   f.disk(0,.082,.043,.022,.022,milk)
   sign(f,0,.084,.044,.036,.017,sunLogo(),dark)
   sign(f,0,.071,.044,.027,.006,'Mr. Sun',dark)
  }
 }
}
function furniture(b,l){
 const table=.765
 teaTables(b,(q,w,h,i)=>{
  const y=table+h,plank=i>1
  if(plank){
   q.box(0,y-.043,0,w,.059,.728,oak,wood)
   q.box(0,y-.009,0,w+.023,.018,.739,tint(oak,1.141),wood)
   for(let s of sides){
    for(let t of sides)q.box(s*(w/2-.149),y*.49-.022,t*.269,.047,y-.065,.049,black,metal)
    q.box(s*(w/2-.149),.172,0,.042,.039,.537,black,metal)
    q.box(0,y-.09,s*.266,w-.227,.066,.029,black,metal)
   }
   if(l){
    q.box(.082,y+.061,-.021,.19,.117,.119,0x392a25,wood)
    q.box(.082,y+.128,-.021,.149,.021,.09,milk,M.FABRIC)
    q.box(.062,y+.143,-.021,.09,.031,.011,0xfff8ee,M.FABRIC)
   }
  }else{
   q.pole(0,0,.013,.024,.226,black,metal,.203,12)
   q.pole(0,0,.034,y-.069,.061,iron,metal,.051,9)
   q.pole(0,0,y-.045,.036,w/2,dark,wood,w/2,l===2?18:12)
   q.pole(0,0,y-.013,.013,w*.496,tint(oak,.949),wood,w*.495,l===2?18:12)
  }
 },(q,k,type,i,j,h)=>{
  const y=.46+h,tall=type==='stool'
  q.box(0,y-.026,0,.419,.062,.374,tall?oak:0x544338,tall?wood:M.FABRIC)
  for(let s of sides){
   q.pipe([s*.195,.008,.173],[s*.171,y-.042,.129],.017,black,metal)
   q.pipe([s*.205,.008,-.162],[s*.163,y-.033,-.139],.017,black,metal)
   q.pipe([s*.168,y-.074,-.146],[s*.186,y+.357,-.217],.019,black,metal)
   if(l)q.pipe([s*.182,.19,-.158],[s*.18,.19,.147],.011,iron,metal)
  }
  q.box(0,y+.307,-.218,.421,.121,.038,tall?oak:dark,wood)
  if(l){
   for(let i=0;i<3;i++)q.box(0,y+.098+i*.047,-.198,.382,.018,.026,iron,metal)
   if(k){
    coldTea(q.sub(j%2?.14:-.092,.458,j*.771,table+h),l,i*2+j)
    if((i+j)%2===0){
     const v=q.sub(j%2?-.112:.126,.489,j*.513,table+h)
     v.box(0,.006,0,.074,.013,.149,i===2?0xad5646:dark,metal)
     v.flat(0,.014,0,.067,.141,i===2?0x36454a:0x665555,M.GLAZE)
    }
   }
  }
  if(tall)q.pipe([-.199,h-.089,.268],[.199,h-.089,.268],.015,silver,metal)
 })
}

function register(q,l,order=false){
 const gray=order?black:silver
 q.box(0,.017,0,.273,.022,.201,gray,metal)
 q.box(0,.147,0,.081,.272,.065,gray,metal)
 const panel=q.sub(0,.013,0,.093)
 const plane=(x,y,d)=>panel.p(x,y,.161-.367*y+d)
 const a=order?.158:.193,h=order?.473:.293
 panel.b.quad(plane(-a,0,0),plane(a,0,0),plane(a,h,0),plane(-a,h,0),black,metal)
 panel.b.quad(plane(a,0,-.036),plane(-a,0,-.036),plane(-a,h,-.036),plane(a,h,-.036),gray,metal)
 for(let s of sides)panel.beam([s*a,0,.147],[s*a,h,.147-.367*h],.022,.044,gray,metal)
 for(let y of [0,h])panel.box(0,y,.147-.367*y,a*2,.017,.038,gray,metal)
 const active=(x1,y1,x2,y2,c,m,uv)=>panel.b.quad(
  plane(x1,y1,.004),plane(x2,y1,.004),plane(x2,y2,.004),plane(x1,y2,.004),c,m,null,uv)
 if(order){
  active(.013-a,.015,a-.013,h-.013,milk,M.LIT,teaMenu(1))
  q.box(0,h+.177,-.013,.381,.127,.021,0x7a3d32)
  sign(q,0,h+.177,.004,.318,.089,'ORDER',milk,'Sans',800,8)
 }else{
  active(.013-a,.015,a-.013,h-.013,0x517f89,M.GLOW)
  if(l)for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){
   const y=.032+j*.045,x=i*.064
   panel.b.quad(plane(x-.031,y,.013),plane(x+.031,y,.013),plane(x+.031,y+.039,.013),plane(x-.031,y+.039,.013),j===0?oak:milk,M.GLOW)
  }
 }
}
function pearlTools(q,l){
 const t=q.sub(0,-.334)
 t.box(.008,.048,0,.648,.089,.483,silver,metal)
 t.box(-.192,.354,-.007,.157,.585,.376,milk,metal)
 t.box(.063,.458,-.014,.363,.301,.346,0xd6d6ca,metal)
 t.pole(.063,-.019,.602,.193,.079,silver,M.CHROME,.142,12)
 t.pole(.063,-.019,.783,.011,.13,0xf2d49f,M.STUCCO,.126,11)
 t.box(.063,.231,-.019,.253,.142,.243,0xb7b1a3,metal)
 t.pole(.067,.019,.076,.086,.169,0xa5a6a4,M.CHROME,.186,l===2?14:8)
 t.pole(.067,.019,.159,.005,.175,0xf1d293,M.STUCCO,.175,10)
 for(let y of [.361,.552])for(let x of [-.192,-.006,.162])t.disk(x,y,.193,.015,.015,iron,metal,7)
 t.box(.044,.468,.171,.287,.092,.026,dark,metal)
 t.front(-.014,.471,.185,.126,.062,0x77ac9e,M.GLOW)
 for(let x of [.101,.147])t.pole(x,.188,.443,.047,.018,x>.13?red:milk,ceramic)
 if(l<1)return
 const r=rng(4627)
 for(let j=0;j<(l===2?47:11);j++){
  const radius=r.b(.03,.162),a=j*2.4
  t.ball(.067+radius*cos(a),.169,.019+radius*sin(a),r.b(.0085,.0123),r.pick([0xe3b071,0xffdd95,0xe3c296]),M.STUCCO,.011,.01,4)
 }
 // Cutting mat with strings of formed pearls and dough scraper.
 const p=q.sub(.708,-.311,.077)
 p.box(.022,.023,0,.548,.041,.373,oak,wood)
 for(let j=0;j<5;j++){
  const z=j*.049-.091
  if(j<2)p.pipe([-.171,.061,z],[.178,.056,z+.017],.013,0xf3d597,ceramic,.012,6)
  else for(let i=0;i<10;i++)p.ball(-.227+i*.042+r.b(.002,.009),.055,z+r.b(-.009,.009),r.b(.011,.013),tint(0xe3b985,r.b(.913,1.003)),M.STUCCO,.012,.013,4)
 }
 p.box(.221,.061,.013,.128,.017,.244,silver,metal)
 p.box(.266,.073,.013,.051,.04,.266,dark,metal)
}
function workSide(f,l){
 const [x1,d1,x2,D]=teaBar
 const w=x2-x1,d=D-d1,center=(x1+x2)/2,m=(d1+D)/2,y=1.044
 // Three-sided back counter and the customer-facing oak return.
 const face=f.sub(x1,-m,pi/2)
 const clean=f.sub(x2,-m,pi/2)
 const front=f.sub(center,-d1)
 for(let [q,u,h,k]of [[face,d,.683,1],[front,w,.652,0]]){
  q.box(0,.514-k*.002,-h/2,u,.926,h-.073,0xaf845c,wood)
  q.box(0,.987-k*.004,-h*.5,u+.066,.114,h+.039,0x59412c,wood)
  q.box(0,1.028-k*.005,-h*.5,u+.037,.036,h+.076,0x45372f,ceramic)
  q.box(0,.069-k*.005,-h*.5,u-.068,.118,h-.134,dark,metal)
  q.box(0,.776,.001,u-.061,.056,.045,oak,wood)
  if(l){
   const n=k?34:12
   for(let i=0;i<n;i++){
    const x=u*((.5+i)/n-.5)
    q.box(x,.445,-.028,u/n-.01,.65,.078,tint(oak,1.05+.053*cos(2*i)),wood)
    q.box(x,.856,-.014,u/n-.038,.124,.052,tint(dark,1.2),wood)
   }
  }
 }
 clean.box(0,.452,.381,d-.869,.808,.656,0xe2d9c8,metal)
 clean.box(0,.898,.391,d-.829,.106,.709,0xb6a693,ceramic)
 clean.front(0,1.569,.061,d-.851,1.287,0xeadac6,ceramic)
 if(l){
  for(let j=0;j<7;j++){
   const y=.969+j*.161
   clean.front(0,y,.062,d-.852,.006,0xb9a590)
   for(let k=-12;k<=12;k++)clean.front(.32*k+(j%2?.155:0),y+.08,.063,.006,.159,0xb9a590)
  }
  clean.box(1.115,1.644,.289,3.477,.052,.502,oak,wood)
  for(let i=0;i<12;i++){
   const x=-.338+i*.269
   const c=[0x41342b,0xad7959,0x836238,0x765242][i%4]
   clean.pole(x,.237,1.671,.217,.079,c,ceramic,.094,10)
   clean.pole(x,.237,1.884,.035,.094,silver,metal,.093,10)
   clean.front(x,1.774,.333,.087,.072,milk)
   sign(clean,x,1.781,.335,.059,.032,sunLogo(),dark)
  }
 }
 for(let i=0;i<9;i++){
  const x=(d-.861)*((i+.5)/9-.5)
  clean.box(x,.431,.713,.835,.81,.028,0xefe2d1,M.STUCCO)
  clean.box(x,.747,.755,.294,.022,.04,silver,metal)
 }
 clean.box(0,2.436,.43,d+.065,.293,.906,0xd3b695,wood)
 clean.box(0,2.363,.457,d+.023,.07,.911,0xfff1da,metal)
 for(let y of [2.98,3.131])clean.box(0,y,1.203,d+.015,.065,2.407,0xefe1cb,M.STUCCO)
 for(let i=0;i<4;i++){
  const x=(1.5-i)*1.248
  clean.box(x,2.487,1.296,1.218,.917,.087,dark,metal)
  sign(clean,x,2.487,1.349,1.17,.864,teaMenu(i),0xfff4d0,'Sans',600,0,true)
  for(let s of sides)clean.pole(x+s*.36,1.286,2.931,.192,.009,silver,metal)
 }
 const q=teaRegister(f).sub(0,0,0,y)
 register(q,l,true)
 register(q.sub(.96,0,pi),l)
 q.box(.522,.106,.149,.211,.213,.183,0xa16040,wood)
 q.box(.522,.218,.149,.184,.071,.091,0xf1e4cd,M.FABRIC)
 if(l)for(let i=0;i<3;i++)coldTea(q.sub(1.482+.194*i,.044,0,0),l,i+1,true)
 const tools=face.sub(1.281,0,0,y)
 pearlTools(tools,l)
 if(l){
  const caddy=face.sub(-.062,0,0,y)
  for(let i=0;i<6;i++){
   const q=caddy.sub(-i*.298,-.263)
   q.pole(0,0,0,.223,.112,[0x76432c,0xaa6652,0x793b28,0xc28353,0x894d2b,0x788047][i],ceramic,.114,10)
   q.pole(0,0,.22,.036,.118,silver,metal,.106,9)
   q.pole(0,0,.253,.047,.021,iron,metal)
   q.front(0,.115,.116,.122,.056,milk)
   sign(q,0,.117,.119,.103,.047,['紅茶','草莓','珍珠','芒果','焦糖','抹茶'][i],dark,'Sans',700)
  }
  for(let x of [-2.761,-2.199,2.952,3.447]){
   const p=clean.sub(x,.392,0,.954)
   p.pole(0,0,.019,.376,.138,black,metal,.144,12)
   p.pole(0,0,.384,.494,.211,silver,metal,.211,12)
   p.pole(0,0,.867,.119,.222,iron,metal,.204,11)
   p.box(0,.434,.229,.046,.046,.091,silver,metal)
   p.pole(0,.264,.361,.209,.021,black,metal)
   p.front(0,.637,.212,.209,.048,dark)
   for(let s of sides)p.box(.229*s,.797,.018,.044,.145,.041,black,metal)
  }
  for(let i=0;i<4;i++){
   const x=-1.609+i*.483
   const p=clean.sub(x,.39,0,.953)
   p.box(0,.113,0,.243,.224,.311,0x37312d,metal)
   p.front(0,.124,.157,.151,.052,0x606d72,M.GLOW)
   p.pole(0,0,.216,.316,.086,[0xd8cec1,0xa98c62,0xb75e49,0xd5b976][i],ceramic,.112,8)
   p.pole(0,0,.531,.042,.121,dark,metal,.123,8)
   p.pole(.133,0,.248,.249,.013,black,metal)
  }
 }
 const guard=face.sub(.493,-.047)
 glass(guard,0,5.142,y,1.609,0,.148)
 guard.box(0,1.609,.001,5.205,.024,.023,0x957556,metal)
 for(let s of [-1,0,1])guard.box(s*2.516,1.239,.007,.028,.755,.036,0x997951,metal)
 sign(face,-.839,.473,.042,1.478,.282,'HANDCRAFTED',milk,'Sans',800,3)
 sign(front,.411,.474,.057,1.021,.241,'Mr. Sun',dark,'Sans',900,-4)
 sign(front,-.529,.476,.058,.641,.295,sunLogo(),dark)
}
export function teaCounter(b,l){
 furniture(b,l)
 workSide(sunAt(b),l)
}
