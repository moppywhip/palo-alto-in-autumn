import {Frame} from './mesh.js'
import {pi,M,tint} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {pediment,sash} from './carpentry.js'
import {hipped,transomDoor,sconce} from './woodwork.js'
import {specs} from './motors.js'
import {house620,house626,house644} from './hamiltonHomes.js'
import {apartments636,cutCourt,courtWalls} from './hamiltonCourt.js'
import {gardenWalls} from './hamiltonGardens.js'
import {half,white,railingWalls} from './websterPorches.js'

const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const shapes={
 55793:[728.009,157.948,728.009,169.109,729.088,169.109,729.088,173.721,
  736.884,173.721,736.884,169.109,737.175,169.109,737.175,157.948],
 55792:[744.096,157.818,744.096,161.756,742.83,161.756,742.83,174.617,746.416,174.617,
  746.416,171.686,748.916,171.686,748.916,174.153,751.47,174.153,751.47,171.686,751.482,171.686,
  751.482,157.818,750.268,157.818,750.268,159.024,748.23,159.024,748.23,157.818],
 55791:[771.554,159.435,771.554,164.488,773.631,164.488,773.631,171.517,
  781.912,171.517,781.912,159.435],
 63918:rect(726.167,175.722,730.171,181.941),
 55795:rect(738.305,182.48,743.627,188.386),
 55794:rect(743.775,193.238,750.222,204.258),
 55790:rect(776.829,175.913,783.52,181.968)
}
const frontSteps={55793:'h620',55792:'h626',55791:'h644'}
const cars={
 55793:[[726.224,169.051,-1.546,6,0x747878,.143]],
 55792:[[740.481,164.423,1.568,0,0xebe9e3,.142]],
 55877:[[758.152,164.283,-1.568,1,0x592c2d,-.939],
  [764.492,164.137,1.572,3,0x858887,-.938],[762.954,175.244,.008,0,0xe1ded7,-1.034]],
 55791:[[784.043,170.271,-1.561,2,0x404b58,.144]]
}
const garages={
 63918:[1,2.289,3.048,0xd9c9ad,0x61574f],
 55795:[2,2.278,3.358,0xdddccf,0x5b5854],
 55790:[2,2.434,3.674,0xdacdb8,0x6f6258]
}
function shed(b,l,id){
 const [n,y,peak,c,r]=garages[id],[x,z,,,X,Z]=shapes[id],w=X-x,d=Z-z
 const q=new Frame(b,(x+X)/2,z,pi)
 q.box(0,y*.5+.033,-d/2,w,y-.061,d,c,id===63918?M.STUCCO:M.CLAP,15)
 if(id===55795){
  pediment(q,0,y,0,w,peak-y,d+.144,white,c,r,l)
  const rear=q.sub(0,-d,pi),u=w/2
  b.tri(rear.p(-u,y,0),rear.p(u,y,0),rear.p(0,peak,0),c,M.CLAP,[0,0,1])
  rear.box(0,y-.043,0,w+.111,.117,.171,white,M.PLANK)
 }else hipped(q.sub(0,-d/2),w+.448,d+.439,y,peak,r,white,l,.196)
 const bW=n===2?(w-.622)/2:2.894
 for(let j=0;j<n;j++){
  const u=(j-(n-1)*.5)*(bW+.175)
  q.box(u,1.157,.013,bW+.166,2.132,.106,white,M.PLANK)
  q.box(u,1.161,.072,bW,2.003,.054,0x574937,M.PLANK)
  q.front(u,1.167,.109,bW-.051,1.973,c,M.PLANK)
  if(l)for(let i=0;i<4;i++)for(let k=0;k<4;k++){
   const X=u+(i-1.5)*bW*.24,Y=.426+k*.489
   q.front(X,Y,.117,bW*.214,.403,tint(c,.714),M.PLANK)
   q.box(X,Y,.124,bW*.184,.353,.022,k===3?0x7b807b:c,k===3?M.WINDOW:M.PLANK)
  }
  if(l)q.box(u,.987,.151,.189,.04,.068,0x554f45,M.METAL)
 }
 if(id!==63918)sconce(q,0,2.011,.148,l)
}
function backHouse(b,l){
 const q=new Frame(b,746.999,193.238,pi),c=0xd7d1bd
 q.box(0,1.484,-5.51,6.447,2.908,11.02,c,M.CLAP)
 hipped(q.sub(0,-5.51),7.182,11.731,2.903,4.239,0x635e56,white,l,.306)
 transomDoor(q.sub(.219,0),0,.27,0x675541,white,l)
 for(let s of [-1,1]){
  sash(q,s*1.941,1.657,.009,1.388,1.363,2,white,l,1)
  const side=q.sub(s*3.224,-5.51,-half*s)
  for(let x of [-3.551,-.11,3.551])sash(side,x,1.631,.011,1.116,1.393,1,white,l,2)
 }
}
export const hamiltonHomes={55793:house620,55792:house626,55877:apartments636,55791:house644,55794:backHouse}
for(const id in garages)hamiltonHomes[id]=(b,l)=>shed(b,l,+id)
export const hamiltonParking=Object.values(cars).flat()
export function hamiltonWalls(g,id){
 if(id===55877)courtWalls(g)
 else g.poly(shapes[id])
 if(frontSteps[id])railingWalls(g,[frontSteps[id]])
 gardenWalls(g,id)
 for(const [x,z,a,type]of cars[id]||[]){
  const [L,W]=specs[type]
  g.rect(new Frame(null,x,z,a),0,0,L-.105,W-.059,.067)
 }
}
export function hamiltonSite(d){
 if(!d.b.some(t=>t[0]===55877))return
 for(let r of d.b)if(shapes[r[0]])r[4]=shapes[r[0]].slice()
 cutCourt(d)
 for(let [id,x,r]of [[55793,726.239,1.795],[55792,740.412,1.938],[55877,755.594,2.498],[55877,763.711,2.155],[55791,784.287,1.849]]){
  surveyAprons(d,[[x,148.073,0,r,1.351,.437]],id)
 }
 d.s.push([7,rect(725.475,151.761,737.564,182.164)],
  [7,rect(737.589,151.743,752.818,185.315)],[7,rect(766.357,151.766,785.79,182.34)])
 for(let t of d.t){
  if(t[0]===724&&t[1]===156){t[2]=3;t[8][0]=16}
  if(t[0]===754.5&&t[1]===180.5)t[1]=181.214
 }
 const s=d.shrub
 if(!s)return
 let j=0
 for(let i=0;i<s.length;i+=3){
  const x=s[i]/8,z=s[i+1]/8
  if(x>725.471&&x<785.84&&z>151.534&&z<(x>737.575&&x<752.933?185.276:182.152))continue
  s[j++]=s[i];s[j++]=s[i+1];s[j++]=s[i+2]
 }
 s.length=j
}
