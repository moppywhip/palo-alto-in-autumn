// The two concrete school buildings have low, salmon-coloured roofs.
// The changes in the depth of the eaves follow the actual bays, including
// the wide middle landing over the doors in the old dormitory building.
import {M,pi,abs} from './palette.js'
import {both,pine,forest,stone,glass,bronze,metalLight,pulls} from './castillejaTrim.js'

export const clay=0xb76e56, plaster=0xdacdb9, slats=0x66705e, shell=0xd2af83,
 dark=0x35453f, coping=0x516455, chalk=0xece1c6, stair=0xafa593

// Along a roof ridge. Stations are [end of eave run, distance from
// ridge] in this frame. Keep the soffit and stepped fascia at every LOD.
export function roofLeaf(q,l,a,stations,peak,pitch=.207){
 const depth=.176,b=q.b
 const P=(u,v,k=0)=>q.p(u,peak-v*pitch-k,v)
 function fascia(u,v,x,z){
  b.quad(P(u,v,depth),P(x,z,depth),P(x,z),P(u,v),coping,M.METAL)
  if(l)q.beam([u,peak-v*pitch-.044,v],[x,peak-z*pitch-.044,z],.093,.083,dark,M.METAL)
 }
 let u=a,v=stations[0][1]
 fascia(a,0,a,v)
 for(const [x,z] of stations){
  if(abs(v-z)>.001)fascia(u,v,u,z)
  b.quad(P(u,z),P(x,z),P(x,0),P(u,0),clay,M.STUCCO)
  b.quad(P(x,z,depth),P(u,z,depth),P(u,0,depth),P(x,0,depth),chalk,M.STUCCO)
  fascia(u,z,x,z)
  u=x;v=z
 }
 fascia(u,v,u,0)
}

export function roofEnd(q,left,right,peak,pitch=.207,color=plaster){
 const y=peak-.173
 q.b.tri(q.p(-left,y-left*pitch,0),q.p(0,y-left*pitch,0),q.p(0,y,0),color,M.STUCCO)
 q.b.tri(q.p(0,y-right*pitch,0),q.p(right,y-right*pitch,0),q.p(0,y,0),color,M.STUCCO)
}

// The broad strips are vertical concrete slats with narrow reveals.
// Leave the long recess visible behind the individual strips.
export function fins(q,l,x,y,z,w,h,c=slats){
 q.box(x,y+h*.5,z+.065,w,h,.156,c,M.VERTICAL_SIDING,29)
 if(l===2){
  const n=Math.max(2,Math.round(w/.269))
  for(let i=1;i<n;i++)q.front(x+w*(i/n-.5),y+h*.5,z+.147,.022,h,0x3e4b3e,M.MATTE)
 }
}

export function classroom(q,l,x,y,w,h,n,transom=0){
 metalLight(q,l,x,y,.024,w,h,n,transom,0x363d3a,glass,M.WINDOW)
 if(l){
  q.box(x,y-.037,.101,w+.036,.078,.223,stone,M.CONCRETE,61)
  q.box(x,y+h+.039,.067,w+.027,.078,.167,bronze,M.METAL,45)
 }
 if(l===2)for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  q.front(u,y+h*.49,.047,w/n-.11,.039,0x54594d,M.METAL)
  if(i===1||n===1)q.box(u+.124,y+.157,.109,.145,.026,.064,bronze,M.METAL,29)
 }
}

export function glazedDoors(q,l,u,y,w,h){
 const pane=w*.5
 q.front(u,y+h*.5,.073,w+.139,h+.105,forest,M.METAL)
 for(const s of both){
  const x=u+pane*.5*s
  q.front(x,y+h*.5,.088,pane-.018,h,0x546352,M.METAL)
  q.front(x,y+h*.527,.107,pane-.162,h-.326,glass,M.GLASS)
  if(l){
   q.box(x,y+.974,.125,pane-.063,.096,.069,pine,M.METAL,49)
   q.box(x,y+.108,.122,pane-.054,.184,.052,bronze,M.METAL,29)
  }
 }
 pulls(q,u,y+1.013,.139,l)
}

// Exterior galleries. The thick horizontal beams and the top rail define
// their silhouette at the far level. The two buildings use different piers.
export function rails(q,l,u,v,z,y,h,shade=dark){
 const w=v-u,n=Math.max(1,Math.round(w/1.705))
 q.box((u+v)/2,y+h,z,w,.095,.124,shade,M.METAL,63)
 q.box((u+v)/2,y+.124,z,w,.065,.071,shade,M.METAL,63)
 for(let i=0;i<=n;i++){
  const x=u+w*i/n
  q.box(x,y+h*.5,z,.071,h,.082,shade,M.METAL,15)
  if(l&&i<n){
   const pieces=l===2?12:5
   for(let j=1;j<pieces;j++){
    const a=x+j*w/n/pieces
    q.box(a,y+.5*h+.054,z,.025,h-.177,.036,shade,M.METAL,l===2?15:3)
   }
  }
 }
}

export function gallery(q,l,u,v,depth,y,ceiling,posts){
 const w=v-u,x=(u+v)*.5
 q.box(x,y-.156,depth*.5,w,.312,depth,stair,M.CONCRETE)
 q.box(x,y-.283,depth-.136,w,.538,.271,coping,M.CONCRETE,47)
 q.box(x,ceiling-.149,depth-.181,w,.308,.369,dark,M.PLANK,47)
 for(const p of posts){
  q.box(p,(ceiling+.09)/2,depth-.236,.271,ceiling-.09,.302,coping,M.CONCRETE,15)
  if(l){
   q.box(p,.36,depth-.236,.391,.458,.423,stone,M.CONCRETE,31)
   q.box(p,ceiling-.286,depth-.236,.57,.325,.411,dark,M.PLANK,45)
  }
 }
 rails(q,l,u+.063,v-.063,depth-.069,y,1.059)
 if(l)for(let i=0;i<posts.length-1;i++){
  const a=.5*(posts[i]+posts[i+1])
  q.box(a,y-.357,depth*.45,1.289,.096,.245,0x6a675f,M.METAL,47)
  q.box(a,y-.409,depth*.45,1.189,.069,.201,0xf1e2c1,M.GLOW,47)
 }
}

export function roofPlant(f,l,x,z,y,w,d,h,metal=0x77776c){
 f.box(x,y+h*.464,z,w,h*1.072,d,metal,M.METAL,31)
 if(!l)return
 f.box(x,y+h-.069,z,w+.142,.139,d+.116,0x96978b,M.METAL,31)
 const q=f.sub(x,z,-pi/2)
 for(const s of both){
  const a=q.sub(0,s*w*.5,s===1?0:pi)
  a.front(0,y+h*.51,.017,d-.137,h*.577,dark,M.BOARD_SCREEN)
  if(l===2)for(let i=0;i<6;i++)a.front(0,y+h*(.229+i*.109),.031,d-.113,.029,metal,M.METAL)
 }
}
