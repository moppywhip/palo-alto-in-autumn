// @ts-check
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {pi,M,rng} from './palette.js'
import {inside,bounds} from './mesh.js'
import {clipped} from './lincolnDetails.js'
import {bush} from './garden.js'
import {registerYard} from './stoops.js'
import {walk,axis} from './coleridgePorch.js'

// The box borders open in a circle halfway up the herringbone path.
// A second path at right angles just inside the gate leads to the lawn.
// Dimensions are in metres from the Coleridge wall, positive to the street.
const gate=24.596,wing=1.144,leaf=wing-.029,opening=1.452
const pale=0xfaf8ef,panel=0xedece2,mould=0xd7d4c8,iron=0x343330
const flowerZ=10.363,flowerX=axis+.063,bed=.671
const stone=0xae987f

/** @template {Batch|null} B @param {Frame<B>} f @param {number} side */
function panelFrame(f,side){
 const hinge=f.sub(axis+side*wing,gate,side>0?opening:0)
 return hinge.sub(-side*leaf/2,0)
}

/** The vertical street number sits on the stationary leaf.
 * @param {Frame} f */
function number(f){
 const x=leaf/2-.106
 for(const y of [1.774,1.69])f.ring(x,y,.083,.045,.045,.013,iron,M.METAL,10,-pi*.62,pi*.54)
 f.ring(x,1.526,.083,.05,.084,.014,iron,M.METAL,22,0,2*pi)
 f.front(x+.01,1.303,.083,.018,.189,iron,M.METAL)
 f.beam([x-.038,1.341,.083],[x+.01,1.393,.083],.014,.017,iron,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
function wicket(f,l){
 for(const s of [-1,1]){
  const x=axis+s*(wing+.109)
  f.box(x,1.021,gate,.213,1.833,.208,pale,M.PLANK)
  f.box(x,1.918,gate,.25,.051,.253,pale,M.PLANK)
  const q=panelFrame(f,s)
  q.box(0,1.042,0,leaf,1.697,.073,pale,M.PLANK)
  if(l){
   for(const side of [-1,1]){
    const r=q.sub(0,0,side<0?pi:0)
    for(const u of [-.221,.221]){
     r.front(u,1.041,.04,.392,1.419,mould,M.PLANK)
     r.box(u,1.041,.053,.341,1.363,.022,panel,M.PLANK)
     if(l===2)for(const t of [-1,1]){
      r.box(u+t*.194,1.041,.058,.028,1.439,.039,pale,M.PLANK)
      r.box(u,1.041+t*.708,.058,.41,.028,.039,pale,M.PLANK)
     }
    }
    for(const h of [.437,1.654])r.box(side*s*.494,h,.058,.108,.04,.02,iron,M.METAL)
   }
   if(s<0)number(q)
   else q.pipe([-.48,1.003,.051],[-.48,1.003,.159],.033,iron,M.METAL,.059,10)
  }
 }
}

const ivy=0x44592e,box=0x59732e,dark=0x384f2a
// Ends stop short of both public sidewalks, through the curved return
// and past the separate drive gate at the Bryant end of the block.
const border=[
 [-21.557,-30.912,-21.641,-16.7,2.38,1.22,ivy],
 [-21.641,-16.7,-21.69,.239,2.5,1.23,dark],
 [-21.69,.239,-21.698,20.812,2.68,1.29,ivy],
 [-21.698,20.741,-21.34,22.529,2.597,1.325,ivy],
 [-21.34,22.517,-20.32,23.995,2.52,1.34,ivy],
 [-20.337,23.995,-18.963,24.324,2.674,1.278,ivy],
 [-19.142,24.32,-11.948,24.363,2.706,1.242,dark],
 [-11.948,24.363,axis-1.287,24.467,2.657,1.227,ivy],
 [axis+1.287,24.467,12.421,24.552,2.843,1.249,ivy],
 [12.421,24.552,25.998,24.526,2.931,1.271,dark],
 [25.95,24.51,26.462,10.932,2.808,1.234,dark],
 [26.462,10.933,26.705,-16.38,2.609,1.123,ivy],
]
const middle=axis+.084
const inner=1.128,curveR=2.161,arc=Math.acos(inner/curveR),half=.821
const paths=[]
for(const side of [-1,1]){
 const x=middle+side*inner
 const z=curveR*Math.sin(arc)
 const hedge=side<0?0x52692b:box
 border.push([middle+side*1.093,3.16,x,flowerZ-z+.026,.584,.609,hedge],
             [x,flowerZ+z-.027,x,16.503,.579,.586,hedge],
             [x,16.421,middle+side*3.207,16.421,.607,.636,hedge],
             [axis+side*1.004,3.051,axis+side*2.092,2.382,.61,.678,box],
             [axis+side*2.02,2.369,axis+side*8.652,2.273,.607,.693,box],
             [axis+side*2.168,.716,axis+side*7.767,.701,.921,.793,dark],
             [middle+side*1.309,18.822,middle+side*1.382,23.741,.886,.82,dark])
 const coords=[middle+side*half,1.556]
 for(let i=0;i<=8;i++){
  const t=arc*(i/4-1),u=middle+side*curveR*Math.cos(t),v=flowerZ+curveR*Math.sin(t)
  if(i<8)border.push([u,v,middle+side*curveR*Math.cos(t+arc/4),flowerZ+curveR*Math.sin(t+arc/4),.619,.594,hedge])
  coords.push(middle+side*(curveR-.22)*Math.cos(t),flowerZ+(curveR-.22)*Math.sin(t))
 }
 coords.push(middle+side*half,13.473,middle+side*half,16.687,middle+side*5.395,16.687,
  middle+side*5.395,18.403,middle+side*half,18.403,axis+side*.846,23.429,
  axis+side*1.273,24.157,axis+side*1.273,25.267)
 paths.push(coords)
}
const bricks=paths[0].slice()
for(let j=paths[1].length-2;j>=0;j-=2)bricks.push(paths[1][j],paths[1][j+1])

/** @param {Placement} f @param {Obstacles} g */
export function gardenWalls(f,g){
 clipped(f,0,g,border)
 for(const s of [-1,1]){
  g.rect(panelFrame(f,s),0,0,leaf,.073,.042)
  g.rect(f,axis+s*(wing+.109),gate,.213,.208,.042)
 }
 g.post(f,flowerX,flowerZ,bed-.046)
 registerYard(g,f,bounds(bricks),(x,z)=>inside(x,z,bricks)?walk:null)
}

/** @param {Frame} f @param {Detail} l */
export function garden(f,l){
 const loop=[]
 for(let j=0;j<bricks.length;j+=2){
  const [u,,v]=f.p(bricks[j],0,bricks[j+1])
  loop.push(u,v)
 }
 f.b.poly([loop],walk,0xbe9f80,M.HERRINGBONE)
 clipped(f,l,null,border)
 wicket(f,l)
 f.pole(flowerX,flowerZ,walk-.007,.076,bed,stone,M.STONE,bed,24)
 f.pole(flowerX,flowerZ,walk+.047,.03,bed-.04,0x4b3324,M.SOIL,bed-.04,24)
 if(!l)return
 const roll=rng(301)
 for(let i=0;i<18;i++){
  const t=i*pi/9,r=i%3===1?.26:.509
  bush(f,flowerX+Math.cos(t)*r,walk+.055,flowerZ+Math.sin(t)*r,.181,
   roll.b(.157,.292),0x51642b,roll,l,roll.pick([0xf7e2ce,0x9070b0,0xd89b84]))
 }
 for(const s of [-1,1]){
  const u=axis+s*1.273
  f.flat(u,.147,24.765,.096,1.036,0x9d785c,M.BRICKWALK)
  // Lighter tips spill over the clipped ivy, especially at the posts.
  for(let j=0;j<9;j++){
   const x=u+s*(j*.554+.318)
   bush(f,x,roll.b(1.859,2.18),24.711,.439,roll.b(.43,.728),roll.pick([ivy,box,dark]),roll,l)
  }
 }
}
