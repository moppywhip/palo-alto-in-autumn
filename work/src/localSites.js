// Individually surveyed buildings between the retail blocks and houses.
// All stages look up the same city id. Exceptions to the footprint (steps,
// porches and open ground) must apply before both walking and rendering.
import {calAsh} from './calAsh.js'
import {mayfieldSite} from './calMayfield.js'
import {calYale} from './calYale.js'
import {oliveCourt} from './calYaleOliveCourt.js'
import {yaleSheds} from './calYaleSheds.js'
import {yaleVictorian} from './calYaleVictorian.js'
import {yaleDormer} from './calYaleDormer.js'
import {yaleGrey} from './calYaleGrey.js'
import {oliveFlats} from './calYaleOlive.js'
import {yaleCorner} from './calYaleCottage.js'
import {yaleFlats} from './calYaleFlats.js'
import {calOxford} from './calOxford.js'
import {calOxfordWest} from './calOxfordWest.js'
import {calBirch} from './calBirch.js'
import {grantSouth} from './calGrantSouth.js'
import {calPark} from './calPark.js'
import {calCambridge,cambridgeEast} from './calCambridge.js'
import {calParkSouth} from './calParkSouth.js'
import {sheridan} from './calSheridan.js'
import {westGrant} from './calWestGrant.js'
import {bryantRinconada} from './bryantRinconada.js'
import {bryantApproach} from './bryantApproach.js'
import {bryantCalifornia} from './bryantCalifornia.js'
import {bryantNeighbors} from './bryantNeighbors.js'
import {willowApproach} from './willowApproach.js'
import {churchillSouth} from './palySouth.js'
import {castilleja} from './castilleja.js'
import {emersonWalk} from './emersonWalk.js'
import {addison} from './addisonElementary.js'
import {bryant911} from './bryant911.js'
import {woodmark} from './woodmark.js'
import {robleVista} from './robleVista.js'
import {hawthorne275} from './hawthorne275.js'
import {lyttonPark} from './lyttonPark.js'
import {almaSites} from './alma101.js'
import {wellesleyGables,wellesleyGarage} from './calWellesleyGables.js'
import {lowellEast} from './lowellEast.js'
import {lowell658} from './lowell658.js'
import {lowellIvory,lowellIvoryGarage} from './lowellIvory.js'
import {lowellScarlet,lowellScarletGarage} from './lowellScarlet.js'
import {lowellTudor} from './lowellTudor.js'
import {lowellWest,lowellWestGarage} from './lowellWest.js'
import {terraceLibrary} from './calWellesleyLibrary.js'
import {parkGround} from './calWellesleyPark.js'
import {yaleRims} from './calYaleRims.js'

import {sundance} from './sundance.js'
import {senecaHouse,senecaGarage} from './seneca.js'
import {peersHouse} from './peers.js'
import {bryantMetal} from './bryantMetal.js'
import {coleridge} from './coleridgeHouse.js'
import {churchillGarage} from './churchillGarage.js'
import {castillejaGables} from './castillejaGables.js'
import {castillejaMission} from './castillejaMission.js'
import {manzanitaHip} from './castillejaManzanita.js'
import {castillejaGarages} from './castillejaGarages.js'
import {miramonteTile} from './miramonteTile.js'
import {escobitaGable} from './escobitaGable.js'
import {escobitaPortico} from './escobitaPortico.js'
import {escobitaBays} from './escobitaDrives.js'
import {escobitaBrick,escobitaGarage} from './escobitaBrick.js'
import {westEscobita} from './escobitaWest.js'
import {lowEscobita} from './escobitaLow.js'
import {pairedGarage} from './escobitaCourt.js'

const sites=[bryantMetal,...coleridge,churchillGarage,pairedGarage,...castillejaGarages,castillejaGables,castillejaMission,manzanitaHip,miramonteTile,escobitaPortico,escobitaGable,...escobitaBays,escobitaBrick,escobitaGarage,westEscobita,lowEscobita,senecaHouse,senecaGarage,sundance,peersHouse,bryant911,woodmark,robleVista,...almaSites,...hawthorne275,lyttonPark,...addison,...emersonWalk,...castilleja,...churchillSouth,...willowApproach,...bryantApproach,...bryantCalifornia,...bryantNeighbors,...calAsh,mayfieldSite,terraceLibrary,wellesleyGables,wellesleyGarage,lowellWest,lowellWestGarage,lowell658,lowellEast,lowellTudor,lowellScarlet,lowellScarletGarage,lowellIvory,lowellIvoryGarage,...calYale,...yaleFlats,...yaleCorner,oliveFlats,yaleGrey,oliveCourt,yaleDormer,yaleVictorian,...yaleSheds,...calOxford,...calOxfordWest,...calBirch,...grantSouth,...calPark,...calCambridge,...cambridgeEast,...calParkSouth,...westGrant,...sheridan,...bryantRinconada]
export const localSites=Object.fromEntries(sites.map(s=>[s.id,s]))

export function prepareLocalSites(data){
 if(data.localSites)return
 data.localSites=[]
 for(const rec of data.b){
  const site=localSites[rec[0]]
  if(!site)continue
  data.localSites.push(site.id)
  site.prepare?.(data,rec)
 }
}

export function addLocalSites(w,insert){
 for(const id of w.data.localSites||[])localSites[id].extra?.(w,insert)
}

// Only the walking surface varies at these addresses. A spatial lookup
// keeps steps, stoops and terraces off the hot path elsewhere in town.
const floors=new Map()
for(const site of [...sites,...yaleRims,parkGround]){
 if(!site.grade)continue
 const [x,z,X,Z]=site.extent
 for(let a=Math.floor(x/32);a<=Math.floor(X/32);a++)for(let b=Math.floor(z/32);b<=Math.floor(Z/32);b++){
  const k=a*2048+b
  if(!floors.has(k))floors.set(k,[])
  floors.get(k).push(site)
 }
}
export function localGrade(x,z){
 const hits=floors.get((Math.floor(x/32)*2048)+Math.floor(z/32))
 if(hits)for(const site of hits){
  const [a,b,c,d]=site.extent
  if(x<a||x>c||z<b||z>d)continue
  const h=site.grade(x,z)
  if(h!=null)return h
 }
 return null
}
