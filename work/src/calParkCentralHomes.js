// The two taller condominium wings step away from California Avenue,
// mirrored about their paired flat roofs. The lower wing at the station
// has a blank end wall and a clay-tile roof wrapped around a recessed top.
import {M,pi,rng} from './palette.js'
import {archBand,door} from './millwork.js'
import {pots,bush} from './garden.js'
import {solid,site,glass,plant,west,east,south} from './calParkFrame.js'
import {stucco,white,shaded,lead,stone,ink,tile,eaves,terra,chimney,darkWindow,drain} from './calParkSpans.js'
import {stationWall,wallGrade} from './calParkGardenWall.js'

const row=f=>f.sub(295.15,21.42,.055)
function hipped(q,w,d,y,Y,t){
 const h=w/2+.101,k=d/2+.136
 const ring=(a,b,H)=>[[-a,-b],[-a,b],[a,b],[a,-b]].map(([x,z])=>q.p(x,H,z))
 const ends=ring(h,k,y),caps=ring(h-t,k-t,Y)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  q.b.quad(ends[i],ends[j],caps[j],caps[i],tile,M.FRENCH_TILE)
  q.b.tube(ends[i],ends[j],.121,.121,eaves,M.PLANK,5,false)
  q.b.tube(ends[i],caps[i],.081,.081,terra,M.FRENCH_TILE,6,false)
  q.b.tube(caps[i],caps[j],.087,.087,terra,M.FRENCH_TILE,7,false)
 }
 q.b.quad(...caps,0xa69d8c,M.GRAVEL)
}
function arch(q,l,x){
 const a=q.sub(x,0),r=.663,spring=4.865,n=l?12:7
 const p=j=>a.p(-r*Math.cos(j*pi/n),spring+r*Math.sin(j*pi/n),.031)
 for(let j=0;j<n;j++)a.b.tri(p(j),p(j+1),a.p(0,spring,.03),ink,M.IRON)
 a.front(0,3.629,.024,r*2,2.476,lead,M.STUCCO)
 a.front(0,4.117,.031,1.094,1.438,0x64615d,M.GLASS)
 archBand(a,0,spring,.098,2*r,r,.087,white,M.STUCCO,l,n)
 for(let s of [-1,1])a.box((r+.043)*s,3.629,.113,.093,2.416,.159,white,M.STUCCO)
}
function patio(q,l,g,w){
 // A stepped, solid balustrade projects in front of the lower rooms.
 for(let [x,h]of[[-w*.34,3.473],[0,3.151],[w*.34,3.69]]){
  solid(q,g,x-w*.166,2.06,x+w*.166,2.329,h,stucco)
  if(!g)q.box(x,h+.035,2.192,w*.338,.071,.291,white,M.CONCRETE)
 }
 for(let s of [-1,1])solid(q,g,s*(w/2-.157)-.135,.026,s*(w/2-.157)+.134,2.218,3.372,stucco)
 if(g)return
 q.box(0,2.184,1.069,w,.264,2.139,shaded,M.STUCCO)
 const t=q.sub(0,0,0,2.153)
 glass(t,l,0,1.451,.041,w-.103,2.26,3,ink,0x696563,M.GLASS,.053)
 if(l)for(let s of [-1,1])pots(t,s*(w*.5-.624),1.329,rng(s+146),l,.932,0xe69954)
}
function apartments(f,l,g,reverse){
 const base=row(f),X=reverse?26.866:9.273,Z=reverse?7.785:.159
 const q=base.sub(X,Z),s=reverse?-1:1
 const w=reverse?8.743:8.842,leaf=4.977*s,ridge=reverse?3.712:-4.812
 // The tiled end projects at roof level, while the ground floor
 // continues about two metres further into the common garden.
 solid(q,g,-w,.143,w,10.628,8.417,stucco)
 solid(q,g,Math.min(-w*s,-2.691*s),10.632,Math.max(-w*s,-2.691*s),12.419,5.371,stucco)
 solid(q,g,Math.min(-2.686*s,w*s),10.631,Math.max(-2.686*s,w*s),13.236,8.392,white)
 const front=q.sub(0,.13,south)
 patio(front.sub(-2.171*s,.002),l,g,4.337)
 patio(front.sub(-6.539*s,-.018),l,g,4.357)
 if(g)return
 hipped(q.sub(ridge,reverse?5.611:5.402),reverse?6.638:7.332,reverse?10.01:10.282,8.459,reverse?10.355:10.365,1.986)
 const roofs=q.sub(leaf-.558*s,6.712)
 roofs.box(0,8.415,0,8.564,.114,13.174,0xb5ad9e,M.GRAVEL)
 for(let h of [-6.443,6.443]){
  roofs.box(0,8.757,h,8.697,.811,.246,stucco,M.STUCCO)
  roofs.box(0,9.179,h,8.731,.087,.289,white,M.CONCRETE)
 }
 roofs.box(4.209*s,8.756,0,.212,.779,12.793,white,M.STUCCO)
 roofs.box(4.223*s,9.166,0,.258,.08,12.854,white,M.CONCRETE)
 plant(roofs,l,-1.31*s,2.353,8.467,2.188,1.871,1.192)
 plant(roofs,l,-2.329*s,-4.215,8.461,1.631,1.343,.873)
 chimney(q,ridge,5.576,10.381,.595)
 const u=reverse?1.846:2.198
 // The square chimney breast on the blank end is part of the wall,
 // continuing past the roof line to a capped terracotta flue.
 front.box(u*s,5.854,.019,.727,11.628,.752,stucco,M.STUCCO)
 front.box(u*s,11.656,.031,.789,.081,.792,white,M.CONCRETE)
 front.pole(u*s,.043,11.661,.146,.232,lead,M.METAL,.218,7)
 front.pole(u*s,.041,11.802,.039,.291,ink,M.METAL,.288,7)
 darkWindow(front,l,-1.873*s,7.153,2.956,1.271,2)
 darkWindow(front,l,-6.19*s,7.153,2.893,1.269,2)
 arch(front,l,.583*s)
 arch(front,l,-7.192*s)
 drain(front,-4.033*s,8.558)
 front.box(-4.052*s,8.736,-.144,3.824,1.121,.302,stucco,M.STUCCO)
 front.box(-4.052*s,9.327,-.141,3.843,.092,.352,white,M.CONCRETE)
 const back=q.sub(0,13.247)
 for(let y of [1.895,4.691,7.166]){
  for(let x of [-.557,3.411,6.999])darkWindow(back,l,x*s,y,x>.3?2.059:2.199,1.282)
 }
 const lower=q.sub(ridge-.815*s,12.434)
 darkWindow(lower,l,0,4.094,2.135,1.322)
 door(lower,0,.076,1.373,2.668,ink,l,'',false,M.GLASS)
 const side=q.sub(-s*8.864,5.324,s*west)
 for(let y of [1.898,4.617,7.08])for(let x of [-3.235,.089,3.342])darkWindow(side,l,x,y,1.997,1.317)
 const common=q.sub(w*s,5.478,s*east)
 for(let y of [1.942,4.634,7.16])for(let x of [2.672,4.441])darkWindow(common,l,x,y,1.079,1.266,1)
 drain(back,7.932*s,8.738)
}
function wingG(f,l,g){
 apartments(f,l,g,false)
 stationWall(f,l,g)
}
function wingH(f,l,g){
 apartments(f,l,g,true)
 const q=row(f)
 solid(q,g,35.612,7.561,37.348,7.932,3.556,stucco)
 if(!g){
  const side=q.sub(36.472,7.548,pi)
  door(side,0,.032,1.208,2.616,lead,l,'',false,M.GLASS)
  side.box(0,3.556,.079,2.457,.157,.812,eaves,M.PLANK)
  side.beam([0,3.654,.683],[0,4.05,-.187],.099,2.489,tile,M.FRENCH_TILE)
 }
}
// The station wing has a low roof well. Only the leading edge and two
// short returns carry tile, leaving the rear third completely flat.
function stationRoof(q,l){
 const outer=[[-5.947,14.237],[-6.193,-.086],[6.176,-.086],[6.111,15.611]]
 const inner=[[-3.927,12.273],[-4.037,2.014],[4.197,2.014],[4.178,13.629]]
 const low=outer.map(([x,z])=>q.p(x,5.747,z))
 const ridge=inner.map(([x,z])=>q.p(x,7.461,z))
 const base=inner.map(([x,z])=>q.p(x,5.639,z))
 for(let j=0;j<3;j++){
  const k=j+1
  q.b.quad(low[k],low[j],ridge[j],ridge[k],tile,M.FRENCH_TILE)
  q.b.quad(ridge[k],ridge[j],base[j],base[k],shaded,M.STUCCO)
  q.b.tube(low[j],low[k],.127,.127,eaves,M.PLANK,7,false)
  q.b.tube(ridge[j],ridge[k],.079,.079,terra,M.FRENCH_TILE,7,false)
 }
 for(let j=0;j<4;j++)q.b.tube(low[j],ridge[j],.096,.096,terra,M.FRENCH_TILE,6,false)
 for(let j of [0,3]){
  const [x]=inner[j],[,z]=outer[j],a=q.p(x,5.738,z)
  if(j===0)q.b.tri(low[j],a,ridge[j],tile,M.FRENCH_TILE)
  else q.b.tri(a,low[j],ridge[j],tile,M.FRENCH_TILE)
  q.b.tri(a,base[j],ridge[j],shaded,M.STUCCO)
 }
 q.box(3.344,6.193,9.927,1.853,1.113,9.891,shaded,M.STUCCO,31)
 q.flat(3.345,6.757,9.926,1.901,9.923,0xbcb5a4,M.GRAVEL)
 for(let [x,z] of [[4.292,4.887],[3.967,14.614]])chimney(q,x,z,5.681,2.431)
 for(let [x,z]of [[.357,4.263],[.109,9.792],[1.842,13.426]])plant(q,l,x,z,5.68,.916,.924,.462)
 for(let [x,z,w,d] of [[-6.004,18.95,.134,9.623],[5.993,19.721,.152,8.013],[-.01,23.749,11.844,.177]]){
  q.box(x,5.799,z,w,.276,d,white,M.STUCCO)
 }
}
function stationEnd(f,l,g){
 const q=row(f).sub(43.37,6.751)
 solid(q,g,-6.015,0,6.059,23.783,5.663,stucco)
 const front=q.sub(0,-.019,south)
 solid(front,g,2.938,.004,5.878,1.183,4.763,white)
 for(let z of [4.273,12.354,20.231]){
  const bay=q.sub(6.066,z,east)
  solid(bay,g,-1.432,.014,1.446,1.727,2.893,stucco)
  if(!g){
   bay.box(0,2.887,.882,3.067,.172,1.872,white,M.STUCCO)
   darkWindow(bay.sub(0,1.744),l,0,1.779,2.231,1.624)
  }
 }
 if(g)return
 stationRoof(q,l)
 for(let x of [-3.372,1.759])drain(front,x,5.222)
 front.box(-.746,3.187,.112,.211,.357,.188,stone,M.STONE)
 front.front(-.746,3.192,.224,.179,.278,0xffefc4,M.GLOW)
 const left=q.sub(-6.024,11.974,west)
 const right=q.sub(6.068,11.954,east)
 for(let x of [-7.923,-.129,7.945]){
  darkWindow(left,l,x,4.339,2.549,1.431)
  darkWindow(right,l,-x,4.422,2.531,1.411)
  darkWindow(left,l,x-1.432,1.695,2.168,1.442)
  door(left,x+1.168,.087,1.563,2.609,lead,l,'',false,M.GLASS)
 }
 for(let x of [-11.192,-4.192,3.977,11.118]){
  drain(left,x,5.598)
  drain(right,x,5.597)
 }
 const r=rng(159)
 for(let z=2.044;z<23;z+=1.198)bush(q,7.637,.144,z,.643,r.b(.714,1.177),0x5d683b,r,l)
}

export const centralHomes=[
 site(65547,10.49,wingG,wallGrade),
 site(65548,10.49,wingH),
 site(65549,7.391,stationEnd)
]
