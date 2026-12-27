// Surveyed curb crossings are independent of the house center. Some
// buildings have a second drive on a cross street or serve a shared court.
// Values are the center(s) at the gutter and the building's front angle.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
const h=pi/2
// From Kipling to Cowper the Forest entrances open directly onto
// full-width concrete. They have no planting strip to notch here.
const drives={
 50576:[[431.11,488.421,h],[431.11,491.481,h],[431.11,494.476,h]],
 55870:[[431.12,513.769,h]],
 55843:[[431.09,483.268,h]],
 56040:[[688.27,609.976,h],[688.27,611.659,h]],
 56074:[[688.26,628.643,h],[688.26,631.217,h]],
 56078:[[773.143,568.689,pi],[775.832,568.689,pi]],
 900947:[[845.97,599.132,-h],[845.97,602.018,-h]],
 56104:[[743.331,698.035,0],[746.119,698.035,0]],
 56171:[[845.94,644.662,-h]],
 56102:[[845.94,649.673,-h],[845.94,652.414,-h]],
 56103:[[765.438,697.99,0],[768.406,697.99,0]],
 56176:[[786.765,697.99,0],[789.906,697.99,0]],
 55841:[[598.421,277.454,0]],
 57630:[[633.669,277.419,0]],
 55808:[[652.974,277.406,0]],
 55892:[[677.81,241.116,-h]],
 55908:[[654.462,417.674,0],[657.733,417.67,0]],
 55907:[[677.611,381.592,-h]],
 55868:[[677.611,366.064,-h]],
 55888:[[677.652,351.711,-h]],
 55807:[[688.51,323.052,h]],
 55890:[[646.401,288.412,pi]],
 51746:[[506.612,318.088,-h]],
 55857:[[506.714,366.74,-h]],
 55859:[[506.753,381.231,-h]],
 55834:[[517.574,324.943,h]],
 55835:[[517.562,367.65,h]],
 55830:[[517.6,382.782,h],[517.625,396.944,h]],
 55860:[[463.72,417.21,0]],
 55829:[[546.32,417.198,0]],
 55813:[[506.673,461.282,-h]],
 55812:[[506.643,476.743,-h]],
 55811:[[506.601,491.764,-h]],
 55845:[[506.652,496.793,-h]],
 900846:[[506.628,518.914,-h]],
 55819:[[517.523,463.728,h]],
 55913:[[517.544,506.441,h],[517.544,509.973,h]]
}
export function registerAprons(homes){
 for(let [key,slots] of Object.entries(drives)){
  const draw=homes[key],id=Number(key)
  if(!draw)throw new Error('Orphaned curb '+key)
  homes[key]=(b,r,l,nav)=>{
   if(nav?.drives)for(let [x,z,a] of slots)nav.drives.push({f:new Frame(null,x,z,a),id,drive:[0,0],ds:0})
   return draw(b,r,l,nav)
  }
 }
}

