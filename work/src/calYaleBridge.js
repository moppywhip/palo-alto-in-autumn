// The red entry leaf, board-formed concrete and bridges between
// the two occupied wings, with the short covered walk from El Camino.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass,entry} from './display.js'
import {ink,aluminum} from './calAshMasonry.js'
import {solids} from './calAshPlan.js'
import {bikeRack} from './calAshPatios.js'
import {level,podium,cream,white,grey,cedar,concrete,dark} from './calYalePlace.js'
import {hedge,bed,lip} from './calYaleLots.js'
import {tuft} from './garden.js'
import {panels} from './calYaleDesk.js'
import {cobra} from './calYaleTransit.js'

const x=-225.481,z=96.487,Z=110.579,w=Z-z
const rail=0x676968,entryBase=.161,number=0xf9f4e8,plank=0x824b2c,cardinal=0x952621
export function bridgePave(p){
 p.slab(-226.031,-215.698,104.268,Z,0xc0b5a6,M.CONCRETE,entryBase)
 p.slab(-219.887,-215.793,49.184,96.147,0xbaa997,M.CONCRETE,.159)
 p.slab(-221.606,-215.629,95.304,104.51,0xbdb29f,M.CONCRETE,.157)
 p.slab(-220.117,-215.466,46.355,50.833,0xc1b9ab,M.CONCRETE,.154)
 p.slab(-242.468,-220.105,46.483,53.434,0x8f816e,M.CONCRETE,.147)
 bed(p,-225.44,-217.75,96.143,104.605)
 bed(p,-218.746,-216.907,49.284,55.765)
 bed(p,-217.947,-216.634,61.399,78.224)
 bed(p,-217.095,-216.707,84.459,90.146)
}
function forest(f,l,g){
 cobra(f,l,g,-214.081,55.134)
 cobra(f,l,g,-214.078,95.27)
 hedge(f,g,l,-217.736,49.806,-217.284,55.231,.812,.438)
 hedge(f,g,l,-217.312,62.125,-216.689,77.79,.608,.414)
 hedge(f,g,l,-224.496,97.273,-219.184,97.166,1.449,.729)
 hedge(f,g,l,-224.527,103.827,-218.331,103.948,.977,.714)
 if(g)g.rect(f,-214.717,92.691,.292,.879,.043)
 else bikeRack(f.sub(-214.717,92.691,pi/2,.14),l)
 for(let edge of [[-217.708,96.254,-217.712,104.501],[-217.729,104.518,-225.418,104.514],
  [-216.956,49.332,-216.882,55.773],[-216.717,61.365,-216.636,78.249]])lip(f,g,l,...edge)
 if(l){
  const R=rng(22101)
  for(let i=0;i<51;i++)tuft(f,R.b(-224.839,-217.913),.194,R.b(96.682,104.279),.821,R.b(.396,.851),R.pick([0x546630,0x809049,0x9a9646]),R)
 }
}
function link(f,l){
 // There is one level of shared glass at ground level. The middle pair
 // of galleries see through from the street to the court and its gate.
 const Q=f.sub(x,Z,-pi/2)
 const width=8.092
 for(let j=0;j<3;j++){
  const y=podium+j*level
  Q.box(10.013,y-.162,-1.944,width,.341,4.014,white,M.METAL,63)
  if(j===2)continue
  const low=y+.034,high=low+level-.379
  for(let depth of [0,-3.833]){
   const q=depth?Q.sub(10.013,depth,pi):Q.sub(10.013,0)
   if(l)glazing(q,0,width,low,high,4,aluminum,l,0,0,.061,.612)
   else q.front(0,(low+high)/2,0,width,high-low,0x748992,M.WINDOW)
   q.box(0,low+1.097,-.226,width,.064,.066,rail,M.METAL,45)
  }
  if(l)for(let i=0;i<8;i++)Q.box(6.417+i*1.026,high-.191,-1.403,.043,.439,2.383,cream,M.METAL,15)
 }
 for(let a of [6.21,7.74,9.297,10.856,12.415,13.982])
  Q.box(a,podium+2*level+.579,-.098,.031,1.148,.041,rail,M.METAL,15)
 Q.box(10.077,podium+2*level+1.13,-.099,7.853,.044,.073,rail,M.METAL,63)
 if(l)glass(Q,10.049,7.804,podium+2*level+.04,podium+2*level+1.097,-.122,.611)
 Q.box(1.342,2.121,4.169,.149,4.22,8.461,plank,M.PLANK,15)
 Q.box(5.807,2.114,7.758,.269,4.203,.347,concrete,M.CONCRETE,15)
 Q.box(3.638,4.118,4.188,4.703,.191,8.474,cedar,M.PLANK,63)
 sign(Q,5.511,3.901,8.453,.943,.43,'2500',number,'Narrow',642,2,false,true)
 if(l){
  for(let i=0;i<27;i++)Q.box(1.382,2.11,.349+i*.298,.092,3.79,.014,0x643620,M.MATTE,15)
  Q.box(1.429,1.886,4.803,.062,1.367,2.151,cream,M.METAL,63)
  Q.box(1.456,1.886,4.794,.049,1.236,2.051,0xc4b598,M.MATTE,29)
  for(let s of [-1,1])for(let i=0;i<4;i++){
   const u=3.487+1.733*s,v=1.178+1.971*i
   Q.box(u,4.011,v,.191,.053,.191,white,M.METAL,47)
   Q.box(u,3.973,v,.124,.022,.132,0xffe2ac,M.GLOW,47)
  }
 }
 // Glass opening, red diagonal brace and address on the far side of
 // the courtyard tree. The outer leaf is closed in the model.
 const door=Q.sub(3.411,-.04)
 if(l){
  entry(door,0,0,1.286,4.113,cardinal,l,'',false,3.278,entryBase,true)
  for(let s of [-1,1])glazing(door,1.046*s,.778,.168,4.105,1,grey,l,0,2.656,.052,.434)
  door.beam([-.542,.856,.071],[.514,2.954,.071],.092,.074,cardinal,M.METAL)
  door.beam([-.531,.851,.069],[.514,.329,.069],.083,.074,cardinal,M.METAL)
  door.flat(0,.169,.588,1.744,1.197,ink,M.INSET)
  Q.box(.973,2.187,-.044,2.037,4.314,.166,cedar,M.PLANK,15)
  Q.box(5.051,2.082,-.057,.448,4.107,.272,concrete,M.CONCRETE,15)
  const W=w-5.281
  Q.box(w-W/2,.575,-.031,W,1.156,.179,concrete,M.CONCRETE,15)
  glazing(Q,w-W/2,W,1.131,3.996,6,grey,l,0,0,.069,.48)
  sign(Q,w-W/2,2.588,.047,W-.37,.753,'MAYFIELD PLACE',white,'Narrow',710,14,false,true)
  Q.box(w/2,.097,-2.318,w,.154,4.631,0xb09f8b,M.TERRAZZO,31)
  Q.box(w/2,4.072,-2.068,w,.149,4.256,cream,M.STUCCO,47)
  for(let s of [0,w])Q.box(s,2.122,-2.172,.095,4.298,4.241,0xd8c7b4,M.STUCCO,15)
  for(let u of [2.656,6.166,9.966,12.73])Q.pole(u,-3.787,.163,3.994,.087,white,M.METAL,.087,8,false)
  panels(Q,l,6.204,-1.866,2.742,4,3.912)
 }else Q.front(w/2,2.178,-.042,w,4.211,0x526266,M.WINDOW)
 const back=Q.sub(w/2,-4.287,pi)
 if(l)glazing(back,0,w,.17,4.04,9,aluminum,l,0,2.722,.063,.495)
 else back.front(0,2.082,0,w,3.813,0x596466,M.WINDOW)
}
export function bridge(f,l,g){
 forest(f,l,g)
 if(g){
  solids(g,f,[[-229.742,x,z,Z],[-225.481,-217.046,109.138,Z],
   [-225.36,-217.754,96.174,104.533],[-218.007,-217.445,104.549,104.964]])
  return
 }
 link(f,l)
}
