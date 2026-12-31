// One parcel at the northeast end of Lane D West, with a bungalow on
// Ramona and a separate pair of flats opening into the court behind it.
import {clearUnderstory} from './sitePlants.js'
import {duplex,rearPlan,courtEntries} from './ramonaCornerRear.js'
import {bungalow,streetPlan,streetEntries} from './ramonaCornerBungalow.js'
import {court,frontYard,cornerPaving} from './ramonaCornerGarden.js'

export const ramonaCornerHomes={
 50565(b,rec,l,nav){
  duplex(b,rec,l,nav)
  court(b,l,nav)
 },
 50566(b,rec,l,nav){
  bungalow(b,rec,l,nav)
  frontYard(b,l,nav)
 }
}

export function ramonaCornerYards(data){
 if(data.ramonaCorner)return
 const rear=data.b.find(r=>r[0]===50565),front=data.b.find(r=>r[0]===50566)
 if(!rear||!front)return
 data.ramonaCorner=true
 for(const [row,outline]of [[rear,rearPlan],[front,streetPlan]]){
  row[4]=outline.slice()
  if(row[11])row[11]=[row[11][0],row[11][1],null]
 }
 clearUnderstory(data,(x,z)=>x>=45.8&&x<77.748&&z>712.182&&z<735.228
   ||x>75.773&&x<77.492&&z>=735.228&&z<737.731)
 // Separate north and west canopy peaks over the back garden. Keep
 // the mapped trunks flanking the alley and the studio path.
 if(data.t)data.t.push([52.313,723.274,4,17.238,4.252,.586,3,0,[4,34,-26,57,-13,-21,9]])
}

const surfaces=[...courtEntries,...streetEntries,...cornerPaving]
export function ramonaCornerGrade(x,z){
 if(x<45.8||x>77.76||z<712.09||z>=735.2)return null
 for(const surface of surfaces){
  const h=surface.grade(x,z)
  if(h!==null)return h
 }
 return null
}
