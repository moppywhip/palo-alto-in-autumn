// Red-brown masonry and divided silver frames occupy the bottom storey.
// Two openings interrupt the frontage on Birch. The narrow one takes
// the stairs between the residential wings, the broad one the office doors.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {panel} from './calBirchJoinery.js'
export const plazaFrame=f=>f.sub(89.423,244.006,.02145)
export const officePlan=[
 10.096,0,-10.167,0,-10.167,48.933,10.096,48.933,10.096,34.068,6.657,34.068,
 6.657,28.962,10.096,28.962,10.096,22.844,6.966,22.844,6.966,20.395,10.096,20.395
]
const stone=0x9d7257,aluminum=0xbdbcb4,sand=0xe2c296,steel=0x6b6760
function surround(q,l,a,b,y,Y){
 if(b-a<.043||Y-y<.043)return
 const h=.298,w=.739,c=0xc19d80
 panel(q,a,b,y,Y,0,stone,M.STUCCO)
 if(!l)return
 for(let i=0;i<30;i++){
  const v=4.06-(i+1)*h
  if(v<y)break
  if(v>Y)continue
  q.front((a+b)/2,v,.009,b-a,.013,c,M.MATTE)
  if(l===2){
   const H=Math.min(Y,v+h)-v
   for(let x=a+w*(i%2?.5:1);x<b;x+=w)q.front(x,v+H/2,.014,.012,H,0x85624d,M.MATTE)
  }
 }
}
function panes(q,l,x,X,n,doors=false){
 const b=doors?.173:.462,t=3.521
 const w=(X-x)/n,r=rng(135+n)
 const p=(a,h,k,c,m=M.METAL)=>q.front(a,h,.053,k,c,aluminum,m)
 for(let i=0;i<n;i++){
  const u=x+w*(i+.5),W=w-.067,y=doors&&i>0&&i<n-1
  q.front(u,(b+t)/2,.028,w,t-b,0x576365,M.WINDOW)
  q.front(u,t-.376,.039,W,.68,r.pick([0x6b7876,0x687e84,0x5d6b6e]),M.WINDOW)
  const h=t-.788-b
  q.front(u,b+h/2,.044,W,h-.069,r.pick([0x42514f,0x46545a,0x454b47]),M.WINDOW)
  if(y){
   p(u,b+.069,w,.139)
   if(l){
    const a=u+(i===1?1:-1)*.278
    q.box(a,1.243,.096,.022,.513,.062,steel,M.METAL,31)
    q.box(a,1.243,.141,.034,.482,.043,aluminum,M.CHROME)
   }
  }else if(l&&r()>.517){
   const h=r.b(.126,.788)
   q.front(u,2.669-h*.5,.052,W-.029,h,0x888271,M.BLINDS)
  }
 }
 for(let j=0;j<=n;j++)q.box(x+w*j,(b+t)/2,.061,.062,t-b+.071,.084,aluminum,M.METAL,61)
 for(let [y,h]of [[b,.061],[t-.786,.065],[t,.067]])q.box((X+x)/2,y,.078,X-x+.099,h,.092,aluminum,M.METAL,61)
}
function office(q,l,w,parts){
 let a=-w/2
 for(let [x,X,n]of parts){
  surround(q,l,a,x,.095,4.054)
  surround(q,l,x,X,.095,.462)
  surround(q,l,x,X,3.521,4.054)
  panes(q,l,x,X,n)
  a=X
 }
 surround(q,l,a,w/2,.095,4.054)
 q.box(0,3.964,.073,w-.126,.143,.224,0xd9c7a6,M.STUCCO,49)
}
function main(q,l){
 const p=q.sub(10.096,31.515,-pi/2)
 p.box(0,3.53,-1.659,5.106,1.088,3.448,sand,M.STUCCO,47)
 sign(p,0,3.693,.072,.871,.24,'2650',0x473529,'Sans',720,2)
 sign(p,0,3.316,.071,3.706,.312,'BIRCH PLAZA',0x39312c,'Sans',660,2)
 const r=p.sub(0,-3.436)
 panel(r,-2.553,-1.96,.091,3.172,0,stone)
 panel(r,1.96,2.553,.091,3.172,0,stone)
 panes(r,l,-1.96,1.96,4,true)
 for(let j=0;j<8;j++)p.box(0,4.182+.026*j,.134+j*.198,5.295,.067,.098,aluminum,M.METAL)
 for(let u of [-2.317,-.743,.763,2.304]){
  p.beam([u,4.079,-.071],[u,4.313,1.553],.074,.067,aluminum,M.METAL)
  p.beam([u,3.667,-.088],[u,4.291,1.311],.058,.056,aluminum,M.METAL)
 }
 for(let x of [-1.83,1.83])p.box(x,2.956,-1.043,.273,.077,.107,0xffeac8,M.GLOW,47)
}
function stair(q,l){
 const p=q.sub(10.096,21.619,-pi/2)
 for(let i=0;i<10;i++){
  const v=-.149-.31*i,y=.32+i*.164
  p.box(0,(y+.126)/2,v,2.428,y-.126,.31,0xb5ac96,M.CONCRETE,17)
  p.front(0,y-.034,v+.159,2.415,.029,steel,M.METAL)
 }
 for(let x of [-1.136,1.136]){
  p.pipe([x,1.143,.078],[x,2.789,-3.026],.034,0x766554,M.METAL,.035,6)
  for(let j=0;j<4;j++)p.pipe([x,.27+.458*j,-j*.868],[x,1.214+.459*j,-j*.868],.021,steel,M.METAL,.022,7)
 }
}
export function officeFloor(q,l){
 perimeter(q,officePlan,(p,j)=>{
  if(j===0)return office(p,l,p.len,[[-9.469,-3.109,5],[-2.275,1.262,3],[2.196,7.946,5]])
  if(j===1)return office(p,l,p.len,[[-21.33,-16.176,4],[-13.999,-7.75,5],[-6.995,-2.259,3],[1.44,6.372,4],[9.633,16.781,5],[18.411,23.011,4]])
  if(j===2)return office(p,l,p.len,[[-9.475,-4.078,4],[-3.275,1.557,4],[2.476,9.377,6]])
  if(j===3)return office(p,l,p.len,[[-6.797,-.83,5],[.748,6.786,5]])
  if(j===7)return office(p,l,p.len,[[-2.426,2.319,4]])
  if(j===11)return office(p,l,p.len,[[-9.631,-4.972,4],[-4.161,1.262,4],[2.236,9.317,6]])
  if(j===5)return
  if(j===4||j===6)return panel(p,-p.len/2,p.len/2,.069,3.261,.002,j===6?stone:sand)
  panel(p,-p.len/2,p.len/2,.053,4.026,0,sand)
 })
 main(q,l)
 stair(q,l)
 q.box(7.837,3.973,21.616,1.774,.166,2.47,0xd2b897,M.STUCCO,63)
 q.b.poly([ring(q,officePlan)],4.043,0xbda987,M.ROOF)
}
