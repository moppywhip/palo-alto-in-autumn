import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {printFaces} from '../mac/fonts.mjs'
import {setPrinter,textFit} from '../src/atlas.js'

const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
printFaces()
setPrinter(()=>[0,0,1,1])
const c=createCanvas(340,90).getContext('2d')
const measure=c.measureText.bind(c)
let advance
c.measureText=name=>{
 const box=measure(name)
 advance=box.width
 return box
}
const width=(family,w=641,i=false)=>{
 textFit(c,'WELLS FARGO',170,45,318,66,family,w,'#fff',0,i)
 // If the weight became the font size the string is 4000+ units wide.
 assert(advance>=300&&advance<902, family+' '+w+' gave '+advance)
 return Math.round(advance)
}
const roman=[]
for(let family of ['Sans','Fraunces','Narrow']){
 assert.equal(width(family),width(family,600))
 assert(width(family,780)>width(family,400))
 roman.push(width(family))
 if(family!=='Narrow')assert.notEqual(width(family),width(family,641,true))
}
assert.equal(new Set(roman).size,3)
console.log('Native 641-weight sign advance at 96 px in DM Sans, Fraunces and Oswald',roman)

