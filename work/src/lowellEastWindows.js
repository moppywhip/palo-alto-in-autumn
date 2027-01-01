// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint,pi} from './palette.js'
import {front,east,walls,upstairs,ivory,cream,stone,eave,flint,shutter} from './lowellEastPlan.js'

/**
 * Each outer wall runs in the opposite direction to the floor polygon.
 * There is no wall beneath the entry overhang or across the recess.
 * @param {Frame} f @param {Detail} l @param {number[]} edges @param {boolean} high
 */
function cladding(f,l,edges,high){
 for(let i=0,j=edges.length-2;i<edges.length;j=i,i+=2){
  const x=edges[j],z=edges[j+1],X=edges[i],Z=edges[i+1]
  const w=Math.hypot(X-x,Z-z)
  const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(z-Z,x-X))
  const garage=!high&&Math.max(z,Z)>16.195
  const terrace=!high&&Math.max(x,X)<8&&Math.max(z,Z)>9
  const bottom=high?2.974:.079,top=high?5.669:garage?2.573:terrace?2.764:2.974
  const base=high?bottom:.384
  q.front(0,(base+top)/2,0,w,top-base,cream,high?M.CLAP:M.STUCCO)
  if(!high){
   q.front(0,(base+bottom)/2,0,w,base-bottom,stone,M.STUCCO)
   if(l)q.box(0,base,.014,w-.087,.047,.052,eave,M.PLANK,49)
  }else{
   q.box(0,bottom+.071,.021,w-.136,.142,.071,ivory,M.PLANK,51)
   if(l){
    q.box(0,bottom+.159,.034,w-.171,.031,.091,stone,M.PLANK,51)
    q.box(w/2-.054,4.33,.024,.115,2.339,.057,ivory,M.PLANK,13)
   }
  }
  if(!l||garage||high||w<2.7)continue
  const x0=w/2-.339
  if(z>10||Math.abs(X-x)<.01||j===0){
   q.pole(x0,.081,.234,2.634,.042,0xa39a83,M.METAL,.046,7,false)
   for(const y of [.561,1.971])q.box(x0,y,.054,.101,.046,.083,flint,M.METAL)
   q.pipe([x0,.26,.081],[x0,.185,.23],.042,flint,M.METAL)
  }
 }
 // Conceal the timber underside of the entry return, including the
 // short section between the porch roof and the front of the upper wall.
 if(!high)f.box(14.979,2.947,1.275,3.021,.071,1.071,ivory,M.PLANK,32)
}

/**
 * Narrow louvered shutters, two leaves per sash and a painted stone
 * sill. The small windows on the upper floor have different proportions
 * and fewer lights than the two living-room windows below.
 * @param {Frame} q @param {Detail} l @param {number} y @param {number} w
 * @param {number} h @param {number} n @param {number} shade
 */
function sash(q,l,y,w,h,n,shade,blades=true){
 const a=w/2,b=h/2,glass=0x475553
 q.front(0,y,.016,w+.13,h+.149,0x493e35,M.MATTE)
 q.front(0,y,.025,w+.082,h+.107,eave,M.PLANK)
 const sw=(w-.061)/n
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*sw,light=h-.062
  const curtain=shade*light
  q.front(x,y-curtain/2,.039,sw-.044,light-curtain,tint(glass,.938+.073*i),M.WINDOW)
  if(curtain>.01)q.front(x,y+(light-curtain)/2,.04,sw-.044,curtain,0xc6bca4,M.BLINDS)
  if(!l)continue
  q.box(x,y,.058,.023,light,.021,ivory,M.PLANK,13)
  for(const sign of [-1,1])
   q.box(x,y+sign*.178*light,.062,sw-.044,.023,.027,ivory,M.PLANK,49)
  if(l===2){
   q.box(x,y,.084,.098,.025,.035,0x957853,M.METAL,29)
   q.box(x+.021,y+.032,.097,.034,.067,.023,0x70604b,M.METAL,29)
  }
 }
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*sw
  q.box(x,y,.065,i===0||i===n?.074:.051,h,.062,ivory,M.PLANK,13)
 }
 q.box(0,y-b-.036,.086,w+.194,.082,.178,stone,M.STONE,61)
 q.box(0,y+b+.019,.06,w+.156,.079,.094,ivory,M.PLANK,61)
 if(!blades)return
 const width=Math.min(.476,w*.387)
 for(const s of [-1,1]){
  const u=s*(a+.094+width*.5)
  q.box(u,y,.052,width,h+.065,.089,shutter,M.PLANK,61)
  if(!l)continue
  for(const r of [-1,1]){
   q.box(u+r*(width/2-.029),y,.108,.057,h+.061,.049,0x533e34,M.PLANK,13)
   q.box(u,y+r*(b-.013),.105,width-.114,.087,.061,0x5d493e,M.PLANK,49)
  }
  q.box(u,y,.113,width-.114,.084,.055,0x503d32,M.PLANK,49)
  if(l===2)for(const s of [-1,1]){
   const count=Math.max(4,Math.round((b-.102)/.053)),step=(b-.102)/count
   for(let j=0;j<count;j++)q.box(u,y+s*(.042+(j+.5)*step),.107,width-.115,step*.685,.027,0x61493a,M.PLANK,49)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
export function envelope(f,l){
 cladding(f,l,walls,false)
 cladding(f,l,upstairs,true)
 // Asymmetrical casements framing the entry and matched upper pair.
 sash(front(f,11.914,.747),l,1.732,1.605,1.357,3,.063)
 sash(front(f,17.482,1.291),l,1.733,1.823,1.36,3,0)
 for(const x of [11.905,15.022])sash(front(f,x,.747),l,4.349,1.032,1.391,2,.126)
 sash(front(f,6.968,1.918),l,1.694,2.257,1.386,3,.227,false)
 for(const z of [3.527,5.911])sash(east(f,21.118,z),l,1.746,1.031,1.237,2,.111)
 sash(east(f,17.602,5.047),l,4.452,1.336,1.096,2,.071)
 sash(east(f,17.602,10.373),l,4.46,1.248,1.083,2,.173)
 sash(east(f,18.971,10.439),l,1.722,1.135,1.231,2,.462)
 sash(east(f,18.971,13.952),l,1.896,.87,.893,1,.718,false)
 // Rear and side openings follow the offsets in the measured walls.
 for(const z of [3.577,6.604,8.822])sash(f.sub(3.865,z,pi/2),l,1.649,1.21,1.387,2,.205,false)
 sash(f.sub(5.913,9.967),l,1.654,2.377,1.587,4,.085,false)
 sash(f.sub(11.783,11.317),l,1.804,1.555,1.268,2,.402,false)
 sash(f.sub(15.436,12.984),l,4.471,1.453,1.074,2,.214)
 for(const z of [2.254,6.672])sash(f.sub(10.427,z,pi/2),l,4.566,.896,.938,2,.525,false)
 for(const z of [13.299,15.966,18.776])sash(f.sub(13.542,z,pi/2),l,1.761,.984,.862,2,.634,false)
}
