// Building 4, suites B4005 on Coastal Oak and B4003 at the south court.
// The floor frames also position the light pools and the arcade furniture.
import {village,arcadeGrade} from './villagePlan.js'
import {pi} from './palette.js'

export const boichik={
 name:'BOICHIK',building:4,wall:0,tile:true,lo:39.31,hi:47.11,depth:16.93,
 offset:1.061,opening:1.914,recess:.046,
 pieces:[
  ['line',-2.681,-1.637,2.335,.187],
  ['freezer',-3.422,-4.233,.959,1.135],
  ['oak counter',0,-10.351,7.8,13.146],
  ['pickup',3.192,-2.337,1.383,2.971],
  ['canvas bags',2.971,-.456,1.847,.912]
 ]
}
export const manresa={
 name:'MANRESA BREAD',building:4,wall:1,tile:true,lo:190,hi:198.6,depth:16.15,
 offset:2.873,opening:1.944,recess:.086,
 pieces:[
  ['espresso',-2.435,-2.062,3.736,4.051],
  ['grab & go',-2.428,-4.501,3.753,1.012],
  ['pastry',1.812,-5.641,4.985,1.055],
  ['baking room',0,-10.531,8.6,11.225],
  ['coffee ledge',.004,-.618,1.169,1.244],
  ['bags',3.982,-3.856,.642,2.506]
 ]
}
const floor=village(null,arcadeGrade+.012)
export const bagelFrame=floor.sub(171.56,60.4,pi/2)
export const breadFrame=floor.sub(194.3,80.54)
export const pendants115=[-2.531,-1.242,.047,1.336,2.625]
export const pendants138=[-1.713,-3.413]
function zone(s,f,y){
 return Object.assign(f,{name:s.name,lights:[],depth:s.depth,half:(s.hi-s.lo)/2,ceiling:y+f.y})
}
function add(p,x,y,z,r,k,c=0xffdcaa){
 p.lights.push([...p.p(x,y,z),r,k,c])
}
const bagels=zone(boichik,bagelFrame,2.784)
for(let x of pendants115)add(bagels,x,2.061,-3.721,2.23,.317)
for(let x of [-2.685,.335,2.902])add(bagels,x,2.487,-1.195,2.866,.271,0xffedcc)
add(bagels,-3.178,1.475,-3.495,1.477,.167,0xd8edff)
for(let x of [-1.021,1.755])add(bagels,x,2.442,-5.451,2.331,.347,0xffefd2)
for(let z of [-7.63,-9.957])add(bagels,2.991,2.377,z,3.311,.27,0xe3f0ff)
const bread=zone(manresa,breadFrame,3.257)
for(let z of pendants138)add(bread,-1.437,2.305,z,2.517,.629,0xffcb82)
for(let x of [.804,2.601])add(bread,x,2.645,-1.948,2.786,.312,0xffe5b7)
for(let x of [-2.614,-.367,1.739,3.486])add(bread,x,2.375,-4.713,2.516,.393,0xffdeab)
for(let x of [-2.041,.614,2.908])add(bread,x,2.425,-6.733,2.922,.267,0xffe7c0)
for(let z of [-9.048,-11.888])add(bread,-.488,2.377,z,3.223,.271,0xfff4e3)
export const bakeryZones=[bagels,bread]
