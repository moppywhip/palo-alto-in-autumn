import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {glazing,glass,tablet} from '../display.js'
import {along} from './axis.js'
import {openPair,letters,rail,wall,slab,span,milk,black,glow,chrome} from './shopfront.js'
import {casework,desk,runway,rounded} from './retail.js'
import {leafPot,gold,ring,caseRow,portrait,tray} from './salon.js'
import {necklace} from './merch.js'
import {east,eA,sA} from './gardenPlan.js'
import {side} from './porticoPlan.js'
import {fasciaY} from './gardenShell.js'

const parchment=0xe4d9c7,flax=0xd9bd9c,paper=0xf7f2e8,chalk=0xf4eee7,teak=0x926e54,ink=0x252224
function pane(q,l,a,b,sill,h,n=2){
 wall(q,a,b,0,sill,chalk,M.TRAVERTINE,.316,.098)
 glazing(q,(a+b)*.5,b-a,sill,h,n,flax,l,-.117,0,.03,.314)
 rail(q,a,b,sill,.302,.078,0xd3cbc2,-.004,M.TRAVERTINE)
}
function front(q,l,{w,d,p,door}){
 const a=door-1.07,b=door+1.07,h=3.437
 wall(q,0,.284,0,h,parchment,M.TRAVERTINE,.263,.041)
 pane(q,l,.284,a,.217,h,2)
 pane(q,l,b,w-.218,.217,h,2)
 openPair(q,door,-.144,2.132,h,flax,l,{silver:gold,brassKick:true})
 wall(q,0,w,h,fasciaY-h,chalk,M.TRAVERTINE,.439,.185)
 q.box(w-.108,h*.5,-.087,.238,h,.361,parchment,M.TRAVERTINE)
 letters(q,w*.5,4.227,.269,3.115,.577,'MEJURI',black,'Sans',653,11,false)
 const e=q.sub(w,0,eA-sA)
 wall(e,0,side,h,fasciaY-h,chalk,M.TRAVERTINE,.434,.171)
 for(let [x,X]of [[0,.332],[4.291,4.79],[8.871,side]])wall(e,x,X,0,h,chalk,M.TRAVERTINE,.292,.051)
 for(let [x,X]of [[.332,4.291],[4.79,8.871]]){
  pane(e,l,x,X,.369,h,2)
  const d=e.sub((x+X)*.5,-.931)
  casework(d,2.241,.67,.558,chalk,M.MAPLE,paper)
  if(l)caseRow(d.sub(0,.027,0,.674),1.985,l,paper)
 }
 letters(e,4.526,4.224,.241,3.123,.582,'MEJURI',black,'Sans',647,11,false)
 if(l){
  const photo=e.sub(10.854,.107)
  photo.box(0,1.987,.018,2.361,3.072,.081,teak,M.METAL)
  photo.front(0,1.981,.071,2.268,2.989,0xfaf0dc,M.POSTER,portrait(4))
  for(let i=0;i<13;i++)e.box(.523+i*.947,5.103,.211,.017,1.571,.024,0xd6cdbd,M.STONE,1)
 }
 // The back edge of the sales room is wider than its street edge.
 // Carry the sloping end all the way to the return on the east.
 const r=p[1][0]
 q.box(.068,2.032,-d*.5,.136,4.064,d-.057,paper,M.STUCCO,15)
 q.box(r*.5,2.032,.061-d,r,4.064,.122,paper,M.STUCCO,15)
 slab(q,p,4.076,.104,parchment,M.MATTE,paper,paper)
}
function brassWave(q,l,w){
 const h=2.308,T=.151
 for(let x of [-w*.448,0,w*.448]){
  q.pole(x,0,h+.159,4.061-h-.159,.009,0xc0b8a5,M.METAL,.008,5)
 }
 q.pipe([-w*.5,h+.157,0],[w*.5,h+.157,0],.018,gold,M.METAL,.019,8)
 const n=l===2?75:42
 const at=a=>[w*(a-.5)+.387*sin(TAU*a*3),h-.266*cos(TAU*a*3.5),.061*cos(TAU*a*3)]
 let prev=at(0)
 for(let i=1;i<=n;i++){
  let p=at(i/n)
  q.pipe(prev,p,.021,paper,M.GLOW,.021,l===2?6:4,false)
  prev=p
 }
}
function stool(q,l){
 const c=0x282422
 q.pole(0,0,.711,.084,.197,c,M.FABRIC,.205,12)
 for(let s of [-1,1])for(let v of [-1,1]){
  q.pipe([s*.18,.015,v*.174],[s*.129,.731,v*.129],.014,c,M.METAL,.014,5)
 }
 for(let s of [-1,1]){
  q.box(0,.218,s*.151,.324,.022,.022,c,M.METAL)
  q.box(s*.153,.212,0,.025,.024,.324,c,M.METAL)
 }
}
function art(q,l){
 q.box(0,1.266,.084,6.853,.043,.164,flax,M.MAPLE)
 let P=rng(7608)
 for(let i=0;i<7;i++){
  const x=.911*(i-3)
  const h=[1.269,.952,1.527,1.318,1.158,1.438,1.134][i]
  const f=q.sub(x,.059+.012*(i%2),0,1.289+h*.5)
  f.box(0,0,0,.861,h,.059,gold,M.CHROME)
  if(i%2===0)f.front(0,0,.037,.809,h-.041,0xffffff,M.POSTER,portrait((i+1)%5+4))
  else{
   f.front(0,0,.037,.811,h-.038,0xfff5de,M.MATTE)
   ring(f,0,-.086,.071,.279,gold,M.CHROME,.022,22)
   if(i===3)ring(f,-.016,.158,.081,.227,ink,M.METAL,.021,20)
   f.box(.221,.125,.106,.062,.119,.05,gold,M.METAL)
  }
 }
}
function highBar(q,l){
 const w=5.281
 q.box(0,.513,0,w-.052,1.026,.481,paper,M.MATTE)
 q.box(0,1.05,.081,w,.074,.789,chalk,M.MAPLE)
 q.box(0,.157,.441,w,.027,.028,paper,M.METAL)
 for(let i=-1;i<=1;i++)q.box(i*2.428,.157,.339,.019,.021,.217,paper,M.METAL)
 for(let i=0;i<4;i++){
  const f=q.sub((i-1.5)*1.219,.044,0,1.089)
  if(i%2){
   tray(f.sub(0,.149),1.061,l,paper,1)
   tray(f.sub(0,-.167),1.067,l,paper)
  }else{
   for(let j=-1;j<=1;j++){
    let t=f.sub(j*.316,-.111)
    t.pole(0,0,0,.193-.081*j,.094,paper,M.MATTE,.094,10)
    if(l===2)ring(t,0,.229-.081*j,0,.061,gold)
   }
   tray(f.sub(0,.197),1.059,l,milk)
  }
 }
 for(let x of [-1.916,-1.274])stool(q.sub(x,.84),l)
 brassWave(q,l,5.019)
}
export const mejuri={
 width:2.106,sides:1,floor:0xcbbfae,tile:M.TERRAZZO,
 fixtures:[
  [1.437,-.973,1.821,.728],[5.899,-.937,1.482,.717],
  [1.303,-6.489,.827,5.287],[2.179,-4.89,.399,1.173],
  [4.198,-6.383,1.198,2.467],[4.469,-10.888,2.286,.714],
  [.717,-10.949,.928,1.358],[6.659,-10.821,.812,1.261],
 ],
 bulbs:[[3.392,-1.623,3.721,1.091],[2.648,-5.379,3.916,1.072],[5.088,-7.739,3.676,.849],[4.487,-10.896,3.893,.938]],
 guests:[[4.886,-11.871,1.408,23,0x41342b],[5.688,-5.212,2.977,29,ink],[2.194,-8.013,pi*.963,32,0x936e4e]],
 extra(plan,s){
  plan.nav.push(g=>{
   const q=s.f(null),e=east(null)
   span(g,q,0,s.p[1][0],-s.d+.048)
   span(g,e,0,side,-.069)
   for(let x of [2.311,6.831])g.rect(e,x,-.931,2.257,.577)
  })
 },
 draw(q,l,s){
  front(q,l,s)
  if(!l)return
  let start=q.sub(1.437,-.973)
  casework(start,1.821,.679,.711,paper,M.MAPLE,paper)
  leafPot(start.sub(-.355,0,0,.684),l,.705,0xbd916e)
  necklace(start.sub(.253,0,0,.683),paper,l,1.283)
  casework(q.sub(5.899,-.937),1.482,.717,.717,paper,M.MAPLE,paper)
  caseRow(q.sub(5.899,-.937,0,.721),1.381,l,milk)
  art(q.sub(.162,-6.489,-pi/2),l)
  highBar(q.sub(1.303,-6.489,-pi/2),l)
  let circle=q.sub(4.198,-6.383)
  rounded(circle,.011,.782,1.076,2.414,.408,paper,M.MATTE)
  rounded(circle,.801,.061,1.209,2.464,.447,flax,M.TRAVERTINE)
  for(let t of [-1,1])caseRow(circle.sub(.213*t,0,-t*pi/2,.867),2.05,l,paper)
  desk(q.sub(4.469,-10.888),l,2.286,.714,paper,M.MATTE,chalk)
  leafPot(q.sub(.717,-10.949),l,1.616,0xb98657)
  leafPot(q.sub(6.659,-10.821),l,1.422,0xe1cbbc)
  runway(q,l,3.893,-1.943,3.893,-11.859,4.02,7,black)
  runway(q,l,6.741,-1.41,7.509,-11.196,4.02,7,black)
  const end=q.sub(4.469,.144-s.d)
  letters(end,0,2.201,.031,2.186,.479,'MEJURI',0xb0a593,'Sans',642,13,false)
  end.box(-2.882,1.129,.045,1.043,2.277,.069,parchment,M.STUCCO)
  end.box(-2.502,.939,.105,.157,.038,.063,gold,M.METAL)
 }
}
