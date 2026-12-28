// University Court, 1982. Face and rear have four radiused towers. The
// brick bond is vertical here, including around the curved returns.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {Frame,segment} from './mesh.js'
import {glazing,glass,entry} from './display.js'
import {swingPair} from './doors.js'
import {pic,sign} from './atlas.js'
import {strapLeaves} from './straps.js'
import {northDoor,southDoor,courtW,courtH,C,front,rear,hall,luminaires} from './university530Plan.js'
import {tassoPaving} from './universityCurb.js'
import {rearCourt} from './universityService.js'

const side=[-1,1],R=1.221,J=2.239,K=6.385,T=12.061,half=7.606,bay=K-J
const ivory=0xeee2ca,light=0xfff4d6,gray=0x7b7772,white=0xebe8df,panel=0x705f55,bright=0xfff8dc,bronze=0x443732
const brick=0x974c3c,maroon=0x764034,seal=0x322d30,stone=0x918574,wood=0x9a603d
const mortar=0x713d38,night=0x492f27,wall=0xf0ebdf
const m=M.METAL
// Offset the vertical soldier course by half a tile in alternate columns.
// Let each column turn just enough to follow the curve. Share the same
// construction on the low display sills, the two returns and the piers.
function corner(q,l,X,s,lo=0,h=T,reverse=false){
 const base=0
 const span=pi/2
 const r=R-(reverse?.048:0)
 const col=reverse?0x9e4f38:brick
 const P=(t,y,z=0)=>q.p(X+s*(r+z)*sin(base+t),y,(r+z)*cos(base+t)-R)
 const n=l===2?25:l?13:8
 const rim=reverse?.035:.078
 const center=q.p(X,h,-R)
 const fire=rng(5406+X+s*4.32)
 for(let i=0;i<n;i++){
  const a=span*i/n,b=span*(i+1)/n
  const u=s>0?a:b,v=s>0?b:a
  const bands=(A,B,y,H,z,c,k)=>{
   const x1=P(A,y,z),x2=P(B,y,z),x3=P(B,H,z),x4=P(A,H,z)
   q.b.quad(x1,x2,x3,x4,c,k)
  }
  bands(u,v,lo,h,0,l===2?mortar:col,M.STUCCO)
  bands(u,v,h-rim,h+.006,.021,reverse?bronze:0x693429,m)
  q.b.tri(P(u,h),P(v,h),center,col,M.STUCCO,[0,1,0])
  if(l===2){
   const pitch=.217,shift=(i%2)*pitch/2
   for(let j=-1;j<h/pitch;j++){
    const y=j*pitch+shift
    const bottom=Math.max(lo,y+.004),top=Math.min(h-rim,y+pitch-.004)
    if(top-bottom<.002)continue
    const delta=s*.0039/r
    const z=.008+fire.b(-.001,.003)
    const c=tint(col,.821+fire.b(0,.225)+fire.b(0,.109))
    bands(u+delta,v-delta,bottom,top,z,c,M.STUCCO)
   }
  }
 }
}
function pier(q,s,l,back){
 const x=s*J,k=s*K
 corner(q,l,x,-s)
 corner(q,l,k,s)
 // Narrow shadow lines where brick meets the side lights and header.
 for(let u of [x,k])q.box(u,7.219,-.032,.044,8.266,.09,seal,m)
 if(back)return
 const v=q.sub(0,-R,0)
 for(let [u,e]of [[x,s],[k,-s]]){
  // The inner bend runs from the glass face to the recessed shop door.
  // Reflect the curve at the reveal using the opposite direction.
  corner(q,l,u,e,0,.574,true)
  const p=t=>[u+e*(R-.088)*sin(t),(R-.088)*cos(t)-R]
  const n=l===2?13:7
  for(let i=0;i<n;i++){
   const a=i*pi/2/n,b=(i+1)*pi/2/n
   const [A,B]=e===1?[a,b]:[b,a]
   const t=(j,y)=>q.p(p(j)[0],y,p(j)[1])
   q.b.quad(t(A,.579),t(B,.579),t(B,3.063),t(A,3.063),0x670000,78,undefined,[0,0,1,1])
   for(let h of [.584,3.089])q.b.quad(t(A,h-.028),t(B,h-.028),t(B,h+.028),t(A,h+.028),bronze,m)
   q.b.tri(t(A,.578),t(B,.578),q.p(u,.578,-R),0xd3bbb0,M.STONE,[0,1,0])
  }
  for(let t of [0,pi*.238,pi/2])q.pole(...p(t),.576,2.511,.012,bronze,m,.013,6)
  v.box(u+e*(R-.083),1.824,-.136,.052,2.5,.221,seal,m)
 }
}
function ribbon(q,l,w,cap,h,mid){
 const H=h-3.131
 q.front(0,h-H*.5,-.122,w,H,0x372d32,m)
 const k=[3.108,4.085,6.817,7.826,10.541,h]
 for(let j=0;j<5;j++){
  const bot=k[j],top=k[j+1],height=top-bot
  for(let s of side){
   const c=j%2?mid?0x829198:0x7d8688:j?0x535662:0x353339
   const p=q.sub(s*w*.25,-.026)
   p.front(0,(bot+top)/2,0,w*.499,height,c,M.GLASS,[0,0,1,1])
   if(j%2){
    for(let t of side)p.box(t*(w*.25-.031),(bot+top)*.5,-.069,.064,height,.083,seal,m,28)
    if(l&&s===cap&&(mid||j===3)){
     for(let i=0;i<11;i++)p.front((i/11-.467)*w*.49,(bot+top)/2,-.052,w*.036,height-.087,0xb9b6b1,M.FABRIC)
    }
   }
  }
  q.box(0,top,-.017,w,.067,.098,bronze,m)
 }
 q.box(0,3.098,-.019,w,.091,.164,seal,m)
 for(let u of [-w/2,0,w/2])q.box(u,h-H*.5,-.029,.061,H+.011,.099,bronze,m,29)
 q.box(0,h+.031,-.279,w+.014,.069,.657,seal,m)
}
function edge(q,l,s){
 // An upper-storey slot cut into each side return lines up with the
 // concrete core and stairs on the existing-area sheets.
 const face=q.sub(s*half,-R,-s*pi/2)
 const last=rear-front-2*R
 function ret(a,b){
  const d=b-a,z=.007
  face.front(s*(a+b)*.5,T*.5,z,d,T,brick,M.BRICK)
  face.box(s*(a+b)*.5,T-.026,.013,d,.083,.129,0x683124,m)
 }
 let a=0
 for(let [j,v]of [18.946,32.745].entries()){
  const b=v-front-R,r=.813,g=.482
  ret(a,b-g-r)
  const view=face.sub(s*b,0)
  view.front(0,(T+5)/2,-1.374,2.849,T-5,0x62372a,M.BRICK)
  view.front(0,2.739,.008,(g+r)*2,5.513,maroon,M.BRICK)
  view.flat(0,5.499,-.656,2*(g+r),1.365,gray,m)
  for(let e of side){
   const c=view.sub(e*(g+r),-r)
   const p=(A,y,t=0)=>c.p(-e*(r+t)*sin(A),y,(r+t)*cos(A))
   const N=l===2?16:7
   for(let i=0;i<N;i++){
    const u=i*pi/2/N,v=(i+1)*pi/2/N
    const [A,B]=e<0?[u,v]:[v,u]
    q.b.quad(p(A,5.311),p(B,5.311),p(B,T),p(A,T),brick,M.BRICK)
    q.b.quad(p(A,T-.063,.019),p(B,T-.063,.019),p(B,T,.019),p(A,T,.019),maroon,m)
    q.b.tri(p(A,T),p(B,T),c.p(0,T,0),maroon,m,[0,1,0])
   }
   view.sub(e*g,-1.072,e*pi/2).front(0,8.71,0,.619,T-5.341,maroon,M.BRICK)
  }
  if(l){
   const p=view.sub(0,-1.187)
   p.front(0,8.49,-.092,.937,5.667,0x536878,M.GLASS,[0,0,1,1])
   for(let s of [-1,0,1])p.box(.484*s,8.443,0,.048,5.682,.047,bronze,m)
   p.box(0,7.343,0,.97,.773,.114,seal,m)
   p.box(-.203,11.165,.329,.446,.136,.727,bronze,m)
  }
  a=b+r+g
 }
 ret(a,last)
}

// The two retail recesses face University directly. A second window
// along each tenant's side wall looks into the common entry passage.
function shop(f,l,s){
 const former=s>0
 const p=f.sub(s*(J+K)/2,-R)
 const door=1.891
 entry(p,0,-.036,door,3.013,bronze,l,'',true,2.298,.001,true)
 const n=former?'110':'120'
 if(former){
  p.box(0,2.689,-.042,1.854,.585,.168,0xa59786,m)
  p.front(0,2.692,.048,1.796,.538,0xd6c9b8,M.STUCCO)
  p.front(0,2.663,.051,1.619,.388,0xdad0bf,M.STUCCO)
 }
 sign(p,0,2.635,.062,.493,.175,n,former?seal:white,'Sans',565,5)
 const h=3.019,x=3.214,d=9.01
 p.flat(0,.006,-d/2-.028,6.471,d+.063,former?0x876e55:0xb48460,M.PLANK)
 p.box(0,h+.038,-d/2+.493,6.442,.081,d+1.138,former?0xe5dfd0:0x312d2d,M.STUCCO)
 p.front(0,h/2,-d,6.511,h,wall,M.STUCCO)
 p.sub(x*s,-d/2,s*pi/2).front(0,h/2,0,d,h,former?0xe4ddce:0xc9c5bd,M.STUCCO)
 for(let d of [-1,1]){
  const a=p.sub(d*2.104,-.107)
  a.box(0,.284,-.296,2.297,.568,.581,former?0xd9cbbb:seal,M.MAPLE)
  a.box(0,.577,-.245,2.353,.046,.686,0xcca778,M.MAPLE)
  a.box(0,1.799,.017,2.282,2.457,.121,bronze,m,12)
  glass(a,0,2.264,.59,3.088,-.027,.456)
 }
 // The midsection of the ground floor is closed beyond the office
 // vestibule. The glass in the entry slot gets clear sightlines across.
 const u=f.sub(s*.995,-2.733,-s*pi/2)
 glazing(u,0,2.515,.084,2.623,2,bronze,l,.012,0,.041,.337)
 u.box(0,2.86,-.005,3.352,.427,.129,panel,M.STUCCO)
 u.box(0,.044,.014,3.387,.079,.117,bronze,m)
 for(let [x,w]of [[-s*1.311,.27],[s*1.694,.807]])u.box(x,1.412,0,w,2.91,.177,brick,M.BRICK)
 if(!l)return
 if(former){
  // A small address notice rather than a second optician's sign.
  p.box(-.498,1.58,.019,.431,.522,.017,white,M.STUCCO)
  sign(p,-.498,1.703,.031,.371,.068,'Palo Alto Eyes',0x354460,'Fraunces',591,1)
  sign(p,-.50,1.581,.031,.321,.043,'NEW LOCATION',0x27272a,'Sans',622,2)
  sign(p,-.5,1.521,.031,.334,.044,'220 HAMILTON AVE',0x292e34,'Sans',550,1)
  p.front(-.498,1.391,.034,.302,.019,0x454d7a,m)
  for(let i=0;i<2;i++)p.front(i*.845-.417,.417,.056,.856,.624,bronze,m)
  const r=p.sub(.076,-4.332,.101)
  r.box(0,.503,0,2.197,.969,.579,0xd3c2aa,M.MAPLE)
  r.box(0,1.008,0,2.307,.051,.677,ivory,M.STONE)
  for(let i=-2;i<=2;i++)r.box(.173*i,1.106,-.062,.138,.141,.246,0x866446,M.FABRIC)
  for(let i=0;i<4;i++){
   let a=p.sub(.833+i*.551,-2.458+i*.435,i*.286)
   a.box(0,.232,0,.539,.444,.42,0xc29567,M.FABRIC)
   a.box(0,.455,0,.053,.012,.417,0x91613c,M.FABRIC)
   a.front(.021,.268,.212,.209,.111,white,M.FABRIC)
   a.front(.021,.284,.213,.171,.011,seal,M.FABRIC)
  }
  for(let i=0;i<15;i++){
   const q=p.sub(3.171,-.776-i*.421,pi/2)
   q.box(0,1.46,.058,.403,2.041,.113,0xede1bc,M.MAPLE)
   if(i%4===0)q.box(0,1.971,.126,.269,.201,.029,0xbcb094,M.MAPLE)
   for(let j=0;j<5;j++)q.box(0,.798+.228*j,.189,.392,.013,.153,white,M.STONE)
  }
  p.front(.714,1.444,-8.959,1.002,2.545,0xac957e,M.MAPLE)
  p.front(-1.617,1.391,-8.956,1.289,2.509,0x83776d,M.FABRIC)
  p.box(-1.627,2.729,-8.798,1.454,.148,.381,white,M.METAL)
 }else{
  p.front(-1.423,1.461,-8.994,.986,2.794,wood,M.MAPLE)
  p.box(.723,1.297,-7.769,3.378,2.632,.182,0xdfd7c8,M.STUCCO)
  p.box(.741,.578,-7.388,3.348,1.153,.479,0xc5bfb0,M.MAPLE)
  for(let j=0;j<4;j++){
   const z=-1.162-j*1.967
   p.pole(-1.377,z,2.312,.708,.026,gray,m,.024,6)
   p.box(-1.376,2.324,z,1.163,.049,.409,0xe8dfd1,m)
   p.box(-1.376,2.292,z,.994,.034,.362,bright,M.GLOW)
   p.box(.183-j*.334,.037,z,.124,.082,.217,0x282520,m)
   p.box(-1.756,2.857,z,2.883,.16,.17,0x28262a,m)
  }
  p.pipe([.788,2.777,-.029],[.788,2.777,-8.785],.134,seal,m,.134,10)
  p.pipe([1.339,2.719,-.106],[1.339,2.719,-8.667],.02,0x952e23,m)
  p.box(2.691,.427,-1.786,.823,.854,2.851,0x362d28,m)
 }
}

function street(b,l){
 const f=new Frame(b,C,front,pi,.162)
 const w=2*(J-R)
 for(let s of side){
  pier(f,s,l,false)
  const p=f.sub(s*(J+K)/2,0)
  ribbon(p,l,bay,s,11.429,false)
  shop(f,l,s)
 }
 const q=f.sub(0,-R)
 ribbon(q,l,w,1,11.019,true)
 q.box(0,2.867,-.036,w,.482,.254,seal,m)
 q.box(0,2.611,-1.811,w,.094,3.626,seal,m)
 for(let i=0;i<6;i++){
  const y=2.632+i*.077
  q.box(0,y,.106,w+.021,.069,.133,tint(0x57463d,1+.087*i),m)
  if(l)q.front(0,y+.022,.174,w,.006,0x9a8275,m)
 }
 sign(q,0,2.916,.179,1.785,.145,'UNIVERSITY COURT',0xcebc9e,'Sans',464,5)
 sign(q,0,2.742,.179,.307,.124,'540',0xe1c997,'Sans',534,5)
 for(let j=0;j<12;j++)q.box(0,2.541,-.352-.271*j,w,.046,.196,tint(0x514335,.925+.067*(j%3)),m)
 q.pole(0,-1.818,2.479,.041,.079,light,M.GLOW,.083,10)
 swingPair(northDoor(b),l,null,courtW,courtH,bronze)
 q.box(0,2.458,-3.601,w,.235,.092,bronze,m)
 if(l)q.flat(0,.008,-2.061,1.651,1.241,0x403935,M.FABRIC)
}

function south(b,l){
 const f=new Frame(b,C,rear,0,.162)
 for(let s of side){
  pier(f,s,l,true)
  const p=f.sub(s*(K+J)*.5,0)
  ribbon(p,l,bay,s,11.454,false)
  p.front(0,1.727,-.117,bay,2.783,0x93725d,M.FABRIC)
  glazing(p,0,bay-.022,.391,3.047,2,bronze,l,-.052,2.748,.061,.76)
  if(l){
   for(let i=0;i<21;i++)p.box(-1.94+.192*i,1.721,-.095,.162,2.549,.019,0x927760,M.FABRIC)
   p.box(0,1.339,-.066,bay,.046,.131,bronze,m)
  }
 }
 const q=f.sub(0,-R)
 ribbon(q,l,(J-R)*2,-1,10.997,true)
 swingPair(southDoor(b),l,null,courtW,courtH,bronze)
 q.box(0,2.682,-.069,2.039,.711,.129,bronze,m)
 q.front(0,2.709,.008,1.882,.614,0x5f6767,M.GLASS,[0,0,1,1])
 sign(q,0,2.503,.011,.406,.158,'540',white,'Sans',591,6)
}

function streetscape(i){
 return pic('Court studies '+i,191,142,(g,w,h)=>{
  const r=rng(i+5401)
  g.fillStyle=['#769bb7','#dfa172','#baa591'][i%3]
  g.fillRect(0,0,w,h)
  g.fillStyle='#a19185';g.fillRect(0,61,w,h)
  g.fillStyle='#403d3d';g.beginPath();g.moveTo(93,63);g.lineTo(154,142)
  g.lineTo(0,142);g.closePath();g.fill()
  for(let k=1;k<10;k++){
   const x=k*10,y=71+k*6
   g.fillStyle=r.pick(['#b4ab97','#e6b776','#854a3f','#edd9af','#cf7347'])
   g.fillRect(87-x,54-4*k,21,y-54+4*k)
   g.fillStyle='#553a37';g.fillRect(89-x,68,16,10+3*k)
   g.fillStyle='#5f534f';g.fillRect(96+x,55-k*5,11,y-52+k*5)
   const green=r.pick(['#43534c','#998034','#ba5f2e','#b6aa73','#514141'])
   for(let j=0;j<8;j++){
    g.fillStyle=green;g.beginPath()
    g.ellipse(90+x+r.b(-12,12),50-2*k+r.b(-12,10),4+k,7+k,r(),0,TAU);g.fill()
   }
  }
  for(let j=0;j<392;j++){
   g.fillStyle=r.pick(['#ffeece30','#feeabd61','#201f1f34'])
   g.fillRect(r()*w,r()*h,r()*8,1+r()*2)
  }
 })
}
function art(q,l,i){
 q.box(0,1.58,.033,.771,.663,.057,night,M.MAPLE)
 q.front(0,1.58,.067,.709,.61,0xebdec5,M.FABRIC)
 if(l)q.front(0,1.58,.071,.573,.421,white,M.SIGN,streetscape(i))
}
function wallLight(q,l){
 q.box(0,1.841,.049,.152,.281,.091,wood,m)
 q.pole(0,.106,1.679,.319,.068,bright,M.GLOW,.068,11)
 if(l)for(let y of [1.687,1.736,1.947,1.991])q.pole(0,.106,y,.012,.072,stone,m,.072,11)
}
function office(q,l,id,lit=false){
 q.box(0,1.134,.046,1.22,2.27,.081,wood,M.MAPLE)
 q.box(0,1.096,.092,1.111,2.192,.019,night,m)
 if(lit){
  q.front(0,1.109,.104,1.013,2.146,0x889897,M.GLASS,[0,0,1,1])
  q.front(0,.919,.111,1.011,1.521,0x649281,78,[0,0,1,1])
  q.box(0,2.303,.061,1.219,.18,.059,panel,m)
 }else q.front(0,1.096,.107,1.078,2.166,0x98633d,M.MAPLE)
 if(l){
  q.box(-.382,.991,.129,.081,.212,.036,0xa19481,m)
  q.box(-.332,.998,.163,.186,.023,.048,0xa69f94,M.CHROME)
  q.box(.059,1.609,.129,.367,.176,.022,night,m)
  sign(q,.059,1.617,.143,.328,.094,id,white,'Sans',576,5)
 }
}
function elevator(q,l){
 q.box(0,1.18,.041,1.592,2.36,.078,wood,M.MAPLE)
 q.box(0,1.146,.097,1.461,2.292,.052,seal,m)
 for(let s of side){
  q.box(s*.319,1.073,.121,.636,2.143,.017,0xa5a09c,m)
  q.box(s*.701,1.114,.139,.085,2.246,.093,0xa59888,m)
 }
 q.box(0,2.191,.151,1.421,.077,.096,0xaba397,m)
 if(!l)return
 q.box(1.003,1.143,.029,.178,.441,.061,0x92908b,m)
 q.disk(1.009,1.196,.064,.038,.038,seal,m)
 q.disk(1.009,1.196,.065,.033,.032,white,M.CHROME)
 q.disk(1.009,1.092,.064,.039,.039,0xeedeb4,M.GLOW)
 q.box(0,2.343,.122,.24,.067,.045,seal,m)
 sign(q,0,2.344,.147,.059,.048,'1',bright,'Sans',500,1)
}
function vestibule(b,l){
 const q=new Frame(b,C,0,0,.162),H=2.727
 for(let i=1;i<hall.length;i++){
  const [z,w]=hall[i-1],[Z,W]=hall[i]
  for(let s of side){
   // Toward the east wall, positive local x points towards the garage.
   const A=[C+s*w,z],B=[C+s*W,Z]
   const t=s===1?segment(b,...A,...B):segment(b,...B,...A)
   const p=t.sub(0,0,0,.162),h=t.len
   p.front(0,H/2,0,h,H,wall,M.STUCCO)
   p.box(0,.063,.021,h,.126,.041,wood,M.MAPLE,19)
   p.box(0,2.56,.021,h,.095,.042,wood,M.MAPLE,19)
   p.box(0,2.631,.018,h,.031,.038,0xc8a174,M.MAPLE,19)
   if(i===1){
    art(p.sub(.413*s,0),l,s===1?0:1)
    wallLight(p.sub(1.344*s,0),l)
    if(l&&s<0){
     const v=p.sub(-1.237*s,0)
     v.box(0,1.542,.051,.46,.762,.098,bronze,m)
     v.front(0,1.542,.102,.421,.692,0xddcdad,m)
     for(let j=0;j<4;j++){
      const y=1.759-.145*j
      sign(v,-.012,y,.111,.331,.072,['540','OFFICES','200   250','300   350'][j],seal,'Sans',631,3)
      v.front(0,y-.063,.105,.334,.008,maroon,m)
     }
    }
   }else if(i===3){
    if(s===1){
     elevator(p,l)
     office(p.sub(-1.805,0),l,'STAIR')
     wallLight(p.sub(1.78,0),l)
    }else{
     office(p.sub(-1.771,0),l,'OFFICE',true)
     wallLight(p.sub(-.794,0),l)
     art(p.sub(.019,0),l,3)
     wallLight(p.sub(.799,0),l)
     office(p.sub(1.799,0),l,'110')
    }
   }else if(i===5){
    art(p.sub(.044*s,0),l,s>0?2:4)
    office(p.sub(s*1.356,0),l,s===1?'120':'OFFICE',s>0)
    wallLight(p.sub(-s*1.447,0),l)
   }else if(i===7){
    if(s>0){office(p.sub(.151,0),l,'STAIR');wallLight(p.sub(-1.146,0),l)}
    else{
     const v=p.sub(.047,0)
     v.box(0,1.382,.077,1.471,1.144,.153,0x735a41,m)
     for(let j=0;j<5;j++)for(let k=0;k<3;k++){
      v.box(.478*(k-1),.975+.212*j,.141,.469,.203,.068,0xbaaa8d,m)
      if(l){
       v.box(.478*(k-1)-.011,1.011+.212*j,.176,.259,.015,.014,seal,m)
       v.disk(.478*(k-1)+.127,.929+.212*j,.179,.021,.019,stone,M.CHROME)
      }
     }
    }
   }else if(i===9)wallLight(p,l)
   q.b.quad(q.p(0,-.002,Z),q.p(s*W,-.002,Z),q.p(s*w,-.002,z),q.p(0,-.002,z),
    i===3||i===7?0xc8b79d:0x86817f,i===3||i===7?M.LIMESTONE:M.FABRIC,[0,1,0])
  }
 }
 q.box(0,H+.038,27.719,3.311,.076,22.682,0xdbd8ce,M.STUCCO,32)
 for(let d of [23.598,34.151]){
  q.flat(0,.001,d,1.646,d>31?3.146:4.58,0x897d73,M.FABRIC)
  if(l)for(let s of side)q.flat(s*.79,.002,d,.012,d>31?3.126:4.55,0x73685c,m)
 }
 for(let z of luminaires){
  q.box(0,H-.033,z,1.233,.082,.624,gray,m)
  q.box(0,H-.072,z,1.171,.029,.557,0xffeedb,M.GLOW)
  if(l)for(let j=-5;j<=5;j++)q.box(j*.101,H-.081,z,.007,.019,.557,white,m,32)
 }
 if(l){
  for(let i=-2;i<=2;i++)q.box(.624*i,H-.012,27.745,.016,.018,22.533,0xb2ab9c,m,32)
  for(let j=-18;j<=18;j++)q.box(.006,H-.013,27.745+.609*j,3.245,.017,.012,0xb2ab9c,m,32)
  for(let z of [19.083,26.331,35.569]){
   const p=q.sub(0,z)
   p.box(0,2.468,0,.491,.172,.061,white,m)
   p.box(0,2.636,0,.131,.187,.027,gray,m)
   for(let s of side)sign(p.sub(0,0,s<0?pi:0),0,2.47,.033,.428,.135,'EXIT',0x2c7551,'Sans',752,8)
  }
 }
}

// The apron is set out from the two rounded piers. Opposing arcs of
// mortar curve around the corners and meet in a field of tapered bricks.
function fans(){
 return pic('Court crossed brick fans',485,473,(g,w,h)=>{
  g.fillStyle='#894337';g.fillRect(0,0,w,h)
  const r=rng(16841)
  for(let side=0;side<2;side++){
   const origin=w*side
   for(let i=0;i<44;i++){
    const radius=9.6+i*16.971
    g.lineWidth=17.01
    g.beginPath();g.arc(origin,0,radius,pi*side/2,pi*(side+1)/2)
    g.strokeStyle=r.pick(['#58231638','#df965037','#c8947d27','#581c1d49','#ae635741'])
    g.stroke()
   }
  }
  for(let j=0;j<6700;j++){
   g.fillStyle=r.pick(['#ffffff0f','#ffddbb13','#1a14152a','#e8936121'])
   g.fillRect(r()*w,r()*h,1+r()*4,1+r()*3)
  }
  for(let side=0;side<2;side++)for(let i=0;i<44;i++){
   const u=i*16.971+1.114
   for(let k=0;k<2;k++){
    g.strokeStyle=k?'#ceb494':'#582e25';g.lineWidth=k?1.489:2.34
    g.beginPath();g.arc(w*side,0,u+.39*k,pi*side/2,pi*(side+1)/2);g.stroke()
   }
  }
 })
}
function forecourt(f,l){
 const c=0xa45545,lime=0xc8baa5
 f.flat(0,.006,.552,4.451,6.484,c,M.HERRINGBONE)
 f.flat(0,.003,3.142,4.515,1.226,0x975540,M.BRICKWALK)
 if(l)f.flat(0,.008,.987,4.452,4.401,white,M.SIGN,fans())
 f.flat(0,.004,-3.713,2.051,2.297,0x9b5345,M.BRICKWALK)
 for(let s of side){
  const x=(K+J)*.5
  f.flat(s*x,.001,1.179,4.211,4.982,0xb6ada2,M.CONCRETE)
  f.flat(s*6.995,.005,1.17,1.193,5.033,c,M.BRICKWALK)
  if(!l)continue
  const g=f.sub(s*7.154,.357)
  g.pole(0,0,.006,.327,.219,0xb3a67c,M.STONE,.356,16)
  g.pole(0,0,.314,.091,.362,lime,M.STONE,.363,16)
  g.pole(0,0,.399,.009,.315,0x594b43,M.SOIL,.303,16)
  strapLeaves(g,0,.398,0,.48,.724,0x63804e,rng(547+s))
  for(let j=-1;j<=1;j++){
   f.flat(s*x,.003,1.143+j*1.322,4.138,.013,0x948777,M.CONCRETE)
   f.flat(s*x+1.394*j,.004,1.16,.013,4.981,0x968a7d,M.CONCRETE)
  }
 }
 if(l){
  f.flat(0,.009,3.452,15.174,.327,0x88463b,M.BRICKWALK)
  f.flat(0,.008,3.698,15.174,.096,0x57312b,M.BRICKWALK)
  const q=f.sub(5.773,2.919)
  q.flat(0,.013,0,.609,.366,0x696863,m)
  for(let j=0;j<6;j++)q.flat(-.227+j*.092,.015,0,.063,.32,0x535552,m)
 }
}
function canopy(q,l){
 const v=q.sub(.072,-12.687)
 const n=16
 const point=(i,t)=>v.p(1.441*cos(i*TAU/n)*t,12.808-.776*t,1.798*sin(i*TAU/n)*t)
 v.pole(0,0,11.57,.459,1.571,0x88796b,m,1.468,14)
 for(let j=0;j<n;j++){
  q.b.quad(point(j,1),point(j+1,1),point(j+1,.027),point(j,.027),0x7c8894,M.GLASS,[.247*cos(j*TAU/n),.912,.322*sin(j*TAU/n)])
  q.b.tube(point(j,1),point(j,.021),.027,.027,bronze,m,6)
  q.b.tube(point(j,1),point(j+1,1),.053,.053,bronze,m,6)
 }
 v.pole(0,0,12.728,.088,.076,bronze,m)
 if(l)for(let i=0;i<2;i++){
  const u=v.sub(-.817-i*2.342,-5.853+i*.122)
  u.box(0,12.062,0,1.362,1.221,1.397,gray,m)
  u.box(0,12.691,0,1.495,.078,1.51,0xada99a,m)
  u.pole(0,0,12.731,.091,.459,seal,m,.444,11)
  for(let j=0;j<3;j++)u.pipe([.421,11.513,.191+j*.279],[2.737+i,11.661,.191+j*.279],.044,gray,m)
 }
}
function roof(q,l){
 const d=rear-front,r=rng(546777)
 q.flat(0,11.346,-d/2,12.824,d-.174,0xa49789,M.GRAVEL)
 q.flat(0,11.347,-d/2,15.173,d-2*R,0xb2a497,M.GRAVEL)
 for(let s of side){
  q.sub(7.415*s,-d*.5,s*pi/2).front(0,11.677,0,d-2*R,.745,0x9e8474,M.STUCCO)
  q.box(7.525*s,12.024,-d/2,.211,.094,d-2*R,maroon,m)
  for(let i=0;i<5;i++){
   const p=q.sub(s*4.131,-4.248-4.989*i)
   p.box(0,11.458,0,.949,.221,.837,gray,m)
   p.box(0,11.599,0,.847,.091,.797,i%2?white:0x908e85,M.GLASS)
  }
 }
 for(let i=0;i<8;i++){
  const a=r.b(.631,1.075),p=q.sub(2.835*i%9.142-3.594,-(i%2?16.884:19.165),.001)
  p.box(0,11.843,0,a,.964,.718,0xa79f93,m)
  p.box(0,12.358,0,a+.082,.067,.774,0xb6b7b2,m)
 }
 canopy(q,l)
}
export function court540(b,r,l){
 const f=new Frame(b,C,front,pi,.162)
 street(b,l)
 south(b,l)
 vestibule(b,l)
 forecourt(f,l)
 roof(f,l)
 for(let s of side)edge(f,l,s)
 rearCourt(b,l)
 tassoPaving(new Frame(b),l)
}
