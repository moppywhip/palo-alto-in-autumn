// Street-facing civic block. The recessed porch, broad lobby steps
// and planted paseo remain accessible from either public sidewalk.
import {M} from './palette.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {ring} from './willowApproachCraft.js'
import {site,edge} from './calBirchJoinery.js'
import {civicGrade,extent,civicWalk,low} from './calBirchCivicPlan.js'
import {civicPosts} from './calBirchCivicFurniture.js'
import {civicGardens} from './calBirchCivicGardens.js'
import {hall,hallWalls} from './calBirchCivicHall.js'

function draw(b,r,l){
 const f=cal(b)
 hall(f,l)
 civicWalk(f,l)
 civicGardens(f,l)
 civicPosts(f,l)
}
function walls(g,f){
 hallWalls(g,f)
 civicWalk(f,0,g)
 civicGardens(f,0,g)
 civicPosts(f,0,g)
}
export const civic=site(2200250,draw,walls,civicGrade,extent)

// Lower Park Boulevard return with a dark brick base, pale continuous
// fascia and charcoal coping. Only the external streetscape is open.
const corner=[210,57,210,61,218.7,61,218.7,77.28,210,77.28,210,89,203,89,203,90,230,90,230,57]
const fence=[191.134,60.723,191.125,79.498,196.397,79.495,196.397,89.397,203.117,89.397,203.134,88.499,
 210.087,88.499,210.089,77.219,218.836,77.218,218.836,60.822,210.169,60.828,210.169,57.586,191.144,57.586]
const brick=0x504743,cap=0x4a4743
function annexWalls(g,f){
 for(let p of [corner,fence])g.poly(ring(f,p))
}
function annex(b,r,l){
 const f=cal(b)
 for(let i=0,j=corner.length-2;i<corner.length;j=i,i+=2){
  const x=corner[j],z=corner[j+1],X=corner[i],Z=corner[i+1]
  const q=edge(f,x,z,X,Z,.061,3.633,brick,M.BRICK)
  const w=q.len
  q.front(0,4.269,.041,w,1.282,0xe0dcd3,M.STUCCO)
  q.box(0,5.061,.052,w-.287,.348,.165,cap,M.METAL,17)
  q.box(0,3.578,.035,w-.299,.138,.164,0x635c50,M.METAL,33)
  if(l&&w>4){
   const n=Math.ceil(w/5.467)
   for(let k=1;k<n;k++){
    const u=w*(k/n-.5)
    q.front(u,4.258,.054,.021,1.224,0xaca390,M.METAL)
    q.front(u,1.891,.013,.025,3.172,0x322e2c,M.METAL)
   }
  }
 }
 b.poly([ring(f,corner)],5.166,0xe0dacf,M.TIN)
 f.box(224.413,6.192,65.539,10.498,2.113,13.815,0xcec9bd,M.FLUTED_METAL,31)
 for(let x of [221.82,226.895])f.box(x,7.267,65.599,4.493,.095,11.421,0x817d77,M.METAL,31)
 // Retaining walls across the back of the planting separate the civic
 // garden from the staff courts. These are solid scenery.
 edge(f,196.396,89.397,203.176,89.397,.063,3.631,0x675751,M.BRICK)
 edge(f,203.133,88.456,210.031,88.456,.043,3.614,0x5d5348,M.BRICK)
 edge(f,210.212,57.586,191.115,57.586,.063,3.731,0x736057,M.BRICK)
 edge(f,191.144,57.586,191.144,60.761,.038,3.731,brick,M.BRICK)
 b.poly([ring(f,fence)],3.589,0x92877c,M.STONE)
 const p=f.sub(0,0,0,low)
 for(let x of [199.85,213.91]){
  const w=x<210?4.217:5.789
  p.flat(x,.006,95.733,w,11.996,0x999588,M.CONCRETE)
  p.flat(x,.008,99.376,w-.062,.027,0x776e62,M.METAL)
  p.front(x,1.793,x<210?89.408:90.013,w-.106,3.307,0x4f4f4b,M.FLUTED_METAL)
 }
 p.flat(224.347,.005,90.619,12.037,1.211,0xb7b0a1,M.AGGREGATE)
 // A small address plate near the return.
 sign(f,226.793,4.313,90.078,1.419,.262,'250',0x65615c,'Sans',560,4)
}
export const civicPark=site(2200251,annex,annexWalls)
