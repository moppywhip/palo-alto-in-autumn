// Flush wells in surveyed roofs. A raised rim and a wall return at the
// opening keep daylight in the court. No flat polygon spans the opening.
import {M} from './palette.js'
import {ring,perimeter} from './willowApproachCraft.js'

export function lightWell(f,plan,well,y,cap,wall,depth,frame){
 const [x,z,X,Z]=well
 const p=[x,z,x,Z,X,Z,X,z]
 f.b.poly([ring(f,plan),ring(f,p)],y,cap,M.TIN)
 const h=.155
 perimeter(f,p,(q,k)=>{
  q.box(0,y+.061,0,q.len+(k%2?.071:-.071),.123,.071,frame,M.METAL,19)
  q.front(0,y-depth*.5,0,q.len,depth,wall,M.STUCCO)
 })
 perimeter(f,plan,(q,k)=>{
  q.box(0,y+h/2,0,q.len+(k%2?.064:-.064),h,.064,frame,M.METAL,19)
 })
}
