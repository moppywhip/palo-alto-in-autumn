// Emerson between Hamilton and Forest. The shop windows, garden screens and
// recessed entries all face the player in a local frame with +Z toward the curb.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush} from './garden.js'
import {kebab,mey} from './emersonMeyPlan.js'
import {flameSign,fishMenu} from './emersonMeyArt.js'
import {kebabRoom} from './emersonMeze.js'
import {meyRoom} from './emersonMeyhouse.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

const lit=0xffedc1,black=0x272929
export {nobu} from './eastNobuGarden.js'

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
function lintel(b,r,l,A,B,shop){
 let part=r.slice()
 part[2]=6.83
 part[4]=[-9.363,B,-9.363,A,-39.2,A,-39.2,B]
 shell(b,part,l,0xd8c8b0,M.STUCCO,'E',shop?'NS':'S')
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
 if(!shop)q.box(0,.212,-.021,clear,.302,.241,peacock,M.METAL)
 q.box(0,3.101,-.025,clear,.201,.193,peacock,M.METAL)
 q.box(0,5.589,-.038,clear,.142,.163,peacock,M.METAL)
 for(let y of [3,3.196,5.512])q.box(0,y,.043,clear,.056,.138,tint(peacock,1.213),M.METAL)
 const n=B>226?8:6
 if(shop)glazing(q,0,clear,3.178,5.52,n,peacock,l,-.035,0,.091,.41)
 else pane(q,0,clear,3.178,5.52,n,peacock,23,l,-.029,0,.091,0x6d7673)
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

// Both old clerestories now light the dining rooms. The low timber sill
// stops on either side of each door, as do the interior returns.
function restaurantFront(b,r,l,t,bays,number){
 const [q]=lintel(b,r,l,t.A,t.B,t)
 for(let [a,z,n] of bays){
  const x=(a+z)*.5,w=z-a
  q.box(x,.212,-.021,w,.302,.241,peacock,M.METAL)
  glazing(q,x,w,.346,3.013,n,peacock,l,-.071,0,.097,t===kebab?.319:.354)
  if(l)for(let k=0;k<n;k++){
   const u=a+(k+.5)*w/n
   q.box(u,.356,.035,w/n-.061,.065,.071,0x315462,M.METAL)
   q.box(u,2.949,.031,w/n-.079,.039,.074,0x284750,M.METAL)
  }
 }
 t.entrance(b,l)
 const y=t.leaf+t.y
 glazing(q,t.door,t.opening,y+.027,3.01,1,peacock,l,-t.recess,0,.094)
 sign(q,t.door,(y+3.012)/2,-t.recess+.005,.659,.313,number,paper,t===kebab?'Narrow':'Sans',595,7,false,true)
 return q
}
const heaters=[.984,4.524]
function pyramid(f,l){
 const edge=0x928e85
 f.box(0,.374,0,.498,.743,.503,0x575853,M.METAL)
 f.pole(0,0,.786,1.181,.059,0x8b806e,M.CHROME,.054,8)
 f.pole(0,0,1.931,.064,.157,iron,M.METAL,.151,8)
 for(let i=0;i<4;i++){
  let p=f.sub(0,0,i*pi/2)
  p.beam([.245,.031,.245],[.119,1.982,.119],.028,.031,edge,M.CHROME)
  p.beam([-.247,.738,.247],[.247,.738,.247],.038,.037,edge,M.METAL)
  p.b.quad(p.p(-.288,1.984,.288),p.p(.288,1.984,.288),p.p(.122,2.041,.122),p.p(-.122,2.041,.122),silver,M.METAL)
  p.box(0,.394,.253,.418,.606,.012,0x676761,M.METAL)
  if(l>1)for(let j=0;j<25;j++){
   const y=.795+j*.046,d=.239-j*.00439
   p.box(0,y,d,d*2,.009,.009,tint(edge,j%2?.966:1.146),M.METAL)
  }
 }
 f.box(0,2.041,0,.246,.009,.246,silver,M.METAL)
}
function mezeBlade(q,l){
 const f=q.sub(kebab.door-.512,.728),frame=0x252322
 f.pipe([0,3.698,-.738],[0,3.698,.498],.016,iron,M.METAL)
 f.box(0,2.923,0,.081,.874,.763,frame,M.METAL)
 for(let s of [-1,1]){
  const side=f.sub(.043*s,0,-s*pi/2)
  sign(side,0,2.924,0,.721,.848,flameSign(true),0xfff7ea,'Sans',700,0,true)
  f.pole(0,.293*s,3.351,.356,.007,iron,M.METAL,.007,5)
 }
 if(!l)return
 q.pipe([-4.993,3.078,.115],[5.016,3.078,.115],.015,0x475b58,M.METAL)
 for(let x of [-3.831,-1.646,.536,2.232,3.493]){
  q.box(x,3.115,.118,.139,.173,.09,iron,M.METAL)
  for(let s of [-1,1]){
   const p=q.sub(x,.174,-s*.912)
   p.pipe([0,3.112,0],[0,3.183,.09],.022,iron,M.METAL)
   p.pipe([0,3.181,.088],[0,3.239,.222],.038,0x333938,M.METAL,.057,9)
   p.pipe([0,3.238,.221],[0,3.241,.224],.048,0xcdbea0,M.CHROME,.046,9)
  }
 }
}
export function meze(b,r,l){
 const t=kebab,w=t.half,edge=t.door-t.opening/2
 const q=restaurantFront(b,r,l,t,[[-w,edge,6],[t.door+t.opening/2,w,2]],'632')
 mezeBlade(q,l)
 const x=-w+(edge+w)*2.5/6
 for(let u of [x,3.842])sign(q,u,1.689,-.066,.597,.705,flameSign(false),0xfff5e7)
 if(l)for(let u of heaters)pyramid(q.sub(u,.484,0,.163),l)
 kebabRoom(t.frame(b),l)
 pergola(b,l)
}

export function meyhouse(b,r,l){
 const t=mey,w=t.half
 const q=restaurantFront(b,r,l,t,[[-w,-.291,5],[.294,t.door-t.opening/2,1],[t.door+t.opening/2,w,3]],'640')
 meyRoom(t.frame(b),l)
 pier(q,0,l)
 for(let y of [3.099,3.245,3.341])q.box(0,y,.518,5.954,.139,.162,faience,M.LIMESTONE)
 q.box(0,3.273,.235,5.915,.251,.61,stoneHi,M.LIMESTONE)
 q.box(0,3.024,.522,6.113,.071,.208,faience,M.LIMESTONE)
 for(let s of [-1,1])rosette(q,s*.854,6.542,.029,.192,l)
 // The lit face sits forward of the central pier. Put an unlit back
 // on the individual letters where they reflect in the clerestory.
 sign(q,0,4.231,.263,4.879,1.62,'Meyhouse',0x393328,'Script',418,0,false,true)
 sign(q,0,4.231,.297,4.879,1.62,'Meyhouse',0xd9bb79,'Script',418,0,true,true)
 if(!l)return
 const r0=rng(569)
 q.box(-1.268,.512,.497,3.352,.688,.493,0x3b3834,M.METAL)
 for(let i=-2;i<=2;i++)bush(q,-1.237+i*.636,.825,.48,.362,.29,0x678142,r0,1)
 for(let i=0;i<2;i++){
  const f=q.sub(-.717-i*1.031,.586)
  f.pole(0,0,.843,1.377,.041,bronze,M.CHROME)
  f.pole(0,0,2.125,.271,.119,silver,M.CHROME,.123,9)
  f.pole(0,0,2.377,.134,.362,silver,M.CHROME,.064,13)
  f.pole(-.395,0,.851,1.496,.157,0xa4532d,M.FABRIC,.05,9)
  for(let s of [-1,1])f.beam([-.395+s*.094,.924,.123],[-.395+s*.014,2.307,.041],.034,.031,0xa65535,M.FABRIC)
  f.pole(-.395,0,1.919,.051,.093,0x672d24,M.FABRIC,.091,12)
 }
 const menu=q.sub(1.478,.323)
 menu.pole(0,0,.147,1.153,.025,iron,M.METAL)
 menu.pole(0,0,.155,.031,.229,iron,M.METAL)
 menu.box(0,1.238,0,.511,.773,.064,black,M.METAL)
 menu.front(0,1.238,.036,.46,.716,0xfff9ee,M.SIGN,fishMenu())
}
export function restaurantWalls(g){
 g.rect(emCurb(null),0,0,11.473,1.815)
 const q=mey.frame(null)
 g.rect(q,-1.268,.497,3.352,.493)
 g.post(q,1.478,.323,.211)
 for(let u of heaters)g.post(kebab.frame(null),u,.484,.321)
}

export function rowSeats(dine){
 const f=emCurb(null)
 for(let j of [-2,-1,1])for(let s of [-1,1])dine(f.sub(j*2.185+s*.558,0,s*pi/2,.167))
}
