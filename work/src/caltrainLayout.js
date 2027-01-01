// @ts-check
// Metres from top of rail in the local coach frame. +x faces the cab,
// +z faces the right side. Reverse both axes for the trailing cab.
// The low doorway, mid-level landing, and two stair runs are shared by
// the carriage mesh, the passenger controller and the station crowd.
// The centre of the saloon is the reference point for both bogies,
// the two doors and the rider. The cab nose projects farther from this
// point than the inner gangway. All lengths include half a gangway.
export const coachLength=25.11,bikeLength=26.12,cabLength=27.495
export const consistLength=cabLength*2+bikeLength*2+coachLength*3
export const coachFloor=.559,landing=1.283,upperFloor=2.671
export const platformFloor=.153,slidingStep=.37,boardingOffset=3.054
export const windowSide=1.106
export const lowerSteps=4,upperSteps=8
export const stairSide=.568

// The bike cars have another window and a longer lower compartment.
// Both ends of each deck move with the door, including the upper
// light strip, the low-floor divider and the sealed high-platform leaf.
/** @param {number} doorAt */
function bays(doorAt){
 const stairStart=doorAt+1.037,lowerEnd=stairStart+lowerSteps*.273
 const upperEnd=stairStart+upperSteps*.252,highDoor=doorAt+3.295
 const benchCenters=[doorAt-.546,doorAt-.074,doorAt+.398]
 return {doorAt,stairStart,lowerEnd,upperEnd,highDoor,benchCenters,turn:upperEnd+.187}
}
const standardBay=bays(5.25),cycleBay=bays(6.07)
export const {doorAt}=standardBay
/** @param {number} key */
export const carBay=key=>key===bikeCar?cycleBay:standardBay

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

/** @param {number} key */
export const halfCar=key=>(key===bikeCar?bikeLength:coachLength)/2
/** @param {number} key */
export const bodyEnd=key=>halfCar(key)-.357
/** @param {number} key */
export const truckAt=key=>halfCar(key)-3.26
// The collector base and number are on the outboard end of each bike
// car. Positive station increases toward the front of a service. The
// middle coach has its number at the north end in the overhead survey.
export const shoeAt=10.267
/** @param {number} j @param {number} d */
export const roofForward=(j,d)=>j>0&&(j<3||j===3&&d<0)
export const cabTruck=cabLength-coachLength/2-5.55
export const cabStation=consistLength/2-(cabLength-coachLength/2)

// Measure from the middle of car four in the southbound direction.
// On the northbound trip the order of the intervening coaches reverses.
const centres=[cabStation]
for(let j=1;j<7;j++){
 const distance=halfCar(carModel(j-1,1))+halfCar(carModel(j,1))
 centres.push(j===3?0:centres[j-1]-distance)
}
/** @param {number} j @param {number} d */
export const carOffset=(j,d)=>d>0?centres[j]:-centres[6-j]
const seams=centres.slice(0,6).map((t,j)=>t-halfCar(carModel(j,1)))
/** @param {number} offset Signed distance along the consist. @param {number} d */
export function carIndex(offset,d){
 const south=d>0?offset:-offset
 let j=0
 while(j<6&&south<seams[j])j++
 return d>0?j:6-j
}

// The downstairs booths are offset in opposite directions. A bank of
// three folding seats occupies the space beyond the short end of each
// row. Seat centres (rather than backs) face the table 1.236 m apart.
export const lowerTable=1.671,windowPlace=lowerTable-.618,windowLean=.229
/** @type {SeatRow[]} */
export const lowerRows=Array.from({length:8},(_,i)=>i<5?
 [windowPlace-(4-i)*.825,1]:[lowerTable+.618+(i-5)*.825,-1])
export const standardJump=[2.957,3.421,3.885]
// C has a booth on the side opposite the curved WC, three singles,
// and three rows of pairs along the short wall beyond the WC.
/** @type {SeatRow[]} */
export const priorityPairs=[[-3.888,1],[-3.063,1],[-1.815,-1],[-.99,-1]]
export const priorityTable=-2.439
export const singles=[1.957,2.782,3.607]
export const priorityJump=[-3.885,-3.421,-2.957]
export const priorityInner=[-.37,.094,.558]
// A bank describes one half of one side, from the centre towards the
// stairs. Tables are offset across the aisle. Cars D and F have six pairs
// per bank upstairs and the other five cars have five pairs per bank.
/** @typedef {readonly [x:number,face:number]} SeatRow */
/** @param {number} n @param {number} before @param {number} pitch */
function upperBank(n,before,pitch){
 const first=n===6?.374:.4,gap=1.261
 /** @type {SeatRow[]} */
 const rows=[]
 for(let i=0;i<n;i++){
  const face=i<before?1:-1
  rows.push([first+pitch*i+(face<0?gap-pitch:0),face])
 }
 const table=rows[before-1][0]+gap/2
 return {rows,table,before,free:rows.filter((_,i)=>i!==before-1&&i!==before)}
}

const standard=[upperBank(5,2,.825),upperBank(5,4,.825)]
const cycle=[upperBank(6,3,.779),upperBank(6,5,.779)]
/** @param {number} key @param {number} side Side relative to this end of the car. */
export const upperBankAt=(key,side)=>(key===bikeCar?cycle:standard)[side>0?1:0]
export const upperTable=standard[1].table

// The cab model's own origin is 13.201 m behind its outer coupler.
export const cabExtension=cabLength-coachLength/2-13.201
export const cabEnd=10.118+cabExtension
export const bayTable=11.531
export const bayGap=.569
export const bayWidth=.952

/** @param {number} key @param {number} side */
export function landingSeats(key,side){
 // Bank of two opposite a bank of three, or two threes on cab cars.
 const count=side<0&&!hasCab(key)?2:3
 const start=key===bikeCar?9.506:9.007
 return Array.from({length:count},(_,i)=>start+.459*i+(count===2?.381:0))
}

// Centres in a side elevation. End lights are shorter and above the
// low doors. The WC in C has a solid outer skin on its side.
const glassRegular=[[-5.25,.845],[-3.342,1.424],[-1.671,1.424],[0,1.424],
 [1.671,1.424],[3.342,1.424],[5.25,.845]]
const glassShort=glassRegular.slice(1,-1)
const glassRestroom=glassRegular.slice(3,-1)
const glassBike=[[-6.07,.843],[-4.1775,1.427],[-2.5065,1.427],[-.8355,1.427],
 [.8355,1.427],[2.5065,1.427],[4.1775,1.427],[6.07,.843]]
const windowsBike=glassBike.slice(1,-1)
/** @param {number} key @param {number} side @param {boolean} upper */
export function coachWindows(key,side,upper){
 if(key===bikeCar)return upper?glassBike:windowsBike
 return upper?glassRegular:key===accessibleCar&&side<0?glassRestroom:glassShort
}

// Looking from the aisle toward each bike rack. Reverse both axes on
// the opposite side. A strapped group holds four or five bikes.
export const bikeStorage=[
 {racks:[-2.864,-.422,2.021,3.984],seats:[-1.643,.801],stack:4},
 {racks:[-2.661,-.7,1.261,4.147],seats:[-4.821,-4.364,-3.907,2.481,2.935],stack:5}
]
