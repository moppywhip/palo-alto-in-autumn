// The public structure reads quite differently from each of its four
// edges. Railings at the open perimeter match the walkable bounds.
import {M,pi,mix} from './palette.js'
import {pic,sign} from './atlas.js'
import {decks,slab,slopeL as A,slopeR as B} from './calBirchGaragePlan.js'
import {west,southWest,north,split,south,east,gate,exit,elevators} from './calBirchGarageDecks.js'
import {steel} from './calBirchGarageSteps.js'
import {paper,dark,metal,guard,serviceDoor} from './calBirchJoinery.js'
import {span} from './willowApproachCraft.js'

const wall=0xc6beaf,low=0x958f84,marker=0x366186,cap=0x726f66
const portals=[[gate-.207,95.927,.493,1.207],[exit+.226,95.927,.519,1.207],
 [exit+1.331,95.892,.546,.963],[87.821,95.819,.131,.131],[87.821,94.479,.131,.131]]
const posts=[[81.491,91.842,.759,.643],[93.514,92.863,.811,.688]]
export function kioskWalls(g,f){
 for(let [x,z,w,d]of portals.concat(posts))g.rect(f,x,z,w,d,.025)
 guard(g,f,west,62.134,14.929,62.134,.051)
 guard(g,f,west,63.701,13.687,63.701,.043)
 guard(g,f,west,63.701,west,71.229,.045)
 guard(g,f,36.203,south+.176,57.798,south+.176,.086)
 guard(g,f,42.747,north-.108,59.852,north-.108,.054)
}
function rail(f,l,x,z,X,Z,k,solid=false){
 const p=span(f,x,z,X,Z),y=decks[k],w=p.len-(x===X?.176:0)
 if(k)p.box(0,y-.13,0,w,.269,.145,low,M.CONCRETE,3)
 p.box(0,y+.218,0,w,.485,.174,wall,M.CONCRETE,19)
 if(solid){
  p.box(0,y+.737,0,w,.566,.156,wall,M.CONCRETE,19)
 }else{
  let n=Math.ceil(w/2.682)
  for(let i=0;i<n;i++)p.box((i/n-.5)*w,y+.743,0,.058,.602,.054,steel,M.METAL,15)
  if(l)for(let h of [.602,.747,.893])p.box(0,y+h,0,w,.032,.039,0x827f79,M.METAL,l===2?51:3)
 }
 p.box(0,y+1.038,0,w,.061,.11,steel,M.METAL,51)
}
function kerbs(f,l,k){
 const bar=(x,z,X,Z,b)=>rail(f,l,x,z,X,Z,k,b)
 const rear=89.361
 if(k)bar(west,north,west,rear,true)
 else bar(west,71.279,west,rear,true)
 bar(west,rear,southWest,rear,true)
 bar(southWest,rear,southWest,south,true)
 if(k)bar(southWest,south,east,south,true)
 else{
  bar(southWest,south,gate,south,true)
  bar(exit,south,east,south,true)
 }
 bar(west,north,A,north,true)
 if(k)bar(B,north,east,north,true)
 // Inner edge above the ramp. Under the ramp the raw concrete wall
 // masks the inaccessible space between the two deck heights.
 bar(A,split+.037,B,split+.037,k===0)
 if(k===0){
  f.box(east,1.886,78.524,.179,3.49,13.406,wall,M.CONCRETE,12)
 }else{
  const d=[[0,0],[67.616,70.754],[76.565,84.68],[90.464,93.087]][k]
  bar(east,north,east,d[0],false)
  bar(east,d[1],east,south,false)
 }
}
function arrow(q,x,y,z,right){
 const s=right?1:-1
 for(let t of [-1,1])q.beam([x,y+.103*t,z],[x+.115*s,y,z],.043,.024,paper,M.METAL)
}
function entry(f,l){
 const mid=(gate+exit)*.5,q=f.sub(mid,south+.853)
 q.box(0,3.43,0,13.317,1.139,.224,0x707474,M.METAL)
 q.box(0,4.032,0,13.463,.074,.288,0x969b96,M.METAL,31)
 q.box(2.709,3.071,.119,5.262,.413,.029,0x2e729c,M.METAL,61)
 q.box(-2.724,3.076,.124,5.271,.416,.032,0x595552,M.METAL,61)
 sign(q,0,3.658,.116,9.242,.553,'350 SHERMAN',paper,'Sans',760,6)
 sign(q,-2.73,3.088,.144,2.863,.301,'EXIT ONLY',paper,'Sans',620,2)
 sign(q,2.756,3.079,.139,3.809,.294,'PUBLIC PARKING',paper,'Sans',760,1)
 for(let s of [-1,1]){
  const u=s*2.724,c=s>0?0x40648a:0x9c3530
  q.box(u,2.737,-.383,4.718,.154,.177,c,M.METAL,63)
  q.box(u,2.574,-.893,4.571,.118,.167,steel,M.METAL,63)
  if(!l)continue
  for(let t of [-1,1]){
   const x=u+2.199*t
   if(s===1)arrow(q,x,3.081,.179,t>0)
   else{
    q.disk(x,3.079,.144,.119,.119,0xbf4d42,M.METAL,12)
    q.front(x,3.079,.151,.172,.047,paper,M.METAL)
   }
   q.pole(u+1.841*t,-.866,2.59,.903,.017,steel,M.METAL,.017,5,false)
  }
 }
 for(let [x,z,w,d]of portals){
  if(w<.2){
   f.pole(x,z,slab-.009,1.213,.083,0xe6ac4a,M.METAL,.082,7)
   if(l)f.pole(x,z,1.12,.099,.084,paper,M.MATTE,.084,7,false)
  }else{
   const a=f.sub(x,z+d/2)
   a.box(0,1.751,-d/2,w,3.199,d,wall,M.CONCRETE,15)
   a.box(0,1.763,.021,w-.04,1.411,.077,marker,M.METAL,61)
   if(!l)continue
   sign(a,0,2.228,.064,.195,.196,'P',paper,'Sans',720,1)
   for(let i=0;i<8;i++)a.front(0,1.969-i*.074,.062,i%3?.306:.226,.028,paper,M.MATTE)
  }
 }
}
function wayfinding(q,l,k){
 const y=decks[k]
 q.box(0,y+1.178,0,.794,1.697,.064,k===0?marker:0x597674,M.METAL,61)
 sign(q,0,y+1.437,.036,.593,.65,''+(k+1),paper,'Sans',670,1)
 if(l)sign(q,0,y+.776,.036,.654,.137,'LEVEL',paper,'Sans',700,4)
}
function towers(f,l){
 for(let [idx,[a,b,c,d]]of elevators.entries()){
  const x=(a+c)/2,z=(b+d)/2,h=idx===2?14.393:14.686
  f.box(x,(h+slab)/2,z,c-a,h-slab,d-b,idx===0?0xbfb5a5:wall,M.CONCRETE,31)
  f.box(x,h+.036,z,c-a+.147,.085,d-b+.139,cap,M.METAL,31)
  const face=idx===2?f.sub(x,d):f.sub(a,z,pi/2)
  for(let [j,y]of decks.entries()){
   const e=face.sub(0,0,0,y)
   e.box(0,1.183,.031,2.264,2.419,.105,steel,M.METAL,29)
   for(let s of [-1,1]){
    e.box(s*.508,1.124,.108,1.004,2.211,.077,0x92948e,M.METAL,29)
    if(l)e.front(s*.729,1.436,.151,.327,1.182,0xa6a69d,M.METAL)
   }
   e.box(0,2.271,.133,.418,.154,.052,dark,M.METAL,61)
   wayfinding(face.sub(1.581,.109),l,j)
   if(!l)continue
   sign(e,0,2.27,.165,.169,.101,''+(j+1),paper,'Sans',610,2)
   e.box(-1.312,1.151,.061,.12,.347,.121,0x4b4844,M.METAL,61)
   for(let delta of [-.064,.064])e.disk(-1.312,1.151+delta,.126,.029,.029,metal,M.CHROME,8)
   e.box(0,2.613,.217,2.472,.112,.553,steel,M.METAL,63)
   e.box(0,2.544,.259,1.331,.027,.182,0xffe7bb,M.GLOW,47)
  }
  if(l)for(let y of [1.038,3.201,5.261,7.526,9.819,11.816,13.608]){
   const t=idx===2?f.sub(x,b,pi):f.sub(c,z,-pi/2)
   t.front(0,y,.004,(idx===2?c-a:d-b)-.024,.021,low,M.STONE)
  }
 }
 // Enclosed return beside the little pedestrian opening on Ash.
 const p=f.sub(13.77,67.486,-pi/2)
 p.box(0,6.111,-1.731,7.542,11.914,3.462,0xb9b4a6,M.CONCRETE,31)
 p.box(0,12.095,-1.733,7.732,.091,3.689,0x70695f,M.METAL,31)
 for(let y of decks){
  serviceDoor(p,l,1.916,y,1.154,2.193,steel,true)
  if(l)p.front(-1.526,y+1.483,.01,2.179,.849,0x777268,M.TIN)
 }
 f.box(9.817,1.742,60.103,.893,3.206,4.061,wall,M.CONCRETE,15)
 f.box(9.793,1.674,67.458,.847,3.049,7.577,wall,M.CONCRETE,15)
}
function terminal(f,l,p){
 const [x,z]=p,q=f.sub(x,z,x<85?-pi/2:pi/2)
 q.box(0,1.058,0,.616,1.813,.741,steel,M.METAL,31)
 q.box(0,1.916,0,.698,.219,.826,0x4d7877,M.METAL,31)
 q.box(0,1.411,.366,.559,.733,.12,low,M.METAL,61)
 q.front(0,1.486,.428,.429,.295,0x273f45,M.WINDOW)
 if(l){
  q.box(0,1.014,.442,.338,.123,.136,dark,M.MATTE,61)
  q.front(0,1.151,.431,.293,.055,metal,M.METAL)
  sign(q,0,1.93,.416,.579,.118,'PARKING',paper,'Sans',710,1)
 }
}
// Original autumn artwork for the temporary mesh banner. A rising arc
// of overlapping plane-tree leaves breaks into angular fragments.
function leaves(){
 return pic('sherman arcing leaves',396,193,(g,w,h)=>{
  const ink=['#ed5539','#899a66','#ebc23d','#763a56','#008f90','#d4754a']
  g.fillStyle='#476270';g.fillRect(0,0,w,h)
  g.fillStyle='#203b5a'
  g.beginPath();g.moveTo(0,h);g.lineTo(0,97);g.bezierCurveTo(131,206,280,6,396,18)
  g.lineTo(w,h);g.fill()
  for(let i=0;i<9;i++){
   g.save()
   g.translate(8+i*49,137-11*i+16*Math.cos(i*.63))
   g.rotate((i%4-1.8)*.417)
   const size=[.712,1.183,.613,1.491,1.087,.726,1.326,.917,.752][i]
   g.scale(size,size)
   const edges=[[-2,49],[-1,17],[-32,31],[-26,16],[-49,6],[-32,1],[-36,-24],[-12,-12],
    [-15,-26],[-6,-23],[0,-57],[12,-31],[19,-36],[13,-8],[38,-19],[31,-5],[49,0],
    [26,16],[31,26],[3,17],[3,48]]
   for(let j=1;j<edges.length;j++){
    g.fillStyle=ink[(i*4+Math.floor(j/4))%ink.length]
    g.beginPath();g.moveTo(0,12);g.lineTo(...edges[j-1]);g.lineTo(...edges[j]);g.closePath();g.fill()
   }
   g.restore()
  }
  for(let i=0;i<32;i++){
   g.fillStyle=ink[i%6]
   const x=3+(i*49)%384,y=161-133*(x/w)+41*Math.sin(i*23)
   g.beginPath();g.moveTo(x,y+5);g.lineTo(x+6,y-4);g.lineTo(x-4,y);g.closePath();g.fill()
  }
 })
}
function banner(f,l){
 const z=south+.175,x=46.982,u=f.sub(x,z)
 u.box(0,5.941,0,21.596,11.592,.239,0xcfc7b5,M.CONCRETE,31)
 for(let y of [1.211,3.635,6.912,10.161,11.561])u.front(0,y,.122,21.583,.018,low,M.STONE)
 u.box(0,6.497,.171,20.932,9.838,.042,0x585651,M.METAL,61)
 sign(u,0,6.497,.196,20.778,9.696,leaves(),0xffffff)
 if(l)for(let j=-13;j<=13;j++)for(let y of [1.612,11.379])
  u.disk(j*.791,y,.197,.019,.019,metal,M.CHROME,6)
 f.box(51.291,5.943,north-.112,17.089,11.577,.178,0xb8af9c,M.CONCRETE,31)
}
function lights(f,l){
 for(let i=0;i<3;i++){
  const y=decks[i+1]-.591
  for(let x of [17.052,29.708,41.829,53.969,65.487,76.717,88.092]){
   for(let z of x>21&&x<78?[86.095]:[66.097,77.061,86.095]){
    f.box(x,y,z,2.167,.085,.312,steel,M.METAL,47)
    f.box(x,y-.058,z,2.042,.041,.273,0xffebca,M.GLOW,47)
    if(l)for(let d of [-.927,.927])f.box(x+d,y+.21,z,.019,.366,.039,steel,M.METAL,15)
   }
  }
  if(l)for(let x of [35.314,58.276,69.97]){
   const q=f.sub(x,86.287,pi/2,y-.183)
   q.box(0,0,0,2.393,.384,.105,marker,M.METAL,63)
   for(let s of [-1,1]){
    const u=s===1?q:q.sub(0,0,pi)
    sign(u,0,0,.055,1.919,.219,s>0?'EXIT   →':'RAMP   →',paper,'Sans',670,1)
   }
   for(let d of [-.997,.997])q.box(d,.315,0,.029,.278,.032,steel,M.METAL,15)
  }
 }
}
export function garageEdges(f,l){
 for(let k=0;k<4;k++)kerbs(f,l,k)
 for(let p of posts)terminal(f,l,p)
 towers(f,l)
 banner(f,l)
 entry(f,l)
 lights(f,l)
}
