import {M,pi,rng,ceil,tint,min,max} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {glass,glazing,entry} from '../display.js'
import {drifts,urn} from './flowers.js'
import {point,along,range} from './axis.js'
import {milk,chrome,brass,black,glow,wall,boards,rail,letters,span,canopy,openPair,soffitLamp} from './shopfront.js'
import {aloWest,railsWest,railsDoor,vuoriDoor,front,west} from './gardenPlan.js'
import {fasciaY} from './gardenShell.js'
import {fill,box,worker,stand,rackway,lamp,casework,desk,division,partitions,rack,runway,display,globe} from './retail.js'
import {form,jacket,stack,handbag,suede,shoe} from './merch.js'

const ivory=0xece8dd,bone=0xf7f4ee,copper=0xbe926b,ash=0xceb194
const jeans=0x455467,steel=0x242526,birch=0xc7a883,leather=0x815339
const pale=[0xd1c6b7,0xf7eee6,0x3e4446,0x906b63,0x776351,0x2c2d36]
const reds=[0xe9d6cb,0xa89e88,0x9a453b,0xb7665a,0x70423a,0xede7d3]
const blues=[0xd2d8d6,0xa3ada6,0x426180,0x385063,0x2f3749,0x202531,0xdfdbcf]
const rd=15.228,rw=aloWest-railsWest,rdoor=aloWest-railsDoor
const vx=-32.721,vd=13.421,vw=vx+44.702,vdoor=vx-vuoriDoor
function script(){
 return pic('ssc.rails',421,159,g=>{
  g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=6;g.lineJoin='round';g.lineCap='round'
  let A=(x,y)=>{g.beginPath();g.moveTo(x,y)}
  let B=(...p)=>g.bezierCurveTo(...p)
  A(22,63);B(2,55,151,-32,196,37);B(216,72,107,131,41,103);B(4,87,60,84,101,106)
  B(162,136,193,166,227,144);g.stroke()
  A(60,121);B(80,104,100,68,111,39);g.stroke()
  A(251,97);B(238,87,201,105,204,117);B(216,124,239,100,244,96)
  B(235,129,247,118,299,96);B(280,123,289,128,335,93);B(348,78,378,28,366,31)
  B(343,39,304,136,342,115);B(368,107,399,90,404,85);B(378,96,401,112,383,119)
  B(368,125,361,118,368,109);g.stroke()
  g.beginPath();g.arc(305,73,5,0,2*pi);g.fill()
 })
}
function railsFront(q,l){
 const trim=0x786044,t=3.379,ac=rdoor-.824,bc=rdoor+.824
 wall(q,0,rw,3.589,fasciaY-3.589,bone,M.STUCCO,.31)
 wall(q,0,.261,0,3.601,bone,M.STUCCO,.646)
 wall(q,.261,ac,0,3.601,bone,M.STUCCO,.29)
 wall(q,bc,3.173,0,3.601,bone,M.STUCCO,.618)
 wall(q,5.627,rw,0,3.601,bone,M.STUCCO,.403)
 wall(q,3.173,5.627,0,.198,bone,M.STUCCO,.331)
 wall(q,ac,bc,t,.218,bone,M.STUCCO,.599)
 wall(q,3.173,5.627,t,.219,bone,M.STUCCO,.349)
 canopy(q,-.035,rw+.021,.491,3.761,black,black,l,{h:.131,n:2,lights:true})
 const Q=q.sub(.999,0)
 openPair(q,rdoor,-.521,bc-ac,3.319,black,l,{split:2.76,silver:trim})
 glazing(q,4.4,2.454,.206,3.349,1,black,l,-.116,0,.031,.47)
 q.front(1.197,4.179,.381,1.709,.617,trim,M.SIGN,script())
 q.front(1.197,4.211,.427,1.711,.617,0xdcb791,M.LIT,script())
 if(!l)return
 for(let x of [.372,2.819,2.499]){
  let s=x===2.499?.801:1
  q.pole(x,.181,.008,.481*s,.211*s,x<2.55&&x>2?0xb8a180:0xbfb9ac,M.TRAVERTINE,.208*s,11)
  drifts(q,x,.43*s,.181,.325*s,.292*s,l,2,x,.269*s)
 }
 for(let x of [3.877,4.421,4.983])globe(q,x,2.317,-.777,.167,brass,3.659,l)
}
const railTables=[
 [3.32,-5.218,2.133,.831,pi*.5],
 [2.74,-9.288,2.734,.746,pi*.5]
]
function railsShop(q,l){
 railsFront(q,l)
 partitions(q,rw,rd,4.38,ivory)
 const P=rng(276.88)
 desk(q.sub(4.31,-12.31),l,2.636,.795,ash,M.MAPLE,bone)
 for(let [x,z,w,d,a]of railTables)display(q.sub(x,z,a),w,d,.847,ash,l,x>3?pale:blues,0,true)
 q.box(4.431,.102,-.84,2.129,.204,1.157,ivory,M.STONE)
 if(!l)return
 for(let i=0;i<3;i++){
  let x=3.695+i*.716
  form(q.sub(x,-.851,[-.111,.09,.19][i],.204),l,[0x55513d,0x9b4b3c,0xc8d1cf][i],i===2,.91+i*.024)
  if(i===1&&l===2){
   const t=q.sub(x,-.851,.09,.204)
   for(let j=-2;j<=2;j++){
    t.box(j*.065,1.009,.083,.031,.447,.008,0x433435,M.FABRIC)
    t.box(0,1.054+j*.081,.087,.322,.037,.008,0xeeccb3,M.FABRIC)
   }
  }
 }
 for(let s of [-1,1]){
  let x=s<0?.54:rw-.54
  for(let i=0;i<3;i++){
   const f=q.sub(x,-2.928-i*3.434,s*pi*.5)
   const w=i===0&&s===1?2.23:3.22
   if(i===0&&s===1){f.x+=q.v*.471;f.z-=q.u*.471}
   rack(f,w,l,[pale,blues,reds][s<0?i:(i+2)%3],3,brass,1.766,true)
   f.box(0,2.213,0,w,.071,.55,ash,M.MAPLE)
   f.box(0,2.162,.218,w-.034,.017,.046,glow,M.GLOW)
   for(let j=0;j<3;j++)if(j===1)stack(f.sub(0,0,0,2.251),P.pick(blues),l,P,3)
   else handbag(f.sub((j-1)*w*.288,0,.08,2.254),P.pick(suede),1,.966,j%3)
  }
 }
 q.front(1.446,1.375,-15.079,1.513,2.562,0xceceb9,M.MIRROR)
 q.front(4.412,2.049,-15.021,1.929,.744,leather,M.SIGN,script())
 runway(q,l,1.154,-1.582,1.154,-13.84,4.358,8,milk)
 runway(q,l,4.81,-1.523,4.81,-14.471,4.358,8,milk)
}
function service(q,l){
 const w=railsWest-vx
 // Stair and lift passage between the shops. The shadow beneath the
 // cedar-lined entrance recess is visible all along Garden Walk.
 for(let x of [.16,w-.16])q.box(x,1.681,-2.849,.32,3.369,5.709,steel,M.METAL,15)
 boards(q,.047,w-.047,3.299,fasciaY-3.299,.219,l,0xbc8453,.036,M.MAPLE,.149)
 q.box(w*.5,3.273,-2.805,w-.107,.113,5.71,steel,M.METAL)
 q.box(w*.5,1.626,-5.647,w,3.265,.148,0x786958,M.LIMESTONE)
 wall(q,.441,w-.441,0,2.646,0x434543,M.METAL,.137,-5.524)
 for(let s of [-1,1])q.box(w*.5+.462*s,1.174,-5.448,.899,2.343,.067,0xb1afa6,M.METAL)
 if(!l)return
 for(let z of [-1.273,-4.369])soffitLamp(q,w*.5,3.209,z,l,milk,.103)
 sign(q,w*.5,2.723,-5.537,1.084,.213,'ELEVATOR',milk,'Sans',601,6)
 q.box(.471,1.168,-5.469,.133,.328,.096,chrome,M.METAL)
 q.disk(.472,1.211,-5.416,.037,.037,milk,M.GLOW,8)
 q.box(.573,2.911,-.031,.028,.048,.618,steel,M.METAL)
 q.box(.568,2.601,.132,.048,.376,.632,steel,M.METAL)
 for(let s of [-1,1])sign(q.sub(.568-.034*s,.132,s*pi*.5),0,2.609,0,.549,.126,'RESTROOMS',milk,'Sans',563,1)
}
function vuoriWall(q,w,l,n,door=-1){
 const t=4.062,c=0xc58d51
 wall(q,0,w,t,fasciaY-t,0x4c3324,M.MAPLE,.214,.067)
 rail(q,-.061,w+.079,t,.429,.138,steel,.126)
 if(!l)wall(q,0,w,t+.079,fasciaY-t-.079,c,M.MAPLE,.127,.197)
 else{
  const P=rng(q.x*19.87)
  let m=ceil(w/(l===1?.224:.119))
  for(let i=0;i<m;i++){
   let x=(i+.5)*w/m
   q.box(x,5.031,.138,w*.669/m,1.831,.177,tint(c,P.b(.823,1.184)),M.MAPLE,15)
   if(l===2)q.front(x,5.039,.232,w*.628/m,1.821,tint(c,1.16),M.PLANK)
  }
  for(let i=0;i<n;i++)soffitLamp(q,(i+.5)*w/n,t-.067,.196,l,steel,.049)
 }
 if(door<0){
  glazing(q,w*.5,w,.116,t-.018,n,steel,l,-.064,0,.077,.448)
  rail(q,0,w,.088,.207,.172,steel,.016)
 }else{
  const a=door-1.383,b=door+1.383
  wall(q,0,a,0,t,0x5d5b56,M.CONCRETE,.272)
  openPair(q,door,-.168,2.756,t-.063,steel,l,{split:2.731,silver:steel})
  rail(q,a-.07,b+.07,2.873,.391,.19,black,.103)
  glazing(q,(b+w)/2,w-b,.113,t-.081,n,black,l,-.063,0,.07,.422)
  rail(q,b,w,.086,.212,.139,steel,.011)
  letters(q,door,3.021,.304,2.028,.624,'vuori',0xfbfbf9,'Georgia',532,1,true,.079)
 }
}
function vuoriFront(q,l){
 let a=along(q,[0,0],[1.408,-.351])
 vuoriWall(a.sub(-a.len*.5,0),a.len,l,1)
 const f=q.sub(1.408,-.351)
 vuoriWall(f,6.671,l,2,vdoor-1.408)
 a=along(q,[8.079,-.351],[8.621,0])
 vuoriWall(a.sub(-a.len*.5,0),a.len,l,1)
 vuoriWall(q.sub(8.621,0),vw-8.621,l,2)
 const v=west(q.b)
 vuoriWall(v,6.624,l,4)
 wall(v,6.624,13.25,0,fasciaY,ivory,M.STUCCO,.222)
 boards(v,6.729,12.999,.117,fasciaY-.124,.153,l,0xc7a887,.218,M.PLANK,.156)
 if(l){
  const u=v.sub(10.064,.262)
  u.box(0,2.886,0,4.884,2.811,.107,0xcaad88,M.MAPLE)
  letters(u,0,2.883,.059,2.469,.786,'vuori',steel,'Georgia',500,2,false,.069)
  q.pole(9.297,-1.148,0,3.939,.477,0xafa699,M.CONCRETE,.478,14)
  const s=q.sub(vdoor-.872,.643,.101)
  s.box(0,.531,0,.642,.899,.078,steel,M.METAL)
  for(let e of [-1,1])s.beam([e*.301,.011,-.481],[e*.301,.91,.014],.043,.034,steel,M.METAL)
  sign(s,0,.756,.042,.539,.137,'vuori',milk,'Georgia',466,1)
  for(let i=0;i<4;i++)s.box(0,.582-.077*i,.044,i%2?.271:.38,.017,.009,0xc4bdb0)
 }
}
const terraces=[
 [3.178,-6.381,3.327,.979,pi*.5],[6.25,-6.381,3.32,.991,pi*.5],
 [9.018,-5.379,2.252,.858,pi*.5],[7.748,-9.682,2.397,.927,0],
 [3.276,-10.281,2.129,.921,0]
]
const motion=[[0x313237,0x51535c,0x788484,0x926b57,0xf3ead9],[0x181b1b,0x374146,0x58533f,0xe8dfcb,0x977760],blues,reds]
function vuori(q,l){
 vuoriFront(q,l)
 partitions(q,vw,vd,4.561,bone,M.STUCCO,13)
 q.box(4.892,3.937,-13.219,8.157,.328,.357,ivory,M.LIMESTONE)
 q.box(5.124,.007,-8.909,6.256,.014,2.911,0x575451,M.FABRIC,31)
 desk(q.sub(3.276,-10.281),l,2.129,.921,birch,M.MAPLE,bone,'vuori')
 // A floor rug sits at walking height, under the garment pedestals.
 if(!l)return
 for(let [x,z,w,d,a]of terraces.slice(0,4))display(q.sub(x,z,a),w,d,.846,birch,l,motion[Math.floor(x)%3],0,true)
 for(let s of [-1,1]){
  let x=s<0?.559:vw-.543
  const Z=s<0?-2.971:-4.372
  for(let i=0;i<3;i++){
   const t=q.sub(x,Z-i*3.301,s*pi*.5)
   rack(t,2.744,l,motion[(i+(s===1?2:0))%4],0,steel,1.778,true)
   t.box(0,2.268,.104,2.932,.077,.514,birch,M.MAPLE)
   t.box(0,2.214,.298,2.893,.018,.043,glow,M.GLOW)
   sign(t,0,2.856,-.261,1.45,.23,i===1?'PERFORMANCE':s===-1?'MEN':'WOMEN',black,'Sans',495,8)
  }
 }
 for(let [x,z,c]of [[1.067,-1.247,0x35414a],[5.79,-1.503,0x6e735b],[6.874,-1.265,0x414654],[9.845,-1.421,0xb39b87],[10.79,-2.257,0xe7e5dd]]){
  form(q.sub(x,z,x>8?.738:-.319),l,c,false,.933)
 }
 let shelf=q.sub(8.842,-13.067)
 const P=rng(431.91)
 shelf.box(0,1.642,0,4.083,3.182,.261,0x916749,M.MAPLE)
 for(let i=0;i<4;i++){
  shelf.box(0,.724+i*.578,.261,4.069,.069,.426,birch,M.MAPLE)
  shelf.box(0,.683+i*.578,.393,4.02,.017,.051,glow,M.GLOW)
  for(let j=0;j<6;j++){
   const a=shelf.sub(-1.633+j*.671,.311,.08,.764+i*.578)
   if(i===2)shoe(a,P.pick(pale),l,1.231,false)
   else stack(a,P.pick(motion[i]),1,P,3)
  }
 }
 for(let x of [1.118,5.178,10.768])runway(q,l,x,-1.05,x,-12.554,4.503,7,steel)
 for(let j=0;j<10;j++)q.box(9.082+j*.231,4.041,-7.991,.168,.087,8.484,birch,M.PLANK)
 letters(q,3.337,2.32,-13.238,2.331,.743,'vuori',steel,'Georgia',519,1,false,.049)
}
export function activewear(plan){
 let r=front(null,aloWest),p=front(null,railsWest),v=front(null,vx)
 worker(plan,r,rw,rd,railsShop)
 worker(plan,p,railsWest-vx,5.767,service)
 worker(plan,v,vw,vd,vuori)
 fill(plan,r,range(0,-rd,rw,-.057),0xe9d5b8,M.STRIP_OAK,2)
 fill(plan,p,range(0,-5.651,railsWest-vx,-.013),0xcac6bb,M.LIMESTONE)
 fill(plan,v,range(0,-vd,vw,-.057),0xd4cec3,M.AGGREGATE)
 plan.nav.push(g=>{
  division(g,r,rw,rd,rdoor,1.583)
  division(g,v,vw,vd,vdoor,2.463,5)
  g.rect(west(null),6.676,-.086,13.359,.211)
  for(let x of [.16,railsWest-vx-.16])g.rect(p,x,-2.849,.316,5.709)
  g.rect(p,(railsWest-vx)/2,-5.461,railsWest-vx,.327)
 })
 box(plan,r,.562,-5.991,.576,10.152)
 box(plan,r,rw-.558,-6.572,.635,9.399)
 box(plan,r,4.31,-12.31,2.636,.795)
 box(plan,r,4.43,-.837,2.129,1.132)
 box(plan,r,.369,.174,.36,.389)
 box(plan,r,2.669,.173,.653,.384)
 rackway(plan,r,railTables)
 box(plan,v,.542,-6.187,.603,9.616)
 box(plan,v,vw-.547,-7.666,.582,9.551)
 box(plan,v,8.841,-12.789,4.066,.549)
 box(plan,v,9.297,-1.148,.947,.958)
 box(plan,v,vdoor-.872,.433,.637,.422)
 rackway(plan,v,terraces)
 for(let [x,z]of [[1.064,-1.221],[5.814,-1.5],[6.819,-1.298],[9.872,-1.401],[10.824,-2.213]])box(plan,v,x,z,.563,.491)
 for(let s of [[1.851,-4.182,3,24],[4.317,-7.922,.132,30],[4.291,-13.219,1.41,32]])stand(plan,r,...s)
 for(let s of [[3.424,-11.211,1.499,28],[5.738,-10.468,.624,26],[2.117,-5.677,3.3,31],[8.413,-3.207,1.15,33],[10.55,-6.982,.018,21],[5.488,-3.392,6.069,38]])stand(plan,v,...s)
 for(let z of [-4.371,-10.967]){
  lamp(plan,r,2.914,z,3.805,.896)
  for(let x of [2.991,8.817])lamp(plan,v,x,z,3.46,.787)
 }
}
