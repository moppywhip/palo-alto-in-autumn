import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {paint} from './motors.js'

// The additional parking structure behind the clinic. The tall screens,
// stair enclosures and steel outriggers have independent footprints. A
// deep corner trellis marks the north end of the lane by the courtyard.
const lane=b=>village(b).sub(85.186,-124.913,-.0153)
const origin=lane(null)
const W=64.641,Z=-39.214,S=-5.033,clear=3.309
const deck=[.17,3.451,6.746,10.044,13.409]
const garage=(x,z,y)=>x>=.081&&x<=W&&z>=Z&&z<=S+.211?y:null
const rose=0xae6756,red=0x8e4233,coral=0xbe715f,rust=0x933c2a,clay=0xc78364
const dark=0x393d3f,bronzed=0x575550,warm=0xf2e5ca,oak=0x8e6344,glow=0xffebbf
const sage=0x8f9c91,glassBlue=0x567176,screen=0x746f67,ivory=0xe2d4be,rock=0xc6c2b4
const concrete=0xbcb4a8,cool=0xa6a5a1,fresh=0xdbd7cd,buff=0xdabf9e,shade=0x8f8578
const soil=0x80624b,fern=0x557442,olive=0x63743c,ivy=0x416138,steel=0x959999
const railGrey=0x69777b,dove=0xf4f1e8,blue=0x16649b,teal=0x207780,white=0xfdf8e8,yellow=0xf9c146
const route=[83.531,-165.296,83.411,-146.177,83.849,-130.923,86.681,-126.572,87.114,-123.976,135.468,-124.343,150.418,-124.519,150.372,-131.384,148.094,-136.453,145.806,-161.766,123.981,-164.601,88.486,-164.527]
const pavement=surface(route,deck[0]-.006,0xb9b4ac,M.CONCRETE)
const gardenPath=surface([81.879,-165.196,82.082,-169.462,101.553,-169.668,115.809,-169.908,120.221,-170.748,123.986,-172.913,125.638,-177.14,124.081,-181.364,121.159,-183.873,118.532,-184.899,108.161,-184.817,107.667,-189.296,119.777,-189.615,124.639,-188.316,128.327,-185.866,130.071,-182.83,130.993,-178.026,130.417,-173.885,128.454,-170.438,124.688,-167.778,116.922,-165.49,102.818,-164.395,96.344,-164.123,86.653,-163.787],.16,0xc89c82,M.CONCRETE)
// Fanned beds sit within the mapped path outlines. Keep the two main
// axes and their radial crossings open down the full length of the walk.
const court=surface([84.076,-179.38,84.583,-169.321,116.081,-169.73,119.415,-171.145,121.522,-173.51,122.824,-176.118,123.269,-178.731,122.751,-181.798,121.097,-184.735,118.187,-186.847,115.178,-187.912,86.443,-187.776],.155,0xc7826f,M.CONCRETE)
const beds=[
 [120.5,-181,120.9,-178.7,120.4,-176.7,120,-175.8,117.1,-178.8,120,-181.9],
 [117.1,-184.8,118.6,-183.7,115.5,-180.4,110.3,-185.6,114.9,-185.6],
 [117.8,-172.8,115.7,-171.9,110.6,-171.8,115.5,-177.1,118.7,-173.8],
 [112.7,-179.8,107.4,-179.7,107.4,-185.2],
 [112.8,-177.5,107.5,-171.8,107.4,-177.4],
 [99.8,-179.6,105.1,-184.9,105.1,-179.7],
 [102.4,-185.5,98.1,-181.2,98,-185.5],
 [99.9,-177.3,105.1,-177.4,105.1,-172.2],
 [95.7,-185.5,95.8,-181.3,91.4,-185.5],
 [98.4,-171.7,98.3,-175.6,102.3,-171.8],
 [88.1,-185.5,94.3,-179.5,86.3,-179.3,86.4,-180.6,87.6,-185.4],
 [92,-171.7,95.9,-175.7,96,-171.7],
 [86,-171.6,86.2,-177,94.1,-177.1,88.7,-171.7]
]
const earth=beds.map(d=>surface(d,.171,soil,M.SOIL))
const rampStart=55.903,rampEnd=13.816,rampEdge=59.127,rampWest=10.578
const up=x=>x<rampEnd?deck[1]:x>rampStart?deck[0]:deck[0]+(deck[1]-deck[0])*(rampStart-x)/(rampStart-rampEnd)
export function urbanDeckHeight(x,z){
 const X=x-origin.x,V=z-origin.z
 if(X< -6||V< -61||X>97||V>53)return null
 const u=X*origin.u+V*origin.v,t=V*origin.u-X*origin.v
 if(t>=S&&t<=-.234&&u>=rampWest-.233&&u<=rampEdge+.358)return up(u)
 return garage(u,t,deck[0])??gardenPath.at(x,z)??court.at(x,z)??pavement.at(x,z)
}
const rows=[-7.938,-18.756,-24.884,-36.08],columns=[4.198,12.154,20.231,28.308,36.385,44.462,52.539,60.616]
const pitch=2.6923333,left=12.154
const parkAt=(i,j)=>[left+(j+.5)*pitch,rows[i]]
const choices=[
 [0,1,3,4,5,7,8,9,12,13,14],
 [0,2,4,6,7,8,10,13,14],
 [1,3,4,5,6,8,10,11,13,14],
 [0,2,3,5,6,8,9,10,12,13,14]
]
export const urbanDeckCars=[]
for(let i=0;i<4;i++)for(let j of choices[i]){
 const [x,z]=parkAt(i,j),R=rng(i*281+j*77+751)
 for(let level=0;level<5;level++){
  // The upper vehicles are above closed stalls on the ground tier.
  if(level===4&&(i!==3||j!==2))continue
  if(level===3&&R()>.35||level===2&&R()>.52||level===1&&R()>.66)continue
  const q=origin.sub(x+R.b(-.073,.073),z+R.b(-.127,.127),R.b(-.025,.025)+pi*(i%2===0?.5:-.5)+(R()>.866?pi:0))
  urbanDeckCars.push([q.x,q.z,q.a,R.pick([0,1,2,2,4,6,8,8,10]),R.pick(paint),deck[level]+.004])
 }
}
const angle=pi*.5
const leftEdges=[[-7.794,5.47],[-21.711,7.614],[-34.935,8.394]]
const tower=[[6.959,-2.763,7.268,5.318],[61.17,-36.642,6.03,4.982]]
const stairStops=[[9.021,-6.391],[48.781,-5.579]]
const protect=[[-32.286,0],[-31.038,0],[-29.893,0],[-25.135,0],[-18.138,0],[-17.191,0]]
const westBollards=[[-26.236,1.025],[-25.57,.927],[-25.838,2.297],[-18.374,1.184],[-17.873,2.116]]
const gardenArbor=[[87.749,-166.386],[93.866,-166.418],[99.816,-166.552],[106.183,-166.622],[112.752,-166.807],[118.408,-167.074],[122.847,-168.438],[126.341,-170.883],[128.119,-174.595],[128.58,-178.068],[127.548,-181.755],[125.61,-184.624],[122.428,-186.438],[118.804,-187.062],[113.121,-186.996],[109.844,-187.052]]
const gardenSeats=[[89.307,-164.793,pi],[100.151,-165.193,pi],[110.713,-165.463,pi]]
function arborPoints(){
 return gardenArbor.map(([x,z],j,p)=>{
  const [a,b]=p[max(0,j-1)],[A,B]=p[min(p.length-1,j+1)]
  return [x,z,atan2(B-b,A-a)]
 })
}
const stakes=arborPoints()
export function urbanDeckGuests(dine,stand){
 const f=village(null)
 for(let i of [0,2])dine(f.sub(...gardenSeats[i],.16),i?24:33)
 stand(f.sub(90.418,-165.604,1.19),25)
 stand(f.sub(83.492,-158.011,.048),34)
 stand(f.sub(108.137,-168.928,-.937),30)
}
export function urbanDeckFoot(g,r){
 if(r[0]!==62571)return false
 const f=lane(null),p=village(null)
 for(let bed of earth)g.poly(bed.path,.043)
 for(let [x,z,w,d]of tower)g.rect(f,x,z,w,d,.082)
 for(let [z,d]of leftEdges)g.rect(f,.649,z,1.286,d)
 for(let x of columns)for(let z of [-5.247,-21.744,-38.689])g.rect(f,x,z,.512,.633)
 for(let n of [S,Z])g.rect(f,W*.5,n,W,.203)
 g.rect(f,W-.168,-22.106,.307,34.242)
 g.rect(f,34.808,-.164,48.603,.191)
 g.rect(f,rampWest,-2.582,.189,4.863)
 for(let [z,x]of protect)g.post(f,x,z,.118)
 for(let [z,x]of westBollards)g.post(f,x,z,.112)
 for(let z of [-7.73,-21.748,-34.641])g.rect(f,58.17,z,.543,.489)
 for(let [x,z,a]of stakes)for(let t of [-1,1])g.post(p.sub(x,z,a),0,t*1.519,.149)
 for(let i=2;i<5;i++)g.rect(p.sub(...stakes[i]),3.103,-2.868,6.221,1.526)
 for(let [x,z,a]of gardenSeats)g.rect(p.sub(x,z,a),0,0,2.165,.638)
 for(let [x,z]of stairStops)g.post(f,x,z,.071)
 driverFoot(g,urbanDeckCars.filter(q=>q[5]<1))
 return true
}
function plate(q,x,z,w,d,y,c=concrete,m=M.CONCRETE,t=.214){
 q.box(x,y-t*.5,z,w,t,d,c,m)
}
function deckFloor(q,j,l){
 const y=deck[j],h=j?.254:.106
 plate(q,W*.5,(S+Z)*.5,W,S-Z,y,j?concrete:cool,M.CONCRETE,h)
 // Return beams and the central line of square columns are visible
 // through the open sides. Keep the two drive aisles continuous.
 for(let x of columns){
  if(j<4)for(let z of [-5.247,-21.744,-38.689]){
   const u=q.sub(x,z,0,y)
   u.box(0,clear*.5,0,.521,clear,.639,rock,M.CONCRETE)
   u.box(0,.307,0,.55,.617,.662,j?rock:ivory,M.CONCRETE)
   if(!j&&l){
    u.front(0,1.513,.328,.385,.724,teal,M.METAL)
    sign(u,0,1.532,.339,.282,.383,'1',white,'Sans',692)
   }
  }
  if(j)q.box(x,y-.381,-21.975,.476,.267,34.042,rock,M.CONCRETE)
 }
 if(j===0||l){
  for(let t=0;t<4;t++){
   let z=rows[t]
   streetBay(q,left+.5*pitch,z,-pi*.5,15,l,pitch,y,4.924,white)
   for(let i=0;i<15;i++){
    const x=left+(i+.5)*pitch
    if((j<1||l>1)&&t%3===0)q.box(x,y+.046,z+(t===0?1:-1)*2.128,1.511,.117,.161,rock,M.CONCRETE)
   }
  }
  if(l)for(let z of [-13.124,-30.428])for(let [x,a]of [[7,pi],[19,0],[39,pi],[55.508,0]])pointSign(q,x,z,a,y,dove,.92)
 }
 if(!j){
  for(let n=0;n<2;n++){
   let x=16.196+n*10.821
   let p=q.sub(x,-18.531,-pi*.5,y)
   p.flat(0,.014,0,4.978,2.472,0x445762,M.WHITELINE)
   for(let i=0;i<7;i++)p.sub(-2.052+i*.635,.027,.739).flat(0,.022,0,.093,1.481,blue,M.WHITELINE)
  }
 }
 if(j===4)return
 for(let z of [-7.73,-21.748,-34.641])q.box(58.17,y+1.636,z,.549,3.265,.491,rock,M.CONCRETE)
 if(l)for(let x=6.5;x<W;x+=8.07)for(let z of [-13.399,-30.416]){
  const v=q.sub(x,z,0,y+2.938)
  v.box(0,0,0,1.469,.126,.147,bronzed,M.METAL)
  v.box(0,-.073,0,1.371,.047,.126,glow,M.GLOW)
  if(j===0||l>1)for(let d of [-.589,.587])v.pole(d,0,.042,.16,.011,steel,M.METAL)
 }
}
// The angled silver lattice is carried by thin rust-painted steelwork.
// Uprights are paired and set proud of the cream spandrels.
function upperShade(q,w,from,to,n,l){
 const u=q.sub(0,0,0,to),run=w/n
 for(let j=0;j<=n;j++){
  const x=run*j-w*.5
  u.box(x,(from-to)/2,.38,.127,to-from+.116,.119,rust,M.METAL)
  u.box(x-.072,.059,.37,.319,.141,.267,red,M.METAL)
  u.box(x,.146,.168,.101,.169,2.44,red,M.METAL)
  if(l){
   u.box(x-.016,(from-to)/2,.475,.066,to-from,.06,coral,M.METAL)
   u.beam([x,-.414,.365],[x,.118,1.107],.049,.057,red,M.METAL)
   for(let y of deck)if(y>from-.064)u.box(x,y-to+.27,.183,.078,.122,.466,red,M.METAL)
  }
 }
 for(let z of [-.873,.106,1.205]){
  u.box(0,.209,z,w+.644,.104,.118,railGrey,M.METAL)
 }
 for(let i=0;i<round(w/.473);i++){
  const x=i*.473-w*.5+.147
  u.box(x,.279,.115,.147,.119,2.534,steel,M.METAL)
  if(l)u.box(x,.346,.121,.154,.036,2.561,cool,M.METAL)
 }
}
function gallery(q,w,n,l,high,ribs=true,planters=false){
 for(let j=1;j<deck.length;j++){
  const y=deck[j]
  q.box(0,y+.166,.034,w+.081,1.043,.277,ivory,M.CONCRETE)
  q.box(0,y-.294,.089,w+.079,.101,.233,tint(rock,.88),M.CONCRETE)
  if(j===4)q.box(0,y+.887,.135,w,.087,.085,railGrey,M.METAL)
  q.box(0,y+.732,.022,w,.093,.339,fresh,M.CONCRETE)
  if(l){
   q.box(0,y-.174,.18,w,.019,.061,shade,M.CONCRETE)
   for(let k=1;k<n;k++)q.front((k/n-.5)*w,y+.129,.193,.017,.898,0xafa38e,M.CONCRETE)
   if(j===4||l>1)for(let i=0;i<=n*2;i++)q.box(w*(i/(n*2)-.5),y+.817,.119,.043,.198,.045,railGrey,M.METAL)
   if(planters){
    let R=rng(57+j)
    for(let i=0;i<n*3;i++)if(R()>.3){
     const x=R.b(-w*.488,w*.488)
     bush(q,x,y+.665,-.081,.238,R.b(.158,.341),R.pick([ivy,fern,olive]),R,l)
     if(l>1)for(let m=0;m<3;m++){
      let a=x+R.b(-.227,.228),H=R.b(.253,.794)
      for(let k=0;k<H;k+=.095)q.disk(a+.026*cos(k*7),y+.713-k,.214,.058,.082,R.pick([ivy,fern,olive]),M.MATTE,6)
     }
    }
   }
  }
 }
 if(ribs)upperShade(q,w-.46,deck[1],high,n,l)
}
function edges(f,l){
 const mid=(S+Z)*.5
 gallery(f.sub(.088,mid,pi/2),S-Z,7,l,15.83)
 gallery(f.sub(W-.058,mid,-pi/2),S-Z,7,l,16.466)
 gallery(f.sub(29.214,Z,pi),58.47,7,l,16.195,false,true)
 upperShade(f.sub(40.903,Z,pi),34.883,deck[1],16.211,7,l)
 gallery(f.sub(33.686,S),61.408,8,l,15.831,false)
 gallery(f.sub(1.507,S),3.009,1,l,15.907,false)
 for(let x of [1.381,W-1.346]){
  const q=f.sub(x,-21.813,x===1.381?pi/2:-pi/2)
  for(let u of [-14.493,-9.46,-4.933,.084,5.071,10.124,15.251])q.box(u,8.291,0,.422,10.057,.484,ivory,M.CONCRETE)
 }
 for(let z of [Z,S])f.box(W/2,1.774,z,W,.12,.196,shade,M.CONCRETE)
 f.box(W-.213,1.748,-22.159,.369,3.297,34.279,buff,M.CONCRETE)
 f.box(W/2,1.739,S,W,3.281,.251,buff,M.CONCRETE)
 f.box(W/2,1.739,Z,W,3.224,.244,buff,M.CONCRETE)
 for(let [a,w]of leftEdges){
  const p=f.sub(.649,a,pi/2)
  p.box(0,1.765,0,w,3.253,1.291,buff,M.CONCRETE)
  p.box(0,.297,.615,w+.029,.458,.193,ivory,M.STONE)
  if(l){
   for(let i=0;i<5;i++)p.front(0,.841+.627*i,.66,w,.022,shade)
   for(let j=-1;j<=1;j++)p.front(j*w*.314,1.718,.671,.022,2.839,shade)
  }
 }
}


function stairs(f,l){
 for(let [i,[x,z,w,d]]of tower.entries()){
  const high=i?17.402:18.201
  const p=f.sub(x,z,i?pi:0)
  p.box(0,high*.5,0,w,high,d,buff,M.STUCCO)
  p.box(0,high-.289,0,w+.274,.151,d+.267,rock,M.CONCRETE)
  p.box(0,high-.078,0,w+.397,.184,d+.395,ivory,M.CONCRETE)
  p.flat(0,high+.019,0,w-.2,d-.249,steel,M.ROOF)
  for(let s of [-1,1]){
   const u=p.sub(s*w*.482,0,-s*pi*.5)
   for(let n=1;n<5;n++){
    let y=deck[n]
    pane(u,0,2.194,y+.337,y+2.603,2,bronzed,M.WINDOW,l,.171,y+2.058,.056,glassBlue)
    u.box(0,y+.299,.118,2.387,.094,.289,ivory,M.CONCRETE)
   }
   if(s===-1&&!i){
    u.box(0,1.781,.164,3.441,3.226,.298,cream,M.STUCCO)
    let doorLine=u.sub(0,.35)
    entry(doorLine,0,0,1.788,2.874,bronzed,l,'',true,2.279,.177,true)
    doorLine.front(0,2.59,.069,1.43,.371,teal,M.METAL)
    sign(doorLine,0,2.577,.079,1.313,.144,'ELEVATOR',dove,'Sans',638)
    doorLine.box(0,2.906,.626,2.873,.182,1.631,rock,M.STONE)
   }
  }
  const q=p.sub(0,d*.5)
  for(let n=0;n<5;n++){
   const y=deck[n]
   q.box(0,y+.03,.088,w+.127,.291,.31,ivory,M.CONCRETE)
   for(let s of [-1,1])pane(q,s*1.622,1.535,y+.702,y+2.753,2,bronzed,M.BLINDS,l,.087,y+2.266,.046,glassBlue)
   let u=q.sub(0,.162)
   u.front(0,y+1.746,.02,1.198,1.661,teal,M.METAL)
   sign(u,0,y+2.192,.048,.933,.195,'LEVEL',white,'Sans',655,3)
   sign(u,0,y+1.541,.052,.783,.905,String(n+1),white,'Sans',671)
  }
  if(l)for(let j=0;j<10;j++){
   const y=.94+1.58*j
   q.front(0,y,.034,w,.018,shade)
  }
 }
 let doorLine=f.sub(rampWest,-2.657,-pi*.5,deck[1]-.187)
 doorLine.box(0,1.631,.125,3.724,3.23,.216,buff,M.STUCCO)
 doorLine.box(0,1.244,.241,1.588,2.347,.105,bronzed,M.METAL)
 doorLine.box(0,1.246,.301,1.468,2.216,.086,sage,M.METAL)
 doorLine.front(0,1.717,.356,.761,.441,dove,M.METAL)
 sign(doorLine,0,1.712,.371,.636,.217,'STAIRS',teal,'Sans',658)
 doorLine.box(-.517,1.181,.397,.239,.038,.091,steel,M.CHROME)
}
function foldedRamp(f,l){
 const z=(S-.191)/2,span=-S-.204
 for(let level=0;level<4;level++){
  const v=f.sub(0,0,0,deck[level]-deck[0]),p=v.sub(0,z)
  for(let [a,b]of [[rampWest,rampEnd],[rampEnd,rampStart],[rampStart,rampEdge]]){
   const y=up(a),Y=up(b)
   p.beam([a,y-.134,0],[b,Y-.134,0],.268,span,cool,M.CONCRETE)
   p.beam([a,y+.218,span*.5],[b,Y+.218,span*.5],1.039,.203,ivory,M.CONCRETE)
   p.beam([a,y+.759,span*.5],[b,Y+.759,span*.5],.089,.246,fresh,M.CONCRETE)
   p.beam([a,y+1.073,span*.5],[b,Y+1.073,span*.5],.066,.069,railGrey,M.METAL)
   p.beam([a,y+.084,-span*.5],[b,Y+.084,-span*.5],.181,.189,rock,M.CONCRETE)
   if(l)p.beam([a,y-.148,span*.5+.112],[b,Y-.149,span*.5+.112],.027,.029,shade,M.CONCRETE)
  }
  let n=19
  for(let j=0;j<=n;j++){
   const x=rampWest+j*(rampEdge-rampWest)/n
   p.box(x,up(x)+.931,span*.5,.057,.347,.068,railGrey,M.METAL)
   if(l&&level===0&&j>=2&&j<n-1){
    const Y=up(x)
    p.beam([x-.64,up(x-.64)+.011,.094],[x+.64,up(x+.64)+.011,.094],.011,.088,dove,M.WHITELINE)
   }
  }
  if(l&&level<2)for(let x of [15.718,29.047,43.627,55.017]){
   p.box(x,up(x)+2.957,-.064,.128,.086,1.511,bronzed,M.METAL)
   p.box(x,up(x)+2.909,-.056,.117,.026,1.427,glow,M.GLOW)
  }
 }
 for(let k=0;k<7;k++){
  const x=rampWest+.143+k*8.015
  f.box(x,7.434,-.622,.452,14.734,.441,ivory,M.CONCRETE)
  f.box(x,7.211,-4.736,.413,14.377,.448,rock,M.CONCRETE)
 }
 upperShade(f.sub(34.752,-.542),48.071,deck[1],17.596,10,l)
 if(l){
  for(let j=0;j<4;j++){
   let p=f.sub(51.314,-.022,0,deck[j]-.163)
   p.front(0,1.169,.024,1.496,.578,teal,M.METAL)
   sign(p,-.003,1.19,.045,1.323,.405,'‹  '+(j+2),white,'Sans',589)
  }
 }
}
function entryLane(f,l){
 for(let j=0;j<2;j++){
  const p=f.sub(.048,j?-13.987:-27.973,pi/2),w=j?7.352:5.427
  p.box(0,2.98,.313,w,.31,.746,screen,M.METAL)
  p.front(0,2.991,.692,w-.042,.271,teal,M.METAL)
  sign(p,0,2.996,.72,w*.371,.282,j?'EXIT':'PARKING',white,'Sans',663,4)
  for(let x of [-w*.372,w*.372]){
   p.box(x,2.719,.329,.458,.147,.227,bronzed,M.METAL)
   for(let k of [-1,0,1])p.disk(x+.121*k,2.721,.451,.048,.046,k===0?0x269b63:dark,k===0?M.GLOW:M.MATTE,9)
  }
  if(l){
   p.front(0,2.718,.321,w*.515,.143,yellow,M.METAL)
   for(let k=-3;k<4;k++)p.beam([k*.342-.036,2.649,.348],[k*.342+.116,2.787,.348],.087,.013,bronzed,M.METAL)
   for(let x of [-1.346,1.336])p.pole(x,.328,2.741,.216,.009,steel,M.METAL)
   for(let i=-2;i<=2;i++)p.flat(i*.846,.186,-.189,.344,1.091,dove,M.WHITELINE)
  }
 }
 for(let [z,x]of [...protect,...westBollards]){
  let p=f.sub(x,z,pi/2)
  p.pole(0,0,.142,.874,.094,red,M.METAL,.094,9)
  p.pole(0,0,.871,.08,.098,white,M.METAL,.098,9)
  p.pole(0,0,1.016,.054,.096,coral,M.METAL,.058,8)
 }
 let p=f.sub(.021,-21.716,pi/2)
 p.box(0,1.967,.138,3.792,1.122,.138,teal,M.METAL)
 p.box(0,2.509,.134,3.92,.072,.18,sage,M.METAL)
 p.front(-1.496,1.977,.217,.753,.812,dove)
 sign(p,-1.494,1.977,.241,.677,.719,'P',teal,'Sans',748)
 sign(p,.297,2.145,.239,2.57,.241,'PALO ALTO CENTER',white,'Sans',673)
 sign(p,.331,1.817,.231,2.148,.206,'Parking',white,'Sans',591)
 for(let [x,z]of stairStops){
  const q=f.sub(x,z,pi)
  q.pole(0,0,.13,1.83,.04,railGrey,M.METAL)
  q.box(0,1.613,0,.549,.794,.072,blue,M.METAL)
  q.front(0,1.554,.041,.491,.551,dove)
  sign(q,0,1.608,.047,.463,.187,'P',blue,'Sans',692)
  sign(q,0,1.452,.052,.419,.087,'ACCESS',blue,'Sans',694)
 }
}


function arbor(f,l){
 const q=village(f.b),R=rng(17619)
 for(let i=0;i<stakes.length;i++){
  const p=q.sub(...stakes[i])
  for(let s of [-1,1]){
   let z=s*1.519
   p.pole(0,z,.126,2.681,.172,rose,M.STUCCO,.162,l?10:7)
   p.pole(0,z,.128,.153,.214,clay,M.STONE,.204,10)
   p.pole(0,z,2.704,.203,.217,rock,M.STONE,.236,9)
   p.pole(0,z,2.871,.092,.274,ivory,M.CONCRETE,.271,9)
   if(l)p.pole(0,z,2.608,.068,.187,ivory,M.STONE,.194,10)
  }
  p.box(0,2.938,0,.196,.222,3.811,sage,M.PLANK)
  if(i===0){
   for(let j=-1;j<=1;j++){
    const u=p.sub(j*.287,0)
    for(let k=0;k<13;k++){
     const at=n=>[0,2.878+.631*sin(n*pi/13),1.669*cos(n*pi/13)]
     u.beam(at(k),at(k+1),.108,.094,sage,M.PLANK)
    }
   }
  }
  if(i+1===stakes.length)continue
  const [x,z,a]=stakes[i],[X,Z,A]=stakes[i+1],dx=X-x,dz=Z-z
  for(let s of [-1,1]){
   const b=s*1.521
   q.beam([x-b*sin(a),2.98,z+b*cos(a)],[X-b*sin(A),2.98,Z+b*cos(A)],.199,.184,sage,M.PLANK)
   if(l)q.beam([x-b*sin(a),2.81,z+b*cos(a)],[X-b*sin(A),2.81,Z+b*cos(A)],.148,.091,tint(sage,.839),M.PLANK)
  }
  const n=max(4,round(hypot(dx,dz)/.421)),yaw=atan2(sin(A-a),cos(A-a))
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,p=q.sub(x+dx*t,z+dz*t,a+yaw*t)
   p.box(0,3.121,0,.123,.162,3.854,0xa2aa9e,M.PLANK)
   if(l)p.box(0,3.211,0,.128,.035,3.901,0xc6c9ba,M.PLANK)
  }
  if(i>=2&&i<5){
   p.box(3.103,.372,-2.868,6.221,.472,1.494,clay,M.STUCCO)
   p.box(3.103,.593,-2.868,6.221,.088,1.526,ivory,M.STONE)
   p.flat(3.103,.641,-2.865,6.101,1.355,soil,M.SOIL)
   for(let j=0;j<7;j++)bush(p,.429+j*.849,.641,-2.846,.484,R.b(.632,1.163),R.pick([fern,ivy,olive]),R,l)
  }
 }
 for(let [x,z,a]of gardenSeats){
  const p=q.sub(x,z,a)
  for(let j=-2;j<3;j++)p.box(0,.61,-.016+.106*j,2.136,.061,.086,oak,M.PLANK)
  for(let j=0;j<4;j++)p.box(0,.749+.107*j,-.273-.023*j,2.153,.087,.054,oak,M.PLANK)
  for(let s of [-1,1]){
   const x=s*.847
   p.box(x,.552,.014,.092,.087,.643,bronzed,M.METAL)
   p.box(x,.348,.012,.079,.438,.256,bronzed,M.METAL)
   p.beam([x,.543,-.214],[x,1.122,-.361],.071,.084,bronzed,M.METAL)
   if(l)trace(p,[[x,.57,.266],[x,.829,.214],[x,.838,-.102],[x,.793,-.314]],.026,bronzed)
  }
 }
 if(l){
  q.box(87.17,2.95,-167.366,1.416,.101,.091,sage,M.PLANK)
  let p=q.sub(86.479,-167.384,pi/2)
  p.box(0,2.392,.113,.455,.706,.061,glassBlue,M.METAL)
  p.front(0,2.391,.15,.392,.658,teal,M.METAL)
  sign(p,0,2.494,.169,.313,.099,'CLARK',white,'Sans',638)
  sign(p,0,2.288,.17,.282,.202,'→',white,'Sans',707)
  p.pole(0,.12,2.71,.344,.026,steel,M.METAL)
 }
}
export const urbanDeck={62571(b,r,l){
 const f=lane(b)
 pavement.draw(b)
 gardenPath.draw(b)
 northGarden(b,l)
 for(let j=0;j<deck.length;j++)deckFloor(f,j,l)
 edges(f,l)
 foldedRamp(f,l)
 stairs(f,l)
 entryLane(f,l)
 arbor(f,l)
}}


function northGarden(b,l){
 let f=village(b),R=rng(14202)
 court.draw(b)
 for(let i=0;i<beds.length;i++){
  const d=beds[i]
  earth[i].draw(b)
  let x=0,z=0,n=d.length/2
  for(let j=0;j<n;j++){x+=d[j*2]/n;z+=d[j*2+1]/n}
  const fill=i%3?0x5e6734:0x718231
  let accent=R.pick([0xd7893e,0xe8af40,0xcb614d,0xbb585e,0xf3d1a3])
  visit(f,d,(p,w,k)=>{
   p.box(0,.272,0,w+.047,.232,.117,coral,M.CONCRETE)
   p.box(0,.408,0,w+.055,.059,.147,clay,M.STONE)
   if(w<.37)return
   const h=R.b(.373,.493)
   const r=(A)=>f.sub(.92*d[2*k]+.08*x,.92*d[2*k+1]+.08*z,A)
   const a=atan2(d[(2*k+3)%d.length]-d[2*k+1],d[(2*k+2)%d.length]-d[2*k])
   const q=r(a)
   q.box(w*.46,.174+h*.36,0,w*.912,h*.686,.226,tint(fill,.751),M.MOSS)
   const m=ceil(w/.522)
   for(let j=0;j<m;j++){
    let u=(j+.5)/m*w*.92
    bush(q,u,.17,0,.253,h+.123,tint(fill,R.b(.86,1.097)),R,l)
   }
  })
  bush(f,x,.181,z,.871,.77,R.pick([0x6d7b38,0x697038,0x405936]),R,l,accent)
  for(let j=0;j<n;j++){
   const u=(x+d[j*2])*.5,v=(z+d[j*2+1])*.5
   bush(f,u,.182,v,.326,R.b(.365,.745),R.pick([fern,olive,ivy]),R,l,j%2?accent:0)
  }
  if(l){
   for(let k=0;k<5;k++)tuft(f,x+.863*cos(k*1.224),.165,z+.847*sin(k*1.224),.591,.445,olive,R)
  }
 }
 for(let [x,z]of [[97.013,-178.407],[106.258,-178.486],[115.451,-178.566]]){
  const p=f.sub(x,z,-.011)
  p.flat(0,.161,0,1.754,1.73,0x985d45,M.BRICK)
  p.sub(0,0,pi*.25).flat(0,.166,0,1.192,1.174,warm,M.STONE)
  p.flat(0,.169,0,.664,.694,clay,M.TILE)
 }
}

