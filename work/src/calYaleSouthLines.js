// The wood pole between the clinic steps and the parking drive has
// two vertical conduit runs on the outside and a bright safety tag.
import {M,pi} from './palette.js'
import {bollard} from './calAshPlan.js'
import {span} from './calCollegeWestLines.js'
const timber=0x754732,arm=0x947054,zinc=0xadaca1,steel=0x777970,pot=0x353839

const x=-312.436,z=-47.082,h=12.237
function bracket(q,l,y){
 q.box(0,y,.121,2.317,.136,.115,arm,M.PLANK)
 for(let s of [1,-1]){
  q.beam([.063*s,y-.739,.108],[s*.889,y-.042,.113],.05,.033,steel,M.METAL)
  if(!l)continue
  q.pole(s,.124,y+.064,.142,.022,zinc,M.METAL,.021,6)
  q.pole(s,.124,y+.168,.091,.048,pot,M.METAL,.052,7)
 }
}
export function clinicDrop(f,l,g){
 if(g)return bollard(g,f,x,z,.196)
 const q=f.sub(x,z)
 q.pole(0,0,.112,h-.112,.169,timber,M.BARK,.112,l?10:7)
 bracket(q,l,h-.651)
 bracket(q.sub(0,-.267),l,h-.651)
 q.pole(0,0,h-.047,.036,.117,pot,M.METAL,.121,7)
 // Reach the Cambridge turn at its existing crossarm and hold the
 // long span well above the veranda and the hedge across the corner.
 for(let d of [-1,0,1])
  span(f,l,-312.31+d,-91.096,14.254,x+d,z-.145,h-.421,.013,.697)
 for(let [t,d,r,s]of [[3.689,.135,.015,1.094],[5.71,-.115,.032,.799],[5.635,-.139,.017,.81]]){
  if(!l&&r<.025)continue
  span(f,l,-312.31+d,-91.206,14.73-t,x+d,z,h-t,r,s)
 }
 const p=q.sub(0,0,pi/2)
 p.pole(-.037,.176,.093,6.433,.046,zinc,M.METAL,.047,l?8:5)
 p.pole(.094,.16,.098,5.417,.026,steel,M.METAL,.025,l?7:4)
 p.box(.096,5.624,.132,.174,.209,.181,steel,M.METAL)
 if(!l)return
 for(let y of [.776,1.97,3.225,5.08,6.238]){
  p.pole(0,0,y,.047,.176-y*.0041,steel,M.METAL,.177-y*.0041,9,false)
  p.box(.031,y+.028,.217,.198,.051,.019,steel,M.METAL)
 }
 p.box(.107,1.135,.141,.064,.197,.023,0xf0eee8,M.METAL)
 p.box(-.097,2.215,.147,.063,.209,.026,0xcf9b2e,M.METAL)
 for(let i=0;i<4;i++)p.front(.105,1.196-i*.036,.157,.048,.011,pot,M.MATTE)
 p.pipe([-.037,6.509,.176],[-.049,6.681,.025],.044,zinc,M.METAL,.042,6)
 p.box(.006,h-5.651,.012,.484,.162,.246,pot,M.METAL)
 p.pole(0,0,h-3.698,.067,.141,zinc,M.METAL,.146,8)
}
