// Street wall under the four Cambridge Plaza homes. The slatted side
// includes a vehicle gate, fire department connection and a deeper
// pedestrian entrance. The glass office bends back underneath the deck.
import {M,pi,rng} from './palette.js'
import {panel,edge,sash,room,blade} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {tuft} from './garden.js'
import {counter,tracklights} from './display.js'
import {bikeRack} from './calAshPatios.js'
import {yard} from './calGrantSouthPaving.js'
import {ring} from './willowApproachCraft.js'
import {cal} from './calBirchPlan.js'

export const oak=0x975b42,rail=0x774835,shadow=0x433730
const top=3.317,east=-1.919,west=-20.391,front=-109.806,back=-140.278
const sill=0xab9e86

// The high privacy screen and the lower guard use the same spacing on
// both returns. Keep its full silhouette on the distant mesh.
export function slats(q,l,x,X,y,Y,n,rails,open=false){
 const w=X-x,u=(x+X)*.5,h=(Y-y)/n,t=h*(open?.527:.743)
 if(!l){
  q.box(u,(y+Y)/2,0,w,Y-y,.077,rail,M.PLANK,19)
  if(open)for(let j=0;j<3;j++)q.front(u,y+(Y-y)*(.223+.274*j),.043,w,.082,shadow,M.PLANK)
  return
 }
 for(let j=0;j<n;j++){
  const c=[oak,0x91583e,0x955b41,0x985f44,0x8d543a][j%5]
  if(l===2)q.box(u,y+h*(j+.5),0,w,t,.058,c,M.PLANK)
  else q.front(u,y+h*(j+.5),.024,w,t,c,M.PLANK)
 }
 for(let j=0;j<rails;j++){
  const x0=x+.059+j*(w-.118)/(rails-1)
  q.box(x0,(y+Y)/2,-.043,.078,Y-y,.073,0x81604c,M.METAL,15)
  if(l===2&&open)for(let s of [-1,1])q.disk(x0,(y+Y)/2+s*(Y-y-h)*.5,.034,.012,.012,0x423834,M.METAL,5)
 }
}
function fire(f,l){
 const q=f.sub(-5.461,-109.526,-.171)
 q.pole(0,0,.119,.757,.084,0x814839,M.METAL,.074,8)
 q.pipe([0,.846,.089],[0,.846,-.184],.121,0x964e35,M.METAL,.116,8)
 q.pipe([-.178,.852,.088],[.178,.852,.088],.073,0xab593e,M.METAL,.071,7)
 for(let x of [-.164,.164]){
  q.pipe([x,.851,.087],[x,.851,.189],.086,0xb46641,M.METAL,.084,8)
  q.disk(x,.851,.199,.069,.069,0x78402c,M.METAL,8)
 }
 const R=rng(455)
 for(let j=0;j<(l?12:4);j++){
  const a=j*.52
  tuft(q,.349*Math.cos(a),.162,.211*Math.sin(a),.286,R.b(.277,.412),R.pick([0x5d7736,0x847831,0x6a7028]),R)
 }
}
function perforated(p,l,x,y,w,h){
 p.box(x,y,0,w,h,.115,0x382e26,M.METAL)
 if(!l)return
 for(let s of [-1,1])p.box(x+s*(w/2-.029),y,.048,.044,h,.063,rail,M.METAL,3)
 if(l===2)for(let j=0;j<6;j++){
  const y0=y-.43*h+j*h*.17
  p.front(x,y0,.059,w,.016,0x7e664c,M.METAL)
  for(let i=0;i<17;i++)p.front(x+((i+.5)/17-.5)*w,y0+.044,.063,.034,.037,0x947254,M.METAL)
 }
}
function garage(f,l){
 const q=f.sub(-10.948,front)
 q.front(3.689,1.587,-.193,7.389,2.89,0x403431,M.MATTE)
 // Door pair recessed between a fixed panel and the address screen.
 for(let x of [.041,.471,4.456,7.247,8.941])q.box(x,1.577,-.038,.127,2.839,.194,rail,M.PLANK,31)
 slats(q,l,.022,.432,.143,3.014,16,2)
 slats(q.sub(0,-.044),l,.529,4.38,.157,2.793,15,3)
 q.box(2.461,2.908,-.026,3.846,.177,.175,rail,M.PLANK)
 slats(q,l,4.532,7.203,.169,2.246,11,3)
 const num=q.sub(0,.144)
 perforated(num,l,5.862,2.594,2.783,.735)
 blade(num,l,5.682,2.624,.079,1.157,.329,'420',0xe0ddd2,'Sans',false,700,1)
 const side=q.sub(7.338,0,-pi/2)
 edge(q,7.298,-1.391,7.298,0,.082,3.24,0x634937)
 edge(q,9.014,0,9.014,-1.39,.052,3.181,0x503934)
 slats(side,l,0,1.058,.156,2.213,12,2)
 const gate=q.sub(8.14,-1.141)
 gate.front(0,1.509,-.092,1.621,2.816,0x534330,M.MATTE)
 slats(gate,l,-.77,.753,.156,1.067,6,3)
 perforated(gate,l,0,1.981,1.527,1.796)
 gate.box(.433,1.317,.119,.065,.273,.104,0xb6ac91,M.METAL)
 q.box(7.183,3.017,.203,3.723,.113,.981,0x614432,M.PLANK)
 fire(f,l)
 if(l){
  q.front(2.445,1.579,-.012,.397,.177,0xe8d6b7,M.METAL)
  sign(q,2.445,1.576,-.007,.366,.063,'KEEP CLEAR',0x874133,'Sans',620,0)
  for(let i=0;i<3;i++)q.box(5.116+i*.415,1.657,.041,.318,.089,.031,0xb69567,M.METAL)
  gate.box(-.617,1.44,.092,.164,.326,.063,0x9d9586,M.METAL)
 }
}
function clinic(f,l){
 const q=f.sub(west,front)
 q.front(.862,1.583,-.179,1.717,2.921,0x342f29,M.MATTE)
 slats(q,l,.019,1.618,.121,2.92,16,3)
 edge(q,1.637,0,1.637,-.799,.117,3.058,sill)
 edge(q,9.425,-.782,9.425,.038,.111,3.057,sill)
 const p=q.sub(1.659,-.755)
 const glass=[.026,1.417,2.794,4.181,5.098,6.407,7.732]
 sash(p,l,glass,{base:.152,sill:.23,head:2.767,transom:2.282,frame:0x464a43,coating:.681,clear:true,num:'420',doors:[3]})
 panel(p,0,7.744,2.767,3.124,0,0x837563)
 blade(p,l,4.614,2.911,.013,1.062,.247,'420',shadow)
 if(l){
  room(p,l,.011,7.719,3.047,3.572,0x9f926f)
  counter(p.sub(2.184,-1.887),2.314,1.107,.664,0x927252,0xd3c5ac)
  tracklights(p,3.219,-.907,2.756,4.467,3,l)
  p.box(6.74,2.688,.212,2.091,.464,.481,0x474d45,M.METAL)
  sign(p,6.743,2.701,.456,1.887,.138,'ENDODONTIC ASSOCIATES',0xece4d4,'Sans',688,0)
  p.front(6.382,1.613,-.093,2.619,1.903,0x798470,M.MATTE)
  const R=rng(420)
  for(let j=0;j<10;j++)tuft(p,5.487+j*.202,.181,.662,.249,R.b(.21,.573),R.pick([0x3e6238,0x758636,0x667b46]),R)
 }else p.front(3.848,1.598,-.386,7.76,2.976,0x474b42,M.MATTE)
}
const path=yard([
 [[west,-109.922,-18.786,-109.93,-18.781,-110.685,-10.891,-110.673,-10.887,-109.941,-3.753,-109.938,
  -3.753,-111.018,east,-111.021,east,-109.389,west,-109.397],.151,0xb6ac97,M.CONCRETE],
 [[-15.877,-107.124,-16.218,-107.133,-16.232,-108.005,-15.008,-108.069,-14.999,-107.134],.146,0x7c553c,M.SOIL],
 [[-13.496,-110.502,-10.982,-110.501,-10.974,-109.624,-13.361,-109.657],.171,0x785a38,M.SOIL],
 [[-6.12,-109.821,-4.853,-109.824,-4.872,-109.346,-6.14,-109.326],.163,0x715937,M.SOIL]
],(f,l,g)=>{
 const q=f.sub(-14.137,-107.643,-.031,.139)
 if(g){
  g.post(f,-5.456,-109.449,.224)
  g.rect(q,.034,0,1.836,.443,.069)
  return
 }
 bikeRack(q,l,0x566c66)
 if(!l)for(let x of [-.422,.485])q.ring(x,.323,0,.27,.27,.047,shadow,M.METAL,8,0,2*pi)
})
const walls=[west,back,west,front,-18.75,front,-18.75,-110.583,-10.932,-110.583,-10.932,front,
 -3.663,front,-3.663,-110.944,-1.977,-110.944,-1.977,front,east,front,east,back]

export const plinth={
 grade:path.grade,extent:path.extent,
 draw(b,l){
  const f=cal(b)
  path.draw(f,l)
  clinic(f,l)
  garage(f,l)
  edge(f,west,front,west,back,.073,3.035,0xb9aa91)
  edge(f,east,back,east,front,.054,3.035,0xb9ac8e)
  edge(f,west,back,east,back,.036,3.107,0xa99785)
  const q=f.sub(west,front),width=east-west
  q.box(width/2,3.176,-15.105,width,.282,30.856,sill,M.STUCCO)
  q.box(width/2,3.115,.287,width,.094,.162,0x614b40,M.METAL,3)
  slats(q.sub(0,.273),l,.031,width-.024,top-.047,4.392,8,16,true)
 },
 block(g,f){g.poly(ring(f,walls));path.block(g,f)}
}
