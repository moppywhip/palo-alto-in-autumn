// Caffè Stellato's customer aisle and service counter share a north-south
// datum with the hotel. Shop-local +x is towards the hotel and +z is out.
import {Frame} from './mesh.js'
import {pi,abs} from './palette.js'

export const counterX=-.162,counterStart=1.189,pitch=1.895,depth=11.86,caseEdge=.431
export const floor=.162,halfWidth=2.421,opening=.142,leaf=1.22
export const shop435=(b,h=0)=>new Frame(b,9.155,-69.618,pi/2,h)
export const cafeGrid=[7.875,-72.5,111,47,4,25]
export const inStellato=(x,z)=>x>=9.059&&x<21.02&&abs(z+69.618)<halfWidth

export function stellatoGuests(at){
 const f=shop435(null,floor)
 at(f,-1.329,-2.69,.105,1,26)
 at(f,-1.195,-8.955,-.026,1,29)
 at(f,.933,-5.323,pi-.163,2,37)
 at(f,.957,-9.314,pi+.185,1,33)
}
export function stellatoWalls(g){
 const f=shop435(null)
 // Unopened parts of 435, Barker's hall and the old restaurant at 441.
 g.rect(f,7.606,-14.258,10.362,28.5,.035)
 g.rect(f,-.205,-19.522,5.105,17.974,.037)
 g.rect(f,-2.538,-5.288,.284,10.651,.034)
 g.rect(f,2.271,-5.258,.287,10.673,.036)
 for(let s of [-1,1]){
  const w=halfWidth-leaf-s*opening+.079
  g.rect(f,s*(halfWidth-w/2),-.008,w,.423,.035)
 }
 // The visible serving side of the cases stays behind the till.
 let length=10.572-counterStart
 g.rect(f,-.985,-counterStart-length/2,2*(caseEdge+.985),length,.032)
 g.rect(f,-1.914,-.584,1.018,1.171,.04)
 stellatoGuests((q,x,z)=>{if(x>0)g.post(q,x,z,.212)})
}
