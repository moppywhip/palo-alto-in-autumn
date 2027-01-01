// Residential returns opposite Staunton. Keep the opening between
// the front gardens and the sloping side of the office continuous.
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {ash,apron,bollard} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {bush,tuft,pots} from './garden.js'
import {hedge,lot,row,tarmac} from './calYaleLots.js'
import {paint} from './motors.js'

const f=ash(null),fence=0x89452f,redwood=0xad6544,pale=0xe5d8c5,board=0x6f4c39,
 stone=0x927866,latte=0xcbbba2,shade=0x6f4b3b
const drive=[-213.965,-318.124,-208.036,-318.091,-208.036,-345.924,
 -209.684,-345.928,-209.693,-328.123,-213.958,-328.134]
const pickup=f.sub(-229.811,-314.331,.0058)
const forecourt=lot(row(-212.716,-323.843,2.436,.041,pi/2,[[0,14],[2,7]],5.07,false))
const palmTree=[-227.862,-316.058]
export function gableYard(){
 const p=apron()
 p.put(f,drive,tarmac,0xc2b9ac,M.CONCRETE)
 p.slab(-216.58,-213.985,-327.971,-318.086,0x786b53,M.GRAVEL,.152)
 p.slab(-218.712,-208.038,-348.663,-345.937,0xb7a588,M.GRAVEL,.157)
 p.slab(-221.476,-216.59,-327.926,-318.254,0x876448,M.SOIL,.156)
 p.slab(-221.596,-218.869,-345.782,-327.93,0x75533c,M.SOIL,.155)
 return p
}
export function palmYard(){
 const p=apron()
 p.slab(-231.647,-229.485,-323.801,-318.155,0xb89e86,M.CONCRETE,.153)
 p.slab(-232.631,-228.494,-325.433,-323.831,0xc5b29a,M.CONCRETE,.156)
 p.slab(-238.259,-232.749,-325.321,-318.397,0x7b5840,M.SOIL,.174)
 p.slab(-229.258,-223.417,-323.617,-318.367,0x7e6149,M.SOIL,.169)
 p.slab(-223.642,-221.542,-334.411,-318.112,0xb9ac96,M.CONCRETE,.147)
 p.slab(-224.236,-221.954,-343.382,-334.428,0xad9e84,M.GRAVEL,.15)
 return p
}
export function woodFence(f,l,g,from,to,h=1.669,c=fence,trim=redwood){
 const q=span(f,...from,...to),m=Math.ceil(q.len/2.171),w=q.len/m
 if(g){g.rect(q,0,0,q.len,.134,.038);return}
 q.box(0,h/2+.112,0,q.len,h,.084,c,M.VERTICAL_SIDING,15)
 q.box(0,h+.113,0,q.len+.113,.079,.166,trim,M.PLANK,31)
 for(let i=0;i<=m;i++){
  const x=w*i-q.len/2
  q.box(x,h/2+.139,0,.119,h+.102,.141,tint(c,.894),M.PLANK,15)
  if(l)q.box(x,h+.193,0,.165,.061,.179,trim,M.PLANK,31)
  if(l===2&&i<m)for(let k=1;k<9;k++)
   q.box(x+k*w/9,h/2+.094,.041,.014,h-.017,.013,tint(c,.733),M.PLANK,13)
 }
}
function utility(f,l,g){
 const a=f.sub(-222.084,-315.935,.908)
 if(g){bollard(g,a,0,0,.171);return}
 a.pole(0,0,.056,10.108,.152,board,M.BARK,.118,l?10:6)
 if(!l)return
 for(let h of [.97,1.028,1.87,5.052,5.842,7.031])
  a.pole(0,0,h,.048,h<2?.165:.157,h<2?0xe4b245:0x8a8376,M.METAL,h<2?.16:.152,10,false)
 a.pole(0,.152,.072,6.948,.027,0x918c7d,M.METAL,.027,6,false)
 a.box(0,1.617,.17,.143,.328,.094,0x6d604d,M.METAL,29)
 a.box(0,7.141,.134,.601,.208,.153,0x554536,M.PLANK)
 for(let s of [-1,1])a.pole(.222*s,.131,7.218,.176,.049,0x726d5a,M.GLAZE,.046,8)
 // A short service drop to the new house, with a shallow catenary.
 const p=t=>[-222.082+3.295*t,7.244-.593*t-.747*t*(1-t),-315.935-12.553*t]
 for(let i=0;i<6;i++)f.pipe(p(i/6),p((i+1)/6),.016,0x31302b,M.MATTE,.016,4,false)
 f.pole(-218.787,-328.488,5.971,.722,.028,0x6b665a,M.METAL,.024,6)
}
function pickets(f,l,g){
 woodFence(f,l,g,[-221.398,-318.592],[-217.101,-318.576],1.249)
 woodFence(f,l,g,[-221.406,-318.632],[-221.388,-336.592],1.86,board,redwood)
 woodFence(f,l,g,[-221.364,-324.968],[-218.814,-324.949],1.491)
}
function stoneCap(f,l,g,x,z){
 const q=f.sub(x,z)
 if(g){g.rect(q,0,0,.313,.312,.021);return}
 q.box(0,.769,0,.285,1.44,.284,pale,M.STUCCO,15)
 q.box(0,1.511,0,.372,.098,.365,latte,M.CONCRETE)
 if(l)q.box(0,1.578,0,.291,.058,.287,pale,M.STUCCO)
}
export function gableGarden(f,l,g){
 pickets(f,l,g)
 utilFront(f,l,g)
 utility(f,l,g)
 stoneCap(f,l,g,-217.091,-318.576)
 hedge(f,g,l,-218.961,-327.063,-217.137,-327.047,.826,.851,.157,0xcf9681)
 if(g){forecourt.block(g);return}
 if(!l)return
 const r=rng(612)
 for(let x=-219.024;x< -216.969;x+=.61)tuft(f,x,.148,-326.106,.474,.447,0x6f8744,r)
 for(let z=-327.126;z< -318.394;z+=.848)
  f.flat(-215.264,.157,z,2.468,.739,0xcdbfaf,M.CONCRETE)
 for(let z=-327.466;z< -318.394;z+=1.473){
  f.flat(-210.998,.15,z,5.811,.021,0x948a7c,M.MATTE)
 }
 if(l===2){
  pots(f,-217.49,-321.903,r,l,.86,0xd99c61,.156)
  pots(f,-217.527,-320.941,r,l,.734,0xedc876,.156)
  f.box(-214.102,.248,-318.493,.153,.176,.342,latte,M.STONE,31)
 }
}
export function palmGarden(f,l,g){
 woodFence(f,l,g,[-223.649,-318.692],[-221.389,-318.694],1.811,board,stone)
 woodFence(f,l,g,[-238.036,-324.596],[-238.036,-337.166],1.813,shade,stone)
 for(let [x,z,X,Z,w,h] of [
  [-237.92,-319.309,-232.397,-319.289,1.317,1.425],
  [-228.726,-319.276,-224.166,-319.258,1.557,1.766],
  [-237.925,-320.867,-237.89,-323.713,1.044,1.874],
  [-228.094,-323.315,-225.547,-323.311,1.102,.918],
  [-235.617,-323.649,-232.99,-323.694,.902,.711],
 ])hedge(f,g,l,x,z,X,Z,w,h,.171)
 if(g){
  g.rect(pickup,0,0,5.279,1.963,.091)
  return
 }
 if(!l)return
 const r=rng(6744)
 for(let x of [-231.561,-229.566])for(let i=0;i<18;i++)
  f.flat(x,.157,-318.261-i*.303,.186,.282,tint(0x976249,r.b(.91,1.135)),M.BRICK)
 for(let x of [-236.568,-235.273,-232.798,-228.138,-225.245,-224.417])
  bush(f,x,.149,-321.621,r.b(.542,1.106),r.b(1.314,2.254),r.pick([0x5f673b,0x464f2b,0x445a2d]),r,1)
 if(l===2)for(let [x,z]of [palmTree])for(let i=0;i<6;i++)
  tuft(f,x-.513+i*.204,.131,z+.456,.333,.29,0x8b8740,r)
}
export function gableCars(w){forecourt.add(w)}
export function palmCars(w){w.lotCars.push([pickup.x,pickup.z,pickup.a,7,paint[0],.003])}
export function timed(f,l,g,x,z,a=.019){
 const p=f.sub(x,z,a)
 if(g){bollard(g,p,0,0,.042);return}
 const steel=0x989282
 p.pole(0,0,.086,2.849,.034,steel,M.METAL,.034,l?7:5)
 p.box(0,2.66,.038,.381,.536,.032,0xe9e4d7,M.METAL)
 if(!l)return
 p.front(0,2.657,.057,.361,.513,0x397753,M.MATTE)
 p.front(0,2.657,.061,.347,.494,0xede9df,M.MATTE)
 sign(p,-.079,2.793,.065,.121,.174,'2',0x25623d,'Sans',833)
 sign(p,.064,2.816,.065,.13,.046,'HOUR',0x326243,'Sans',674)
 sign(p,.069,2.746,.065,.145,.047,'PARKING',0x326243,'Narrow',668)
 for(let [y,w]of [[2.668,.246],[2.61,.194],[2.56,.217],[2.518,.146]])p.front(0,y,.066,w,.013,0x537957,M.MATTE)
 p.box(0,2.47,.07,.237,.015,.013,0x286340,M.MATTE,29)
 p.b.tri(p.p(-.148,2.473,.074),p.p(-.084,2.444,.074),p.p(-.084,2.493,.074),0x286340,M.MATTE)
}
function utilFront(f,l,g){
 timed(f,l,g,-215.817,-315.904,.158)
 const q=f.sub(-214.27,-318.663)
 if(g){g.rect(q,0,0,.717,.489,.047);return}
 q.box(0,.625,0,.156,1.019,.174,board,M.PLANK,15)
 q.box(0,1.034,0,.767,.091,.266,fence,M.PLANK)
 q.beam([0,.729,0],[.312,1.016,0],.088,.128,redwood,M.PLANK)
 for(let s of [-1,1]){
  const a=q.sub(.166*s,0)
  a.box(0,1.229,0,.301,.296,.442,pale,M.METAL)
  if(!l)continue
  a.front(0,1.233,.224,.275,.264,0xcfc8b3,M.METAL)
  a.box(0,1.257,.241,.176,.029,.041,board,M.METAL,29)
 }
 if(l)for(let x of [-217.102,-218.857])
  f.box(x,.733,-318.643,.116,1.187,.125,redwood,M.PLANK,31)
 if(l===2){
  f.flat(-220.31,.145,-317.822,.711,.426,0x898070,M.METAL)
  f.flat(-219.811,.144,-316.184,.573,.674,0xb8af9a,M.CONCRETE)
 }
}
