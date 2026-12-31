// Sloping planting at the Grant corner, the Ash driveway and the
// shaded yard behind the Sherman storefronts.
import {M,pi,rng,cos,sin} from './palette.js'
import {inside} from './mesh.js'
import {span,ring,facet} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {guard} from './calBirchJoinery.js'
import {grantCorner} from './calBirchAshCorners.js'
import {apron} from './calBirchAshLanding.js'
import {sign} from './atlas.js'

const slope=[-14.642,192.776,-14.642,188.949,-11.437,188.949,-11.437,185.119,-7.613,185.119,-7.539,190.933,-8.353,192.033,-8.961,192.854]
const soil=.159,soilColor=0x674634
function slopingBed(f,l,g){
 const r=rng(2408)
 const bed=ring(f,slope)
 if(g)return g.poly(bed)
 // Join the facets on the slope's diagonal, so the roots sit flush.
 const H=(x,z)=>.198+.391*Math.min(-7.489-x,192.897-z)
 facet(f,[-14.642,192.776,-14.642,188.949,-11.437,188.949,-8.353,192.033,-8.961,192.854],(x,z)=>.198+.391*(192.897-z),soilColor,M.SOIL)
 facet(f,[-11.437,188.949,-11.437,185.119,-7.613,185.119,-7.539,190.933,-8.353,192.033],(x,z)=>.198+.391*(-7.489-x),0x6c4934,M.SOIL)
 for(let i=0,j=slope.length-2;i<slope.length;j=i,i+=2){
  const h=(x,z)=>f.p(x,.198+.391*Math.min(-7.489-x,192.897-z),z)
  f.b.quad(f.p(slope[j],apron,slope[j+1]),f.p(slope[i],apron,slope[i+1]),h(slope[i],slope[i+1]),h(slope[j],slope[j+1]),soilColor,M.SOIL)
 }
 for(let [x,z,s]of [[-11.708,189.691,1.518],[-8.017,185.517,.886],[-9.657,191.922,.921],[-8.063,190.344,.633]]){
  flax(f.sub(0,0,0,H(x,z)),l,r,x,z,s,false)
 }
 for(let [x,z]of [[-9.132,188.102],[-13.241,191.541],[-11.615,190.986],[-10.584,187.435],[-12.732,190.462],[-10.511,189.873]]){
  bush(f,x,H(x,z)-.042,z,r.b(.296,.554),r.b(.283,.407),r.pick([0x607039,0x656740,0x829648]),r,l,0xc07738)
 }
 for(let i=0;i<26;i++){
  const x=r.b(-14.389,-7.817),z=r.b(185.713,192.571)
  if(!inside(x,z,slope))continue
  tuft(f,x,H(x,z)-.066,z,r.b(.276,.627),r.b(.242,.579),0x9b9a4f,r)
 }
 // New growth by the landing. Narrow branching is visible above the wall.
 const p=f.sub(-10.386,186.213,0,H(-10.386,186.213))
 p.pole(0,0,-.026,2.467,.042,0x695136,M.BARK,.016,6)
 for(let j=0;j<7;j++){
  const a=p.sub(0,0,j*2.399),y=1.044+.161*j,h=y+r.b(.315,.786)
  a.pipe([0,y,0],[.438,h,.023],.021,0x70583f,M.BARK,.008,5)
  if(l)for(let i=0;i<3;i++)a.b.spray(a.p(.251+i*.081,h-.076+i*.046,.033),j,.064,.162,.159,.179,0xb68835,M.LEAF,[.238,.904,.259],.921)
 }
 const board=f.sub(-8.173,186.738,-pi*.336, .387)
 for(let x of [-.39,.39])board.pole(x,0,-.176,1.196,.023,0x45413a,M.METAL,.023,6)
 board.box(0,.704,0,.851,.752,.064,0x34453f,M.METAL,63)
 for(let y of [.411,.679,.929])board.front(0,y,.041,.776,.179,0xf0dfc6,M.METAL)
 sign(board,0,.925,.049,.711,.073,'MAYFIELD MANOR',0x384440,'Serif',620,2)
 sign(board,0,.677,.05,.587,.077,'APARTMENTS',0x4a584b,'Sans',550,3)
 sign(board,0,.415,.049,.583,.083,'408 GRANT',0x384440,'Sans',600,2)
}
const strips=[
 [-15.084,165.139,-7.269,165.139,-7.204,173.279,-15.139,173.113],
 [-14.936,177.871,-7.398,177.66,-7.258,179.999,-14.859,180.035],
 [-56.642,186.462,-20.329,186.469,-20.391,192.313,-56.628,192.288]
]
function shrubBeds(f,l,g){
 const r=rng(40861)
 for(let [i,p]of strips.entries()){
  const bed=ring(f,p)
  if(g){g.poly(bed);continue}
  f.b.poly([bed],soil,i===2?0x6a503b:0x57402d,M.SOIL)
  if(i===2)for(let x=-56.1;x< -21.11;x+=1.419){
   const z=r.b(188.739,190.844),h=r.b(.421,.774)
   if(x< -37&&x> -41.7)continue
   bush(f,x,soil,z,.752,h,r.pick([0x496139,0x5c6d41,0x5e6136]),r,l,x> -28?0xd89953:0)
  }
 }
 if(g)return
 const p=f.sub(0,0,0,soil)
 for(let [x,z,n,h]of [[-11.089,172.296,3,1.19],[-7.884,171.912,2,.79],[-8.222,165.985,2,1.24],[-9.828,178.956,3,.702],
  [-14.181,178.966,3,.771],[-23.841,191.418,3,.932],[-28.612,188.36,5,.834]]){
  for(let i=0;i<n;i++){
   const u=x-.508*i,v=z+r.b(-.448,.41)
   flax(p,l,r,u,v,h*r.b(.79,1.077),i%4===1)
   tuft(p,u+.223,0,v,.512,.337,0x94a254,r)
  }
 }
 for(let t=0;t<16;t++){
  const u=r.b(-14.009,-7.526),v=r.b(166.124,172.785)
  bush(f,u,.143,v,r.b(.126,.42),r.b(.184,.436),r.pick([0x445f35,0x7e8241,0x6d713e]),r,l,t%4?0:0xd89d62)
 }
}
function driveway(f,l,g){
 const edges=[[-7.286,173.581,-14.984,173.173],[-14.959,177.833,-7.309,177.475]]
 for(let line of edges){
  if(g){guard(g,f,...line,.092);continue}
  const q=span(f,...line)
  q.box(0,.214,0,q.len,.159,.197,0xae9882,M.CONCRETE,31)
 }
 if(g)return
 const p=[...edges[0],...edges[1]]
 f.b.poly([ring(f,p)],.151,0xa69a8a,M.CONCRETE)
 if(l)for(let i=0;i<3;i++)f.flat(-15.073+i*3.806,.155,175.512,.021,3.86,0x665442,M.METAL)
}
function timber(f,g,l,u,v,U,V){
 if(g)return guard(g,f,u,v,U,V,.108)
 const q=span(f,u,v,U,V),n=Math.ceil(q.len/2.587)
 q.box(0,1.026,0,q.len,1.826,.05,0x675039,M.VERTICAL_SIDING,3)
 for(let j=0;j<=n;j++)q.box(q.len*(j/n-.5),1.039,0,.109,1.921,.104,0x62503c,M.PLANK,31)
 for(let y of [.353,1.719])q.box(0,y,.044,q.len,.113,.078,0x755a40,M.PLANK,61)
 q.box(0,1.952,.001,q.len+.043,.078,.129,0x877254,M.PLANK,61)
 if(l)for(let j=0;j<n;j++)for(let i=0;i<9;i++){
  const x=q.len*((j+(i+.5)/9)/n-.5)
  q.front(x,1.026,.032,.018,1.804,0x4c3a2b,M.PLANK)
 }
}
export function planting(f,l,g){
 grantCorner(f,l,g)
 slopingBed(f,l,g)
 shrubBeds(f,l,g)
 driveway(f,l,g)
 timber(f,g,l,-8.146,142.557,-8.151,144.989)
 timber(f,g,l,-8.294,145.028,-8.51,165.037)
 timber(f,g,l,-8.619,165.044,-15.19,165.068)
}
