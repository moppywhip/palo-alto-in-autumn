// @ts-check
// Metres from top of rail in the local coach frame. +x faces the cab,
// +z faces the right side. Reverse both axes for the trailing cab.
// The low doorway, mid-level landing, and two stair runs are shared by
// the carriage mesh, the passenger controller and the station crowd.
export const coachLength=25.94,doorAt=6.318
export const coachFloor=.559,landing=1.283,upperFloor=2.671
export const platformFloor=.153,slidingStep=.37
export const windowPlace=3.53,windowSide=1.106
export const lowerSteps=4,upperSteps=8
export const stairStart=7.15,lowerEnd=stairStart+lowerSteps*.273
export const upperEnd=stairStart+upperSteps*.252,stairSide=.568
export const cabEnd=10.118

// Number the cars by physical position from the north end. The two
// bike cars carry the roof collectors. Car two has the accessible WC.
export const bikeCar=16,accessibleCar=17,coachCar=18
export const fleet=[14,15,bikeCar,accessibleCar,coachCar,19]
const cars=[19,accessibleCar,bikeCar,coachCar,coachCar,bikeCar,14]

/**
 * @param {number} j Index from the front of this service, starting at 0.
 * @param {number} d South +1, north -1.
 */
export function carModel(j,d){
 return j===6?15:cars[d>0?6-j:j]
}
/** @param {number} key */
export const hasCab=key=>key===14||key===15||key===19

/** @param {number} offset Signed distance along the consist. */
export const carIndex=offset=>Math.max(0,Math.min(6,3-Math.round(offset/coachLength)))
/** @param {number} j */
export const carOffset=j=>(3-j)*coachLength

// The lower table is on the centreline of the car length. On the
// upper deck two sets of four face the tables on either side of the aisle.
/** @type {readonly (readonly [number,1|-1])[]} */
export const lowerRows=[[.808,-1],[1.734,1],[2.639,1],[windowPlace,1]]
/** @type {readonly (readonly [number,1|-1])[]} */
export const upperRows=[[.474,1],[1.371,1],[2.268,1],[3.801,-1],[4.685,-1]]
export const upperTable=(upperRows[2][0]+upperRows[3][0])/2
export const benchCenters=[5.325,5.798,6.271]

/** @param {number} key @param {number} t @param {number} l */
export function lowerSeat(key,t,l){
 if(key===bikeCar)return false
 if(key!==accessibleCar)return true
 // Keep the aisle, mobility bays and the rounded toilet compartment clear.
 return t<2 && (Math.abs(t)<1 || l<0)
}
