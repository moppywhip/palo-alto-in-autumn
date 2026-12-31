// The rear lane follows the railway for most of its length, then jogs
// east under the end of the office canopy to meet Grant. The west row
// uses the existing city lot. Only the turning court needs an extension.
import {M,pi,rng} from './palette.js'
import {inside} from './mesh.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {east,floor} from './calParkFrame.js'
import {white,lead} from './calParkSpans.js'
import {carWalls} from './calParkSouthGarage.js'

const asphalt=0x8b847c,cement=0xbab1a0,line=0xdedac7,base=.143
// Cut the edge along the surveyed lot instead of a straight x constant.
// The tiled crossing projects .75 m beyond the edge under the umbrella.
const walk=[-277.26,2600.198,-273.441,2600.198,-273.441,2661.413,-276.851,2661.413,
 -276.851,2659.205,-277.073,2627.187,-277.847,2627.187,-277.847,2622.547,-277.105,2622.547]
const court=[-290.846,2659.123,-276.766,2659.092,-276.734,2661.219,-269.724,2661.779,
 -269.612,2674.883,-270.369,2676.874,-277.967,2677.84,-280.291,2677.997,-280.121,2666.7,
 -281.786,2663.786,-290.847,2663.592]
const row=[
 [2601.723,1,0x682a25],[2604.68],[2607.522],[2610.298],[2613.109,0,0x777270],
 [2615.928,4,0x343635],[2618.736,8,0xeae6da],[2621.432],[2624.271,2,0x3c4141],
 [2627.028,0,0xdad9d7],[2629.818],[2632.57],[2638.371],[2641.152],[2643.875,6,0x38434a],
 [2646.684],[2649.463,3,0xbcb8b6],[2652.227],[2654.992],[2657.817]
]
const nose=z=>-290.816+.0065*(z-2601)
const bays=row.filter(a=>a.length>1).map(([z,k,c])=>[nose(z)+2.803,z,pi,k,c,.124])
bays.push([-272.811,2666.47,.025,2,0x666566,base],[-272.748,2669.256,pi+.025,0,0xbdbeb6,base])
const cars=w=>w.lotCars.push(...bays)
function laneGrade(x,z){
 if(x> -277.849&&inside(x,z,walk))return .155
 if(z>2658&&inside(x,z,court))return base
 return null
}
export const laneGround={extent:[-290.857,2599.99,-269.588,2678.114],grade:laneGrade,extra:cars}

function stop(q,l,y){
 q.box(0,y+.074,0,.193,.147,1.518,cement,M.CONCRETE,31)
 if(l)for(let s of [-1,1])q.pole(0,.465*s,y+.144,.012,.027,lead,M.METAL,.027,6)
}
function spaces(f,l){
 for(let i=0;i<row.length;i++){
  let [z]=row[i],x=nose(z)
  const a=i&&i!==12?(row[i-1][0]+z)*.5:z-1.399
  f.flat(x+2.654,.131,a,5.549,.08,line,M.WHITELINE)
  if(i===11||i===19)f.flat(x+2.63,.13,z+1.375,5.532,.079,line,M.WHITELINE)
  stop(f.sub(x+.556,z),l,.124)
 }
 for(let i=0;i<=4;i++){
  const a=2662.289+i*2.784
  f.sub(-272.637,a,.025).flat(0,.152,0,5.433,.085,line,M.WHITELINE)
  if(i!==4)stop(f.sub(-270.397,a+1.425,.025),l,base)
 }
 // The transverse hatched aisle connects the accessible spaces to
 // the recessed office entrance. Keep the two central edges unpainted.
 for(const z of [2634.213,2636.475])f.flat(-283.711,.132,z,13.507,.089,line,M.WHITELINE)
 for(let i=0;i<12;i++)f.sub(-289.486+i*1.037,2635.34,.868).flat(0,.137,0,2.779,.088,line,M.WHITELINE)
 for(const z of [2631.244,2639.534]){
  f.flat(-288.041,.133,z,1.493,1.387,0x426d98,M.ROAD)
  if(l){
   const q=f.sub(-288.041,z,east)
   // An original, simple wheel and seated figure, viewed from the aisle.
   for(let i=0;i<14;i++){
    const p=t=>[-.153+.346*Math.cos(t),.145,.144+.349*Math.sin(t)]
    q.pipe(p(i*.331-.57),p((i+1)*.331-.57),.033,line,M.WHITELINE,.033,5,false)
   }
   q.pole(-.159,-.464,.136,.014,.109,line,M.WHITELINE,.11,9)
   q.flat(-.114,.151,-.152,.104,.395,line,M.WHITELINE)
   q.flat(.091,.156,.059,.516,.077,line,M.WHITELINE)
   q.sub(.408,.226,-.426).flat(0,.164,0,.088,.396,line,M.WHITELINE)
  }
 }
}

function hedge(f,l,g){
 for(let [a,b]of [[2599.732,2609.203],[2611.998,2627.215],[2628.181,2658.823]]){
  const d=b-a,w=(b+a)/2,x=nose(w)-.249
  if(g){g.rect(f,x-.104,w,.376,d,.04);continue}
  f.box(x,.171,w,.175,.127,d,cement,M.CONCRETE)
  const r=rng(Math.round(w*3))
  for(let j=a+.41;j<b-.35;j+=1.489)bush(f,x-.227,.118,j,.503,r.b(.746,1.359),r.pick([0x465e38,0x5f6e36,0x557042]),r,1)
 }
 const eastTree=f.sub(-277.103,2598.606)
 if(g)g.rect(eastTree,0,.14,1.644,3.317,.04)
 else{
  const r=rng(395)
  eastTree.box(0,.151,.008,1.702,.098,3.131,0x655039,M.SOIL)
  for(const s of [-1,1]){
   eastTree.box(.834*s,.185,0,.079,.106,3.164,cement,M.CONCRETE)
   eastTree.box(0,.187,1.562*s,1.596,.113,.077,cement,M.CONCRETE)
  }
  for(let j of [-1,1]){
   for(let i=-1;i<2;i++)bush(eastTree,j*.511,.206,i*.969,.438,.472,0x718336,r,1,0xf1b934)
   if(l)tuft(eastTree,j*.173,.192,1.222*j,.754,.592,0x637137,rng(176+j))
  }
  eastTree.pole(-.398,-.887,.185,2.208,.032,0x746c5c,M.METAL,.031,6)
  const notice=eastTree.sub(-.398,-.899,pi-.19)
  notice.box(0,2.168,0,.424,.611,.064,white,M.METAL)
  if(l)sign(notice,0,2.136,.049,.396,.202,'PRIVATE',0x803526)
 }
}

export function serviceLane(f,l,g){
 hedge(f,l,g)
 if(g){
  carWalls(f,g,bays)
  return
 }
 floor(f,court,base,asphalt,M.ROAD)
 floor(f,walk,.155,cement,M.CONCRETE)
 for(let i=0;i<19;i++)f.flat(-275.271,.159,2602.217+i*3.168,3.242,.023,0x83796b,M.CONCRETE)
 spaces(f,l)
}
