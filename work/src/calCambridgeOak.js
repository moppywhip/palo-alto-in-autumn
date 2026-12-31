// 438 Cambridge has two small upper pairs in deep square reveals, a
// standing-seam metal skirt and an oak surround following the stair.
import {M,pi} from './palette.js'
import {facet,skirt} from './willowApproachCraft.js'
import {panel,edge,sash,serviceDoor,ventilator,conduit} from './calBirchJoinery.js'

const snow=0xe3ddcb,lime=0xd9d5c2,oak=0xb47942,iron=0x564f46,tin=0x625c58
function pair(q,l,x,w,s,h,n,shade,back=false){
 const a=Array.from({length:n+1},(_,j)=>x+w*(j/n-.5)),p=q.sub(0,back?.068:-.095)
 sash(p,l,a,{base:s,sill:s,head:h,width:n===1?.05:.077,frame:iron,clear:true,coating:.565,transom:n===1?0:s+.574,blind:back?0:shade})
 if(back){
  q.front(x,(s+h)/2,.014,w,h-s,0x39454a,M.MATTE)
  if(l){
   const y=s+(h-s)*(n===1?.4:.683)
   q.front(x,(y+h)/2,.023,w,h-y,n===1?0xaaa38d:0x988b78,M.MATTE)
   if(l===2)for(let j=y+.03;j<h;j+=.079)q.front(x,j,.029,w,.013,0x817769,M.MATTE)
  }
 }else{
  for(let u of [a[0],a.at(-1)])edge(q,u,0,u,-.147,s,h,snow)
  q.box(x,h+.011,-.039,w,.067,.204,lime,M.STUCCO,32)
 }
 q.box(x,s-.045,.018,w+.068,.081,.286,0xbeb19a,M.STONE)
 if(n===2&&l)for(let v of [-1,1])q.box(x+v*(w+.144)*.5,s-.009,.042,.161,.154,.192,tin,M.STONE)
}
function stair(p,l){
 const q=p.sub(0,-.044),w=2.997
 // The slim divided entry stands ahead of the straight flight.
 sash(q,l,[.039,1.414,2.576,2.939],{base:.157,sill:.178,head:2.76,transom:2.262,doors:[1],frame:iron,clear:true,coating:.513,num:'438'})
 sash(q,l,[.033,1.472,2.964],{base:3.783,sill:3.783,head:5.365,transom:0,width:.082,frame:oak,clear:true,coating:.451})
 q.front(w/2,3.161,-5.315,w,6.129,0x867156,M.MATTE)
 q.flat(w/2,.163,-2.66,w,5.309,0x927f61,M.STONE)
 for(let [a,b]of [[2.749,3.802],[5.349,5.878]]){
  q.box(w/2,(a+b)/2,0,w,b-a,.219,oak,M.PLANK,51)
  if(l)for(let h=a+.174;h<b;h+=.187)q.front(w/2,h,.113,w,.011,0x825433,M.PLANK)
 }
 for(let x of [.009,w]){
  q.box(x,2.914,.048,.089,5.676,.206,0x845022,M.PLANK,15)
  edge(q,x,-5.291,x,.016,.073,5.801,0xae986f)
 }
 q.box(2.211,2.994,.271,.121,.109,.431,0x664b35,M.METAL)
 q.pole(2.212,.476,2.867,.215,.159,0x886044,M.METAL,.041,9)
 q.ball(2.215,2.855,.462,.056,0xe7d1a8,M.GLOW,.055,.065,7)
 if(!l)return
 q.front(2.239,4.866,-.113,1.326,.966,0xc7ad8c,M.MATTE)
 if(l===2)for(let j=0;j<14;j++)q.front(2.239,4.417+.065*j,-.103,1.285,.018,0xb19979,M.MATTE)
 for(let j=0;j<16;j++)q.box(.912,.241+.191*j,-1.593-.235*j,1.412,.184,.235,j%2?0x998267:0xa8917c,M.PLANK,17)
 for(let x of [.27,1.51])q.pipe([x,1.061,-1.376],[x,3.986,-4.904],.038,oak,M.PLANK,.037,7)
}
function cap(p,l){
 const u=p.sub(-.037,.077)
 const slope=(x,z)=>5.894-2.917*z,shape=[.027,0,.027,-.493,11.263,-.493,11.263,0]
 facet(u,shape,slope,tin,M.METAL,.091,0xa28c77)
 skirt(u,shape,slope,.084,0x514941,M.METAL)
 p.flat(5.581,6.854,-10.075,11.19,19.678,0xb8ae98,M.TIN)
 p.box(5.568,7.291,-.432,11.356,.128,.166,0x473d38,M.METAL)
 p.box(5.584,7.093,-.49,11.154,.426,.115,0x6f695c,M.METAL,3)
 p.box(5.586,5.842,-.155,11.251,.118,.431,0xb4a88f,M.STUCCO,32)
 if(l){
  for(let i=0;i<21;i++){
   const x=.023+i*.561
   u.pipe([x,5.905,.007],[x,7.276,-.467],.016,0x8e8177,M.METAL,.016,5)
  }
  for(let [x,z]of [[1.783,-7.742],[3.326,-6.265],[3.32,-7.789],[6.297,-12.679]])ventilator(p,l,x,6.856,z,1.262,1.171,.742)
 }
}
export function oakLobby(f,l){
 const p=f.sub(-54.854,-109.972)
 stair(p,l)
 cap(p,l)
 // The ground-level pair is partly hidden by box hedges. Keep the
 // upper recesses deep enough to hold shadow when looking up the alley.
 const skin=(a,b,y,Y)=>panel(p,a,b,y,Y,0,snow)
 for(const [a,b]of [[.031,.839],[2.478,3.914],[5.434,5.813]])skin(2.991,11.147,a,b)
 for(let [u,v]of [[2.991,5.026],[7.092,8.004],[9.991,11.147]])skin(u,v,.839,2.478)
 pair(p,l,6.059,2.066,.839,2.478,1,0x343634)
 pair(p,l,8.9975,1.987,.839,2.478,1,0x465052)
 for(let [u,v]of [[2.991,4.761],[5.433,5.513],[6.185,8.806],[9.478,9.558],[10.23,11.147]])skin(u,v,3.914,5.434)
 for(let x of [5.097,5.849,9.142,9.894])pair(p,l,x,.672,3.914,5.434,1,x<6?0x736859:0x544f47)
 p.box(7.036,6.114,-.438,8.161,.81,.085,lime,M.STUCCO,3)
 edge(p,.024,-.437,.024,-19.928,.034,6.867,0xbdb39c)
 const east=p.sub(11.147,0,-pi/2),rear=p.sub(11.147,-19.928,pi,.006)
 for(const [q,w,k]of [[east,19.928,0],[rear,11.147,1]]){
  panel(q,0,w,.023,6.851,0,lime)
  q.box(w/2,6.966,0,w+.063,.567,.213,snow,M.STUCCO,51)
  q.box(w/2,7.241,.038,w+.18,.103,.269,tin,M.METAL)
  const xs=k?[1.658,5.348,8.578]:[3.398,6.451,10.497,14.476,17.477]
  for(let i=0;i<xs.length;i++){
   const x=xs[i]
   pair(q,l,x,1.399,3.871,5.436,2,iron,true)
   if(i===1)serviceDoor(q.sub(0,.046),l,x,.147,.97,2.184,0x7f654c)
   else pair(q,l,x,1.753,.861,2.406,1,iron,true)
  }
  if(l)conduit(q,l,w-.453,.677,5.632)
 }
}
