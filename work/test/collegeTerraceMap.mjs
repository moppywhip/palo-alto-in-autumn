// The College Terrace outline used to claim a strip of scenery between
// campus and the back court on Yale. Compare the outline actually stroked
// by the paper map with player limits on both sides of the city survey.
import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {baseMap}=await import('../src/mapping.js')
const {withinMap}=await import('../src/grounding.js')
const {inside}=await import('../src/mesh.js')
const data={oldPaloAlto:true,collegeTerrace:true,r:[],b:[],s:[],t:[]}
let shape,line
baseMap({
 canvas:{width:2000},save(){},restore(){},setTransform(){},rect(){},fillRect(){},fill(){},arc(){},
 beginPath(){line=[]},closePath(){},moveTo(x,z){line.push(x,z)},lineTo(x,z){line.push(x,z)},
 setLineDash(){},stroke(){shape=line}
},data)
let samples=0
for(const z of [1853.1,2113.34,2139.985,2140.02,2155.99,2156.02,2224,2307.99,2308.02,
                2405.98,2406.02,2524.32,2643.97,2644.04]){
 for(let x=-2023.13;x< -764;x+=.217){
  assert.equal(inside(x,z,shape),withinMap(x,z,data),'Map edge at '+[x,z])
  samples++
 }
}
console.log({samples})
