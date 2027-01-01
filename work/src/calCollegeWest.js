// College Avenue between the Staunton and Yale crossings.
import {flats} from './calYaleEastBlockFlats.js'
import {agent576} from './calYaleEastBlockAgency.js'
import {cambridgeCottages,rearGarage} from './calYaleEastBlockCottages.js'
import {site} from './calAshPlan.js'
import {lessons} from './calCollegeWestLessons.js'
import {office580} from './calCollegeWest580.js'
import {studio} from './calCollegeWestStudio.js'
import {stauntonHomes} from './calCollegeWestStaunton.js'
import {partners} from './calCollegeWestPartners.js'
import {serviceCourt,stauntonCars} from './calCollegeWestStauntonWalk.js'
import {schoolWalk,cornerWalk} from './calCollegeWestWalk.js'
import {lines} from './calCollegeWestLines.js'
import {addCars,signs} from './calCollegeWestTraffic.js'
import {factory} from './calCollegeWestFactory.js'
import {frontLot,yard,yardCars} from './calCollegeWestCourt.js'
import {garage,garageCars} from './calCollegeWestGarage.js'
import {yaleHouse} from './calCollegeWestHouses.js'
import {garden,houseCar,picketWalk} from './calCollegeWestYards.js'
import {cedarHome} from './calYaleEastHomesCedar.js'
import {casitaHome,porchHome} from './calYaleEastHomesMission.js'
import {gableHome} from './calYaleEastHomesGable.js'
import {galleryHome} from './calCollegeWestBalcony.js'
import {stauntonReturn} from './calCollegeWestRear.js'
import {oxfordPair} from './calCollegeWestBays.js'
import {cottageHome} from './calCollegeWestPorch.js'
function classrooms(f,l,g){
 office580(f,l,g)
 lessons(f,l,g)
 lines(f,l,g)
 signs(f,l,g)
}
function steel(f,l,g){
 factory(f,l,g)
 frontLot(f,l,g)
 garage(f,l,g)
}
function corner(f,l,g){
 studio(f,l,g)
 serviceCourt(f,l,g)
}
function picket(f,l,g){
 yaleHouse(f,1,l,g)
 garden(f,l,g)
}
export const collegeNorth=[oxfordPair,cottageHome,...stauntonReturn,galleryHome,gableHome,casitaHome,porchHome,cedarHome]
export const collegeWest=[
 {...site(44527,classrooms,(f,g)=>classrooms(f,0,g),schoolWalk),extra:addCars},
 {...site(44495,corner,(f,g)=>corner(f,0,g),cornerWalk),extra:stauntonCars},
 partners,stauntonHomes,
 {...site(44453,steel,(f,g)=>steel(f,0,g),yard),extra(w){yardCars(w);garageCars(w)}},
 {...site(44447,picket,(f,g)=>picket(f,0,g),picketWalk),extra:houseCar},
 site(44467,(f,l)=>yaleHouse(f,-1,l),(f,g)=>yaleHouse(f,-1,0,g)),
 flats,agent576,cambridgeCottages,rearGarage
]
