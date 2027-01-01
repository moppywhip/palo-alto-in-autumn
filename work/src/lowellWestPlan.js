// Coordinates in metres relative to the front walk on Lowell. The
// street runs across the negative z edge and the garage lies to the east.
import {Frame,scales} from './mesh.js'
import {pi} from './palette.js'
import {pavement} from './willowApproachCraft.js'

export const home=b=>new Frame(b,780,1700)
export const front=(f,x,z)=>f.sub(x,z,pi)
export const frontWalk=pavement(),rearWalk=pavement()
export const west=-4.326,east=18.534,south=39.723
export const frontage=x=>-6.85408+(x-23.0412)*-.00222
export function site(id,walk,extent,draw){
 return {
  id,extent,grade:walk.grade,
  prepare(data,rec){if(rec[11])rec[11]=null},
  draw(b,rec,l){walk.draw(b);draw(home(b),l)},
  walls(g){draw(home(null),0,g)}
 }
}
// Four millimetres of overlap keep the private paving joined to
// the survey's independently quantized public sidewalk.
export const lap=x=>frontage(x)-.004
export const cream=0xe7dfce,trim=0xf3efde,board=0xd7d0be,wood=0x533527,
  shutter=0x374441,pale=0xbdb4a4,slate=0x544f4d,stone=0xb3a58e,
  dark=0x382f29,brick=0x9a5843,shade=0x746553
// True siding height along the tops of the gables. The last, short
// boards must follow the eaves without stretching the courses below.
export function panel(q,p,r,s,t,c,m){
 const scale=scales[m]||1
 const uv=a=>[Math.hypot(a[0]-p[0],a[2]-p[2])/scale,a[1]/scale]
 const tri=(a,b,d)=>q.b.tri(a,b,d,c,m,null,[...uv(a),...uv(b),...uv(d)])
 tri(p,r,s)
 if(t)tri(p,s,t)
}
export const axis=5.114,facade=2.624
