// Bearing is almost along College. The west end bay is a through
// arcade, leaving paved access to the small court beside the flats.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {span,facet,skirt} from './willowApproachCraft.js'
import {wall,bollard,solids} from './calAshPlan.js'
import {hedge} from './calYaleLots.js'
import {shutter,service} from './calAshMasonry.js'
import {reveal,lobby,run,fullWall,sconce,salon,pot} from './calOxfordTerraceGlass.js'
import {black,nickel,base,bronze,white,limestone,porcelain,stone} from './calOxfordTerracePlan.js'

const east=-198.785,pier=-213.932,west=-218.088,face=-210.567,rear=-237.771
const c=0xe3d7c3,ledge=0xc0b19b,rail=0x574940
const gates=[-210.902,-206.314,-201.793]
function pair(q,l,x,y,wall=c,blind=false){
 for(let s of [-1,1])reveal(q,l,x+s*.823,y,1.131,2.011,1,1,wall,blind&&s===1)
}
function ridges(q,l){
 const h=12.427,z=-210.578
 for(let [i,x]of [-218.016,-209.294].entries()){
  const X=x+4.986,Z=i?z:-215.816,v=(u,w)=>h+(u-x)*.326
  const poly=[x,Z,X,Z,X,-235.818,x,-235.818]
  facet(q,poly,v,i?0x8c8076:0x96897c,M.METAL)
  for(let [r,s]of [[Z,1],[-235.818,-1]]){
   const a=q.p(x,h-.078,r),b=q.p(X,h-.078,r),d=q.p(X,v(X),r)
   if(s>0)q.b.tri(a,b,d,c,M.STUCCO)
   else q.b.tri(a,d,b,c,M.STUCCO)
   q.beam([x,h,r],[X,v(X),r],.096,.137,ledge,M.METAL)
  }
  q.box(X,h+.712,(Z-235.818)*.5,.154,1.778,Z+235.818,c,M.STUCCO,12)
  if(l){
   for(let z=Z-.312;z>=-235.805;z-=.931)q.beam([x,h+.026,z],[X,v(X)+.027,z],.032,.038,0x74634d,M.METAL)
  }
 }
 q.box((east+pier)/2,12.287,-224.033,east-pier+.156,.153,27.215,0x97897e,M.ROOF,16)
 q.box(-215.981,12.246,-225.702,4.177,.119,20.453,0x958a78,M.ROOF,16)
 q.box(-215.972,9.162,-213.141,4.316,.176,5.124,0x97897b,M.ROOF,16)
}
function front(q,l){
 const wall=span(q,pier,face,east,face+.082)
 fullWall(wall,12.464,c,0,wall.len,.416,3.778)
 const bay=gates.map(x=>x-(east+pier)/2)
 const openings=bay.map(x=>[x-1.551,x+1.551])
 run(wall,l,openings,3.789,c)
 for(let [i,x]of bay.entries()){
  for(let y of [6.065,10.056])pair(wall,l,x,y,c,i===1)
  const p=wall.sub(x,-.483)
  for(let s of [-1,1])p.box(1.557*s,1.934,.097,.064,3.788,.844,c,M.STUCCO,61)
  p.box(0,3.756,.021,3.066,.092,.954,0xd9c6a8,M.STUCCO,32)
  lobby(p,l,3.09,3.732,2,'',i===1)
  if(l){
   salon(p,l,3.443,3.761,3.196,0xb09a7c)
   service(p,l,.245,-3.143,0x685743,1.257,2.462)
   p.box(-.164,.584,-2.633,2.112,.924,.709,0x725443,M.PLANK)
   p.box(-.164,1.077,-2.637,2.182,.086,.798,stone,M.STONE)
   p.box(.111,1.321,-2.598,.663,.401,.051,black,M.METAL)
  }
 }
 if(l)for(let y of [4.639,8.444])wall.front(0,y,.014,wall.len-.003,.014,ledge,M.STUCCO)
}
const piers=[-210.946,-214.449,-217.724,-221.269,-224.59,-228.128,-231.358,-234.687,-237.215]
function passage(q,l,g){
 for(let [i,z] of piers.entries()){
  if(g){
   g.rect(q,-217.632,z,.986,i===8?.741:1.081,.039)
   continue
  }
  const c1=i===0||i===8?c:0xddd1bb
  q.box(-217.632,1.945,z,.987,3.871,i===8?.741:1.081,c1,M.STUCCO,15)
  q.box(-217.631,.594,z,1.018,1.185,i===8?.787:1.117,base,M.CONCRETE,31)
  if(l&&i%2===1){
   q.box(-215.438,3.712,z,.512,.112,.513,0xf4e8c8,M.GLOW)
   q.box(-215.438,3.818,z,.59,.119,.583,ledge,M.METAL)
  }
 }
 if(g)return
 const p=span(q,west,face-.063,pier+.019,face-.053)
 fullWall(p,9.437,c,0,p.len,.282,3.781)
 pair(p,l,.125,6.037)
 const tr=span(q,west,-215.864,pier+.037,-215.857)
 fullWall(tr,12.479,c,0,tr.len,.326,9.084)
 reveal(tr,l,-.134,10.526,1.137,1.815,1,1,c)
 const t=span(q,pier,rear,pier,face)
 fullWall(t,4.59,c,1.149,t.len)
 for(let x of [-10.799,-7.311,-2.908,1.232,6.003,9.691]){
  if(x===1.232||x===9.691){
   service(t,l,x,.053,0x504337,1.257,2.584)
   sconce(t,l,x+.925)
  }else reveal(t,l,x,1.974,1.942,2.157,2,1,c)
 }
 q.box(-215.972,3.901,-224.061,4.253,.224,27.063,0xd5c6ab,M.STUCCO,32)
}
function bay(q,l){
 const w=3.291,h=2.712
 q.front(0,10.108,.019,w,h,0x574d40,M.STUCCO)
 q.front(0,10.018,.027,w-.762,h-.558,0x5f6160,M.WINDOW)
 q.box(0,8.721,.579,w+.206,.164,1.339,ledge,M.CONCRETE)
 for(let s of [-1,1])q.box(s*w/2,10.145,.54,.261,h+.466,1.135,c,M.STUCCO,13)
 q.box(0,11.543,.579,w+.182,.153,1.37,ledge,M.CONCRETE)
 glass(q,0,w,8.744,9.707,1.137,.649)
 if(l){
  q.box(0,9.73,1.137,w,.052,.058,nickel,M.METAL)
  for(let s of [-1,1])q.box(s*1.339,9.227,1.119,.048,.981,.069,bronze,M.METAL,15)
 }
}
function staunton(q,l){
 const r=span(q,west,rear,west,face-.048)
 fullWall(r,9.383,c,0,r.len,.341,3.811)
 const t=span(q,west,rear+2.181,west,face-5.282)
 fullWall(t,12.461,c,0,t.len,.28,9.316)
 for(let [i,x] of [-11.345,-6.57,-2.163,2.359,6.912,11.453].entries()){
  if(i)pair(r,l,x,6.155,c,i===4)
  else reveal(r,l,x,6.155,1.149,1.927,1,1,c)
  if(i===1||i===4)pair(r,l,x,10.102)
  if(i===2||i===3)bay(r.sub(x,0),l)
 }
 const back=span(q,east,rear,pier-.069,rear-.011)
 fullWall(back,9.378,c,1.037)
 const rearTop=span(q,-203.379,rear+.016,-211.529,rear+.021)
 fullWall(rearTop,12.409,c,0,rearTop.len,.32,9.051)
 pair(rearTop,l,.126,10.265)
 for(let x of [-5.456,-1.676,2.111,5.796])pair(back,l,x,6.064)
 for(let x of [-4.342,1.429])service(back,l,x,.037,0x8b7b6a,1.932,2.462)
 const exit=span(q,pier,rear,west,rear)
 fullWall(exit,9.378,c,0,exit.len,.371,3.808)
 pair(exit,l,0,6.058)
}
function joint(q,l){
 const panel=span(q,east-.039,face+.033,-195.786,-210.484)
 fullWall(panel,12.46,0xdacdaf,.971)
 for(let x of [-.469,.084,.632])for(let j=0;j<19;j++){
  if(!l&&j%2)continue
  panel.front(x,1.047+.562*j,.033,.172,.181,0x675847,M.METAL)
 }
 const v=q.sub(-197.075,-209.843)
 for(let s of [-1,1]){
  v.pole(.401*s,0,.094,.677,.073,0xaa4640,M.METAL,.077,8)
  v.box(.401*s,.693,.064,.212,.196,.137,0xb64f3e,M.METAL)
  v.disk(.401*s,.692,.143,.068,.067,nickel,M.METAL,9)
 }
 const upper=span(q,-195.856,-210.522,-195.677,-217.147)
 fullWall(upper,12.484,c)
 const notch=span(q,-195.831,-217.132,-191.716,-215.494)
 fullWall(notch,12.539,c)
}
export function collegeEntry(f,l,g){
 passage(f,l,g)
 if(g){
  wall(g,f,pier,rear,pier,face,.083)
  wall(g,f,pier,face,east,face,.042)
  wall(g,f,east,face,-195.798,-210.502,.053)
  wall(g,f,east,rear,pier,rear,.083)
  for(let s of [-1,1])bollard(g,f,-197.075+.401*s,-209.842,.144)
  return
 }
 front(f,l)
 staunton(f,l)
 joint(f,l)
 ridges(f,l)
}
