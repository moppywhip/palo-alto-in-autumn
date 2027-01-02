// @ts-check
/** @import {Detail, Placement, PlanPoint} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {requireMesh} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {pavement,span,square} from './willowApproachCraft.js'
import {lot} from './senecaCottage.js'
import {hedge} from './calYaleLots.js'
import {gardenTree,tuft,bush,pots} from './garden.js'
import {fixture} from './fixture.js'
import post from '../geo/fixtures/senecaPost.json' with {type:'json'}
import {specs,paint} from './motors.js'

const ground=lot(null),pearl=0xe5decb,sand=0xc8b9a3,aged=0x9d8d78
export const approach=pavement()
// Walk from the gate, under the canopy, onto two low brick-edged steps.
// Both sides of the curved path meet the public sidewalk and the same
// cross sections are retained by the height sampler.
const strip=[
 [5.16,7.653,1.489],[6.091,7.65,1.441],[6.98,7.618,1.426],[7.904,7.516,1.414],
 [8.675,7.277,1.468],[9.573,6.937,1.489],[10.287,6.711,1.567],[10.819,6.629,1.737]]
const walk=strip.flatMap(([x,z,w])=>[x,z+w/2]).concat(
 [...strip].reverse().flatMap(([x,z,w])=>[x,z-w/2]))
approach.put(ground,walk,.148,sand,M.AGGREGATE)
approach.put(ground,square(11.028,6.629,.418,1.817),.292,0xb69877,M.TILE,.104,1)
approach.put(ground,square(12.084,6.629,1.694,2.089),.448,0xd1b594,M.TILE,.107)
// The garage is in a different roof record behind the house. Its drive
// flares after clearing the last large plane on the Seneca verge.
approach.put(ground,[5.122,34.129,8.425,34.677,11.976,35.802,14.684,35.802,
 14.684,30.324,7.569,30.324,5.122,30.52],.146,0xada18c,M.AGGREGATE)
const carX=11.518,carZ=31.473,yaw=.019,model=2
/** @param {{lotCars:number[][]}} w */
export function arrive(w){
 w.lotCars.push([1200+carX,300+carZ,yaw,model,paint[4],.003])
}

/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function gate(f,l,g){
 /** @type {PlanPoint[]} */
 const corners=[[5.685,-7.978],[5.685,6.408],[5.685,8.822],[5.685,13.312],[12.833,-7.978]]
 for(const [x,z] of corners){
  if(g)g.post(f,x,z,.113)
  else{
   requireMesh(f)
   fixture(f.sub(x,z,0,.088),l,post)
  }
 }
 // The narrow gate stands open, folded back toward the inside bed.
 for(const [a,b,hinged] of [[4,0,0],[0,1,0],[2,3,0],[1,1,1]]){
  const start=corners[a],end=hinged?[7.668,6.363]:corners[b]
  const q=span(f,start[0],start[1],end[0],end[1])
  if(g){
   g.rect(q,0,0,q.len,.098,.017)
   continue
  }
  requireMesh(q)
  const n=Math.max(1,Math.round((q.len-.162)/2.12)),step=q.len/n
  for(const y of [.371,.913])q.box(0,y,-.029,q.len-.146,.078,.057,0xd7cebb,M.PLANK,61)
  for(let i=1;i<n;i++){
   const x=i*step-q.len/2
   q.box(x,.597,-.024,.098,1.042,.104,pearl,M.PLANK,29)
   if(l)q.box(x,1.135,-.024,.129,.048,.134,0xeee8d8,M.MATTE,63)
  }
  if(!l)continue
  const r=rng(q.x*44+q.z*27)
  for(let j=0;j<n;j++){
   const m=Math.round((step-.121)/.152),gap=(step-.132)/m
   for(let i=0;i<m;i++){
    const x=(j-n/2)*step+.066+(i+.5)*gap,col=tint(pearl,r.b(.954,1.033))
    q.box(x,.611,.018,.088,.852,.029,col,M.PLANK,15)
    if(l===2){
     const v=q.sub(x,.018)
     for(const s of [-1,1]){
      const face=v.sub(0,0,s<0?pi:0)
      requireMesh(face)
      face.b.quad(face.p(-.044,1.037,.0145),face.p(.044,1.037,.0145),
       face.p(.014,1.088,.0145),face.p(-.014,1.088,.0145),col,M.PLANK)
      face.beam([.045,1.035,0],[.014,1.087,0],.005,.031,pearl,M.MATTE)
     }
     q.box(x,1.087,.018,.028,.004,.029,col,M.PLANK,16)
    }
   }
  }
  if(hinged){
   q.beam([-.936,.367,-.086],[.936,.914,-.086],.084,.037,0xd0c4ad,M.PLANK)
   for(const y of [.355,.915])q.box(-.85,y,.047,.313,.053,.022,0x403b31,M.IRON,61)
   q.pole(.9,.088,.923,.114,.014,0x383931,M.IRON)
   q.box(.904,.971,.058,.113,.042,.081,0x454133,M.IRON)
  }
 }
}

/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
export function garden(f,l,g=null){
 gate(f,l,g)
 for(const [x,z,X,Z,d,h] of [
  [6.088,13.345,6.088,29.28,.921,2.097],
  [6.358,29.44,12.821,29.44,.915,1.966],
  [6.356,35.378,10.244,36.112,1.114,1.299],
  [5.937,37.201,20.017,37.201,.847,1.568],
  [8.47,16.311,8.47,20.969,.771,.714],
  [9.137,-1.718,11.367,-1.718,.954,1.475],
  [10.96,-.29,10.96,4.918,.803,.847],
  [7.801,10.812,7.801,13.024,.734,.817],
  [6.215,-7.497,6.215,-4.381,.671,.863],
  [6.139,-7.497,10.948,-7.497,.677,1.033]
 ])hedge(f,g,l,x,z,X,Z,d,h,.102)
 if(g){
  g.rect(f.sub(carX,carZ,yaw),0,0,specs[model][0]-.094,specs[model][1]-.065,.061)
  g.post(f,9.477,-.686,.177)
  g.post(f,8.176,24.512,.166)
  return
 }
 requireMesh(f)
 if(!l)return
 // Joints run across the paving rather than following texture coordinates.
 for(const [x,z,w]of [strip[1],strip[3],strip[5]]){
  f.flat(x,.15,z,.016,w-.029,aged,M.AGGREGATE)
 }
 for(const [x,y,w]of [[10.819,.292,1.825],[11.237,.448,2.09]]){
  f.box(x,y-.027,6.629,.078,.061,w+.031,0xad7d5b,M.BRICK,62)
  if(l===2)for(let j=-4;j<5;j++)f.flat(x+.133,y+.003,6.629+j*.202,.337,.011,0x9d866d,M.TILE)
 }
 f.flat(7.548,.149,32.475,.018,4.198,aged,M.AGGREGATE)
 f.flat(13.33,.149,33.066,.013,5.373,aged,M.AGGREGATE)
 f.flat(11.214,.149,32.915,6.627,.013,aged,M.AGGREGATE)
 gardenTree(f,9.477,-.686,5.342,1.98,0x587443,719,l,0,true)
 gardenTree(f,8.176,24.512,4.559,1.834,0xb86534,4327,l)
 const r=rng(7165)
 for(const [x,z,h,w] of [[10.476,5.026,.734,.53],[8.163,9.666,.943,.55],
  [7.639,10.362,.873,.529],[9.236,9.238,1.13,.558],[6.866,12.767,1.533,.671],
  [8.322,5.651,.483,.391],[6.672,-5.575,1.287,.446],[13.039,-3.621,1.037,.583],
  [13.965,-2.027,.917,.547],[16.915,-2.958,.838,.488],[10.89,8.602,.737,.433]]){
  bush(f,x,.104,z,w,h,r.pick([0x547138,0x617941,0x455f35]),r,1,r()>.73?0xe3b096:0)
 }
 pots(f,11.599,5.837,r,l,.697,0xdf905e,.448)
 if(l===2){
  for(let i=0;i<49;i++){
   const x=r.b(5.957,11.372),z=r.b(-7.906,5.636)
   if(x>6.43&&x<10.03&&z> -6.886&&z<4.831)continue
   tuft(f,x,.103,z,r.b(.171,.354),r.b(.177,.391),r.pick([0x9a9146,0x69843f,0x807c37]),r)
  }
 }
}
