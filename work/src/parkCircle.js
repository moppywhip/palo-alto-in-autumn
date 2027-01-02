// @ts-check
/** @import {Detail} from '../types/geometry.js' */
/** @import {Batch} from './mesh.js' */
/** @typedef {(x:number,z:number,make:(b:Batch,plan:null,l:Detail)=>void,plan:null,radius:number)=>void} Add */
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {parkMarkings} from './parkCirclePaint.js'
import {stopPost} from './junctions.js'
import {cobraLight} from './calOxfordBeacons.js'
import {hydrant} from './hydrant.js'
import {bush,tuft} from './garden.js'

const steel=0x888981,black=0x252724,ivory=0xe8e8dc

/** @param {Frame} f @param {Detail} l */
function keepRight(f,l){
 f.box(0,1.369,0,.068,2.742,.054,steel,M.METAL)
 f.box(0,2.339,.039,.609,.759,.028,0xa29f97,M.METAL)
 f.front(0,2.339,.055,.594,.745,black)
 f.front(0,2.339,.057,.576,.727,ivory)
 // White enamel regulatory plate with the bent black arrow and
 // the profile of the island. The reverse shows the two band clips.
 f.front(-.139,2.199,.06,.116,.258,black)
 f.disk(-.139,2.326,.061,.058,.058,black,M.MATTE,11)
 f.front(.118,2.36,.063,.069,.265,black)
 f.b.tri(f.p(-.023,2.457,.064),f.p(.259,2.457,.064),f.p(.118,2.64,.064),black)
 f.b.quad(f.p(-.041,2.108,.065),f.p(.152,2.235,.065),f.p(.083,2.277,.065),f.p(-.041,2.19,.065),black)
 if(!l)return
 f.box(0,.259,0,.101,.519,.092,steel,M.METAL)
 for(let i=0;i<18;i++)f.front(0,.604+i*.071,.028,.014,.026,black)
 for(const y of [2.039,2.651]){
  f.box(0,y,-.021,.136,.046,.052,steel,M.METAL)
  f.disk(0,y,.071,.012,.012,steel,M.METAL,6)
 }
}

/** @param {Batch} b @param {null} _ @param {Detail} l */
function planting(b,_,l){
 const f=new Frame(b),r=rng(1860.21)
 // Low planting on the two approach dividers. Keep the existing
 // survey trees on the eastern island and the centre of the circle.
 for(let i=0;i<11;i++){
  const x=-483.85+i*1.229,z=1858.886+.054*i
  if(Math.abs(x+481.25)<.57)continue
  const q=rng(367+i*77)
  bush(f,x,.108,z,.715,.643+.138*r(),q.pick([0x667233,0x5e672e,0x79772e,0x505a31]),q,l)
  if(l===2)tuft(f,x+.37,.112,z+.424,.326,.388,0x867534,q)
 }
 for(let i=0;i<5;i++){
  const q=rng(217+i)
  bush(f,-513.07+i*.442,.107,1849.172+.124*i,.415,.461,i%2?0x576934:0x77823f,q,l)
 }
}

/** @param {Batch} b @param {null} _ @param {Detail} l */
function ironwork(b,_,l){
 if(!l)return
 // One row of the ladder goes around three adjacent access covers.
 const f=new Frame(b,-519.99,1870.958,-.174)
 for(let x of [-.914,0,.914]){
  const q=f.sub(x,0,(x+1)*.79)
  q.pole(0,0,.002,.017,.397,0x403d39,M.METAL,.393,24)
  q.pole(0,0,.019,.005,.357,0x656056,M.METAL,.356,24)
  if(l!==2)continue
  for(const s of [-1,1]){
   q.flat(s*.285,.027,0,.028,.073,black,M.METAL)
   for(let j=1;j<8;j++)q.flat(0,.026,j*.041*s,Math.sqrt(.331**2-(j*.041)**2)*2,.012,0x383632,M.METAL)
  }
 }
}

/**
 * @param {{nav:{height:(x:number,z:number)=>number,disc:(x:number,z:number,r:number)=>void},
 *          light:{add:(x:number,z:number,r:number,power:number)=>void}}} w
 * @param {Add} insert
 */
export function parkCircle(w,insert){
 insert(-500,1858,parkMarkings,null,48)
 insert(-497,1855,planting,null,27)
 insert(-520,1871,ironwork,null,2)
 const signs=[
  [-522.95,1876.52,pi*.5-.086,.071],
  [-521.52,1857.41,pi-.12,.211],
  [-506.06,1842.31,.316,.205],
  [-511.64,1849.39,1.898,.065],
  [-485.71,1858.82,1.559,.065],
 ]
 for(const [i,[x,z,a,r]] of signs.entries()){
  w.nav.disc(x,z,r)
  const y=w.nav.height(x,z)
  insert(x,z,(b,_,l)=>{
   const f=new Frame(b,x,z,a,y)
   if(i===0)stopPost(f,{name:'Park Avenue',cross:'Park Boulevard',stop:true},l)
   else if(i===1)cobraLight(f,l)
   else if(i===2)hydrant(f,l,9)
   else keepRight(f,l)
  },null,i===1?4.3:1)
 }
 w.light.add(-517.91,1857.051,10.72,.601)
}
