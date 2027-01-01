// @ts-check
// The walkable surface is expressed in the train's moving frame. u runs
// along the whole consist, l toward the platform. Two overlapping decks
// join only on a level landing, beyond the central rail of each stair.
/** @typedef {{u:number,l:number,d:number,upper:boolean}} Footing */
/** @typedef {{u:number,l:number,facing:number,upper:boolean,lean?:number}} WindowSeat */
import {abs,clamp,max,min,mix,smooth} from './palette.js'
import {cabStation,bodyEnd,doorAt,carOffset,carIndex,carModel,windowPlace,windowSide,coachWindows,
 upperFloor,landing,coachFloor,slidingStep,platformFloor,upperBankAt,
 stairStart,lowerEnd,upperEnd,cabEnd,bikeCar,accessibleCar} from './caltrainLayout.js'

export const doorClear=.461,transfer=2.494,innerLimit=1.115
const reach=cabStation+cabEnd-.263,turn=upperEnd+.187

/** @param {Footing} p */
export function atFoot(p){
 const j=carIndex(p.u,p.d),t=p.u-carOffset(j,p.d)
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
 const {x,j}=atFoot(p)
 if(x>bodyEnd(carModel(j,p.d))-.253)return 'Gangway'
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
  // The bike car's pairs around the end table leave a narrower aisle.
  const side=key===bikeCar?
   .526-.304*smooth(10.228,10.592,x)+.081*smooth(12.311,12.461,x):
   .831-.309*smooth(9.529,9.671,x)-.219*smooth(11.71,12.024,x)
  return [-side,side]
 }
 if(x>=6.8){
  const s=upper?end:-end
  const approach=.819+.143*(upper?0:smooth(lowerEnd,upperEnd,x))
  const limit=mix(approach,key===bikeCar?.526:.831,smooth(8.889,9.245,x))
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
  }else right=min(.849,max(right,.224+.442*smooth(1.15,2.16,x)*(1-smooth(4.692,5.002,x))))
 }else if(end>0)left=min(left,.867)
 else right=min(right,.867)
 return [-left,right]
}

/**
 * Substep to prevent tunnelling across jambs, the stair divider or the
 * narrow connection between adjacent cars, even after a long frame.
 * @param {Footing} p @param {number} du
 * @param {number} dl @param {boolean} open
 */
export function stepAlong(p,du,dl,open){
 const {d}=p
 const steps=max(1,Math.ceil(max(abs(du),abs(dl))/.027))
 const dx=du/steps,dz=dl/steps
 for(let i=0;i<steps;i++){
  let u=clamp(p.u+dx,-reach,reach)
  const j=carIndex(u,d),centre=carOffset(j,d)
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

// Many tables sit off-centre between the pillars. Lean a little further
// forward at the tight end. The hips stay on the original cushion.
/** @param {number} key @param {number} t @param {number} facing */
function towardPane(key,t,facing){
 let nearest=Infinity,lean=.083
 for(const [x,w] of coachWindows(key,1,true)){
  const gap=(x-t)*facing
  if(abs(gap)>=nearest)continue
  nearest=abs(gap)
  lean=clamp(gap-w/2+.313,.083,.284)
 }
 return lean
}

/** @param {Footing} p @returns {WindowSeat|null} */
export function windowAt(p){
 const {d}=p
 const {x,end,j}=atFoot(p)
 // The lower end pairs and both banks of upstairs tables have space
 // between the rows to step in without passing through a seat back.
 const base=carOffset(j,d)
 const key=carModel(j,d)
 if(p.upper){
  // On the real train only one side has a table at each position.
  // Keep interaction centred on the gap rather than the seat back.
  for(const side of [end,-end]){
   const bank=upperBankAt(key,side*end)
   if(abs(x-bank.table)>.686)continue
   const [a,facing]=bank.rows[x<bank.table?bank.before-1:bank.before]
   return {u:base+end*a,l:side*windowSide,facing:end*facing,upper:true,
    lean:towardPane(key,a,facing)}
  }
 }
 if(!p.upper&&x>3.461&&x<4.943&&key!==bikeCar&&key!==accessibleCar){
  return {u:base+end*windowPlace,l:j===3||p.l>=-.069?windowSide:-windowSide,
   facing:end,upper:false}
 }
 return null
}
