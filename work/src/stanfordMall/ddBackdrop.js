import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {brass,rail,wall} from './shopfront.js'
export function shutter(q,l,w){
 const n=Math.floor(w/.181)
 wall(q,-w*.5,w*.5,0,4.772,0xa4784e,M.MAPLE,.067,.019)
 for(let j=0;j<n;j++)q.box(((j+.5)/n-.5)*w,2.387,.038,.038,4.774,.039,0xc1986b,M.MAPLE,15)
}
