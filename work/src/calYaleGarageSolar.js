// The 2016 feasibility study places a full canopy over both aisles.
// County orthophotography and LiDAR resolve the fine panel stripes,
// the dark interior purlins and the much wider structural grid.
import {M,pi,tint,rng} from './palette.js'
import {west,east,north,south,split,upper,rise,fall} from './calYaleGaragePlan.js'
import {grid} from './calYaleGarageDeck.js'

const W=east-west,D=south-north,middle=(north+south)/2
const aluminum=0xc5c1b5,grey=0x8f938d,dark=0x595c57
const roof=7.269
function girder(f,z,w,y){
 f.box(0,y,z,w-.018,.271,.069,grey,M.METAL,15)
 for(let s of [-1,1])f.box(0,y+s*.141,z,w,.034,.196,aluminum,M.METAL,s>0?47:31)
}
export function supports(f,l,g){
 for(const [i,x]of grid.entries()){
  const y=roof-.139
  const post=(z)=>{
   if(g)return g.rect(f,x,z,.197,.306,.036)
   f.box(x,(y+upper)/2,z,.179,y-upper,.224,grey,M.METAL,15)
   if(!l)return
   f.box(x,upper+.105,z,.312,.21,.384,0x817e70,M.AGGREGATE,31)
   for(let s of [-1,1])f.box(x,(y+upper)/2,z+s*.132,.247,y-upper,.047,aluminum,M.METAL,15)
  }
  post(north+.204);post(south-.226)
  if(i>0&&i<grid.length-1&&(x<rise-6.14||x>fall+1.204))post(split)
  if(!g){
   const q=f.sub(x,middle,pi/2)
   if(l)girder(q,0,D+.384,roof-.341)
   else q.box(0,roof-.341,0,D+.383,.299,.183,grey,M.METAL,47)
  }
 }
}
export function sunroof(f,l){
 const x=(west+east)/2,r=rng(709)
 const p=f.sub(x,middle)
 const depth=D+.461,width=W+.616
 if(!l){
  p.box(0,roof-.056,0,width,.112,depth,0x545a62,M.METAL)
  return
 }
 const n=36,d=width/n
 for(let i=0;i<n;i++){
  const x=(i+.5)*d-width/2,w=d-.266
  p.flat(x,roof,0,w,depth,tint(0x414c5a,r.b(.948,1.091)),M.METAL)
  p.box(x,roof-.044,0,w,.088,depth,tint(0x8f8879,r.b(.944,1.074)),M.METAL,47)
  for(const s of [-1,1]){
   p.box(x+s*.607,roof-.144,0,.081,.134,depth+.691,dark,M.METAL,47)
   p.flat(x+s*(w/2-.031),roof+.007,0,.06,depth,aluminum,M.METAL)
  }
  if(l===2)for(let j=1;j<34;j++){
   const z=(j/34-.5)*depth
   p.flat(x,roof+.011,z,w,.032,grey,M.METAL)
   p.box(x,roof-.088,z,w,.018,.017,aluminum,M.METAL,32)
  }
 }
 for(let s of [-1,1]){
  p.box(0,roof-.119,s*depth/2,width+.091,.24,.091,aluminum,M.METAL,63)
  p.box(s*width/2,roof-.121,0,.091,.23,depth-.108,grey,M.METAL,63)
  for(let i=1;i<16;i++){
   const x=(i/16-.5)*width
   p.box(x,roof-.187,s*depth/2,.209,.475,.177,grey,M.METAL)
  }
 }
}
