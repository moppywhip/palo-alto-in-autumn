// California Avenue crossings in city metres. This file is also read by
// the ground compiler. Keep the earth under Alma, the track bed and the
// two platform decks. Open only the exposed ramps and the Park Blvd plaza.
// At the station the 3DEP returns for both ramp pairs and the depot are
// +2.03 m in z from OSM and the county orthophoto. Match the city curb layer.
export const calOffset=2.03
const corrected=([z,x,X])=>[z+calOffset,x,X]
export const parkHead=-234.241,parkMouth=-207.284,almaMouth=-161.186,almaHead=-135.406
export const axis=-.086526,angle=Math.atan(axis),rise=Math.sin(angle),run=Math.cos(angle)
export const half=1.2192
export const line=x=>2490.689+calOffset+(x-parkMouth)*axis
export const point=(x,d=0)=>[x-rise*d,line(x)+run*d]
// Booth and plaza measurements are on the 2025 county orthophoto.
// The left rim joins the curb cut at the Park Boulevard zebra crossing.
const perimeter=[
 [-262.451,2484.032],[-262.208,2483.066],[-261.791,2482.127],[-261.224,2481.253],
 [-260.533,2480.493],[-259.761,2479.854],[-258.844,2479.381],[-257.873,2479.034],
 [-252.494,2478.536],[-241.886,2477.661],[-228.844,2476.569],[-215.178,2475.371],
 [-213.966,2475.334],[-212.931,2475.517],[-211.755,2476.043],[-210.402,2476.966],
 [-209.192,2478.081],[-208.189,2479.531],[-207.531,2481.155],[-207.298,2483.037],
 [-206.391,2493.924],[-209.787,2496.392],[-213.467,2498.234],[-217.427,2499.482],
 [-221.488,2500.047],[-225.652,2499.902],[-229.721,2499.131],[-255.083,2492.531],
 [-259.515,2490.139],[-260.342,2489.561],[-261.071,2488.844],[-261.676,2487.982],
 [-262.094,2487.033],[-262.353,2486.101],[-262.492,2485.076]
]

// Keep the curved street edges of the plaza in the ground survey.
// Each opening has a pair of sloped flares and a 1.54 m run. Cutting
// the same outline from the old pavement prevents a second, high lip
// at the seam between the public square and the street.
export const plaza=[],upperPlaza=[],plazaEntries=[]
function entrance(knots,dx,dz,out){
 const n=Math.hypot(dx,dz)
 const shift=([x,z],d)=>[x+d*dx/n,z+d*dz/n]
 const strip=knots.map((p,i)=>{
  const low=i>0&&i<knots.length-1
  return {low,toe:low?shift(p,-out):p,lip:shift(p,.091),top:shift(p,1.631)}
 })
 plazaEntries.push(strip)
 plaza.push(...strip.map(r=>r.toe))
 upperPlaza.push(knots[0],...strip.map(r=>r.top),knots.at(-1))
}
function straight(a,b){
 const side=perimeter.slice(a,b)
 plaza.push(...side)
 upperPlaza.push(...side)
}
const mixKnot=(i,t)=>perimeter[i].map((x,j)=>x*(1-t)+perimeter[i+1][j]*t)
straight(0,2)
entrance(perimeter.slice(2,8),.606,1,.334)
straight(8,22)
// The depot zebra turns slightly at the end of the parking lot.
entrance([mixKnot(21,.607),mixKnot(21,.754),perimeter[22],mixKnot(22,.432),
          mixKnot(22,.566)],-.408,-1,.452)
straight(23,28)
entrance(perimeter.slice(28,34),1,-.642,.378)
straight(34)

export function opening(start,end,d=half){
 return [point(start,-d),point(end,-d),point(end,d),point(start,d)]
}

// Widths vary slightly beside the platforms. Each row gives its z
// and both outer edges of the paved path, in increasing x order.
// Covered sections continue beneath the two existing platform edges.
export const westRamp=[
 [2564.798,-205.186,-202.841],[2605.996,-205.039,-202.706],
 [2625.073,-205.103,-202.791],[2626.351,-204.749,-202.785],
 [2627.431,-204.374,-201.649],[2629.506,-203.115,-201.608]
].map(corrected)
export const eastRamp=[
 [2564.827,-185.585,-183.449],[2607.192,-185.519,-183.403],
 [2626.653,-185.813,-183.429],[2629.232,-185.815,-183.449],
 [2632.079,-185.812,-183.493],[2642.735,-185.789,-183.554]
].map(corrected)
export const westRoof=westRamp[2][0],eastRoof=eastRamp[2][0]
const rim=rows=>rows.map(([z,x])=>[x,z]).concat(rows.slice().reverse().map(([z,x,X])=>[X,z]))
// The parking side has a three-way stair. See Caltrain’s 2008 rebuild,
// OSM steps and fences, and the two 2018 Commons photographs of the
// underpass looking west and of the stairs looking up the east platform.
export const westCourt=[
 [-205.103,2625.073],[-202.791,2625.073],[-202.785,2626.351],
 [-201.649,2627.431],[-201.608,2629.506],[-201.543,2632.356],
 [-201.476,2634.085],[-202.271,2634.996],[-202.313,2635.866],
 [-202.405,2638.703],[-204.198,2638.703],[-206.101,2636.607],
 [-208.62,2635.496],[-208.236,2634.515],[-208.208,2626.585],
 [-208.552,2625.954],[-206.385,2624.919],[-205.977,2624.72]
].map(([x,z])=>[x,z+calOffset])
export const calUnderCuts=[
 plaza,opening(almaMouth-.018,almaHead,half+.065),
 rim(westRamp.slice(0,2)),westCourt,
 rim(eastRamp.slice(0,2)),rim(eastRamp.slice(2))
].map(loop=>loop.flat())
