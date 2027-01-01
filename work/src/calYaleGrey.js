// Narrow grey house beside the exterior stair on Yale. The ridge
// steps down a metre where a much longer and narrower rear wing joins.
import {M,pi,rng} from './palette.js'
import {ash,wall,apron,site} from './calAshPlan.js'
import {pane,downpipe} from './calAshMasonry.js'
import {hip,sash} from './calOxfordNorthJoinery.js'
import {square} from './willowApproachCraft.js'
import {fence} from './calCollegeWestYards.js'
import {bush,tuft} from './garden.js'

const front=f=>f.sub(-329.684,-128.68,-pi/2)
const patio=apron(),q=front(ash(null))
const render=0xb4afa2,paint=0xf4eee4,slate=0x534f4e,iron=0x333633
const entry=.366,steps=.683,walk=.157,stoop=.899,delta=(stoop-walk)/5
const projects=steps+4*.281
patio.put(q,[-3.906,-27.553,3.426,-27.627,3.414,3.41,-3.533,3.531],
 .144,0x866d4e,M.SOIL)
patio.put(q,[-3.551,-.121,3.461,-.119,3.509,3.437,-3.534,3.534],
 walk,0xaea292,M.CONCRETE)
patio.put(q,square(entry,.266,1.537,.834),stoop,0xb9b299,M.CONCRETE)
for(let j=0;j<4;j++){
 const y=stoop-(j+1)*delta
 patio.put(q,square(entry,steps+(j+.5)*.281,1.508+.004*j,.28),y,0xbcb8a9,M.CONCRETE)
}
patio.put(q,[-2.497,1.149,-1.756,1.157,-1.145,3.382,-2.973,3.414],.166,0x816142,M.SOIL)
patio.slab(-324.676,-323.994,-130.699,-125.121,0x6a703b,M.GRASS,.146)

function entrance(f,l,g){
 for(let s of [-1,1]){
  const x=entry+.716*s
  if(g){wall(g,f,x,.032,x,projects,.031);continue}
  f.pipe([x,stoop+.853,.017],[x,stoop+.853,steps-.042],.026,iron,M.IRON,.025,6)
  f.pipe([x,stoop+.853,steps-.042],[x,1.106,projects],.028,iron,M.IRON,.024,7)
  for(let i=0;i<=12;i+=l?1:4){
   const z=.038+(projects-.118)*i/12,y=stoop-delta*Math.max(0,Math.ceil((z-steps)/.281))
   const top=stoop+.853-.646*Math.max(0,(z-steps+.042)/(projects-steps+.042))
   f.pole(x,z,y-.057,top-y+.057,i%4?.013:.026,iron,M.IRON,undefined,5)
  }
 }
 if(g)return
 const a=f.sub(entry,0,0,stoop)
 a.box(0,1.074,.026,1.185,2.236,.164,paint,M.PLANK,29)
 a.front(0,1.025,.116,.941,2.089,0x435159,M.PLANK)
 for(let s of [-1,1]){
  a.front(s*.199,1.447,.124,.303,.984,0x253437,M.WINDOW)
  if(l){
   a.front(s*.199,.525,.127,.322,.741,0x384047,M.PLANK)
   a.front(s*.199,.525,.131,.267,.679,0x4e5d63,M.PLANK)
   for(const y of [1.263,1.628])a.front(s*.199,y,.128,.317,.029,0x43525a,M.PLANK)
  }
 }
 if(l){
  a.ball(.396,.962,.18,.053,0xada787,M.METAL)
  a.box(.737,1.08,.056,.081,.152,.109,iron,M.METAL,29)
  a.box(-.764,1.721,.088,.125,.239,.164,iron,M.METAL,29)
  a.front(-.764,1.721,.176,.087,.182,0xffdfac,M.GLOW)
 }
}
function walls(f,l){
 // The city polygon spans both roofs. Their eaves have different widths,
 // and the grey hip over the steps runs back to the small skylight.
 f.box(0,1.761,-5.391,6.011,3.349,10.782,render,M.STUCCO,15)
 f.box(.012,.338,-5.387,6.053,.528,10.841,0x888477,M.STUCCO,15)
 hip(f.sub(0,-5.361),l,7.014,11.879,3.307,5.531,slate,paint,2.302)
 const tail=f.sub(.472,-9.297)
 tail.box(0,1.685,-9.842,4.627,3.179,19.684,0xbdb6a6,M.STUCCO,15)
 hip(tail.sub(0,-9.659),l,5.194,20.268,3.106,4.432,0x686359,paint)
 sash(f,l,-1.648,2.136,1.43,1.422,1,.185,paint)
 pane(f,l,1.989,2.141,.034,1.344,1.529,paint,0x59665e,1,1)
 for(let s of [-1,1]){
  const wall=f.sub(s*3.0055,-5.39,-s*pi/2)
  for(let i=-1;i<=1;i++)sash(wall,l,3.245*i+.284,1.994,.819,1.46,1,i===0?.197:.812,paint)
  downpipe(f,l,s*2.936,3.242,.092,paint)
  const long=tail.sub(s*2.314,-10.258,-s*pi/2)
  for(let i of [-6.148,-1.294,3.438,6.354])
   pane(long,l,i,1.95,.019,1.288,.966,paint,0x566565,1,2,i>2)
 }
 if(!l)return
 // Small raised rooflight in the north slope.
 const r=f.sub(2.037,-6.521)
 function light(w,d,offset,c,m){
  const plane=(x,z,y)=>r.p(x,5.531-(2.037+x)*(5.531-3.307)/3.507+y,z)
  const corners=[[-w,d],[w,d],[w,-d],[-w,-d]]
  const p=corners.map(([x,z])=>plane(x,z,offset))
  r.b.quad(...p,c,m)
  if(m===M.METAL)for(let i=0;i<4;i++){
   const j=(i+1)%4
   r.b.quad(p[j],p[i],plane(...corners[i],-.024),plane(...corners[j],-.024),c,m)
  }
 }
 light(.459,.73,.116,0xbab4a8,M.METAL)
 light(.394,.661,.126,0x46565a,M.WINDOW)
}
function garden(f,l,g){
 const face=front(f)
 fence(f,l,g,[-329.628,-132.218],[-326.686,-132.221],0xad714c,.909)
 fence(f,l,g,[-329.619,-124.981],[-326.685,-124.935],0x846346,1.712)
 if(g)return
 const r=rng(44403)
 bush(face,-1.917,.165,1.367,.494,.761,0x695228,r,1)
 bush(face,-2.418,.165,1.139,.488,.954,0x758342,r,1)
 if(!l)return
 // Slender climber between the blue door and the smaller front window.
 face.pipe([-.498,.164,.623],[-.617,1.974,.287],.024,0x644537,M.BARK,.016,6)
 face.pipe([-.617,1.974,.287],[-1.041,3.447,.232],.016,0x644537,M.BARK,.009,6)
 for(let i=0;i<9;i++){
  const t=i/8
  bush(face,-.459-.557*t,.254+2.84*t,.455,.302,.669,r.pick([0x6b7336,0x75682d,0x455b2e]),r,1,i%2?0xb15846:0)
 }
 for(const x of [-2.16,-.361,1.133,2.583])face.flat(x,.159,1.751,.013,3.189,0x816f61,M.MATTE)
 face.flat(.021,.16,2.331,6.894,.013,0x7b6c5f,M.MATTE)
}
function narrow(f,l,g){
 const a=front(f)
 if(g){
  g.rect(a,0,-5.391,6.011,10.782,.043)
  g.rect(a,.472,-19.139,4.627,19.684,.034)
 }else walls(a,l)
 entrance(a,l,g)
 garden(f,l,g)
}
export const yaleGrey=site(44403,narrow,(f,g)=>narrow(f,0,g),patio)
