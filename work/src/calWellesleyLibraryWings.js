// Preserved steel sash. On the two play and study arms each low
// sill leaves a pocket for books between the two full-height cases.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {monitor,keys} from './calWellesleyLibraryDesk.js'
import {caseFront} from './calWellesleyLibraryBindings.js'
import {wall} from './calAshPlan.js'
import {downpipe} from './calAshMasonry.js'
import {across,east,half,north,south,west,floor} from './calWellesleyLibraryPlan.js'
import {wallRun,casement,mass,palladian,eave,gableHead,white,shell,wood,plaster} from './calWellesleyLibraryCasements.js'
import {porch,sideExit} from './calWellesleyLibraryDoors.js'

const out=shell*.5,door=-4.417
function endWindow(q,l){
 const w=(across+shell)*2
 // Small desk windows frame the public computer table.
 wallRun(q,l,w,[[-1.774,1.15,1.414,3.017,3,4],[1.774,1.15,1.414,3.017,3,4]])
 gableHead(q,w,eave,4.757,.302)
}
function returnWindows(q,l,n,s){
 const r=q.sub(s*half,0,-s*pi/2)
 const flat=n<0
 const first=flat?north:-south
 const stop=-across
 const t=s*(flat?-1:1)
 if(s<0&&flat){
  // A glazed escape door at the copier opens to the west service lane.
  const L=door-.553,R=door+.553
  wallRun(r.sub((L+north)*.5,0),l,L-north,[[-.551,1.349,1.283,3.042,3,4],
     [1.335,.814,1.283,3.042,2,4]])
  sideExit(r.sub(door,0),l)
  mass(r,L,R,2.602,eave,32)
  mass(r,R,-across,.075,eave,8)
  return
 }
 const width=stop-first
 const face=r.sub((first+stop)*.5*t,0)
 wallRun(face,l,width,[[-1.548,1.391,1.302,3.058,3,4],[1.517,1.366,1.302,3.058,3,4]])
}
function officeBoard(q,l){
 const p=q.sub(west+.237,-1.423,-pi/2)
 p.box(0,2.195,-.118,1.697,1.078,.281,wood,M.STAINED)
 p.front(0,2.195,.025,1.616,1.014,0xb18358,M.MATTE)
 p.box(0,1.665,.043,1.708,.044,.106,0x845332,M.PLANK,31)
 if(l!==2)return
 for(let [x,y,c]of [[-.563,2.411,0xe5b94b],[-.126,2.387,0xe9e8db],
  [.477,2.402,0xabbfab],[-.363,1.967,0xe6e1d6],[.351,1.942,0xdca77c]]){
  const r=p.sub(x,.031,0,y)
  r.front(0,0,.004,.303,.372,c,M.MATTE)
  r.disk(0,.149,.011,.012,.012,0xad502f,M.METAL,6)
  r.front(0,.089,.009,.201,.021,0x4b5447,M.MATTE)
  for(let i=0;i<5;i++)r.front(i%2?-.029:0,.046-.04*i,.01,i%2?.149:.213,.008,0x7a6e63,M.MATTE)
 }
}
function staff(q,l){
 const w=-half-west,x=(west-half)/2
 const r=q.sub(x,-across,pi)
 wallRun(r,l,w,[[-2.389,1.15,1.51,3.014,3,4],[-.468,.88,1.365,2.99,2,4],[1.217,1.041,1.402,3.012,3,4],[2.749,.734,1.438,3.026,2,4]])
 // A staff window above the counter and short bookcase by the door.
 const room=q.sub(-half,0,-pi/2)
 const z1=-.401,z2=3.102
 wallRun(room.sub((z1+z2)/2,0),l,z2-z1,[[.086,1.992,1.355,2.768,3,3]])
 if(!l)return
 officeBoard(q,l)
 q.box(-4.037,.805,-1.332,.772,.775,2.122,0x9e7149,M.PLANK)
 q.box(-4.036,1.223,-1.332,.863,.068,2.201,0xddbd8b,M.MAPLE)
 // Behind the internal window the staff desk faces the librarian.
 // A short row of returns sits against the partition beside the hatch.
 caseFront(q.sub(-6.485,.117,pi,floor),l,2.696,1.82,3,5,334,{accent:true})
 const checkout=q.sub(-3.918,-1.451,pi/2,1.257)
 monitor(checkout,l,0)
 keys(checkout.sub(0,.314),l)
 for(let i=0;i<3;i++){
  const p=q.sub(-7.047,.148,pi,2.271+i*.107)
  p.box(0,0,0,.473,.025,.36,0x586875,M.METAL,31)
  p.box(0,.027,.011,.419,.037,.328,0xece0c4,M.MATTE,31)
  for(let s of [-1,1])p.box(s*.228,.047,.001,.018,.097,.353,0x3e4850,M.METAL,15)
 }
 for(let i=0;i<5;i++){
  const p=q.sub(-5.66-i*.093,.146,pi,2.456)
  p.box(0,0,-.063,.081,.419,.306,i%2?0x954135:0x27545a,M.MATTE,31)
  p.front(0,.048,.094,.068,.172,0xe9dfcb,M.MATTE)
  p.disk(0,-.094,.097,.019,.019,0x2d1810,M.METAL,8)
 }
 for(let x of [-4.441,-5.969,-7.876,-10.126]){
  q.box(x,.845,-2.61,1.19,.859,.687,0xa17655,M.PLANK)
  q.box(x,1.273,-2.611,1.248,.059,.764,0xe2c39f,M.MAPLE)
  const pc=q.sub(x+.123,-2.749,0,1.3025)
  monitor(pc,l,1)
  keys(pc.sub(0,.317),l)
  if(x< -5){
   const r=q.sub(x,-1.669,pi)
   r.box(0,1.164,.219,.597,.536,.077,0x516270,M.FABRIC)
   r.box(0,.889,0,.572,.121,.535,0x475966,M.FABRIC)
   r.pole(0,0,floor+.014,.418,.046,0x46433d,M.METAL,.043,8,false)
   r.pole(0,0,floor-.003,.031,.252,0x443f3c,M.METAL,.235)
  }
 }
 q.box(-8.296,1.907,-1.87,.114,3.033,2.269,plaster,M.STUCCO,13)
 const lobby=q.sub(-4.659,.601)
 lobby.box(0,1.665,.052,1.717,1.046,.16,0x8b6e50,M.PLANK,31)
 lobby.front(0,1.665,.136,1.657,.989,0xc19760,M.STUCCO)
 for(let i=0;i<7;i++)for(let j=0;j<2;j++){
  let a=(i-3)*.221,b=1.411+j*.427+Math.sin(i*16+j*7)*.037
  lobby.front(a,b,.141,.191,.339,[0xb1d2bd,0xf3ddc4,0xeac98f,0xf1e8de][(i+j)%4],M.MATTE)
  lobby.front(a,b+.119,.144,.152,.05,j?0x3b614f:0x9d4932,M.MATTE)
  for(let k=0;k<3;k++)lobby.front(a,b+.036-.037*k,.144,.1+.022*k,.009,0x83624a,M.MATTE)
 }
 sign(lobby,0,2.338,.004,1.411,.088,'COMMUNITY  EVENTS',0x674b35,'Serif',700,4)
}
function jambs(q,l,g){
 for(let i of [-1,1])for(let k of [-1,1]){
  const x=i*3.187,z=k*2.921
  if(g){
   g.rect(q,x,z,.601,.606,.03)
   continue
  }
  q.box(x,2.01,z,.612,3.557,.672,white,M.STUCCO,15)
  q.box(x,3.441,z,.716,.111,.73,0xe4d1b5,M.STUCCO)
  q.box(x,.518,z,.656,.19,.754,wood,M.PLANK,31)
  q.box(x,3.056,z,.629,.665,.687,0xf0e3d0,M.STUCCO,47)
 }
}
function walls(q,g){
 for(let s of [-1,1]){
  const Z=s>0?south:north
  wall(g,q,-half,Z+s*out,half,Z+s*out,.114)
  for(let i of [-1,1])wall(g,q,i*(half+out),Z,i*(half+out),s*across,.102)
  wall(g,q,half,s*(across+out),east,s*(across+out),.112)
 }
 wall(g,q,east+out,across,east+out,-across,.112)
 // Staff room, its hall and the closet are separated from the public floor.
 g.rect(q,(west-half)/2,-1.324,-half-west,3.582,.083)
}
export function wings(q,l,g){
 jambs(q,l,g)
 porch(q,l,g)
 if(g){
  walls(q,g)
  return
 }
 for(let s of [-1,1]){
  const Z=s>0?south:north,r=q.sub(0,Z,s>0?0:pi)
  palladian(r,l,2*half+2*shell)
  if(l)for(let i of [-1,1])downpipe(r,l,i*(half-.167),3.703,.249,0x72523e)
  for(let k of [-1,1])returnWindows(q,l,s,k)
  const t=q.sub((half+east)*.5,s*across,s>0?0:pi)
  wallRun(t,l,east-half,[[-1.717,1.36,2.594,3.173,4,1],[1.717,1.36,2.594,3.173,4,1]])
 }
 endWindow(q.sub(east,0,-pi/2),l)
 staff(q,l)
}
