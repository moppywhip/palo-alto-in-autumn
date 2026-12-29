import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {createCanvas,ImageData}=createRequire(import.meta.url)('@napi-rs/canvas')

export function campusPaper(file){
 const w=4560,h=5184,scale=.625
 const layers=readFileSync(file)
 if(layers.length!==w*h)throw new Error('Unexpected terrain dimensions')
 const image=new Uint8ClampedArray(w*h*4),pixels=new Uint32Array(image.buffer)
 const palette=[0,0xe5e6ce,0xe8e3c9,0xfffdf5,0xf8dfb2,0xf6f1e4,0xd5c7af,0xc7cea1,0xb7c293,0xb7a78e,0xcbbb9d]
 const colors=palette.map(rgb=>rgb?((rgb>>16)&255)|rgb&0xff00|(rgb&255)<<16|0xff000000:0)
 for(let k=0;k<layers.length;k++){
  let code=layers[k]
  if(code===6){
   if(layers[k-1]!==6||layers[k-w]!==6)code=10
   if(layers[k+1]!==6||layers[k+w]!==6)code=9
  }else if(code>0&&code<=2&&(layers[k-1]===6||layers[k-w]===6))code=10
  pixels[k]=colors[code]
 }
 const paper=createCanvas(w,h)
 paper.getContext('2d').putImageData(new ImageData(image,w,h),0,0)
 return (ctx)=>ctx.drawImage(paper,-3200-scale/2,-828-scale/2,w*scale,h*scale)
}
