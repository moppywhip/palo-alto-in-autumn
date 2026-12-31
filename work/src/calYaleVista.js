// Northern wing at 2500. A tangent from the corner of Wells Fargo
// runs into a bow that turns the last group of windows towards the
// sheltered entrance. The ground floor steps back beneath both ends.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {span,ring} from './willowApproachCraft.js'
import {entry,glazing,room} from './display.js'
import {outline} from './calAshPlan.js'
import {service,units} from './calAshMasonry.js'
import {panels,station,bench,planter} from './calYaleDesk.js'
import {casement,tiled,level,podium,top,cream,white,grey,espresso,umber,concrete} from './calYalePlace.js'

const A=[-218.608,48.856],B=[-216.238,78.596]
const curve=[B,[-215.82,84.416],[-216.175,90.269],[-217.291,96.026],[-217.468,96.821],
 [-217.839,97.487],[-218.424,98.007],[-219.174,98.314],[-219.944,98.382],[-223.253,97.522]]
const front=[A,...curve,[-225.473,97.273],[-225.479,96.521],[-236.409,96.594],[-236.49,83.421],
 [-229.465,82.839],[-229.462,56.132],[-227.949,56.081],[-228.288,51.456],[-226.221,51.151],[-226.179,49.212]]
const ground=[-219.397,50.149,-217.222,78.561,-216.748,84.286,-217.105,90.04,
 -218.021,95.378,-223.927,95.895,-225.479,96.511,-236.419,96.526,
 -236.49,83.421,-229.46,82.779,-229.459,52.029,-226.283,52.002,-226.179,50.327]
const rust=0x763f2c,smoke=0x536871,steel=0x565251
const topFloor=level*3+podium

function stack(q,l,x,w,seed){
 for(let i=0;i<3;i++)casement(q,l,x,podium+.282+i*level,w,2.397,seed+i*2,1)
}
function skin(f,l){
 const edge=(a,b)=>span(f,b[0],b[1],a[0],a[1])
 const q=edge(A,B),d=q.len
 for(let k=0;k<5;k++){
  const u=(k-2)*d/5
  tiled(q.sub(u,0),l,d/5,k)
 }
 // Pairs alternate with single slit windows between full-height
 // white strips. Window spacing follows the residential partitions.
 for(let [s,w,j]of [[3.138,2.216,11],[6.943,1.112,12],[11.84,3.451,15],
  [18.158,3.487,16],[23.247,2.283,17],[27.512,3.435,20]])stack(q,l,d/2-s,w,j)
 for(let i=1;i<curve.length;i++){
  const r=edge(curve[i-1],curve[i]),n=r.len
  tiled(r,l,n,i===1?1:0)
  if(i===1)stack(r,l,.118,3.408,18)
  if(i===2)stack(r,l,.483,1.028,25)
  if(i===3)stack(r,l,.166,3.473,31)
  if(i===9)stack(r,l,-.448,1.042,30)
 }
 // Pale gable facing the bank, with its exposed service end. Returns
 // tie the flat roof to the gallery and the podium behind the shops.
 for(let j=10;j<front.length;j++){
  if(j===12||j===13)continue
  const v=edge(front[j],front[(j+1)%front.length])
  v.front(0,(top+podium)/2,0,v.len+.019,top-podium,j>=18?0xcaa778:umber,M.STUCCO)
  v.box(0,top-.088,-.064,v.len+.026,.18,.175,grey,M.METAL,31)
  if(j===20)for(let dx of [-2.173,1.311])stack(v,l,dx,1.681,j)
  if(j===10)stack(v,l,.288,.848,17)
 }
 f.b.poly([ring(f,front.flat())],top-.082,0xbcb7ac,M.ROOF)
 const south=span(f,-236.409,96.594,-225.479,96.521)
 south.front(0,(top+podium)/2,0,south.len+.061,top-podium,espresso,M.STUCCO)
 if(l)for(let y of [podium+level,podium+2*level,topFloor])south.box(0,y,.046,south.len,.052,.111,grey,M.METAL,63)
 const face=span(f,-236.49,83.421,-229.465,82.839).sub(0,0,pi)
 face.front(0,(top+podium)/2,0,7.092,top-podium,espresso,M.STUCCO)
 stack(face,l,-1.877,2.064,12)
 stack(face,l,1.448,1.084,13)
 f.box(-232.732,16.191,69.998,7.395,3.273,6.706,umber,M.STUCCO,31)
 f.box(-232.747,17.873,69.992,7.571,.12,6.872,cream,M.METAL,31)
 f.box(-224.995,15.775,93.09,5.417,2.214,3.582,0xa08e76,M.STUCCO,31)
 f.box(-225.035,16.924,93.097,5.635,.185,3.774,white,M.METAL,31)
 units(f,l,top-.131,[[-224.662,59.377,3.631,1.824,.634],[-224.724,74.435,3.49,1.866,.739],[-224.726,85.528,3.619,1.843,.713]])
}
function wood(q,l,w,large=false){
 q.box(0,2.192,-.036,w,4.236,.145,rust,M.PLANK,15)
 if(!l)return
 for(let i=0,n=Math.floor(w/.249);i<n;i++)q.front(w*((i+.5)/n-.5),2.198,.04,.017,4.092,0x512e21,M.METAL)
 if(large){
  const name=q.sub(0,.063)
  sign(name,0,2.664,0,2.102,.336,'VISTA',white,'Sans',560,23,false,true)
  sign(name,0,2.309,0,1.945,.247,'CENTER',white,'Sans',570,18,false,true)
  sign(name,0,2.072,0,2.637,.096,'FOR THE BLIND AND VISUALLY IMPAIRED',cream,'Sans',625,2)
 }else{
  q.box(0,3.501,.106,.133,.286,.133,steel,M.METAL,63)
  q.front(0,3.497,.181,.081,.209,0xfff0ca,M.GLOW)
 }
}
function storefront(q,l,w,office=false){
 if(office&&l){
  room(q,w,4.247,6.612,0xd5cebd,0xb8b293,cream,.158,.062)
  glazing(q,0,w,.216,4.264,4,grey,l,0,2.762,.059,.516)
  station(q.sub(-1.741,-3.009,pi),l,1.547)
  panels(q,l,0,-1.847,2.466,2,4.067)
  for(let i=1;i<4;i++)q.front((i-1.5)*w/4,3.251,-.137,w/4-.067,1.931,0xb7c2b8,M.BLINDS)
  bench(q.sub(1.74,-3.102),l,0x745749)
  planter(q.sub(1.924,-1.451),l,0x75442f)
  return
 }
 const n=Math.round(w/1.208)
 q.front(0,2.228,-.044,w,4.097,smoke,M.WINDOW)
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),2.186,-.012,.064,4.194,.091,grey,M.METAL,13)
 q.box(0,2.751,-.017,w,.079,.117,grey,M.METAL,45)
 q.box(0,.155,-.029,w,.146,.17,grey,M.METAL,29)
 if(l)for(let j=0;j<n;j++)q.front(((j+.5)/n-.5)*w,2.929,-.033,w/n-.071,2.357,0x859f9b,M.BLINDS)
}
function entrance(q,l){
 const w=q.len
 if(!l)return storefront(q,l,w)
 room(q,w-.034,4.24,7.116,0xebe2cd,0xbea98c,cream,.163,.113)
 entry(q,.419,-.012,2.074,4.227,grey,l,'2500',true,2.656,.171,true)
 const a=.419-1.038+w/2,b=w/2-.419-1.038
 glazing(q,-(w-a)/2,a,.214,4.224,2,grey,l,0,2.648,.061,.415)
 glazing(q,(w-b)/2,b,.214,4.224,1,grey,l,0,2.648,.061,.417)
 q.box(0,.142,.038,w,.093,.26,concrete,M.STONE,31)
 panels(q,l,0,-1.506,1.677,3,4.079)
 panels(q,l,0,-5.148,1.677,3,4.082)
 q.front(.159,2.593,-7.148,4.1,.927,0x3b6073,M.MATTE)
 sign(q,.179,2.578,-7.139,3.581,.57,'VISTA CENTER',cream,'Sans',640,5)
 station(q.sub(0,-5.021),l,2.963,0x43525a,0x8c694b)
 planter(q.sub(2.181,-3.438),l,0xbcab97)
}
function glassFront(f,l){
 const q=span(f,-217.222,78.561,-219.397,50.149),d=q.len
 const sections=[0,1.232,7.924,13.303,15.543,20.734,22.687,d]
 for(let i=0;i<sections.length-1;i++){
  const u=sections[i],w=sections[i+1]-u,v=q.sub(d/2-u-w/2,0)
  if(i===0)v.box(0,2.149,0,w+.112,4.314,.178,concrete,M.CONCRETE,15)
  else if(i===1||i===3||i===5)storefront(v,l,w,i===1)
  else wood(v,l,w,i===6)
 }
 const m=span(f,-216.748,84.286,-217.222,78.561)
 entrance(m,l)
 const n=span(f,-217.105,90.04,-216.748,84.286)
 n.box(0,2.159,-.054,n.len+.063,4.335,.172,concrete,M.CONCRETE,15)
 const s=span(f,-218.021,95.378,-217.105,90.04)
 const width=4.166
 storefront(s.sub(-s.len/2+width/2,0),l,width)
 s.box(width/2,2.154,-.048,s.len-width+.049,4.327,.172,concrete,M.CONCRETE,15)
 const v=span(f,-223.927,95.895,-218.021,95.378)
 storefront(v.sub(1.357,0),l,3.209)
 wood(v.sub(-1.593,0),l,v.len-3.184)
 for(let j=10;j<ground.length;j+=2){
  // The court face of the building is drawn separately with its doors.
  if(j===12||j===14)continue
  const w=span(f,ground[(j+2)%ground.length],ground[(j+3)%ground.length],ground[j],ground[j+1])
  w.box(0,2.157,-.054,w.len+.04,4.336,.124,concrete,M.CONCRETE,15)
  if(j===24&&l)service(w,l,1.784,.036)
 }
 // Close the underside only between the glazing and the outer lip.
 for(let k=0;k<curve.length;k++){
  const a=k===0?A:curve[k-1],b=curve[k],e=span(f,b[0],b[1],a[0],a[1])
  e.box(0,podium-.049,-.891,e.len+.146,.094,1.769,0x754e32,M.PLANK,33)
 }
 const e=span(f,-218.648,48.87,-226.196,49.19)
 e.box(0,podium-.063,-.801,e.len+.11,.088,1.661,0x976746,M.PLANK,33)
}
export function vista(f,l,g){
 if(g)return outline(g,f,ground)
 skin(f,l)
 glassFront(f,l)
}
