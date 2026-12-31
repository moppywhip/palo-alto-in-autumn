// Palo Alto Central at 101 and 109 California Avenue. The four-storey
// hipped building turns through 45 degrees around an open entry court.
// Its neighbors on California and Park have lower flat roofs.
import {M} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {solid,prism,site,glass,west,east,south,plant} from './calParkFrame.js'
import {entrance,entryGrade} from './calParkRotunda.js'
import {stucco,white,lead,ink,brass,tile,eaves,blue,teal,darkWindow,awning,drain,chimney} from './calParkSpans.js'

const light=0xeee5cc
// The shops terminate on the two sides of the covered walkway. Its
// narrow east end opens to the garden with the restaurant conservatory.
const northBay=[
 267.958,13.644,267.958,18.059,265.431,20.366,273.789,29.51,
 272.924,30.301,277.869,35.709,280.931,32.712,280.931,13.644
]
const southBay=[
 269.489,33.441,268.624,34.232,260.265,25.089,256.501,28.53,
 255.992,29.568,254.954,29.568,254.954,40.332,273.137,40.332,274.539,38.965
]
const upper=[
 270.965,13.656,270.965,24.976,265.855,29.967,254.966,29.967,
 254.966,40.332,273.137,40.332,280.931,32.712,280.931,13.656
]

function hip(f,l){
 // Join the perpendicular runs with two real roof planes over the
 // middle diagonal. The ridge follows the high line of the scan.
 const p=(x,z,y)=>f.p(x,y,z)
 const v=[]
 for(let i=0;i<upper.length;i+=2)v.push(p(upper[i],upper[i+1],13.048))
 const a=p(259.931,34.813,17.658),b=p(270.326,34.813,17.658)
 const c=p(275.962,29.303,17.658),d=p(275.962,19.311,17.658)
 const face=(...ps)=>{
  const [A,B,C]=ps
  if((B[0]-A[0])*(C[2]-A[2])>(C[0]-A[0])*(B[2]-A[2]))ps.reverse()
  if(ps.length===3)f.b.tri(...ps,tile,M.FRENCH_TILE)
  else f.b.quad(...ps,tile,M.FRENCH_TILE)
 }
 face(v[0],v[1],c,d)
 face(v[1],v[2],b,c)
 face(v[2],v[3],a,b)
 face(v[3],v[4],a)
 face(v[4],v[5],b,a)
 face(v[5],v[6],c,b)
 face(v[6],v[7],d,c)
 face(v[7],v[0],d)
 for(let j=0;j<8;j++){
  const A=v[j],B=v[(j+1)%8]
  f.b.tube(A,B,.133,.133,eaves,M.PLANK,7,false)
  if(l)f.b.tube(A,[d,c,b,a,a,b,c,d][j],.119,.119,0xa3684e,M.FRENCH_TILE,6,false)
 }
 for(let [A,B]of[[a,b],[b,c],[c,d]])f.b.tube(A,B,.177,.177,tile,M.FRENCH_TILE,7,false)
 chimney(f,275.674,28.554,16.439,2.151)
 chimney(f,257.864,33.276,14.651,2.069)
 chimney(f,267.738,33.739,16.132,2.076)
 chimney(f,273.712,23.181,15.094,2.237)
}

function optician(f,l){
 const north=f.sub(280.932,13.631,south)
 const corner=f.sub(267.953,13.644,west)
 darkWindow(north,l,6.762,1.583,2.656,1.956,2)
 darkWindow(north,l,1.974,1.517,2.541,1.953,2)
 door(north,9.231,.088,1.927,2.648,lead,l,'109',true,M.GLASS,true,.108)
 door(corner,2.469,.083,1.986,2.578,lead,l,'109',true,M.GLASS,true,.125)
 for(let [q,x]of[[north,6.781],[corner,2.463]]){
  sign(q,x,2.064,.213,1.726,.176,'PALO ALTO VISION',brass,'Sans',570,2)
  sign(q,x,1.858,.215,1.281,.132,'OPTOMETRY',brass,'Sans',460,3)
 }
 // A single green awning rounds the corner above both doors.
 awning(north,l,8.351,11.737,2.876,teal,1.098,1.237)
 awning(corner,l,2.062,4.111,2.876,teal,1.098,1.237,2)
 if(!l)return
 // Pairs of frames on acrylic display shelves behind the dark glass.
 const t=north.sub(1.957,0)
 for(let j=0;j<3;j++){
  const y=.927+j*.332
  t.front(0,y,.047,2.245,.04,0xb4aea4,M.METAL)
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.527
   t.front(x,y+.088,.063,.272,.021,lead)
   for(let side of [-1,1]){
    const d=x+side*.084
    t.disk(d,y+.079,.071,.066,.054,ink,M.METAL,9)
    t.disk(d,y+.079,.078,.053,.037,[0x8d867b,0x604f42,0x808e8e][(i+j)%3],M.GLASS,9)
   }
  }
 }
}

function jeweler(f,l,g){
 // Small shop door in a recessed bay below the blue upper awning.
 solid(f,g,280.935,15.136,290.59,26.872,9.391,stucco)
 solid(f,g,286.412,13.643,290.595,15.191,3.212,stucco)
 solid(f,g,280.936,13.644,281.382,15.181,3.283,stucco)
 if(g)return
 const q=f.sub(290.589,13.639,south)
 q.box(4.826,6.396,-.846,9.658,6.684,1.718,stucco,M.STUCCO)
 for(let x of [.044,9.598])q.box(x,9.632,-6.503,.178,.536,13.233,stucco,M.STUCCO)
 for(let z of [-13.013,.016])q.box(4.821,9.648,z,9.369,.504,.187,stucco,M.STUCCO)
 q.flat(4.813,9.401,-6.573,9.326,12.972,0xbbb3a3,M.GRAVEL)
 for(let [x,y]of[[2.291,4.901],[2.207,7.995],[7.466,7.994]])darkWindow(q,l,x,y,2.296,1.218)
 awning(q,l,4.855,8.411,8.938,blue,.835,.894)
 const shop=q.sub(6.824,-1.488)
 glass(shop,l,0,1.529,.015,4.633,2.294,4,ink,0x727674,M.GLASS,.056)
 door(shop,1.546,.108,1.167,2.597,ink,l,'101',false,M.GLASS,true,.248)
 sign(shop,-.682,2.831,.152,2.238,.443,'Montoya',brass,'Serif',560,2)
 sign(shop,-.67,2.486,.159,1.347,.176,'JEWELERS',light,'Sans',540,3)
 darkWindow(q,l,2.133,1.765,1.944,1.657,1)
 for(let p of [q.sub(2.166,.019),shop.sub(-.833,.033)]){
  p.box(0,.942,.049,1.749,.229,.176,lead,M.PLANK)
  if(!l)continue
  for(let i=-1;i<=1;i++){
   const x=i*.554
   p.front(x,1.341,.096,.38,.463,i===0?0x3b3c3d:0xddd2bd,M.FABRIC)
   for(let a of [-1,1])p.beam([x+a*.149,1.526,.115],[x,1.218,.115],.019,.016,brass,M.METAL)
   p.disk(x,1.212,.131,.038,.048,0xd4b25a,M.METAL,8)
  }
 }
 const eastFace=f.sub(290.599,20.24,east)
 for(let y of [4.941,7.854])for(let x of [-4.072,.822,4.513])darkWindow(eastFace,l,x,y,2.074,1.338,2,M.BLINDS)
 const walk=f.sub(285.728,26.877)
 for(let u of [-2.237,2.275]){
  darkWindow(walk,l,u,4.969,2.504)
  darkWindow(walk,l,u,7.922,2.512)
 }
 door(walk,2.38,.043,1.117,2.573,lead,l,'',false,M.GLASS)
 plant(f,l,285.094,18.647,9.402,1.457,1.629,.759)
 plant(f,l,287.778,23.137,9.402,1.819,1.463,.783)
}
function overlook(q,l,x,y,w){
 // Return piers around the open end of the residential gallery.
 q.front(x,y,.031,w,1.708,0x857461,M.STUCCO)
 glass(q,l,x+.285,y-.154,.06,w*.623,1.341,3,lead,0x6f7370,M.GLASS,.052)
 q.box(x,y-.908,.321,w+.089,.543,.692,stucco,M.STUCCO)
 q.box(x,y+.911,.311,w+.093,.314,.687,stucco,M.STUCCO)
 for(let s of [-1,1])q.box(x+s*(w*.5+.071),y,.315,.173,2.074,.674,stucco,M.STUCCO)
 q.box(x,y-.629,.328,w+.211,.056,.722,white,M.CONCRETE)
}
function upperWalls(f,l){
 const n=f.sub(280.929,13.646,south)
 f.box(269.487,6.791,16.976,3.025,6.594,6.653,stucco,M.STUCCO)
 f.pole(268.297,13.97,3.593,6.517,.372,stucco,M.STUCCO,.372,10)
 f.box(269.831,10.641,16.975,2.328,1.331,6.389,white,M.STUCCO)
 f.box(269.881,10.881,21.728,2.457,1.277,3.201,stucco,M.STUCCO)
 for(const y of [5.429,8.761,11.757]){
  if(y<6){
   overlook(n,l,5.952,y,4.455)
   awning(n,l,5.94,5.605,6.239,0x27483b,.865,1.016)
  }else darkWindow(n,l,6.672,y,3.362,1.193,3)
  overlook(n,l,1.732,y,2.913)
 }
 drain(n,3.468,10.716)
 const w=f.sub(254.948,34.961,west)
 for(let u of [-2.336,2.036]){
  if(u<0){
   darkWindow(w,l,u,1.776,2.011,1.884,1)
   awning(w,l,u,2.341,2.759,blue,1.148,.844)
  }else{
   door(w,u,.062,2.276,2.656,ink,l,'',true,M.GLASS)
   w.box(u,3.054,.285,3.516,.52,.629,stucco,M.STUCCO)
  }
  darkWindow(w,l,u,5.179,u<0?2.521:1.926,1.991)
  if(u>0)overlook(w,l,u,8.725,3.742)
  else darkWindow(w,l,u,8.674,3.229,1.283,2)
  darkWindow(w,l,u,11.62,2.34,1.409)
 }
 drain(w,4.712,10.707)
 const s=f.sub(264.118,40.341)
 for(let [u,w]of[[-7.237,1.824],[-2.921,2.081],[1.712,2.257],[6.617,2.811]])darkWindow(s,l,u,11.672,w,1.351)
 const e=f.sub(280.953,22.334,east)
 for(let y of [11.591])for(let u of [-8.341,-3.542,1.114,6.941])darkWindow(e,l,u,y,2.551,1.342)
 // The inside faces of the taller roof are visible above the bridges.
 const court=f.sub(268.398,27.462,Math.atan2(4.991,-5.11))
 for(let u of [-1.867,1.872]){
  darkWindow(court,l,u,11.816,2.107,1.498)
 }
 const diagonal=f.sub(277.041,36.534,Math.atan2(-7.62,7.794))
 for(let y of [5.006,8.379,11.683]){
  for(let u of [-2.966,2.492])darkWindow(diagonal,l,u,y,2.834,1.648)
 }
}
function central(f,l,g){
 prism(f,g,northBay,3.716,stucco)
 prism(f,g,southBay,3.716,stucco)
 jeweler(f,l,g)
 entrance(f,l,g)
 if(g)return
 prism(f,null,upper,13.046,stucco,M.STUCCO,3.716)
 hip(f,l)
 optician(f,l)
 upperWalls(f,l)
}
export const centralSites=[site(65537,17.658,central,entryGrade)]
