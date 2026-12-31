// The camera sees both sides of this pair. The 415 canopy and the broad
// wall of amber block turn the corner beside the narrow Ash parking aisle.
// The dark frames and deep tiled eave at the Peral corner belong to 445.
import {M,pi,rng} from './palette.js'
import {counter,tracklights,tablet} from './display.js'
import {ring} from './willowApproachCraft.js'
import {cal} from './calBirchPlan.js'
import {site,room,panel,sash,edge,guard,ventilator,blade,serviceDoor,conduit} from './calBirchJoinery.js'
import {lightWell} from './calCambridgeRoof.js'
import {drive,driveCars} from './calCambridgeAshYard.js'
import {bush,tuft} from './garden.js'
import {bikeRack} from './calAshPatios.js'

const ivory=0xd7cfbb,warm=0xb69464,frame=0xc2beb2,copper=0xa34f34
const west=0x353336,flank=0xa6a08c,cap=0x615d4f
const plan=[-55.142,-92.473,-55.142,-61.878,-53.854,-61.878,-53.854,-60.444,
 -45.635,-60.444,-45.635,-64.094,-30.272,-64.094,-30.272,-91.676,-46.332,-91.676,-46.332,-92.473]
const well=[-39.138,-84.701,-34.94,-70.857]

function ribbon(p,l,n,sill,head,depth,seed,dark=false){
 const joints=Array.from({length:n+1},(_,i)=>p.len*i/n)
 sash(p,l,joints,{sill,base:sill,head,transom:0,width:.045,frame:dark?west:frame,coating:dark?.545:.427,clear:true})
 const h=head-sill,R=rng(seed)
 p.front(p.len/2,(head+sill)/2,-depth,p.len+.004,h+.042,0x45484a,M.MATTE)
 if(!l)return
 for(let j=1;j<=n;j++){
  const a=joints[j-1],b=joints[j],w=b-a,x=(a+b)*.5
  const drop=h*(dark?R.b(.054,.48):R.pick([.253,.833,.994,.69,.154,.56,.991]))
  const c=R.pick([0xbab4a2,0xc4bfad,0x949483,0xc4beaf,0xafa68f])
  p.front(x,head-drop/2,-.132,w,drop,c,M.MATTE)
  if(j%3===2)p.box(x,sill+.336,-.011,w,.033,.072,frame,M.METAL,51)
  if(l===2){
   p.box(x,head-drop,-.124,w,.029,.065,0xa19883,M.METAL,51)
   p.front(x+w*.417,head-drop/2,-.126,.012,drop*.946,0xcfc9bc,M.MATTE)
   if(j%3===2)p.box(x,sill+.394,.023,.093,.022,.057,cap,M.METAL)
  }
 }
}
function band(q,l,a,b,s,H,seed,dark=false,n=10){
 const p=q.sub(a,.037)
 p.len=b-a
 ribbon(p,l,n,s,H,.329,seed,dark)
}
// Upper and lower window walls on 415 continue across both ends of
// a long courtyard. Return the entrance to the east on each frontage.
function ends(q,l,rear){
 const w=rear?15.363:16.06,u=rear?w-1.864:1.864
 const lo=rear?.181:3.435,hi=rear?w-3.435:w-.198
 const door=q.sub(u,0),joints=rear?[-1.135,-.126,.888,1.32]:[-1.32,-.888,.126,1.135]
 const a=rear?hi:lo
 panel(q,0,w,2.164,4.012,0,ivory)
 panel(q,0,w,5.404,6.049,0,ivory)
 panel(q,lo,hi,.031,.927,0,ivory)
 for(let [x,X]of [[0,.181],[w-.198,w]])panel(q,x,X,.025,2.164,0,ivory)
 for(let [x,X]of [[0,.181],[w-.198,w]])panel(q,x,X,4.012,5.404,0,ivory)
 const d=u+joints[0],D=u+joints.at(-1)
 panel(q,rear?a:.181,d,.022,2.164,0,warm)
 panel(q,D,rear?w-.198:a,.022,2.164,0,ivory)
 sash(door.sub(0,.049),l,joints,{base:.151,head:2.211,sill:.153,transom:0,doors:rear?[0,1]:[1,2],frame,clear:true})
 if(l)room(door,l,joints[0],joints.at(-1),2.224,2.942,0xa29c81)
 else door.front(0,1.147,-.111,2.734,2.166,0x484638,M.MATTE)
 door.box(0,2.542,.554,3.449,.863,1.348,0xbeb4a3,M.STUCCO)
 door.box(0,2.993,.577,3.51,.08,1.411,0x908478,M.METAL)
 blade(door,l,0,2.603,1.276,.652,.241,'415',0x373635,'Sans',false,627,8)
 const foot=rear?w-.173:.173
 q.box(foot,3.099,.011,.351,6.159,.242,0xc28e58,M.BRICK,31)
 const N=rear?13:14
 band(q,l,.181,w-.198,4.012,5.404,rear?25:43,false,N)
 band(q,l,lo,hi,.927,2.164,rear?31:61,false,N-3)
 for(let j=0;j<=N;j++){
  let x=.181+(w-.379)*j/N
  q.box(x,3.087,.054,.041,1.771,.071,0xb4ab94,M.METAL,31)
  q.box(x,5.738,.028,.037,.536,.074,0xb4af9b,M.METAL,31)
 }
 q.front(w/2,2.795,.012,w,.011,0x9a927f,M.METAL)
 if(!l)return
 for(let x of [-.882,.882])door.pole(x,.647,2.086,.036,.118,0x555045,M.METAL,.124,10)
 door.flat(0,.155,.417,1.806,.481,0x5a5147,M.MATTE)
 const R=rng(rear?404:413)
 for(let [x,s]of rear?[[2,.481],[4.287,.593],[8.479,.473],[9.568,.323]]:[[4.311,.618],[6.855,.434],[9.414,.627],[12.523,.413],[14.487,.366]]){
  if(!rear||x>8.4)bush(q,x,.153,.387,s,R.b(.395,.777),R.pick([0x516036,0x485831,0x626031]),R,l)
 }
}

function inner(f,l){
 const [x,z,X,Z]=well
 f.flat((x+X)/2,.164,(z+Z)/2,X-x,Z-z,0xaea48e,M.CONCRETE)
 if(!l)return
 for(let s of [-1,1]){
  const q=f.sub(s===1?x:X,s===1?z:Z,s===1?-pi/2:pi/2)
  // A shallow outside gallery runs inside the court.
  q.box(-6.92,2.978,.477,13.832,.141,.943,0x9d9480,M.CONCRETE)
  q.pipe([-.132,4.03,.93],[-13.641,4.03,.93],.036,0x716c5d,M.METAL)
  for(let j=0;j<6;j++){
   const u=-1.26-j*2.263
   for(let y of [.161,3.069])if(j===1||j===4)serviceDoor(q,l,u,y,.971,2.053,0x6d7563,true)
   else q.front(u,y+1.462,.019,1.522,1.041,0x535858,M.WINDOW)
   q.pole(u,.929,3.024,1.008,.023,0x7a7871,M.METAL)
  }
 }
 const R=rng(347)
 for(let j=0;j<7;j++)tuft(f,x+1.936,.164,Z-1.886-j*1.392,.531,R.b(.343,.721),0x728040,R)
}

function eaves(f,l){
 // On Peral both fascias wrap well past the glass. The top fascia is
 // off-white, with the darker drip and a burnt orange curb along the edge.
 for(let i=0;i<2;i++){
  const x=i?-51.295:-51.367,z=i?-92.589:-92.321,w=i?9.886:10.397,d=i?1.761:2.328,y=i?5.94:2.989
  f.box(x,y,z,w,.228,d,i?ivory:copper,M.STUCCO)
  f.box(x,y+.134,z,w+.053,.061,d+.055,i?copper:cap,M.METAL)
  f.box(x,y+.182,z,w+.076,.041,d+.086,0x47453e,M.METAL)
  const u=x-w*.5+.493,v=z+d*.5-.017
  f.box(u,y-.001,(v-64.118)*.5,.985,.22,-64.118-v,i?ivory:copper,M.STUCCO,61)
  f.box(u,y+.17,(v-64.084)*.5,1.039,.102,-64.084-v,0x495046,M.METAL,61)
  if(!l)continue
  for(let X of [-55.17,-52.803,-50.351,-47.825])f.pole(X,z-.402,y-.131,.027,.131,0x494d44,M.METAL,.154,10)
 }
}

function peralRoom(f,l){
 const q=f.sub(-46.332,-92.473,pi),b=f.sub(-55.142,-92.473,pi/2)
 panel(q,0,1.148,.029,6.081,0,0xb2a792)
 q.box(.168,3.195,.072,.377,6.342,.249,warm,M.BRICK,31)
 panel(q,1.148,8.81,2.729,3.434,0,0x413936)
 panel(q,1.148,8.81,5.687,6.082,0,west)
 band(q,l,1.148,8.81,3.434,5.687,445,true,8)
 sash(q.sub(0,.029),l,[1.148,2.298,3.467,4.811,6.132,7.287,8.81],
  {base:.153,sill:1.044,head:2.753,frame:west,transom:0,fill:0xbfb3a3,clear:true,coating:.515})
 // Turning the corner reveals the door and the sunlit back of the
 // first retail room. Keep this corner open behind the continuous sash.
 panel(b,0,11.914,2.722,3.397,0,0x362d2a)
 panel(b,0,11.914,5.644,6.081,0,west)
 band(b,l,0,11.914,3.397,5.644,69,true,11)
 sash(b.sub(0,.041),l,[0,1.318,2.816,4.022,5.395,6.512,7.462,8.417,9.608,10.944,11.914],
  {base:.151,sill:.379,head:2.722,frame:west,transom:2.338,doors:[5,6],num:'445',fill:flank,clear:true,coating:.436})
 const d=b.sub(0,.041)
 const w=5.945
 d.front(5.956,1.493,-w,11.932,2.749,0x97896d,M.STUCCO)
 edge(d,11.914,-w,11.914,0,.155,2.772,0x857960)
 d.flat(5.955,.158,-w*.5,11.945,w,0xb7a388,M.STRIP_OAK)
 d.box(5.955,2.83,-w*.5,11.926,.158,w,0xb1aa9a,M.STUCCO,32)
 // The short return closes the far end of the lobby.
 q.front(1.896,1.439,-w-.023,1.534,2.641,0x827459,M.PLANK)
 edge(q,1.148,0,1.148,-w,.143,2.729,0x8d8577)
 edge(q,2.783,-w-.041,2.783,-w*2-.029,.148,2.795,0x95826e)
 q.front(1.964,1.485,-8.119,1.849,2.733,0x897d65,M.PLANK)
 if(!l)return
 // Pale reception, slim worktops and dark seats, visible from the two
 // windows. No staff or identifying details inside the leased rooms.
 counter(d.sub(5.154,-2.047),2.316,1.215,.583,0xab825a,0xd9d5c7)
 tablet(d,5.647,-2.04,1.228,l)
 tracklights(d,2.311,-1.332,2.682,3.511,3,l)
 tracklights(d,9.162,-2.185,2.685,4.482,3,l)
 for(let x of [1.467,3.418,8.278,10.513]){
  const p=d.sub(x,-3.831)
  p.box(0,.861,-1.193,1.391,.072,.447,0xb6936f,M.PLANK)
  p.box(0,1.746,-1.411,.991,1.511,.07,0x856d59,M.PLANK)
  p.front(0,1.738,-1.368,.885,1.37,0x809a95,M.WINDOW)
  p.pole(0,-.011,.152,.106,.343,0x414342,M.METAL,.264,9)
  p.pole(0,-.011,.245,.423,.074,0x9f998b,M.CHROME,.057,8)
  p.box(0,.682,0,.619,.146,.58,0x453e39,M.FABRIC)
  p.box(0,.942,.256,.618,.426,.112,0x514941,M.FABRIC)
  if(l===2)for(let s of [-1,1])p.box(s*.318,.892,.034,.061,.217,.447,0x62574a,M.PLANK)
 }
}

function rearAndReturns(f,l){
 // The upper level is set around the return of a single-storey passage.
 const q=f.sub(-55.142,-80.559,pi/2)
 const skin=(a,b,s,h)=>panel(q,a,b,s,h,0,0xaba08c)
 for(const [s,h] of [[.034,1.046],[2.254,4.068],[5.42,6.078]])skin(0,18.681,s,h)
 skin(0,.993,1.046,2.254)
 skin(0,.993,4.068,5.42)
 for(let i=0;i<4;i++){
  const x=.993+i*4.063
  const end=i===3?18.681:x+4.063
  skin(x+3.214,end,4.068,5.42)
  skin(i===1?x:x+2.748,end,1.046,2.254)
  band(q,l,x,x+3.214,4.068,5.42,i+52,false,3)
  if(i!==1)band(q,l,x,x+2.748,1.046,2.254,i+487,false,3)
 }
 const u=q.sub(5.354,.073)
 serviceDoor(u,l,1.264,.147,1.381,2.131,0x6d807b,true)
 serviceDoor(u,l,11.072,.152,1.109,2.142,0xb1ad9e)
 conduit(q,l,15.331,.784,4.584)
 edge(f,-55.142,-61.878,-53.854,-61.878,.028,6.081,flank)
 edge(f,-53.854,-61.878,-53.854,-60.444,.026,6.081,0x94856d)
 edge(f,-45.635,-60.444,-45.635,-64.094,.026,6.071,0xb6ab95)
 edge(f,-46.332,-91.676,-46.332,-92.473,.041,6.081,warm)
 const r=f.sub(-53.854,-60.444)
 for(let [a,b,s,h]of [[0,8.219,.023,3.89],[0,8.219,5.433,6.085],[0,.181,3.89,5.433],[6.26,8.219,3.89,5.433]])
  panel(r,a,b,s,h,0,0x867e69)
 r.box(7.471,3.081,.029,1.407,6.091,.133,0xc4ab90,M.SPLITFACE,31)
 band(r,l,.181,6.26,3.89,5.433,219,false,5)
 r.box(4.106,6.081,.061,8.317,.178,.193,copper,M.METAL)
 serviceDoor(r.sub(0,.061),l,6.904,.159,1.034,2.354,0xc0b6a5)
 if(l){
  r.pipe([.013,2.863,.107],[6.748,2.863,.107],.059,west,M.METAL)
  r.pole(6.768,.104,.119,2.781,.058,west,M.METAL)
  for(let x of [2.518,5.597]){
   r.disk(x,2.275,.083,.131,.131,0x322f26,M.METAL,10)
   r.disk(x,2.275,.092,.085,.085,0xe7d5b2,M.GLOW,10)
  }
 }
 // Tall uninterrupted block wall along the one way lot.
 const side=f.sub(-30.272,-64.094,-pi/2)
 side.front(13.791,3.038,0,27.582,6.023,0xbf905f,M.SPLITFACE)
 if(!l)return
 side.box(13.772,.205,.018,27.549,.235,.119,0xa47e5d,M.CONCRETE,31)
 side.pole(19.701,.101,.103,5.964,.064,0x97826b,M.METAL,.064,7)
 for(let x of [3.294,11.054,20.112,25.039]){
  side.box(x,3.726,.21,.064,.089,.444,0x554e46,M.METAL)
  side.box(x,3.712,.385,.428,.207,.207,cap,M.METAL)
  side.box(x,3.596,.396,.313,.042,.172,0xd6ccac,M.GLOW,47)
 }
}

function fixtures(f,l,g){
 const rack=f.sub(-48.614,-94.054,.011,.139)
 if(g){
  g.rect(rack,.011,.019,1.822,.48,.041)
  guard(g,f,-56.029,-91.611,-55.648,-88.625,.213)
  guard(g,f,-55.204,-92.871,-53.804,-92.871,.191)
  return
 }
 bikeRack(rack,l,0x4b4d51)
 if(!l)for(let x of [-.511,.511])rack.ring(x,.334,0,.314,.314,.047,0x453f3b,M.METAL,9,0,2*pi)
 const R=rng(445)
 for(let [x,z,n,h,a]of [[-55.746,-90.065,4,.637,pi/2],[-54.435,-92.874,2,.579,0]]){
  const p=f.sub(x,z,a)
  p.box(0,.356,0,.697*n,.435,.535,0x94846a,M.PLANK,31)
  p.box(0,.551,0,.706*n,.059,.567,0xb1a283,M.PLANK,31)
  for(let j=0;j<n;j++)bush(p,(j-(n-1)/2)*.682,.53,0,.502,R.b(.477,h+.223),R.pick([0x56723c,0x575d2b]),R,l)
  if(l)for(let v of [-1,1])p.box(v*(n*.343),.571,0,.072,.864,.071,frame,M.METAL,31)
 }
 if(!l)return
 for(let u of [-52.82,-37.601,-16.835]){
  f.flat(u,.147,-94.016,1.112,.848,0x77674e,M.SOIL)
  for(let j=0;j<7;j++)tuft(f,u+.4*Math.cos(j*.89),.148,-94.016+.223*Math.sin(j*.89),.152,R.b(.119,.217),0x6b653b,R)
 }
}

export const studios=site(44752,(b,r,l)=>{
 const f=cal(b)
 lightWell(f,plan,well,6.071,0xb8b2a4,ivory,6.009,0xbcb19b)
 ends(f.sub(-30.272,-91.676,pi),l,false)
 ends(f.sub(-45.635,-64.094),l,true)
 inner(f,l)
 peralRoom(f,l)
 eaves(f,l)
 rearAndReturns(f,l)
 fixtures(f,l)
 if(l)for(let [x,z,w,h]of [[-48.853,-82.108,1.473,1.217],[-49.32,-70.64,1.252,.702],
  [-32.022,-78.337,1.224,.701],[-32.513,-76.349,1.327,.571],[-31.764,-74.224,1.225,.663],[-32.691,-72.082,1.236,.651]])
  ventilator(f,l,x,6.089,z,w,1.337,h)
},(g,f)=>{
 g.poly(ring(f,plan))
 fixtures(f,0,g)
 drive.block(g,f)
},drive.grade,drive.extent)
studios.extra=(w,insert)=>{
 driveCars.park(w)
 if(!insert)return
 const p=cal(null).sub(-28.507,-74.171)
 insert(p.x,p.z,(b,r,l)=>drive.draw(cal(b),l),null,38)
}
