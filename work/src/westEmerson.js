// Emerson between Hamilton and Forest. The shop windows, garden screens and
// recessed entries all face the player in a local frame with +Z toward the curb.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

const lit=0xffedc1,black=0x272929
// Nobu garden. A deep screen of stone courses, steel and cedar on the former
// retail site. Keep sightlines right through the front grille to the garden.
export function nobu(b,r,l){
 const ivory=0xe0d6c2,ash=0x453e37,cedar=0x996b49,glow=0xffdfa8
 const f=segment(b,-9.2,190.53,-8.82,175.93)
 const R=rng(620)
 shell(b,r,0,ivory,M.SPLITFACE,'E')
 f.box(0,4.847,-1.77,14.61,1.51,3.5,ivory,M.SPLITFACE)
 f.box(0,4.69,-.419,14.66,.952,1.221,black,M.METAL)
 f.box(0,5.162,.182,14.64,.044,.037,lit,M.GLOW)
 f.box(0,5.695,-.26,14.609,.204,.516,ivory,M.SPLITFACE)
 f.box(0,4.139,-1.912,14.656,.183,4.113,ash,M.PLANK)
 f.box(.26,1.849,-7.49,14.183,3.708,.21,0x675745,M.PLANK)
 pane(f,.074,12.64,.35,3.728,7,black,57,l,-7.36,3.015,.064)
 f.box(0,4.331,-6.59,14.5,1.659,1.835,ivory,M.SPLITFACE)
 f.flat(0,.167,-4.31,14.66,8.77,ivory,M.TRAVERTINE)
 // Stone wing toward the hotel, which sits back behind the lot line.
 const wing=f.sub(8.987,-2.024)
 wing.box(0,2.165,-1.04,3.965,4.226,2.109,ivory,M.SPLITFACE)
 wing.box(0,4.348,-1.026,3.97,.217,2.151,ash,M.METAL)
 if(l){
  for(let i=0;i<6;i++)wing.box(-1.541+i*.601,2.668,.024,.035,2.741,.065,cedar,M.PLANK)
  for(let i=0;i<39;i++)f.box((i-19)*.364,4.032,-1.934,.357,.044,4.165,cedar,M.PLANK,61)
  for(let i=-3;i<=3;i++)f.pole(i*1.972,-1.197,3.994,.048,.085,glow,M.GLOW,.083,9)
 }
 for(let [x,w] of [[-6.884,.859],[-3.722,.926],[6.826,1.018]]){
  f.box(x,2.13,-.854,w,4.101,1.817,ivory,M.SPLITFACE)
  if(l)for(let i=0;i<5;i++)f.box(x,.612+i*.82,-.495,w+.031,.012,1.131,0x998878,M.METAL)
 }
 f.box(1.454,.408,-.374,9.631,.521,.849,ivory,M.TRAVERTINE)
 f.box(1.472,.706,-.353,9.638,.091,.903,ivory,M.STONE)
 f.front(1.476,.644,.064,9.64,.023,glow,M.GLOW)
 // The folding gate is a pair of leaves. The main screen uses the same rhythm.
 for(let [x,w,n] of [[-5.897,1.103,3],[-4.804,1.063,3],[1.492,9.678,26]]){
  const base=x<0?.231:.727
  for(let y of [base,2.925,3.244])f.box(x,y,-.639,w,.054,.062,black,M.METAL,61)
  if(l)for(let j=0;j<=n;j++)f.box(x+(j/n-.5)*w,(base+3.259)/2,-.642,j%5?.021:.036,3.263-base,.036,black,M.METAL,29)
 }
 // The low name in brass is the only sign on the street.
 f.box(-3.718,2.068,.089,.678,.225,.091,glow,M.GLOW)
 sign(f,-3.718,2.068,.147,.621,.221,'NOBU',0x493f31,'Fraunces',440,7)
 if(!l)return
 for(let i=0;i<31;i++)tuft(f,-3.071+i*.301,.731,-.264,.566,R.b(.271,.521),R.pick([0xb1ad54,0x768145,0x828741]),R)
 for(let i=0;i<12;i++)bush(f,-3+i*.806,.162,R.b(-3.293,-1.327),.624,R.b(.928,1.553),R.pick([0x657343,0x3d512e,0x657743]),R,1)
 for(let [i,x,z] of [[9,-5.392,-3.077],[24,-2.344,-4.221],[15,1.103,-2.042],[28,4.578,-2.8]]){
  gardenTree(f,x,z,R.b(2.69,3.483),1.155,0x6a8748,i,l)
 }
 for(let i=0;i<9;i++){
  f.pole(4.16+i*.215,-1.338,.195,R.b(1.773,3.444),.026,0x837546,M.PLANK,.013,6)
 }
}


// The 1922 arcade is one continuous building in the inventory. The survey
// divides its frontage at the two interior terra cotta piers.
const faience=0xcfb890,umber=0x977853,stoneHi=0xe1cca6,peacock=0x25424d,oxblood=0x914438
function rosette(q,x,y,z,r,l){
 q.disk(x,y,z,r,r,faience,M.STONE,16)
 q.disk(x,y,z+.004,r*.815,r*.815,umber,M.STONE,16)
 if(!l)return
 for(let j=0;j<8;j++){
  let a=j*pi/4
  q.disk(x+.509*r*cos(a),y+.509*r*sin(a),z+.009,.244*r,.244*r,stoneHi,M.STONE,7)
 }
 q.disk(x,y,z+.014,.289*r,.289*r,faience,M.STONE,9)
}
function pier(f,x,l){
 const q=f.sub(x,0)
 q.box(0,3.587,-.138,.548,7.174,.61,faience,M.LIMESTONE)
 q.box(0,.419,.143,.628,.832,.169,umber,M.LIMESTONE)
 course(q,0,.811,.171,.612,faience,[[0,.082,.073],[.072,.064,.038]])
 course(q,0,5.462,.165,.689,stoneHi,[[0,.055,.049,.79],[.078,.086,.082],[.151,.053,.114]])
 if(!l)return
 // Cast relief panels with a long stalk of stylized flowers below the capital.
 q.front(0,3.039,.174,.396,4.12,0xa78c65,M.STONE)
 for(let s of [-1,1])q.box(.176*s,3.029,.195,.035,4.139,.038,stoneHi,M.STONE,29)
 q.box(0,3.02,.187,.024,4.051,.024,stoneHi,M.STONE,29)
 for(let j=0;j<10;j++)for(let s of [-1,1]){
  let y=1.041+j*.396
  q.beam([0,y,.203],[s*.138,y+.227,.202],.04,.029,faience,M.STONE)
  if(l===2)q.disk(s*.107,y+.245,.212,.055,.104,stoneHi,M.STONE,7)
 }
 q.box(0,5.31,.174,.581,.321,.105,0xb29873,M.LIMESTONE)
 for(let j=-1;j<2;j++)rosette(q,j*.173,5.338,.229,.091,l)
 q.front(0,6.519,.173,.384,.899,umber,M.STONE)
 rosette(q,0,6.804,.182,.153,l)
 q.box(0,6.401,.21,.14,.337,.059,faience,M.STONE)
 q.disk(0,6.251,.225,.145,.132,stoneHi,M.STONE)
}
function lintel(b,r,l,A,B){
 let part=r.slice()
 part[2]=6.83
 part[4]=[-9.363,B,-9.363,A,-39.2,A,-39.2,B]
 shell(b,part,l,0xd8c8b0,M.STUCCO,'E')
 const w=B-A,q=new Frame(b,-9.363,(A+B)*.5,-pi/2)
 q.box(0,6.339,-.202,w,1.646,.398,faience,M.LIMESTONE)
 q.front(0,6.523,.007,w,.884,peacock,M.METAL)
 for(let d of [-1,1])rosette(q,d*(w/2-.821),6.526,.024,.195,l)
 course(q,0,5.881,.012,w,faience,[[-.237,.143,.28],[-.081,.221,.192],[.073,.081,.214,1.07],[.14,.055,.231,.843]])
 course(q,0,6.988,.003,w,faience,[[0,.081,.143],[.153,.244,.183]])
 if(l)for(let i=0;i<round(w/.692);i++)q.front(i*.692-w/2+.21,7.101,.192,.013,.249,umber)
 tiles(q,0,7.248,-.466,w,.751,.15,0x995739,l)
 pier(q,w/2,l)
 if(B>226)pier(q,-w/2,l)
 const clear=w-.519
 q.box(0,.212,-.021,clear,.302,.241,peacock,M.METAL)
 q.box(0,3.101,-.025,clear,.201,.193,peacock,M.METAL)
 q.box(0,5.589,-.038,clear,.142,.163,peacock,M.METAL)
 for(let y of [3,3.196,5.512])q.box(0,y,.043,clear,.056,.138,tint(peacock,1.213),M.METAL)
 const n=B>226?8:6
 pane(q,0,clear,3.178,5.52,n,peacock,23,l,-.029,0,.091,0x6d7673)
 return [q,clear]
}
function dressForm(q,hue,cut,l){
 const c=0xd8bda0
 q.pole(0,0,.223,.037,.191,bronze,M.METAL,.199,10)
 q.pole(0,0,.261,1.077,.019,bronze,M.CHROME,.02,7)
 q.pole(0,0,1.881,.122,.071,c,M.PLANK,.064,15)
 q.pole(0,0,2.004,.021,.068,gold,M.METAL,.059,13)
 q.ball(0,2.042,0,.028,bronze,M.PLANK,.037,.028)
 q.ball(0,1.838,0,.224,hue,M.FABRIC,.099,.128)
 q.pole(0,0,1.47,.194,.134,hue,M.FABRIC,.191,13)
 q.pole(0,0,1.661,.175,.189,hue,M.FABRIC,.197,14)
 q.pole(0,0,1.274,.204,.166,hue,M.FABRIC,.144,9)
 const y=cut===0?1.153:cut===1?.754:.484
 const skirt=cut===1?tint(hue,.82):hue
 q.pole(0,0,y,1.333-y,cut===2?.326:.263,skirt,M.FABRIC,.167,14)
 if(!l)return
 q.pole(0,0,1.354,.05,.168,0x77533e,M.PLANK,.161,18)
 q.box(.017,1.379,.164,.059,.046,.012,gold,M.CHROME)
 for(let s of [-1,1]){
  let y1=cut===2?1.67:1.487
  q.pipe([s*.181,1.807,.001],[s*.249,y1,.037],.079,hue,M.FABRIC,.059,10)
  if(cut<2){
   q.pipe([s*.249,1.487,.037],[s*.281,1.244,.094],.059,hue,M.FABRIC,.053,10)
   q.pipe([s*.281,1.254,.094],[s*.287,1.201,.098],.057,tint(hue,.79),M.FABRIC,.054,10)
  }
  q.beam([s*.105,1.904,.101],[0,1.694,.174],.055,.027,tint(hue,1.189),M.FABRIC)
 }
 if(l===2){
  let necklace=i=>[i*.018,1.735+i*i*.00232,.197-i*i*.000594]
  for(let j=-8;j<8;j++)q.pipe(necklace(j),necklace(j+1),.005,gold,M.CHROME,.005,5)
  q.ball(0,1.72,.201,.019,gold,M.CHROME,.023,.011)
  for(let j=0;j<4;j++)q.ball(.014,1.428+j*.064,.154+j*.012,.01,gold,M.CHROME,.011,.009,5)
 }
 if(cut===2&&l===2)for(let i=-3;i<=3;i++){
  let a=i*.36
  q.pipe([.158*sin(a),1.317,.158*cos(a)],[.316*sin(a),.503,.316*cos(a)],.012,tint(hue,.893),M.FABRIC,.024,5)
 }
}
function westPrint(index){
 // Small original studies of the bay, foothills and autumn woodlands for
 // the gallery windows. Keep the edges dry and leave the paper showing.
 return pic('sumner-print-'+index,119,152,(p,w,h)=>{
  const R=rng(628+index)
  const palettes=[
   ['#c3cec2','#b79369','#a9825d','#875639','#414c41','#e5b956'],
   ['#aec0cd','#8ab0a9','#537d80','#27546c','#333f49','#eb9959'],
   ['#ddd1bc','#c2a491','#a46b51','#935b5b','#43303b','#e58440'],
   ['#d1c9b6','#9b9e8c','#7c8469','#67705d','#3e4836','#ad5232'],
   ['#d5c3b2','#c1aa97','#817e7d','#645369','#5d474a','#cf8b63']
  ]
  const a=palettes[index%5]
  p.fillStyle=a[0];p.fillRect(0,0,w,h)
  p.fillStyle=index%3?a[5]:'#fcf1c4'
  p.beginPath();p.arc(R.b(24,93),R.b(29,62),R.b(11,23),0,2*pi);p.fill()
  for(let j=0;j<4;j++){
   const phase=R.b(0,6.2),dx=R.b(-.22,.22)
   p.fillStyle=a[1+j];p.beginPath()
   p.moveTo(0,h)
   for(let x=0;x<=w+1;x+=2){
    let y=79+j*18+dx*(x-61)+15*sin(phase+x*.042)+4*sin(phase+x*.128)
    p.lineTo(x,y+R.b(-1,1))
   }
   p.lineTo(w,h);p.closePath();p.fill()
  }
  if(index%3!==1)for(let j=0;j<5;j++){
   const x=R.b(6,115),y=R.b(66,109)
   p.fillStyle=a[4]
   p.fillRect(x,y,R.b(1.1,3),h-y)
   for(let i=0;i<34;i++){
    p.fillStyle=R.pick([a[3],a[4],a[5]])
    const d=R.b(-16,13)
    p.fillRect(x+R.b(-11,9)*(1-abs(d)*.033),y+d,R.b(1,6),R.b(1,7))
   }
  }
  p.globalAlpha=.24
  for(let i=0;i<732;i++){
   p.fillStyle=R.pick([a[1],a[3],'#fce8d7'])
   p.fillRect(R()*w,R()*h,R.b(.4,6),R.b(.64,2.5))
  }
  p.globalAlpha=1
 })
}
function frameSamples(q,x,z,w,h,y,c,number){
 q.box(x,y,z,w,h,.04,c,M.PLANK)
 q.front(x,y,z+.021,w-.066,h-.066,paper)
 q.front(x,y,z+.025,w-.176,h-.176,0xffffff,M.SIGN,westPrint(number))
 q.front(x,y,z+.038,w-.071,h-.072,0x190000,78)
 for(let s of [-1,1])q.box(x+s*(w/2-.019),y,z+.017,.029,h,.035,tint(c,1.123),M.PLANK)
}
function chandelier(q,x,z,l){
 q.pole(x,z,2.237,.736,.013,gold,M.METAL)
 q.pole(x,z,2.126,.229,.042,0xd5ad77,M.CHROME,.071,8)
 for(let j=0;j<6;j++){
  let a=j*pi/3,s=.336*sin(a),t=.336*cos(a)
  q.pipe([x,2.222,z],[x+s,2.322,z+t],.013,gold,M.CHROME)
  q.ball(x+s,2.371,z+t,.049,lit,M.GLOW,.077,.049,6)
  if(l===2)q.pole(x+s,z+t,2.167,.163,.009,silver,M.CHROME,.024,5)
 }
}
export function gallery(b,r,l){
 const [q,w]=lintel(b,r,l,190.48,201.585)
 for(let s of [-1,1]){
  const f=q.sub(s*w/4,0)
  const W=w/2,U=(W-1.181)/2
  const name=s>0?624:628
  if(l){
   room(f,W,2.994,6.334,s>0?0xd9ba99:0xebe0cb,0x958374,cream,.162,.074)
   tracklights(f,0,-1.738,2.935,4.723,6,l,bronze)
   entry(f,0,-.096,1.118,3.008,oxblood,l,name,false)
   f.flat(0,.194,-.557,1.174,1.204,0x424444,M.FABRIC)
  }else door(f,0,-.064,1.117,3.008,oxblood,l,'',false,55)
  // The sill meets the entry jamb on each side, leaving the threshold clear.
  f.box(0,.334,.117,1.116,.218,.051,oxblood,M.METAL)
  for(let j of [-1,1]){
   let x=j*(W-U)*.5
   if(l){
    glazing(f,x,U,.332,3,1,peacock,l,-.053,2.542,.087,.415)
    f.box(x,.309,-.505,U,.349,.916,0xd1bc9a,M.STONE)
    if(s>0){
     for(let a of [-1,1])dressForm(f.sub(x+a*.395,-.698+j*a*.106,a*-.225,.252),j>0?(a>0?0xfff4dc:0xe2a178):(a>0?0xcb9854:0xbc604e),a<0?1:2,l)
    }else{
     sign(f,x,2.327,-.018,U-.172,.235,j<0?'Richard Sumner Frames & Prints':'Richard Sumner Gallery',paper,'Fraunces',598,1,true)
     for(let a of [-1,1]){
      const g=f.sub(x+a*.411,-.686,-a*.167)
      g.box(0,.632,-.041,.035,.377,.088,bronze,M.PLANK)
      frameSamples(g,0,0,.723,.883,j===a?1.277:1.135,a===j?gold:bronze,(j+1)+(a>0?1:0))
     }
    }
   }else pane(f,x,U,.347,3,1,peacock,s>0?55:56,l)
  }
  if(!l)continue
  if(s>0){
   chandelier(f,-.566,-2.066,l)
   chandelier(f,.934,-3.66,l)
   const R=rng(624)
   for(let side of [-1,1]){
    const rack=f.sub(1.873*side,-3.3,side*pi/2)
    rack.box(0,1.954,0,3.388,.024,.031,gold,M.CHROME)
    for(let x of [-1.585,1.585])rack.box(x,1.029,0,.035,1.836,.035,gold,M.CHROME)
    for(let j=-8;j<=8;j++){
     let x=j*.162,h=R.b(1.148,1.381)
     rack.box(x,1.841-h/2,0,.105,h,.449,R.pick([0x996842,0x656877,0xddd2b4,0xae6754,0xf9dcc6]),M.FABRIC)
     if(l===2)rack.box(x,1.889,0,.021,.103,.014,silver,M.CHROME)
    }
   }
   sign(f,1.541,2.713,-.031,1.174,.305,'romi',0x3b3025,'Fraunces',595,8)
   sign(f,1.541,2.724,-.024,1.174,.305,'romi',0xffeedc,'Fraunces',566,8,true)
  }else{
   for(let j=-2;j<=2;j++)for(let k=0;k<2;k++)frameSamples(f,j*.882,-6.24,.746,.848,1.068+k*1.033,j%2?gold:bronze,j+2+k*5+4)
   counter(f.sub(-.639,-3.273),3.277,1.045,1.245,0x9d7054,cream)
   if(l>1)for(let j=0;j<12;j++)f.box(-1.847+j*.176,1.104,-3.307,.107,.051,.716,[gold,bronze,silver,iron,paper][j%5],M.PLANK)
  }
 }
}


// Dinner tables are built at seat height. One pair of chairs stays tucked
// under each table so the covered curbside space fits in one parking lane.
function supper(f,l,c=0x713f2c){
 const wood=0x996949
 f.pole(0,0,.171,.047,.215,iron,M.METAL,.187,8)
 f.pole(0,0,.212,.614,.045,iron,M.METAL)
 f.box(0,.852,0,.826,.07,.714,wood,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  let q=f.sub(s*.55,0,-s*pi/2)
  q.box(0,.608,0,.444,.068,.437,c,M.FABRIC)
  q.box(0,.886,.215,.422,.254,.042,c,M.PLANK)
  for(let j of [-1,1]){
   q.box(.182*j,.611,.206,.027,.887,.027,iron,M.METAL)
   q.box(.182*j,.388,-.171,.027,.45,.027,iron,M.METAL)
  }
  if(l<2)continue
  q.pole(0,-.298,.889,.024,.116,paper,M.STONE,.134,9)
  q.box(-.174,.891,-.294,.068,.017,.199,cream,M.FABRIC)
  q.pole(.235,-.442,.889,.104,.035,silver,M.CHROME,.041,7)
 }
 if(l===2){
  f.pole(0,.04,.89,.095,.041,0xce8e56,M.STONE,.063,9)
  f.ball(0,1.005,.04,.024,lit,M.GLOW,.048,.021,5)
 }
}
function dining(q,w,l,jazz){
 const c=jazz?0x5e4739:0x9eb2ad
 room(q,w,2.996,8.851,c,0x8c7760,0x4e4a47,.164,.057)
 if(!l)return
 const n=jazz?5:4,bar=q.sub(.1,-7.295)
 counter(bar,w-.934,1.204,.748,0x583d35,cream)
 for(let y of [1.278,1.83,2.425])q.box(0,y,-8.611,w-.684,.075,.442,0xbb8c58,M.PLANK)
 const R=rng(jazz?640:632)
 if(l===2)for(let j=0;j<51;j++){
  let x=(j%17-8)*.523+.024,y=1.311+Math.floor(j/17)*.574,color=R.pick([0x334842,0x924b29,0x37262b,0x5f8373])
  q.pole(x,-8.379,y,.189,.047,color,M.METAL,.048,7)
  q.pole(x,-8.379,y+.183,.106,.027,color,M.METAL,.018,6)
  q.front(x,y+.093,-8.331,.069,.086,j%3?paper:gold)
 }
 for(let j=0;j<n;j++){
  let x=(j-(n-1)/2)*2.214
  for(let k=0;k<2;k++){
   let z=-1.677-k*2.534
   if(!jazz||j!==n-1||k)supper(q.sub(x,z,(j+.5)*.26),l,jazz?0x654031:0xb7603b)
   q.pole(x,z,2.305,.696,.011,iron,M.METAL)
   q.pole(x,z,2.094,.246,jazz?.165:.229,jazz?0xb4733f:0xe2c3a0,M.METAL,.055,10)
   q.ball(x,2.084,z,.087,lit,M.GLOW,.064,.087)
  }
 }
}
const emCurb=b=>new Frame(b,-4.591,207.389,-pi/2)
function pergola(b,l){
 const f=emCurb(b),pine=0x334444,w=11.473,d=1.815
 f.box(0,.103,0,w,.127,d,0x675342,M.PLANK)
 for(let side of [-1,1]){
  let z=d*.451*side
  for(let i=-2;i<=2;i++){
   let x=i*w*.243
   f.box(x,1.413,z,.123,2.727,.135,pine,M.PLANK)
   if(l)for(let k of (i===2?[-1]:i===-2?[1]:[-1,1]))f.beam([x,2.167,z],[x+k*.597,2.705,z],.115,.102,pine,M.PLANK)
  }
  f.box(0,2.706,z,w,.185,.15,pine,M.PLANK)
  f.box(0,2.841,z,w,.053,.177,tint(pine,1.208),M.PLANK)
  let end=f.sub(side*(w/2-.099),0,-side*pi/2)
  end.box(0,.742,0,d,.967,.114,0x53463e,M.PLANK)
  end.box(0,1.245,0,d,.073,.146,pine,M.PLANK)
  if(l===2)for(let j=0;j<12;j++)end.box(0,.291+j*.076,.061,d,.022,.012,pine,M.METAL)
 }
 f.box(0,2.881,0,w,.091,d,0x657474,M.METAL)
 f.box(0,.713,.808,w,.942,.076,0x604737,M.PLANK)
 for(let y of [.239,1.214])f.box(0,y,.834,w,.089,.143,pine,M.METAL)
 if(!l)return
 for(let j=0;j<12;j++)f.box(0,.299+j*.077,.861,w,.034,.017,pine,M.PLANK)
 for(let j=-2;j<=2;j++){
  supper(f.sub(j*2.185,0),l,0x904433)
  f.pole(j*2.185,0,2.622,.187,.119,bronze,M.METAL,.044,7)
  f.ball(j*2.185,2.61,0,.071,lit,M.GLOW,.055,.071)
 }
}
export function meze(b,r,l){
 const [q,w]=lintel(b,r,l,201.585,212.682)
 dining(q,w,l,false)
 const x=2.748
 for(let [a,u] of [[-w/2,x-.579],[x+.579,w/2]]){
  if(l)glazing(q,(a+u)/2,u-a,.346,3.015,round((u-a)/1.258),peacock,l,-.071,2.486,.09)
  else pane(q,(a+u)/2,u-a,.34,3,2,peacock,57,l)
 }
 entry(q,x,-.067,1.164,3,oxblood,l,632,false)
 sign(q,-.721,2.758,.035,3.047,.269,'MEZE KEBAB',cream,'Fraunces',535,8,true)
 for(let d of [-1,1]){
  const u=d*3.298
  q.box(u,5.322,.414,.046,.049,.938,iron,M.METAL)
  q.box(u,3.545,.415,.046,.048,.938,iron,M.METAL)
  q.box(u,4.446,.453,.037,1.771,.763,0x9b4233,M.FABRIC)
  for(let k of [-1,1]){
   let flag=q.sub(u+k*.024,.456,-k*pi/2)
   sign(flag,0,4.561,0,.721,.416,'Meze',paper,'Fraunces',524,1)
   sign(flag,0,4.319,0,.567,.172,'KEBAB',paper,'Sans',467,11)
  }
 }
 pergola(b,l)
}
const jazzPlanter=b=>new Frame(b,-9.363,220.221,-pi/2)
export function meyhouse(b,r,l){
 const [q,w]=lintel(b,r,l,212.682,227.76)
 dining(q,w,l,true)
 pier(q,0,l)
 let x=2.767
 for(let [a,u] of [[-w/2,-.3],[.301,x-.906],[x+.906,w/2]]){
  let n=round((u-a)/1.582)
  if(l)glazing(q,(a+u)/2,u-a,.359,3.02,n,peacock,l,-.065,2.539,.102)
  else pane(q,(a+u)/2,u-a,.35,3.019,n,peacock,53,l)
 }
 entry(q,x,-.139,1.812,3.028,peacock,l,640,true)
 for(let y of [3.099,3.245,3.341])q.box(0,y,.518,5.954,.139,.162,faience,M.LIMESTONE)
 q.box(0,3.273,.235,5.915,.251,.61,stoneHi,M.LIMESTONE)
 q.box(0,3.024,.522,6.113,.071,.208,faience,M.LIMESTONE)
 for(let s of [-1,1])rosette(q,s*.854,6.542,.029,.192,l)
 sign(q,0,4.231,.297,4.879,1.62,'Meyhouse',0xd9bb79,'Script',418,0,true,true)
 if(!l)return
 const r0=rng(569)
 q.box(-1.268,.512,.497,3.352,.688,.493,0x3b3834,M.METAL)
 for(let i=-2;i<=2;i++)bush(q,-1.237+i*.636,.825,.48,.362,.29,0x678142,r0,1)
 for(let i=0;i<2;i++){
  let f=q.sub(-.717-i*1.031,.586)
  f.pole(0,0,.843,1.377,.041,bronze,M.CHROME)
  f.pole(0,0,2.125,.271,.119,silver,M.CHROME,.123,9)
  f.pole(0,0,2.377,.134,.362,silver,M.CHROME,.064,13)
  // Folded umbrellas flank the heaters.
  f.pole(-.395,0,.851,1.496,.157,0xa4532d,M.FABRIC,.05,9)
 }
 let menu=q.sub(1.581,.281)
 menu.pole(0,0,.147,1.153,.025,iron,M.METAL)
 menu.pole(0,0,.155,.031,.229,iron,M.METAL)
 menu.box(0,1.257,0,.497,.623,.064,black,M.METAL)
 menu.front(0,1.257,.037,.438,.571,cream)
 sign(menu,0,1.453,.044,.389,.09,'MEYHOUSE',bronze,'Sans',544,4)
 for(let j=0;j<10;j++)menu.front(-.027,1.393-j*.041,.044,j%3?.304:.246,.007,0x6c594c)
}
export function restaurantWalls(g){
 g.rect(emCurb(null),0,0,11.473,1.815)
 g.rect(jazzPlanter(null),-1.268,.497,3.352,.493)
 g.post(jazzPlanter(null),1.581,.281,.179)
}


export function rowSeats(dine){
 const f=emCurb(null)
 for(let j of [-2,-1,1])for(let s of [-1,1])dine(f.sub(j*2.185+s*.558,0,s*pi/2,.167))
 // Seated visitors on the other side of the plate glass.
 for(let [center,n]of [[207.1335,4],[220.221,5]]){
  const q=new Frame(null,-9.363,center,-pi/2,.167)
  for(let i of n===4?[0,2]:[1,2,3]){
   const v=q.sub((i-(n-1)/2)*2.214,-1.677,(i+.5)*.26)
   for(let s of [-1,1])dine(v.sub(s*.547,0,s*pi/2))
  }
 }
}

