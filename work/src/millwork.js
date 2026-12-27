// Shopfront joinery. Dimensions are in metres. Local positive z points at
// the street, zero is the parcel line. Recesses are modelled behind that line.
import {Frame,segment,edge,inside,bounds} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,mix,clamp,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
export const bronze=0x534339,iron=0x252b2a,paper=0xf6f2e9,silver=0xabaaa4
export function shell(b,rec,lv,tone,m,open,party=""){
 let [id,k,h,,p]=rec
 b.poly([p],h,0xa19b91,M.GRAVEL)
 let [x,z,X,Z]=bounds(p)
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),f=new Frame(b,e.cx,e.cz,e.a)
  let face=abs(e.dx)>abs(e.dz)?(e.dx>0?'N':'S'):(e.dz>0?'W':'E')
  if(open.includes(face))continue
  f.front(0,h/2,-.003,e.w,h,tone,m,null,[.55,.55,.95,1])
  f.box(0,h-.021,0,e.w+.023,.174,.217,tint(tone,.868),M.STONE,61)
  if(!lv||e.w<5.7||party.includes(face))continue
  let R=rng(id+i/3)
  if(e.w>10.2){
   let v=f.sub(e.w*R.b(-.29,.29),.018)
   v.box(0,1.303,0,1.146,2.396,.081,0x46473e,M.METAL)
   v.box(0,1.297,.047,1.025,2.269,.043,R.pick([0x615b4d,0x695441,0x7c8985,0x616a60]),M.METAL)
   v.box(0,2.536,.211,1.352,.081,.461,0x4a4641,M.METAL)
   if(lv===2){
    v.pole(.726,.128,.096,h*.764,.036,0x635546,M.METAL)
    for(let j=0;j<7;j++)v.front(0,.492+j*.044,.079,.7,.031,0x333435)
    v.box(.45,1.034,.087,.055,.361,.048,silver,M.CHROME)
    v.box(.446,1.142,.151,.163,.03,.04,silver,M.CHROME)
    for(let j=0;j<2;j++)v.box(.995+j*.34,1.384,.091,.299,.565,.187,0x848578,M.METAL)
   }
  }
  if(e.w>6.33)f.pole(e.w/2-.275,.014,.119,h-.14,.064,0x867868,M.METAL,.062,7)
 }
 if(lv&&X-x>4.6&&Z-z>6.25){
  const R=rng(id)
  for(let i=0;i<max(1,round((X-x)*(Z-z)/248));i++){
   const xx=R.b(x+2.26,X-2.26),zz=R.b(z+2.61,Z-2.61)
   if(!inside(xx,zz,p))continue
   let v=new Frame(b,xx,zz,0,h)
   v.box(0,.344,0,1.369,.722,1.198,0x9a9a8e,M.METAL,31)
   v.box(0,.72,0,1.459,.062,1.275,0xd3cab5,M.METAL)
   for(let j=0;j<8;j++)v.front(.13,.184+j*.054,.601,.936,.039,0x313534)
   v.pole(-.135,.014,.751,.061,.44,0x383935,M.METAL,.433,11)
   v.pole(1.563,1.19,0,.938,.093,0x847b6e,M.METAL)
   v.pole(1.563,1.19,.935,.14,.178,silver,M.METAL,.055)
  }
 }
}
// An opening cut through a masonry facade. The soffit, returns, plinths and
// door plane all receive the same depth so oblique views see the real reveal.
export function reveal(f,x,w,b,t,d,color,m=M.STUCCO,z=0){
 let q=f.sub(x,z-d)
 const mid=(t+b)*.5
 for(let s of [-1,1])q.sub(s*w*.5,d*.5,s*pi/2).front(0,mid,0,d+.012,t-b,color,m,null,[.63,.79,.93,.69])
 q.b.quad(q.p(-w*.5,t,0),q.p(w*.5,t,0),q.p(w*.5,t,d),q.p(-w*.5,t,d),color,m,null,null,.65)
 q.flat(0,b,d*.5,w,d,tint(color,.83),M.CONCRETE)
 return q
}
export function pane(q,x,w,b,t,n,trim,room,lv,z=0,transom=0,beam=.051,glow=0xece6da){
 let h=t-b,y=(t+b)/2
 if(w<.05)return
 q.front(x,y,z,w,h,lv?glow:0x676662,lv?room:M.GLASS,[0,0,1,1])
 for(let sy of [b,t])q.box(x,sy,z+.029,w+.047,beam*1.457,.092,trim,M.METAL,29)
 if(!lv)return
 for(let i=0;i<=n;i++){
  let sx=x+(i/n-.5)*w
  q.box(sx,y,z+.028,i&&i<n?beam:beam*1.338,h+.044,.088,trim,M.METAL,29)
  if(lv===2&&beam>.046)q.front(sx,y,z+.074,beam*.518,h,tint(trim,1.19),M.METAL)
 }
 if(transom&&transom<t-.093&&transom>b+.087)q.box(x,transom,z+.036,w,beam*1.536,.097,trim,M.METAL,29)
}
const hours=()=>pic('glassHours',102,108,(g,w,h)=>{
 g.fillStyle='#34352f';g.fillRect(0,0,w,h)
 g.strokeStyle='#dad0ba';g.strokeRect(4,4,w-8,h-8)
 textFit(g,'HOURS',51,22,71,14,'Sans',650,'#eee6cd',8)
 textFit(g,'MON – FRI',51,44,66,12,'Sans',460,'#eae5dc',7)
 textFit(g,'10 am – 9 pm',51,57,73,13,'Sans',700,'#fff4de')
 textFit(g,'SAT & SUN',51,76,66,12,'Sans',460,'#eae5dc',7)
 textFit(g,'10 am – 8 pm',51,89,74,14,'Sans',700,'#fff4de')
})
export function door(f,x,z,w,t,trim,lv,num='',double=false,room=23,brass=false,panel=.235){
 let q=f.sub(x,z)
 let H=2.392,y1=.155
 let c=brass?0xc29959:0xb5b4aa,n=double?2:1
 q.front(0,(t+y1)/2,-.012,w,t-y1,tint(trim,.53))
 pane(q,0,w-.082,y1+.063,t-.042,n,trim,room,lv,.015,H,.077,0xd4cabe)
 q.box(0,y1+.024,.132,w+.077,.049,.271,silver,M.STONE,31)
 if(!lv)return
 for(let j=0;j<n;j++){
  let u=w*((j+.5)/n-.5)
  q.box(u,y1+panel*.5,.093,w/n-.062,panel,.074,trim,M.METAL,29)
  if(panel>.38){
   q.front(u,.15+panel*.52,.134,w/n-.19,panel*.722,tint(trim,.807),M.PLANK)
   q.front(u,.15+panel*.53,.139,w/n-.266,panel*.581,trim,M.PLANK)
  }
  if(lv!==2)continue
  let a=(double?(j===0?-.138:.138):w/2-.142)
  q.pole(a,.188,.929,.543,.018,c,M.CHROME,.018,8)
  for(let y of [1.433,.971])q.pipe([a,y,.083],[a,y,.185],.019,c,M.CHROME)
  q.box(a,1.711,.089,.066,.165,.014,0xe6e3d6)
  q.disk(a,.777,.11,.025,.025,0xbcbdb4,M.CHROME,8)
  if(!j&&num&&Number.parseInt(num)%3!==1)q.front(u-.122,1.548,.061,.208,.226,0xffffff,M.SIGN,hours())
  if(!j&&num&&Number.parseInt(num)%4===0){
   q.box(-w/2+.174,.576,.08,.134,.147,.015,0x316696,M.METAL)
   q.disk(-w/2+.174,.582,.091,.045,.042,0xecf1eb)
  }
 }
 if(num)sign(q,0,t>2.65?min(t-.164,2.599):H,.106,.608,.185,String(num),paper,'Sans',540,13)
}
export function course(q,x,y,z,w,c,steps,m=M.STONE){
 for(let [dy,h,d,scale=1]of steps)q.box(x,y+dy,z+d*.5,w,h,d,tint(c,scale),m,61)
}
export function archBand(f,x,y,z,w,rise,thickness,color,m,lv,n=27,bricks=false){
 let span=w/2,r=(rise*rise+span*span)/(2*rise),a=Math.asin(Math.min(1,span/r)),base=y+rise-r
 let p=(i,k,depth=0)=>f.p(x+(r+k)*sin((i*2/n-1)*a),base+(r+k)*cos((i*2/n-1)*a),z+depth)
 let R=rng(x+y)
 if(lv===0)n=7
 for(let j=0;j<n;j++){
  f.b.quad(p(j,0),p(j+1,0),p(j+1,thickness),p(j,thickness),color,m)
  if(lv&&bricks)f.b.quad(p(j+.061,.012,.01),p(j+.942,.012,.01),p(j+.942,thickness-.005,.01),p(j+.061,thickness-.005,.01),tint(bricks,R.b(.72,1.249)),M.STUCCO)
  if(lv)f.b.quad(p(j+1,0),p(j,0),p(j,0,-.094),p(j+1,0,-.094),tint(color,.668),m)
 }
}
export function shade(f,x,y,w,z,d,c,lv,label='',font='Sans',stripe=0,slope=.49,apron=.25){
 let a=f.sub(x,z),h=d*slope
 let n=stripe?round(w/.182)|1:1
 for(let j=0;j<n;j++){
  let t=w/n,u=j*t-w/2,o=j%2?stripe:c
  a.b.quad(a.p(u,y-h,d),a.p(u+t,y-h,d),a.p(u+t,y,0),a.p(u,y,0),o,M.FABRIC)
  a.front(u+t/2,y-h-apron/2,d,t+.002,apron,o,M.FABRIC)
  if(lv===2&&stripe)a.disk(u+t/2,y-h-apron,d+.002,t/2,.054,o,M.FABRIC,8)
 }
 for(let side of [-1,1]){
  let x=side*w/2
  a.b.tri(a.p(x,y,0),a.p(x,y-h,d),a.p(x,y-h,0),tint(c,.786),M.FABRIC)
  if(lv)a.pipe([x,y-h,-.031],[x,y-h,d],.018,iron,M.METAL,.018,6)
 }
 if(label){
  if(stripe)a.front(0,y-h-apron*.49,d+.009,w*.822,apron,c,M.FABRIC)
  sign(a,0,y-h-apron*.50,d+.018,w*.756,apron*.852,label,paper,font,575,5)
 }
}
export function blade(f,x,y,z,ext,w,h,bg,logo,color,lv,font='Sans',lit=false,round=false){
 let q=f.sub(x,z)
 q.box(0,y+h*.5+.093,ext*.5,.053,.059,ext,iron,M.METAL)
 if(lv)for(let r of [-.31,.31])q.pole(0,ext-w*.52+r*w,y+h*.293,h*.22+.09,.016,iron,M.METAL,.016,5)
 q=q.sub(0,ext-w*.523,pi/2)
 if(!round)q.box(0,y,0,w,h,.137,bg,M.METAL)
 for(let side of [0,pi]){
  let v=q.sub(0,0,side)
  if(round){
   v.disk(0,y,.068,w/2,h/2,bg,M.METAL,28)
   v.disk(0,y,.071,w/2-.018,h/2-.018,color,M.METAL,28)
   v.disk(0,y,.074,w/2-.032,h/2-.032,bg,M.METAL,28)
  }else v.front(0,y,.072,w-.045,h-.045,tint(bg,.879),M.METAL)
  sign(v,0,y,.081,w*.932,h*.866,logo,color,font,690,3,lit,true)
 }
}
export function barnLamp(f,x,y,z,lv,c=iron){
 if(!lv)return
 f.pipe([x,y,z],[x,y+.154,z+.39],.018,c,M.METAL)
 f.pipe([x,y+.15,z+.392],[x,y+.025,z+.527],.019,c,M.METAL)
 f.pole(x,z+.527,y-.062,.103,.126,c,M.METAL,.048,10)
 f.ball(x,y-.049,z+.527,.092,0xffdfac,M.GLOW,.054,.092,8)
}
export function canopy(f,x,y,w,z,d,c,lv,h=.141){
 f.box(x,y,z+d/2,w,h,d,c,M.METAL)
 f.box(x,y,z+d,w+.048,h+.061,.062,tint(c,1.123),M.METAL)
 if(!lv)return
 for(let s of [-1,1])f.pipe([x+s*w*.422,y,z+d*.902],[x+s*w*.422,y+.827,z],.019,silver,M.CHROME,.019,6)
 let n=ceil(w/2.56)
 for(let j=0;j<n;j++){
  let t=x+w*((j+.5)/n-.5)
  f.pole(t,z+d*.62,y-h/2-.013,.012,.071,0xffe6c1,M.GLOW,.079,8)
 }
}
export function tiles(f,x,y,z,w,d,h,color,l){
 let R=rng(f.x+f.z+x)
 f.b.quad(f.p(x-w/2,y,z+d),f.p(x+w/2,y,z+d),f.p(x+w/2,y+h,z),f.p(x-w/2,y+h,z),color,M.TILE)
 f.box(x,y-.048,z+d-.055,w,.089,.119,tint(color,.67),M.PLANK)
 if(!l)return
 let n=round(w/.206)
 for(let j=0;j<=n;j++){
  let t=x+w*(j/n-.5)
  f.pipe([t,y-.015,z+d+.054],[t,y+h+.043,z-.016],.062,tint(color,R.b(.83,1.17)),M.STUCCO,.071,7)
 }
}
export function smallPrint(f,x,z,w,h,y,head,shade,palette,lv){
 if(lv<2)return
 f.box(x,y,z,w+.027,h+.037,.037,shade,M.METAL)
 let img=pic('bill-'+head,144,199,(g,w,h)=>{
  const [bg,fg]=palette
  g.fillStyle=hex(bg);g.fillRect(0,0,w,h)
  textFit(g,head,w/2,24,w-15,19,'Fraunces',683,hex(fg),2)
  g.fillStyle=hex(fg)
  let R=rng(head.charCodeAt(1))
  for(let j=0;j<7;j++){
   let y=47+j*20
   g.fillRect(14,y,R.b(43,84),3)
   g.fillRect(110,y,19,3)
   g.fillRect(14,y+5,R.b(56,92),1.5)
   g.fillRect(14,y+9,R.b(29,65),1.5)
  }
 })
 f.front(x,y,z+.021,w,h,0xffffff,M.SIGN,img)
}
