// @ts-check
// The walkable surface is expressed in the train's moving frame. u runs
// along the whole consist, l toward the platform. Two overlapping decks
// join only on a level landing, beyond the central rail of each stair.
/** @typedef {{u:number,l:number,upper:boolean}} Footing */
/** @typedef {{u:number,l:number,facing:number,upper:boolean}} WindowSeat */
import {abs,clamp,max,min,mix,smooth} from './palette.js'
import {coachLength,doorAt,carOffset,carIndex,carModel,windowPlace,windowSide,
 upperFloor,landing,coachFloor,slidingStep,platformFloor,upperTable,upperRows,
 stairStart,lowerEnd,upperEnd,cabEnd,bikeCar,accessibleCar} from './caltrainLayout.js'

export const doorClear=.461,transfer=2.494,innerLimit=1.115
const reach=carOffset(0)+cabEnd-.263,turn=upperEnd+.187

/** @param {Footing} p */
export function atFoot(p){
 const j=carIndex(p.u),t=p.u-carOffset(j)
 return {j,t,x:abs(t),end:t<0?-1:1}
}

/** @param {Footing} p */
export function walkingFloor(p){
 const {x}=atFoot(p)
 if(x>upperEnd)return landing
 // Interpolate at the tread noses, leaving the head's path continuous.
 if(p.upper)return mix(upperFloor,landing,clamp((x-stairStart+.126)/(upperEnd-stairStart)))
 if(x>stairStart-.137)return mix(coachFloor,landing,clamp((x-stairStart+.137)/(lowerEnd-stairStart)))
 if(p.l<=1.26)return coachFloor
 return coachFloor-(coachFloor-slidingStep)*smooth(1.26,1.558,p.l)
  -(slidingStep-platformFloor)*smooth(1.616,2.02,p.l)
}

/** @param {Footing} p */
export function deckName(p){
 const {x}=atFoot(p)
 if(x>12.36)return 'Gangway'
 if(x>(p.upper?upperEnd:lowerEnd)-.108)return 'Landing'
 if(x>stairStart-.12)return 'Stairs'
 return p.upper?'Upper level':'Lower level'
}

/**
 * Free interval across the aisle at one section. Allow a gentle sideways
 * correction while walking lengthwise so the aisle leads onto the left
 * flight from below, or the right flight from above. A full-height barrier
 * at the other end of the train still closes the cab.
 * @param {number} t @param {number} key @param {boolean} upper
 * @param {boolean} open
 * @returns {[number,number]}
 */
export function aisle(t,key,upper,open){
 const x=abs(t),end=t<0?-1:1
 if(x>=turn){
  const side=.838-.316*smooth(9.547,9.998,x)-.219*smooth(12.11,12.44,x)
  return [-side,side]
 }
 if(x>=6.8){
  const s=upper?end:-end
  const limit=.819+.143*(upper?0:smooth(lowerEnd,upperEnd,x))
  return s===1?[.253,limit]:[-limit,-.253]
 }
 if(upper){
  const width=.238+.294*smooth(4.787,5.286,x)
  const guide=mix(-width,.253,smooth(6.051,6.8,x)),far=mix(width,.819,smooth(6.294,6.8,x))
  return end===1?[guide,far]:[-far,-guide]
 }
 if(x>=5.493){
  const width=mix(.242,innerLimit,smooth(5.493,5.916,x))
  const side=open&&abs(x-doorAt)<=doorClear?transfer:width
  if(!open||abs(x-doorAt)>doorClear){
   const h=smooth(6.405,6.8,x)
   const inside=mix(width,-.253,h),outside=mix(width,.819,h)
   return end===1?[-outside,inside]:[-inside,outside]
  }
  return [-width,side]
 }
 const clear=smooth(3.821,4.413,x)*(1-smooth(4.616,5.153,x))
 let left=.228+.86*clear,right=left
 if(key===bikeCar){
  left=right=.429-.201*smooth(4.56,4.92,x)
 }else if(key===accessibleCar){
  if(t>0){
   // Recess for the accessible toilet. The opposite side of the aisle
   // is open for the full length of the wheelchair bays.
   const protrusion=smooth(1.619,2.327,t)*(1-smooth(4.933,5.318,t))
   left=.228-.517*protrusion
   right=.228+.497*smooth(1.23,1.872,t)*(1-smooth(4.825,5.284,t))
  }else right=max(right,.224+.442*smooth(1.15,2.16,x)*(1-smooth(4.692,5.002,x)))
 }
 return [-left,right]
}

/**
 * Substep to prevent tunnelling across jambs, the stair divider or the
 * narrow connection between adjacent cars, even after a long frame.
 * @param {Footing} p @param {number} d @param {number} du
 * @param {number} dl @param {boolean} open
 */
export function stepAlong(p,d,du,dl,open){
 const steps=max(1,Math.ceil(max(abs(du),abs(dl))/.027))
 const dx=du/steps,dz=dl/steps
 for(let i=0;i<steps;i++){
  let u=clamp(p.u+dx,-reach,reach)
  const j=carIndex(u),centre=carOffset(j)
  let t=u-centre
  // Once beyond a jamb, sliding along it should never shove the walker
  // sideways into the moving panels. Only the outside foot can release.
  if(p.l>innerLimit&&open&&!p.upper){
   const x=t<0?-doorAt:doorAt
   t=clamp(t,x-doorClear+.000001,x+doorClear-.000001)
   u=centre+t
  }
  const old=atFoot(p)
  let upper=p.upper
  if(old.x>=turn||old.j!==j)upper=(t<0?-p.l:p.l)>.013
  const [lo,hi]=aisle(t,carModel(j,d),upper,open)
  const next=clamp(p.l+dz,lo,hi),steer=abs(dx)*1.254+abs(dz)
  // Project into a narrower section at walking speed. Keep the old
  // section until we fit, instead of teleporting across a cabinet.
  if(abs(next-p.l)>steer+.00001){
   const [a,b]=aisle(old.t,carModel(old.j,d),p.upper,open)
   p.l=clamp(p.l+clamp(next-p.l,-steer,steer),a,b)
  }else{
   p.l=next;p.u=u;p.upper=upper
  }
 }
}

/** @param {Footing} p @param {number} d @returns {WindowSeat|null} */
export function windowAt(p,d){
 const {x,end,j}=atFoot(p)
 // The lower end pairs and both banks of upstairs tables have space
 // between the rows to step in without passing through a seat back.
 const base=carOffset(j)
 if(p.upper&&abs(x-upperTable)<.658){
  const [a,facing]=upperRows[x<upperTable?2:3]
  return {u:base+end*a,l:p.l<-.069?-windowSide:windowSide,facing:end*facing,upper:true}
 }
 const key=carModel(j,d)
 if(!p.upper&&x>3.461&&x<4.943&&key!==bikeCar&&key!==accessibleCar){
  return {u:base+end*windowPlace,l:j===3||p.l>=-.069?windowSide:-windowSide,
   facing:end,upper:false}
 }
 return null
}
