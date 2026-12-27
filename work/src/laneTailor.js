import {Frame} from './mesh.js'
import {pi,cos,sin,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,door} from './millwork.js'
import {tracklights,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots} from './garden.js'
import {walls,pendants} from './laneDetails.js'

import {display} from './laneGlass.js'

// Three small units on the north side of Hamilton next to All Saints.
// Reading east, the appointment showroom, the office, then Gate Cleaners.
const white=0xeeeade,clay=0xad543d,linen=0xe5d9c1,cream=0xe8e3da,ink=0x302d29,
 brown=0x6b4935,warm=0x9b6034,brass=0xbf9563,chrome=0xb9b7ad,high=0xd8c5a0,
 claret=0x8a282b,ash=0x6a635d,deep=0x242423,green=0x475538,gray=0x92867a
const main=b=>new Frame(b,419.294,131.625,.001384)
function mannequin(f,l,suit,necktie,k){
 let metal=k===1?ink:brass
 f.pole(0,0,.173,1.647,.024,metal,M.METAL,.023,7)
 for(let j=0;j<3;j++){
  let a=f.sub(0,0,j*2.094)
  a.beam([0,.371,.012],[0,.177,.271],.047,.041,metal,M.PLANK)
  a.box(0,.185,.235,.038,.041,.155,metal,M.PLANK)
 }
 f.pole(0,0,1.841,.122,.097,linen,M.FABRIC,.08,10)
 f.pole(0,0,1.961,.029,.081,brown,M.PLANK,.074,9)
 let points=[[1.105,.192,.138],[1.476,.164,.123],[1.698,.213,.134],[1.799,.231,.121],[1.901,.102,.076]]
 let ring=(n,j)=>{
  let [y,a,b]=points[n],r=j*pi/5
  return f.p(a*cos(r),y,b*sin(r))
 }
 for(let i=0;i+1<points.length;i++)for(let j=0;j<10;j++)
  f.b.quad(ring(i,j),ring(i+1,j),ring(i+1,j+1),ring(i,j+1),tint(suit,.93+(j%2)*.091),M.FABRIC)
 for(let s of [-1,1]){
  f.pipe([s*.208,1.777,.008],[s*.247,1.436,-.01],.073,tint(suit,.938),M.FABRIC,.064,l===2?8:5)
  f.pipe([s*.247,1.436,-.01],[s*.221,1.124,.042],.067,tint(suit,.922),M.FABRIC,.047,l===2?8:5)
  f.pipe([s*.221,1.143,.042],[s*.219,1.094,.047],.041,white,M.FABRIC,.035,6)
  f.b.tri(f.p(0,1.42,.143),f.p(s*.096,1.878,.128),f.p(0,1.829,.142),white,M.FABRIC)
  f.b.quad(f.p(0,1.414,.151),f.p(s*.155,1.721,.152),f.p(s*.102,1.756,.153),f.p(s*.094,1.888,.148),tint(suit,1.237),M.FABRIC)
  f.box(.129*s,1.292,.109,.103,.036,.026,tint(suit,1.192),M.FABRIC)
 }
 f.b.tri(f.p(0,1.439,.157),f.p(.037,1.852,.158),f.p(-.036,1.852,.157),necktie,M.FABRIC)
 if(l===2){
  for(let j=0;j<2;j++)f.disk(.017,1.303+j*.122,.162,.011,.011,brown,M.PLANK,7)
  f.b.tri(f.p(.107,1.626,.143),f.p(.132,1.683,.147),f.p(.181,1.643,.134),linen,M.FABRIC)
 }
}
function lounge(f,l){
 // Cabinet panels, three green leather cushions, low tables and
 // sculpted timber chairs as seen through the west window.
 f.box(0,1.701,.037,4.91,3.064,.153,0x79543e,M.PLANK)
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)f.box(i*1.573,1.017+j*1.51,.152,1.493,1.409,.088,tint(brown,1.05+.096*i),M.PLANK)
 for(let s of [-1,1]){
  f.box(.967*s,.705,.785,.067,.089,.791,brown,M.PLANK)
  for(let z of [.461,1.074])f.box(.967*s,.44,z,.058,.57,.071,brown,M.PLANK)
 }
 for(let j=-1;j<=1;j++){
  f.box(.613*j,.554,.774,.591,.164,.642,tint(green,1.1+.043*j),M.FABRIC)
  f.beam([.612*j,.519,.511],[.612*j,1.062,.392],.591,.163,tint(green,.904+.067*j),M.FABRIC)
 }
 f.box(0,.439,.781,2.094,.081,.709,warm,M.PLANK)
 f.pole(0,2.077,.173,.039,1.562,0xa76e3d,M.FABRIC,1.447,11)
 let v=f.sub(0,1.931,.113)
 v.box(0,.527,0,1.379,.121,.576,0x484744,M.STONE)
 for(let s of [-1,1]){
  v.box(s*.473,.317,0,.202,.218,.322,warm,M.PLANK)
  let a=f.sub(s*.829,2.996,pi+.342*s)
  a.box(0,.539,0,.659,.148,.624,0x392f28,M.FABRIC)
  for(let m of [-1,1]){
   a.box(m*.304,.703,.014,.123,.105,.707,brown,M.PLANK)
   a.beam([m*.269,.166,-.335],[m*.268,.703,.272],.073,.073,brown,M.PLANK)
   a.beam([m*.269,.172,.26],[m*.268,.808,-.342],.071,.073,brown,M.PLANK)
  }
  a.box(0,.761,-.271,.631,.314,.111,ink,M.FABRIC)
 }
 if(l){
  for(let i=0;i<5;i++)v.box(.283-i*.011,.607+.027*i,-.012,.308,.026,.407,[linen,ink,brown,white,ash][i],M.PLANK)
  pots(f,-1.506,.643,rng(433),l,1.416)
 }
}
function showroom(f,l){
 let a=display(f,l,0,4.843,3.339,1.763,1.043,'433',{sill:.662,lower:0xd1ad8e,m:M.BRICK,cross:2.604,depth:.273,spacing:4,d:7.026,coating:.227,wall:white,paving:0xb6a999,frame:white,trim:ink})
 let R=rng(433)
 sign(a,-.859,2.019,.069,2.379,.213,'TAILORS’ KEEP',deep,'Fraunces',657,2)
 sign(a,1.769,1.442,.084,.77,.047,'BY APPOINTMENT',ink,'Sans',637,3)
 for(let i=0;i<3;i++)mannequin(a.sub(-1.71+i*1.021,-.723,.201-i*.173),l,[0xd8c9a8,0x1c2d46,0x354441][i],[0x5f2d2e,0x774033,0x535431][i],i)
 let rear=a.sub(-2.321,-3.528,-pi/2)
 lounge(rear,l)
 let cloth=a.sub(-.112,-6.397)
 cloth.box(0,2.407,0,3.876,.127,.627,0x96613f,M.PLANK)
 cloth.pipe([-1.911,2.154,.481],[1.9,2.154,.481],.033,brass,M.METAL)
 const colors=[0x593227,0xa56538,0x5e564b,0x7e827e,0x2c3b38,0x24354d,0x151b26,0xc7a076,0x948879,0x9d3a2e,0xb65842,0xb4836f]
 for(let i=0;i<12;i++){
  let p=cloth.sub((i-5.5)*.269,.496,1.309)
  p.pipe([0,1.945,.003],[0,2.142,.003],.014,chrome,M.METAL)
  p.box(0,1.562,.004,.509,.771,.154,colors[i],M.FABRIC)
  for(let s of [-1,1])p.beam([0,1.98,0],[s*.292,1.831,0],.146,.139,colors[i],M.FABRIC)
 }
 if(!l)return
 let u=a.sub(-2.237,-1.13,-pi/2)
 for(let s of [-1,1])u.pole(.548*s,.128,.172,2.773,.022,ink,M.METAL)
 for(let k=0;k<6;k++){
  let h=.393+k*.454
  u.box(0,h,0,1.144,.049,.348,0xb2855f,M.PLANK)
  for(let j=0;j<4;j++)u.box((j-1.5)*.157,h+.143,.022,.123,R.b(.133,.339),.224,R.pick(colors),M.FABRIC)
 }
 tracklights(a,.023,-1.576,3.199,3.927,4,l)
 tracklights(a,-.042,-5.767,3.241,4.021,5,l)
}
function office(f,l){
 let v=display(f,l,0,3.784,3.341,-1.221,1.063,'435',{sill:.515,trim:ink,lower:gray,cross:2.563,depth:.292,spacing:1.37,coating:.458,d:5.708})
 v.box(0,.883,-3.42,1.365,.103,3.369,warm,M.PLANK)
 for(let s of [-1,1]){
  v.box(0,.523,-3.42+s*1.25,.666,.663,.316,ash,M.PLANK)
  for(let i=-1;i<=1;i++)chair(v.sub(.985*s,-3.378+1.071*i,pi*s*.5,.161),l,ink,chrome)
 }
 if(l){
  pendants(v,l,0,-3.426,1.976,3.321,1.343,2,ink)
  v.box(0,1.737,-5.568,2.132,1.209,.126,ink,M.METAL)
  v.front(0,1.758,-5.479,2.051,1.145,0x44474a,M.GLASS)
  v.front(.726,1.139,.027,2.492,.349,0xbec1be,M.GLASS)
 }
}

export function steamRail(f,l,w,seed,c=chrome){
 let R=rng(seed)
 f.box(0,2.453,-.272,w,.081,.491,c,M.METAL)
 f.pipe([-w*.5,2.272,0],[w*.5,2.272,0],.029,c,M.METAL,.029,7)
 let n=round(w/.16)
 for(let i=0;i<n;i++){
  let a=f.sub(((i+.5)/n-.5)*w,0,R.b(.017,.059))
  let h=R.b(.941,1.489),col=R.pick([0x514c48,0x8294ac,0xddd5c7,0xf6eee3,0xededeb,0x555863,0xb3bac0,0xd4c9c1,0x624854])
  a.box(0,2.056-h*.5,.02,.127,h,.527,col,M.FABRIC)
  if(l){
   for(let s of [-1,1])a.beam([0,2.163,.011],[0,2.042,s*.262],.041,.106,tint(col,.931),M.FABRIC)
   a.pipe([0,2.136,.012],[0,2.271,.003],.012,chrome,M.METAL,.011,5)
   if(l===2){
    a.front(0,1.91,.289,.082,.119,i%7?linen:0xeabb56,M.PLANK)
    a.box(.047,1.794,.306,.016,.461,.014,0xa7bcbd,M.METAL)
   }
  }
 }
 for(let s of [-1,1])f.box(.468*w*s,1.321,-.283,.083,2.229,.067,c,M.METAL)
}
function gate(f,l){
 let v=display(f,l,0,4.918,3.342,-1.68,1.027,'439',{sill:.557,trim:ash,lower:0xb79878,m:M.BRICK,frame:cream,depth:.192,cross:2.519,spacing:1.871,coating:.354,d:6.729})
 v.box(.618,1.47,.031,3.555,.088,.086,ash,M.METAL)
 v.front(.622,.977,.063,3.52,.442,0xefe6d9,M.FABRIC)
 sign(v,.627,1.012,.077,3.186,.238,'GATE CLEANERS',0x194562,'Narrow',714,3)
 sign(v,.626,.828,.084,2.106,.092,'ALTERATIONS',claret,'Sans',532,5)
 v.box(1.692,2.197,-.138,1.034,.403,.058,0x19303e,M.METAL)
 sign(v,1.692,2.191,-.094,.981,.238,'24 HRS',0xff5639,'Narrow',591,2,true)
 v.box(-1.743,1.327,.124,.391,.26,.061,deep,M.METAL)
 sign(v,-1.745,1.326,.166,.347,.095,'OPEN',0xffb690,'Sans',611,3,true)
 f.box(0,4.395,.093,4.769,.691,.166,white,M.METAL)
 sign(f,0,4.407,.199,4.417,.372,'GATE CLEANERS',claret,'Sans',719,1)
 counter(v.sub(.519,-1.733),2.793,1.191,.761,0x8c7361,0xdfd9c9)
 steamRail(v.sub(.017,-5.571),l,4.209,439)
 steamRail(v.sub(1.924,-3.132,-pi/2),l,4.172,43911)
 if(l){
  tablet(v,.071,-1.686,1.223,l,1)
  pendants(v,l,0,-1.936,2.599,3.287,3.18,3,0xe1dfd7)
  for(let j=0;j<5;j++)v.box(1.27,1.231+j*.062,-1.603,.451,.06,.327,j%3===2?0xd5dce2:0xf6edde,M.FABRIC)
  let machine=v.sub(-1.891,-3.711,-pi/2)
  machine.box(0,.627,0,.836,.964,.753,cream,M.METAL)
  machine.disk(0,.658,.396,.296,.296,0x51585a,M.METAL,14)
  machine.disk(0,.658,.413,.226,.226,0x8c9394,M.GLASS,14)
 }
}
function tailorRow(b,r,l){
 let f=main(b)
 const x=[-4.751,.028,4.697],w=[4.843,3.784,4.918]
 walls(f,-7.437,7.437,.069,5.286,x.map((u,i)=>[u,w[i],.157,3.337]),0xd6c8b0,M.CLAP)
 f.box(0,1.723,-17.02,14.773,3.367,18.17,0xba9b86,M.BRICK)
 for(let s of [-1,1]){
  f.box(7.362*s,2.868,-13.044,.135,5.571,26.074,0xb4947d,M.BRICK)
  f.box(7.376*s,5.633,-13.044,.167,.117,26.167,clay,M.STONE)
 }
 f.box(0,4.302,-3.063,14.837,1.472,5.937,0xd4c6b8,M.STUCCO)
 f.box(0,4.556,-15.876,14.463,2.516,20.503,0xb1a597,M.STUCCO)
 f.box(0,5.932,-16.271,14.274,.202,19.481,0xb3aba1,M.GRAVEL)
 f.box(0,5.416,-.031,14.871,.355,.218,cream,M.CLAP)
 f.box(0,5.592,.017,14.928,.137,.297,clay,M.METAL)
 f.box(0,5.474,.106,14.914,.063,.177,0x813326,M.METAL)
 f.box(0,3.413,.641,14.817,.208,1.569,0xd0c1ae,M.STUCCO)
 f.box(0,3.425,1.437,14.865,.254,.119,0x973f35,M.PLANK)
 f.box(0,3.302,1.401,14.912,.036,.229,0xcc8867,M.PLANK)
 if(l){
  for(let j=0;j<=10;j++)f.box(0,3.788+.144*j,.034,14.803,.023,.069,tint(0xb3a38e,1+j*.016),M.PLANK)
  for(let u of [-7.362,-2.101,2.123,7.31]){
   f.box(u,1.727,.033,.199,3.193,.193,0xc2ab94,M.BRICK)
   f.box(u,.391,.034,.25,.493,.222,0xb79475,M.STONE)
   f.pipe([u,3.57,1.173],[u,4.677,.089],.026,ash,M.METAL,.026,7)
   f.box(u,4.693,.083,.114,.187,.121,ash,M.METAL)
  }
  for(let i=0;i<12;i++)f.box(-6.726+i*1.222,3.292,.697,.173,.059,.731,i%2?0xe2d4ba:0xffedd0,i%2?M.METAL:M.GLOW)
  for(let [u,z] of [[-1.276,-17.21],[4.134,-14.16],[2.34,-7.663]]){
   f.box(u,6.582,z,1.112,1.157,2.227,0x9c9c92,M.METAL)
   f.pole(u,z,7.176,.08,.451,0x625e58,M.METAL,.442,9)
  }
 }
 showroom(f.sub(x[0],0),l)
 office(f.sub(x[1],0),l)
 gate(f.sub(x[2],0),l)
 let back=f.sub(0,-26.184,pi)
 for(let u of [-5.261,.71,5.367]){
  back.box(u,1.434,0,1.278,2.585,.183,0x746655,M.METAL)
  door(back,u,.157,1.147,2.316,ink,l)
 }
 let side=f.sub(7.456,-13.241,-pi/2)
 for(let i=0;i<5;i++){
  let x=(i-2)*4.61
  pane(side,x,2.344,2.943,4.579,4,deep,23,l,.022,3.897,.039,0x877c70)
  side.box(x,2.878,.047,2.606,.109,.157,0x9f8772,M.STONE)
  if(l)for(let j=0;j<6;j++)side.box(x-1.1+j*.438,3.744,.149,.03,1.554,.041,ink,M.METAL)
 }
}
export const tailorShop={51735:tailorRow}
export function tailorBarrier(g,r){
 if(r[0]!==51735)return false
 g.rect(main(null),0,-13.044,14.884,26.112)
 return true
}

