import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

const flax=0xe3dac7,coffee=0x382e27,steel=0x5b6865,umber=0x6a4639
function galleryPiece(q,k,x,y,z,w,h){
 let tone=[0xc35d3d,0x117a8c,0x9d765e,0x80594c][k%4]
 q.box(x,y,z,w+.053,h+.064,.071,0x805d40,M.PLANK)
 q.front(x,y,z+.041,w,h,0xefe8da)
 q.front(x-.166*w,y+.077*h,z+.046,w*.514,h*.672,tone)
 q.disk(x+.116*w,y-.146*h,z+.049,w*.179,h*.154,tint(tone,.476),M.MATTE,13)
 q.front(x+.202*w,y+.316*h,z+.052,w*.258,h*.176,0x545247)
}
function mattress(q,l){
 q=q.sub(0,-1.819,-.21)
 for(let x of [-.814,.814])for(let z of [-.943,.943])q.box(x,.283,z,.052,.241,.052,silver,M.CHROME)
 for(let [y,h,c] of [[.467,.24,0x7e7470],[.653,.148,paper],[.758,.079,flax],[.81,.058,0xfdfaf4]])q.box(0,y,0,1.94,h,2.163,c,M.FABRIC)
 q.box(0,.928,-1.11,2.046,1.167,.171,0xbab2ab,M.FABRIC)
 q.box(0,.857,.632,1.973,.078,.659,0x777e82,M.FABRIC)
 if(l<2)return
 for(let s of [-1,1]){
  q.ball(.473*s,1.039,-.803,.48,paper,M.FABRIC,.146,.319,10)
  q.ball(.469*s,.949,-.51,.478,flax,M.FABRIC,.113,.34,10)
  q.ball(.216*s,1.025,-.366,.221,0x848b8e,M.FABRIC,.144,.104,9)
  q.box(s*.992,.698,.642,.028,.405,.66,0x777e82,M.FABRIC)
 }
 q.box(-.257,.897,.721,.348,.021,.258,paper)
 sign(q,.113,.512,1.087,.288,.093,'DUX',paper,'Fraunces',580)
}
function dumpling(q,l){
 const chili=0xca3f29,bamboo=0xcf9662
 counter(q.sub(-1.258,-3.471),2.672,1.173,.8,0x884232,0xe2d7c9)
 tracklights(q,0,-2.9,2.974,5.183,6,l)
 pendants(q,l,.033,-1.566,2.302,3.071,4.569,5,chili)
 tablet(q,-2.016,-3.221,1.177,l)
 sign(q,0,2.587,-4.95,3.094,.527,'Dumpling Hours',chili,'Fraunces',650,2,true)
 for(let x of [-2.006,1.947]){
  q.box(x,.901,-1.228,1.111,.072,.701,0xd7b18c,M.PLANK)
  q.pole(x,-1.226,.16,.719,.074,iron,M.METAL)
  for(let s of [-1,1]){
   chair(q.sub(x+s*.746,-1.231,s*pi/2,.155),l,chili)
   if(l<2)continue
   q.pole(x+s*.29,-1.2,.941,.029,.118,paper,M.STONE,.142,10)
   for(let i of [-1,1])q.beam([x+s*.15,.977,-1.155+i*.011],[x+s*.394,.977,-1.054+i*.011],.007,.008,coffee,M.PLANK)
  }
  if(l===2)bottle(q,l,x,.944,-1.443,chili,.034,.179)
 }
 if(l<2)return
 for(let i=0;i<3;i++){
  let x=-1.438+i*.371
  for(let j=0;j<3+i;j++){
   let y=1.177+j*.112
   q.pole(x,-3.325,y,.108,.159,bamboo,M.PLANK,.159,12)
   q.pole(x,-3.325,y+.013,.017,.163,0xa96e3f,M.PLANK,.163,12)
  }
 }
 let v=q.sub(.972,-2.007,-.074)
 v.box(0,.268,0,.653,.166,.31,chili)
 v.front(0,1.121,0,.576,1.623,chili)
 v.disk(0,1.925,0,.288,.274,chili)
 v.disk(0,1.806,.009,.151,.151,paper)
 v.front(0,1.846,.021,.204,.027,chili)
 sign(v,0,1.263,.009,.5,.147,'DUMPLING',paper,'Narrow',670)
 sign(v,0,1.118,.009,.422,.136,'HOURS',paper,'Narrow',670)
}
function gallery(b,r,l){
 // One parcel, two broad openings. The two steel and glass sunshades
 // meet a raised central panel over the doors at 534 and 532.
 shell(b,r,l,flax,M.STUCCO,['E'])
 const f=new Frame(b,159.752,71.075,-pi/2)
 const shops=[[-6.694,1.216,536],[-4.392,3.283,534],[-.884,3.47,532],[4.199,5.805,530]]
 walls(f,-7.727,7.704,0,6.23,shops.map(([x,w])=>[x,w,.16,3.193]),flax)
 for(let x of [-7.501,1.036,7.504]){
  f.box(x,3.063,.067,.333,6.125,.233,tint(flax,.935),M.STUCCO,29)
  f.box(x,6.155,.099,.382,.187,.287,flax,M.STONE)
 }
 for(let [x,w] of [[-3.22,8.104],[4.225,5.912]]){
  f.box(x,5.811,.032,w,.744,.074,flax,M.STUCCO)
  f.box(x,5.498,.058,w,.098,.118,tint(flax,.908),M.STUCCO)
 }
 let trim=0x536369
 for(let [x,w,y,n] of [[-6.111,2.594,4.254,3],[-3.182,3.226,4.508,3],[-.33,2.422,4.254,3],[4.196,5.965,4.197,6]])rake(f.sub(x,.016),l,w,y,1.015,y-3.188,n,trim)
 let logo=emblem('duxiana',278,62,[['DUXIANA',139,22,262,35,'Fraunces',440,0],['THE DUX BED',139,51,242,10,'Sans',490,21]])
 sign(f,-6.159,4.831,.049,2.087,.529,logo,0x493e36)
 if(l)for(let x of [-6.121,-3.775,-1.136,2.152,5.821])f.pole(x,.65,3.062,.113,.067,0xffe8bd,M.GLOW,.064,9)
 for(let [x,w,num] of shops){
  let d=num===536?1.188:num===530?1.788:1.088
  let q=display(f,l,x,w,3.193,num===534?1.087:num===532?-1.18:0,d,num,{trim,frame:flax,lower:0xbea98c,sill:.38,depth:num===530?.71:.178,d:5.086,wall:num===530?0xddbea2:0xece6db})
  if(num===536){q.front(0,1.346,-2.223,1.21,2.365,0x544d43);continue}
  if(num===534){
   mattress(q.sub(-.313,0),l)
   tracklights(q,0,-1.132,3.069,w-.217,4,l)
   sign(q,-.579,2.243,.014,1.658,.192,'D U X I A N A',paper,'Fraunces',460)
  }else if(num===532){
   tracklights(q,.227,-.923,3.069,w-.426,4,l,paper)
   galleryPiece(q,0,.138,1.771,-4.987,1.587,1.752)
   galleryPiece(q,1,.865,1.428,-1.263,1.233,1.467)
   q.box(.863,.419,-1.23,.082,.513,.496,0xa08363,M.PLANK)
   q.box(.763,.761,-1.234,1.286,.034,.169,0x856f56,M.PLANK)
   if(l)for(let k=0;k<3;k++)galleryPiece(q.sub(1.65,-1.228-k*1.211,pi/2),k+1,0,1.746,0,.883,1.181)
   sign(q,.628,2.229,.049,1.957,.192,'BRYANT STREET GALLERY',paper,'Narrow',550,5)
  }else dumpling(q,l)
 }
}
// The aquamarine fins at 540 stand proud of two sets of inclined windows.
// The upper hoods are folded, with unequal end panels and a dropped nose.
function folded(q,w,peak,dy,c){
 const p=(x,y,z)=>q.p(x,y,z),a=p(-w/2,peak,0),b=p(w/2,peak,0),d=p(-w/2,peak-dy,.966),e=p(w/2,peak-dy,.966)
 let ridge=p(w*.09,peak-.128,.214)
 q.b.tri(a,d,ridge,c,M.METAL)
 q.b.tri(ridge,d,e,tint(c,1.194),M.METAL)
 q.b.tri(ridge,e,b,tint(c,.84),M.METAL)
 q.b.tri(a,ridge,b,tint(c,.942),M.METAL)
 q.beam([-w/2,peak-dy,.966],[w/2,peak-dy,.966],.089,.084,iron,M.METAL)
 q.beam([w*.09,peak-.128,.214],[w/2,peak-dy,.966],.043,.039,steel,M.METAL)
}
function biohack(q,l){
 let logo=pic('side-biohackr',381,70,(g,w,h)=>{
  g.fillStyle='#b4e7e4';g.fillRect(0,0,w,h)
  g.strokeStyle='#ab294e';g.lineWidth=4
  g.save();g.translate(34,35);g.rotate(pi/4)
  for(let s of [-1,1])g.strokeRect(9*s-10,-14,20,28)
  g.restore()
  textFit(g,'Biohackr',144,35,156,35,'Sans',580,'#af304d',0)
  textFit(g,'Health',295,35,144,35,'Sans',440,'#28423e',0)
 })
 sign(q,.111,2.33,.076,3.411,.665,logo)
 q.box(-1.093,.954,-2.636,1.367,.556,1.051,0xc1b4a5,M.FABRIC)
 q.box(-1.066,.621,-1.989,1.359,.342,.557,0xe3ded5,M.FABRIC)
 counter(q.sub(.824,-3.561),2.119,1.176,.644,0x92785f,0xe7ded1)
 tablet(q,.597,-3.412,1.178,l)
 tracklights(q,0,-2.113,3.097,3.699,5,l,paper)
 if(l){
  q.front(-1.475,1.321,-.461,.562,1.236,paper)
  sign(q,-1.465,1.709,-.445,.487,.119,'Biohackr',0xcc4270)
  q.disk(-1.474,1.311,-.423,.219,.219,0x88bfbf)
  pots(q,1.385,-1.098,rng(556),l,1.073,false,.163)
 }
}
function tongue(q,l){
 const cream=0xf0dfc6,cane=0xd3a980
 counter(q.sub(0,-2.283),3.01,1.208,.737,cane,0xedece1)
 sign(q,.088,.84,-1.893,1.153,.332,'Tong Sui',paper,'Fraunces',550)
 tablet(q,.811,-2.113,1.213,l)
 displayCase(q,-.584,-2.065,1.431,.585,.362,1.221,l,silver)
 for(let x of [-.769,.764]){
  q.box(x,2.099,-4.133,1.452,.763,.086,cream,M.STUCCO)
  sign(q,x,2.37,-4.08,1.164,.132,x<0?'COCONUT':'FRESH FRUIT',oak,'Sans',470)
  if(l===2)for(let j=0;j<7;j++)q.front(x,1.837+.067*j,-4.077,.998,.019,0xb58e65)
 }
 pendants(q,l,0,-1.891,2.535,3.321,1.981,3,paper)
 if(l===2)for(let j=0;j<2;j++)for(let i=0;i<7;i++){
  let x=-1.143+.187*i,y=1.239+j*.257
  q.pole(x,-2.068,y,.169,.069,[0xefc59a,0xf1ebe1,0x97a16d,0xb8779c][(i+j)%4],M.MATTE,.076,8)
  q.pole(x,-2.068,y+.169,.021,.082,cream,M.MATTE,.082,8)
 }
}
function wellness(b,r,l){
 const sea=0x72a4a0,metal=0x899792,base=0x858880
 shell(b,r,l,sea,M.STUCCO,['E'])
 const a=new Frame(b,158.854,88.93,-pi/2),s=new Frame(b,159.784,80.609,-pi/2)
 for(let [f,w,parts] of [[a,12.687,[[-3.844,4.176,0],[-.042,2.702,1],[3.726,4.52,2]]],[s,4.051,[[0,3.363,3]]]]){
  walls(f,-w/2,w/2,0,7.611,parts.map(([x,W])=>[x,W,.161,5.332]),sea,M.STUCCO)
  for(let x of w>5?[-6.111,-1.567,1.339,6.206]:[-1.844,1.844]){
   f.box(x,3.948,.111,.352,7.808,.465,sea,M.STUCCO,29)
   f.box(x,7.846,.116,.384,.13,.502,tint(sea,.923),M.METAL)
  }
  f.box(0,7.323,.044,w,.23,.094,tint(sea,.958),M.METAL)
  for(let [x,W,index] of parts){
   let v=f.sub(x,.022)
   pane(v,0,W,3.345,5.332,3,metal,23,l,-.052,0,.052,0xb2bdbe)
   rake(v,l,W,5.071,1.013,1.391,4,metal,0x93afab)
   folded(v,W+.127,6.886,1.273,0x717475)
   let dx=index===1?0:index===3?-.646:0,dw=index===1?1.925:index===3?1.135:0
   let q=display(f,l,x,W,3.321,dx,dw,dw?540:0,{trim:metal,sill:index===0?.672:.264,lower:base,frame:sea,wall:0xe5e5dc,spacing:1.341,depth:index===1?.612:.15,coating:.412})
   if(index===0)biohack(q,l)
   if(index===1){
    q.front(0,1.366,-4.402,2.523,2.421,0x515449)
    pendants(q,l,0,-2.144,2.512,3.31,.202,1,paper)
   }
   if(index===2){
    q.front(0,1.564,-2.408,W,2.804,0xc0bdb2,M.BLINDS)
    for(let j=0;j<3;j++)chair(q.sub(-1.118+j*.859,-1.044,-.108,.161),l,0xa48370)
    pots(q,1.746,-1.428,rng(46),l,1.29,false)
    tracklights(q,0,-1.301,3.213,W-.401,4,l)
   }
   if(index===3){
    tongue(q,l)
    sign(q,.682,2.038,.085,1.59,.44,'Tong Sui',paper,'Fraunces',560,0,true)
   }
  }
 }
 if(l){
  let R=rng(651)
  a.box(-2.261,.456,.51,1.741,.605,.901,base,M.CONCRETE)
  for(let i=0;i<4;i++)pots(a,-2.891+i*.376,.477,R,l,.667,i===1,.569)
 }
}


const width=25.46,length=36.027,porch=3.077
function supports(g,f,run,side){
 let xs=side?[-17.627,-8.801,0,8.801,17.627]:[-12.345,-5.139,5.139,12.345]
 for(let x of xs){
  if(g){g.rect(f,x,-.383,.699,.699,.08);continue}
  f.box(x,2.222,-.383,.699,4.522,.699,paper,M.STUCCO)
  f.box(x,.219,-.384,.719,.136,.719,0xb3b0a7,M.STONE)
 }
}
function offices(b,r,l){
 // Four bands of glazing over a deep, walkable first floor arcade.
 const q=new Frame(b,146.199,113.172)
 const pale=0xf3f0ec,w=width,d=length,dark=0x312e2c
 q.box(0,21.626,0,w,.666,d,pale,M.STUCCO)
 q.box(0,21.962,0,w+.037,.057,d+.037,0x98948f,M.METAL)
 q.box(0,4.315,0,w,.225,d,pale,M.STUCCO)
 q.box(0,.116,0,w,.091,d,0x918f8d,M.STONE)
 const front=q.sub(0,d/2),side=q.sub(w/2,0,-pi/2),alley=q.sub(-w/2,0,pi/2)
 for(let [f,W,count] of [[front,w,17],[side,d,24],[alley,d,24],[q.sub(0,-d/2,pi),w,17]]){
  panel(f,-W/2,W/2,4.223,5.57,pale,M.STUCCO)
  for(let k=0;k<4;k++){
   let y=5.57+k*4.121
   ribbon(f,l,W,y,y+2.865,count,dark,0x909092)
   panel(f,-W/2,W/2,y+2.865,k===3?21.31:y+4.121,pale,M.STUCCO)
  }
 }
 supports(null,front,w,false,l)
 supports(null,side,d,true,l)
 supports(null,alley,d,true,l)
 let flats=[[front,w-2*porch,porch,0],[side,d-porch,porch,porch/2],[alley,d-porch,porch,-porch/2]]
 for(let [f,W,g,x] of flats){
  let a=f.sub(x,-g)
  a.box(0,2.375,-.038,W,3.792,.053,dark)
  panel(a,-W/2,W/2,.121,.734,pale,M.STUCCO)
  a.box(0,3.695,.035,W,.996,.088,0x524f47,M.METAL)
  if(f!==front){
   let v=f===side?-1:1
   pane(a,v*3.135,W-6.276,.735,3.236,18,dark,23,l,.013,0,.063,0x73685a)
   panel(a,v<0?W/2-6.3:-W/2,v<0?W/2:-W/2+6.3,.12,4.221,pale,M.STUCCO,.146)
   door(a,(W/2-2.861)*(-v),.151,1.174,2.61,dark,l)
  }else{
   for(let s of [-1,1]){
    let V=W*.5-3.374
    pane(a,s*(W/2-V/2),V,.735,3.236,5,dark,23,l,.011,0,.068,0x847665)
    a.box(s*3.413,2.121,-.011,.277,4.211,.489,pale,M.STUCCO)
   }
   door(a,0,.132,2.328,3.579,dark,l,0,true,56,false,.11)
   for(let s of [-1,1])pane(a,2.19*s,2.019,.163,3.537,2,dark,23,l,.093,2.421)
   a.box(0,.172,.902,3.799,.018,1.643,0x383737,M.FABRIC)
  }
  if(l)for(let j=0;j<Math.floor(W/1.803);j++)f.pole(x+(j+.5-Math.floor(W/1.803)/2)*1.778,-1.706,4.172,.062,.126,0xfff0ce,M.GLOW,.133,9)
 }
 q.sub(0,-d/2,pi).front(0,2.122,0,w,4.258,pale,M.STUCCO)
 // The front canopy is a single pane with exposed transverse bars and rods.
 front.box(0,3.608,-.23,10.783,.057,5.183,0x9da5a3,M.GLASS)
 front.box(0,3.577,2.417,10.833,.163,.129,silver,M.METAL)
 for(let i=-3;i<=3;i++){
  let x=i*1.782
  front.box(x,3.502,-.184,.117,.199,5.291,silver,M.METAL)
  if(l)front.pipe([x,4.219,-.056],[x,3.628,2.326],.026,silver,M.CHROME,.026,7)
 }
 sign(front,0,3.386,2.501,1.795,.618,'285',paper,'Sans',690,7,true)
 const logo=pic('side-Houzz',430,109,(g,w,h)=>{
  g.fillStyle='#70b644'
  g.beginPath()
  g.moveTo(11,4);g.lineTo(29,4);g.lineTo(29,25);g.lineTo(82,40)
  g.lineTo(82,99);g.lineTo(55,99);g.lineTo(55,71)
  g.lineTo(37,71);g.lineTo(37,99);g.lineTo(11,99)
  g.closePath();g.fill()
  textFit(g,'houzz',259,56,300,88,'Sans',790,'#262322',0)
 })
 sign(front,0,4.894,.064,5.629,1.261,logo)
 if(l)for(let i of [-1,1])q.box(i*2.618,22.564,-2.241,4.801,1.208,6.173,0xb7b5ac,M.METAL)
}
export const bryantWest={59688:gallery,51738:wellness,58968:offices}
export function bryantWestWalls(g,r){
 if(r[0]===51738){
  g.poly(r[4],.126)
  g.rect(new Frame(null,158.854,88.93,-pi/2),-2.261,.51,1.741,.901)
  return true
 }
 if(r[0]!==58968)return false
 const q=new Frame(null,146.199,113.172)
 g.rect(q,0,-porch/2,width-2*porch,length-porch,.105)
 g.rect(q,0,-length*.5+.09,width,.182,.082)
 supports(g,q.sub(0,length/2),width,false)
 for(let s of [-1,1])supports(g,q.sub(s*width/2,0,-s*pi/2),length,true)
 return true
}

