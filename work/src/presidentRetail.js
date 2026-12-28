// Side tenants of the former Hotel President. The tall glazed lights
// step back under the clipped transoms in eastPresident.js.
import {M,pi,tint,rng} from './palette.js'
import {glass,glazing,entry} from './display.js'
import {sign} from './atlas.js'
import {swing} from './doors.js'
import {atBarber,at490,height490,width490,stripD} from './presidentRetailPlan.js'
import {equipment490} from './barberFittings.js'
import {corner490,red490,transfer,stripe} from './barberPrint.js'

const charcoal=0x231e1c,walnut=0x513124,bronze=0x865233,brass=0xb2874a
const cream=0xe9ddc6,white=0xfaf2e2,twins=[-1,1]

function shop490(b,l){
 const f=atBarber(b)
 const q=at490(b)
 const width=4.277,depth=8.392
 f.box(0,1.664,-depth-.053,width,3.373,.107,cream,M.STUCCO)
 for(let s of twins){
  const v=f.sub(s*width*.5,-4.284,s*pi/2)
  v.front(0,1.651,-.001,8.237,3.318,cream,M.STUCCO,null,[.669,.686,.861,.893])
  v.box(0,.079,.026,8.226,.154,.052,walnut,M.MAPLE)
  v.box(0,3.089,.034,8.231,.177,.07,white,M.STUCCO)
 }
 f.box(0,3.181,-4.34,width,.118,8.201,cream,M.STUCCO)
 f.box(0,2.985,-.28,width,.618,.207,cream,M.STUCCO)
 f.box(0,-.058,-4.261,width,.113,8.32,0x684a36,M.MAPLE)
 const R=rng(9490)
 const count=l===2?21:8
 for(let i=0;i<count;i++){
  const w=width/count,x=w*(i+.5)-width/2,c=tint(0x966039,R.b(.822,1.131))
  let a=.189
  while(a<depth){
   let d=l===2?Math.min(depth-a,R.b(.817,2.13)):depth-a
   f.flat(x,0,-a-d*.5,w-.004,d-.003,c,M.MAPLE)
   a+=d
  }
 }
 for(let u of [-.961,.961])for(let d of stripD){
  f.box(u,3.072,-d,.287,.112,1.573,0xf3dec2,M.METAL)
  f.box(u,3.002,-d,.226,.056,1.501,0xfffae1,M.GLOW)
  if(l===2){
   for(let s of [-1,0,1])f.box(u+s*.084,2.969,-d,.007,.017,1.492,0xdad3c3,M.METAL)
   for(let s of twins)f.box(u+s*.136,3.061,-d,.017,.06,1.555,0xd6cfc5,M.METAL)
  }
 }
 f.box(-.631,2.646,-.168,2.921,.073,.113,walnut,M.MAPLE)
 q.box(0,2.467,.008,width490+.063,.411,.124,walnut,M.MAPLE)
 q.front(0,2.468,.075,width490-.031,.307,charcoal,M.GLAZE)
 sign(q,0,2.467,.081,.472,.176,'490',cream,'Serif',620,7)
 swing(q,l,null,width490,height490,walnut,brass,1)
 equipment490(f,l)
}

export function barber490(q,l,tilesBelow){
 shop490(q.b,l)
 const left=-2.146,right=.859,width=right-left,x=left+width*.5
 glass(q,x,width,.381,2.829,-.005,.286)
 tilesBelow(q,x,width,.435,l)
 q.box(x,2.742,.036,width,.117,.179,walnut,M.PLANK)
 for(let u of [left+.022,-1.263,right]){
  q.box(u,1.559,.004,u===right?.083:.035,2.363,.101,u===right?walnut:charcoal,M.METAL)
  if(l===2)q.front(u+.006,1.583,.058,.008,2.275,0x756756,M.METAL)
 }
 if(l){
  q.front(.794,1.744,.027,.047,1.774,white,M.SIGN,stripe())
  q.pole(.794,.031,.799,.063,.022,charcoal,M.METAL)
  q.pole(.794,.031,2.628,.052,.017,charcoal,M.METAL)
  // The painted scissor transfer takes up only the larger, inner pane.
  sign(q,-.164,1.754,.019,1.614,1.157,transfer())
  if(l===2){
   q.front(-1.783,2.461,.007,.409,.162,0xebd9b4,M.FABRIC)
   sign(q,-1.783,2.461,.011,.383,.124,'CASH ONLY',0x264773,'Sans',790,1)
   for(let j=0;j<2;j++)q.pole(-1.017+j*.03,-.087,1.917,.736,.004,ivoryCord,M.FABRIC,.004,5)
  }
 }
}
const ivoryCord=0xe7d5b5

// The north frontage was papered across all three lites in the 2024
// photograph. Preserve the bronze transom and a lintel clear of paper.
export function paper480(q,l,tilesBelow){
 const x=.188,w=1.297,d=q.w*.5
 q.front(0,1.541,-.177,q.w,2.85,0x33251d,M.PLANK)
 for(let s of twins){
  const u=(x+s*(d+w*.5))*.5,width=d-w*.5-s*x
  tilesBelow(q,u,width,.451,l)
  glazing(q,u,width,.473,2.822,s<0?2:1,charcoal,l,0,0,.026,.424)
  q.front(u,1.584,-.028,width,2.439,0xd5d5ce,M.FABRIC)
  if(l){
   q.front(u,2.8,-.017,width,.032,0xd1bf9d,M.MATTE)
   for(let i of twins){
    const a=u+i*(width/2-.044)
    q.front(a,1.627,-.013,.018,2.341,0xc3beb3,M.FABRIC)
    q.box(a,2.799,.044,.019,.052,.031,steelClip,M.METAL)
   }
   if(s<0){
    q.front(-.636,2.232,-.007,.065,.266,white,M.FABRIC)
    q.front(-.627,2.296,-.004,.037,.121,0xd4cfc3,M.FABRIC)
   }
  }
 }
 const t=q.sub(x,.029)
 t.front(0,1.307,-.044,w,2.242,0xc8c9bf,M.FABRIC)
 entry(t,0,0,w,2.836,bronze,l,'480',false,2.377)
 for(let u of [-.556,.557])t.box(u,1.287,.048,.064,2.076,.073,walnut,M.PLANK)
 for(let y of [.39,1.094,2.233])t.box(0,y,.079,1.145,.053,.076,bronze,M.MAPLE)
}
const steelClip=0x817870

export function covered(q,l,j){
 const w=q.w,a=j===2?2.231:1.177,d=(w-a)*.5
 q.front(0,1.532,-.095,w,2.738,0x423332,M.FABRIC)
 for(let s of twins){
  let u=s*(a+d)*.5
  const day=j!==1
  q.front(u,1.532,-.062,d,2.739,s<0?0x211c20:0xa12425,M.FABRIC)
  if(l){
   q.front(u,1.551,-.047,d-.041,2.491,white,M.SIGN,s<0?corner490(day):red490(day))
   if(s<0)q.front(u,.325,-.044,d-.013,.04,0x2c2420,M.FABRIC)
  }
  glazing(q,u,d,.163,2.834,1,bronze,l,-.023,0,.037,.277)
 }
 q.front(0,1.516,-.037,a,2.708,0x961f29,M.FABRIC)
 entry(q,0,0,a,2.836,bronze,l,'',j===2,2.384)
 if(l){
  const mid=j===2?[-.528,.528]:[0]
  for(let u of mid){
   q.front(u,1.721,.017,.481,.414,0xecd7b5,M.FABRIC)
   sign(q,u,1.754,.021,.389,.162,'GRADUATE',0x74262a,'Serif',710,2)
   sign(q,u,1.637,.021,.292,.093,'PALO ALTO',0x74262a,'Sans',650,3)
   sign(q,u,1.293,.027,.651,.169,'Lou & Herbert’s',0xf1d6a4,'Script',400,1)
   q.front(u,1.154,.016,.443,.015,0xd8b07f,M.METAL)
  }
 }
}
