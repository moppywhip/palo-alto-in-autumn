// The low corner office between the Grant pedestrian crossing and a
// small parking court on Park Boulevard.
import {M,pi,rng,tint} from './palette.js'
import {inside} from './mesh.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {site,extent,local,west,east,plant,solid,glass,floor} from './calParkFrame.js'
import {white,lead,ink} from './calParkSpans.js'
import {carWalls,parked} from './calParkSouthGarage.js'
import {southSteps} from './calParkSouthSteps.js'

const paving=.144
const apron=[253.553,244.83,253.521,251.11,253.597,251.282,253.595,255.86,
 269.55,255.86,269.55,238.445,255.304,238.445,255.304,244.752,253.764,244.752]
const cars=[
 [257.018,241.987,-pi/2+.017,1,0x444b4e,paving],
 [262.448,241.881,-pi/2-.011,10,0xe2deda,paving],
 [254.964,253.412,pi/2-.029,11,0x48525d,paving],
 [257.502,253.22,pi/2+.017,5,0xa04939,paving],
 [262.657,253.184,pi/2-.012,6,0xd5d1c4,paving],
 [268.037,253.334,-pi/2+.031,11,0x5b636d,paving]
]
const ground={
 extent:extent(253.421,238.41,269.62,255.94),
 grade(x,z){
  const [u,v]=local(x,z)
  return inside(u,v,apron)?paving:null
 },
 extra:w=>parked(w,cars)
}

function parking(f,l,g){
 solid(f,g,269.588,238.496,269.792,256.464,1.79,0x76644d,M.BOARD_SCREEN)
 solid(f,g,253.771,256.319,269.593,256.523,1.73,0x816e5a,M.PLANK)
 if(g){
  carWalls(f,g,cars)
  return
 }
 floor(f,apron,paving,0x766d63,M.ROAD)
 f.box(269.694,1.788,247.499,.227,.072,18.058,lead,M.PLANK)
 f.box(261.679,1.742,256.416,15.882,.075,.242,lead,M.PLANK)
 const cement=0xb5ae9f,line=0xc8bfa9
 for(let [u,v,n,s]of [[255.674,239.252,5,1],[253.632,255.671,6,-1]]){
  const d=(269.303-u)/n
  for(let j=0;j<=n;j++){
   const x=u+j*d
   f.flat(x,.151,v+2.57*s,.076,5.078,line,M.WHITELINE)
   if(j<n){
    f.box(x+d/2,.221,v+s*.364,1.583,.156,.208,cement,M.CONCRETE,31)
    if(l)for(let m of [-1,1])f.pole(x+d/2+m*.536,v+s*.365,.296,.012,.026,lead,M.METAL,.026,6)
   }
  }
 }
 if(l){
  // A narrow grate and asphalt patch after the concrete apron.
  const q=f.sub(254.092,247.991)
  q.flat(0,.148,0,.617,4.26,0x675e53,M.ROAD)
  q.flat(0,.153,0,.256,1.407,ink,M.IRON)
  for(let j=-9;j<=9;j++)q.flat(0,.158,j*.07,.213,.017,0x706760,M.METAL)
  for(let j=0;j<8;j++)f.box(269.561,.948,239.013+j*2.351,.103,1.75,.136,lead,M.PLANK,31)
  for(let j=0;j<7;j++)f.box(254.073+j*2.473,.897,256.303,.133,1.694,.094,lead,M.PLANK,31)
 }
}

function corner(f,l,g){
 parking(f,l,g)
 solid(f,g,254.351,210.884,269.641,238.463,4.302,0xa58267)
}

export const grantSites=[site(65567,4.302,corner,ground),...southSteps]
