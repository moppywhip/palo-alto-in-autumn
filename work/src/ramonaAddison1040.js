// 1040 Ramona. The stair and its low cheek walls are in brick, while
// the pair of high square plinths under the porch carry the house shingles.
import {Frame} from './mesh.js'
import {M,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {pots} from './garden.js'
import {bay,privet,yew,laurel} from './palySouthGarden.js'
import {panelDoor,stack} from './palySouthShell.js'
import {lot} from './ramonaAddisonLot.js'
import {ramonaAddisonRoofs} from './ramonaAddisonRoofs.js'
import {sillBand,knee,hood,meter} from './ramonaAddisonWood.js'

const body=0x83452e,cream=0xf2ecda,window=0xe9e3ce,slate=0x776958,brick=0xab6141
const base=.707,entry=.066,back=-1.708,side=1.746
const glass=0x879992

function porch(f,l){
 const q=f.sub(entry,0)
 panelDoor(q,0,base,1.122,2.211,0xb8753b,cream,l,3)
 hood(q,4.643,2.217,3.021,.608,cream,slate,l,body)
 q.box(0,3.202,2.088,.171,.476,.142,cream,M.PLANK)
 q.box(0,2.93,1.641,3.891,.173,.189,cream,M.PLANK)
 for(const s of [-1,1]){
  const x=side*s
  q.box(x,.736,1.532,.582,1.264,.574,body,M.SHAKE,31)
  q.box(x,1.352,1.532,.711,.091,.713,cream,M.PLANK)
  q.box(x,2.111,1.532,.187,1.513,.191,cream,M.PLANK)
  q.box(x,.495,2.203,.478,.787,.815,brick,M.BRICK,31)
  q.box(x,.912,2.205,.564,.089,.865,cream,M.CONCRETE)
  q.box(x,.694,.649,.238,1.159,1.299,body,M.SHAKE,31)
  q.box(x,1.289,.649,.319,.071,1.299,cream,M.PLANK)
  if(!l)continue
  q.box(x,1.249,1.531,.616,.098,.619,tint(body,.856),M.PLANK)
  q.box(x,1.413,1.532,.257,.054,.257,cream,M.PLANK)
  q.box(x,2.783,1.532,.273,.104,.273,cream,M.PLANK)
  q.beam([x,2.423,1.532],[x,2.904,2.012],.096,.094,cream,M.PLANK)
  q.box(x,.837,2.167,.528,.071,.771,tint(brick,.799),M.BRICK)
 }
 if(!l)return
 sconce(q,-.935,2.473,.011,l)
 pots(q,-1.136,.327,rng(1040),l,.667,0xd25e41,base)
 q.flat(0,base+.006,.421,.854,.427,0x745135,M.FABRIC)
 q.box(.891,1.884,.121,.429,.303,.179,0x444139,M.METAL)
 q.box(.891,2.038,.124,.459,.041,.236,0x4d4d45,M.METAL)
}

function face(f,l){
 sillBand(f,3.492,cream,l)
 for(const x of [-3.969,3.838]){
  sash(f,x,1.976,.029,2.648,1.381,3,window,l,-2,glass)
  // Each taller pair sits over a shallow bracketed shelf. The smaller
  // middle window is raised to clear the ridge of the open porch.
  sash(f,x,4.371,.058,1.669,1.365,2,window,l,-2,0x9dafa7)
  const ledge=f.sub(x,.099)
  ledge.box(0,3.555,.152,1.973,.132,.403,cream,M.PLANK)
  if(l)for(const v of [-.749,.749])knee(ledge,v,3.514,.027,.345,cream,l,.254)
 }
 sash(f,.041,4.524,.023,1.436,.983,2,window,l,-2,glass)
 porch(f,l)
}

function lane(F,l){
 const g=F[4],s=F[5],f=F[6],q=f.sub(back,0)
 sash(g,.063,4.692,.028,2.106,1.288,3,cream,l,2,glass)
 sash(g,.072,2.015,.022,2.475,1.443,3,window,l,-2,glass)
 sash(s,-.064,4.917,.018,1.649,1.264,2,window,l,2,glass)
 sash(s,-.617,2.158,.021,.996,1.162,1,window,l,2,glass)
 sash(f,-2.271,4.785,.017,1.683,1.293,2,cream,l,2,glass)
 sash(f,.101,4.416,.027,1.369,1.024,2,cream,l,1,glass)
 sash(f,2.364,4.306,.016,1.616,.949,2,cream,l,2,glass)
 sash(f,.237,2.33,.014,.832,.872,1,cream,l,2,glass)
 sash(f,2.332,1.991,.027,1.902,1.416,2,cream,l,-2,glass)
 panelDoor(q,0,base,1.025,2.108,0x617364,cream,l,4)
 if(l){
  sconce(q,.892,2.588,.014,l)
  for(const v of [-.893,.893])knee(q,v,3.122,.013,.818,cream,l,.654)
  q.beam([0,3.318,-.014],[0,3.122,1.042],.111,2.225,slate,M.ROOF)
  q.box(0,3.017,.995,2.219,.168,.127,cream,M.PLANK)
  pots(q,-1.201,.734,rng(1041),l,.769,0xf1c577)
 }
 for(const h of [g,s,f])sillBand(h,3.462,cream,l)
 meter(g,-1.634,l)
}

function details(F,l,b){
 face(F[0],l)
 lane(F,l)
 for(const [i,marks] of [[1,[-3.531,-1.268,1.431,3.577]],[3,[-1.581,1.327]],[7,[-4.684,-2.182,3.164,4.828]]]){
  const f=F[i]
  sillBand(f,3.475,cream,l)
  for(const [j,x] of marks.entries()){
   const small=j===1,low=i===7&&j<2
   sash(f,x,small?2.284:1.99,.023,small?.864:1.418,small?.854:1.344,small?1:2,window,l,2,glass)
   sash(f,x,low?4.265:4.443,.018,j%2?.837:1.45,low?.941:1.217,j%2?1:2,window,l,2,glass)
  }
  downspout(f,f.w/2-.14,.019,i===1?5.513:i===3?5.895:5.281,cream,l,.405)
 }
 // The long dark cap over the chimney is legible from the alley.
 const q=new Frame(b,67.569,793.811,.031)
 stack(q,0,0,7.736,1.045,.498,0x836552,l,M.BRICK,5.343,2)
 q.box(0,8.008,0,1.161,.14,.64,0x494337,M.METAL)
 if(l){
  q.box(0,7.642,0,1.186,.089,.63,0x876e56,M.BRICK)
  for(const [x,z,y] of [[66.296,785.813,6.983],[68.878,788.882,6.558],[70.275,781.513,6.05]]){
   const cap=new Frame(b,x,z)
   cap.pole(0,0,y-.219,.639,.061,0x7e7668,M.METAL,.061,8)
   cap.pole(0,0,y+.411,.094,.139,0xa39f94,M.METAL,.081,8)
  }
 }
}

function grounds(p,F){
 // Two separate brick ribbons across the verge allow room between
 // the street ginkgos. Keep the concrete sidewalk joint unbroken.
 for(const z of [786.94,789.449]){
  const x=79.694,X=80.972
  p.patch([x,z-.492,x,z+.492,X,z+.492,X,z-.492],.141,0xb87859,M.BRICKWALK)
  p.at((x+X)*.5,z,0,(u,l)=>{
   if(l)for(const s of [-1,1])u.flat(0,.142,s*.456,X-x,.066,0x9f664b,M.BRICKWALK)
  })
 }
 const q=F[0].sub(entry,0)
 const foot=p.steps(q,base,1.657,3.037,4,brick,M.BRICK,3.763,0,.326)
 p.walk(foot,3.04,0xb57251,M.BRICKWALK,787.882,3.234)
 for(const s of [-1,1])p.stop(q,s*side,1.396,.533,2.377)
 const b=F[6].sub(back,0)
 p.steps(b,base,.967,1.464,4,0xb6a78d,M.CONCRETE,1.852)
 p.patch([54.09,787.568,59.115,787.441,59.094,789.189,54.1,789.848],.135,0xb1a086,M.GRAVEL)
 p.rail(69.073,795.876,72.412,795.531,1.77,'boards',0x8a6043)
 p.hedge(68.926,795.166,72.459,795.171,1.433,.892,laurel)
 p.hedge(72.364,795.141,77.137,795.093,1.536,1.016,yew)
 p.border(54.896,790.769,54.917,794.502,.846,1.178,laurel,0xefb275)
 p.border(55.862,785.54,55.987,782.166,1.253,1.407,bay)
 p.hedge(55.756,780.232,70.354,780.249,1.464,.994,laurel)
 p.hedge(71.608,780.175,76.871,780.184,1.428,1.068,privet)
 p.border(72.934,781.377,73.119,785.574,.831,1.134,yew)
 p.border(73.188,790.033,72.891,794.468,1.136,1.537,bay)
 p.plant(73.312,782.565,.951,1.995,privet)
 p.plant(73.748,784.102,.826,1.731,laurel)
 p.plant(73.217,791.584,.992,1.696,privet)
 p.plant(74.665,793.896,.988,2.391,yew)
 p.plant(75.711,794.531,.629,1.211,privet)
 p.tree(74.952,793.821,4.428,1.362,0x9b432b)
}

export const forty=lot(50537,ramonaAddisonRoofs[50537],
 {base,color:body,trim:cream,shingles:slate,side:M.SHAKE,foundation:0x90694a},grounds,details)
