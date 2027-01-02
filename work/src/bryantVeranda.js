// @ts-check
/** @import {Detail,PlanPoint} from '../types/geometry.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Random} from './palette.js' */
// The corner has two very different street faces. The entrance and
// white porch face Bryant. The garage and side gate open to Churchill.
import {M,pi} from './palette.js'
import {sash,spindles,pediment,skirt} from './carpentry.js'
import {course,downspout,sconce} from './woodwork.js'
import {squarePost,doorLight,wood,gardenWalk} from './porchFrame.js'
import {garage} from './bryantNeighborsTrim.js'
import {gardenTree,bush,tuft} from './garden.js'
import {registerGardenWalk,registerYard} from './stoops.js'

const color=0xa59f94,white=0xf9f5e9,shingles=0x544f47,glass=0x68787a
const black=0x37332f,red=0xad6850,stone=0x70665e,boards=0xb2a599
const start=-8.796,end=6.372,span=end-start,middle=(start+end)*.5
const base=.804,inset=1.828,deck=.629,opening=2.256,pathWidth=1.766
const fence=6.208,gate=-1.036
/** @type {PlanPoint[]} */
const approach=[[middle,2.019],[gate,4.925],[gate,6.517]]

// The trunk beside the Churchill windows sits inside the iron fence.
// It wasn't in the street inventory. Keep its 19 m crown in the main
// tree batches so it survives house detail transitions.
/** @param {{t?:import('../types/homes.js').HomeTree[]}} data */
export function churchillTree(data){
 const x=149.228,z=1414.92
 if(!data.t||data.t.some(t=>Math.hypot(t[0]-x,t[1]-z)<1.14))return
 data.t.push([x,z,0,19.392,6.642,.842,3,0,[0,9,-82,91,-122,-56,89]])
}

/** @satisfies {Record<number,HomePlan>} */
export const bryantVeranda={
 50945:{base,color,side:M.CLAP,trim:white,glass,shingles,ceiling:3.182,foundation:stone,
  lap:.117,openDeck:true,inset:[start,end,inset],deck:boards,panes:-3,
  step:[middle,opening,4,.338],walkable:true,landing:deck,treads:red,walk:red,
  stepMaterial:M.BRICKWALK,nosingMaterial:M.BRICKWALK,curved:true,
  sideLights:{3:false,5:false,7:false},fenceGaps:[0],court:[5.817,10.828,.126,-22.711],
  detail:veranda}
}

/** @param {Frame} f @param {Frame} rear @param {Detail} l */
function facade(f,rear,l){
 // One shadow line runs behind the shallow entrance gable. A separate
 // pair of posts holds up each corner of the open beam.
 const beam=3.396,z=.517
 const mid=f.sub(middle,0)
 mid.box(0,base*.5-.024,.346,span,base-.055,.57,stone,M.STONE)
 mid.box(0,base-.042,.391,span+.004,.098,.619,boards,M.PLANK)
 wood(mid,0,base-.102,.667,span+.064,.151,.093,white)
 mid.box(0,3.116,.396,span,.104,.698,white,M.PLANK)
 wood(mid,0,3.222,z,span+.013,.261,.244,white)
 skirt(f,middle,span+.388,beam,.834,-.033,.18,shingles,white,l)
 pediment(f,middle,3.453,.906,3.868,.661,.972,white,color,shingles,l)
 const left=middle-1.434,right=middle+1.434
 for(const x of [start+.147,start+.471,left-.327,left,right,right+.327,end-.471,end-.147])
  squarePost(f,x,z,base,3.141,.156,white,l)
 for(const [a,b] of [[start+.556,left-.41],[right+.41,end-.556]]){
  spindles(f,(a+b)*.5,z,base,b-a,.915,white,l,false)
  // The four tall lights have a single transom across the top.
  const x=(a+b)*.5
  sash(rear,x,1.986,.032,3.368,1.623,4,white,l,1,glass)
  if(l)wood(rear,x,2.383,.121,3.391,.057,.068,white)
 }
 spindles(f.sub(start+.122,(z-inset)*.5,pi/2),0,0,base,inset+z-.073,.916,white,l,false)
 doorLight(rear,middle,base,0x3f3429,white,l,3)
 for(const s of [-1,1]){
  const x=middle+.866*s
  sash(rear,x,1.911,.034,.357,1.659,1,white,l,-3,glass)
  sconce(rear,middle+1.39*s,2.291,.093,l)
 }
 // Two narrow paired windows above the balustrade, with the smaller
 // opening over the entrance partly screened by the street oak.
 for(const x of [-7.127,-5.532,-1.205,3.356,4.937]){
  sash(f,x,4.782,.032,.757,1.331,1,white,l,-3,glass)
  if(l)wood(f,x,4.786,.132,.773,.046,.068,white)
 }
 course(f,middle,0,span,3.554,5.839,color,l,.122)
 for(const x of [start+.073,end-.015]){
  wood(f,x,4.697,.028,.127,2.328,.083,white)
  downspout(f,x,.11,3.303,white,l,.514)
 }
 wood(f,middle,5.763,.115,span+.213,.138,.317,white)
 if(!l)return
 for(const s of [-1,1]){
  const x=middle+(opening*.5+.094)*s
  squarePost(f,x,1.927,.181,1.229,.116,white,l)
  f.beam([x,1.697,.55],[x,1.186,1.994],.083,.126,white,M.PLANK)
  f.beam([x,.915,.55],[x,.392,1.994],.067,.082,white,M.PLANK)
  for(let i=0;i<8;i++)wood(f,x,1.249-i*.057,.712+.148*i,.043,.737,.044,white)
 }
 if(l!==2)return
 for(let j=1;j<122;j++)mid.flat(span*(j/122-.5),base+.015,.359,.008,.564,0x726252,M.PLANK)
 for(let j=0;j<14;j++)wood(mid,(j-6.5)*.152,3.621,.915,.028,.224,.026,white)
}

// The first rail runs to the property corner. The second wraps round
// past a separate pedestrian gate and the sliding driveway gate.
const turns=[
 [-9.443,fence,0,6.979], [gate+1.428,fence,0,10.206],
 [10.598,fence,-pi/2,17.185], [10.598,-12.277,-pi/2,11.929]
]
const threshold=10.598,drive=-17.308
const apron={x:8.867,z:-16.626,w:9.288,d:5.242}
const stems=[[9.525,-1.864,.104],[7.194,3.828,.146],[-7.608,3.754,.083]]

/** @param {Frame} f @param {Detail} l @param {number} w */
function iron(f,l,w){
 const bays=Math.ceil(w/2.42)
 for(const y of [.212,1.078])f.box(w*.5,y,0,w,.037,.046,black,M.METAL)
 for(let i=0;i<=bays;i++)f.box(w*i/bays,.602,0,.051,1.028,.056,black,M.METAL)
 if(!l)return
 // Keep the outline at range without opaque panels between the rails.
 const n=Math.round(w/(l===2?.143:.251))
 for(let j=0;j<n;j++)f.box((j+.5)*w/n,.644,0,.017,.852,.022,black,M.METAL,51)
}

/** @param {Frame} f @param {Detail} l */
function sides(f,l){
 const side=f.sub(8.795,-5.394,-pi/2)
 const high=f.sub(6.474,-5.397,-pi/2)
 for(const x of [-4.464,-1.626,.094]){
  sash(side,x,1.894,.035,.964,1.44,1,white,l,-3,glass)
  sash(high,x,4.804,.084,.934,1.327,1,white,l,-3,glass)
  if(l){
   wood(side,x,1.954,.137,.978,.052,.069,white)
   wood(high,x,4.816,.181,.953,.052,.069,white)
  }
 }
 course(side,0,0,10.71,.848,2.855,color,l,.116)
 course(high,0,.063,10.819,3.783,5.772,color,l,.116)
 // The return under the upper gable is set back from the low wing.
 // Follow the measured roof slopes all the way to the ridge.
 for(const [x,y] of [[-5.377,5.825],[6.394,6.088]]){
  high.beam([x,y,.086],[.938,8.211,.086],.139,.114,white,M.PLANK)
  wood(high,x,(y+3.457)*.5,.079,.123,y-3.458,.096,white)
 }
 if(l)for(let i=-4;i<=4;i++)
  high.front(.941,7.092+i*.063,.088,.563,.038,0x685d50,M.PLANK)
 // Match the small basement lights and the door in the short return
 // between the last pair of windows and the drive.
 for(let j=-1;j<=1;j++)sash(side,j*.629+.124,.468,.028,.547,.322,1,white,l,1,glass,false)
 const spur=f.sub(6.285,-11.674,-pi/2)
 const door=spur.sub(.208,0)
 doorLight(door,0,.308,white,white,l,0)
 door.box(0,.202,.337,1.536,.24,.706,0xc5b7a4,M.CONCRETE)
 sash(spur,1.91,1.789,.061,1.675,1.383,2,white,l,-3,glass)
 garage(f.sub(6.256,drive,-pi/2),l,5.094,2.211,white,white,6)
 const pad=f.sub(apron.x,apron.z,-pi/2)
 pad.flat(0,.133,0,apron.w,apron.d,0xb7ab96,M.AGGREGATE)
 if(l)for(let i=-2;i<=2;i++)pad.flat(1.687*i,.137,0,.025,5.22,0x938775,M.AGGREGATE)
 for(const [x,z,r,w] of turns)iron(f.sub(x,z,r),l,w)
 // Park the two leaves clear of the front path.
 for(const s of [-1,1]){
  iron(f.sub(gate+s*1.431,fence,s<0?-1.82:-1.322),l,1.323)
  f.box(gate+s*1.431,.755,fence,.159,1.311,.169,black,M.METAL)
 }
 for(const z of [-13.48,-20.719])
  f.box(threshold,.785,z,.136,1.343,.116,black,M.METAL)
 iron(f.sub(threshold-.088,-13.51,-pi/2),l,7.174)
 // A white side gate closes off the strip by the adjoining garage.
 f.box(-10.834,1.021,-.214,3.976,1.768,.124,white,M.PLANK)
 for(const x of [-12.729,-10.834,-8.941])wood(f,x,1.049,-.119,.122,1.818,.106,white)
 for(const h of [.257,1.768,1.911])wood(f,-10.834,h,-.125,3.974,.097,.093,white)
 if(l===2)for(let i=0;i<30;i++)f.front(i*.121-12.61,1.009,-.148,.008,1.373,0x878880,M.PLANK)
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function garden(f,l,r){
 gardenWalk(f,l||1,approach,pathWidth,red,true,M.BRICKWALK)
 for(const [a,b] of [[-9.297,gate-1.711],[gate+1.707,9.91]]){
  f.flat((a+b)*.5,.122,5.571,b-a,1.172,0x654a37,M.SOIL)
  for(let x=a+.425;x<b-.07;x+=.891){
   bush(f,x,.129,5.464+r.b(-.064,.115),.852,r.b(.762,1.171),0x3c5831,r,l)
   if(l)bush(f,x+.266,.144,5.924,.441,r.b(.396,.665),0x754730,r,l,0xa34837)
  }
 }
 for(let z=-10.318;z<5.88;z+=.961)
  bush(f,9.875,.132,z,.786,r.b(.948,1.232),0x405834,r,l)
 for(let x=-8.329;x<7.791;x+=1.073){
  if(x>middle-2.057&&x<middle+2.064)continue
  bush(f,x,.124,1.327,.957,r.b(.663,1.297),0x35472e,r,l,x<0?0xe9ddaf:0xb9412c)
 }
 // Small multi-stem trees to either side of the white garage door.
 if(l){
  for(const z of [-20.981,-13.13]){
   gardenTree(f,8.646,z,4.81,1.42,0x9b4e2d,3401-z,l)
   bush(f,9.52,.139,z,.467,.449,0x5e6237,r,l)
  }
 }
 const heights=[6.262,5.438,4.517]
 for(const [i,[x,z]] of stems.entries())
  gardenTree(f,x,z,heights[i],2.072,i%2?0x475b2a:0x788038,15008+i,l)
 if(!l)return
 for(const [x,z,w] of [[-8.687,8.635,1.668],[-.117,8.717,2.016],[8.871,8.592,1.07],
                        [13.574,-6.067,1.893],[13.588,-9.642,1.816]]){
  for(let i=0;i<12;i++)tuft(f,x+r.b(-.5,.5)*w,.097,z+r.b(-.329,.328),
   r.b(.44,.762),r.b(.274,.631),0x929044,r)
 }
}

/** @type {PorchDetail} */
function veranda(frame,o,l,nav,r){
 if(nav){
  const {f}=frame
  for(const [x,z,a,w] of turns)nav.rect(f.sub(x,z,a),w*.5,0,w,.036,.032)
  for(const s of [-1,1]){
   const w=span*.5-opening*.5
   nav.rect(f,middle+s*(w+opening)*.5,.393,w,.624,.039)
   nav.rect(f,gate+s*1.487,5.593,.138,1.37,.062)
  }
  nav.rect(f,-10.834,-.214,3.976,.124,.057)
  for(const [x,z,d] of stems)nav.post(f,x,z,d)
  for(const z of [-20.981,-13.13])nav.post(f,8.646,z,.103)
  if('drives' in nav&&Array.isArray(nav.drives)){
   /** @type {import('../types/approaches.js').DriveSite} */
   const side={id:50945,f:f.sub(6.256,drive,-pi/2),drive:[0,0,6.531],ds:8.341}
   nav.drives.push(side)
  }
  registerGardenWalk(nav,f,approach,pathWidth)
  // The sidewalk is continuous across both driveways.
  const {x,z,w,d}=apron
  registerYard(nav,f,[x-d/2,z-w/2,x+d/2,z+w/2],(u,v)=>
   f.p(u,0,v)[2]>1413.45?.133:null)
  return
 }
 if(!('rear' in frame))return
 facade(frame.f,frame.rear,l)
 sides(frame.f,l)
 garden(frame.f,l,r)
}
