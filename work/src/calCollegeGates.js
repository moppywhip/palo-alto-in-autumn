// @ts-check
// The gate and low retaining bricks at 261 are separate from the
// driveway apron. Its public end follows the dropped kerb on College.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,cos,sin,tint} from './palette.js'
import {wall,ash} from './calAshPlan.js'
import {bush,tuft,gardenTree} from './garden.js'
import {square,span} from './willowApproachCraft.js'

const iron=0x2e2c29,brass=0xc19952,red=0xb56b4c,bark=0x614536
const brick=0xb67053,base=.329
/** @param {ReturnType<typeof import('./calAshPlan.js').apron>} p @param {Placement} q */
export function frontLawn(p,q){
 p.put(ash(null),[236.013,-182.737,239.156,-182.737,239.69,-178.214,239.952,-176.91,240.43,-176.353,
  241.367,-175.658,242.067,-175.135,242.539,-173.609,239.931,-173.281,240.429,-155.681,
  237.019,-154.712,236.599,-157.101,236.497,-171.216,236.242,-178.625],.157,0xb8a483,M.AGGREGATE)
 p.put(q,square(3.649,.587,1.746,1.529),.164,0xc1b19a,M.CONCRETE)
 p.put(q,[-4.637,1.266,.885,1.472,3.219,2.194,3.954,3.72,4.478,8.658,-4.692,8.574],base,0x62813d,M.GRASS)
 p.put(q,[-4.381,1.444,-.462,1.269,2.588,1.474,3.421,2.183,3.179,2.847,
  2.48,3.054,-.211,2.833,-3.774,3.023,-4.41,2.196],base+.016,0x70472f,M.SOIL)
 p.put(q,[-4.622,2.267,-3.299,2.928,-3.377,5.826,-3.032,5.826,-3.118,8.511,-4.701,8.563],.524,0x8b6037,M.SOIL)
 p.put(q,[2.461,1.33,3.557,2.292,4.382,3.512,5.052,8.867,4.326,8.828,
 3.671,3.633,3.111,2.417,2.157,1.483],.178,0x887764,M.CONCRETE)
}

/** @param {Frame} p @param {Detail} l */
function ironwork(p,l){
 const half=1.597
 for(const x of [-half,0,half]){
  p.box(x,1.133,0,.067,1.968,.089,iron,M.IRON)
  if(l)p.box(x,2.126,.002,.092,.048,.102,brass,M.METAL)
 }
 p.box(0,.389,0,half*2-.026,.334,.057,iron,M.METAL)
 p.box(0,.582,.002,half*2,.038,.048,iron,M.IRON)
 /** @param {number} x */
 const y=x=>2.192-.238*(x/half)**2
 for(let i=-12;i<=12;i++){
  const a=i*half/12,b=(i+1)*half/12,Y=y(a)
  if(i!==0&&Math.abs(i)<12)p.box(a,(Y+.553)/2,0,.022,Y-.553,.023,iron,M.IRON)
  if(i<12){
   p.beam([a,Y,.001],[b,y(b),.001],.037,.055,iron,M.IRON)
   if(l)p.beam([a,Y-.122,.013],[b,y(b)-.122,.013],.016,.021,iron,M.IRON)
  }
 }
 if(!l)return
 for(const s of [-1,1]){
  for(const x of [.415,1.177]){
   const u=x*s
   p.disk(u,.387,.033,.068,.068,brass,M.METAL,10)
   p.disk(u,.387,.043,.028,.028,0x9d6e38,M.METAL,9)
   if(l===2)for(let i=0;i<6;i++){
    const a=i*pi/3
    p.disk(u+.068*cos(a),.387+.068*sin(a),.036,.016,.016,brass,M.METAL,5)
   }
  }
  // Gilded double scroll on each moving leaf.
  const t=p.sub(.799*s,.028)
  for(const d of [-1,1]){
   const h=1.213+.198*d
   for(const side of [-1,1]){
    let x=0,z=1.217
    for(let j=1;j<=12;j++){
     const a=j*.142*pi,r=1.035-j*j*.0048
     const X=.139*side*sin(a)*r,Z=h-.197*d*cos(a)*r
     t.pipe([x,z,0],[X,Z,0],.0116,brass,M.METAL,.0116,5,false)
     x=X
     z=Z
    }
    t.disk(x,z,.006,.026,.026,brass,M.METAL,7)
   }
  }
  t.disk(0,1.216,.017,.047,.047,brass,M.METAL,7)
 }
}
/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} X @param {number} Z @param {number} height
 */
function raised(f,l,x,z,X,Z,height){
 const q=span(f,x,z,X,Z)
 q.box(0,height*.5+.092,0,q.len,height-.086,.143,brick,M.BRICK,31)
 q.box(0,height+.067,0,q.len+.023,.083,.175,red,M.BRICK,31)
 if(l===2){
  const n=Math.floor(q.len/.228)
  for(let i=0;i<n;i++){
   const p=(i+.5)*q.len/n-q.len/2
   q.flat(p,height+.113,0,q.len/n-.014,.174,tint(red,.827+(i*97%43)*.008),M.BRICK)
  }
 }
}
/** @param {Frame} q @param {Detail} l */
export function addGarden(q,l){
 ironwork(q.sub(6.057,-.079),l)
 const side=span(q,7.756,8.09,7.888,-15.252),r=rng(261231)
 for(const [z,b,depth]of [[-7.877,1.108,7.583],[3.801,1.922,15.742]]){
  side.box(z,b/2+.14,.011,depth,b,.098,0x896248,M.PLANK,31)
  side.box(z,b+.166,0,depth+.045,.097,.146,0x674531,M.PLANK,31)
 }
 // Drive side, joining the vertical-board fence in the rear garden.
 for(let i=0;i<11;i++){
  const x=side.len/2-i*side.len/10
  const h=x< -4.024?1.107:1.931
  side.box(x,h/2+.14,-.001,.124,h+.096,.167,bark,M.PLANK,31)
  if(l)side.box(x,h+.211,.001,.16,.053,.17,0x73513d,M.PLANK,31)
 }
 raised(q,l,3.898,3.79,4.429,8.763,.354)
 raised(q,l,-3.326,2.578,-3.383,5.815,.519)
 raised(q,l,-3.383,5.815,-3.078,5.823,.523)
 raised(q,l,-3.078,5.823,-3.149,8.507,.528)
 if(!l)return
 gardenTree(q,-1.544,5.781,4.679,1.914,0xb3622e,2614,l,0,true)
 for(let j=0;j<19;j++){
  const a=j*pi*2/19
  q.sub(-1.544+.646*cos(a),5.781+.646*sin(a),a).box(0,.346,0,.141,.058,.199,0x7b7264,M.STONE,31)
 }
 for(let i=0;i<7;i++)bush(q,-4.012+r.b(-.18,.162),.493,2.934+i*.837,.592,r.b(.871,1.13),r.pick([0x647c38,0x829344,0x999446]),r,l)
 bush(q,-3.432,.311,2.476,.821,1.424,0x869c35,r,l)
 bush(q,-.318,.321,2.272,.784,1.028,0x4f712b,r,l)
 for(const x of [-3.434,2.423]){
  const p=q.sub(x,2.198)
  for(let i=0;i<6;i++){
   const dx=cos(i*2.4),dz=sin(i*2.4)
   p.pipe([dx*.088,.331,dz*.087],[dx*.456,2.039+r.b(-.14,.16),dz*.325],.029,bark,M.BARK,.016,6)
   bush(p,.312*dx,1.744,dz*.281,.42,r.b(.68,.97),x>0?0x728d34:0x91a033,r,l)
  }
 }
 if(l===2)for(let i=0;i<29;i++)tuft(q,r.b(-3.535,2.878),.324,r.b(2.489,2.858),.345,r.b(.18,.436),r.pick([0x998739,0x667737]),r)
}
/** @param {Placement} q @param {Obstacles} g */
export function gardenBounds(q,g){
 wall(g,q,4.422,-.079,7.796,-.079)
 wall(g,q,7.756,8.09,7.888,-15.252,.087)
 wall(g,q,3.898,3.79,4.429,8.763,.075)
 wall(g,q,-3.755,2.685,-3.911,8.031,.565)
 wall(g,q,-3.912,2.217,.179,2.133,.612)
 g.post(q,-1.544,5.781,.149)
 g.post(q,2.423,2.198,.268)
}
