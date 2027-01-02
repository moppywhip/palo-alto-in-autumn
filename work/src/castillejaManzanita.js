// @ts-check
// Low corner bungalow at Manzanita. The brick steps face Castilleja
// behind the clipped border. The porch returns into the body of the
// house under the same long tiled hip.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Yard,Street} from './castillejaLots.js' */
import {M,pi,rng,tint} from './palette.js'
import {chimney,hipX,walls} from './bryantNeighborsRoof.js'
import {parcel,replaceGardens,steps} from './castillejaLots.js'
import {bush,tuft,gardenTree} from './garden.js'
import {sash} from './carpentry.js'
import {sconce,transomDoor,downspout} from './woodwork.js'
import {strapLeaves} from './straps.js'
import {screen} from './southgateScreens.js'

const charcoal=0x565758,trim=0xecebe3,brick=0xa3573d,cap=0xa46048,iron=0x393635
const left=33.163,right=49.163,near=-6.864,far=-7.342,back=-17.439,entry=41.969
const shell=[left,near,40.364,near,40.364,-8.687,43.374,-8.687,43.374,far,
 right,far,right,back,left,back]
const rise=steps(entry,[[-8.687,-5.694,.642,2.722],[-5.694,-5.396,.471,1.591],
 [-5.396,-5.089,.303,1.594],[-5.089,-3.137,.136,1.716]],brick)

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} w @param {number} panes */
function shuttered(f,l,x,z,w,panes){
 const y=1.714,h=1.197
 sash(f,x,y,z,w,h,panes,trim,l,1,0x848989)
 for(let s of [-1,1]){
  const X=x+s*(w/2+.26)
  f.box(X,y,z+.051,.358,h+.117,.078,0xdcded6,M.PLANK)
  if(!l)continue
  f.front(X,y,z+.095,.281,h+.062,0x9b9d97,M.BLINDS)
  f.box(X,y+.053,z+.114,.308,.062,.044,trim,M.PLANK)
  if(l===2)for(let i=-11;i<=11;i++){
   if(Math.abs(i-1)<1.5)continue
   f.box(X,y+i*.052,z+.101,.275,.032,.032,trim,M.PLANK,29)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function portico(f,l){
 rise.draw(f,l)
 const q=f.sub(entry,-8.687)
 transomDoor(q,0,.642,0x5a3028,trim,l,4)
 sconce(q,-.863,2.071,.022,l)
 q.box(-.861,1.458,.04,.373,.238,.137,iron,M.IRON)
 q.box(-.861,1.545,.055,.391,.071,.161,0x595454,M.IRON)
 q.box(-.068,2.589,2.02,3.397,.181,.166,0x43443f,M.PLANK)
 for(const s of [-1,1]){
  const x=entry+s*1.078
  f.box(x,.559,-5.942,.539,.958,2.005,brick,M.BRICK)
  f.box(x,1.063,-5.936,.579,.079,2.046,cap,M.BRICKWALK)
  f.box(x,1.109,-6.657,.508,.131,.525,trim,M.PLANK)
  f.box(x,1.817,-6.657,.253,1.367,.258,trim,M.PLANK,15)
  f.box(x,2.472,-6.657,.354,.125,.356,trim,M.PLANK)
  if(!l)continue
  const a=x-s*.361
  f.pole(a,-5.169,.251,.911,.023,iron,M.IRON)
  f.pole(a,-6.235,.614,.891,.023,iron,M.IRON)
  f.pipe([a,1.126,-5.074],[a,1.529,-6.302],.027,iron,M.IRON)
  f.pipe([a,1.526,-6.291],[a,1.526,-6.719],.027,iron,M.IRON)
  if(l===2)for(let i=-1;i<=1;i++)
   f.box(x+i*.073,1.827,-6.523,.018,1.268,.014,0xd6d5ca,M.PLANK)
  const r=rng(5207+s)
  bush(f,x,1.076,-5.241,.329,.254,0x4d732c,r,l,0xe9e5de)
 }
}

/** @param {Frame} f @param {Detail} l */
function bungalow(f,l){
 walls(f,shell,2.931,{color:charcoal,skirt:.637,foundation:brick,stone:M.BRICK})
 hipX(f,l,{trim:0x48443e,roof:0x64584b,gutter:trim,finish:M.ROOF},
  32.549,-18.04,49.848,-6.297,2.739,4.853,5.234,5.055)
 chimney(f,l,44.473,-13.104,.855,.653,5.643,0x82604d,M.BRICK,4.17)
 shuttered(f,l,34.894,near,1.205,2)
 sash(f,38.179,1.767,near,1.633,1.201,2,trim,l,1,0x929690)
 sash(f,44.923,1.746,far,2.37,1.368,3,trim,l,1,0x787878)
 shuttered(f,l,47.907,far,1.118,2)
 portico(f,l)
 const side=f.sub(right,0,-pi/2)
 sash(side,9.829,1.697,0,1.414,1.333,2,trim,l,1)
 shuttered(side,l,14.394,0,1.467,2)
 const rear=f.sub(0,back,pi)
 for(let x of [35.54,39.37,44.527,47.536])sash(rear,-x,1.748,0,1.436,1.114,2,trim,l,1)
 const end=f.sub(left,0,pi/2)
 for(let z of [-9.714,-13.519,-15.985])sash(end,z,1.795,0,1.049,1.038,2,trim,l,1)
 if(!l)return
 // White rafter ends are visible against the dark fascia on both streets.
 for(let i=0;i<=38;i++)
  f.box(33.189+i*.417,2.587,-6.554,.066,.123,.411,trim,M.PLANK,45)
 for(let i=0;i<25;i++)
  f.box(49.553,2.586,-17.2+i*.421,.405,.106,.072,trim,M.PLANK)
 downspout(f,33.29,near,2.691,0x969691,l,.56)
 downspout(f,49.025,far,2.689,0x969691,l,1.118)
}

// A redwood screen between the house and the hip garage. The returns
// to the rear garden stay inside the surveyed lot at Manzanita.
/** @param {Frame|Frame<null>} f @param {Detail} l @param {Yard|null} nav */
function boundary(f,l,nav){
 const r=rng(49880)
 screen(f,l,nav,r,17.634,-21.354,57.129,-18.24,1.779,0x86634e)
 screen(f,l,nav,r,17.652,-6.646,17.652,-21.265,1.812,0x795039)
 screen(f,l,nav,r,17.733,-6.871,19.275,-6.871,1.897,0x553322,[.837,1.169])
 screen(f,l,nav,r,49.114,-17.208,56.769,-17.371,1.716,0x455734,null,.864)
 const start=25.243,stop=33.19,z=-7.186
 if(nav){
  nav.rect(f,(start+stop)/2,z,stop-start,.11,.038)
  return
 }
 const q=/** @type {Frame} */(f)
 for(let i=0;i<=5;i++)
  q.box(start+(stop-start)*i/5,1.036,z-.078,.111,1.914,.111,0x5d3d31,M.PLANK)
 if(!l)q.box((start+stop)/2,1.072,z,stop-start,1.741,.049,0x80503c,M.PLANK)
 else for(let j=0;j<13;j++)
  q.box((start+stop)/2,.254+j*.136,z,stop-start,.122,.043,tint(0x814737,r.b(.898,1.146)),M.PLANK)
 q.box((start+stop)/2,1.984,z-.018,stop-start,.068,.161,0x935a42,M.PLANK)
}

/** @param {Frame} f @param {Detail} l */
function border(f,l){
 if(!l)return
 const r=rng(49882)
 const bark=0x634832
 f.flat(17.583,.119,-3.378,3.343,6.466,bark,M.SOIL)
 f.flat(32.627,.121,-5.021,14.711,3.338,bark,M.SOIL)
 f.flat(47.754,.123,-5.158,8.435,3.581,bark,M.SOIL)
 f.flat(54.248,.121,-11.92,4.474,9.681,bark,M.SOIL)
 for(const [start,end,z,h] of [[25.992,32.987,-6.065,1.121],[33.453,39.91,-6.291,1.062],
  [43.94,48.952,-6.59,1.147],[27.123,40.166,-3.867,.56],[43.779,51.63,-3.793,.586]]){
  for(let x=start;x<end;x+=.687)
   bush(f,x,.126,z+r.b(-.129,.129),.546,h*r.b(.814,1.179),r.pick([0x445829,0x495735,0x667330]),r,l)
 }
 for(const [x,z,h,c] of [[27.812,-5.176,1.64,0x644233],[30.741,-5.662,1.586,0x385534],
  [35.074,-5.49,.856,0x516134],[37.291,-4.791,.743,0x812f21],[47.373,-4.932,1.01,0x633731],
  [48.639,-4.959,1.527,0x595636],[51.359,-6.748,1.147,0x62562f],[50.293,-10.572,1.519,0x475e34]]){
  bush(f,x,.133,z,.971,h,c,r,l)
 }
 for(let j=0;j<20;j++){
  const a=j*.083
  bush(f,48.958+6.409*Math.sin(a),.134,-12.494+7.868*Math.cos(a),
   .61,r.b(.807,1.333),j%5?0x536129:0x813829,r,l)
 }
 gardenTree(f,38.428,-4.506,4.337,1.624,0xcf7330,1808,l,0,true)
 gardenTree(f,48.533,-5.814,3.49,1.378,0xb95027,1897,l,0,true)
 gardenTree(f,52.702,-9.644,3.815,1.682,0x64702e,1950,l,0,true)
 // Evergreen clumps between the curb and walk. Use full curved leaves
 // on the near row, with smaller, offset tufts filling the gaps behind.
 const clump=l===2?strapLeaves:tuft
 for(const [start,end]of [[25.998,32.843],[33.228,40.629],[43.311,50.824],[51.366,54.673]]){
  for(let x=start;x<end;x+=.594){
   const c=r.pick([0x42682b,0x4a6b2f,0x536b39])
   clump(f,x,.118,r.b(-.773,-.52),r.b(.912,1.175),r.b(.731,.941),c,r)
   tuft(f,x+.276,.126,-1.137,.994,r.b(.444,.632),c,r)
  }
 }
 for(let j=0;j<14;j++){
  const z=-18.352+j*.613
  clump(f,60.272,.121,z,1.127,r.b(.762,.983),0x416c29,r)
  tuft(f,59.791,.118,z+.294,.936,.596,0x49652a,r)
 }
}

/** @param {Street} data */
function trees(data){
 replaceGardens(data)
 // The low return at the common gate is a trunk in the garden, behind
 // the concrete. Its crown previously put the trunk at the curb.
 const tree=data.t?.find(p=>Math.hypot(p[0]+328.309,p[1]-1532.751)<.061&&p[6]===3)
 if(tree){
  tree[0]=-332.281
  tree[1]=1532.119
 }
}

export const manzanitaHip=parcel({
 id:49880,plan:shell,eave:2.739,peak:4.853,plant:trees,radius:28,
 draw(f,l){
  bungalow(f,l)
  boundary(f,l,null)
  border(f,l)
 },
 yard(f,nav){
  rise.walls(f,nav)
  boundary(f,0,nav)
  for(const s of [-1,1])nav.rect(f,entry+s*1.078,-5.942,.532,2.018,.032)
 }
})
