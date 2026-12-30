// Three very different second storeys along the broad gardens between
// Bryant and Waverley. Window groups sit on the forward-facing vertical
// facets of the scan, behind the lower porch roofs.
import {M,pi,tint} from './palette.js'
import {dividedLight as light,doorLight,squarePost,oriel,wood,fascia} from './porchFrame.js'
import {sash,spindles,lathe} from './carpentry.js'
import {chair} from './recess.js'
import {chimney,scallops,curbGate,dentils} from './eastHomeParts.js'
import {dormer,sconce,downspout,hipped} from './woodwork.js'
import {bush,pots,tuft} from './garden.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'

const chalk=0xf3f0e6,cream=0xe9e5d8,slate=0x534e4c,bay=0x344d6a
const yew=0x3a5733,ruby=0x8d503e,walnut=0x593824
export const crossGables={
 50706:{color:0xece9de,trim:chalk,side:M.CLAP,shingles:0x5b5655,base:.939,ceiling:3.918,
  deck:0x8e7867,inset:[-3.194,3.194,2.093],sideLights:{8:false,9:false},
  step:[-5.245,2.217,5,.322],landing:-2.227,walk:0xb08f73,treads:0x9e826d,skirt:0xb5a999,
  court:[-7.061,-3.124,.052,-3.52],detail:white},
 50696:{color:bay,trim:cream,side:M.SHAKE,shingles:slate,base:1.123,ceiling:3.651,
  deck:0x966a54,inset:[-7.374,3.78,2.368],step:[2.022,1.872,6,.304],rail:'wood',
  treads:0x8d5a42,walk:0xad9483,panes:1,detail:blue},
 67235:{color:0xbac0a5,trim:chalk,side:M.CLAP,shingles:0x7b6954,base:.93,ceiling:3.316,
  inset:[-5.145,5.145,2.663],deck:0x845746,skirt:0x9d9c83,
  step:[-2.394,2.439,5,.324],rail:'wood',walk:0xb6a495,treads:0x8b6b53,
  streetDrive:[8.427,16.15,3.115],panes:1,sideLights:{12:[0,2.146,2.753,1.98,3,1,chalk]},
  detail:sage}
}

function white({f,rear},o,l,nav,r){
 const B=o.base,x=-5.245
 clipped(f,l,nav,[[-7.192,2.044,-6.97,15.381,1.157,1.056],[-3.273,6.026,-.071,6.026,.557,.819],
  [-3.973,17.565,1.319,17.561,.474,.82]],yew)
 if(nav){
  nav.rect(f,x,-2.829,3.718,1.441)
  return
 }
 // Front door on the deeply set-back left wing. Connect the return
 // porch to its own steps, outside the projecting room.
 const door=f.sub(x,-3.437)
 doorLight(door,0,B,0x323534,cream,l,0)
 door.box(0,B*.491,.573,3.686,B*.97,1.299,0x937961,M.STONE)
 wood(door,0,B-.036,.592,3.858,.103,1.351,0x89766a)
 door.box(0,3.744,.537,4.323,.179,1.937,cream,M.PLANK)
 // Both gables rise behind the straight edge of the porch roof.
 sash(f,-3.823,5.528,-3.301,.554,.687,1,chalk,l,2)
 if(l){
  for(let [u,peak,z,span,h] of [[-.121,7.096,-.246,3.459,4.273],[-3.82,6.743,-3.303,2.852,4.233]]){
   for(let s of [-1,1]){
    f.beam([u,peak,z],[u+s*span,h,z],.119,.172,chalk,M.PLANK)
    wood(f,u+s*.143,peak-.442,z+.02,.067,.361,.092,cream)
   }
  }
 }
 for(let s of [-1,1]){
  lathe(door,s*1.685,1.104,B,2.741,.152,chalk,l)
  squarePost(f,s*3.006,-.113,B,3.824,.18,chalk,l)
  if(l)wood(f,s*3.027,3.441,-.119,.227,.233,.267,cream)
 }
 fascia(door,0,4.282,3.727,chalk,l)
 fascia(f,0,6.59,3.995,chalk,l)
 light(rear,.297,2.218,3.68,1.915,3,1,cream,l)
 light(f.sub(0,-.259),-.121,5.276,2.038,1.439,2,1,chalk,l)
 spindles(f,.017,-.054,B,5.923,.871,chalk,l,false)
 if(!l)return
 chimney(f.sub(2.637,-5.322),l,.762,.984,4.286,7.886,0x988476)
 sconce(door,.932,2.417,.016,l)
 for(let s of [-1,1])chair(f.sub(1.241*s,-.993,.416*s,B+.016),0x577365,l,r)
 ivy(f,.178,.754,7.984,l,r)
 for(let [u,z,h] of [[-3.514,.865,2.265],[-2.934,2.968,1.659],[1.953,3.473,1.261],
    [-2.873,11.046,1.22],[1.666,13.659,1.274],[1.67,16.873,2.147],[-2.761,19.067,.952]]){
  bush(f,u,.14,z,1.145,h,tint(yew,r.b(.859,1.24)),r,l,r.pick([0,0xf0c89e,0xf2dcdb]))
 }
}

function blue({f,rear},o,l,nav,r){
 const B=o.base
 clipped(f,l,nav,[[-7.7,1.415,-7.688,3.894,.714,.701],[-7.67,3.898,.331,3.901,.683,.698],
  [.406,3.891,.438,1.554,.658,.718],[4.319,5.364,6.822,5.35,.957,.746]],yew)
 if(nav)return
 doorLight(rear,2.022,B,walnut,chalk,l,2)
 light(rear,-4.941,2.507,2.556,1.835,2,1,chalk,l)
 light(f,5.511,2.464,2.332,1.891,2,1,chalk,l)
 for(let x of [-7.121,-3.606,.808,3.328])squarePost(f,x,-.182,B,3.539,.167,cream,l)
 spindles(f,-3.117,-.128,B,7.753,.789,cream,l,false)
 fascia(f,-1.816,11.52,3.724,cream,l)
 const q=f.sub(0,-1.732)
 const g=q.sub(-1.518,.051)
 // White fish-scale shingles and a shallow curved head over the attic lights.
 g.b.tri(g.p(-4.951,7.03,0),g.p(5.066,7.03,0),g.p(0,10.612,0),chalk,M.SHAKE,[-g.v,0,g.u])
 for(let s of [-1,1])g.beam([0,10.658,.098],[s*5.204,6.994,.098],.136,.148,cream,M.PLANK)
 fascia(g,0,10.244,7.156,cream,l)
 light(g,-.211,8.317,1.754,.996,2,3,cream,l,.062)
 light(q,-4.532,5.936,2.109,1.596,2,1,chalk,l)
 light(q,.927,5.961,1.322,1.681,1,1,chalk,l)
 for(let x of [-6.294,3.435])wood(q,x,5.892,0,.134,2.606,.133,cream)
 if(!l)return
 sconce(rear,2.947,2.669,.037,l)
 downspout(f,-7.141,.013,3.722,cream,l)
 if(l===2){
  for(let j=0;j<14;j++){
   const a=(j-7)*.155,u=a+.155,y=t=>9.052-.166*t*t
   g.beam([a-.21,y(a),.154],[u-.21,y(u),.154],.072,.096,cream,M.PLANK)
  }
  for(let i=0;i<15;i++)scallops(g,l,0,7.282+i*.192,.02,8.799-i*.527,.18,0xe7e3dc,.253,.184)
 }
 pots(f,3.489,.068,r,l,.797,0xe8b468,B)
 ivy(f,5.66,.756,3.25,l,r)
 for(let j=0;j<7;j++)bush(f,-6.928+j*1.129,.142,2.548,.725,r.b(.701,1.143),0x42572a,r,l,j%2?0:0xedd1b2)
}

function sage({f,rear},o,l,nav,r){
 const B=o.base
 for(let [a,b] of [[-10.363,-3.484],[-1.316,6.446],[6.479,10.375],[10.409,12.259]]){
  const m=(a+b)/2,z=7.044
  if(nav)nav.rect(f,m,z,b-a,.149)
  else{
   curbGate(f.sub(m,z),l,b-a,1.246,chalk)
   if(l&&a===6.479){
    wood(f,m,.758,z+.086,.139,1.227,.141,chalk)
    for(let s of [-1,1])wood(f,m+s*.973,.155,z+.034,1.936,.156,.14,chalk)
   }
  }
 }
 if(nav)return
 doorLight(rear,-2.394,B,walnut,chalk,l,1)
 for(let s of [-1,1])sash(rear,-2.394+s*.961,2.223,.151,.608,1.633,1,chalk,l,1)
 light(rear,2.262,2.16,2.047,1.963,1,0,chalk,l)
 for(let x of [-4.904,-3.897,-.919,2.217,4.886]){
  f.box(x,.721,.028,.393,1.439,.391,o.color,M.SHAKE)
  squarePost(f,x,-.014,1.442,3.273,.154,chalk,l)
  wood(f,x,1.497,.021,.472,.097,.477,chalk)
 }
 spindles(f,2.01,-.033,B,5.516,.773,chalk,l,true)
 fascia(f,0,10.719,3.409,chalk,l)
 // An angled window on the second floor has a shallow roof of its own.
 const q=f.sub(0,-3.103)
 if(l===2)for(let z of [.094,.183])wood(q,-2.593,4.712,z,3.306,.061,.179,chalk)
 for(let x of [-9.299,-7.01,.608,3.214])light(q,x,5.788,1.113,1.94,1,1,chalk,l)
 oriel(q,o,l,-2.593,5.782,1.843,1.317,3.123,.559,1,1,chalk)
 hipped(q.sub(-2.593,.143),3.392,1.395,6.893,7.146,o.shingles,chalk,l,0)
 fascia(q,-2.693,16.241,7.041,chalk,l)
 for(let x of [-5.832,-.067]){
  const room=f.sub(x,-3.622)
  dormer(room,3.245,0,7.343,9.244,chalk,o.color,o.shingles,l,2)
  for(let s of [-1,1])sash(room.sub(s*1.627,-.664,-s*pi*.5),0,8.551,.025,.647,.71,1,chalk,l)
 }
 // The fireplace is built into the outer wall of the upper floor,
 // with the lower extension beneath it. Continue the windows around it.
 const side=f.sub(5.297,-7.278,-pi*.5)
 chimney(f.sub(5.425,-7.309),l,.826,1.081,2.875,9.609,ruby)
 for(let x of [-2.361,2.113,3.747,5.362])light(side,x,5.539,1.012,1.939,1,1,chalk,l)
 fascia(side,1.692,11.382,6.94,chalk,l)
 wood(side,-3.836,5.317,.051,.13,3.219,.133,chalk)
 if(!l)return
 for(let x of [-3.535,-1.255,6.466]){
  f.box(x,.876,7.059,.547,1.512,.544,ruby,M.BRICK)
  f.box(x,1.671,7.059,.613,.084,.613,0xd4bb9d,M.STONE)
 }
 sconce(rear,-.858,2.527,.093,l)
 dentils(f,l,0,3.231,.026,10.306,chalk,.162)
 downspout(f,5.018,.074,3.516,chalk,l)
 ivy(f,.879,.617,4.487,l,r)
 ivy(f,-7.803,6.173,4.913,l,r)
 for(let j=0;j<7;j++){
  const x=-.891+.816*j
  bush(f,x,.143,6.244,.545,r.b(.736,1.249),tint(yew,r.b(.882,1.138)),r,l,j%2===0?0xfef2d1:0)
  if(l===2)tuft(f,x,.137,7.53,.754,.239,0x6f874a,r)
 }
}
