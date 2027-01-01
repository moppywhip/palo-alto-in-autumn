// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {tuft} from './garden.js'
import {wall} from './calAshPlan.js'
import {W,E,N,S,bay,piers,road,upper} from './calThompsonPlan.js'

const brick=0x984f3c,dark=0x713e33,trim=0xbcb29f,iron=0x79948a,
      enamel=0xc1cbc1,mint=0x628d83,concrete=0xa69f8f
const BAR=bay-.46
/** @param {Frame} f @param {Detail} l @param {number} w @param {number} h */
function grid(f,l,w,h,steel=false){
 const metal=steel?iron:enamel
 for(const y of [0,h/2,h])f.box(0,y,0,w,.038,.045,metal,M.METAL)
 const m=l?8:4
 for(let i=0;i<=m;i++)f.box((i/m-.5)*(w-.038),h/2,-.004,.037,h-.014,.043,metal,M.METAL,15)
}
/** @param {Frame} q @param {Detail} l @param {boolean} entry */
function gate(q,l,entry){
 const y=2.607
 for(let s of [-1,1])q.pole(s*1.797,.018,y,.53,.012,iron,M.METAL,.012,5,false)
 q.box(0,y,.024,4.32,.298,.097,mint,M.METAL)
 if(!l)return
 for(const s of [-1,1]){
  const caption=entry?(s<0?'ENTRANCE':'LOW CLEARANCE'):(s<0?'EXIT ONLY':'DO NOT ENTER')
  sign(q,s*1.024,y+.004,.078,s<0?1.355:1.698,.238,caption,0xf9f3d9,'Sans',665,1)
  for(let j=0;j<2;j++)q.front(s*(1.97+j*.084),y,.077,.046,.221,0xf2d96e,M.WHITELINE)
 }
 if(entry){
  q.front(-.141,y+.024,.078,.042,.134,0xfffdea,M.WHITELINE)
  q.b.tri(q.p(-.235,y-.016,.079),q.p(-.141,y-.107,.079),q.p(-.047,y-.016,.079),0xfffdea,M.WHITELINE)
 }
 if(entry){
  q.box(0,3.594,.076,2.348,.479,.041,0x3a5148,M.METAL,47)
  sign(q,0,3.592,.105,2.302,.382,'PARKING',0xf9eedc,'Sans',690,2)
  sign(q,0,4.063,.061,1.324,.229,'PUBLIC',0xe9ddbc,'Sans',610,4)
  sign(q,2.661,3.179,.158,.398,.192,'275',0xe6d3ac,'Serif',580,0)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} i */
function cambridge(q,l,i){
 const portal=i===1||i===12
 if(i===0||i===13){
  // A brick architrave surrounds the stair and the opposite
  // pedestrian door. A second narrower lintel steps up at centre.
  q.box(0,5.883,-.145,bay+.217,.413,.419,brick,M.BRICK)
  q.box(0,6.143,-.168,bay+.304,.116,.534,trim,M.CONCRETE)
  q.box(0,6.078,.151,2.071,.617,.128,0xc3b59e,M.CONCRETE)
  q.box(0,6.015,.226,1.864,.449,.049,0xa7977e,M.CONCRETE,47)
  q.box(0,6.416,.124,2.164,.083,.271,0xd0bf9f,M.CONCRETE,31)
  if(i===0){
   for(let s of [-1,1]){
    q.box(1.723*s,1.713,-.097,.089,3.127,.119,iron,M.METAL)
    for(let y of [.783,1.77,2.712])q.box(1.872*s,y,-.091,.741,.044,.074,enamel,M.METAL)
   }
   if(l){
    const p=q.sub(1.476,.276)
    p.box(0,1.065,0,1.288,1.227,.062,0x553526,M.METAL)
    for(let s of [-1,1]){
     p.box(s*.494,.381,-.073,.069,.515,.061,0x776350,M.METAL,15)
     p.front(s*.61,1.058,.033,.021,1.153,0xdfccaa,M.METAL)
    }
    for(let y of [.495,1.241,1.63])p.front(0,y,.034,1.207,.02,0xe3d7b7,M.METAL)
    sign(p,0,1.523,.04,1.107,.133,'TED THOMPSON',0xffe9cd)
    sign(p,0,1.355,.04,1.072,.132,'PARKING GARAGE',0xffe9cd)
    sign(p,0,1.054,.04,1.105,.119,'PUBLIC PARKING',0xffe9cd)
    sign(p,0,.813,.04,1.104,.115,'MONDAY – FRIDAY',0xffe9cd)
   }
  }
  return
 }
 // A recessed brick screen is held in a pale precast frame above
 // the open ground floor. Only the drive bays have hanging bars.
 q.box(0,3.736,-.147,bay-.114,1.442,.315,brick,M.BRICK)
 q.box(0,3.077,-.121,bay-.018,.157,.407,trim,M.CONCRETE)
 q.box(0,4.45,-.089,bay-.037,.147,.348,0xc4bba7,M.CONCRETE)
 q.box(0,4.669,-.201,bay-.016,.058,.075,iron,M.METAL)
 if(portal){gate(q,l,i===1);return}
 const passage=i===2||i===3||i===5
 const w=BAR-(passage?1.467:.021),a=passage?-.751:0
 q.box(a,.398,-.151,w,.516,.309,brick,M.BRICK,15)
 q.box(a,.671,-.118,w+.019,.119,.423,trim,M.CONCRETE)
 grid(q.sub(a,-.121,0,.728),l,w-.187,.93)
 const r=rng(2751+i)
 q.box(a,.194,.286,w-.04,.094,.484,0x4b3927,M.SOIL,31)
 if(l)for(let n=0;n<w/.348;n++){
  tuft(q,a-w/2+.171+n*.34,.237,r.b(.234,.355),r.b(.264,.429),r.b(.297,.562),
   r.pick([0x677339,0x82863e,0x777243,0x606633]),r)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} i */
function lane(q,l,i){
 const y=road(0,piers[i]+bay*.5,S),top=road(1,piers[i]+bay*.5,S)
 if(!i||i===13){
  // The stair adjoins the Lane. A protected pedestrian opening
  // sits at its foot and another near the opposite end.
  const dir=i?1:-1
  q.box(.817*dir,.874,-.131,3.218,1.702,.24,brick,M.BRICK,15)
  q.box(.817*dir,1.73,-.109,3.246,.116,.32,trim,M.CONCRETE)
 }else{
  q.box(0,(y+.451)/2,-.156,BAR+.008,y+.471,.279,brick,M.BRICK,15)
  q.box(0,y+.502,-.135,BAR+.013,.144,.374,trim,M.CONCRETE)
  const p=q.sub(0,-.115,0,y+.575)
  for(let j=0;j<5;j++)p.box(0,.157*j,0,BAR-.083,.035,.049,iron,M.METAL)
  for(let j=-3;j<=3;j++)p.box(j*.749,.313,-.031,.046,.685,.043,mint,M.METAL)
 }
 q.box(0,top-.113,-.126,bay-.067,.638,.381,concrete,M.CONCRETE)
 for(let j=0;j<=3;j++)q.box(0,top+.286+j*.28,-.167,bay-.042,.051,.059,iron,M.METAL)
 if(l)for(let j of [-1.627,0,1.627])q.box(j,top+.69,-.216,.071,.992,.064,mint,M.METAL,15)
}

/** @param {Frame} f @param {Detail} l */
export function sides(f,l){
 for(const [i,x]of piers.entries()){
  const tall=i<2||i>12
  const y=tall?5.947:3.133
  f.box(x,y/2,N+.115,tall?.656:.512,y,.491,brick,M.BRICK,15)
  if(!tall)f.box(x,3.789,N+.124,.17,1.676,.495,trim,M.CONCRETE,31)
  if(l){
   const h=tall?3.624:2.748
   f.pole(x,N-.183,h-.08,.23,.094,0x8d867c,M.METAL)
   f.box(x,h+.024,N-.292,.179,.174,.093,0xf5ede2,M.GLOW)
   if(tall&&i!==1)f.box(x,4.803,N-.162,.376,.367,.081,0x9c8064,M.STONE)
  }
  const roof=road(1,x,S)+1.143
  f.box(x,roof*.5,S-.193,.47,roof,.424,brick,M.BRICK,15)
  f.box(x,roof,S-.214,.534,.134,.452,trim,M.CONCRETE,31)
  if(i===14)continue
  cambridge(f.sub(x+bay*.5,N,pi),l,i)
  lane(f.sub(x+bay*.5,S),l,i)
 }
 // Side parapets against the neighbouring roofs and in the two
 // narrow light wells between the stairs and the outer buildings.
 for(const [s,x]of [[-1,W+.134],[1,E-.134]]){
  const z=(N+S)/2
  f.box(x,1.733,z,.238,3.326,S-N-.276,dark,M.BRICK,15)
  f.box(x,upper+.137,z,.254,.328,S-N-.213,trim,M.CONCRETE,31)
  for(let j=0;j<4;j++)f.box(x,3.571+j*.27,z,.067,.042,S-N-.409,iron,M.METAL)
  for(let j=0;j<13;j++)f.box(x-.021*s,3.89,z+(j-6)*2.479,.071,1.079,.078,iron,M.METAL)
 }
}
/** @param {Placement} f @param {Obstacles} g @param {number} k */
export function sideWalls(f,g,k){
 wall(g,f,W+.151,N,W+.151,S,.116)
 wall(g,f,E-.151,N,E-.151,S,.116)
 if(k){
  wall(g,f,W,N+.192,E,N+.192,.146)
  wall(g,f,W,S-.161,E,S-.161,.154)
  return
 }
 for(let [i,x]of piers.entries()){
  g.rect(f,x,N+.118,i<2||i>12?.656:.512,.491,.035)
  g.rect(f,x,S-.193,.47,.424,.031)
  if(i>=14)continue
  if(i>1&&i<12){
   const passage=i===2||i===3||i===5
   const u=x+(passage?1.677:.233),v=x+bay-.235
   g.rect(f,(u+v)*.5,N-.181,v-u,.65,.039)
  }
 }
 wall(g,f,piers[0],S-.143,piers[0]+3.861,S-.143,.129)
 wall(g,f,piers[1],S-.143,piers[13],S-.143,.129)
 wall(g,f,piers[14]-3.861,S-.143,piers[14],S-.143,.129)
 g.rect(f,piers[0]+bay*.5-1.476,N-.276,1.284,.099,.056)
}
