// 400 Forest has a single driveway off Waverley. The short ramp
// drops to parking under the operating floor and at the back.
import {M,pi,rng,tint,clamp,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {surveyAprons} from './surveyAprons.js'
import {parkKip} from './eastHomeKipling.js'
import {pair} from './eastHomeParts.js'
import {touchpad} from './eastHomeModern.js'

export const parkingGrade=-.465,deck=2.103,soffit=1.804
const x0=353.381,x1=388.115,z0=294.947,z1=336.398
const approach=350.311,level=355.972,left=322.912,right=330.684
const plaster=0xe0d6bc,wall=0xac8d6c,grey=0xb4ab94,soot=0x4a4541,ash=0x8c8377
const cream=0xf0ead8,gold=0xd5a549,rust=0xa3412a,rail=0x423f3b,alum=0x938e81
const path=0xb4a390,h=pi/2

const rowZ=i=>295.014+i*2.579
const postX=[357.946,365.086,375.472,386.742],postZ=[0,3,6,9,11].map(rowZ)
const bays=[],outer=[]
for(let [x,yaw,list]of [
 [356.469,pi,[2,3,4,5,6,9,10]],[367.617,0,[0,1,2,3,4,5,6]],
 [372.867,pi,[0,1,2,3,4,5,6]],[384.133,0,[0,1,2,3,4,6]]
])for(let j of list)bays.push([x,rowZ(j+.5),yaw,2.579])
for(let i=0;i<10;i++)outer.push([358.454+2.861*i,333.539,h,2.861])
const spaces=bays.concat(outer)
const selected=[
 [0,6,0xc7c2b8],[2,1,0xa59b93],[3,10,0x23303b],[5,0,0xcac8c3],
 [8,8,0x373c46],[10,2,0xe3ddd3],[11,0,0xa8b0b2],[13,1,0x6e3b34],
 [14,2,0xdcd8cf],[17,5,0x6d7375],[19,0,0x232b35],[20,3,0x474440],
 [21,0,0x72919e],[23,6,0xbab5a6],[26,8,0xeae8e1],
 [28,9,0x2c3338],[31,6,0x585957],[32,0,0xc7c0b4],[35,4,0x91342c]
]
export const forest400Cars=selected.map(([k,type,c])=>{
 let [x,z,a]=spaces[k],r=rng(4091+k)
 return [x+r.b(-.114,.115),z+(k===0?.172:0)+r.b(-.116,.116),a+(k%4?0:pi)+r.b(-.027,.024),type,c,parkingGrade+.003]
})
export function garage400Grade(x,z){
 if(x<approach||x>x1||z<z0||z>z1)return null
 if(z>=left&&z<=right&&x<level)return .146+(parkingGrade-.146)*clamp((x-approach)/(level-approach))
 if(x<x0)return null
 return parkingGrade
}
// Remove the four ground corners which meet at (380,304). Preserve
// any prior edits elsewhere in the same tiles, including 430 Forest.
function cutCorners(data){
 let found=0
 for(let [i,[kind,p]] of data.s.entries()){
  if(kind)continue
  const index=p.findIndex((x,j)=>!(j%2)&&x===380&&p[j+1]===304)
  if(index<0)continue
  let tile=(data.cutwalk[i]||[data.s[i]]).map(([k,ring,...holes])=>[k,ring.slice(),...holes])
  for(let row of tile){
   let ring=row[1],at=ring.findIndex((x,j)=>!(j%2)&&x===380&&ring[j+1]===304)
   if(at<0)continue
   let north=p.includes(288.36),west=p.includes(346.88)
   let replacement=north?
    west?[x0,304,x0,z0,380,z0]:[380,z0,x1,z0,x1,304]:
    west?[380,z1,x0,z1,x0,right,approach,right,approach,left,x0,left,x0,304]:
     [x1,304,x1,z1,380,z1]
   ring.splice(at,2,...replacement)
   found++
  }
  data.cutwalk[i]=tile
 }
 if(found!==4)throw Error('Expected four grass tiles at 400 Forest, got '+found)
}
export function survey400(data){
 const r=data.b.find(b=>b[0]===51748)
 if(!r)return
 r[4]=[357.562,294.753,387.156,294.753,387.156,323.71,357.562,323.71]
 if(data.t){
  data.t.push([352.023,299.892,3,11.765,3.673,.391,3,0,[3,42,29,-63,52,29,-45]])
  for(let t of data.t)if(t[1]===333.5&&(t[0]===355||t[0]===365))t[1]=336.978
 }
 const shrubs=data.shrub
 if(shrubs)for(let i=shrubs.length-3;i>=0;i-=3){
  const x=shrubs[i]/8,z=shrubs[i+1]/8
  if(x>350.18&&x<388.039&&z>292.315&&z<336.465)shrubs.splice(i,3)
 }
 if(data.features?.bench)data.features.bench=data.features.bench.filter(([x,z])=>
  !(x===351.7&&z===295.2||x===351.3&&z===292.3))
 if(!data.k||!data.s)return
 surveyAprons(data,[[346.901,326.795,-h+.000904,3.886,1.421,.493]],51748)
 cutCorners(data)
}
function ground(f,l){
 const c=0x8b8171,g=parkingGrade
 function pad(x,z,X,Z,color,mat){
  f.flat((x+X)/2,g,(z+Z)/2,X-x,Z-z,color,mat)
 }
 pad(x0,z0,x1,left,c,M.AGGREGATE)
 pad(level,left,x1,right,0x837a6c,M.ROAD)
 pad(x0,right,x1,z1,0x7a7266,M.ROAD)
 f.b.quad([approach,.146,right],[level,g,right],[level,g,left],[approach,.146,left],path,M.AGGREGATE)
 f.flat((approach+350.21)/2,.146,(left+right)/2,approach-350.21,right-left,path,M.AGGREGATE)
 if(l){
  const q=f.sub(approach,326.795)
  for(let i=0;i<14;i++){
   let x=(i+.735)/14*(level-approach)
   q.flat(x,garage400Grade(approach+x,326.795)+.008,0,.022,7.413,ash,M.STONE)
  }
  f.flat(356.172,g+.011,326.834,.242,7.074,soot,M.METAL)
  if(l===2)for(let j=0;j<87;j++)f.flat(356.172,g+.016,323.412+j*.079,.205,.027,alum,M.METAL)
 }
 // Below the level of the sidewalk the garage is ringed by a retaining
 // wall. A stepped masonry screen on Waverley stops short of the drive.
 for(let [x,z,w,d,H]of [
  [(x0+358.997)/2,z0,358.997-x0,.226,1.917],[(x1+362.522)/2,z0,x1-362.522,.226,1.917],[x1,(z0+z1)/2,.226,z1-z0,.493],
  [(x0+x1)/2,z1,x1-x0,.212,.585],
  [x0,(right+z1)/2,.209,z1-right,.383],
  [x0,(z0+left)/2,.213,left-z0,.387]
 ]){
  f.box(x,(g+H)*.5,z,w,H-g+.053,d,wall,M.AGGREGATE,15)
  f.box(x,H-.016,z,w+.034,.106,d+.043,plaster,M.STONE,31)
 }
 for(let z of [left,right]){
  const H=.324
  f.box((approach+x0)/2,(g+H)*.5,z,x0-approach+.074,H-g+.041,.209,grey,M.AGGREGATE)
  f.box((approach+x0)/2,H+.027,z,x0-approach+.098,.085,.267,plaster,M.STONE)
 }
}
function stall(f,l,bay,accessible=false){
 const [x,z,a,w]=bay
 const q=f.sub(x,z,a,parkingGrade+.008)
 const marking=accessible?0x3b7298:0xdfd3b8
 // A shared line goes between the stalls, even through a column.
 q.flat(0,0,-w*.5,4.97,.077,marking,M.WHITELINE)
 q.box(1.987,.068,0,.201,.141,1.594,0xb9af99,M.CONCRETE,31)
 if(!l)return
 for(let s of pair){
  q.box(1.877,.073,s*.591,.024,.069,.174,0xe7c878,M.METAL,29)
  if(l===2)q.pole(1.977,s*.475,.132,.024,.037,0x776d60,M.METAL,.037,7)
 }
}
function wheelchair(q){
 q.flat(0,.004,0,1.078,1.122,0x405f8b,M.PLA)
 function line(x,z,X,Z,w=.058){
  q.beam([x,.019,z],[X,.019,Z],.008,w,white,M.PLA)
 }
 const white=0xf5efde
 for(let j=3;j<17;j++){
  const a=j*.334,b=a+.337
  line(-.097+.271*cos(a),.109+.271*sin(a),-.097+.271*cos(b),.109+.271*sin(b),.047)
 }
 line(-.115,-.272,-.057,.032,.075)
 line(-.086,.032,.252,.033,.071)
 line(.229,.03,.366,.302)
 line(.343,.32,.445,.271)
 line(-.093,-.148,.126,-.148)
 q.pole(-.133,-.361,.017,.009,.089,white,M.PLA,.088,9)
}
function structure(f,l){
 const H=soffit-parkingGrade
 for(let x of postX)for(let z of postZ){
  if(x===357.946&&z<303)continue
  f.box(x,(soffit+parkingGrade)*.5,z,.373,H,.434,plaster,M.AGGREGATE,15)
  if(!l)continue
  f.box(x,parkingGrade+.302,z,.39,.591,.458,0x938773,M.AGGREGATE,31)
  for(let j=0;j<2;j++)f.box(x,parkingGrade+.717+j*.234,z,.384,.106,.447,gold,M.PLA,31)
 }
 const g=parkingGrade
 // Barriers around the two service cupboards under the slab.
 f.box(358.202,.587,296.46,1.369,2.25,2.846,0xb79f83,M.STUCCO,13)
 f.box(363.692,.587,296.469,2.201,2.25,2.811,0xb79f83,M.STUCCO,13)
 for(let [x,z,w,d]of enclosures){
  f.box(x,(soffit+g)*.5,z,w,H,d,tint(plaster,.813),M.STUCCO,15)
 }
 if(!l)return
 const door=f.sub(360.751,314.544,-h,g)
 door.box(0,1.061,.065,1.622,2.118,.132,rail,M.METAL,29)
 for(let s of pair){
  door.box(.372*s,1.004,.126,.732,2.019,.065,0xa29b8e,M.METAL,29)
  door.front(.744*s,1.011,.16,.017,2.005,soot)
 }
 touchpad(door.sub(.982,.023),l)
 door.box(0,2.125,.149,.341,.102,.064,soot,M.METAL)
 door.front(0,2.126,.186,.135,.048,0xf0bc68,M.GLOW)
 // Long, shallow fluorescent cases over both aisles, exposed runs
 // of conduit and a red sprinkler main running back to the riser.
 for(let x of [362.374,378.816]){
  f.pipe([x+.738,1.733,295.274],[x+.738,1.733,323.142],.036,0x9f4d36,M.METAL,.036,8)
  for(let i=0;i<5;i++){
   const z=298.246+i*5.583
   f.box(x,1.714,z,1.393,.103,.296,ash,M.METAL,47)
   f.box(x,1.659,z,1.336,.041,.257,0xffefc7,M.GLOW,47)
   f.pipe([x,1.773,z],[x-1.28,1.773,z],.016,grey,M.METAL,.016,7)
   if(l===2){
    f.box(x+.738,1.724,z,.096,.121,.046,alum,M.METAL)
    f.pole(x+.738,z,1.617,.094,.022,rust,M.METAL,.028,7)
    f.pole(x+.738,z,1.611,.022,.041,rust,M.METAL,.041,7)
   }
  }
 }
}
const enclosures=[
 [361.179,299.121,7.329,2.507],
 [358.882,314.524,3.742,2.801],
 [384.031,318.383,5.527,9.762]
]

function drivewayEdge(f,l){
 for(let z of [left,right]){
  f.beam([x0,.018,z],[level,parkingGrade+.082,z],.228,.166,grey,M.AGGREGATE)
  f.b.quad([x0,parkingGrade,z],[level,parkingGrade,z],[level,parkingGrade+.066,z],[x0,.035,z],wall,M.AGGREGATE)
 }
 if(!l)return
 const q=f.sub(356.74,322.164,h,parkingGrade)
 q.box(0,.802,.013,1.096,1.581,.091,ash,M.METAL)
 q.box(0,.994,.079,1.011,1.114,.057,cream,M.METAL)
 q.box(0,1.399,.113,.948,.25,.019,soot,M.METAL)
 sign(q,0,1.405,.127,.869,.158,'PARKING',cream,'Sans',675,3)
 sign(q,0,1.121,.117,.916,.133,'400 FOREST',soot,'Sans',688,3)
 q.box(0,.806,.117,.512,.09,.022,soot,M.METAL)
 for(let s of pair)q.beam([.301,.806,.126],[.107,.806+s*.158,.126],.069,.028,soot,M.METAL)
 const a=f.sub(360.319,323.227,0,parkingGrade)
 a.box(0,.48,0,.922,.94,.558,0x48514a,M.METAL)
 a.box(0,.977,.03,.998,.081,.652,ash,M.STONE)
 a.box(0,.56,.288,.812,.694,.04,0x354441,M.METAL)
 sign(a,0,.678,.313,.649,.172,'VALET',cream,'Sans',685,4)
 a.box(0,1.025,.102,.322,.026,.249,0xefe6cc,M.PLA)
 if(l===2){
  for(let j=0;j<4;j++)a.flat(.003,1.041,.064+j*.037,.257,.009,ash)
  a.box(-.311,1.087,-.042,.128,.164,.224,soot,M.PLA)
  a.pipe([-.303,1.158,-.061],[-.332,1.33,-.107],.014,soot,M.PLA,.009,6)
 }
 for(let x of [362.266,378.765]){
  const a=f.sub(x,323.331)
  a.box(0,1.689,0,3.687,.143,.147,0xe0b545,M.METAL)
  for(let i=0;i<10;i++)a.beam([i*.348-1.695,1.758,.078],[i*.348-1.579,1.622,.078],.099,.019,0x3f3a32,M.METAL)
  for(let s of pair)a.pole(s*1.716,0,1.726,.101,.041,soot,M.METAL,.043,7)
 }
}
function garageWalls(f,g){
 for(let [x,z,w,d]of enclosures.slice(1))g.rect(f,x,z,w,d,.047)
 g.rect(f,358.181,297.75,1.337,5.521,.064)
 g.rect(f,363.772,297.75,2.13,5.521,.062)
 g.rect(f,360.778,299.917,3.871,.982,.051)
 for(let x of postX)for(let z of postZ)if(x>358||z>303)g.rect(f,x,z,.374,.435,.053)
 g.wall(x0,z0,x0,left,.132)
 g.wall(x1,z0,x1,z1,.133)
 g.wall(x0,right,x0,z1,.117)
 g.wall(x0,z1,x1,z1,.119)
 g.wall(x0,z0,357.432,z0,.143)
 g.wall(363.813,z0,x1,z0,.138)
 for(let z of [left,right])g.wall(approach,z,level,z,.116)
 g.rect(f,360.316,323.228,.994,.642,.056)
 g.rect(f,356.74,322.164,.192,1.11,.056)
 for(let c of forest400Cars)parkKip(g,c)
 for(let [x,z,a]of spaces)g.rect(f.sub(x,z,a),1.986,0,.193,1.574,.041)
}
export function garage400(f,l,g){
 if(g){garageWalls(f,g);return}
 ground(f,l)
 structure(f,l)
 drivewayEdge(f,l)
 for(let i=0;i<spaces.length;i++)stall(f,l,spaces[i],i===4||i===18)
 if(l)for(let i of [4,18]){
  const [x,z,a]=spaces[i]
  wheelchair(f.sub(x,z,a,parkingGrade+.012))
 }
}
