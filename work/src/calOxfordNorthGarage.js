// Wall panels and charging bays of the street-level parking floor.
// The inner rolling grille is raised. A pedestrian can reach the cars.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {site,ash,outline,bollard} from './calAshPlan.js'
import {access,stripedLot,hedge} from './calYaleLots.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {perimeter} from './willowApproachCraft.js'
import {cottageDoor} from './calOxfordNorthJoinery.js'
import {takeout} from './calOxfordNorthSalad.js'
import {upperFlats} from './calOxfordNorthFlats.js'
import {light,posts,entry,retail,parking,salad,salon,saladPave,
 steel,edge,clad,silver,soot,storm,milk} from './calOxfordNorthSaladPlan.js'

const coal=0x524b46
function lobby(q,l,x,w,h=3.176){
 const p=q.sub(x,.021)
 p.box(0,h*.5+.07,-.736,w,h,1.284,0x68594c,M.PLANK,2)
 p.front(0,1.624,-1.293,w,3.164,0x716456,M.VERTICAL_SIDING)
 p.box(0,.169,-.607,w,.089,1.341,0x948877,M.PEBBLE,16)
 p.front(0,1.676,-.014,w,3.061,0x53606a,M.GLASS)
 for(let s of [-1,1]){
  p.box(w*.499*s,h/2+.051,-.575,.101,h,1.296,silver,M.METAL,15)
  p.box(s*.471,1.223,.033,.061,2.193,.096,silver,M.METAL,13)
 }
 for(let y of [.209,2.274,3.146])p.box(0,y,.034,w,.089,.111,steel,M.METAL,61)
 if(!l)return
 for(let j=0;j<4;j++){
  p.box(-.018,.219+j*.175,-.591-j*.247,w-.175,.178,.262,clad,M.CONCRETE,19)
  p.box(.052,2.654,-1.082-j*.128,w-.151,.026,.088,silver,M.METAL)
 }
 p.box(.282,1.242,.069,.121,.496,.058,soot,M.METAL,29)
 p.pipe([.301,1.088,.122],[.301,1.415,.122],.022,milk,M.CHROME,.022,6)
}
function columns(q,l){
 for(let [x,z]of posts){
  const p=q.sub(x,z)
  p.box(0,1.698,0,.361,3.29,.462,clad,M.CONCRETE,15)
  if(!l||x!==12.821)continue
  for(let s of [-1,1]){
   const a=p.sub(.182*s,0,-s*pi/2)
   a.pole(0,.18,.149,.948,.07,0xe8b327,M.METAL,.07,7)
   a.box(0,1.462,.079,.277,.467,.155,soot,M.METAL,61)
   a.front(0,1.544,.16,.211,.204,0x768379,M.GLAZE)
   a.front(-.019,1.514,.162,.119,.012,0xd6ede4,M.GLOW)
   a.front(.012,1.482,.162,.153,.009,silver,M.MATTE)
   a.disk(.049,1.333,.162,.065,.066,coal,M.MATTE,8)
   const v=t=>[-.092+.166*Math.cos(t),.884+.479*Math.sin(t),.179-.036*Math.cos(t)]
   for(let i=0;i<12;i++)a.pipe(v(i*pi/6),v((i+1)*pi/6),.018,coal,M.MATTE,.018,6,false)
   a.pipe([-.074,1.359,.167],[.052,1.342,.209],.027,soot,M.MATTE,.034,6)
   a.pipe([.04,1.342,.246],[.051,1.329,.171],.042,edge,M.METAL,.028,6)
  }
 }
}
// The bar hangs by two short chains. Its label and lower edge
// follow the photographed clearance of eight feet, two inches.
function clearance(q,l){
 const p=q.sub(4.474,-.626,0,2.707)
 p.pipe([-1.718,0,0],[1.718,0,0],.071,0xe4decc,M.MATTE,.071,l?10:7)
 if(l)sign(p,0,.001,.074,1.116,.092,'CLEARANCE   8′ 2″',0x434544,'Narrow',652,3)
 for(let s of [-1,1]){
  const x=s*1.269
  if(l<2)p.pole(x,0,.052,.426,.011,coal,M.METAL,.011,5)
  else for(let i=0;i<8;i++){
   const a=p.sub(x,0,(i%2)*pi/2,.086+.052*i)
   const link=[[-.016,-.02,0],[0,-.032,0],[.016,-.02,0],[.016,.022,0],[0,.032,0],[-.016,.022,0]]
   for(let j=0;j<6;j++)a.pipe(link[j],link[(j+1)%6],.0044,0x8b7654,M.METAL,.0044,4,false)
  }
 }
 if(l===2)for(let [x,y,w]of [[-1.063,-.009,.273],[-.778,-.014,.163],[.84,-.026,.199],[1.285,.011,.216]]){
  p.front(x,y,.074,w,.007,0x847768,M.MATTE)
  p.front(x+.021,y+.015,.074,w*.38,.011,0xa59985,M.MATTE)
 }
}
function conduit(q,l){
 const left=q.sub(1.947,-2.459,-pi/2)
 for(let s of [-1,1]){
  const p=s<0?left:q.sub(7.171,-2.46,pi/2)
  p.front(0,1.46,.008,4.863,.017,storm,M.MATTE)
  p.pipe([-2.422,2.696,.076],[2.427,2.696,.076],.041,silver,M.METAL,.041,6)
  if(l===2)for(let x of [-2.037,-.473,1.163,2.021])
   p.box(x,2.694,.048,.048,.127,.109,edge,M.METAL,29)
 }
 q.box(4.386,3.097,-3.517,.772,.112,.539,storm,M.METAL)
 q.box(4.386,3.042,-3.517,.633,.048,.424,0xfff4e2,M.GLOW,47)
 for(let j=0;j<3;j++){
  const z=.085+j*.087,x=1.767-.078*j
  left.pipe([-2.402,3.038,z],[2.416,3.038,z],.037,steel,M.METAL,.037,6)
  left.pole(x,z,1.484,1.554,.029,edge,M.METAL,.029,7)
 }
 left.box(1.848,1.524,.084,.228,.349,.145,0x7f7d75,M.METAL)
 left.front(1.848,1.541,.16,.147,.131,0x913e37,M.MATTE)
 left.box(1.962,2.066,.081,.108,.146,.16,0x96392d,M.GLAZE)
 if(l<2)return
 for(let x of [-.237,.327,.886]){
  left.pole(x,.094,.137,.534,.033,edge,M.METAL,.033,7)
  left.box(x,.627,.095,.334,.254,.167,steel,M.METAL,31)
  left.pipe([x,.663,.142],[x,.663,.192],.088,edge,M.METAL,.088,9)
  left.disk(x,.663,.195,.071,.071,0x9caaa1,M.GLAZE,9)
  left.pipe([x-.278,.189,.111],[x-.278,.742,.111],.021,soot,M.METAL,.021,6)
  left.pipe([x-.278,.698,.111],[x-.142,.698,.111],.021,soot,M.METAL,.021,6)
  left.pipe([x+.148,.558,.09],[x+.224,.558,.09],.024,soot,M.METAL,.024,6)
  left.pipe([x+.224,.193,.09],[x+.224,.558,.09],.024,soot,M.METAL,.024,6)
 }
 for(let x of [1.799,1.898])left.disk(x,1.444,.161,.017,.017,soot,M.MATTE,7)
}
function gate(q,l){
 // Matched steel tracks, a dark wheel strip and white fluorescent
 // housings lead to a narrow service door under the apartments.
 for(let [x,w] of [[1.816,.373],[7.181,.536]]){
  q.box(x,1.742,.016,w,3.253,.298,storm,M.METAL,15)
  if(l){
   const X=x<3?2.048:6.874
   q.box(X,1.624,-4.953,.086,3.091,.114,silver,M.METAL,15)
   q.pipe([X,3.045,-5.019],[X,3.045,-.017],.042,edge,M.METAL,.042,5)
  }
 }
 for(let x of [3.417,5.392]){
  q.flat(x,.151,-2.706,.378,5.37,0x817b70,M.BRICK)
  if(l)for(let s of [-1,1])q.flat(x+.211*s,.153,-2.708,.042,5.403,0x94887b,M.CONCRETE)
 }
 q.box(4.471,2.989,-5.042,4.976,.302,.364,edge,M.METAL)
 clearance(q,l)
 if(!l)return
 conduit(q,l)
 for(let i=-1;i<2;i++)q.box(4.468,2.978+i*.066,-4.846,4.889,.032,.045,steel,M.METAL,61)
 for(let s of [-1,1]){
  q.box(4.499+1.428*s,3.131,-2.49,.117,.072,4.944,edge,M.METAL)
  if(l===2)q.box(4.499+1.428*s,3.097,-2.49,.071,.019,4.692,steel,M.METAL,47)
 }
}
function fixtures(q,l){
 for(let x of [6.859,11.725,16.844])for(let z of [4.774,8.922]){
  q.box(x,3.064,z,1.277,.118,.418,0x716b62,M.METAL,47)
  q.box(x,3.002,z,1.194,.04,.35,0xfff4e1,M.GLOW,47)
 }
 if(!l)return
 for(let [y,z,r,c]of [[3.106,3.634,.048,storm],[3.084,3.784,.039,soot],[3.113,9.633,.051,edge]])
  q.pipe([4.421,y,z],[20.014,y,z],r,c,M.METAL,r,6)
 for(let x of [5.337,8.705,13.66,18.538])q.pipe([x,2.988,.294],[x,2.988,9.719],.027,clad,M.METAL,.031,6)
 q.box(14.944,.875,.282,.869,1.114,.372,edge,M.METAL,29)
 for(let i=0;i<4;i++)q.pole(14.654+.193*i,.254,1.318,1.671,.034,edge,M.METAL,.034,6)
 const back=q.sub(5.944,3.188)
 cottageDoor(back,l,0,.157,0x817b70,1.059,clad)
 cottageDoor(q.sub(7.423,9.389,-pi/2),l,0,.147,0x7b786e,1.118,clad)
 q.box(15.422,1.591,.097,.496,.51,.145,0x45748c,M.METAL,29)
 for(let i=0;i<5;i++)q.flat(8.574+i*2.588,.149,6.444,.013,6.222,0x786e63,M.MATTE)
 if(l===2)for(let i=0;i<3;i++)q.flat(7.946,.152,4.34+i*.627,.373,.273,0x796e60,M.METAL)
}
function garage(q,l,g){
 const front=salad(q)
 takeout(front,l,g)
 if(g){
  for(let poly of [entry,retail])outline(g,q,poly)
  g.rect(q,15.105,.107,10.104,.214,.036)
  for(let [x,z]of posts)g.rect(q,x,z,x===12.821?.923:.362,.467,.043)
  for(let x of [1.816,7.181])g.rect(front,x,0,x<3?.373:.536,.342,.026)
  return
 }
 lobby(front,l,.827,1.669)
 lobby(front,l,13.495,2.071)
 for(let [poly,skip]of [[entry,0],[retail,0]])perimeter(q,poly,(p,j)=>{
  if(j!==skip)p.front(0,1.668,.002,p.len,3.21,j===1?0xb1aa9c:clad,M.STUCCO)
 })
 q.box(15.084,1.669,.115,10.128,3.242,.231,clad,M.STUCCO,13)
 columns(q,l)
 gate(front,l)
 fixtures(q,l)
 upperFlats(q,l)
}
function standard(p,l){
 p.pole(0,0,.113,.186,.22,edge,M.METAL,.191,9)
 p.pole(0,0,.29,8.427,.117,steel,M.METAL,.073,l?10:6)
 const a=t=>[0,8.707+2.265*t-1.142*t*t,t*3.733]
 const n=l?6:3
 for(let j=0;j<n;j++)p.pipe(a(j/n),a((j+1)/n),.061,steel,M.METAL,.062,6,false)
 p.box(0,9.792,3.858,.394,.132,.869,clad,M.METAL)
 p.box(0,9.712,3.934,.333,.065,.619,0xfff0d4,M.GLOW,47)
 if(!l)return
 p.box(0,1.449,.104,.134,.241,.074,edge,M.METAL,29)
 for(let x of [-.121,.121])for(let z of [-.129,.129])
  p.pole(x,z,.247,.067,.027,storm,M.METAL,.028,6)
}
function yard(f,l,g){
 const q=salon(f),street=salad(q)
 garage(q,l,g)
 woodFence(q,l,g,[8.063,14.074],[26.641,14.074],1.755,0x776353,0x928475)
 woodFence(q,l,g,[26.658,13.97],[26.658,.077],1.76,0x6d6050,0x898272)
 hedge(q,g,l,24.607,2.906,24.592,6.219,.791,.694,.177)
 if(g){
  parking.block(g)
  bollard(g,street,...light,.154)
  return
 }
 standard(street.sub(...light),l)
 parking.mark(f,l)
 if(!l)return
 stripedLot(q.sub(8.564,11.365,pi/2),l,5.085,1.562)
 access(q.sub(10.827,10.05,pi/2))
 q.flat(9.387,.154,11.346,.094,5.596,0x3b79ab,M.WHITELINE)
 q.flat(7.768,.154,11.329,.091,5.596,0x3b79ab,M.WHITELINE)
}
function extra(w){
 parking.add(w)
 const a=salad(salon(ash(null))).sub(light[0],light[1]+3.854)
 w.light?.add(a.x,a.z,9.713,.523)
}
export const goodSalad={...site(62606,yard,(f,g)=>yard(f,2,g),saladPave()),extra}
