// 420 Emerson. Increasing local x runs north along the oblique front,
// negative z toward the kitchen and the two backlit bottle cabinets.
import {Frame} from './mesh.js'
import {pi,cos,sin} from './palette.js'
import {swing} from './doors.js'

export const evvia={
 x:-9.725,z:-95.37,a:Math.atan2(-15.04,.29),y:.162,
 half:7.5214,door:6.303,recess:.374,opening:1.192,depth:14.966,
 grid:[-25.875,-103.424,145,131,141,14]
}
export const diningRoom=b=>new Frame(b,evvia.x,evvia.z,evvia.a,evvia.y)
export const evviaDoor=f=>f.sub(evvia.door,-evvia.recess)
export function inEvvia(x,z){
 const t=evvia,u=x-t.x,v=z-t.z
 const a=u*cos(t.a)+v*sin(t.a),d=u*sin(t.a)-v*cos(t.a)
 return a> -7.381&&a<7.381&&d>(a>5.423?t.recess-.043:.149)&&d<t.depth
}
export const chef={x:.053,d:8.63,w:6.096,h:.785,depth:1.061}
export const hostTable=f=>f.sub(1.801,-3.488)
export const partition={x:-3.316,near:3.462,far:10.836}
export const barrelWall=4.685
export const backBanquette={x:-.474,d:14.61,w:5.082}
export const bar={x:4.923,from:9.517,to:13.683,h:1.068}
// Width along the table, then place numbers on either side. Negative
// numbers indicate guests between courses. Singles use a square linen.
const twoTops=[
 [3.107,1.226,1.271,0,[50,-48],[32,51]],
 [.203,1.276,.866,.085,[0],[0]],
 [-2.282,1.249,.846,-.025,[-25],[26]],
 [-6.223,1.224,1.476,.025,[49,0],[21,51]],
 [-2.602,4.583,.852,0,[29],[31]],
 [-2.611,6.632,.849,0,[0],[0]],
 [1.416,5.954,1.339,-.028,[51,50],[48,25]],
 [-6.547,11.941,.865,0,[0],[-31]],
 [-6.253,13.921,1.395,0,[48,25],[51,32]],
 [-2.184,13.95,.851,0,[27],[32],true],
 [-.488,13.958,.847,0,[-35],[-23],true],
 [1.181,13.968,.87,0,[0],[0],true]
]
const rounds=[
 [5.837,3.226,.683,6,.148,[49,26,-48,32,29,51]],
 [-5.811,3.434,.727,5,-.017,[-51,50,29,-25,48]]
]
export function evviaTables(b,table,seat){
 const f=diningRoom(b),c=chef
 function rect(x,d,w,a,people,other,booth=false,kitchen=false){
  const t=f.sub(x,-d,a),r=kitchen?c.depth:.866,h=kitchen?c.h:.754
  table?.(t,w,r,h,kitchen?'oak':'linen')
  for(let [i,row]of [people,other].entries())for(let [j,person]of row.entries()){
   const U=(j-(row.length-1)/2)*(w/row.length)
   const D=r*.5+(person?.25:.197)
   const q=t.sub(U,(i?1:-1)*D,(i?pi:0)+(!person?.048:0))
   seat?.(q,person,h,D,booth&&!i?'banquette':'chair')
  }
  if(kitchen)for(let d of [-1,1]){
   seat?.(t.sub(d*(w*.5+.231),0,d*pi/2),d>0?-33:0,h,0,'chair')
  }
 }
 for(let t of twoTops)rect(...t)
 rect(c.x,c.d,c.w,0,[26,-27,49,50,0,51,31,21],[0,48,25,-51,49,0,29,32],false,true)
 for(let [x,d,r,n,a,group]of rounds){
  const t=f.sub(x,-d,a)
  table?.(t,r*2,r*2,.75,'round')
  for(let [j,k]of group.entries()){
   const v=(2*pi*j)/n,R=r+(k?.231:.184)
   seat?.(t.sub(sin(v)*R,-cos(v)*R,v),k,.75,R,'chair')
  }
 }
 for(let [i,k]of [0,31,-48,0,29,49].entries()){
  const q=f.sub(bar.x-.316,-bar.from-.445-.662*i,-pi/2)
  seat?.(q,k,bar.h,.316,'bar')
 }
}
export function evviaGuests(at){
 const f=diningRoom(null)
 evviaTables(null,null,(q,k,h,d,style)=>{
  if(!k)return
  const high=style==='bar'
  at(high?q.sub(0,0,0,.302):q,0,0,pi/2,high?5:k<0?0:15,Math.abs(k),.981)
 })
 // The welcome desk, bar and open grill. The counter and low screens
 // keep these service positions clear of the walking lanes.
 at(hostTable(f),.116,-.676,1.354,3,44,.983)
 at(f,6.193,-11.984,2.79,2,45)
 at(f,-5.81,-6.612,-2.972,4,46,.982)
 at(f,-5.677,-8.416,1.04,2,47,.964)
 at(f,-4.732,-10.184,-1.661,3,44)
}
export function evviaWalls(g,r){
 const f=diningRoom(null),e=evvia,v=e.door,w=e.opening/2,d=e.recess
 g.poly([-31.312,-103.332,-9.58,-102.89,...r[4].slice(8),...r[4].slice(0,2)],.067)
 const pt=(x,z)=>{const [a,,b]=f.p(x,0,z);return [a,b]}
 // The 1951 restaurant and its 1958 neighbour share a city outline.
 g.poly([...r[4].slice(2,6),...pt(v-w-.14,0),...pt(v-w-.14,-d),...pt(v-w,-d),
  ...pt(v-w,-d-.111),...pt(5.229,-d-.111),...pt(5.229,-.243),...pt(-7.331,-.243),...pt(-7.331,-e.depth),...pt(7.308,-e.depth),
  ...pt(7.308,-d-.108),...pt(v+w,-d-.108),...pt(v+w,-d),...pt(v+w+.046,-d),
  ...pt(v+w+.046,0),...r[4].slice(6,8),...pt(e.half,-21.5)],.061)
 swing(evviaDoor(f),0,g,e.opening,0,0,0,1)
 const rect=(x,a,u,b)=>g.rect(f,(x+u)/2,-(a+b)/2,u-x,b-a,.052)
 rect(7.018,.432,7.366,3.229)
 rect(4.566,4.668,7.346,4.842)
 rect(6.517,4.224,7.35,4.702)
 rect(6.363,4.842,7.313,9.562)
 rect(4.946,9.532,7.331,13.654)
 rect(6.863,13.652,7.329,14.958)
 rect(-7.38,5.144,-3.261,10.893)
 rect(-3.416,3.476,-3.212,5.163)
 rect(-7.304,3.153,-6.657,5.144)
 rect(-2.967,10.831,1.357,11.052)
 rect(1.288,10.996,1.433,12.022)
 rect(-3.16,14.291,2.277,14.996)
 rect(-3.258,12.23,-3.033,14.97)
 rect(2.926,14.647,4.002,14.974)
 rect(-6.016,10.828,-4.131,11.25)
 const h=hostTable(f)
 g.rect(h,0,0,1.741,.742,.054)
 evviaTables(null,(q,w,d,h,s)=>{
  if(s==='round')g.post(q,0,0,w*.5)
  else g.rect(q,0,0,w,d,.034)
 },(q,k,h,d,s)=>{
  if(s!=='banquette')g.rect(q,0,-.021,.468,.512,.044)
 })
 evviaGuests((q,x,z,a,p)=>{if(p>=2&&p<5)g.post(q,x,z,.234)})
}

// Point sources sit just clear of the shades, niches, skylights and
// counter faces. Convert once, retaining the survey angle on Emerson.
export const evviaLights=[
 [3.672,1.239,1.929,2.517,.423,0xffbd82],
 [-5.816,3.447,1.924,2.571,.41,0xffc986],
 [6.442,.782,3.15,2.736,.311,0xffba7f],
 [-5.57,1.413,3.229,2.711,.319,0xffc37f],
 [2.538,3.894,3.032,3.026,.554,0xffc991],
 [-1.846,4.741,3.18,2.8,.405,0xffc47c],
 [-3.239,6.092,1.421,1.681,.284,0xffb167],
 [-3.231,8.417,1.441,1.75,.252,0xffb875],
 [-3.236,10.303,1.421,1.631,.277,0xffb167],
 [-5.868,6.422,1.368,2.003,.647,0xff8133],
 [-5.431,8.487,2.851,2.96,.525,0xffd399],
 [-4.233,10.215,2.806,2.431,.368,0xffca8f],
 [-2.286,8.153,3.076,2.915,.481,0xffc780],
 [-.319,8.122,3.174,2.984,.495,0xffcc91],
 [2.146,8.125,3.076,2.83,.534,0xffcb87],
 [.062,7.102,3.422,3.194,.392,0xfaf0ff],
 [5.839,6.927,2.246,2.681,.439,0xffb96c],
 [5.862,10.76,2.084,2.529,.571,0xffbf7d],
 [5.918,12.719,2.091,2.443,.457,0xffbd79],
 [3.739,13.687,3.184,2.775,.41,0xffc083],
 [.051,12.033,3.401,3.24,.419,0xfff4ff],
 [-1.456,14.376,2.135,2.426,.453,0xffc755],
 [.506,14.399,2.137,2.421,.45,0xffc358],
 [-5.521,12.411,3.159,2.893,.508,0xffc07b]
].map(([x,d,y,...v])=>[...diningRoom(null).p(x,y,-d),...v])
