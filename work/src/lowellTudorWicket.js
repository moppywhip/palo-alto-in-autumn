// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,rng,tint,pi,cos,sin} from './palette.js'
import {archFrame} from './lowellTudorWindows.js'
import {bush} from './garden.js'
import {span} from './willowApproachCraft.js'
import {axis,gate,cream,chalk,edgeStone,iron,lot,trim} from './lowellTudorPlan.js'

const faded=0x9b866d,shade=0x786350,sun=0xb19a7b,clay=0xb39674
const runs=[[-1.387,15.132,-.037,15.133],[3.149,15.258,axis-.638,gate],
 [axis+.633,gate,21.246,15.104],[21.246,15.106,21.184,10.612]]
/** @param {Obstacles} g */
export function gateWalls(g){
 const f=lot(null)
 for(const [x,z,X,Z]of runs){
  const q=span(f,x,z,X,Z)
  g.rect(q,0,0,q.len,.078,.037)
 }
 g.rect(f,axis,gate,1.39,.108,.051)
 for(const s of [-1,1]){
  g.rect(f,axis+.649*s,gate-.24,.115,.641,.036)
  g.post(f,axis+1.004*s,gate+.237,.319)
 }
 g.rect(f,18.727,10.533,1.493,.696,.063)
}
/** @param {Frame} f @param {Detail} l */
function pales(f,l){
 const rand=rng(72491)
 for(const [x,z,X,Z]of runs){
  const q=span(f,x,z,X,Z),w=q.len
  const n=Math.max(1,Math.round(w/1.767))
  for(let i=x===21.246?1:0;i<=n;i++){
   const X=w*(i/n-.5)
   q.box(X,.631,-.048,.089,1.024,.094,faded,M.PLANK,31)
   if(l)q.box(X,1.141,-.044,.103,.038,.112,sun,M.PLANK)
  }
  for(const y of [.334,.913])q.box(0,y+(x===21.246?.003:0),-.035,w-.038,.058,.051,shade,M.PLANK,61)
  const count=Math.max(4,Math.round(w/(l?.139:.182)))
  for(let i=0;i<count;i++){
   const x=w*((i+.5)/count-.5),c=tint(faded,rand.b(.854,1.105))
   const y=1.026+rand.b(-.021,.012)
   if(!l){q.front(x,.657,.022,.082,.834,c,M.PLANK);continue}
   q.box(x,y/2+.119,0,.058,y-.238,.036,c,M.PLANK,15)
   q.b.tri(q.p(x-.029,y-.001,.019),q.p(x+.029,y-.001,.019),q.p(x,y+.081,.019),c,M.PLANK)
   if(l===2){
    q.b.tri(q.p(x+.029,y-.003,-.017),q.p(x-.029,y-.003,-.017),q.p(x,y+.081,-.017),c,M.PLANK)
    q.b.quad(q.p(x+.029,y-.001,.019),q.p(x+.029,y-.001,-.017),q.p(x,y+.081,-.017),q.p(x,y+.081,.019),sun,M.PLANK)
   }
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function gardenArch(f,l){
 const n=l===2?20:12
 const q=f.sub(axis,gate)
 for(let s of [-1,1]){
  for(const z of [.028,-.493]){
   q.box(s*.649,1.249,z,.101,1.759,.102,faded,M.PLANK,15)
   q.box(s*.649,2.102,z,.15,.083,.148,sun,M.PLANK)
   if(l)q.box(s*.649,2.037,z,.128,.052,.121,shade,M.PLANK,13)
  }
  if(l){
   for(let k=0;k<6;k++)q.box(s*.648,.624+.266*k,-.231,.042,.034,.479,faded,M.PLANK,49)
   q.box(s*.651,1.254,-.23,.035,1.647,.051,sun,M.PLANK,15)
  }
 }
 for(const z of [-.493,.021])archFrame(q,l,2.135,.649,.091,z,faded)
 let u=.649,h=2.135
 for(let i=1;i<=n;i++){
  const a=i*pi/n,x=.649*cos(a),y=2.135+.649*sin(a)
  if(l)q.box((u+x)/2,(h+y)/2+.064,-.232,.053,.042,.719,sun,M.PLANK)
  u=x;h=y
 }
 q.box(0,2.769,.068,.273,.129,.073,shade,M.PLANK,61)
 // A redwood gate under the arbor, square stiles and two overlapping
 // diagonal braces visible in the oblique eastern street photograph.
 for(const s of [-1,1]){
  q.box(.513*s,.849,.028,.089,.818,.073,shade,M.PLANK)
  q.box(0,.848+.379*s,.033,.951,.076,.079,faded,M.PLANK,49)
  q.beam([-.481,.851+.339*s,.014+s*.024],[.481,.851-.339*s,.014+s*.024],.061,.034,sun,M.PLANK)
  if(l)q.box(.437*s,.855+.364*s,.082,.167,.032,.014,iron,M.METAL,61)
 }
 q.box(0,.863,.061,1.019,.056,.045,faded,M.PLANK,49)
 if(l)q.box(-.54,1.161,.085,.143,.026,.026,iron,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function tubs(f,l){
 const R=rng(97832)
 for(const s of [-1,1]){
  const q=f.sub(axis+s*1.004,gate+.236)
  q.pole(0,0,.4,.042,.217,clay,M.CUT_STONE,.217,12)
  q.pole(0,0,.432,.291,.214,0xbbae96,M.STUCCO,.287,12)
  q.pole(0,0,.716,.063,.32,cream,M.CUT_STONE,.314,12)
  q.pole(0,0,.776,.011,.262,0x554134,M.SOIL,.261,12)
  if(l){
   q.pole(0,0,.412,.041,.231,0x827968,M.CUT_STONE,.227,12)
   q.pole(0,0,.682,.036,.287,edgeStone,M.CUT_STONE,.302,12)
  }
  // Narrow, tapered evergreens at the gate flank the curved opening.
  q.pole(0,0,.749,.938,.247,0x364723,M.MOSS,.048,8)
  if(l){
   bush(q,0,.755,0,.241,.549,0x53662c,R,l)
   bush(q,0,1.103,0,.165,.42,0x48572e,R,l)
   bush(q,0,1.44,0,.093,.304,0x5d6d3a,R,1)
   for(let i=0;i<9;i++){
    const a=i*2.399
    bush(q,.19*cos(a),.756,.19*sin(a),.068,.147,0x445d29,R,1,i%3===0?0xf1e295:0)
   }
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function lattice(f,l){
 const q=f.sub(18.727,10.533,-.076)
 for(const s of [-1,1]){
  for(const z of [-.28,.28])q.box(.675*s,1.061,z,.067,1.932,.067,cream,M.PLANK,15)
  if(l){
   for(let i=0;i<8;i++)q.box(.669*s,.414+.209*i,0,.039,.039,.593,trim,M.PLANK,49)
   for(const z of [-.087,.087])q.box(.671*s,1.136,z,.041,1.599,.054,chalk,M.PLANK,15)
  }
 }
 q.box(0,2.043,0,1.571,.078,.812,cream,M.PLANK,31)
 q.box(0,.461,0,1.338,.062,.548,chalk,M.PLANK,51)
 for(const y of [.572,.822,1.128,1.643])q.box(0,y,-.275,1.35,.061,.068,trim,M.PLANK,49)
 if(l)for(let j=-3;j<=3;j++)q.box(j*.178,1.219,-.268,.044,1.58,.038,cream,M.PLANK,15)
}
/** @param {Frame} f @param {Detail} l */
export function wicket(f,l){
 pales(f,l)
 gardenArch(f,l)
 tubs(f,l)
 lattice(f,l)
}
