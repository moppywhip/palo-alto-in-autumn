// October 2025. Two sale signs hang from the fascia, both partly
// obscuring older shop names. The corner still reads GREEN CLEANERS.
import {M,pi,tint} from './palette.js'
import {span} from './willowApproachCraft.js'
import {sign,textFit,pic} from './atlas.js'
import {entry,glazing} from './display.js'

export const cocoa=0x4a3930,paint=0xa69778,cream=0xeadfc9,black=0x272526,tin=0xaba9a0
const brick=0x985946
export function panel(q,l,a,b,z,y,c=paint){
 const w=b-a
 q.box(a+w/2,(3.145+y)*.5,z-.055,w,3.145-y,.176,c,M.PLANK,47)
 if(l)for(let x=a+.115;x<b-.068;x+=.247)
  q.box(x,(3.067+y)*.5,z+.048,.034,3.067-y,.042,tint(c,.883),M.PLANK,13)
}
export function baseWindow(q,l,x,w,z,h=.499,t=2.571,c=black,base=brick){
 q.box(x,h/2,z-.042,w,h,.227,base,M.BRICK,29)
 q.box(x,h-.035,z+.043,w+.064,.06,.151,tint(base,.764),M.STONE,29)
 glazing(q,x,w,h,t,1,c,l,z,0,.047,.357)
}
export function neon(q,l,x,y,z,w,h,text='OPEN',c=0xe95a7a,edge='#7064e6',box=false){
 q.box(x,y,z,w,h,.054,black,M.MATTE)
 if(!l)return
 const s=pic('Oxford LED '+text+edge+box,130,59,g=>{
  g.lineWidth=3;g.strokeStyle=edge
  if(box)g.strokeRect(3,3,124,53)
  else{g.beginPath();g.ellipse(65,29.5,61,26,0,0,2*pi);g.stroke()}
 })
 q.front(x,y,z+.036,w,h,0xffffff,M.LIT,s)
 sign(q,x,y,z+.044,w*.864,h*.696,text,c,'Narrow',769,1,true)
}
function sale(q,l,x){
 const r=q.sub(x,1.694)
 r.box(0,3.358,0,1.243,1.288,.066,0x962f34,M.METAL)
 if(!l)return
 const u=pic('Oxford property sale',192,194,g=>{
  g.fillStyle='#b62741';g.fillRect(0,0,192,194)
  g.fillStyle='#523d40';g.fillRect(0,127,192,69)
  g.fillStyle='#f0c6b4';g.fillRect(11,24,164,2)
  textFit(g,'BUILDING',96,62,169,35,'Narrow',801)
  textFit(g,'FOR SALE',96,102,163,33,'Narrow',801)
  for(let x of [11,103])for(let y of [138,151,164,176]){
   g.fillStyle=y===164?'#bf9582':'#eee2d6'
   for(let i=0;i<6;i++)g.fillRect(x+i*12,y,10,6)
  }
 })
 r.front(0,3.358,.036,1.211,1.248,0xffffff,M.SIGN,u)
}
function marquee(q,l){
 q.box(0,4.82,.391,4.561,.641,.203,0xede4cc,M.METAL)
 if(!l)return
 sign(q,-1.285,4.831,.503,1.713,.527,'GREEN',0x276244,'Narrow',871,2)
 sign(q,.879,4.83,.503,2.511,.527,'CLEANERS',0x693333,'Narrow',871,2)
}
export function fascia(q,l){
 marquee(q.sub(2.33,0),l)
 marquee(q.sub(-.621,-2.187,1.318),l)
 q.box(9.172,4.831,.43,8.547,.697,.223,0x793938,M.METAL)
 q.box(20.419,4.818,.452,4.013,.669,.261,0xe0d7b9,M.METAL)
 q.box(24.807,4.824,.438,3.507,.617,.24,0xe5ddcb,M.METAL)
 sale(q,l,.348)
 sale(q,l,20.012)
 if(!l)return
 q.box(9.144,4.826,.54,8.494,.611,.028,0x773e3c,M.PLANK,29)
 sign(q,7.064,4.826,.563,2.134,.417,'ODORI',cream,'Serif',782,3,false,true)
 sign(q,9.581,4.833,.564,2.471,.535,'SuShi',cream,'Script',721,2,false,true)
 sign(q,12.078,4.839,.565,2.421,.322,'& Teppanyaki',cream,'Script',621,2,false,true)
 sign(q,16.414,4.842,.529,2.867,.579,'SMOKE SHOP',0xc11933,'Narrow',844,1,false,true)
 sign(q,14.535,4.903,.489,.791,.234,'FLAMES',cream,'Narrow',712,1)
 sign(q,14.536,4.691,.488,.782,.149,'SMOKE SHOP',cream,'Narrow',722)
 sign(q,24.81,4.827,.565,3.392,.383,'College Bike Shop',0x635855,'Narrow',784,4,false,true)
}
// A vacant front display, daylit from Oxford, with the slim dark
// spandrel panels of the old dry cleaner at the back of the glass.
export function corner(q,l){
 const k=span(q,.201,.094,1.195,-.514)
 baseWindow(k,l,0,k.len,.002,.456,2.885)
 entry(q,1.786,-.516,1.177,2.829,tin,l,'2103',false,2.369,.155)
 const v=span(q,2.38,-.514,3.411,.035)
 baseWindow(v,l,0,v.len,.003,.498,2.835)
 baseWindow(q,l,4.058,1.247,.029,.454,2.768)
 panel(q,l,.136,4.726,.032,2.808)
 q.box(.082,1.564,.011,.261,3.051,.234,cocoa,M.METAL,15)
 q.box(4.728,1.595,-.424,.167,2.945,1.065,paint,M.STUCCO,15)
 q.box(.087,1.589,1.423,.226,2.936,.229,brick,M.BRICK,15)
 q.box(.086,.222,1.424,.287,.16,.287,cocoa,M.STONE,31)
 q.front(2.374,1.682,-4.429,5.003,3.064,0x9b8a72,M.STUCCO)
 q.sub(4.663,-2.138,pi/2).front(0,1.559,0,4.642,2.912,0xb7a889,M.STUCCO)
 q.flat(2.198,.157,-2.524,4.682,4.146,0xa8998e,M.TERRAZZO)
 q.box(2.417,2.981,-2.099,4.843,.117,4.667,cream,M.STUCCO,32)
 if(!l)return
 q.box(3.239,.619,-3.777,2.927,.947,.659,0xc7b188,M.PLANK,31)
 q.box(3.241,1.133,-3.76,3.004,.083,.757,0xede4d3,M.STONE)
 for(let y of [.379,.859,1.347,1.827,2.307])q.box(.819,y,-4.14,1.346,.036,.497,cocoa,M.PLANK)
 for(let x of [.188,1.512])q.box(x,1.231,-4.119,.039,2.151,.468,black,M.METAL)
 for(let x of [1.75,3.157])q.box(x,2.891,-2.884,.198,.098,1.204,tin,M.METAL)
}
