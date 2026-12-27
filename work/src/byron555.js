// The Hamilton. Four storeys on Byron, with one low wing, an inset
// courtyard and the long stepped return to Middlefield. Axes follow
// the street wall. Distances in metres with the Byron portal as datum.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,tint,round} from './palette.js'
import {cutByronDrive,northDrive} from './byronGarage.js'
import {surveyAprons} from './surveyAprons.js'
import {missionHip,missionSlope} from './laneTiles.js'
import {vault} from './mission.js'
import {bench} from './props.js'
import {sign} from './atlas.js'
import {entry} from './display.js'
import {downspout} from './woodwork.js'
import {pots,bush,tuft} from './garden.js'
import {casement,roundLight,balcony,wash,cream,wood,beam,honey,trim,bronze,white,grille} from './byronJoinery.js'

const h=pi/2,yard=.158,half=6.846,centre=90.29
const screen=0x4d6634,slate=0xb29b84,iron=0x403830,rail=0x644d3d
const Q=b=>new Frame(b,782.737,centre,h)
const pair=[-1,1],sills=[3.701,6.813,9.951]
const drive=[777.04,73.624,779.878,73.678,781.237,75.681,781.373,84.011,780.99,85.445,
 780.942,96.958,781.183,99.212,781.761,107.036,784.305,111.618,784.184,116.132,
 782.834,117.344,777.04,117.544,777.04,112.704,777.123,111.832,777.219,79.99,
 777.04,78.911]
const entryPath=[780.4,85.531,783.358,85.531,783.358,87.52,785.523,87.52,
 785.523,93.206,783.368,93.206,783.368,96.237,780.408,96.237]
const outline=[782.813,68.279,782.813,76.942,783.496,76.942,783.496,83.444,
 782.737,83.444,782.737,87.452,785.214,87.452,785.214,93.128,782.737,93.128,
 782.737,97.136,783.417,97.136,783.417,104.533,786.534,104.533,786.534,112.32,
 784.599,112.32,784.599,119.078,781.103,119.078,781.103,128.621,
 799.406,128.621,799.406,129.844,838.467,129.844,838.467,81.632,806.851,81.632,
 806.851,77.516,807.613,77.516,807.613,68.279]
export function byronSite(data){
 const house=data.b.find(v=>v[0]===62553)
 if(!house||data.byron555)return
 data.byron555=true
 house[4]=outline.slice()
 // The point cloud predates the loss of the easternmost tree.
 // Follow the two date palms in the 2025 aerials at the pavilion.
 data.t=data.t.filter(([x,z])=>!((x>780&&x<800&&z>128.9&&z<134.702)||(x>780&&x<785&&z>108&&z<112)))
 for(const [x,z,H,r] of [[784.331,130.884,9.146,3.847],[790.091,130.987,10.092,4.121]]){
  data.t.push([x,z,7,H,r,.743,0,0,[7,3,14,-23,6,12,19],'Phoenix canariensis'])
 }
 data.t.push([779.208,68.851,5,6.964,3.117,.362,3,0,[5,-3,6,14,-9,-17,4]],
  [826.621,136.301,0,10.989,3.636,.491,3,0,[0,22,-13,17,-8,-16,-4]],
  [831.997,75.864,5,7.561,3.742,.391,3,0,[5,-12,-4,12,9,-8,10]])
 surveyAprons(data,[
  [773.86,63.791,-h,3.273,1.397,.454],
  [773.837,76.212,-h,2.665,1.416,.474],
  [773.773,115.118,-h,2.444,1.419,.446]
 ],62553)
 cutByronDrive(data)
 data.s.push([3,[810.838,129.6,812.351,129.6,812.351,133.929,810.838,133.929]],
  [5,drive],[9,entryPath],
  [3,[784.125,113.757,785.066,113.733,785.075,116.047,784.125,116.021]])
 // Remove low-return walls and the lost crown from the automatic shrub pass.
 if(!data.shrub)return
 const a=data.shrub
 let j=0
 for(let i=0;i<a.length;i+=3){
  let x=a[i]/8,z=a[i+1]/8
  if(x>=776.832&&x<=797.12&&z>60.421&&z<67.893)continue
  if(x>=777.075&&x<=840&&z>=67.919&&z<132.689)continue
  a[j++]=a[i];a[j++]=a[i+1];a[j++]=a[i+2]
 }
 a.length=j
}
export function byronWalls(g){
 northDrive(new Frame(null),0,g)
 g.poly(outline,.058)
 const f=Q(null)
 for(let s of pair){
  g.rect(f,s*.973,-.222,.237,.444,.054)
  g.rect(f,s*2.969,-.161,.313,.489,.059)
  g.rect(f,s*4.249,.457,1.615,.723)
  g.post(f,s*2.481,-.218,.297)
  for(let x of [1.042,2.974])g.post(f,s*x,1.341,.208)
 }
 for(let p of [[778.217,67.615],[781.451,68.824]])g.disc(...p,.172)
 g.wall(782.071,69.704,782.071,85.385,.415)
 g.wall(782.146,96.329,782.09,104.065,.422)
 g.wall(780.37,119.292,780.386,127.899,.349)
 g.wall(781.201,131.439,798.821,131.439,.38)
 g.wall(800.036,132.746,810.544,132.746,.606)
 g.wall(812.613,132.928,839.341,132.928,.568)
 g.wall(841.121,79.342,841.083,131.599,.741)
 for(let s of pair)g.wall(811.59+s*1.07,130.197,811.59+s*1.07,133.531,.167)
 g.wall(811.024,76.947,840.167,76.915,.341)
 g.wall(779.173,118.681,779.155,130.705,.527)
 g.wall(780.826,105.787,781.139,108.725,.252)
}
function mass(f,x,z,w,d,t,c=wash,b=.049,m=M.STUCCO,faces=31){
 f.box(x+w*.5,(b+t)*.5,z+d*.5,w,t-b,d,c,m,faces)
}
function roof(f,l,x,z,w,d,y,rise,dx,dz=dx){
 missionHip(f.sub(x+w*.5,z+d*.5),l,w,d,y,rise,dx,dz)
}
function eaves(q,l,start,w,y,tail){
 q.box(start+w/2,y-.242,.027,w,.273,.264,wood,M.PLANK,31)
 if(!l)return
 const n=round(w/.436)
 for(let j=0;j<n;j++){
  const x=start+w*(j+.5)/n
  q.box(x,y-.174,tail*.47,.089,.184,tail,beam,M.PLANK)
  q.box(x,y-.302,.134,.069,.074,.286,wood,M.PLANK)
 }
}
function lantern(q,l,s){
 const m=q.sub(s*3.203,.251,0,2.751)
 m.box(0,0,0,.168,.341,.122,iron,M.METAL)
 m.beam([0,-.142,.046],[0,.011,.394],.062,.041,iron,M.METAL)
 m.pole(0,.391,.004,.112,.089,iron,M.METAL,.153,6)
 m.pole(0,.391,.119,.362,.122,0xffdab0,M.GLOW,.165,6)
 m.pole(0,.391,.489,.148,.222,iron,M.METAL,.028,6)
 if(!l)return
 m.pole(0,.391,.619,.127,.028,bronze,M.METAL,.013,6)
 for(let j=0;j<6;j++){
  const a=pi*j/3
  m.pipe([.128*cos(a),.093,.391+.128*sin(a)],[.174*cos(a),.488,.391+.174*sin(a)],.012,iron,M.METAL)
 }
}
function arcade(q,l){
 // Three arches in front of a single continuous entry passage.
 const r=rng(555)
 for(let x of [-1.946,0,1.946])vault(q,x,2.317,.009,1.706,1.268,.422,wash,l?24:12,.914)
 for(let s of pair){
  q.box(.973*s,1.168,-.202,.24,2.342,.421,wash,M.STUCCO)
  q.box(2.969*s,1.793,-.208,.34,3.585,.446,cream,M.STUCCO)
  q.box(2.952*s,1.789,-1.469,.281,3.578,2.173,wash,M.STUCCO)
  q.box(s*1.881,1.684,-2.464,1.881,3.337,.139,0xd9c29c,M.STUCCO)
  for(let x of [.973,2.964]){
   q.box(s*x,.312,-.196,x<2?.373:.406,.452,.529,cream,M.STUCCO)
   q.box(s*x,2.232,-.196,x<2?.293:.381,.087,.482,white,M.STUCCO)
  }
  q.box(s*4.79,1.7865,-1.341,4.108,3.573,2.682,wash,M.STUCCO)
  casement(q,l,s*4.713,1.931,1.841,1.93,2)
  lantern(q,l,s)
  if(l){
   bench(q.sub(s*4.249,.478,0,yard),1.566,l,0xa5774d,rail)
   const x=s*2.47
   q.pole(x,-.499,yard,.563,.203,cream,M.LIMESTONE,.365,17)
   q.pole(x,-.499,.671,.101,.387,white,M.LIMESTONE,.373,17)
   for(let j=0;j<3;j++)bush(q,x,.719+j*.271,-.499,.37-j*.087,.423,0x395427,r,l)
   for(let i of [1.042,2.974]){
    const x=i*s
    q.pole(x,1.341,.151,.59,.159,honey,M.LIMESTONE,.172,11)
    q.pole(x,1.341,.74,.059,.194,cream,M.STONE,.185,11)
    q.pole(x,1.341,.806,.138,.149,cream,M.STONE,.041,12)
   }
  }
 }
 q.box(0,3.435,-1.497,5.615,.308,2.173,0x9b7456,M.STAINED)
 q.box(0,.114,-1.247,5.631,.101,2.477,0xb8805f,M.HERRINGBONE)
 q.box(0,1.676,-2.508,2.172,3.327,.117,wood,M.PLANK)
 entry(q,0,-2.39,1.833,2.863,beam,l,'',true,2.406,.189)
 q.box(0,3.538,.047,13.852,.127,.29,cream,M.STUCCO)
 if(!l)return
 for(let i=-4;i<=4;i++)q.box(i*.611,3.283,-1.495,.062,.074,2.156,wood,M.PLANK)
 q.pole(0,-1.381,2.91,.382,.019,bronze,M.METAL)
 q.pole(0,-1.381,2.844,.131,.164,0xffdda4,M.GLOW,.147,8)
 for(let x of [-1.947,1.947]){
  q.box(x,1.694,-2.332,1.369,.667,.054,bronze,M.METAL)
  q.front(x,1.694,-2.298,1.306,.62,0x392f26)
  if(x<0)sign(q,x,1.689,-2.281,.923,.348,'555',0xcfb589,'Serif',601,14)
  else{
   sign(q,x,1.803,-2.281,1.113,.227,'The Hamilton',0xe3c693,'Serif',498,1)
   sign(q,x,1.571,-2.281,.922,.096,'BYRON STREET',0xd8b983,'Sans',612,4)
  }
 }
}
function front(f,l){
 const q=Q(f.b)
 arcade(q,l)
 // The first and third balconies are offset. The wide decks turn the
 // south corner above a single large arch.
 q.box(0,8.556,-3.833,13.692,9.968,7.666,wash,M.STUCCO,31)
 eaves(q,l,-half,half*2,13.628,.581)
 for(let [j,y] of sills.entries()){
  casement(q,l,0,y+1.189,1.919,2.253,2,true)
  for(let [x,w,n] of [[-4.857,1.72,2],[-2.891,.669,1],[2.219,1.098,2],[4.786,1.792,2]]){
   if(j===2&&x===-2.891)continue
   casement(q,l,x,y+1.558,w,1.914,n)
  }
  balcony(q,l,0,y,2.502,1.236,j,1)
 }
 if(l)for(let x of [-6.362,6.362])downspout(q,x,.239,13.463,bronze,l,.127)
 // Northern wing steps back from the pavement twice.
 const n=f.sub(782.813,68.279,h),mid=f.sub(783.496,76.942,h)
 mass(f,782.813,68.279,10.344,8.666,13.481)
 mass(f,783.496,76.936,9.661,6.51,13.47)
 eaves(n,l,0,8.664,13.503,.593)
 eaves(mid,l,0,6.502,13.493,.528)
 for(let i=0;i<4;i++){
  const y=[1.957,5.21,8.372,11.47][i]
  casement(n,l,2.079,y,i===3?3.469:2.249,1.863,i===3?6:3)
  casement(n,l,5.568,y,1.097,1.862,2)
  casement(n,l,7.784,y,1.019,1.8,2)
  casement(mid,l,1.422,y,i===3?1.861:.997,1.793,2)
  casement(mid,l,4.58,y,2.113,1.861,2)
 }
 missionSlope(n.sub(5.637,.723),l,2.996,2.962,.843,.406,.328,.347)
 for(let x of [4.547,6.732])n.beam([x,2.71,.051],[x,2.898,.589],.098,.089,wood,M.PLANK)
 downspout(n,8.523,.061,13.441,beam,l)
 const s=f.sub(783.417,97.136,h)
 mass(f,783.417,97.136,9.739,7.397,12.712)
 const corner=s.sub(4.796,0)
 roundLight(corner,l,0,2.043,2.706,1.163)
 casement(s,l,1.662,1.931,1.055,1.963)
 for(let [j,y]of sills.entries()){
  const H=(j===2?.163:0)
  casement(s,l,1.588,y+1.437-H,1.098,1.763)
  casement(corner,l,0,y+1.141-H,2.731,2.118,3,true)
  balcony(corner,l,0,y-.099-H,5.237,1.541,j)
 }
 eaves(s,l,0,7.41,12.857,1.576)
 // The tiled canopy wraps the high living rooms. Its flat middle and
 // the two chimneys show up beyond the eaves from across the street.
 missionSlope(n.sub(4.257,.574),l,9.173,13.396,5.619,2.381,4.438,0)
 missionSlope(mid.sub(3.285,.741),l,7.404,13.386,5.162,2.343,0,0)
 missionSlope(q.sub(0,.527),l,13.987,13.54,5.097,2.198,1.272,1.411)
 missionSlope(s.sub(3.811,1.752),l,8.494,12.72,6.131,2.971,0,4.196)
 for(let [x,z,w] of [[788.691,73.513,1.493],[785.584,93.338,1.864]]){
  f.box(x,15.216,z,w,2.573,1.167,wash,M.STUCCO)
  f.box(x,16.448,z,w+.158,.169,1.318,white,M.STONE)
  if(l)for(let k of [-1,1])f.pole(x+.281*k,z,16.472,.237,.151,wood,M.TILE)
 }
}

export function byron555(b,record,l){
 const f=new Frame(b)
 northDrive(f,l)
 front(f,l)
 highWings(f,l)
 pavilion(f,l)
 planting(f,l)
}

function pavilion(f,l){
 const end=f.sub(781.103,119.078,h)
 mass(f,781.103,119.078,18.318,9.543,3.912)
 eaves(end,l,0,9.543,3.883,.426)
 for(let x of [2.913,6.579])roundLight(end,l,x,2.069,2.419,1.167)
 for(let x of [783.668,787.433,792.143,796.907])roundLight(f.sub(0,128.621),l,x,2.159,2.264,1.076)
 eaves(f.sub(0,128.621),l,781.103,18.318,3.871,.387)
 roof(f,l,780.61,118.671,18.839,10.397,3.853,2.346,5.112)
 // The crown above the north-south roof is glazed between the two hips.
 const high=f.sub(789.926,125.187)
 high.box(0,5.871,0,7.184,.9,3.28,cream,M.STUCCO)
 high.front(0,6.071,1.669,6.867,.432,0x405855,M.GLASS)
 for(let i=-4;i<=4;i++)high.box(i*.837,6.061,1.698,.062,.478,.104,trim,M.METAL)
 for(let s of pair){
  let q=high.sub(0,s*2.091,s===1?0:pi)
  for(let i=0;i<8;i++){
   const u=(i-4)*.921
   q.b.quad(q.p(u,6.293,0),q.p(u+.921,6.293,0),q.p(u+.921,6.941,-2.092),q.p(u,6.941,-2.092),0x547472,M.GLASS)
   q.beam([u,6.295,.014],[u,6.982,-2.101],.062,.084,trim,M.METAL)
  }
  q.box(0,6.272,0,7.515,.121,.152,beam,M.PLANK)
 }
 high.box(0,6.952,0,7.569,.145,.196,wood,M.PLANK)
 for(let x of [781.393,798.716])downspout(f,x,128.656,3.781,wood,l)
 const back=f.sub(784.599,112.32,h)
 mass(f,784.599,112.32,14.815,6.762,3.52)
 eaves(back,l,0,6.762,3.521,.468)
 roof(f,l,783.974,112.045,15.412,7.533,3.528,1.363,3.763)
 // Pairs of timber doors on the service wing, with shaded louvres.
 for(let x of [1.006,2.697,5.516]){
  const q=back.sub(x,.042)
  q.box(0,1.309,0,1.556,2.478,.059,beam,M.STAINED)
  for(let s of pair){
   q.box(s*.363,1.319,.045,.701,2.317,.047,0x994d31,M.STAINED)
   if(l)for(let i=0;i<5;i++)q.front(s*(.127+i*.119),1.319,.074,.01,2.261,beam)
   q.box(s*.108,1.164,.118,.048,.238,.087,iron,M.METAL)
  }
  q.front(0,2.662,.086,.733,.089,iron,M.METAL)
 }
 downspout(back,6.532,0,3.452,bronze,l)
 const west=f.sub(786.534,104.533,h)
 mass(f,786.534,104.533,12.912,7.787,3.802)
 roof(f,l,786.116,104.068,13.113,8.582,3.819,2.364,5.206,2.096)
 mass(f,782.023,105.666,4.543,6.166,3.281)
 roof(f,l,781.69,105.211,5.13,7.264,3.362,2.493,2.451,2.458)
 const small=west.sub(1.133,4.511)
 for(let i of [1.603,4.719])roundLight(small,l,i,1.992,2.283,1.037)
 for(let q of [small.sub(0,0,h),small.sub(6.166,0,-h)]){
  roundLight(q,l,q.a===0?2.443:-2.443,2.009,2.416,1.121)
 }
 for(let side of [-1,1])downspout(small,side>0?6.038:.11,.061,3.329,wood,l)
 const shoulder=f.sub(783.417,104.533)
 for(let [i,y] of sills.entries()){
  for(let x of [2.114,5.91,10.459,14.255]){
   if(i===0&&x>4)continue
   casement(shoulder,l,x,y+1.444,1.857,1.938)
  }
  balcony(shoulder,l,1.815,y-.104,3.528,1.273,i)
 }
}
function hedge(q,l,w,h,b,r,col=screen,trimmed=false){
 const n=Math.ceil(w/.58)
 if(!l)return q.box(w*.5,b+h*.462,0,w,h*.945,.653,col,M.MOSS,31)
 q.flat(w*.5,b+.004,0,w,.961,0x714927,M.SOIL)
 for(let j=0;j<n;j++){
  const X=(j+.5)*w/n
  bush(q,X,b,r.b(-.054,.054),r.b(.388,.48),h*r.b(.91,1.061),tint(col,r.b(.78,1.133)),r,l)
  if(l===2){
   if(trimmed)bush(q,X,h*.778+b,.029,.431,h*.28,tint(col,r.b(.83,1.214)),r,l)
   tuft(q,X,b,r.b(.332,.523),.457,r.b(.232,.59),0x8f9d43,r)
  }
 }
}
function planter(q,l,w,r){
 q.box(w*.5,.384,0,w,.592,.883,cream,M.STUCCO,31)
 q.box(w*.5,.675,0,w+.034,.067,.967,white,M.STONE,31)
 hedge(q,l,w,.931,.707,r,0x435e33,true)
 if(!l)return
 for(let j=0;j<w-.5;j+=1.902){
  const x=j+.17
  q.front(x,.409,.443,.016,.468,0xa28365,M.STUCCO)
 }
}
function planting(f,l){
 const r=rng(78274)
 const top=f.sub(779.8,67.669,h)
 for(let [x,z] of [[778.217,67.615],[781.451,68.824]]){
  f.pole(x,z,.111,.762,.125,cream,M.LIMESTONE,.134,10)
  f.pole(x,z,.859,.127,.13,0xffe2ab,M.GLOW,.13,10)
  f.pole(x,z,1,.076,.157,cream,M.STONE,.047,11)
 }
 if(l){
  top.pole(.373,.266,.119,2.501,.029,iron,M.METAL)
  top.box(.373,2.399,.323,.41,.608,.056,white,M.METAL)
  top.front(.373,2.399,.356,.387,.586,0xf2ede1)
  for(let [y,t]of [[2.559,'NO'],[2.419,'PARKING'],[2.253,'ANY TIME']]){
   sign(top,.373,y,.369,t==='NO'?.201:.353,t==='NO'?.116:.096,t,0x964437,'Sans',660,1)
  }
 }
 hedge(f.sub(799.291,132.647),l,11.694,1.962,.12,r,0x465f2c,true)
 hedge(f.sub(812.369,132.738),l,26.543,1.942,.124,r,0x466031,true)
 hedge(f.sub(840.955,132.84,-h),l,54.837,2.058,.121,r,0x456337,true)
 hedge(f.sub(840.289,77.18,pi),l,29.439,1.753,.128,r,0x415737)
 if(l){
  // A second lower layer of ivy at the foot of the broadleaf hedge.
  for(let j=0;j<74;j++){
   const z=78.583+.719*j
   bush(f,841.615,.129,z,.574,r.b(.64,1.056),r.pick([0x608142,0x4f6f33,0x456439]),r,1)
  }
  for(let j=0;j<59;j++){
   const x=799.237+.679*j
   if(x<810.571||x>812.63)bush(f,x,.138,133.351,.531,r.b(.5,1.164),r.pick([0x668443,0x4f6937,0x58763b]),r,1)
  }
  for(let j=0;j<6;j++)bush(f,797.464+j*1.399,.142,61.329,.681,r.b(1.68,2.319),0x4b6333,r,l)
 }
 planter(f.sub(782.029,69.127,h),l,15.936,r)
 planter(f.sub(782.068,96.353,h),l,7.758,r)
 planter(f.sub(781.197,105.831,h),l,3.607,r)
 hedge(f.sub(779.278,118.791,h),l,12.007,1.693,.121,r,0x748340,true)
 hedge(f.sub(779.361,131.445),l,20.087,1.675,.125,r,0x7a8b47,true)
 f.box(789.352,.371,131.527,19.947,.511,.284,honey,M.STONE)
 f.box(779.293,.371,125.147,.286,.508,12.814,honey,M.STONE)
 if(!l)return
 for(let j=0;j<17;j++)bush(f,780.305,.142,119.385+j*.64,.665,r.b(.871,1.686),0x63783e,r,l,j%4?0:0xf3e4c3)
 for(let i=0;i<22;i++)tuft(f,r.b(781.019,797.799),.112,r.b(129.118,131.174),.921,r.b(.648,1.061),0x718339,r)
 // Red concrete entry panel and narrow borders facing the drive.
 f.box(781.021,.142,90.828,.174,.039,10.324,0xb68a76,M.BRICKWALK)
 for(let z of [85.63,96.134])f.box(781.56,.142,z,2.259,.039,.114,0xac7655,M.BRICKWALK)
 for(let [a,b] of [[74.014,85.373],[96.456,110.71]])for(let z=a;z<b;z+=2.844)
  f.flat(779.196,.132,z,3.886,.017,0x624b3f,M.MATTE)
}


function hearth(f,l,x,z,w,y,t){
 f.box(x,(t+y)*.5,z,w,t-y,.881,wash,M.STUCCO)
 f.box(x,t,z,w+.121,.121,.969,cream,M.STONE)
 if(l)for(let s of pair){
  f.pole(x+s*.214,z,t+.055,.155,.122,bronze,M.METAL,.127,7)
  f.pole(x+s*.214,z,t+.198,.041,.159,beam,M.METAL,.139,7)
 }
}
function windows(q,l,x,w,n=2,rows=[0,1,2],d=1.877){
 for(let i of rows)casement(q,l,x,[1.989,5.161,8.343,11.61][i],w,d,n)
}
function highWings(f,l){
 const roofL=l?1:0
 // Byron and the northern garage side. The first bay of the north wall
 // opens into decks above the drive. Set the three-storey end well back.
 mass(f,785.301,83.436,9.307,13.704,13.492)
 mass(f,790.133,68.288,9.732,36.252,13.521)
 mass(f,799.812,68.279,7.801,9.237,10.404)
 mass(f,799.835,71.235,7.016,11.519,13.624)
 mass(f,788.041,73.423,10.318,26.806,15.712,0x9f8f7b,13.435,M.ROOF)
 const north=f.sub(787.169,68.268,pi)
 for(let x of [-10.743,-7.91,-5.616,-2.733,2.507]){
  const small=x===-7.91||x===-10.743
  windows(north,l,x,small?.913:2.037,small?1:2,[0,1,2,3])
 }
 for(let j=0;j<=2;j++){
  casement(north,l,-.193,sills[j]+1.168,1.662,2.239,2,true)
  balcony(north,l,.061,sills[j],j===2?8.536:6.781,1.524,j)
 }
 downspout(north,-5.404,.076,13.456,wood,l,.301)
 eaves(north,l,-12.676,17.029,13.511,.543)
 missionSlope(north.sub(-4.263,.522),roofL,17.289,13.428,5.697,2.348,2.451,5.311)
 missionSlope(f.sub(791.462,104.987),roofL,16.225,12.704,4.988,3.013,6.318,2.395)
 roof(f,roofL,798.966,67.887,9.027,11.327,10.241,2.456,3.357,3.806)
 roof(f,roofL,797.911,70.744,9.538,13.729,13.497,1.927,3.279,3.529)
 const recessed=f.sub(803.717,68.272,pi)
 for(let x of [-1.948,1.809])windows(recessed,l,x,1.677)
 const eastEnd=f.sub(807.613,77.516,-h)
 for(let x of [2.011,5.317,7.539])windows(eastEnd,l,x,x>6?1.094:1.874)
 mass(f,796.967,78.208,4.827,6.768,17.39,cream,13.267)
 mass(f,799.493,84.048,5.363,11.417,14.066,0x8e806d,13.318,M.ROOF)
 for(let z of [85.623,93.248]){
  f.box(802.082,15.883,z,4.481,3.677,.592,cream,M.STUCCO)
  f.box(802.061,17.716,z,4.59,.123,.703,white,M.STONE)
 }
 // The centre of the block is open to the sun between the two wings.
 mass(f,798.996,81.632,39.471,21.238,10.341,wash,.049,M.STUCCO,27)
 mass(f,798.73,84.814,25.44,17.94,13.655)
 roof(f,roofL,798.732,84.391,25.933,18.972,13.56,1.56,3.088)
 const park=f.sub(838.467,81.632,pi)
 for(let x of [1.908,6.067,9.681,13.158,16.69,20.015,24.193,27.884,29.963]){
  windows(park,l,x,x>27?1.174:2.262,x>27?1:3)
 }
 eaves(park,l,0,31.652,10.412,.542)
 missionSlope(park.sub(15.562,.494),roofL,32.469,10.316,3.877,2.662,3.572,0)
 for(let x of [4.896,17.272,23.161])downspout(park,x,.021,10.375,wood,l)
 for(let x of [17.442,20.918,25.39,29.275])windows(park.sub(0,-3.182),l,x,1.728,2,[3])
 mass(f,815.923,102.87,22.544,10.541,10.341,wash,.049,M.STUCCO,24)
 mass(f,816.11,87.858,18.974,32.519,13.697)
 mass(f,815.63,100.083,21.705,18.518,13.693)
 roof(f,roofL,815.57,87.37,20.126,33.634,13.594,1.692,3.098)
 roof(f,roofL,815.111,99.593,22.777,19.654,13.649,1.695,3.138)
 hearth(f,l,833.131,108.687,1.729,13.442,17.452)
 hearth(f,l,809.669,101.454,1.178,13.491,17.681)
 middlefield(f,l)
 hamilton(f,l)
}
// The middle of the roof rises one floor above the end bays.
function middlefield(f,l){
 const q=f.sub(838.467,129.844,-h)
 // One uninterrupted face closes the three volumes along the road.
 q.front(24.106,5.195,0,48.212,10.292,wash,M.STUCCO)
 const low=[[2.113,1.683],[5.074,.926],[7.461,1.747],[11.146,2.245],
  [15.063,1.881],[17.503,.912],[20.498,2.126],[24.018,1.781],[26.962,1.034],
  [29.247,1.893],[33.353,2.058],[36.917,1.123],[40.17,1.071],[44.218,2.197],[46.853,.741]]
 for(let [x,w] of low)windows(q,l,x,w,w<1?1:w>2?3:2)
 for(let x of [1.087,9.761,18.915,28.143,37.839,47.661]){
  downspout(q,x,.016,10.219,wood,l)
  q.box(x,5.074,.063,.212,10.091,.154,cream,M.STUCCO,31)
 }
 eaves(q,l,0,48.212,10.361,.48)
 for(let [a,x,deep,H,left,right]of [[-.416,10.55,3.827,1.906,3.479,.381],[10.02,18.591,2.07,1.403,0,0],[28.458,20.147,3.796,2.681,0,3.811]]){
  missionSlope(q.sub(a+x/2,.431),l?1:0,x,10.263,deep,H,left,right)
 }
 for(let x of [13.354,17.385,21.91,24.754,27.916])windows(q.sub(0,-1.132),l,x,1.93,2,[3])
 for(let x of [31.462,35.426,39.81])windows(q.sub(0,-3.383),l,x,2.189,3,[3])
}
// West of the chimney the two floors of loggias line up. A second,
// smaller pair stands forward of the through-door in the hedge.
function hamilton(f,l){
 mass(f,799.406,113.411,39.061,16.433,10.341,wash,.049,M.STUCCO,27)
 mass(f,803.982,114.447,25.898,12.391,13.687)
 mass(f,799.432,113.703,12.248,9.077,11.568,cream,9.857)
 roof(f,l?1:0,799.03,113.083,39.889,17.174,10.212,2.074,3.91,4.043)
 roof(f,l?1:0,803.641,113.948,26.921,13.373,13.526,1.726,3.814,3.617)
 const q=f.sub(799.406,129.844)
 for(let s of [0,1]){
  const x=s?15.672:2.681,w=s?2.716:4.808
  for(let j of [0,1]){
   let y=sills[j]
   casement(q,l,x,y+1.17,s?1.915:2.381,2.28,2,true)
   balcony(q.sub(0,.035),l,x,y,w,s?1.381:1.723,j?2:0)
  }
  q.box(x,1.913,.069,w*.711,3.832,.167,wash,M.STUCCO)
  casement(q.sub(0,.158),l,x,2.002,1.961,1.872,2)
 }
 for(let [x,w] of [[6.479,2.182],[10.316,2.403],[12.744,.825],[18.91,1.01],[20.934,.986],
  [24.369,2.083],[28.282,2.535],[32.36,1.624],[36.429,2.433]]){
  const door=x===12.744||x===10.316
  windows(q,l,x,w,w<1.1?1:w>2.3?3:2,door?[1,2]:[0,1,2])
 }
 casement(q,l,9.766,1.989,1.89,1.879,2)
 for(let x of [6.363,10.007,13.991,17.307,20.24,24.476,27.935])windows(q.sub(0,-3.006),l,x,1.89,2,[3])
 for(let x of [5.134,8.363,18.074,26.342,33.84])downspout(q,x,.064,10.229,wood,l,.32)
 eaves(q,l,0,39.061,10.344,.45)
 const lobby=q.sub(12.184,.211)
 lobby.box(0,1.588,-.096,1.427,3.18,.212,cream,M.STUCCO)
 lobby.front(0,1.539,.022,1.183,2.83,trim,M.STAINED)
 lobby.front(0,1.778,.027,1.004,2.151,0x495b4a,M.GLASS)
 for(let i=-1;i<=1;i++)lobby.front(i*.257,1.787,.033,.038,2.221,trim)
 for(let j=0;j<=3;j++)lobby.front(0,1.183+j*.54,.033,1.006,.049,trim)
 lobby.box(-.487,1.152,.093,.034,.245,.059,bronze,M.METAL)
 lobby.box(0,.133,.359,1.537,.082,.862,slate,M.LIMESTONE)
 // Bronze backplate, curved pull and a shallow glazed transom.
 if(l){
  lobby.box(-.483,1.142,.066,.112,.318,.026,0xb19557,M.METAL)
  lobby.pipe([-.481,1.052,.075],[-.446,1.296,.14],.019,0x96764c,M.METAL)
  lobby.front(0,2.736,.043,1.055,.043,trim)
  lobby.box(0,2.993,.061,1.389,.094,.141,wood,M.STAINED)
 }
 for(let x of [-1.07,1.07])lobby.box(x,.69,1.838,.24,1.29,2.888,cream,M.STUCCO,31)
 hearth(f,l,807.565,126.193,1.239,11.217,15.638)
 hearth(f,l,817.629,127.085,1.415,10.984,15.599)
 hearth(f,l,822.497,88.473,1.57,12.899,16.314)
 if(l){
  const r=rng(551)
  for(let x of [810.106,813.071])pots(f,x,130.943,r,l,1.192,0xcb6645)
 }
}
