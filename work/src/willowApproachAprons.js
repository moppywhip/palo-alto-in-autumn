// The street survey places the sidewalk 55 cm behind the curb on Willow
// Place. Stop the driveway apron at that walk. The lowered lip, flared
// curb and player height then use exactly the same section.
import {surveyAprons} from './surveyAprons.js'
import {Frame} from './mesh.js'

export function willowCourt(data){
 if(!data.k||!data.s)return
 surveyAprons(data,[[383.49893,-756.22455,-3.6936,3.279,.54,.393]],2200677)
 const cut=data.surveyedAprons?.find(r=>r[7]===2200677)
 if(!cut)return
 // The curb itself is continuous but two separate lawns meet at x=384.
 // Move their common vertex to the top of the apron, retaining the seam.
 const [x,z,u,v,w,d]=cut,H=d+.002,X=384,Z=z+u*H+v*(X-x+v*H)/u
 for(let [i,[kind,p,...rings]]of data.s.entries()){
  if(kind!==0)continue
  const j=p.findIndex((t,k)=>k%2===0&&t===X&&p[k+1]===-756.533)
  if(j<0)continue
  const left=p.at(j-2)<X
  const A=x+(left?w:-w)*u,B=z+(left?w:-w)*v
  const copy=p.slice()
  copy.splice(j,2,...(left?[A,B,A-v*H,B+u*H,X,Z]:[X,Z,A-v*H,B+u*H,A,B]))
  data.cutwalk[i]=[[0,copy,...rings]]
 }
}
export function willowClinic(data){
 if(!data.k||!data.s)return
 // The tapered footpath and driveway both arrive at a rounded end.
 // Leave the open crossing at the end of the cycleway unobstructed.
 const i=data.k.findIndex(p=>p[0]===379.213&&p[1]===-753.585)
 // Both openings are on the same surveyed curb. Open the cycleway
 // before splitting the remaining straight run around the drive.
 if(i>=0){
  const line=data.k[i]
  data.cutcurb??={}
  data.cutcurb[i]=[line.slice(0,10),line.slice(20)]
 }
 surveyAprons(data,[[401.85794,-758.15109,-.58858,2.91,.541,.409]],57487)
}
export function willowPark(data){
 if(!data.k||!data.s)return
 // On Willow Road the outer edge of the old walk had been simplified
 // across the drive. Return it to the curb tangent before cutting.
 const start=new Frame(null,505.34628,-794.73921,.33136)
 const projected=x=>[start.x+start.u*x,start.z+start.v*x]
 for(const [kind,p] of data.s){
  if(kind!==2)continue
  const j=p.findIndex((x,k)=>!(k%2)&&x===499.743&&p[k+1]===-796.667)
  if(j<6||p[j-6]!==512)continue
  p.splice(j-4,4,...projected(5.942),...projected(-4.574))
  break
 }
 surveyAprons(data,[
  [421.16745,-771.47029,-.62516,3.454,.542,.428],
  [505.34628,-794.73921,.33136,3.353,1.201,.453]
 ],57438)
}
