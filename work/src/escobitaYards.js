// Coordinates are in metres along Escobita heading south, then west from
// the street end of the 1508 / 1530 parcel line. The eastern lots begin
// 15.24 m across the public right of way. Buildings have their own axes.
import {Frame} from './mesh.js'
import {M,atan2,rng} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {bush,tuft,gardenTree} from './garden.js'
import {sash} from './carpentry.js'
import {registerForecourt} from './stoops.js'
import {screen} from './southgateScreens.js'

const street=b=>new Frame(b,-382.737157,1534.007633,atan2(.98641992,-.16424294))
const cedar=0x84634b,grey=0x766458,ivy=0x405732,myrtle=0x556a3d

// Drive centres are measured in each front's own frame. Only the blue
// house requests a ramp for the paired pads. The opposite driveway is
// beside edge 15 at the south end, well away from the front door.
const drives={
 49936:[-6.025,16.75,5.839,[12.09,8.68,0,9.17]],
 49881:[15.233,3.727,3.82,[6.211,2.898,0,3.318]],
 49902:[4.535,4.5,3.317,[12.088,8.804,0,9.159]]
}
export function prepareEscobita(data){
 if(!data.southgate)return
 for(const row of data.b){
  const id=row[0],drive=drives[id]
  if(drive)row[11][2][3]=drive.slice()
  if(id===49881)row[11][4][1]=[0] // Replaced by the return to the small garage.
  if(id===67008)row[11][4][0]=[0] // Leave room next to the hedge for the gate.
 }
 const f=street(null)
 clearUnderstory(data,(x,z)=>{
  if(x< -423||x> -344||z<1504||z>1575)return false
  const u=x-f.x,v=z-f.z,s=u*f.u+v*f.v,d=v*f.u-u*f.v
  if(d>0)return s> -2.86&&s<1.81&&d<24.83||
   s>18.286&&s<22.8&&d<12.82||s> -18.282&&s< -15.025&&d<10.67
  return s> -21.38&&s< -7.18&&d< -15.239&&d> -21.2||
   s> -7.177&&s< -2.88&&d< -15.24&&d> -23.55||
   s> -2.87&&s<22.964&&d< -15.24&&d> -21.059
 })
}

export function eastEscobita(wall,site,nav){
 wall.side=M.STUCCO
 wall.color=0xded3bd
 wall.trim=0xddd6c1
 site.driveMaterial=M.CONCRETE
 // The garage is skew to the road, with its sill 27 cm off the axis
 // of the curb opening. Use the same tapered slab under the car and feet.
 site.driveHead=[12.989,16.961,3.35,0xbdb19f]
 if(nav&&site.drive)registerForecourt(nav,site.f,site.driveHead,site.drive,site.ds,site.depth)
}

// The upper room projects over the flush door. Its green louvres and
// lower sill sit within the 5.58 m eave measured above this edge.
export function escobitaBay(f,l){
 const cream=0xe2d8c3,sage=0x506959
 f.box(0,1.283,.059,4.281,2.401,.143,cream,M.STUCCO,29)
 f.front(0,1.209,.14,3.952,2.128,0xc3b9a6,M.PLANK)
 f.box(0,3.972,.289,4.694,2.76,.609,cream,M.STUCCO)
 f.box(0,2.612,.316,4.805,.257,.681,0xcebea4,M.STUCCO)
 f.box(0,5.411,.423,4.877,.161,.929,cream,M.STUCCO)
 sash(f,0,4.088,.612,2.847,1.359,3,sage,l,3,0x829b92)
 if(!l)return
 for(let i=1;i<=4;i++)f.front(0,.152+.419*i,.152,3.944,.016,0x776d61)
 for(const s of [-1,1]){
  f.box(1.846*s,4.084,.629,.598,1.515,.073,sage,M.PLANK)
  if(l===2)for(let j=0;j<15;j++)
   f.box(1.846*s,3.434+.093*j,.678,.493,.042,.039,0x668071,M.PLANK,29)
  f.box(2.013*s,1.219,.153,.078,2.192,.126,0xdacdba,M.PLANK)
  f.box(2.21*s,2.066,.128,.137,.226,.162,0x534b40,M.IRON)
  f.front(2.21*s,2.077,.217,.099,.146,0xf1dba8,M.GLASS)
 }
}

function blue(f,l,g,r,wall,hedge){
 // Retain the open grass banks across the full front. The only gate
 // north of the walk is behind the trunk of the tall conifer.
 wall(-18.288,8.121,-18.288,31.861,1.751,grey)
 wall(-14.995,10.662,-18.205,10.662,1.738,grey,[.296,1.231])
 // The divider cuts back into the service wing before the parked car.
 // Both the approach past the car and the garage mouth stay open.
 hedge(-1.45,.712,-1.729,6.128,.478,myrtle,.382)
 wall(-1.746,6.412,-2.394,16.753,1.659,0x65503e)
 if(g){
  g.post(f,-1.818,6.128,.087)
  return
 }
 if(!l)return
 f.flat(-16.939,.119,4.601,2.456,8.684,0x72513d,M.SOIL)
 for(let j=0;j<9;j++)
  bush(f,-17.635+r.b(-.23,.207),.114,1.865+.627*j,.692,r.b(.632,1.362),j%2?ivy:myrtle,r,l)
 const q=f.sub(-1.818,6.128)
 q.pole(0,0,.099,2.325,.089,0x766041,M.BARK,.044,7)
 for(const side of [-1,1])
  q.pipe([0,1.29,0],[.382*side,2.56,.212],.052,0x65553e,M.BARK,.018,5)
 for(let j=0;j<10;j++){
  const z=6.23+j*1.103,x=-1.789-(z-6)*.06
  bush(f,x,1.36,z,r.b(.59,.821),j? r.b(1.143,1.623):2.021,j%3?ivy:myrtle,r,l)
 }
}

function court(f,l,g,r,wall){
 // The taller southern partition runs out beside the new house's drive.
 // Stop at the lot line behind the walk. It meets the existing rear run.
 wall(18.288,.369,18.288,31.839,1.837,0x96765b)
 wall(18.213,14.836,14.676,14.836,1.814,cedar,[1.649,1.267])
 if(g||!l)return
 f.flat(17.443,.12,10.41,1.524,7.573,0x75533d,M.SOIL)
 for(let i=0;i<10;i++){
  const z=3.479+i*.938
  bush(f,17.716+r.b(-.185,.124),.124,z,.708,r.b(.758,1.687),i%2?0x485932:0x60703d,r,l)
  if(l===2)tuft(f,17.182,.12,z,.421,.581,0x8e8849,r)
 }
}

function east(f,l,g,r,wall,hedge){
 // The weathered front return turns toward the garage along the east
 // property line. The corner garden in front of it remains unfenced.
 wall(-16.416,-21.088,-7.183,-21.088,1.782,grey,[.315,1.304])
 wall(-7.181,-21.161,-7.181,-23.583,1.797,grey)
 wall(-7.181,-31.002,-7.181,-32.958,1.781,grey)
 // The three-quarter-height shrub mass ends well short of the driveway.
 hedge(-15.88,-16.076,-12.898,-16.076,.705,0x777649,.872)
 if(g){
  g.post(f,-13.401,-18.647,.118)
  return
 }
 f.flat(-11.821,.117,-18.361,9.046,5.736,0x815a40,M.SOIL)
 if(!l)return
 gardenTree(f,-13.401,-18.647,4.974,2.293,0xa26034,1881,l,0,true)
 for(let k=0;k<10;k++){
  const x=-14.429+k*.663,z=r.b(-20.564,-19.42)
  bush(f,x,.117,z,.681,r.b(.672,1.453),k<3?0x813e36:myrtle,r,l)
 }
 for(let k=0;k<13;k++){
  const x=-12.629+k*.384,z=r.b(-17.967,-15.899)
  bush(f,x,.125,z,.455,r.b(.367,.748),r.pick([0x79794b,0x6a723c,0x9c8b4c]),r,l)
  if(l===2)tuft(f,x,.123,z+.167,.518,.587,0xa28f63,r)
 }
}

function longHouse(f,l,g,r,wall,hedge){
 // Pick up the existing rear hedge south of the long house. No crossing
 // panel or hedge across the access to the detached garage at the north.
 hedge(22.808,-15.936,22.808,-21.814,1.576,ivy,.787)
 hedge(15.716,-15.959,19.638,-15.932,.814,myrtle,.758)
 wall(20.246,-21.863,23.177,-21.863,1.657,0x76513c,[.234,1.197])
 wall(-4.179,-26.651,-2.873,-26.651,1.749,cedar,[0,1.306])
 if(g||!l)return
 f.flat(4.933,.117,-20.002,15.189,1.39,0x694c35,M.SOIL)
 for(let k=0;k<19;k++){
  const x=-2.061+k*.771,z=-20.014-.016*x
  bush(f,x,.121,z,.771,r.b(.842,1.262),k%2?myrtle:ivy,r,l)
 }
 for(let k=0;k<8;k++){
  const x=15.73+.563*k
  bush(f,x,.126,-20.327,.649,r.b(.779,1.561),k%2?ivy:0x475532,r,l)
 }
}

function south(f,l,g,r,wall,hedge){
 wall(36.477,13.813,32.51,13.813,1.821,0x976946,[2.005,1.24])
 hedge(36.125,3.134,36.347,8.835,1.214,myrtle,.586)
 if(g||!l)return
 for(let k=0;k<7;k++)bush(f,18.538,.123,1.986+k*1.401,.283,.513,myrtle,r,l)
}

export const escobitaYards={49936:blue,49897:court,49881:east,67008:longHouse,49902:south}
export function escobitaYard(plan,b,l,g){
 const f=street(b),r=rng(3932)
 const wall=(...args)=>screen(f,l,g,r,...args)
 const hedge=(x,z,X,Z,h,color,w)=>screen(f,l,g,r,x,z,X,Z,h,color,null,w)
 plan(f,l,g,r,wall,hedge)
}
