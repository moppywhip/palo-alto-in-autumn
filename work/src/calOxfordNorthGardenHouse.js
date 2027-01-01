// A second detached roof remains behind the new Oxford house.
// The narrow separation is visible over its street-facing ridge.
import {M,pi} from './palette.js'
import {solids} from './calAshPlan.js'
import {downpipe} from './calAshMasonry.js'
import {hip,sash,stovepipe,cottageDoor,postLight} from './calOxfordNorthJoinery.js'

const body=0xeae2ce,trim=0xddcfb4,casement=0x65564d,roof=0x66605a
export function gardenHouse(f,l,g){
 const q=f.sub(-213.554,-354.38,.0058)
 if(g){
  solids(g,q,[[-4.194,4.193,-5.814,5.796]])
  return
 }
 q.box(0,1.636,0,8.395,3.209,11.614,body,M.CLAP,15)
 q.box(0,.299,0,8.482,.342,11.693,0xb6a894,M.STUCCO,15)
 hip(q,l,9.131,12.307,3.241,4.752,roof,trim,1.748)
 const p=q.sub(0,5.812)
 cottageDoor(p,l,.914,.172,casement,.982,trim)
 postLight(p,l,1.703,2.058)
 sash(p,l,-1.762,1.687,2.176,1.466,2,.237,trim,2)
 sash(p,l,2.997,1.871,1.126,1.018,1,.432,trim)
 p.box(.916,.169,.337,1.537,.129,.728,0xbeb09a,M.CONCRETE)
 for(let s of [-1,1]){
  const a=q.sub(4.198*s,0,-s*pi/2)
  for(let x of [-3.155,.61,3.783])
   sash(a,l,x,1.703,x>0?1.722:1.209,1.405,x>0?2:1,x>0?.509:.278,trim,2)
  downpipe(a,l,s*5.619,3.213,.117,casement)
 }
 if(l)stovepipe(q,l,1.775,-2.226,4.219,.618,0x918577,true)
}
