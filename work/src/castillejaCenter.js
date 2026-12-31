// The old dormitory wing, later the library and dining room. Fourteen
// projecting window stacks on each side, with a wider double bay above
// the recessed vestibule on Kellogg and a pair of external stairs.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {inscription,both,pine,forest,stone,glass,bronze,metalLight,sconce} from './castillejaTrim.js'
import {roofLeaf,roofEnd,roofPlant,classroom,glazedDoors,fins,rails,shell,slats,
 coping,dark,chalk,stair} from './castillejaModern.js'

const west=50.181,east=107.947,north=1227.712,south=1245.37
const mid=1236.524,peak=11.59,pitch=.212,span=east-west
const green=0x526355,cream=0xe4d9c4,rail=0x3e5049,window=0x788783
const sills=[3.668,6.662],step=4.069,half=span*.5
const stairs=[[west,1232.025,pi/2],[east,1232.025,-pi/2]]

function oriel(f,l,x,i,street){
 const q=f.sub(x,0)
 const w=street?1.557:1.398,h=9.389
 q.box(0,(h+3.37)/2,.317,w,h-3.37,.629,i%3?green:coping,M.VERTICAL_SIDING,45)
 for(const [index,y]of sills.entries()){
  const body=y+.69
  metalLight(q,l,0,body,.645,w-.132,1.429,1,1.017,forest,(i+index)%6?glass:window,(i+index)%5?M.WINDOW:M.BLINDS)
  if(l){
   q.box(0,body-.042,.683,w+.066,.096,.157,dark,M.METAL,61)
   for(const s of both){
    const a=q.sub(s*w*.5,.386,-s*pi/2)
    a.front(0,body+.713,.012,.381,1.411,0x455456,M.WINDOW)
    if(l===2)a.front(0,body+1.026,.027,.39,.052,pine,M.METAL)
   }
  }
 }
 if(l){
  q.box(0,3.387,.296,w+.048,.152,.768,dark,M.METAL,61)
  q.box(0,6.489,.614,w+.023,.102,.075,coping,M.METAL,61)
 }
}
function foyer(f,l,x,width,title,street=false){
 const q=f.sub(x,0)
 const z=street?-1.309:.096
 metalLight(q,l,0,.16,z,width,3.029,7,2.414,forest,0x465656)
 glazedDoors(q.sub(0,z),l,0,.163,2.031,2.447)
 if(street)for(const s of both){
  const a=q.sub(s*width*.5,z/2,s*pi/2)
  a.front(0,1.719,.009,-z,3.29,shell,M.BRICK)
  metalLight(a,l,0,.28,.023,1.194,2.756,1,2.298)
 }
 for(const s of both){
  q.box(s*(width*.5-.143),1.773,.133,.263,3.279,.324,green,M.METAL,15)
  if(l)sconce(q.sub(s*(width*.5-.157),.295),l,0,2.243)
 }
 q.box(0,3.264,.338,width+.193,.304,1.113,dark,M.METAL)
 q.box(0,3.402,.439,width+.289,.095,1.132,coping,M.METAL)
 if(l)inscription(q,0,3.254,.927,Math.min(width-.632,title.length*.187),.231,title,chalk)
}
function face(f,l,street){
 const q=f.sub(.5*(west+east),street?south:north,street?0:pi)
 const tabs=[]
 const skin=street?.062:.072
 // Keep the wall back at the public entrance. The angled side light
 // frames and the entrance doors are under the projecting upper bay.
 if(street){
  for(const s of both){
   q.front(s*(half+3.758)/2,1.704,0,half-3.758,3.262,shell,M.BRICK)
  }
  q.front(0,1.704,-1.396,7.521,3.262,forest,M.METAL)
 }else q.front(0,1.704,0,span,3.262,shell,M.BRICK)
 q.box(0,3.349,.038,span,.175,.173,green,M.METAL,61)
 q.front(0,6.474,0,span,6.184,slats,M.VERTICAL_SIDING)
 const stations=[]
 for(let i=0;i<14;i++){
  const u=(i-6.5)*step,paired=street&&(i===6||i===7)
  if(!paired){
   oriel(q,l,u,i,street)
   stations.push([u-1.239,9.801],[u+1.239,10.47])
   tabs.push(u)
  }
  if(!street&&(i===6||i===7||i===9||i===10))continue
  if(paired)continue
  const w=street?1.094:1.187
  q.front(u,1.724,skin,w+.102,3.105,dark,M.METAL)
  metalLight(q,l,u,.253,skin+.024,w,2.954,1,.817,dark,(i+2)%5?glass:0x525c54)
  if(l)q.box(u,.214,.158,w+.057,.13,.226,stone,M.CONCRETE,29)
 }
 if(street){
  q.box(0,6.359,.326,7.537,5.915,.648,green,M.VERTICAL_SIDING,45)
  for(const y of sills)classroom(q.sub(0,.659),l,0,y+.609,6.318,1.678,5,1.078)
  foyer(q,l,0,7.519,'ARRILLAGA FAMILY CAMPUS CENTER',true)
  stations.splice(12,0,[-3.806,9.801],[3.806,10.47])
 }else{
  foyer(q,l,.044,7.481,'LIBRARY')
  foyer(q,l,12.183,7.384,'DINING ROOM')
 }
 for(let i=0;i<=tabs.length;i++){
  const left=i?tabs[i-1]+.79:-half,right=i<tabs.length?tabs[i]-.79:half
  if(street&&left<0&&right>0)continue
  fins(q,l,(left+right)/2,3.485,0,right-left,5.966,i%4?slats:0x6d7765)
 }
 stations.push([half+.837,9.801])
 roofLeaf(q.sub(0,street?mid-south:north-mid),l,-half-.837,stations,peak,pitch)
}

function fireStair(f,l,x,z,a){
 const u=f.sub(x,z,a)
 // Two switchbacks fit the projection under each side of the north roof.
 const run=3.476,landing=1.483,w=run+2*landing
 const top=6.668
 for(const s of both){
  const p=s*(w/2-.151)
  u.box(p,4.513,2.467,.159,8.831,.178,rail,M.METAL,15)
  u.box(p,.333,2.467,.298,.401,.289,stone,M.CONCRETE,31)
  u.box(p,9.137,1.29,.175,.212,2.618,rail,M.METAL)
 }
 for(let j=0;j<4;j++){
  const s=j%2?-1:1,base=.172+j*1.624,h=base+1.624
  const track=s>0?.701:1.927
  for(let i=0;i<10;i++){
   const x=s*((i+.5)/10-.5)*run
   u.box(x,base+.1624*(i+1)-.069,track,run*.1+.018,.137,1.187,stair,M.CONCRETE,49)
   if(l&&i%2===0)u.box(x,base+.1624*(i+1)+.497,track+.566,.045,1.039,.046,rail,M.METAL,15)
  }
  u.beam([-s*run/2,base-.017,track],[s*run/2,h-.065,track],.193,1.236,coping,M.METAL)
  u.beam([-s*run/2,base+1.119,track+.566],[s*run/2,h+1.038,track+.566],.064,.069,rail,M.METAL)
  const p=s*.5*(run+landing)
  u.box(p,h-.108,1.289,landing,.216,2.567,stair,M.CONCRETE)
  rails(u,l,p-landing*.47,p+landing*.47,2.531,h,1.035,rail)
  const r=u.sub(p+s*landing*.48,1.286,-s*pi/2)
  rails(r,l,-1.248,1.248,0,h,1.033,rail)
  if(s<0)glazedDoors(u,l,p,h,1.181,2.145)
 }
 if(l)u.box(0,top+.78,2.477,3.696,.167,.061,rail,M.METAL)
 // Roof extension pitches in the same direction as the main slope.
 if(x===east){
  roofLeaf(f.sub(east,mid,pi),l,-3.136,[[.031,7.856]],peak-.017,pitch)
 }else roofLeaf(f.sub(west,mid,pi),l,-.031,[[3.119,7.856]],peak-.017,pitch)
}

function end(f,l,x,s){
 const q=f.sub(x,mid,s*pi/2)
 roofEnd(q,8.822,8.822,peak,pitch,green)
 q.front(0,6.426,.021,17.623,6.261,green,M.VERTICAL_SIDING)
 for(const sign of both){
  const u=sign*5.626
  fins(q,l,u,3.356,.018,3.131,6.055,green)
 }
 if(s>0){
  q.box(3.789,1.783,1.014,7.438,3.367,2.028,shell,M.BRICK,29)
  q.box(3.789,3.513,1.034,7.646,.156,2.188,coping,M.METAL)
  const service=q.sub(3.81,2.028)
  glazedDoors(service,l,0,.187,2.144,2.558)
  if(l)sconce(service,l,1.574,2.308)
 }else{
  for(const y of [.886,4.449,7.392])classroom(q,l,-4.497,y,3.572,1.506,3)
 }
}
function plant(f,l){
 // The two mechanical wells, four extraction fans and the lift overrun
 // are visible in the oblique approach from the pool side.
 for(const [x,w,n] of [[57.937,11.64,4],[97.171,11.006,2]]){
  const h=11.472
  f.box(x,11.032,1232.854,w,.879,3.079,0x4c4940,M.BOARD_SCREEN,31)
  for(const s of both){
   f.box(x,h,1232.854+s*1.531,w+.064,.097,.107,bronze,M.METAL,29)
   f.box(x+s*w*.5,h,1232.854,.102,.092,3.075,bronze,M.METAL,29)
  }
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   roofPlant(f,l,u,1232.874,11.372,n===2?3.047:1.461,1.987,.861)
   if(l){
    f.pole(u,1232.88,12.225,.038,.497,forest,M.METAL,.497,12,'end')
    f.pole(u,1232.88,12.241,.074,.142,stone,M.METAL,.124,9,'end')
   }
  }
 }
 roofPlant(f,l,72.379,1231.669,10.191,3.554,3.206,1.794,green)
}
export function campusCenter(b,_,l){
 const f=new Frame(b)
 f.box((west+east)/2,4.817,(north+south)/2,span,9.447,south-north,shell,M.BRICK,12)
 face(f,l,true)
 face(f,l,false)
 end(f,l,east,-1)
 end(f,l,west,1)
 for(const p of stairs)fireStair(f,l,...p)
 plant(f,l)
}
export function centerWalls(g){
 const f=new Frame(null)
 g.rect(f,(west+east)/2,(north+south-1.309)/2,span,south-north-1.309)
 for(const s of both)g.rect(f,(west+east)/2+s*(half+3.758)/2,south-.6545,half-3.758,1.309)
 for(const [x,z,a]of stairs)g.rect(new Frame(null,x,z,a),0,1.286,6.443,2.568)
 g.rect(f,49.165,1240.313,2.029,7.438)
 for(const x of [66.881,79.022])for(const s of both)g.disc(x+s*3.572,north-.133,.141)
}
