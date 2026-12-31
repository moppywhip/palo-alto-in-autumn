// The off-white two-storey office opposite the Cambridge signal.
// Blockwork fins stand proud of the glass, and the black vestibule at
// the south end shares its tile landing with a long flower trough.
import {M,pi,rng} from './palette.js'
import {room,entry,glazing} from './display.js'
import {bush,tuft} from './garden.js'
import {ash,apron,site} from './calAshPlan.js'
import {units,downpipe,pane} from './calAshMasonry.js'
import {panels,station,planter} from './calYaleDesk.js'
import {parkingPole,aggregateBin,envelope,sidewalkPanel,outlineFace} from './calYaleEastDetail.js'
import {courtPaving,courtCars,court} from './calYaleEastCourt.js'
import {rear,rearPaving} from './calYaleEastRear.js'

const ivory=0xd6cfc0,block=0xcfc6b6,grout=0xafa791,black=0x222427,olive=0x758273
const p=[-178.579,-64.162,-179.463,-54.723,-151.365,-54.473,-151.216,-63.867]
const base=apron(),v=outlineFace(ash(null),p)
const W=v.len,depth=-.867
courtPaving(base)
rearPaving(base)
sidewalkPanel(base,v,-W/2,W/2,depth-.088,.643)
sidewalkPanel(base,v,-W/2+.182,W/2-.233,depth-.063,.132,.157,0xa67f61,M.BRICKWALK)
base.slab(-180.988,-180.182,-60.63,-59.224,0x755d44,M.SOIL,.151)

function pier(q,l,x,s){
 const d=.986,w=.496
 const a=q.sub(x,depth+d/2)
 a.box(0,3.917,0,w,7.829,d,block,M.AGGREGATE,31)
 a.box(0,7.837,0,w+.031,.089,d+.059,ivory,M.CONCRETE,61)
 if(!l)return
 const b=a.sub(-w*.5*s,0,s*pi/2)
 for(let i=1;i<28;i++){
  const y=.131+i*.273
  a.front(0,y,d/2+.006,w-.002,.009,grout,M.MATTE)
  b.front(0,y,.009,d-.007,.011,grout,M.MATTE)
  if(l===2&&i%2===1)b.front(0,y+.138,.005,.008,.263,grout,M.MATTE)
 }
}
function desk(q,l){
 const a=q.sub(0,depth)
 if(!l){
  pane(a,l,-.646,1.912,-.067,6.189,2.411,black,0xa9a393,1,5,true)
  pane(a,l,3.268,1.671,-.067,1.549,2.932,black,0x36393a)
  pane(a,l,0,4.731,-.064,7.849,2.15,black,0x40454b,1,8)
  return
 }
 room(a,7.924,3.283,6.894,0x949184,0x84725f,0xc2bcad,.158)
 room(a.sub(0,-.014),7.995,5.986,6.986,0x79817e,0x6c6658,0xa4a08d,3.394)
 glazing(a,-.773,6.394,.664,3.071,5,black,l,.016,2.617,.067,.647)
 a.front(-.731,1.914,-.124,6.413,2.324,0x99917d,M.BLINDS)
 a.front(-.724,2.803,-.103,6.414,.417,0x827967,M.BLINDS)
 entry(a,3.187,.014,1.477,3.074,black,l,'2335',false,2.579,.161,true)
 a.box(2.431,1.589,.021,.114,2.911,.154,black,M.METAL,29)
 a.box(3.858,1.681,.108,.064,.171,.066,0x843d29,M.METAL)
 a.box(2.586,1.771,.116,.184,.204,.02,0xe8e4d6,M.MATTE,29)
 glazing(a,0,7.928,3.691,5.802,8,black,l,.009,5.438,.061,.785)
 a.front(0,5.586,-.102,7.919,.306,0x877d64,M.BLINDS)
 a.box(.007,3.639,.061,8.111,.107,.211,olive,M.METAL,61)
 a.box(.013,5.872,.101,7.971,.131,.296,olive,M.METAL,61)
 a.box(.009,3.159,.107,8.136,.124,.309,olive,M.METAL,61)
 const up=a.sub(0,0,0,3.249)
 station(up.sub(2.572,-2.117),l,1.857)
 station(up.sub(-1.391,-2.78),l,1.679)
 station(a.sub(1.817,-4.394),l,2.272)
 planter(a.sub(2.011,-1.319),l,0xa46c45)
 planter(up.sub(-3.356,-1.111),l,0x947754)
 panels(a,l,0,-2.446,2.057,3,3.162)
 panels(a,l,0,-3.964,2.081,3,5.886)
}
function trough(q,l){
 const x=-.686,z=-.432
 q.box(x,.314,z,5.811,.333,.511,0x808277,M.METAL,31)
 q.flat(x,.487,z,5.688,.449,0x4f3f30,M.SOIL)
 const r=rng(2335)
 for(let i=0;i<17;i++){
  const u=x-2.617+i*.327
  if(i%4===2)tuft(q,u,.469,z,.429,.234,0xa6ad41,r)
  else bush(q,u,.425,z,r.b(.194,.285),r.b(.217,.315),0x676f46,r,l,0xeee9d9)
 }
}
function outside(f,l,g){
 parkingPole(f,l,g,-180.749,-63.674,-pi*.5,true)
 aggregateBin(f,l,g,-180.837,-55.263)
}
function office(f,l){
 const q=envelope(f,p,7.107,ivory,M.AGGREGATE,0x938e80,.022,4)
 q.box(0,3.348,-.971,W-.103,.603,.197,ivory,M.STUCCO,61)
 q.box(-.933,.353,-.96,W-1.956,.613,.211,ivory,M.STUCCO,29)
 q.box(0,6.716,-.931,W-.237,1.705,.192,ivory,M.STUCCO,29)
 q.box(0,7.613,-.481,W,.099,.788,block,M.AGGREGATE,31)
 for(let s of [-1,1]){
  pier(q,l,s*(W/2-.24),s)
  q.box(s*4.004,3.778,-.638,.367,7.428,.456,ivory,M.STUCCO,29)
  q.box(s*4.37,7.436,-1.146,.416,.667,.93,block,M.AGGREGATE,31)
 }
 desk(q,l)
 trough(q,l)
 const back=f.sub(-151.291,-59.17,-1.55494)
 back.box(0,7.562,-.193,9.527,.946,.374,ivory,M.AGGREGATE,31)
 back.box(0,8.04,-.187,9.621,.078,.463,olive,M.METAL,31)
 rear(f,l)
 downpipe(back,l,4.324,7.986,.117,olive)
 if(l){
  units(f,l,7.107,[[-164.293,-62.314,4.279,2.612,1.135],[-168.672,-60.02,2.451,2.978,.659],
    [-160.126,-59.177,1.091,1.409,.558],[-172.125,-61.557,2.12,1.56,.672]])
 }
 court(f,l)
 outside(f,l)
}
function walls(f,g){
 const q=outlineFace(f,p)
 const a=q.p(.487-W/2,0,depth),b=q.p(W/2-.494,0,depth)
 const c=q.p(.487-W/2,0,.123),d=q.p(W/2-.494,0,.123)
 const r=f.p(p[2],0,p[3]),s=f.p(p[4],0,p[5]),t=f.p(p[6],0,p[7]),u=f.p(p[0],0,p[1])
 g.poly([u,c,a,b,d,r,s,t].flatMap(([x,,z])=>[x,z]),.041)
 g.rect(q,-.686,-.432,5.811,.491,.042)
 court(f,0,g)
 rear(f,0,g)
 outside(f,0,g)
}
export const ivyOffice={...site(44601,office,walls,base),extra:courtCars}
