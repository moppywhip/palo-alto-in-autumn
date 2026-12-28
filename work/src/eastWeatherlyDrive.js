// Homer Avenue drops to a secured below-grade vehicle gate on the
// east property line. The grade stays continuous across the sidewalk.
import {M,clamp,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {surveyAprons} from './surveyAprons.js'
import {pair,border} from './eastHomeParts.js'
import {base,pale,trim} from './eastWeatherlyWood.js'

export const gardens315=[
 {x:199.376,z:408.891,stepZ:411.821,bridge:396.786,l:193.363,r:204.71},
 {x:232.894,z:409.258,stepZ:411.786,bridge:394.726,l:227.557,r:238.441}
]
const low=-2.412,lip=.148,curb=417.486
const a=251.659,b=257.934,n=394.93,t=398.357,start=413.646
const w=b-a,X=(a+b)/2,h=pi/2
const stone=0xc4b399,bronze=0x58483c,drive=0xbaa994,grille=0x393531
export const porch=.493,steps=.363
export const driveAt=z=>low+(lip-low)*clamp((z-t)/(start-t))

export function weatherlyGrade(x,z){
 if(x<176||x>261||z<394.75||z>414.169)return null
 if(x>=a-.01&&x<=b+.01&&z>=n)return driveAt(z)
 if(z<408.75)return null
 for(let gate of gardens315){
  const u=x-gate.x
  if(Math.abs(u)>1.365||z<gate.z||z>gate.stepZ+.022)continue
  return .145+(porch-.145)*clamp((gate.stepZ-z)/(3*steps))
 }
 // Grade of the walkway returning west at the east entry.
 if(x>226.641&&x<231.663&&z>409.384&&z<410.728)return .151+(porch-.151)*clamp((x-226.69)/4.792)
 return null
}
// The street elevation survey includes balcony eaves. Restore the
// ground recesses as well as the smaller of the two corner courts.
const plan=[
 182.61,383.642,218.215,383.642,218.215,373.383,
 253.283,373.383,253.283,n,251.081,n,251.081,397.039,249.185,397.039,
 249.185,409.137,238.441,409.137,238.441,409.258,227.557,409.258,
 227.557,409.463,219.277,409.463,219.277,407.579,213.108,407.579,
 213.108,409.463,204.71,409.463,204.71,408.891,193.363,408.891,
 193.363,409.232,184.446,409.232,184.446,395.317,182.61,395.317
]
export function installWeatherly(d){
 const r=d.b.find(row=>row[0]===59633)
 if(!r)return
 r[4]=plan.slice()
 r[5]=10
 r[6]=8.227
 r[7]=[8,10,12,14,16,18,20,21,23]
 // The bench at Homer has masonry arms and a standing pergola. Its
 // survey point is the center of the seat, behind the line of columns.
 if(d.features?.bench)d.features.bench=d.features.bench.filter(([x,z])=>x!==216.3||z!==412)
 if(d.t)for(let t of d.t){
  if(t[0]===256.25&&t[1]===399.75)t[0]=258.891
 }
 if(d.shrub)for(let j=d.shrub.length-3;j>=0;j-=3){
  const x=d.shrub[j]/8,z=d.shrub[j+1]/8
  if(x>180.667&&x<258.41&&z>397.097&&z<417.329||x>179.588&&x<184.74&&z>382.642&&z<400.277)d.shrub.splice(j,3)
 }
 if(!d.s||!d.k)return
 surveyAprons(d,[[X,curb,pi-.000337,w*.5+.416,1.439,.491]],59633)
 // One cut, wholly inside the original land tile. Leave the curb and
 // sidewalk rings (including other survey cuts on the same tile) intact.
 const i=d.s.findIndex(([kind,p])=>kind===0&&p[0]===228&&p[1]===380)
 if(i===-1)throw Error('The 315 Homer drive needs its land tile')
 d.cutwalk[i]=(d.cutwalk[i]||[d.s[i]]).map(([kind,p,...holes])=>[
  kind,p,...holes,[a,n,b,n,b,start,a,start]
 ])
}
function gate(f,l){
 const y=low+1.13
 f.box(X,y,n,w+.227,2.351,.16,0x2c2622,M.MATTE)
 f.box(X,-.123,n+1.063,w+.061,.436,2.207,0x605343,M.AGGREGATE)
 f.box(X,.134,n+2.086,w+.168,.398,.162,stone,M.STUCCO)
 f.flat(X,.146,n+.916,w,2.091,0x6f7041,M.GRASS)
 if(!l)return
 f.box(X,-.304,n+1.723,.689,.095,.213,0xffd998,M.GLOW)
 for(let k of pair)f.box(X+k*.394,-.307,n+1.733,.07,.134,.276,grille,M.METAL)
 // A nearly opaque roller grill lets through slim, cool reflections.
 for(let i=0;i<=12;i++){
  const v=low+.081+.166*i
  f.front(X,v,n+.089,w-.101,.121,0x4a4744,M.METAL)
  if(l===2)f.box(X,v+.069,n+.102,w-.119,.021,.027,0x666159,M.METAL,29)
 }
 for(let i=0;i<5;i++)f.box(a+.206+(w-.412)*i/4,y,n+.124,.052,2.192,.094,0x534e4a,M.METAL,15)
 for(let [x,z]of [[X+.455,n+1.1],[b-.913,n+1.08]])border(f.sub(x,z),l,1.576,.974,.878,0x425733,0,589+x,true)
}
function rails(f,l){
 for(let s of pair){
  const x=X+s*.5*w,y=s<0?.926:.799
  f.box(x,(low+y)/2,(start+n)/2,.224,y-low,start-n+.073,stone,M.STUCCO,15)
  f.box(x,y,(start+n)/2,.256,.079,start-n+.167,pale,M.LIMESTONE)
  const q=f.sub(x,0,h)
  const Z=s<0?409.028:412.425
  for(let j=0;j<=8;j++)q.box(n+(Z-n)*j/8,y+.469,0,.071,.953,.076,grille,M.METAL)
  for(let railY of [.169,.903])q.box((Z+n)/2,y+railY,0,Z-n,.057,.058,bronze,M.METAL)
  if(l){
   const count=Math.round((Z-n)/.15)
   for(let j=1;j<count;j++)if(j*8%count)q.box(n+(Z-n)*j/count,y+.555,.007,.022,.834,.029,grille,M.METAL,15)
   for(let j=1;j<=4;j++){
    const z=n+j*3.276,Y=driveAt(z)+1.12
    const m=f.sub(x-s*.119,z,s*h)
    m.box(0,Y,.022,.205,.142,.034,bronze,M.METAL)
    m.box(0,Y-.016,.043,.169,.07,.026,0xffdeb6,M.GLOW)
   }
  }
 }
}
function paving(f,l){
 f.flat(X,low,(n+t)*.5,w,t-n,0x776e62,M.AGGREGATE)
 f.flat(X,lip,413.933,w,.574,drive,M.AGGREGATE)
 f.b.quad([a,low,t],[a,lip,start],[b,lip,start],[b,low,t],drive,M.AGGREGATE,[0,.986,-.165],[0,0,w/4.35,3.42])
 if(!l)return
 const R=rng(315)
 for(let j=1;j<=65;j++){
  let z=t+j*(start-t)/66
  f.flat(X,driveAt(z)+.006,z,w-.159,.039,tint(0x977b65,R.b(.862,1.116)),M.AGGREGATE)
 }
 f.flat(X,low+.011,t-.118,w-.251,.212,grille,M.METAL)
 if(l===2)for(let i=0;i<92;i++)f.flat(a+.167+(w-.344)*i/91,low+.017,t-.117,.024,.199,0x79756e,M.METAL)
}
function sideGate(f,l){
 const g=f.sub(250.318,412.196)
 for(let s of pair){
  g.box(.977*s,1.012,0,.331,1.729,.358,base,M.SPLITFACE,31)
  g.box(.977*s,1.917,0,.428,.096,.422,stone,M.LIMESTONE)
 }
 for(let y of [.274,1.462])g.box(0,y,0,1.703,.068,.066,grille,M.METAL)
 for(let j=-8;j<=8;j++){
  const H=1.407+.27*(1-j*j/69)
  g.box(.098*j,.207+H/2,0,.033,H,.035,grille,M.METAL,15)
 }
 g.box(.617,1.057,.032,.214,.229,.07,bronze,M.METAL)
 f.flat(250.39,.152,411.619,1.804,5.071,0xaf9b83,M.AGGREGATE)
 const p=f.sub(a-.295,413.587,.18)
 p.pole(0,0,.122,2.659,.041,0xa7a294,M.METAL,.041,8)
 p.box(0,2.298,.043,.422,.668,.054,0x2f5c93,M.METAL)
 if(!l)return
 p.front(0,2.297,.074,.391,.628,trim)
 p.front(0,2.293,.079,.366,.607,0x23528d)
 sign(p,0,2.477,.088,.307,.047,'PRIVATE',trim,'Narrow',648,1)
 sign(p,0,2.418,.088,.287,.048,'PARKING',trim,'Narrow',641,1)
 for(let j=0;j<9;j++)p.front(0,2.317-j*.028,.089,j%3?.292:.311,.009,0xdddccf)
}
export function weatherlyDrive(f,l,g){
 if(g){
  g.rect(f,X,n+.98,w,2.085,.103)
  for(let x of [a,b])g.wall(x,n,x,start,.153)
  g.rect(f,250.318,412.196,2.021,.343,.097)
  g.disc(a-.295,413.587,.054)
  return
 }
 gate(f,l)
 rails(f,l)
 paving(f,l)
 sideGate(f,l)
}
