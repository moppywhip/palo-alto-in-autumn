import {school} from './calWellesleyLibrarySchool.js'
import {outdoorPlay} from './calWellesleyLibraryPlay.js'
import {beds} from './calWellesleyLibraryGarden.js'
import {withPark} from './calWellesleyPark.js'
import {westWing} from './calWellesleyLibraryWest.js'
import {young} from './calWellesleyLibraryYoung.js'
import {readingChairs} from './calWellesleyLibraryChairs.js'
import {desks} from './calWellesleyLibraryDesk.js'
import {libraryBooks} from './calWellesleyLibraryBooks.js'
// The library, loggia, childcare wing and walled garden share the
// municipal roof outline. The playable space follows the room plan.
import {site} from './calAshPlan.js'
import {crossing} from './calWellesleyLibraryPlan.js'
import {ramp,court,courtGrade} from './calWellesleyLibraryPaving.js'
import {wings} from './calWellesleyLibraryWings.js'
import {roof} from './calWellesleyLibraryRoof.js'

function building(f,l,g){
 const q=crossing(f)
 wings(q,l,g)
 ramp(q,l,g)
 libraryBooks(q,l,g)
 desks(q,l,g)
 readingChairs(q,l,g)
 young(q,l,g)
 westWing(f,l,g)
 school(f,l,g)
 beds(f,l,g)
 if(!g){
  roof(q,l)
  outdoorPlay(f,l)
 }
}
export const terraceLibrary=withPark({...site(44397,building,(f,g)=>building(f,0,g),court),
 grade:courtGrade})
