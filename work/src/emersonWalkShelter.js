// The carport at the back of the Addison drive is almost two stories
// tall and open to the yard on all sides. Preserve its two measured
// pitches and keep the path to the detached garage clear.
import {Frame,inside,segment} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {roof} from './roof.js'
import {wood,facing} from './porchFrame.js'
import {bush,pots,tuft} from './garden.js'
import {clearBed} from './emersonWalkGates.js'
import {flowerGate,pickets} from './emersonWalkFlowerGate.js'

const redwood=0x8e5738,cedar=0x815d44,trim=0xba8154,iron=0x4d483f
const floor=.145
const apron=[
 -36.387,661.221,-42.343,663.065,-38.787,674.652,-36.582,679.14,
 -34.891,681.263,-33.542,683.441,-32.626,685.814,-30.183,685.882,
 -30.231,674.923,-30.213,667.558,-32.401,667.595,-33.196,669.59,-33.669,669.539
]
// Walk into the front gate, then turn right to the garden stair. The
// longer branch brushes the outside of the angled bay to meet the deck.
const entry=[
 -28.03,694.57,-25.917,694.57,-25.917,692.706,-26.257,690.401,
 -26.212,686.168,-25.881,685.371,-25.42,685.01,-24.796,684.928,
 -24.796,682.408,-25.502,682.306,-25.961,681.859,-26.088,680.974,
 -26.019,678.185,-25.878,677.527,-25.578,676.77,-25.084,676.117,
 -24.039,675.608,-24.003,674.844,-24.526,673.772,-26.447,674.571,-26.657,676.605,
 -26.979,678.092,-26.989,680.638,-27.335,681.801,-28.251,682.231,
 -28.876,682.238,-28.892,684.907,-28.314,684.912,-28.074,685.314
]

function port(q,row,l,nav){
 const f=facing(q.b,row),feet=[-11.713,-7.861,-4.161,-.301]
 if(nav){
  for(let s of [-1,1]){
   for(let z of feet)nav.post(f,s*3.023,z,.184)
   nav.wall(...ground(s*3.05,-.297),...ground(s*3.05,-11.709),.043)
  }
  return
 }
 function ground(x,z){const p=f.p(x,0,z);return [p[0],p[2]]}
 roof(q.b,row,l,{color:cedar,side:M.PLANK,trim,shingles:0x76685d,finish:M.ROOF,chimney:false})
 for(let s of [-1,1]){
  const x=s*3.023
  for(let z of feet){
   wood(f,x,1.911,z,.198,3.606,.203,redwood)
   f.box(x,.308,z,.275,.329,.289,0x948d7c,M.CONCRETE)
   if(l){
    f.box(x,.541,z,.229,.177,.229,iron,M.METAL)
    f.beam([x,2.706,z],[s*2.101,3.562,z],.174,.175,trim,M.PLANK)
    for(let t of [-1,1]){
     if(z+.983*t>0||z+.983*t< -12)continue
     f.beam([x,2.837,z],[x,3.536,z+t*.992],.153,.141,redwood,M.PLANK)
    }
   }
  }
  wood(f,x,3.617,-6.091,.233,.198,12.288,cedar)
  if(l)for(let j=0;j<=16;j++){
   const z=.066-j*.767
   f.beam([-.463,4.324,z],[s*3.341,s===1?3.609:3.741,z],.147,.101,redwood,M.PLANK)
  }
 }
 for(let z of feet){
  wood(f,0,3.572,z,6.236,.194,.177,redwood)
  if(l){
   wood(f,-.463,3.962,z,.139,.714,.138,redwood)
   for(let s of [-1,1])f.beam([-.463,4.292,z],[s*1.38,3.662,z],.114,.135,redwood,M.PLANK)
  }
 }
 if(l){
  wood(f,-.463,4.334,-6.098,.132,.183,12.769,redwood)
  for(let s of [-1,1])wood(f,s*1.721,3.672,-6.083,.087,.107,12.31,cedar)
  for(let z of [-11.694,-7.878,-4.187,-.291])for(let s of [-1,1])
   f.disk(s*3.016,3.57,z+.116,.021,.021,iron,M.METAL,7)
  for(let s of [-1,1])for(let h of [.672,1.228])wood(f,s*3.108,h,-5.969,.059,.083,11.523,cedar)
 }
}

// The shared property line behind the High Street offices is block
// masonry. All three of the other boundaries are timber.
function blockWall(f,l,nav){
 const q=f.sub(-43.314,676.889,-pi/2),w=34.023
 if(nav){nav.rect(q,0,0,w,.206,.017);return}
 q.box(0,.965,0,w,1.779,.194,0xada89b,M.GROUND_FACE,31)
 q.box(0,1.891,0,w+.061,.084,.243,0xbeb7a6,M.CONCRETE)
 if(l<2)return
 for(let i=-3;i<=3;i++){
  const x=i*w/7
  q.box(x,.993,0,.222,1.858,.263,0x9c988b,M.GROUND_FACE,31)
  q.box(x,1.936,0,.269,.059,.311,0xb5ad9e,M.CONCRETE)
 }
}

function boundary(f,l,nav){
 // Offset the boards around the existing trunk on Addison.
 const fence=[[-25.92,693.897],[-21.634,693.897],[-20.871,694.557],[-18.356,694.557],
  [-17.449,693.988],[-9.326,693.988],[-9.326,669.738]]
 function line(a,b,h=1.736){
  const q=segment(f.b,...a,...b)
  pickets(q,q.len,h,l,nav,0x85664e)
 }
 for(let i=1;i<fence.length;i++)line(fence[i-1],fence[i])
 line([-29.588,693.897],[-27.978,693.897],1.856)
 line([-43.301,693.897],[-33.105,693.897])
 line([-30.991,659.881],[-43.312,659.881],1.482)
 blockWall(f,l,nav)
 flowerGate(f.sub(-26.949,693.897),l,nav)
 // The sliding half of the driveway gate stands back behind the fence.
 const gate=f.sub(-35.039,693.606)
 pickets(gate,3.702,1.798,l,nav,0x956e49)
 if(nav)return
 for(let x of [-33.19,-29.532])wood(f,x,1.009,693.841,.169,1.839,.182,cedar)
 wood(gate,0,.222,.051,3.737,.107,.07,redwood)
 for(let s of [-1,1])gate.beam([0,.293,.05],[s*1.716,1.768,.05],.083,.056,cedar,M.PLANK)
 if(!l)return
 for(let x of [-33.188,-29.521])f.box(x,.582,693.85,.213,.26,.214,iron,M.METAL)
 for(let x of [-.061,.061])gate.box(1.579+x,1.162,.056,.022,.039,.079,iron,M.METAL)
 gate.box(1.579,1.162,.106,.143,.029,.028,iron,M.METAL)
}

function court(f,l,nav){
 const r=rng(181948)
 const beds=[
  [-25.517,685.659,.641,.996,0x73834a],[-24.164,685.938,.804,1.436,0x465e32],
  [-24.057,686.953,.661,1.226,0x54683c],[-24.413,689.614,.593,1.422,0x5f7637],
  [-26.058,681.554,.411,1.011,0x778247],[-25.571,681.009,.432,.884,0x5b6f35],
  [-25.323,677.582,.505,.867,0x48613b],[-24.958,676.846,.39,1.254,0x5b773e],
  [-29.219,691.833,.599,1.615,0x496232],[-28.941,688.916,.726,1.375,0x536e43],
  [-29.297,688.126,.813,1.307,0x62763b],[-29.163,687.316,.512,1.671,0x40683d],
  [-32.423,673.631,.679,1.577,0x4b6234],[-33.121,673.978,.448,1.266,0x59723c],
  [-39.126,675.224,.755,1.754,0x58723a],[-40.124,674.314,.896,1.612,0x5e733e],
  [-21.451,692.738,.791,1.967,0x49673d],[-20.899,692.136,.794,1.666,0x675c33],
  [-14.198,692.909,.781,1.775,0x496432],[-13.157,692.282,.742,1.868,0x41653a],
  [-10.24,678.764,.638,2.375,0x405f31],[-10.056,679.785,.548,1.213,0x53713e],
  [-10.746,688.184,.921,1.743,0x657338],[-10.931,689.187,.771,1.286,0x59723c]
 ]
 for(let [x,z,w,h,c] of beds){
  if(nav){if(w>.69||h>1.3)nav.disc(x,z,w*.658);continue}
  bush(f,x,.115,z,w,h,c,r,l,h<1.05?0xddac7c:0)
 }
 if(nav||!l)return
 for(let [x,z] of [[-25.696,685.153],[-24.142,687.629],[-26.704,681.531],
  [-25.012,690.892],[-23.731,690.557],[-22.769,691.485],[-28.979,685.717],[-33.386,691.649]])
  for(let j=0;j<5;j++)tuft(f,x+r.b(-.327,.318),.121,z+r.b(-.395,.397),r.b(.388,.722),r.b(.311,.586),0x858241,r)
 pots(f,-29.354,692.769,r,l,.693,0xeba681)
 pots(f,-32.656,673.236,r,l,.737,0x986546)
}

function paving(f,l){
 f.b.poly([entry],floor,0xbbaf9c,M.CONCRETE)
 f.b.poly([apron],floor,0xada394,M.CONCRETE)
 if(l!==2)return
 for(let z of [685.761,687.176,688.997,690.663,692.792])
  f.flat(-27.118,floor+.003,z,1.741,.018,0x9e917f,M.CONCRETE)
 for(let x of [-27.391,-26.316,-25.268])
  f.flat(x,floor+.003,683.554,.018,2.253,0x8b826f,M.CONCRETE)
}

export const addisonPort={
 id:67636,
 prepare(data){clearBed(data,-43.208,660.613,-30.157,694.142)},
 extent:[-42.343,661.221,-23.377,694.57],
 grade:(x,z)=>inside(x,z,entry)||inside(x,z,apron)?floor:null,
 draw(b,row,l){
  const f=new Frame(b)
  paving(f,l)
  port(f,row,l,null)
  boundary(f,l,null)
  court(f,l,null)
 },
 walls(g,row){
  const f=new Frame(null)
  port(f,row,0,g)
  boundary(f,0,g)
  court(f,0,g)
 }
}
