// The public entry is on the return of the breezeway. The small
// arched returns door faces the ramp. The office and side exit stay
// closed, with their glazed upper panels and brass panic bars in view.
import {M,pi} from './palette.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {wall} from './calAshPlan.js'
import {floor,doorX,doorZ,doorWidth,doorWall,deckY,west,across}
 from './calWellesleyLibraryPlan.js'
import {bronze,cream,shell,fan,mass,eave,white} from './calWellesleyLibraryCasements.js'

const oak=0x563e2f,paint=0x382e27,brass=0xc39153
const doorH=2.133
function leaf(r,l,w,pull=false){
 const t=.069,h=doorH
 r.box(0,.471,0,w,.942,.061,oak,M.PLANK,3)
 r.box(0,h-.067,0,w,.134,.064,oak,M.PLANK,51)
 for(let s of [-1,1])r.box(s*(w-t)/2,h/2,0,t,h,.081,paint,M.PLANK,15)
 glass(r,0,w-2*t,.923,h-.122,0,.324)
 if(!l)return
 for(let i=1;i<5;i++)r.front(w*(i/5-.5),.471,.032,.012,.857,paint,M.MATTE)
 for(let s of [-1,1])r.box(s*w*.331,.937,-.066,.026,.118,.081,brass,M.METAL)
 r.box(0,.932,-.118,.79*w,.037,.049,brass,M.METAL)
 if(pull){
  const x=w*.342*(pull===1?1:-1)
  r.box(x,1.055,.047,.102,.314,.025,bronze,M.METAL)
  r.pole(x,.124,.968,.229,.016,brass,M.METAL)
  for(let y of [.975,1.188])r.pipe([x,y,.054],[x,y,.126],.015,brass,M.METAL)
 }
}
export function sideExit(q,l,w=1.083){
 const t=q.sub(0,shell*.5,0,floor)
 leaf(t,l,w-.081,2)
 for(let s of [-1,1])t.box(s*w/2,doorH/2,0,.084,doorH,.215,paint,M.PLANK,15)
 t.box(0,doorH+.035,0,w+.085,.08,.213,paint,M.PLANK,51)
 if(l){
  t.flat(0,.009,-.584,w+.101,.891,0x354044,M.FABRIC)
  const exit=t.sub(0,-shell*.5-.044,pi)
  exit.box(0,2.341,0,.412,.159,.085,0xf2ece6,M.METAL)
  sign(exit,0,2.341,.05,.266,.093,'EXIT',0x30673b,'Narrow',780,3)
 }
}
function main(q,l,g){
 const f=q.sub(doorWall,doorZ,pi/2),w=doorWidth,a=w/2
 const left=.399-doorZ,right=across+.152-doorZ,H=doorH+floor
 if(g){
  wall(g,f,left,0,-a,0,.114)
  wall(g,f,a,0,right,0,.114)
  for(let s of [-1,1])wall(g,f,s*a,.02,s*a,.932,.091)
  return
 }
 mass(f,left,-a,.065,eave,4)
 mass(f,a,right,.065,eave,8)
 mass(f,-a,a,H,eave,32)
 for(let s of [-1,1]){
  f.box(s*a,.5*(floor+H),.111,.082,doorH,.199,paint,M.PLANK,15)
  const pivot=f.sub(s*(a-.023),.552,pi*.5*s,floor+.006)
  leaf(pivot,l,.841,s)
 }
 f.box(0,H,.087,w,.095,.188,paint,M.PLANK,51)
 if(!l)return
 f.flat(0,floor+.008,-.793,1.524,.971,0x34514f,M.FABRIC)
 f.flat(0,deckY+.009,.682,1.286,.814,0x767578,M.FABRIC)
 f.box(0,floor-.008,.041,w+.078,.022,.237,0xad9c7d,M.METAL,31)
 for(let s of [-1,1]){
  f.box(s*.974,floor+.943,.204,.117,.163,.029,bronze,M.METAL)
  f.front(s*.974,floor+.943,.221,.088,.099,0xc1b896,M.CHROME)
 }
 sign(f,0,H+.222,shell+.008,1.29,.092,'COLLEGE TERRACE LIBRARY',0x594531,'Serif',700,1)
 const r=f.sub(0,-.01,pi)
 r.box(0,H+.144,-.024,.359,.125,.101,0xf6eee4,M.METAL)
 sign(r,0,H+.143,.031,.234,.076,'EXIT',0x17583d,'Narrow',680,4)
}
function label(q,l,x,y,w,text){
 q.box(x,y,.024,w,.118,.055,0xeee0bf,M.METAL)
 if(l)sign(q,x,y,.058,w-.028,.074,text,0x493728,'Narrow',790,1)
}
function closed(q,l,x,arched=false,w=.91){
 const r=q.sub(x,.006,0,deckY)
 r.box(0,1.051,.028,w,2.101,.07,oak,M.PLANK,31)
 if(arched){
  r.box(0,1.046,.034,w-.086,2.089,.073,0x49372a,M.PLANK,31)
  if(l)for(let i=0;i<13;i++){
   const a=i*pi/13,b=(i+1)*pi/13
   const at=a=>r.p(w*.5*Math.cos(a),2.082+w*.5*Math.sin(a),.076)
   r.b.tri(r.p(0,2.082,.076),at(a),at(b),oak,M.PLANK)
  }
  r.box(0,1.326,.092,.592,.345,.025,0xcfbea9,M.METAL)
  r.front(0,1.361,.11,.42,.094,paint,M.MATTE)
  if(l)sign(r,0,1.216,.109,.433,.052,'BOOK RETURN',0x884333,'Sans',750,2)
 }else{
  r.front(0,1.553,.066,w-.179,.942,0x495250,M.GLASS)
  r.box(-w*.358,1.001,.113,.048,.187,.068,brass,M.METAL,31)
 }
}
function scroll(q,l,x,y){
 const r=q.sub(x,shell+.006,0,y)
 r.front(0,0,0,.292,.267,cream,M.STUCCO)
 if(!l)return
 for(let i=0;i<4;i++){
  const s=r.sub(0,.014)
  const a=i*pi*.5,at=(dx,dy,d)=>s.p(dx*Math.cos(a)-dy*Math.sin(a),dx*Math.sin(a)+dy*Math.cos(a),d)
  s.b.tri(at(-.047,.061,0),at(.044,.061,0),at(0,.129,.023),0xf4e7c4,M.STUCCO)
 }
 r.ball(0,0,.036,.05,0xbc8860,M.STUCCO,.049,.024,7)
}
export function porch(q,l,g){
 const z=across,stair=-9.761,span=1.798,walk=1.906
 const archLeft=stair-span/2,archRight=stair+span/2
 const start=doorX-walk*.5,end=doorX+walk*.5
 const r=q.sub(0,z)
 if(g){
  wall(g,r,west,0,archLeft,0,.149)
  wall(g,r,archRight,0,start,0,.154)
  wall(g,r,end,0,-3.491,0,.182)
  wall(g,q,west,.388,west,across,.161)
  wall(g,q,west,.41,-3.464,.41,.148)
  main(q,l,g)
  return
 }
 mass(r,west,archLeft,.058,eave,4)
 mass(r,archRight,start,.071,eave,12)
 mass(r,end,-3.496,.051,eave,8)
 for(let [x,w]of [[stair,span],[doorX,walk]]){
  fan(r.sub(x,0),l,w,2.382,.861,eave,false)
 }
 for(let x of [west+.266,(archRight+start)/2,end+.254])scroll(r,l,x,2.417)
 mass(q.sub(0,.397),west,-3.494,.061,eave)
 mass(q.sub(west,0,-pi/2),-across,-.39,.049,eave,4)
 main(q,l)
 const b=q.sub(0,.601)
 closed(b,l,doorX-.209,true,.842)
 closed(b,l,stair-.412)
 label(b,l,stair+.412,1.929,.408,'RESTROOMS')
 if(l){
  // A high white plaster return under the clay edge. The hall doors
  // stay clear of the turn from both approaches.
  q.box(-8.522,3.624,1.817,5.61,.11,2.876,white,M.STUCCO,32)
  q.box(-8.592,3.479,2.963,5.025,.12,.124,cream,M.STUCCO,47)
  for(let x of [doorX,stair]){
   q.pole(x,1.835,3.496,.082,.127,bronze,M.METAL)
   q.ball(x,3.491,1.835,.133,0xffe6b3,M.GLOW,.087,.133,8)
  }
 }
}
