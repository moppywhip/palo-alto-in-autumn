// The front path is on College. Around the corner are the two doors,
// a short concrete apron and the lighter drive to the next building.
import {ash,apron,wall} from './calAshPlan.js'
import {M,pi,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {lot,row,hedge,tarmac} from './calYaleLots.js'
import {fence} from './calCollegeWestYards.js'
import {span} from './willowApproachCraft.js'

const f=ash(null),walk=0xbaaa91,bark=0x795a3b,oak=0x855c42,sod=0x788141
export const grounds=apron(),garageDrive=apron()
const stair=-336.276
grounds.put(f,[-348.876,-190.869,-326.16,-190.763,-326.008,-162.233,
 -337.424,-162.305,-337.56,-155.39,-348.817,-155.451],.144,sod,M.GRASS)
// The last street tree has its own well between the sloping aprons.
grounds.put(f,[-324.358,-186.516,-323.665,-186.513,-323.577,-161.56,
 -324.301,-161.568],.145,0x775e46,M.SOIL)
garageDrive.slab(-324.569,-323.662,-155.952,-153.807,0x80634b,M.SOIL,.145)
grounds.slab(-330.794,-326.851,-184.7,-170.236,bark,M.SOIL,.151)
grounds.slab(-340.637,-336.64,-190.32,-187.422,bark,M.SOIL,.15)
grounds.slab(-335.746,-327.116,-190.047,-188.824,bark,M.SOIL,.15)
grounds.slab(stair-.707,stair+.707,-191.507,-187.619,walk,M.CONCRETE,.159)
grounds.slab(-337.693,-331.091,-186.813,-184.622,0xae8664,M.PLANK,.608)
for(let j=0;j<3;j++){
 const z=-187.755+j*.316
 grounds.slab(stair-.778,stair+.778,z,z+.314,0xb5a28a,M.CONCRETE,.27+.113*j)
}
// Both curbs lower independently on opposite sides of the street tree.
garageDrive.put(f,[-330.99,-161.818,-325.83,-160.774,-325.806,-156.253,
 -331.07,-155.361],.158,0xbda987,M.CONCRETE)
garageDrive.put(f,[-352.763,-154.364,-332.61,-154.153,-325.834,-153.823,
 -325.914,-148.338,-333.264,-147.898,-352.837,-147.855],tarmac,0xb09b84,M.GRAVEL)
garageDrive.slab(-353.047,-342.317,-149.87,-147.995,0x817145,M.GRASS,.157)
export const car=lot(
 row(-334.719,-152.658,0,0,.019,[[6,12,true]],5.27,false),
 row(-338.081,-149.158,0,0,-.017,[[1,2,true]],5.27,false)
)

function clipped(f,l,g,x,z,X,Z,h){
 const q=span(f,x,z,X,Z)
 if(g)return g.rect(q,0,0,q.len,.714,.044)
 const r=rng(44496+Math.floor(z*10))
 q.box(0,.161+h*.49,0,q.len,h*.911,.798,0x405221,M.SHRUB,31)
 if(!l)return
 const n=Math.ceil(q.len/.597)
 for(let j=0;j<n;j++){
  const w=q.len*((j+.5)/n-.5),c=tint(0x56672b,r.b(.797,1.236))
  bush(q,w,.143,r.b(-.061,.061),.633,h*r.b(1.083,1.166),c,r,1,j%12===1?0xf6d68f:0)
  if(l===2&&j%2===0)tuft(q,w,.151,-.446,r.b(.201,.412),.319,0x826f30,r)
 }
}
function iron(q,l,g,a,b){
 if(g)return wall(g,q,a,0,b,0,.03)
 const w=b-a
 for(let y of [.337,1.023])q.box((a+b)/2,y,0,w,.052,.044,0x38403c,M.IRON)
 const n=Math.ceil(w/.161)
 for(let i=0;i<=n;i++){
  if(!l&&i%3)continue
  let x=a+w*i/n
  q.box(x,.642,.024,.019,.923,.022,0x222827,M.IRON,15)
  if(l===2)q.pole(x,.024,1.103,.082,.021,0x282928,M.IRON,.004,4)
 }
}
function flowerBed(f,l){
 const r=rng(4392)
 for(let [x,z,w,h,c] of [[-331.8,-188.226,1.27,1.36,0x937039],
  [-333.612,-188.739,.969,.803,0x795336],[-334.737,-188.597,.67,.725,0x6b7837],
  [-338.339,-189.544,.944,1.065,0x666a37],[-339.787,-187.022,1.112,1.413,0x826f35],
  [-328.878,-184.271,1.293,.948,0x577344],[-330.076,-174.452,1.513,1.523,0x726c3b]])
  bush(f,x,.151,z,w,h,c,r,1,0xebad61)
 if(l!==2)return
 for(let j=0;j<23;j++){
  const x=r.b(-334.956,-329.57)
  tuft(f,x,.149,r.b(-190.501,-189.749),r.b(.313,.563),r.b(.383,.554),0x61702c,r)
 }
 for(let i=0;i<15;i++)tuft(f,r.b(-327.931,-327.152),.147,r.b(-170.24,-162.817),.55,.517,0x778442,r)
}

function arbor(f,l){
 // A metal hoop over the cedar gate into the back garden.
 const a=f.sub(-326.713,-163.068,-pi/2)
 const radius=.798,base=1.641
 for(let s of [-1,1]){
  for(let z of [-.492,.163])a.pole(s*radius,z,.103,base-.103,.024,0x343931,M.IRON,.024,5)
  if(l)for(let i=0;i<5;i++)a.box(s*radius,.422+i*.28,-.163,.028,.027,.68,0x404637,M.IRON)
 }
 const point=(j,z)=>[radius*Math.cos(j*pi/12),base+.558*Math.sin(j*pi/12),z]
 for(let j=0;j<12;j++){
  for(let z of [-.492,.163])a.pipe(point(j,z),point(j+1,z),.022,0x373d34,M.IRON,.022,6)
  if(j%2===0)a.pipe(point(j,-.512),point(j,.171),.021,0x373d34,M.IRON,.021,5)
 }
 if(!l)return
 const r=rng(53729)
 for(let j=0;j<11;j++){
  const [x,y,z]=point(j,r.b(-.386,.098))
  if(j<4||j>7)bush(a,x,y-.151,z,.264,.389,r.pick([0x657036,0x636e29,0x4e5520]),r,1,0xb35b41)
 }
 for(let s of [-1,1])bush(a,s*.842,.172,-.361,.346,1.754,0x52612b,r,1,0xc4856d)
}
export function garden(f,l,g){
 clipped(f,l,g,-326.756,-189.59,-326.544,-170.149,1.816)
 clipped(f,l,g,-326.748,-189.705,-330.129,-189.74,1.687)
 clipped(f,l,g,-326.613,-155.069,-334.643,-155.069,1.354)
 hedge(f,g,l,-343.922,-189.329,-341.393,-189.332,1.236,1.081,.153)
 fence(f,l,g,[-326.654,-169.946],[-326.621,-161.971],oak,1.25,true)
 fence(f,l,g,[-326.698,-161.89],[-330.946,-161.968],oak,1.251,true)
 fence(f,l,g,[-348.869,-155.192],[-348.828,-147.965],0x755441,1.858)
 fence(f,l,g,[-337.618,-155.239],[-348.616,-155.442],0x71503b,1.736)
 const rail=f.sub(0,-189.494,.004)
 // The entrance lines up with the front path between the planters.
 iron(rail,l,g,-335.471,-326.695)
 iron(rail,l,g,-347.783,-337.104)
 if(g)return
 arbor(f,l)
 if(!l)return
 flowerBed(f,l)
 const r=rng(518643)
 if(l===2){
  for(let i=0;i<41;i++){
   const z=r.b(-186.091,-161.736)
   tuft(f,r.b(-324.267,-323.786),.146,z,r.b(.047,.163),r.b(.08,.186),r.pick([0x9b733e,0x88764a,0x8b8446]),r)
  }
  for(let i=0;i<15;i++)
   tuft(f,r.b(-345.5,-329.87),.146,r.b(-151.414,-150.582),r.b(.079,.204),.082,0x90904a,r)
 }
 for(let i=-1;i<2;i++){
  f.flat(stair,.161,-189.746+i*1.186,1.39,.013,0x8b7f6e,M.MATTE)
 }
 // Recessed joints on the smooth apron and the unpaved drive alongside.
 for(const z of [-159.727,-157.389])
  f.flat(-328.404,.16,z,4.872,.015,0x897866,M.MATTE)
 for(const z of [-151.815,-150.205]){
  const strip=span(f,-350.4,z-.015,-326.082,z+.221)
  strip.flat(0,.149,0,strip.len,.379,0xbfa88c,M.GRAVEL)
 }
}
