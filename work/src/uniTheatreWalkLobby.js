// From University toward the auditorium. The double-height ochre lobby
// runs from the six glazed doors to the stair landing. The tile continues
// under the mezzanine to the passage into the original poster gallery.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {pic,sign} from './atlas.js'
import {glass} from './display.js'
import {gild,bronze,honey,ebony,walnut,cream,oak,ochre,mould,plaster,glow,
 floor,frieze,gildedField,framed,chandelier,sconce,palm} from './uniTheatreWalkDecor.js'
import {entryDepth,stageWall,stairs,passage,beams,palms,lights221} from './uniTheatreWalkPlan.js'
import {refreshments,barrier} from './uniTheatreWalkCandy.js'

const wood=M.PLANK,metal=M.METAL,sides=[-1,1],H=6.824,edge=3.582,black=0x392924

function beamFresco(){
 return pic('221 winged rosette',682,112,(g,w,h)=>{
  g.fillStyle='#ddb078';g.fillRect(0,0,w,h)
  for(let s of sides){
   g.save();g.translate(w*.5,0);g.scale(s,1)
   g.strokeStyle='#ad7949';g.lineWidth=2.141
   // Parallel feather fans flank the small gilt medallion.
   for(let i=0;i<9;i++){
    g.save();g.translate(63+17*i,68);g.rotate(.615-.095*i)
    g.fillStyle=i%2?'#9e6338':'#bd7741'
    g.beginPath();g.ellipse(12,-19,5,31,0,0,TAU);g.fill()
    g.fillStyle='#767450';g.beginPath();g.ellipse(12,11,5,10,0,0,TAU);g.fill()
    g.restore()
   }
   g.beginPath();g.moveTo(43,51);g.bezierCurveTo(124,104,219,96,273,29)
   g.bezierCurveTo(304,3,324,46,297,49);g.stroke();g.restore()
  }
  for(let [r,c]of [[37,'#a37345'],[34,'#c69653'],[27,'#e8bf77'],[22,'#9a5b38']]){
   g.fillStyle=c;g.beginPath();g.arc(w/2,h/2,r,0,TAU);g.fill()
  }
 })
}

function upperPanel(q,l,u,y,w=1.033,grille=false){
 const a=q.sub(u,0)
 a.box(0,y,.024,w,.986,.051,grille?bronze:mould,M.STUCCO,61)
 if(!l)return
 if(grille){
  a.front(0,y,.052,w-.115,.877,0x5a5139,M.METAL)
  for(let s of sides)a.beam([s*(w-.127)*.5,y-.435,.075],[-s*(w-.127)*.5,y+.435,.075],.029,.05,gild,metal)
  a.box(0,y,.086,.024,.889,.045,gild,metal)
  a.box(0,y,.086,w-.071,.025,.045,gild,metal)
  a.disk(0,y,.116,.064,.066,honey,metal,12)
 }else{
  a.front(0,y,.054,w-.037,.955,ochre,M.STUCCO)
  gildedField(a.sub(0,.04),l,y,w-.066,.94,.122)
 }
}
function pilaster(q,l){
 q.box(0,3.21,.054,.335,6.417,.141,0xe8bb80,M.STUCCO,61)
 q.front(0,3.155,.126,.245,5.963,ochre,M.STUCCO)
 q.box(0,6.209,.07,.437,.321,.216,0xcf9953,M.STUCCO,61)
 q.box(0,6.415,.105,.505,.103,.278,mould,M.STUCCO,61)
 q.box(0,6.467,.114,.546,.038,.283,cream,M.STUCCO,61)
 if(!l)return
 for(let s of sides){
  q.box(s*.143,3.238,.121,.022,5.619,.043,mould,M.STUCCO,61)
  q.disk(s*.139,6.276,.209,.063,.071,gild,metal,14)
  q.ring(s*.139,6.276,.218,.048,.05,.015,cream,metal,14,0,TAU)
 }
 for(let j=-3;j<=3;j++){
  const t=q.sub(j*.049,.199)
  t.beam([0,6.078,0],[j*.018,6.249,.018],.03,.033,j%2?mould:gild,metal)
 }
}
function highHall(f,l){
 const D=stairs.top-entryDepth,d=(stairs.top+entryDepth)*.5
 f.box(0,H+.083,-d,7.493,.166,D+.06,plaster,M.STUCCO)
 const street=f.sub(0,-entryDepth,pi)
 street.box(0,4.956,0,7.441,3.692,.16,ochre,M.STUCCO)
 gildedField(street.sub(0,.079),l,3.982,5.919,1.497,.142)
 for(let j=-2;j<=2;j++)upperPanel(street.sub(0,.083),l,j*1.288,5.625)
 for(let y of [3.097,6.313,6.451])street.box(0,y,.082,7.299,.069,.145,mould,M.STUCCO)
 for(let s of sides){
  const side=f.sub(s*edge,0,s*pi/2)
  side.box(-s*d,H/2,-.106,D+.075,H,.212,ochre,M.STUCCO)
  side.box(-s*d,.099,.024,D,.189,.067,ebony,wood)
  side.box(-s*d,6.331,.031,D,.207,.156,mould,M.STUCCO)
  frieze(side,l,-s*d,6.325,.112,D,.164)
  for(let y of [6.183,6.453])side.box(-s*d,y,.033,D,.068,.216,gild,M.STUCCO)
  for(let [j,dep]of beams.entries()){
   const q=side.sub(-s*dep,0)
   if(j===1||j===2){
    pilaster(q,l)
    sconce(q.sub(0,.181),l,3.176)
   }
   if(!j)continue
   const bay=side.sub(-s*(dep+beams[j-1])/2,0)
   gildedField(bay,l,2.363,3.561,4.206,.136)
   if(l)for(let k=-1;k<2;k++)upperPanel(bay,l,k*1.153,5.383,.902,k===0)
   const k=(s<0?['hat','gay','fleet']:['robe','time','rio'])[j-1]
   // Above the third stair bay the grille sits directly over the
   // rail. Keep the print below the border and clear of the baluster.
   const rightY=[2.386,2.819,2.601]
   const leftY=[1.779,2.583,3.647]
   const off=s<0&&j===3?-.786:0
   framed(bay.sub(off,0),l,k,(s<0?leftY:rightY)[j-1],.887,1.291)
  }
 }
 for(let [i,t]of beams.entries()){
  const b=f.sub(0,-t)
  b.box(0,6.574,0,7.225,.522,.298,mould,M.STUCCO)
  b.box(0,6.341,0,7.209,.051,.349,gild,M.STUCCO)
  for(let a of [0,pi])if(l)b.sub(0,0,a).front(0,6.605,.153,4.02,.425,0xffefd8,M.SIGN,beamFresco())
  if(i)for(let k=-4;k<=4;k++)b.box(k*.779,H-.036,(t-beams[i-1])/2,.064,.079,t-beams[i-1],0xe3bd89,M.STUCCO)
 }
 for(let d of lights221)chandelier(f.sub(0,-d),l,3.906,H)
}
function flight(f,l){
 const {bottom,side,top,rise,n}=stairs
 const w=edge+side,x=side-w/2,step=(top-bottom)/n,h=rise/n
 for(let j=0;j<n;j++){
  const q=f.sub(x,-bottom-j*step)
  q.box(0,h*(j+1)*.5,-step*.5,w,h*(j+1),step+.001,0xa57751,M.STONE,31)
  q.box(0,(j+1)*h-.008,-step*.458,w,.033,step+.043,0x87533b,M.STONE,31)
  frieze(q,l,0,(j+.488)*h,.003,w,h-.018,true)
 }
 if(l){
  for(let s of sides){
   const q=f.sub(x+s*(w/2-.069),0)
   const p=(u,y)=>[0,rise*u+.091+y,-bottom-u*(top-bottom)]
   for(let [y,t,c]of [[0,.049,bronze],[.122,.025,bronze],[.79,.031,gild],[.861,.075,walnut]]){
    q.beam(p(0,y),p(1,y),t,.059,c,metal)
   }
   for(let i=0;i<=n;i+=2){
    const a=p(i/n,0)
    q.pole(0,a[2],a[1]-.09,.946,.019,bronze,metal,.019,6,false)
    if(i===0||i===n){
     q.pole(0,a[2],a[1]-.087,1.051,.042,walnut,wood,.042,8)
     q.ball(0,a[1]+1.023,a[2],.073,gild,metal,.082,.073,7)
    }
   }
   for(let j=0;j<=4;j++){
    let a=j*.2,b= a+.2
    if(j===4)b=1
    q.beam(p(a,.142),p(b,.781),.027,.019,bronze,metal)
    q.beam(p(a,.782),p(b,.142),.027,.019,bronze,metal)
   }
  }
 }
 barrier(f,l,-3.298,-bottom+.103,-1.686,-bottom+.103)
}
function balcony(f,l){
 const {top,rise,side}=stairs
 const q=f.sub(0,-top)
 const length=stageWall-top
 q.box(0,rise-.292,-length/2,7.54,.584,length,ochre,M.STUCCO)
 q.box(0,rise+.017,-length/2,7.202,.044,length,walnut,M.FABRIC)
 q.box(0,6.561,-length/2,7.384,.282,length,plaster,M.STUCCO)
 for(let s of sides)q.box(s*3.692,4.982,-length/2,.22,3.625,length,ochre,M.STUCCO)
 q.box(0,4.92,-length,7.322,3.684,.203,ochre,M.STUCCO)
 for(let x of [side,1.513]){
  const a=q.sub(x,0)
  a.box(0,3.191,0,.386,6.389,.421,ochre,M.STUCCO)
  a.box(0,.129,0,.417,.28,.449,ebony,wood)
  a.box(0,6.248,0,.493,.247,.516,mould,M.STUCCO)
 }
 const mid=(edge+side)*.5,w=edge-side
 q.box(mid,3.218,.001,w,.779,.221,ochre,M.STUCCO)
 for(let y of [2.873,3.574])q.box(mid,y,.108,w+.017,.091,.149,mould,M.STUCCO)
 for(let [x,width] of [[.031,2.431],[2.513,1.488]])gildedField(q.sub(x,.108),l,3.223,width,.545,.088)
 for(let y of [3.641,4.197,4.266])q.box(mid,y,0,w,.047,.073,y>4.23?walnut:bronze,wood)
 if(l){
  for(let i=0;i<5;i++){
   const x=side+(i+.5)*w/5
   for(let s of sides)q.beam([x+s*.485,3.632,0],[x-s*.485,4.184,0],.023,.032,bronze,metal)
  }
  // Light and a panelled enclosure in the visible upper landing.
  for(let d of [2.742,5.526]){
   q.box(0,6.214,-d,7.231,.416,.232,mould,M.STUCCO)
   q.pole(0,-d,5.947,.094,.153,bronze,metal,.17,8)
   q.ball(0,5.932,-d,.149,glow,M.GLOW,.085,.149,8)
  }
  for(let x of [-2.33,.04,2.318]){
   q.box(x,4.662,-length+.125,1.652,2.393,.188,walnut,wood)
   for(let s of sides)q.front(x+.383*s,4.685,-length+.224,.693,2.083,oak,wood)
  }
 }
}
function hallDoors(q,l){
 const w=1.494
 q.box(0,1.186,.013,w,2.373,.106,ebony,wood)
 for(let s of sides){
  const f=q.sub(s*.374,.09)
  f.box(0,1.119,0,.728,2.222,.083,walnut,wood)
  f.front(0,.733,.044,.562,.988,0x39261f,wood)
  f.front(0,1.755,.044,.553,.606,0x38221c,wood)
  if(l){
   f.front(0,.747,.052,.507,.932,oak,wood)
   f.front(0,1.742,.052,.498,.55,oak,wood)
   f.box(-s*.295,1.177,.061,.069,.263,.035,bronze,metal)
   f.box(-s*.295,1.18,.105,.034,.186,.043,gild,metal)
   f.front(0,.081,.05,.681,.116,0x866240,metal)
  }
 }
 q.box(0,2.381,.086,w+.163,.092,.206,oak,wood)
}
function fountain(f,l){
 const q=f.sub(-edge,-18.295,-pi/2)
 q.box(0,1.031,.038,.932,2.053,.091,0x416166,metal)
 frieze(q,l,0,1.986,.091,.927,.164,true)
 q.box(0,.55,.242,.468,.671,.358,0xaaa398,metal)
 q.box(0,.875,.235,.521,.066,.424,0xd7cbb5,M.CHROME)
 q.box(0,.907,.232,.416,.011,.344,0x746f66,metal)
 q.pole(.18,.16,.912,.106,.023,0xada398,M.CHROME,.02,7)
 if(l){
  q.pipe([.18,1.02,.16],[.142,1.044,.204],.021,0xc9c5b6,M.CHROME)
  for(let i=-2;i<=2;i++)q.box(i*.181,1.417,.093,.007,.936,.009,0x908b76,metal)
  for(let j=0;j<=5;j++)q.box(0,.99+j*.174,.094,.918,.006,.012,0x958b78,metal)
 }
 for(let x of [.714,1.185]){
  q.box(x,.399,.223,.428,.786,.417,x<1?0x414549:0x454d4d,metal)
  q.box(x,.804,.223,.441,.031,.429,bronze,metal)
  q.box(x,.822,.235,.296,.011,.256,ebony,metal)
 }
}
function rearLobby(f,l){
 const {top}=stairs
 for(let [s,a,b]of [[-1,top,stageWall],[1,top,passage[0]],[1,passage[1],stageWall]]){
  const q=f.sub(s*edge,-(a+b)*.5,s*pi/2)
  q.box(0,1.427,-.099,b-a,2.879,.204,ochre,M.STUCCO)
  q.box(0,.116,.018,b-a,.204,.061,ebony,wood)
  q.box(0,2.671,.014,b-a,.068,.152,mould,M.STUCCO)
 }
 const p=f.sub(edge,-(passage[1]+passage[0])*.5,pi/2)
 p.box(0,2.616,-.164,passage[1]-passage[0]+.076,.384,.387,ochre,M.STUCCO)
 for(let s of sides)p.box(s*1.249,1.206,-.161,.093,2.418,.406,walnut,wood)
 p.box(0,2.414,.021,2.692,.091,.192,walnut,wood)
 p.box(0,2.592,.039,.892,.196,.081,bronze,metal)
 sign(p,0,2.599,.089,.761,.117,'GALLERY',cream,'Narrow',590,16)
 for(let d of [17.253,20.092,22.971]){
  f.box(0,2.698,-d,7.254,.233,.211,mould,M.STUCCO)
  for(let s of sides){
   f.pole(s*2.036,-d,2.526,.079,.126,bronze,metal,.173,9)
   f.ball(s*2.036,2.504,-d,.124,glow,M.GLOW,.068,.124,7)
  }
 }
 fountain(f,l)
 const q=f.sub(0,-stageWall)
 q.box(0,1.412,-.099,7.479,2.855,.22,ochre,M.STUCCO)
 q.box(0,.109,.039,7.307,.217,.069,walnut,wood)
 q.box(0,2.589,.029,7.159,.111,.153,mould,M.STUCCO)
 for(let s of sides){
  hallDoors(q.sub(2.599*s,.019),l)
  sconce(q.sub(1.569*s,.022),l,2.089,true)
 }
 for(let [j,k]of ['city','speed','general'].entries())framed(q.sub((j-1)*.862,.016),l,k,1.416,.813,1.473,true)
}
export function lobby(f,l){
 const rug=passage[1]+.006
 floor(f,l,0,(entryDepth+rug)/2,7.273,rug-entryDepth)
 floor(f,l,0,(stageWall+rug)/2,7.273,stageWall-rug,true)
 highHall(f,l)
 flight(f,l)
 balcony(f,l)
 rearLobby(f,l)
 refreshments(f,l)
 for(let [i,[x,d]]of palms.entries())palm(f.sub(x,-d),l,i+1)
}
