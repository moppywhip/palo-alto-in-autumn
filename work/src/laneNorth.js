import {Frame} from './mesh.js'
import {auditoriumInterior} from './uniTheatreWalkHouse.js'
import {houseWalls} from './uniTheatreWalkHousePlan.js'
import {pi,TAU,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {iron,bronze,paper,silver,reveal,pane,door,barnLamp} from './millwork.js'
import {tracklights,counter,displayCase} from './display.js'
import {chair} from './props.js'
import {aged,walls,sash,emblem,menu,cups} from './laneDetails.js'

import {display,ribbon} from './laneGlass.js'

// The back half of the Stanford Theatre occupies another city footprint.
// An auditorium and a taller fly loft rise above the three Ramona offices.
const pearl=0xeeeae5,malt=0xc0aa90,seal=0x433b38,black=0x241d1b
function auditorium(b,r,l){
 let f=new Frame(b),W=0xe4ddcb
 auditoriumInterior(b,l)
 f.box(52.142,9.593,-81.041,21.713,19.186,8.014,W,M.STUCCO)
 f.box(63.479,6.518,-80.913,1.242,13.036,8.348,W,M.STUCCO)
 f.box(52.142,19.271,-81.041,21.897,.185,8.134,0xbab4a8,M.STONE)
 let x=52.26
 for(let s of [-1,1]){
  let a=f.p(x,16.804,-41.907),d=f.p(x+s*11.921,14.748,-41.907)
  let A=f.p(x,16.804,-77.16),D=f.p(x+s*11.921,14.748,-77.16)
  if(s>0)b.quad(a,d,D,A,0x928d83,M.ROOF)
  else b.quad(d,a,A,D,0x928d83,M.ROOF)
  b.tri(a,d,f.p(x,14.748,-41.907),W,M.STUCCO)
  f.box(x+s*11.851,14.822,-59.591,.234,.216,35.269,malt,M.STONE)
  if(!l)continue
  for(let i=0;i<7;i++)f.box(x+s*11.901,6.846,-42.26-i*5.64,.331,13.692,.53,W,M.STUCCO)
  for(let i=0;i<4;i++)f.box(52.149+s*10.864,9.512,-77.491-i*2.38,.478,19.024,.4,W,M.STUCCO)
 }
 if(!l)return
 for(let x of [45.117,48.157,51.197,54.237,57.297,60.337]){
  f.box(x,19.554,-81.036,1.318,.571,2.423,0x686561,M.METAL)
  f.box(x,19.869,-81.036,1.511,.108,2.631,0xa29b8c,M.METAL)
  for(let z of [-82.256,-79.819])for(let i=0;i<3;i++)f.box(x,19.443+i*.144,z,1.188,.068,.028,iron)
 }
 let g=f.sub(52.156,-85.052,pi)
 for(let x of [-8.483,7.442]){
  g.box(x,1.483,.022,2.156,2.774,.117,seal,M.METAL)
  for(let s of [-1,1])g.box(x+s*.513,1.479,.107,.983,2.674,.054,0x86867e,M.METAL)
  g.box(x,2.974,.063,2.246,.096,.246,seal,M.METAL)
  barnLamp(g,x,3.407,0,l)
 }
 for(let y of [13.661,17.473])g.box(0,y,.034,21.898,.213,.165,malt,M.STONE)
}
function ophthalmic(f,l){
 const ash=0x443f3c,steel=0xb2ada4,slate=0x252b2c
 f.box(0,5.298,-5.802,13.136,4.418,11.604,ash,M.STUCCO)
 f.box(0,1.519,-11.519,13.136,3.212,.169,seal,M.STUCCO)
 for(let s of [-1,1])f.box(s*6.478,1.572,-5.799,.186,3.144,11.598,ash,M.STUCCO)
 let q=display(f,l,0,12.785,3.11,-.644,1.181,'442',{trim:steel,sill:.269,wall:0xe3e1da,spacing:1.718,depth:.619,cross:2.444,coating:.337})
 // Three large advertising panels and a fine white vinyl on the door.
 let logo=pic("lane-lens",264,112,g=>{
  g.lineWidth=3.5;g.strokeStyle='#fff'
  for(let s of [-1,1]){
   g.beginPath();g.ellipse(132+s*20.5,24,17,12,0,0,TAU);g.stroke()
  }
  g.fillStyle='#fff';g.fillRect(128,17,8,3)
  textFit(g,"EYE ON VISION",132,65,250,29,'Sans',470,'#fff',4)
  textFit(g,"OPTOMETRY",132,91,163,15,'Sans',530,'#fff',5)
 })
 q.front(-.644,1.823,.08,.798,.339,0xffffff,M.SIGN,logo)
 for(let i=0;i<3;i++){
  let A=['#d6c6ba','#cb907c','#9bc3cb'],B=['#ffffff','#522b2f','#233936']
  let poster=pic('lane-optical-'+i,222,284,(g,w,h)=>{
   let a=g.createLinearGradient(124,0,12,h)
   a.addColorStop(0,A[i]);a.addColorStop(1,'#eeeae8')
   g.fillStyle=a;g.fillRect(0,0,w,h)
   g.fillStyle=B[i];g.fillRect(18,239,184,1)
   textFit(g,'EYE ON VISION',110,259,175,15,'Sans',490,B[i],3)
   g.save();g.translate([39,133,172][i],[151,87,148][i]);g.rotate([-.715,.322,-.448][i])
   for(let s of [-1,1]){
    let lens=g.createLinearGradient(21*s,-56,97*s,41)
    lens.addColorStop(0,'#171b1c');lens.addColorStop(.69,['#716564','#815442','#6f8588'][i])
    lens.addColorStop(.71,['#907f77','#854632','#749c9f'][i]);lens.addColorStop(1,'#444347')
    g.beginPath();g.ellipse(s*75,0,63,43+i*5,0,0,TAU)
    g.fillStyle=lens;g.fill();g.lineWidth=[10,3,6][i]
    g.strokeStyle=['#34251f','#cfa875','#172229'][i];g.stroke()
    g.beginPath();g.ellipse(s*75,0,59,39+i*5,0,3.65,4.98);g.lineWidth=1.5;g.strokeStyle='#eee2bc';g.stroke()
   }
   g.strokeStyle=['#34251f','#cfa875','#172229'][i]
   g.beginPath();g.moveTo(-17,-4);g.quadraticCurveTo(0,-21,17,-4);g.lineWidth=5;g.stroke()
   g.restore()
  })
  q.front(1.162+1.705*i,1.33,-.043,1.632,2.053,0xffffff,M.SIGN,poster)
 }
 let t=q.sub(-3.818,-1.179)
 counter(t,3.022,.886,.807,0xe5e3d9,0xadaaa4)
 displayCase(t,0,0,3.019,.679,.638,.875,l)
 if(l){
  for(let y of [.948,1.241])for(let j=0;j<8;j++){
   let X=(j-3.5)*.337,C=[iron,aged,bronze,0x542d33][j%4]
   for(let s of [-1,1]){
    t.ring(X+s*.038,y,.159,.033,.025,.008,C,M.METAL,8,0,TAU)
    t.beam([X+.068*s,y+.01,.155],[X+.08*s,y-.018,-.013],.008,.009,C)
   }
   t.front(X,y+.013,.16,.019,.008,C)
  }
  tracklights(q,-2.824,-1.431,2.992,4.5,7,l)
  for(let i=0;i<6;i++)q.box(-3.785,.641+.322*i,-4.88,4.417,.041,.438,silver,M.CHROME)
 }
 ribbon(f.sub(0,.062),l,12.739,4.371,7.111,8,slate,0x827a76,.651)
 ribbon(f.sub(6.632,-3.624,-pi/2),l,1.67,4.859,6.49,2,steel)
 f.box(0,7.491,0,13.216,.112,.148,iron,M.METAL)
}
function iki(f,l){
 let beige=0xc4b494,b=0x8b5442
 f.box(0,5.185,-4.48,14.078,4.659,8.961,beige,M.STUCCO)
 f.box(0,1.44,-8.881,14.079,2.909,.168,beige,M.STUCCO)
 for(let s of [-1,1])f.box(s*6.957,1.44,-4.483,.164,2.901,8.965,b,M.BRICK)
 walls(f,-7.039,7.039,.115,2.878,[[-2.695,7.721,.153,2.881],[3.586,1.389,.162,2.881],[5.673,1.713,.162,2.881]],b,M.BRICK)
 let q=display(f,l,-2.695,7.721,2.874,3.168,1.163,'',{trim:black,sill:.212,d:5.097,paving:0x64493c,wall:0x41332e,ceiling:0x332821,cross:2.364,coating:.284,spacing:1.595})
 for(let j=0;j<4;j++){
  let x=-3.071+j*1.607
  q.front(x,1.119,-.057,1.512,1.717,0xb7b4a6,M.FABRIC)
  if(l===2)for(let i=0;i<33;i++)q.front(x,.38+i*.048,-.049,1.51,.011,0x9b9487)
 }
 let logo=emblem('iki',176,137,[['iKi',88,48,151,91,'Script',404,1,'#fff'],['OMAKASE',88,119,142,17,'Sans',500,6,'#fff']])
 q.front(3.168,1.594,.071,.541,.421,paper,M.SIGN,logo)
 q.front(-.589,1.953,-4.884,1.382,1.072,0xffd88f,M.LIT,logo)
 if(l){
  counter(q.sub(-.677,-3.233),5.256,1.221,.767,0x463027,0xcb955c)
  for(let j=0;j<6;j++){
   let x=-2.914+j*.858
   chair(q.sub(x,-2.473,0,.242),l,0x383236,aged)
   q.pole(x,-2.973,1.253,.018,.142,iron,M.MATTE)
   cups(q,l,x+.296,1.253,-3.028,paper)
  }
  tracklights(q,0,-3.38,2.792,6,6,l)
  menu(f,2.597,1.44,.047,.374,.478,"Iki",l,black,aged,0xf3e8d7)
 }
 door(f,3.586,-.017,1.389,2.883,iron,l,'450')
 pane(f,5.673,1.713,.206,2.876,2,iron,23,l,0,2.364)
 ribbon(f.sub(0,.071),l,13.604,4.313,6.173,12,paper,0x908f8e,0)
 if(l)for(let i=0;i<6;i++)f.box(-5.106+i*2.267,5.326,.116,1.132,.079,.094,paper,M.METAL)
 f.box(0,7.532,.011,14.1,.129,.206,iron,M.METAL)
}
function nordic(f,l){
 let snow=0xeeeae3
 f.box(0,3.237,-4.293,12.674,6.471,8.576,snow,M.STUCCO,62)
 let holes=[[-3.855,2.201,.531,4.859],[0,2.046,.152,4.841],[3.855,2.201,.531,4.859]]
 walls(f,-6.337,6.337,0,6.472,holes,snow)
 for(let [x,w,b,t] of holes){
  if(x){
   let q=sash(f,l,x,w,b,t,snow,iron,2,3.821,.168,.053,0xacaea8)
   q.box(0,1.202,.015,w,.055,.086,iron,M.METAL)
   q.front(0,.887,.043,w-.079,.627,0xd5d5cf,M.FABRIC)
   continue
  }
  let q=reveal(f,x,w,b,t,.667,snow)
  door(q,0,.006,w,2.968,iron,l,'470',true,23)
  pane(q,0,w,2.978,t,2,iron,23,l,.016,3.921)
  let logo=emblem("nordic-house",212,119,[['NORDIC',106,24,164,28,'Sans',520,5],['INNOVATION',106,59,203,27,'Sans',520,5],['HOUSE',106,95,131,27,'Sans',520,5]])
  q.front(.482,1.711,.095,.548,.306,0xffffff,M.SIGN,logo)
 }
 f.box(0,6.484,0,12.814,.132,.186,iron,M.METAL)
}
function northRow(b,r,l){
 ophthalmic(new Frame(b,76.284,-79.547,-pi/2),l)
 iki(new Frame(b,76.301,-65.938,-pi/2),l)
 nordic(new Frame(b,76.22,-52.563,-pi/2),l)
}
export function northBlocks(g,r){
 if(r[0]===64447){houseWalls(g);return true}
 if(r[0]!==64446)return
 for(let [z,w,d,x] of [[-79.547,13.136,11.604,76.284],[-65.938,14.078,8.961,76.301],[-52.563,12.674,8.576,76.22]])g.rect(new Frame(null,x,z,-pi/2),0,-d/2,w,d)
 return true
}
export const northRamona={64446:northRow,64447:auditorium}

