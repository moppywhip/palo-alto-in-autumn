// 2555 Park Boulevard. World-aligned rear bays follow the service lane.
// The front, lobby, Grant balconies and exposed stair towers follow Park.
import {Frame} from './mesh.js'
import {M,rng,pi} from './palette.js'
import {door} from './millwork.js'
import {tuft,bush} from './garden.js'
import {site,extent,local,solid,prism,plant,glass,west,east} from './calParkFrame.js'
import {parkCurb,parkCurbCars} from './calParkCurb.js'
import {livingWall} from './calParkSouthBench.js'
import {curtain,terrace} from './calParkSouthScreen.js'

const form=0xc1bbae,aluminum=0xb1ac9f,fascia=0xe3e0d5,silver=0x868883,bronze=0x463e37
const level=.148
const floor=extent(254.379,141.941,275.164,194.367)
function grade(x,z){
 const [u,v]=local(x,z)
 if(u>254.413&&u<=258.755&&v>142.004&&v<194.329)return level
 if(v>192.135&&v<194.361&&u>258.755&&u<274.922)return level
 return null
}

// The return in the roof over the rear terrace follows the jog in the
// upper glazing. Neither terrace is faced with a solid curtain below it.
const plan=[258.691,142.214,258.691,167.445,254.842,167.445,254.842,192.907,
 261.353,192.907,261.353,187.758,268.469,187.758,268.469,192.529,
 274.571,192.529,276.219,173.992,272.762,173.992,273.932,160.813,
 277.39,160.813,278.649,146.63,273.033,146.63,273.033,142.214]
function seams(q,l,w,h=10.872){
 if(!l)return
 const n=Math.round(w/1.454)
 for(let i=1;i<n;i++)q.front(w*(i/n-.5),h/2,.007,.019,h-.105,0x999288,M.CONCRETE)
 for(let j=1;j<h/1.611;j++)q.front(0,j*1.536,.012,w-.038,.019,0xa59e90,M.CONCRETE)
 if(l===2)for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  for(let s=0;s<6;s++){
   const y=.562+s*1.614
   q.front(x,y,.017,.044,.046,0x887e72,M.METAL)
  }
 }
}
function stairs(f,l,g){
 solid(f,g,254.987,142.191,258.685,144.529,10.951,bronze,M.METAL)
 solid(f,g,254.864,144.54,258.678,148.983,10.942,form,M.CONCRETE)
 if(g)return
 const q=f.sub(254.976,143.348,west)
 glass(q,l,0,5.513,.019,2.294,10.311,2,bronze,0x689899,M.GLASS,.063)
 const line=f.sub(256.879,142.18,pi)
 glass(line,l,0,5.451,.016,3.649,10.542,3,bronze,0x709894,M.GLASS,.049)
 for(let y of [3.846,4.151,7.121,7.317,10.596]){
  q.box(0,y,.071,2.37,.067,.131,aluminum,M.METAL)
  line.box(0,y,.081,3.736,.064,.117,aluminum,M.METAL)
 }
 const wall=f.sub(254.859,146.751,west)
 seams(wall,l,4.452)
 const at=f.sub(256.704,148.987)
 seams(at,l,3.699,10.881)
 f.box(258.994,11.472,146.314,2.228,.994,2.712,form,M.CONCRETE)
 f.box(259.018,12.013,146.32,2.356,.148,2.832,0xcec7b9,M.METAL)
}

function cantilever(f,l,g){
 const q=f.sub(253.37,158.23,west)
 solid(f,g,258.299,149.259,258.685,166.398,3.171,0x4a4743,M.METAL)
 const columns=[149.873,156.013,161.819,166.327]
 for(let i=0;i<columns.length;i++){
  const u=i===0?254.991:255.338
  solid(f,g,u,columns[i]-.171,u+.312,columns[i]+.179,3.481,form,M.CONCRETE)
 }
 if(g)return
 terrace(q,l,18.387,9,true)
 const lobby=f.sub(258.281,157.842,west)
 glass(lobby,l,0,1.715,.013,16.981,2.955,10,bronze,0x637778,M.GLASS,.053,2.474)
 door(lobby,-3.412,.156,2.324,2.914,bronze,l,'',true,M.GLASS)
 for(let k of [1.724,7.076])lobby.box(k,1.481,.165,.09,2.731,.365,silver,M.METAL)
 if(!l)return
 for(let i=0;i<8;i++){
  const x=i*2.122-7.439
  q.flat(x,.153,-3.466,.018,3.757,0x827c73,M.CONCRETE)
 }
}
function lowerGarden(f,l,g){
 const r=rng(136317)
 for(let [u,a,b,w,h] of [[254.771,143.337,149.374,.546,.194],[255.562,157.181,162.631,1.116,.477],
   [256.303,162.794,166.311,2.109,.912]]){
  const q=f.sub(u,(a+b)/2,west)
  if(g){g.rect(q,0,0,b-a,w,.041);continue}
  q.box(0,h/2+.11,0,b-a,h,w,form,M.CONCRETE,31)
  q.flat(0,h+.123,0,b-a-.161,w-.137,0x614f3b,M.SOIL)
  const n=Math.floor((b-a)/.462)
  for(let j=0;j<n;j++){
   const x=(b-a-.349)*((j+.5)/n-.5)
   if(w>1.34)bush(q,x,h+.122,-.448,.457,r.b(.554,.849),0x6b773a,r,1)
   tuft(q,x,h+.141,w*.198,r.b(.451,.741),r.b(.512,.846),r.pick([0x636834,0x6a7348,0x505e3d]),r)
  }
 }
 if(g){g.post(f,254.759,162.735,.127);return}
 // Red standpipe between the low retaining wall and the lobby planter.
 const pipe=f.sub(254.759,162.735,west)
 pipe.pole(0,0,level-.018,.816,.071,0xa82e22,M.METAL,.069,8)
 pipe.pipe([0,.817,0],[0,.817,.181],.091,0xad352a,M.METAL,.092,8)
 pipe.pipe([-.131,.819,.177],[.127,.819,.177],.061,0xb79d63,M.METAL,.06,9)
 pipe.pole(0,0,.919,.069,.092,0xab4031,M.METAL,.058,8)
}

function grant(f,l,g){
 // Glass corner and a second open roof garden off Grant Avenue.
 solid(f,g,256.509,167.257,274.622,192.222,3.88,0x635846,M.CONCRETE)
 solid(f,g,256.166,167.742,256.497,169.074,3.326,0x4b5831,M.STUCCO)
 solid(f,g,256.171,171.39,256.502,192.355,3.264,0x384730,M.STUCCO)
 solid(f,g,268.451,192.23,274.566,192.486,4.289,form,M.CONCRETE)
 if(g)return
 const wall=f.sub(254.824,180.313,west)
 wall.box(0,3.826,.064,25.515,.638,1.654,fascia,M.CONCRETE)
 wall.box(0,3.624,.256,25.566,.179,1.318,0xbbbaa8,M.METAL)
 curtain(wall,l,23.766,16,4.264,10.365)
 wall.box(.006,10.721,.179,25.513,.535,1.489,fascia,M.STUCCO)
 const end=f.sub(257.915,192.924)
 curtain(end,l,6.547,5,4.291,10.313,false)
 end.box(0,3.822,.08,8.072,.557,.585,fascia,M.CONCRETE)
 end.box(0,10.695,.04,7.521,.586,.713,fascia,M.STUCCO)
 const stairs=f.sub(271.512,192.547)
 seams(stairs,l,6.074)
 for(let u of [-2.301,2.169])glass(stairs,l,u,5.644,.047,.764,9.816,1,bronze,0x7f9795,M.GLASS,.048,6.91)
 const balcony=f.sub(264.913,193.773)
 terrace(balcony,l,7.019,4)
 const t=f.sub(264.866,192.231)
 glass(t,l,0,1.659,.037,6.839,2.862,5,bronze,0x778284,M.GLASS,.06)
 door(t,.019,.132,1.244,2.59,bronze,l,'',false,M.GLASS)
 // Perimeter column at the open stair and a planted screen around
 // the west corner, where the public bench finishes.
 end.box(3.196,1.872,-.599,.428,3.514,.582,form,M.CONCRETE)
 end.box(.078,1.743,-.742,6.584,3.118,.109,0x406038,M.BOARD_SCREEN)
 const r=rng(8013)
 for(let j=-4;j<=4;j++)for(let i=0;i<3;i++){
  bush(end,j*.667,.361+i*.843,-.416,.493,1.221,r.pick([0x44592f,0x5b733a,0x577342]),r,1)
 }
}

function eastWall(f,l,g){
 const t=new Frame(f.b)
 const e=-292.395
 // Inset rear patio over the garage facing the service aisle.
 solid(t,g,-297.071,2631.73,e,2659.259,3.792,0x827c6e,M.CONCRETE)
 if(g)return
 for(let [a,b,x]of [[2632,2645.818,e],[2646.426,2659.07,-295.84],[2659.495,2677.458,e]]){
  const q=t.sub(x+.048,(a+b)/2,east)
  curtain(q,l,b-a-.426,Math.round((b-a)/1.521),4.214,10.351,false)
 }
 const deck=t.sub(e+.023,2652.837,east)
 deck.box(0,3.65,.021,13.409,.347,.464,form,M.CONCRETE)
 deck.box(0,4.092,-.427,13.119,.629,.752,0x8a8272,M.CONCRETE,31)
 deck.box(0,4.575,-.483,13.082,.534,.537,0x435630,M.BOARD_SCREEN,31)
 const r=rng(3261)
 for(let i=-8;i<=8;i++)bush(deck,i*.736,4.403,-.494,.612,r.b(1.521,2.187),r.pick([0x476136,0x637c37,0x748243]),r,1)
 const lower=t.sub(e+.018,2645.155,east)
 for(let i=-2;i<=2;i++){
  const q=lower.sub(i*5.153,.042)
  q.box(0,1.881,.011,5.139,3.49,.119,0x595049,M.BOARD_SCREEN,31)
  if(!l)continue
  q.front(0,1.719,.083,4.917,2.958,0x393d36,M.BOARD_SCREEN)
  q.box(-2.437,1.909,.153,.198,3.577,.347,form,M.CONCRETE)
  q.box(0,3.218,.176,.617,.106,.161,0xede2ba,M.GLOW)
 }
 // The concrete stair is also seen above the two lower gables on Sherman.
 const back=f.sub(265.884,142.186,pi)
 for(let i=0;i<3;i++)glass(back,l,0,2.13+3.309*i,.027,12.556,2.59,8,bronze,0x889290,M.GLASS,.055)
}

function annex(f,l,g){
 const q=new Frame(f.b)
 solid(q,g,-292.431,2663.745,-280.337,2676.843,4.891,0xdfc898,M.STUCCO)
 if(g)return
 q.box(-286.366,4.922,2670.284,12.167,.087,13.228,0xc8b893,M.METAL,31)
 const gate=q.sub(-280.313,2670.154,east)
 gate.box(0,1.643,.039,5.243,3.21,.091,bronze,M.METAL,31)
 gate.front(0,1.639,.109,5.019,3.085,0x938976,M.FLUTED_METAL,[0,0,44,3])
 for(let s of [-1,1]){
  gate.pole(s*4.761,.089,.133,4.748,.058,aluminum,M.METAL)
  gate.box(s*3.198,3.358,.069,.338,.159,.268,0x4c4239,M.METAL)
  gate.front(s*3.198,3.358,.207,.261,.108,0xe1cb95,M.GLOW)
 }
 const gas=q.sub(-291.118,2676.876)
 gas.pole(0,.046,.134,4.731,.064,0xb29e7c,M.METAL)
 gas.box(0,.637,.13,.496,.462,.281,0x655e50,M.METAL)
 if(l){
  gas.disk(0,.654,.274,.123,.12,0xe4d4b7,M.STONE,9)
  for(let i of [-1,1])gas.pole(.317*i,.209,.043,.716,.034,0x877763,M.METAL)
 }
 const side=q.sub(-285.885,2663.718,pi)
 door(side,2.892,.016,1.101,2.618,bronze,l,'',false,M.METAL,false,1.876)
 for(let i=0;i<4;i++)side.front(-2.42+i*.761,3.597,.031,.693,.694,0x867660,M.FLUTED_METAL,[0,0,14,.691])
 const bed=f.sub(280.492,193.298),r=rng(6421)
 bed.flat(0,.127,0,11.832,1.771,0x856549,M.SOIL)
 for(let x of [-4.768,-1.618,-.737,.119,2.767,3.567,4.547]){
  bush(bed,x,.124,.099,.622,r.b(.574,1.026),r.pick([0x435531,0x67762b,0x637337]),r,1)
 }
}
function model(f,l,g){
 const shell=[258.718,142.24,258.718,168.223,274.647,168.223,277.083,146.659,
  273.019,146.659,273.019,142.24]
 prism(f,g,shell,3.876,0x9a988d,M.CONCRETE)
 prism(f,g,plan,10.884,form,M.CONCRETE,3.416,0xa9a194,M.GRAVEL)
 stairs(f,l,g)
 cantilever(f,l,g)
 grant(f,l,g)
 livingWall(f,l,g)
 lowerGarden(f,l,g)
 eastWall(f,l,g)
 parkCurb(f,l,g)
 if(g)return
 // Finish the pavement inside the site, including the recessed entries.
 f.flat(256.584,level,168.1665,4.342,52.325,0xc0b7a7,M.CONCRETE)
 f.flat(266.8385,level,193.248,16.167,2.226,0xb7b1a3,M.CONCRETE)
 f.box(255.787,3.445,180.059,3.92,.146,25.311,0x8b836f,M.CONCRETE)
 f.box(277.042,3.543,154.167,2.886,.317,14.692,form,M.CONCRETE)
 for(let x of [262.267,266.366,270.375])plant(f,l,x,149.817,10.872,2.981,2.752,1.156)
 plant(f,l,266.293,174.641,10.877,4.529,8.275,1.374)
}
export const southOffice=site(65544,12.327,model,{extent:floor,grade,extra:parkCurbCars,radius:51})
export const southAnnex=site(43239,4.96,annex)
