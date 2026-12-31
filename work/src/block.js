import {firstPresbyterian} from './firstPresbyterian.js'
import {well} from './well.js'
import {hawthorneFronts} from './hawthorneCourt.js'
import {commerce} from './commerce.js'
import {eastHomes} from './eastHomes.js'
import {high165} from './high165.js'
import {university150} from './university150.js'
import {high} from './high.js'
import {yummy} from './yummy.js'
import {vizavoo,sprout} from './salon.js'
import {altoBicycles} from './bicycles.js'
import {shops261} from './university261.js'
import {bank251} from './firstnational.js'
import {union271} from './union271.js'
import {miniso} from './university281.js'
import {bank301} from './bank301.js'
import {florenceCorner} from './bevri.js'
import {clark323} from './clark323.js'
import {marugame} from './marugame.js'
import {rapp} from './rapp.js'
import {crepevine} from './crepevine.js'
import {dwr} from './university355.js'
import {hall,lodgeBlock} from './temple.js'
import {thirdBlock} from './university370.js'
import {decker} from './deckeroak.js'
import {woolworth} from './university352.js'
import {artsy} from './university300.js'
import {lunch} from './university318.js'
import {yunnan} from './university326.js'
import {centennial} from "./centennial.js"
import {apple} from "./university340.js"
import {lytton} from "./aquarius.js"
import {hamilton} from "./hamilton.js"
import {emerson} from "./emerson.js"
import {theatreRow} from "./theatreRow.js"
import {plazaRow} from "./plazaRow.js"
import {plazaRamona} from "./ramona.js"
import {officeMitchell} from './macArthurMitchell.js'
import {busRoof,transferShelter} from './macArthurCanopy.js'
import {macArthur} from './macArthur.js'
import {depot} from './depot.js'
import {pizza} from './pizzeria.js'
import {tower,school} from './campus.js'
import {house} from './house.js'
import {facade} from './shop.js'
import {theatre} from './theatre.js'
import {circleSouth} from './universityCircle.js'
import {fraternal} from './fraternal.js'
import {gateway} from './university100.js'
import {eastAvenue} from './eastAvenue.js'
import {lanes} from './lanes.js'
import {westShops} from './westShops.js'
import {Frame,edge} from './mesh.js'
import {rng,M} from './palette.js'
import {byron555} from './byron555.js'
import {firstMethodist} from './firstMethodist.js'
import {office90} from './willowsSite.js'
import {marketShell} from './willowsShell.js'
import {localSites} from './localSites.js'
export function building(b,record,level){
 const site=localSites[record[0]]
 if(site)return site.draw(b,record,level)
 if(record[0]===51555)return well(b,record,level)
 if(record[0]===58082)return marketShell(b,record,level)
 if(record[0]===2200633)return office90(b,record,level)
 if(record[0]===62553)return byron555(b,record,level)
 if(record[0]===51065)return firstPresbyterian(b,record,level)
 if(record[0]===57628)return firstMethodist(b,record,level)
 const [id,kind,h,rise,p,iz,setback,visible,tag]=record
 const surveyed=hawthorneFronts[id]||commerce[id]||eastAvenue[id]||lanes[id]||westShops[id]
 if(surveyed)return surveyed(b,record,level)
 if(id===59684)return vizavoo(b,record,level)
 if(id===59685)return yummy(b,record,level)
 if(id===59686)return sprout(b,record,level)
 if(id===59624)return high165(b,record,level)
 if(id===51644)return university150(b,record,level)
 if(id===62649)fraternal(b,record,level)
 if(id===62649||id===67642||id===67643)return circleSouth(b,record,level)
 if(id===67646)return gateway(b,record,level)
 if(id===59623)return high(b,record,level)
 if(id===59626)return altoBicycles(b,record,level)
 if(lytton[id])return lytton[id](b,record,level)
 if(hamilton[id])return hamilton[id](b,record,level)
 if(emerson[id])return emerson[id](b,record,level)
 if(theatreRow[id])return theatreRow[id](b,record,level)
 if(plazaRow[id])return plazaRow[id](b,record,level)
 if(plazaRamona[id])return plazaRamona[id](b,record,level)
 if(centennial[id])return centennial[id](b,record,level)
 if(id===59643)return union271(b,record,level)
 if(id===59644)return shops261(b,record,level)
 if(id===1011)return bank251(b,record,level)
 if(id===51643)return miniso(b,record,level)
 if(id===66860)return bank301(b,record,level)
 if(id===66862)return florenceCorner(b,record,level)
 if(id===66861)return clark323(b,record,level)
 if(id===59672)return marugame(b,record,level)
 if(id===59673)return rapp(b,record,level)
 if(id===59674)return crepevine(b,record,level)
 if(id===900355)return dwr(b,record,level)
 if(id===59675)return hall(b,record,level)
 if(id===900451)return lodgeBlock(b,record,level)
 if(thirdBlock[id])return thirdBlock[id](b,record,level)
 if(id===59390)return decker(b,record,level)
 if(id===59386)return woolworth(b,record,level)
 if(id===64450)return artsy(b,record,level)
 if(id===59383)return lunch(b,record,level)
 if(id===59385)return yunnan(b,record,level)
 if(tag==="glass")return apple(b,level)
 if(id===51476)return officeMitchell(b,record,level)
 if(busRoof[id])return transferShelter(id,b,level)
 if(id===51468)return macArthur(b,record,level)
 if(id===51474)return depot(b,level)
 if(id===900004)return
 if(id===59637)return pizza(b,record,level)
 if(tag==="theatre")return theatre(b,level)
 if(kind===0||kind===1||kind===5||eastHomes[id])return house(b,record,level)
 if(tag==="tower")return tower(b,level)
 if(kind===4)return school(b,record,level)
 if(b.unsurveyed)b.unsurveyed.push(record)
 let r=rng(id),cc=r.pick([0xe1cdae,0xab6a52,0xe7dcbf,0xc9b895])
 b.poly([p],h,cc)
 for(let i=0;i<p.length/2;i++){
  let e=edge(p,i)
  let f=new Frame(b,e.cx,e.cz,e.a)
  if(kind===2||kind===3)facade(f,e,record,level,visible.includes(i)||tag==="highrise")
  else f.front(0,h*.5,0,e.w,h,cc,M.STUCCO,null,[.74,.74,1,1])
 }
}
