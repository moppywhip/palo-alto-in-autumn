// Market frontage. Local +x runs from the garage to Oxford. The two
// rows of windows are interrupted at the tower on the street corner.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {wall} from './calAshPlan.js'
import {span,facet} from './willowApproachCraft.js'
import {glazing,glass} from './display.js'
import {marketFrame,doorGap} from './calOxfordMarketPlan.js'
import {wrap,raisedWord,topPanel} from './calOxfordMarketPrint.js'
import {fullWall,reveal} from './calOxfordTerraceGlass.js'
import {gray,black,bronze,nickel,white,steel} from './calOxfordTerracePlan.js'

export const casing=0x8d8075,upper=0xdfd5c6
export function towerBlock(f,l){
 const p=f.sub(15.319,.446,-.126)
 const h=13.085,w=.814,d=.878
 p.box(0,5.061,0,w,10.036,d,upper,M.STUCCO,15)
 const corners=[[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]]
 for(let i=0;i<4;i++){
  const n=(i+1)%4,a=corners[i],b=corners[n]
  const elem=(a,y)=>p.p(a[0],y,a[1])
  const y=j=>j===0||j===3?h:h-1.032
  p.b.quad(elem(a,10.079),elem(b,10.079),elem(b,y(n)),elem(a,y(i)),i%2?0xeae0cc:upper,M.STUCCO)
 }
 facet(p,corners.flat(),x=>h-.516-x*1.032/w,0xb4a281,M.STONE)
 if(l)for(let j=0;j<18;j++){
  const r=p.sub(0,0,0,.683+j*.658)
  r.box(0,0,0,w+.017,.016,d+.018,0xc1ae9d,M.STUCCO,15)
 }
 for(let j=0;j<2;j++){
  const q=j?p.sub(.011,-2.771,-pi/2+.087):p.sub(-1.831,-.06)
  q.box(0,8.039,0,3.553,.829,.942,upper,M.STUCCO,47)
  q.box(0,8.874,0,3.584,.843,.954,upper,M.STUCCO,31)
  if(l)for(let y of [7.917,8.694])q.front(0,y,.482,3.529,.017,0xb6a48c)
 }
}
export function courses(q,l,n,extra=0){
 const w=q.len
 q.box(0,8.469,-.123,w+.089,.099,.357,nickel,M.METAL)
 if(l)for(let y of [4.119,4.561,5.632,6.261,6.912,7.573,8.232])
  q.front(0,y,.011,w-.025,.018,y>5?0xb8a897:0x766656)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  if(j<n){
   const p=q.sub(x+w/(2*n),-.087)
   if(l)glass(p,0,w/n,8.492,9.196,-.031,.323)
   p.box(0,9.193,0,w/n,.039,.044,bronze,M.METAL)
  }
  q.box(x,8.876,-.097,j===n&&extra?1.17:.715,.871,.341,upper,M.STUCCO,31)
  if(l)q.box(x,9.308,-.109,j===n&&extra?1.214:.762,.043,.376,nickel,M.METAL)
 }
}
export function lamps(q,l,positions){
 if(!l)return
 for(let x of positions){
  const p=q.sub(x,.069)
  p.disk(0,4.462,0,.095,.093,black,M.METAL,9)
  for(let s of [-1,1]){
   p.pipe([0,4.46,0],[.075*s,4.631,.266],.019,black,M.METAL,.017,5,false)
   p.pipe([.075*s,4.631,.266],[.182*s,4.547,.492],.017,black,M.METAL,.021,5,false)
   p.pole(.183*s,.517,4.436,.087,.098,black,M.METAL,.042,7)
   p.pole(.183*s,.517,4.411,.023,.087,0xffe2ac,M.GLOW,.088,7,'start')
  }
 }
}
const canopy=0x713043
function rolling(q,l,w){
 const y=3.544,d=2.424
 q.box(0,y+.043,.138,w+.046,.137,.152,steel,M.METAL)
 facet(q,[-w/2,.115,-w/2,d,w/2,d,w/2,.115],(x,z)=>y-.368*z,canopy,M.FABRIC,.024,0x592d37)
 q.box(0,y-d*.368-.048,d,w+.036,.114,.061,white,M.METAL)
 q.box(0,y-d*.368-.171,d-.043,w,.147,.042,canopy,M.FABRIC)
 if(!l)return
 for(let x of [-w*.464,-w*.08,w*.406]){
  q.pipe([x,y-.307,.138],[x+.234,y-.685,1.284],.028,nickel,M.METAL,.03,6,false)
  q.pipe([x+.234,y-.685,1.284],[x,y-.368*d-.049,d],.031,nickel,M.METAL,.028,6,false)
 }
 for(let j=0;j<7;j++){
  const x=(j-3)*w*.142
  q.pipe([x,y-.121,.116],[x,y-.631,1.635],.014,bronze,M.METAL,.013,5,false)
  q.ball(x,y-.697,1.636,.053,0xffe1ad,M.GLOW,.085,.056,6)
 }
}
function entry(q,l,x,style){
 const p=q.sub(x,0),w=8.265,h=3.362,door=doorGap/2
 const count=style===0?5:2
 if(!style)glazing(p,0,w,.151,h,count,black,l,.067,2.63,.067,.627)
 else{
  glazing(p,0,w,2.479,h,4,black,l,.038,2.679,.068,.644)
  const width=w/2-door
  for(let s of [-1,1]){
   const v=p.sub((door+width/2)*s,0)
   glazing(v,0,width,.15,2.505,count,black,l,.058,0,.057,.574)
   const leaf=p.sub(s*(door+.553),.176)
   glazing(leaf,0,1.073,.17,2.431,1,black,l,0,0,.063,.317)
   leaf.box(0,.237,0,1.019,.187,.112,nickel,M.METAL,31)
   if(l){
    leaf.front(0,1.446,.059,.911,.238,style===1?0x4c7e51:0x956144)
    sign(leaf,0,1.449,.071,.819,.144,style===1?'WELCOME':'OPEN',white,'Sans',734,6)
    leaf.box(0,1.15,-.064,.988,.053,.045,steel,M.METAL)
   }
  }
  p.box(0,2.513,.096,4.443,.147,.258,black,M.METAL)
  p.box(0,2.416,.221,.483,.085,.163,gray,M.METAL)
  p.flat(0,.165,.038,doorGap+.059,.236,steel,M.METAL)
 }
 if(!l)return
 p.front(0,2.99,.143,w-.116,.682,0xffffff,M.SIGN,topPanel(style?1:0))
 if(!style){
  for(let j=0;j<count;j++)p.front((j+.5-count*.5)*w/count,1.385,.15,w/count-.083,2.401,0xffffff,M.SIGN,wrap([2,1,0,1,2][j]))
 }else for(let s of [-1,1])p.front(3.143*s,1.348,.143,1.841,2.217,0xffffff,M.SIGN,wrap(s>0?0:style))
}
const groups=[-9.638,0,9.661]
export function storefront(f,l,g){
 const q=marketFrame(f)
 if(g){
  wall(g,q,-15.328,.038,-doorGap/2,.057,.131)
  wall(g,q,doorGap/2,.04,groups[2]-doorGap/2,.056,.127)
  wall(g,q,groups[2]+doorGap/2,.063,15.164,.035,.121)
  g.rect(q,15.319,.446,.948,.956,.031)
  return
 }
 const a=span(q,-15.348,.152,12.97,.152)
 fullWall(a,8.411,upper,0,a.len,.297,5.052)
 for(let j=0;j<13;j++)reveal(a,l,(j-6)*2.144,6.078,1.317,1.798,1,1,upper)
 const edge=span(q,-15.152,.169,14.762,.169)
 courses(edge,l,7,true)
 let last=-15.342
 for(let [i,x]of groups.entries()){
  const w=x-4.136-last
  q.box(last+w/2,1.771,-.034,w,3.529,.339,casing,M.STUCCO,15)
  if(l)for(let y of [.43,.919,1.402,1.893,2.373,2.861,3.318])
   q.front(last+w/2,y,.142,w-.014,.012,0x716457)
  last=x+4.136
  entry(q,l,x,i)
  if(i)rolling(q.sub(x,0),l,8.841)
 }
 q.box(14.553,1.788,-.062,1.532,3.556,.334,casing,M.STUCCO,15)
 q.box(-.033,4.218,-.019,30.644,1.671,.339,casing,M.STUCCO,15)
 if(l)for(let y of [3.773,4.21,4.658])q.front(-.037,y,.161,30.602,.014,0x6d6058)
 q.box(0,4.168,.228,6.191,1.151,.126,0x393d3d,M.METAL)
 if(l)sign(q,0,4.162,.306,5.881,1.107,raisedWord(),0xffffff)
 lamps(q,l,[-13.691,-11.419,-8.761,-6.072,-3.824,4.849,7.373,9.919,12.106])
 const side=q.sub(13.836,-1.296)
 side.box(0,6.419,0,2.769,3.325,.419,upper,M.STUCCO,15)
 reveal(side,l,.037,6.162,1.734,1.999,2,1,upper)
 side.box(-.921,6.307,.639,.164,3.354,1.591,upper,M.STUCCO,13)
 q.box(13.923,5.101,-.62,2.595,.151,1.639,gray,M.CONCRETE)
 towerBlock(q,l)
}
