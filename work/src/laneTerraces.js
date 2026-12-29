// The outdoor room at the south end of Ramona, not a row of parked cars.
// One set of positions drives chairs, seated figures, and collision.
import {Frame,segment} from './mesh.js'
import {pi,TAU,cos,sin,hypot,round,abs,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver} from './millwork.js'
import {chair,hoop,strand} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {gild,cups,menu,oak,bottle} from './laneDetails.js'
import {barrel} from './laneRamona.js'

const red=0xc53d32,brick=0xb52729,purple=0x956d99
const courts=[
 // style, street X, first table, spacing, count, canopy indices, seat color, table, umbrella
 ['coffee',81.518,74.14,2.397,8,[1,4,7],red,0x4c443a,brick],
 ['tea',81.641,95.529,2.476,3,[0,1,2],0x35332f,0x72513c,purple],
 ['bistro',81.699,103.94,2.497,4,[0,1,2,3],0x67493a,0x9e7b62,purple],
 ['osteria',81.664,116.83,2.593,6,[0,1,2,3,4,5],0x744738,0xb76b58,0xcd4d49],
 ['nola',88.849,73.752,2.51,4,[1,3],0x4e4640,0x574139,0xf3ebd7],
 ['salad',88.91,116.96,2.422,6,[0,2,4],0x959383,0xe0d9c6,0xf1ecdc]
]
function eachTable(b,visit){
 for(let [style,x,a,step,n,hood,c,t,h] of courts)for(let j=0;j<n;j++){
  let q=new Frame(b,x,a+j*step,.067*sin(481*j),.017)
  let angles=j%3===2||style==='bistro'?[0,pi]:j%2?[0,pi/2,pi,-pi/2]:[0,pi,-pi/2]
  if(x>85&&j%2===0)angles=[0,pi,pi/2]
  let chairs=angles.map((a,i)=>q.sub(0,0,a).sub(0,.656+.038*cos(i+j),pi-.034*sin(j-a)))
  visit(q,chairs,j,style,c,t,hood.includes(j)?h:0)
 }
}
export function parasol(f,l,r,h,c,stripes=false,shut=false){
 let n=8
 f.pole(0,0,0,h+.071,.031,0x726658,M.METAL,.028,7)
 f.pole(0,0,.013,.096,.193,0x403c37,M.METAL,.164,8)
 if(shut){
  f.pole(0,0,h-1.421,.672,.212,c,M.FABRIC,.116,9)
  f.pole(0,0,h-.751,.711,.148,c,M.FABRIC,.073,9)
  f.pole(0,0,h-.731,.087,.153,tint(c,.718),M.FABRIC,.151,9)
  if(l===2)for(let i=0;i<6;i++){
   let v=f.sub(0,0,i*pi/3)
   v.beam([0,h-1.422,.212],[0,h-.649,.124],.051,.036,c,M.FABRIC)
  }
  return
 }
 let pt=(j,u)=>f.p(r*u*cos(TAU*j/n),h-.183*u-.231*u*u,r*u*sin(TAU*j/n))
 for(let j=0;j<n;j++){
  let N=stripes&&l?4:2
  for(let i=0;i<N;i++){
   let u=i/N,U=(i+1)/N,C=stripes&&i%2?0xf4eae1:c
   C=tint(C,(j%3)*.053+.953)
   let A=pt(j,U),B=pt(j+1,U)
   if(i===0)f.b.tri(pt(j,0),B,A,C,M.FABRIC)
   else f.b.quad(A,B,pt(j+1,u),pt(j,u),C,M.FABRIC)
   if(i===N-1){
    let a=[A[0],A[1]-.049,A[2]],b=[B[0],B[1]-.049,B[2]]
    f.b.quad(a,b,B,A,C,M.FABRIC)
   }
  }
  if(l===2)f.b.tube(f.p(0,h-.071,0),pt(j,1),.013,.011,0xa49584,M.METAL,4,false)
 }
 f.pole(0,0,h,.052,.068,0x695241,M.METAL,.046,7)
}
function dish(q,l,x,z,c){
 if(l<2)return
 q.pole(x,z,.761,.017,.108,paper,M.MATTE,.129,9)
 q.pole(x,z,.776,.037,.09,c,M.MATTE,.078,9)
 q.box(x-.146,.768,z,.014,.008,.154,silver,M.CHROME)
 q.box(x+.136,.768,z,.014,.009,.175,silver,M.CHROME)
}
function placeSetting(q,j,style,l,c){
 if(!l)return
 let roundTop=style==='tea'||style==='bistro'
 let bar=style==='salad'?0x817764:iron
 if(roundTop)q.pole(0,0,.707,.055,.434,c,M.STONE,.434,l===2?18:9)
 else q.box(0,.731,0,.753,.056,.757,c,style==='coffee'?M.METAL:M.PLANK)
 q.pole(0,0,.036,.691,.045,bar,M.METAL,.036,7)
 for(let e of [0,pi/2])q.sub(0,0,e).box(0,.033,0,.682,.036,.059,bar,M.METAL)
 if(l<2)return
 if(style==='coffee'||style==='tea'){
  if(j%3!==1)cups(q,l,.123,.763,.2)
  if(j%4===1){
   q.box(0,.776,.147,.315,.017,.214,silver,M.METAL)
   q.beam([0,.783,.246],[0,.974,.292],.014,.31,0x90908a,M.METAL)
  }else if(j%3===0)dish(q,l,-.109,-.182,0xbc804c)
  if(style==='tea'){
   q.ball(.166,.868,-.066,.09,paper,M.MATTE,.096,.107,8)
   q.pole(.166,-.066,.949,.025,.044,gild,M.MATTE)
  }
 }else if(j%3!==2){
  dish(q,l,-.08,.196,j%3?0x91a761:0xd7914c)
  dish(q,l,.087,-.187,style==='salad'?0x8ba05a:0xcf7449)
  if(style==='osteria')bottle(q,l,-.286,.759,-.084,0x3e512f,.039,.261)
  for(let s of [-1,1])q.pole(s*.281,s*.198,.764,.125,.037,0xcbd2ca,M.CHROME,.039,6)
 }
 if(j%4===1)q.box(-.273,.836,-.18,.129,.141,.084,oak,M.PLANK)
}
function cafeChair(v,l,c){
 // Pressed-steel chairs on the cafe side.
 if(!l)return
 v.box(0,.424,0,.394,.058,.411,c,M.METAL)
 v.box(0,.798,-.225,.447,.078,.043,c,M.METAL)
 for(let s of [-1,1]){
  v.beam([s*.205,0,.221],[s*.153,.422,.155],.032,.034,c,M.METAL)
  v.beam([s*.226,0,-.221],[s*.17,.426,-.157],.032,.034,c,M.METAL)
  v.beam([s*.169,.398,-.162],[s*.203,.8,-.227],.037,.035,c,M.METAL)
 }
 v.beam([0,.43,-.169],[0,.777,-.227],.031,.141,c,M.METAL)
}
function cedar(f,l,L,wall,flower,g){
 if(g){g.rect(f,0,0,L,.49);return}
 let n=round(L/1.37),w=L/n
 let R=rng(f.x+f.z*14)
 for(let j=0;j<n;j++){
  let q=f.sub(w*(j+.5-n/2),0)
  q.box(0,.327,0,w-.014,.643,.501,wall,M.PLANK)
  q.box(0,.674,0,w+.017,.066,.564,tint(wall,1.17),M.PLANK)
  if(!l)continue
  q.box(0,.709,0,w-.079,.034,.41,0x654a32,M.SOIL)
  for(let s of [-1,1])q.box(s*(w/2-.04),.341,.249,.062,.659,.047,tint(wall,.81),M.PLANK)
  for(let x of [-.34,0,.34]){
   if(flower)tuft(q,x,.723,.044,.57,.461,0x738c51,R)
   else bush(q,x,.688,0,.258,.401,0x687e47,R,l,0xcc7a64)
  }
 }
}
function terraceBarrel(f,l,id=0){
 barrel(f,l,.012)
 pots(f,0,0,rng(731+id),l,.767,0,.967)
 if(l===2)f.pole(0,0,.948,.031,.296,0x4c3e32,M.PLANK,.306,11)
}
function ironFence(f,l,L,g){
 if(g){g.rect(f,0,0,L,.042);return}
 for(let h of [.124,.855])f.box(0,h,0,L,.037,.045,iron,M.METAL)
 if(l)for(let k=0,n=round(L/.16);k<=n;k++)f.box(L*(k/n-.5),.45,0,.019,.806,.021,iron,M.METAL,13)
}
function blocks(f,l,W,g){
 // Temporary water-filled pedestrian barricades, with feet that leave
 // small fork openings and inset reflective panels.
 let c=0xd8542c
 if(g){g.rect(f,0,0,W,.534);return}
 f.box(0,.315,0,W,.341,.583,c,M.MATTE)
 f.box(0,.622,0,W-.047,.378,.352,tint(c,1.063),M.MATTE)
 for(let s of [-1,1])f.box(s*(W*.5-.19),.087,0,.336,.174,.58,c,M.MATTE)
 if(!l)return
 for(let s of [-1,1]){
  let t=f.sub(0,0,s===1?0:pi)
  t.beam([0,.453,.271],[0,.593,.169],.036,W-.045,0xe1663c,M.MATTE)
  for(let k of [-1,1]){
   t.box(k*.541,.622,.179,.307,.061,.014,0xf1ddd2,M.MATTE)
   t.box(k*.269,.303,.291,.219,.173,.014,0xe86338,M.MATTE)
  }
 }
}
function freeChair(f,l){
 f.box(0,.373,0,.531,.059,.529,red,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*.269,.271,.126,.042,.553,.069,red,M.PLANK)
  f.box(s*.271,.571,.008,.095,.046,.573,red,M.PLANK)
  f.beam([s*.227,.366,.184],[s*.247,.046,-.463],.071,.057,red,M.PLANK)
 }
 if(l)for(let j=-2;j<=2;j++)f.beam([j*.101,.329,-.173],[j*.12,1.047-.052*abs(j),-.409],.045,.096,red,M.PLANK)
}
const adirondack=[
 [88.509,83.745,-.292],[89.306,84.449,-1.152],[88.23,85.364,-2.94],
 [89.286,88.383,-1.638],[88.129,89.343,-2.979],[88.468,90.996,-1.928],
 [88.498,93.211,-.379],[89.211,94.72,-1.808],[88.47,97.512,-.19],
 [89.325,98.129,-1.438],[88.673,101.34,-1.569]
]
export function promenade(b,l,g=null){
 let T=(x,z,a=0)=>new Frame(b,x,z,a)
 eachTable(b,(f,list,j,style,c,t,h)=>{
  if(g){
   g.disc(f.x,f.z,.419)
   for(let v of list)g.disc(v.x,v.z,.252)
   return
  }
  if(h)parasol(f,l,style==='coffee'?1.482:1.221,2.712+.055*sin(j),h,style==='tea'||style==='bistro',style==='nola'||style==='coffee'&&j===1)
  placeSetting(f,j,style,l,t)
  for(let v of list){
   if(style==='coffee')cafeChair(v,l,c)
   else chair(v,l,c,style==='salad'?0x8d8881:iron)
  }
 })
 for(let x of [81.468,88.873]){
  blocks(T(x,71.884),l,2.205,g)
  blocks(T(x,132.283),l,2.205,g)
 }
 cedar(T(82.366,76.565,-pi/2),l,6.724,0x9b573c,true,g)
 cedar(T(87.902,77.594,pi/2),l,8.153,0xe4d5b6,false,g)
 ironFence(T(82.604,86.704,-pi/2),l,12.583,g)
 for(let z of [95.332,98.152,100.684,103.91,106.441,108.9,111.315,116.874,119.249,121.917,124.58,127.02,129.73]){
  for(let dz of [-.616,.354]){
   let f=T(82.527,z+dz)
   if(g)g.disc(f.x,f.z,.352)
   else if(l)terraceBarrel(f,l,round(z*5+dz))
  }
 }
 for(let [x,z,a] of adirondack){
  if(g)g.disc(x,z,.415)
  else freeChair(T(x,z,a),l)
 }
 for(let z of [84.414,88.812,93.879]){
  if(g)g.disc(88.346,z,.329)
  else{
   let t=T(88.346,z)
   t.box(0,.381,0,.483,.069,.481,red,M.PLANK)
   for(let s of [-1,1])t.box(s*.177,.197,0,.057,.359,.393,red,M.PLANK)
  }
 }
 let rack=T(88.919,108.087)
 if(g)g.rect(rack,0,0,1.905,6.072)
 else if(l){
  rack.flat(0,.012,0,2.168,6.621,0x49837d,M.MATTE)
  for(let x of [-.358,.358])rack.box(x,.048,0,.073,.051,5.913,iron,M.METAL)
  for(let j=-3;j<=3;j++)hoop(rack.sub(0,j*.922),l,j===-2?0x9c4828:j===0?0x465970:0)
 }
 if(g){
  for(let [x,z] of [[79.776,73.585],[82.471,80.085],[82.547,93.023],[89.624,82.13]])g.disc(x,z,.064)
  return
 }
 if(!l)return
 // String lights cross the promenade and loop back to the cafe fence.
 for(let [x,z] of [[79.776,73.585],[82.471,80.085],[82.547,93.023],[89.624,82.13]]){
  let t=T(x,z)
  t.pole(0,0,.038,3.667,.033,iron,M.METAL,.028,7)
 }
 for(let [x,z,X,Z] of [[79.776,73.585,82.471,80.085],[82.471,80.085,82.547,93.023],[82.547,93.023,89.624,82.13],[89.624,82.13,79.776,73.585]]){
  let q=segment(b,x,z,X,Z)
  strand(q,q.len,l,.345,3.69)
 }
}
export function promenadeSeats(dine,stand){
 let R=rng(536538)
 eachTable(null,(q,list,j,style)=>{
  if(style==='salad'&&j===5||style==='coffee'&&j===4||style==='osteria'&&j===3)return
  for(let v of list)if(R()<.618)dine(v)
 })
 for(let [x,z,a] of adirondack)if(R()<.511)dine(new Frame(null,x,z,a))
 for(let [x,z,a] of [[76.338,74.92,.674],[76.545,75.753,-1.798],[77.399,88.715,.347],[77.618,89.698,-1.861],[77.391,90.718,2.906],
  [93.671,79.496,-.211],[92.857,79.557,-1.319],[87.277,103.831,-1.44],[87.116,102.652,1.572],[86.918,90.276,-.143],[87.301,94.493,.35],
  [90.908,113.718,.334],[91.994,114.024,-2.827],[79.821,113.825,2.631],[78.89,114.201,-.358]])stand(new Frame(null,x,z,a))
}
export function promenadeStrolls(add){
 add(84.748,66.112,85.521,133.276,1.311,8.672,'downtown')
 add(78.273,48.921,78.306,131.313,.89,17.561,'downtown')
 add(92.442,70.878,92.746,130.241,.916,14.217,'downtown')
}

