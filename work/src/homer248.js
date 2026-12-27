// 248 Homer. Register the office-plan drawing to the Homer/Ramona
// corner and the long pitched roof. The left office walls are separate
// from the open hall and from the monitor above it. See commerce.md.
import {Frame} from './mesh.js'
import {pi,M,round,tint,rng} from './palette.js'
import {wall,openings} from './eastMasonry.js'
import {sign} from './atlas.js'
import {glazing,entry} from './display.js'
import {bush} from './garden.js'
import {fromHomer,street,paris,ramona,grade as F} from './homerRowPlan.js'
const paint=0xecebe6,white=0xf4f0e8,linen=0xe1ded6,putty=0xd2bfa3,flat=0xc8b79d,
 steel=0x657878,lead=0x515b61,blue=0x445465,red=0x9e473b,gray=0x847e71,
 slate=0x515359,floor=0xb0afa6,nickel=0xa2a39a,black=0x2d2c2d
const width=ramona-paris,end=460.767,len=end-street,a=width/2,top=4.891,
 band=4.372,head=3.376,sill=.732,tx=2.626,base=5.114
const sides=[-1,1]
function stringcourse(f,l,w,columns,back=false){
 const h=band-.186
 f.box(w/2,h,.007,w,.147,.078,putty,M.STUCCO)
 f.box(w/2,head+.227,.012,w,.128,.083,putty,M.STUCCO)
 for(let i of columns){
  const closing=i===0||i===w
  const u=closing?.615:.516,x=i===0?u*.5:i===w?w-u/2:i
  f.box(x,h*.5,.037,u,h,.103,putty,M.STUCCO)
  f.box(x,3.892,.057,u-.208,.417,.079,white,M.STUCCO)
  if(!closing)continue
  f.box(x,2.044,.057,u-.21,2.893,.079,paint,M.STUCCO)
  f.box(x,.356,.052,u+.045,.48,.116,flat,M.STUCCO)
 }
 const bands=[[-.508,.154,.194,0x566262],[-.427,.062,.281,0x748280],[-.353,.104,.287,lead],[-.249,.128,.345,steel],[-.174,.061,.397,lead],[-.079,.173,.508,0x718281],[.016,.053,.535,lead]]
 for(let [y,t,d,c]of bands){
  const ext=back&&d>.27?d-.258:0
  f.box(w/2,top+y,d*.5-.066,w+ext,t,d,c,M.METAL)
 }
 if(l){
  f.box(w*.5,4.123,.044,w,.031,.096,flat,M.STUCCO)
  for(let j=0;j<columns.length-1;j++){
   const x=columns[j],y=columns[j+1]
   f.box((x+y)*.5,3.688,.011,y-x-.157,.031,.112,tint(putty,.917),M.STUCCO)
  }
 }
}
function profile(f,w,l){
 // The side notches interrupt a tiled cap. The middle rises again
 // just above the lettering and descends symmetrically at each side.
 const cuts=[0,1.86,3.414,5.654,w-5.654,w-3.414,w-1.86,w]
 const tops=[6.361,5.987,6.613,7.029,6.613,5.987,6.361]
 for(let i=0;i<7;i++){
  let x=cuts[i],v=cuts[i+1],y=tops[i]
  wall(f,x,v,4.726,y,white)
  f.box((x+v)/2,y-.048,.026,v-x,.16,.157,steel,M.METAL)
  f.box((x+v)/2,y+.051,.031,v-x+.019,.06,.209,lead,M.METAL)
  if(i)f.box(x,(y+tops[i-1])/2,0,.156,Math.abs(y-tops[i-1])+.082,.217,steel,M.METAL)
  if(!l)continue
  let n=round((v-x)/.154)
  for(let j=0;j<n;j++)f.disk(x+(v-x)*(j+.5)/n,y-.052,.113,.034,.042,gray,M.STONE,7)
 }
 for(let [dx,dy,z,c]of [[.037,-.037,.086,lead],[.019,-.022,.11,steel],[0,0,.13,white]]){
  sign(f,w/2+dx,5.657+dy,z,4.041,.511,'CITY OF PARIS',c,'Fraunces',617,2,false,true)
 }
 for(let x of [.342,w-.342]){
  f.box(x,5.741,.042,.201,.477,.131,putty,M.STONE)
  if(l){
   f.box(x,5.74,.116,.144,.391,.041,tint(putty,.864),M.STONE)
   for(let i=0;i<3;i++)f.disk(x,5.641+.098*i,.148,.062,.068,putty,M.STONE,8)
  }
 }
}
function upper(v,w,l,n,trim=steel,z=0){
 glazing(v,0,w,tx+.028,head,n,trim,l,z,3.017,.024,.399)
 v.box(0,tx+.029,z+.027,w,.098,.119,steel,M.PLANK)
 v.box(0,tx-.046,z+.044,w,.104,.167,red,M.PLANK)
}
function blind(q,l,w,y,h,x=0,z=-.127){
 if(!h)return
 q.box(x,y-h/2,z,w-.054,h,.043,linen,M.FABRIC)
 q.box(x,y-h-.023,z,w-.038,.052,.057,nickel,M.METAL)
 if(l===2){
  const n=round(h/.049)
  for(let i=0;i<n;i++)q.box(x,y-(i+.5)*h/n,z+.023,w-.086,.008,.007,gray,M.FABRIC)
  q.pole(x+w*.425,z+.026,y-h-.457,.631,.006,putty,M.FABRIC,.006,4)
 }
}
function outside(v,l,left){
 const w=v.w
 upper(v,w,l,10)
 glazing(v,0,w,sill,tx-.156,1,nickel,l,0,0,.047,.394)
 v.box(0,sill-.074,.19,w+.074,.141,.283,putty,M.STUCCO)
 v.box(0,2.457,.057,w,.204,.137,linen,M.PLANK)
 blind(v,l,w,2.362,left?.285:.092)
 if(left){
  v.box(-w*.291,2.458,.133,.392,.22,.047,black,M.METAL)
  sign(v,-w*.291,2.456,.167,.345,.204,'248',white,'Narrow',540,2)
 }
}
function middle(f,l,w){
 const r=.946,g=1.947,j=(w/2-r-g)
 for(let s of sides){
  const v=f.sub(s*(r+g/2),-.834)
  const u=f.sub(s*(w-j)/2,-.442)
  for(let [t,k]of [[v,g],[u,j]]){
   t.box(0,.302,0,k,.562,.223,paint,M.STUCCO)
   glazing(t,0,k,.577,tx-.106,1,linen,l,0,0,.062,.351)
   upper(t,k,l,round(k/.327),steel)
   blind(t,l,k,2.491,k<g?1.71:s>0?1.265:.369)
  }
  const splay=f.sub(s*(r+g),-.638,s*pi/2)
  splay.box(0,.305,0,.401,.562,.168,paint,M.STUCCO)
  glazing(splay,0,.405,.577,tx-.106,1,linen,l,0,0,.066)
  upper(splay,.41,l,1)
  f.box(s*(r+g),1.985,-.446,.123,2.817,.114,white,M.PLANK)
 }
 const door=f.sub(0,-1.127)
 entry(door,0,0,2*r,tx-.134,red,l,null,true,tx-.135,F,true)
 upper(door,r*2,l,5)
 for(let s of sides){
  const wing=f.sub(s*r,-.964,s*pi/2)
  glazing(wing,0,.349,.481,tx-.109,1,white,l,0,0,.077)
  wing.box(0,.303,0,.348,.437,.123,white,M.STUCCO)
  upper(wing,.336,l,1)
  if(l)door.box(s*(r-.041),1.45,.078,.089,.149,.121,black,M.METAL)
 }
 f.flat(0,F+.009,-.482,w,1.13,0xada496,M.TERRAZZO)
 f.box(0,head+.064,-.586,w,.109,1.161,paint,M.STUCCO)
 if(l){
  for(let x of [-2.941,0,2.941])f.pole(x,-.315,head-.016,.057,.074,0xffedbf,M.GLOW,.074,11)
  door.box(-.441,1.516,.069,.157,.156,.017,blue,M.METAL)
  door.disk(.428,1.533,.088,.073,.078,0xd2a942,M.METAL,16)
 }
}
function front(b,l){
 const q=fromHomer(b,ramona)
 const u=3.817
 const [north,opening,south]=openings(q,width,0,4.726,white,M.STUCCO,[
  [.81,u-.298,sill,head,.26],[u+.265,width-u-.265,F,head,.352],[width-u+.298,width-.811,sill,head,.259]
 ])
 outside(north,l,true)
 outside(south,l,false)
 middle(q.sub(a,0),l,opening.w)
 stringcourse(q,l,width,[0,u,width-u,width],true)
 profile(q,width,l)
}
function side(b,l){
 const q=new Frame(b,ramona,end,-pi/2)
 const edges=[0,4.752,8.984,13.281,17.344,21.493,25.527,len]
 const low=.954,high=3.483
 const openingsSide=edges.slice(1).map((x,j)=>[edges[j]+(j?.326:.951),x-(j===6?.835:.312),low,high,.239])
 const v=openings(q,len,0,5.062,paint,M.STUCCO,openingsSide)
 for(let [j,f]of v.entries()){
  const n=j===6?5:8
  glazing(f,0,f.w,low,high,n,steel,l,0,0,.037,.398)
  for(let i=1;i<5;i++){
   const y=low+(high-low)*i/5
   f.box(0,y,.021,f.w,.041,.084,steel,M.METAL)
  }
  f.box(0,low-.033,.164,f.w+.069,.096,.334,putty,M.STUCCO)
  f.box(0,high-.106,-.226,f.w,.166,.146,linen,M.PLANK)
  if(l&&j%2)blind(f,l,f.w,high-.137,.351+j*.047)
 }
 stringcourse(q,l,len,[0,len])
 // Continuous low side parapet, corner returns and the coping that
 // rises again where the roof meets Homer.
 wall(q,0,len,5.062,5.348,paint)
 wall(q,len-3.389,len,5.348,6.355,white)
 q.box(len/2,5.348,-.031,len,.096,.209,steel,M.METAL)
 q.box(len-1.711,6.33,-.024,3.41,.178,.207,lead,M.METAL)
 for(let i of edges.slice(1,-1))q.box(i,1.932,-.301,.514,3.966,.503,white,M.STUCCO)
}
function service(b,l){
 const q=new Frame(b,paris,end)
 const centers=[1.961,5.466,8.613,11.684,14.049]
 const openingsBack=centers.map((x,i)=>[x-(i===4?.831:1.081),x+(i===4?.831:1.081),F,3.268,.22])
 const doors=openings(q,width,0,base,paint,M.STUCCO,openingsBack)
 for(let v of doors){
  entry(v,0,0,v.w,3.228,linen,l,null,true,2.487,F,true)
  for(let s of sides)for(let y of [.417,1.104,2.417]){
   v.box(s*v.w/4,y,.003,v.w*.5-.048,.091,.133,linen,M.PLANK)
  }
  for(let j=1;j<=5;j++)v.box(v.w*(j/6-.5),2.861,.047,.041,.687,.064,linen,M.PLANK)
 }
 wall(q,0,width,base,5.871,paint)
 q.box(a,5.866,.021,width,.097,.26,steel,M.METAL)
 q.box(a,3.953,.046,width,.176,.189,putty,M.STUCCO)
 const v=new Frame(b,paris,street,pi/2)
 wall(v,0,len,3.452,base,white)
 v.box(len/2,base-.052,-.14,len,.106,.31,lead,M.METAL)
 wall(v,0,2.186,base,6.337,paint)
 v.box(1.088,6.327,.007,2.183,.119,.197,steel,M.METAL)
}
function roof(b,l){
 const f=new Frame(b,paris,street)
 const y0=5.104,ridge=6.128,h=width/2
 // A raised continuous monitor over the twin slopes. Expose the tall
 // narrow slot to the room, with two banks of wired glass.
 const A=4.333,B=24.103,offset=1.264
 for(let s of sides){
  const x=h+s*offset,k=h+s*a
  for(let [d,z,u,v,t,y]of [[0,A,h,k,ridge,y0],[B,len,h,k,ridge,y0],[A,B,x,k,5.959,y0]]){
   const face=[f.p(u,t,d),f.p(u,t,z),f.p(v,y,z),f.p(v,y,d)]
   f.b.quad(...(s>0?face:face.reverse()),0xc8c5b9,M.ROOF)
   const interior=face.map(([x,y,z])=>[x,y-.131,z]).reverse()
   f.b.quad(...interior,white,M.PLANK)
  }
  const q=f.sub(x,(A+B)/2,-s*pi/2)
  glazing(q,0,B-A,5.895,6.964,20,steel,l,0,0,.051,.201)
  f.box(x,5.938,(A+B)/2,.219,.258,B-A,paint,M.PLANK)
  f.b.quad(f.p(h,7.23,A),f.p(h,7.23,B),f.p(x,7.008,B),f.p(x,7.008,A),0xbbc6c8,M.GLASS,[0,1,0])
 }
 for(let z of [A,B]){
  f.box(h,6.465,z,offset*2,.984,.134,paint,M.STUCCO)
  f.b.tri(f.p(h-offset,6.946,z),f.p(h+offset,6.946,z),f.p(h,7.237,z),white,M.STUCCO)
 }
 if(!l)return
 for(let j=0;j<=20;j++){
  let z=A+(B-A)*j/20
  for(let s of sides)f.beam([h,7.235,z],[h+offset*s,7.012,z],.076,.063,lead,M.METAL)
 }
 for(let z of [5.517,12.576,21.068]){
  f.box(3.767,5.997,z,1.398,1.209,2.284,0xb7b1a7,M.METAL)
  f.box(3.765,6.601,z,1.49,.073,2.326,0xd4d1c4,M.METAL)
  f.pole(3.77,z,6.628,.047,.499,lead,M.METAL,.499,12)
 }
}

function truss(f,l){
 const c=white
 f.box(0,4.112,0,width-.498,.212,.245,c,M.PLANK)
 for(let s of sides){
  const x=(a-.327)*s
  f.beam([x,4.847,0],[0,5.894,0],.191,.227,c,M.PLANK)
  f.beam([x,4.192,0],[s*2.629,5.457,0],.137,.169,c,M.PLANK)
  f.beam([.111*s,4.139,0],[2.629*s,5.457,0],.127,.155,c,M.PLANK)
  f.box(x,2.261,0,.394,4.736,.487,c,M.STUCCO)
  if(!l)continue
  f.box(s*2.634,4.857,0,.123,1.49,.171,c,M.PLANK)
  f.pipe([s*2.634,4.213,0],[s*5.417,5.026,0],.043,nickel,M.METAL)
  for(let x of [0,2.633*s,6.728*s]){
   const v=f.sub(x,.127)
   v.box(0,4.142,0,.21,.201,.034,nickel,M.METAL)
   if(l===2)for(let j of sides)v.disk(j*.057,4.135,.027,.024,.023,slate,M.METAL,6)
  }
 }
 f.box(0,5.057,0,.167,1.807,.194,c,M.PLANK)
}
function partition(f,w,l,panel=false){
 if(panel){
  f.box(0,1.893,0,w,3.567,.138,paint,M.STUCCO)
  f.box(0,.236,.068,w,.121,.076,slate,M.PLANK)
  return
 }
 f.box(0,3.236,0,w,.942,.132,paint,M.STUCCO)
 glazing(f,0,w,F+.058,2.759,round(w/1.198),linen,l,0,0,.036,.187)
 f.box(0,1.42,0,w,.106,.041,0xcbd2d1,M.MATTE)
 f.box(-w/2+.924,1.217,.071,.043,.658,.066,lead,M.METAL)
}
function inside(b,l){
 const q=new Frame(b,paris,street)
 q.flat(a,F+.004,len/2+.034,width-.288,len-.446,floor,M.LIMESTONE)
 q.flat(3.092,F+.013,8.782,5.77,16.819,0x5c6369,M.FABRIC)
 q.flat(3.603,F+.013,21.954,6.706,5.507,0x6e7373,M.FABRIC)
 for(let d of [3.364,7.91,12.053,16.11,20.422,24.619])truss(q.sub(a,d),l)
 if(!l)return
 for(let j=0;j<33;j++){
  const z=.619+j*.862
  for(let s of sides){
   const x=s*a+a,u=z<4.348||z>24.124?0:1.221
   q.beam([x,4.944,z],[a+s*u,5.951-u*.134,z],.147,.088,paint,M.PLANK)
  }
 }
 // Plan 102 and 103 front conference rooms, central service core,
 // 109 and 111 meeting rooms, and the break counter at the patio.
 for(let [x,d,Z,wall]of [[4.81,.466,4.604,0],[4.81,4.772,11.102,0],[6.817,11.189,14.833,1],[6.824,15.541,18.534,1],[6.885,18.608,21.947,0],[6.881,22.091,26.041,0]]){
  partition(q.sub(x,(d+Z)/2,-pi/2),Z-d,l,wall)
 }
 for(let [z,w]of [[4.692,4.935],[11.16,6.899],[18.591,6.95],[21.952,6.958],[26.14,6.986]]){
  q.box(w/2,1.918,z,w,3.511,.114,white,M.STUCCO)
 }
 for(let [x,z,w,d]of [[2.458,5.798,4.744,10.89],[3.534,18.673,6.922,14.949]]){
  q.box(x,3.721,z,w,.13,d,paint,M.STUCCO)
 }
 for(let z of [2.017,6.26,10.559,14.531,18.298,22.618,26.871])for(let x of [8.661,12.896]){
  for(let s of sides){
   const X=x+s*1.21,y=5.934-1.069*Math.abs(X-a)/a
   q.pole(X,z,3.853,y-3.853,.011,lead,M.METAL,.011,5)
  }
  q.box(x,3.812,z,2.832,.104,.136,white,M.METAL)
  q.box(x,3.748,z,2.772,.038,.102,0xfff5df,M.GLOW)
 }
 q.box(3.473,.594,26.519,6.413,.903,.751,white,M.PLANK)
 q.box(3.473,1.046,26.528,6.49,.057,.803,floor,M.LIMESTONE)
 q.box(.634,1.508,26.62,.705,2.311,.852,slate,M.METAL)
 for(let i=0;i<8;i++)q.box(i*.621+1.487,2.409,26.427,.592,1.062,.493,linen,M.PLANK)
 q.box(4.828,1.066,26.541,.64,.049,.493,gray,M.METAL)
 q.pole(4.82,26.346,1.092,.364,.032,nickel,M.CHROME)
 q.pipe([4.82,1.456,26.346],[4.82,1.456,26.564],.031,nickel,M.CHROME)
}
function planters(b,l){
 const f=new Frame(b),r=rng(248)
 for(let [x,z]of [[68.534,431.694],[71.786,431.485]]){
  f.pole(x,z,F,.452,.214,0x987970,M.STONE,.294,15)
  f.pole(x,z,.572,.068,.311,0xb2978b,M.STONE,.311,14)
  f.pole(x,z,.624,.017,.276,0x463530,M.SOIL,.281)
  if(!l)continue
  f.pole(x,z,.614,.749,.033,0x66513a,M.BARK,.024,7)
  bush(f,x,.576,z,.387,.429,0x3e5c2e,r,l,0xf8e3e1)
  bush(f,x,1.153,z,.336,.617,0x714138,r,l)
 }
 for(let s of sides){
  const x=70.158+s*2.594
  f.box(x,.329,432.088,1.211,.329,.389,putty,M.STONE)
  if(l)for(let j=0;j<4;j++)bush(f,x-.437+j*.28,.477,432.076,.244,.371,0x567947,r,l)
 }
 f.box(70.798,.707,431.961,.163,1.132,.143,nickel,M.METAL)
 f.box(70.798,1.237,431.952,.187,.193,.166,steel,M.METAL)
 f.sub(70.798,431.952,pi).front(0,1.259,.088,.086,.059,black,M.METAL)
}
export function homer248(b,l){
 front(b,l)
 side(b,l)
 service(b,l)
 roof(b,l)
 inside(b,l)
 planters(b,l)
}
