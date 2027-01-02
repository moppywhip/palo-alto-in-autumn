// @ts-check
/** @import {SeatRegistry} from '../types/seating.js' */
/** @typedef {[number,number,[number,number,number][]]} Table */
/** @typedef {{frame:number[],base:number,height:number,offset:number,tabletop:number,
 *  tables:unknown[],laptops?:number[]}} Layout */
import {atan2,cos,sin,pi} from './palette.js'
import {seated} from './pose.js'

// The model and interaction share a single table plan. Keep the small
// survey scale in the point transform, but normalize chair directions.
// A zero style means a player chair approached from the indicated side.
/** @param {import('./crowd.js').Crowd} crowd @param {Layout} layout
 * @param {(index:number)=>string} site */
export function campusTables(crowd,layout,site){
 const {frame:[x0,z0,c,s],base,height,offset,tabletop}=layout
 const angle=atan2(s,c)
 /** @type {SeatRegistry} */
 const nav=crowd.nav
 const seats=nav.seatRows??=[]
 const tables=/** @type {Table[]} */ (layout.tables)
 for(const [t,[a,b,chairs]] of tables.entries()){
  for(const [i,[direction,side,style]] of chairs.entries()){
   const p=a+offset*cos(direction),q=b+offset*sin(direction)
   const x=x0+c*p-s*q,z=z0+s*p+c*q,center=angle+direction+pi
   if(!style){
    if(side!==1&&side!==-1)continue
    seats.push({site:site(t),x,z,base,center,u:cos(center),v:sin(center),
     layer:0,side,raise:height-.465,aisle:true,corner:true,survey:true,tilt:-.408})
    continue
   }
   const student=crowd.design(seated,style),scale=student.s
   const keyboard=i===0&&layout.laptops?.includes(t)
   const y=(tabletop+(keyboard?.016:0))/scale
   const support={raise:height/scale-.465,foot:0,bench:true,side,leadHand:1,
    lap:keyboard?0:-1,table:{plate:{y:base+tabletop}},
    rests:keyboard?[[.51/scale,y,-.082/scale],[.51/scale,y,.082/scale]]:
                   [null,[.411/scale,y,.114/scale]]}
   crowd.static.push({...student,x,z,y:base,a:center,support})
  }
 }
}

// Seats without a table can be reached from the front. Keep the contact
// height in world units when changing a student's size or sitting style.
/** @param {import('./crowd.js').Crowd} crowd @param {string} site
 * @param {number[]} frame @param {number} a @param {number} b
 * @param {number} base @param {number} height @param {number} style
 * @param {number} [heading] orientation in radians relative to the survey frame */
export function campusSeat(crowd,site,[x0,z0,c,s],a,b,base,height,style,heading=0){
 const x=x0+c*a-s*b,z=z0+s*a+c*b
 const center=atan2(s,c)+heading
 if(style){
  const student=crowd.design(seated,style)
  const support={raise:height/student.s-.465,foot:0,bench:true}
  crowd.static.push({...student,x,z,y:base,a:center,support})
 }else{
  /** @type {SeatRegistry} */
  const nav=crowd.nav
  const seats=nav.seatRows??=[]
  seats.push({site,x,z,base,center,u:cos(center),v:sin(center),layer:0,
   side:1,raise:height-.465,survey:true})
 }
}

// Each bench row starts at the middle of the slats. Positive offsets
// lie on the seated person's left. Keep the same convention for a
// two-place bench and for a longer one with a seat on the center line.
/** @param {import('./crowd.js').Crowd} crowd @param {string} site
 * @param {{frame:number[],base:number,height:number,spacing:number,benches:number[][]}} layout */
export function campusBenches(crowd,site,layout){
 const {frame,base,height,spacing,benches}=layout
 for(const [x,z,heading,...styles] of benches){
  const u=sin(heading)*spacing,v=cos(heading)*spacing
  for(const [i,style] of styles.entries()){
   const offset=(styles.length-1)*.5-i
   campusSeat(crowd,site,frame,x+offset*u,z-offset*v,base,height,style,heading)
  }
 }
}
