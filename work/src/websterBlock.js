// Webster, Hamilton to the service lane north of Forest.
// Heights in the point cloud give the roof overhangs. The footprint
// at the ground is narrower, with cut-ins for the entrance landings.
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {hipped,downspout,sconce} from './woodwork.js'
import {sash} from './carpentry.js'
import {specs} from './motors.js'
import {half,white,railingWalls} from './websterPorches.js'
import {corner601,blue611,duplex621} from './websterCraft.js'
import {bungalow627,fan637,cottage643} from './websterSouth.js'
import {gardenEdges} from './websterYards.js'

const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const footprints={
 55803:[695.634,152.063,695.634,162.505,699.919,162.505,699.919,165.036,708.851,165.036,
  708.851,162.504,715.208,162.504,715.208,158.409,716.006,158.409,716.006,152.063,
  712.998,152.063,712.998,154.314,710.178,154.314,710.178,152.063,
  705.12,152.063,704.355,151.49,702.342,151.49,701.593,152.063],
 55801:[697.792,167.657,697.792,171.482,699.27,171.482,699.27,174.738,697.792,174.738,
  697.792,178.563,714.624,178.563,714.624,167.657],
 55800:[701.901,183.165,701.901,186.584,700.572,186.584,700.572,190.73,
  701.901,190.73,701.901,194.09,702.146,194.09,702.146,195.393,709.854,195.393,
  709.854,194.09,718.229,194.09,718.229,183.165],
 55799:[700.462,200.199,700.462,203.773,703.094,203.773,703.094,208.997,713.288,208.997,
  713.288,204.734,715.519,204.734,715.519,197.88,703.094,197.88,703.094,200.199],
 55886:[698.165,213.776,698.165,225.024,714.657,225.024,714.657,224.145,716.421,224.145,
  716.421,219.316,714.657,219.316,714.657,213.776],
 55885:rect(699.03,229.543,711.912,239.67),
}
const porches={55803:['north'],55801:['blue'],55800:['left','right'],55799:['shingle'],55886:['white'],55885:['cottage']}
// Front plane, orientation, width, depth, eave and ridge. Roof pitch
// varies considerably between the freestanding sheds and carriage bays.
const sheds={
 55802:[720.968,158.061,pi,6.006,6.517,3.008,4.44,0xc5bba3,0x948977,2],
 63917:[719.691,178.976,half,5.841,5.512,2.933,4.102,0xe2d8bf,0x9d8c77,2],
 55796:[731.846,192.537,half,9.68,5.692,2.906,4.32,0xd4bb9c,0x726558,3],
 63922:[718.23,204.475,0,4.511,5.352,2.742,4.083,0x9b593e,0x9f907d,1],
 63923:[734.238,199.784,half,4.252,3.23,3.057,4.121,0xb5805a,0x756450,0],
 63924:[726.111,211.791,0,7.16,3.867,2.623,3.945,0xa5664c,0x948976,0],
 63921:[729.412,239.483,half,6.605,7.18,2.731,3.867,0xdad3b9,0x887d67,2]
}
function garage(b,l,id){
 const [x,z,a,w,d,e,t,c,r,n]=sheds[id],q=new Frame(b,x,z,a)
 const cladding=id===63922||id===63923?M.SHAKE:M.CLAP
 q.box(0,e*.5+.038,-d/2,w,e-.078,d,c,cladding,15)
 hipped(q.sub(0,-d/2),w+.337,d+.442,e+.028,t,r,white,l,.156)
 if(n){
  const width=Math.min((w-.461)/n-.146,2.613)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)/2)*(width+.146)
   q.box(u,1.205,.019,width+.139,2.314,.096,white,M.PLANK)
   q.box(u,1.174,.067,width,2.106,.047,0x524940,M.PLANK)
   const door=id===55802?0xc0b398:id===63922?0x754735:0xe0dace
   q.front(u,1.184,.101,width-.051,2.077,door,M.PLANK)
   if(!l)continue
   for(let t=0;t<4;t++)for(let k=0;k<4;k++){
    const C=t===3&&id!==63922&&id!==55796
    const X=u+(k-1.5)*width*.238,Y=.415+.516*t
    q.front(X,Y,.112,width*.205,.399,tint(door,.844),M.PLANK)
    q.front(X,Y,.123,width*.179,.338,C?0x828981:door,C?M.WINDOW:M.PLANK)
    if(l===2&&C)q.box(X,Y,.129,.026,.342,.021,white,M.PLANK)
   }
  }
  sconce(q,0,2.509,.031,l)
 }else{
  sash(q,.757,1.676,.039,1.477,1.136,2,white,l,2)
  q.box(-1.14,1.185,.021,1.103,2.123,.068,tint(c,.625),M.PLANK)
  q.front(-1.139,1.159,.068,1.003,2.067,tint(c,.889),M.PLANK)
 }
 if(l){
  downspout(q,-w*.5+.086,.03,e-.052,c,l,.156)
  sash(q.sub(-w/2,-d*.577,half),0,1.623,.037,1.338,1.014,2,white,l,1)
 }
}
export const blockHouses={55803:corner601,55801:blue611,55800:duplex621,55799:bungalow627,55886:fan637,55885:cottage643}
for(const key in sheds){
 const id=+key,[x,z,a,w,d]=sheds[id],q=new Frame(null,x,z,a)
 const p=[]
 for(let [u,v]of [[-w/2,0],[w/2,0],[w/2,-d],[-w/2,-d]]){
  const [X,,Z]=q.p(u,0,v)
  p.push(X,Z)
 }
 footprints[id]=p
 blockHouses[id]=(b,l)=>garage(b,l,id)
}

const cars={
 55803:[[719.614,155.108,1.528,1,0x423d3c,.148]],
 55801:[[709.642,180.65,.02,2,0x313332,.143]],
 55800:[[695.826,194.92,-3.135,6,0xe7e6e4,.145],[727.99,192.583,.044,0,0x52575c,.141]],
 55799:[[703.563,210.774,-.024,4,0x939796,.149]],
 55885:[[721.52,241.071,3.124,3,0x6e3233,.143]]
}
export const websterParking=Object.values(cars).flat()
export function blockWalls(nav,id){
 nav.poly(footprints[id])
 if(porches[id])railingWalls(nav,porches[id])
 if(!sheds[id])gardenEdges(nav,id)
 for(let [x,z,a,k] of cars[id]||[]){
  const [L,W]=specs[k]
  nav.rect(new Frame(null,x,z,a),0,0,L-.119,W-.065,.077)
 }
}
export function blockSite(d){
 if(!d.b.some(r=>r[0]===55803))return
 for(let r of d.b)if(footprints[r[0]])r[4]=footprints[r[0]].slice()
 for(const [id,z,w]of [[55801,180.673,1.873],[55800,194.926,1.856],[55799,210.779,1.816]]){
  surveyAprons(d,[[688.33+(z-151.73)*.32/122.03,z,-half,w,1.42,.419]],id)
 }
 surveyAprons(d,[[720.864,148.072,0,2.802,1.342,.495]],55803)
 d.s.push([7,rect(691.89,151.776,725.45,182.184)],[7,rect(691.893,182.229,737.563,243.131)])
 // The inventory describes an empty well here, but both the laser
 // returns and the 2025 images show two spreading crowns. Keep these
 // out of the marked driveway and leave the full through walk clear.
 d.t.push([699.34,148.873,3,10.363,4.544,.341,0,0,[3,103,13,8,58,45,5]],
  [707.848,148.886,3,12.279,5.879,.444,0,0,[3,-97,-11,6,46,39,15]],
  [716.178,148.908,5,6.158,2.232,.14,0,0,[5,-16,26,2,31,44,-4]])
 const keepTrees=d.t.filter(([x,z])=>x===724&&z===156||x===726.5&&z===200||x===711&&z===165||x===724&&z===169.5)
 // Shift raster canopy centres away from roofs and driveways. The
 // measured city street trees are kept at their inventory positions.
 for(let t of keepTrees){
  const [u,v]=t[0]===726.5?[728.863,202.751]:t[0]===711?[712.585,165.336]:t[1]===156?[724.576,155.278]:[724.205,171.342]
  t[0]=u;t[1]=v
 }
}
