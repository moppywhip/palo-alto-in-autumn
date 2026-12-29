// City inventory places every CIVIC CENTER tree at the parcel centroid.
// The central aisle is actually open. Magnolias line the two grass panels
// and the taller planes are mostly along the side streets. See lanes.md.
const MAG='Magnolia grandiflora',PL='Platanus acerifolia'
const GUM='Liquidambar styraciflua',PEAR='Pyrus calleryana',PIT='Pittosporum undulatum'
const forecourt=[
 [95.84,155.64,PL,14.82,5.12,.46],[101.47,155.19,PL,13.95,4.68,.39],
 [110.73,154.24,GUM,9.31,3.87,.27],[114.36,157.06,PEAR,7.82,3.2,.242],
 [138.45,156.01,PEAR,7.96,3.29,.264],[144.49,155.41,GUM,9.01,3.99,.275],
 [153.15,156.32,PL,16.44,6.024,.52],[158.36,164.99,PL,11.29,4.142,.345],
 [94.43,164.82,PL,12.11,4.237,.374],
 [94.52,188.84,PL,12.33,4.386,.347],[158.91,188.37,PL,12.14,4.472,.381],
 [94.39,213.55,PL,13.94,4.842,.45],[94.58,224.85,PL,14.36,5.206,.448],
 [159.32,214.88,PL,11.46,4.783,.337],[159.21,226.02,PEAR,7.86,3.572,.275],
 [145.86,208.87,MAG,8.95,3.286,.266],[145.99,215.84,MAG,11.34,4.176,.362],
 [145.66,222.14,PIT,9.85,3.662,.32],
 [108.04,273.31,PL,13.21,4.221,.437],[116.95,273.35,PL,10.49,4.194,.333],
 [136.12,273.44,PL,12.87,4.597,.377],[145.86,273.37,PL,13.06,4.488,.428],
]
export function laneTrees(){
 const out=[]
 const add=(x,z,s,h,r,d)=>{
  const k=s===MAG||s===PIT?5:s===PL?0:1
  const a=out.length
  out.push([x,z,k,h,r,d,1,0,[s===PEAR?10:k,13-a*19%28,21-a*31%39,67-a*71%132,-18,43-a*59%88,-14],s])
 }
 for(let t of forecourt)add(...t)
 for(let s of [-1,1])for(let i=0;i<4;i++){
  add(126.644+s*11.29,171.31+i*6.389,MAG,11.842+i*.17,4.599,.405)
  add(126.644+s*18.443,171.36+i*6.381,MAG,12.423+(i%2)*.593,5.376,.453)
 }
 // Between Hamilton Station and 628 Waverley. This very tall conical
 // crown is present in the imagery and elevation data, absent in the
 // inventory. Its placement is registered to the trunk in the lot.
 out.push([322.043,196.44,4,35.314,6.445,1.053,1,0,[4,15,17,39,27,-15,33],'Sequoia sempervirens'])
 // Broadleaves on the south curb of Lytton. The two smaller crowns
 // bracket a much older tree at the off-centre bank entry.
 for(let [x,h,r,d,k] of [[53.9,6.34,2.271,.19,1],[61.521,10.276,5.339,.512,5],[71.576,7.62,2.697,.21,1]])
  out.push([x,-135.692,k,h,r,d,3,0,[k,17,43,-18,-68,65,-15]])
 // The southern peak was merged with its northern neighbour. Together
 // with the eastern tree these form the Memorial Grove of 1955.
 out.push([149.616,-92.666,4,36.796,6.574,1.269,3,0,[4,-5,-14,46,42,73,-12],'Sequoia sempervirens'])
 // Tree wells missing from the avenue inventory. Sizes follow the
 // individual ground-relative crowns. The dark tree beside 314 Lytton
 // has the high split limbs and open needle clusters of a pine.
 for(let [x,h,r,d,k=17] of [
  [219.327,5.77,2.267,.243],[227.567,11.421,4.271,.477,12],
  [235.112,8.936,3.453,.279],[242.339,5.01,1.794,.179,1],
  [247.912,5.891,1.697,.193],[267.212,8.66,3.512,.346],
  [276.967,7.688,3.331,.281],[293.777,4.311,1.715,.166],
  [301.037,7.931,3.164,.281],[308.208,7.259,2.554,.242],
  [317.617,7.985,2.836,.257],[325.511,6.624,2.126,.206]
 ])out.push([x,-136.073,k===12?4:k===17?5:1,h,r,d,3,0,[k,11,-14,43,-19,38,23]])
 for(let [x,h,r,d] of [[216.451,11.38,3.751,.34],[223.282,11.586,4.08,.411],
  [232.217,11.47,3.81,.389],[239.674,12.619,4.093,.409]])
  out.push([x,-148.839,5,h,r,d,3,0,[17,7,-4,-52,44,-29,-31]])
 // Feather palm visible above 419 Waverley and the parking apron.
 // The trunk is outside the curb inventory. Its crown is separate from
 // the willow myrtle on the pavement immediately to the south.
 out.push([354.372,-103.843,7,12.153,3.866,.675,3,0,[7,-8,17,-49,46,31,-17],'Phoenix canariensis'])
 // All Saints. The tall evergreen shading the labyrinth has a broad
 // partially flat crown whose upper returns extend right over the hall.
 out.push([385.641,101.372,4,13.109,4.991,.515,3,0,[12,-7,9,62,-35,52,-24]])
 // At Zola, two more pollarded evergreens are visible beside
 // the 2025 parklet. 3DEP returns above both are sparse. Heights
 // and the crown lift follow the trees along this block of Bryant.
 out.push([178.171,117.088,5,7.193,2.924,.331,1,0,[5,-12,18,-55,-43,14,-36]])
 out.push([178.169,125.628,5,7.772,3.052,.378,1,0,[5,23,-15,44,-19,-22,-41]])
 return out
}

// Coordinates are world x and z in metres. Suppress old lidar shrubs
// only where the planting, terraces or walks have been rebuilt by hand.
export function suppressLaneShrub(x,z){
 // 585 Hamilton / 588 Webster. Clear obsolete shrub returns only in
 // the new entrance flights, terrace and paired planting strips.
 if(x>628.083&&x<673.934&&z>91.051&&z<133.259&&(x>668.658||z>128.757))return true
 // 555 Hamilton. New planting boxes flank the two entrances.
 if(x>612.18&&x<627.071&&z>130.414&&z<133.321)return true
 // 537 Hamilton. Clear the reconstructed rear wing behind the upper
 // terrace and the clipped groundcover around the glass vestibule.
 if(x>583.534&&x<609.874&&z>101.153&&z<132.895)return true
 // Webster House's 630 Lytton carport. Keep the hedge under the street
 // tree and clear the rows of parking under the replaced canopy.
 if(x>731.749&&x<744.731&&z>-123.09&&z<-94.368)return true
 // 505 Hamilton. Shrubs flank the brick approach to the double-height doors
 // and end before the drive. Keep the understory across Cowper Street.
 if(x>524.9&&x<562.32&&z>131.3&&z<134.29)return true
 // 530 Webster. Replace the old fountain hedge, beds and formal
 // course of the central walk. Keep the alley planting behind it.
 if(x>650.64&&x<673.27&&z>60.001&&z<85.456)return true
 if(x<520.77||x>590.06||z<-132.67||z>-62.89)return false
 // 530 Lytton. Entry stairs, ramp landing and elevated Cowper path.
 if(x<538.19&&z<-121.92)return true
 if(x>526.3&&x<529.4&&z>-122.06&&z<-99)return true
 // Parking entrance and the Tasso approach to the new plaza.
 if(x>582.37&&x<589.41&&z<-117.96)return true
 if(x>577.34&&z>-97.13&&z<-93.719)return true
 // 525 University. Pre-renovation central hedges on the new lawn and
 // the amphitheater. The planters now flank the steps and glass enclosure.
 return x>540.913&&x<576.799&&z>-78.636
}
