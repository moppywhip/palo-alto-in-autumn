import {M,pi,max,min,round,ceil,tint} from './palette.js'
import {sign} from './atlas.js'
import {door,pane} from './millwork.js'

// The low west end of the building gains two floors as it climbs the
// courtyard, then turns twice before reaching the long Caltrain wing.
// Coordinates here are on the room grid, which runs parallel to Alma.
export const milk=0xf1e8da,white=0xf3ede2,ivory=0xece3d4,clay=0x935a49
export const basalt=0x453e3c,wheat=0xc9b393,linen=0xe2dacb,malt=0xab7853
export const bronzeS=0x42382e,pale=0xc6bcac,ecru=0xdcd1c1
const zinc=0x93908a,ironS=0x5a5650
const deck=.186,F=2.587,H=10.586
// x, depth limits of west facing room bays, total wing width, room count,
// first storey above an open breezeway, roof centre. Four bays per step.
const eastRuns=[
 [21.724,-41.991,-23.899,18.981,4,0,31.188],
 [23.359,-23.899,-8.921,18.916,4,0,32.842],
 [25.117,-8.921,7.632,18.888,4,0,34.55],
 [20.852,7.632,11.762,24.955,1,0,33.831],
 [20.852,11.762,18.816,24.955,2,1,33.831],
 [20.852,18.816,21.566,24.955,1,0,33.831],
 [20.852,21.566,28.83,18.186,2,0,29.97],
 [19.033,28.83,32.928,20.005,1,0,29.97],
 [19.033,32.928,44.04,18.093,3,0,28.078],
 [17.262,44.04,48.045,19.864,1,0,28.078],
 [17.262,48.045,59.348,18.083,3,0,26.291],
 [21.201,59.348,61.922,14.144,1,0,26.291],
 [27.089,61.922,63.891,8.256,1,0,30.852]
]
// At its north end, the ridge slides between wall offsets independently of
// the outer envelope. The northern return has balconies on its south side.
const northRuns=[[-2.963,11.203,-57.566,-40.615,4],[11.203,22.887,-59.194,-41.977,3],[22.887,26.422,-59.194,-41.977,1],[26.422,36.874,-60.286,-41.977,3],[36.874,39.563,-53.064,-41.977,1]]
const westRuns=[
 [-14.661,-70.11,-2.967,-61.598,2],[-16.793,-61.598,-2.967,-53.017,3],
 [-18.93,-53.017,-2.967,-44.392,3],[-15.031,-44.392,-2.967,-42.32,4],
 [-23.259,-42.32,-15.033,-33.895,3],[-25.76,-33.895,-15.033,-25.394,3],
 [-24.371,-25.394,-15.052,-23.269,2],[-30.004,-23.269,-19.645,-14.488,2],
 [-11.917,-25.394,5.34,-19.022,4],[-11.917,-19.022,7.034,-9.894,4],
 [-2.967,-27.773,5.34,-25.394,4],[-15.033,-42.32,-2.967,-25.394,4],
 [-15.052,-25.394,-11.917,-9.894,4],[-7.405,-72.562,-2.967,-70.11,2],
 [-3.156,-9.894,4.289,-.612,4]
]
const height=n=>deck+F*n+.052
const firebox=(f,x,y,z,w,h,l)=>{
 f.box(x,y+h*.5,z,w,h,1.067,0xc6bdb0,M.METAL)
 f.box(x,y+h+.057,z,w+.104,.119,1.18,linen,M.METAL)
 for(let j=0;j<(l?6:1);j++)f.front(x,y+(j+.7)*h/6,z+.541,w-.086,.047,ironS)
}
export function roomSolids(g,f){
 for(let [x,z,Z,w,n,b]of eastRuns){
  if(b)continue
  g.rect(f,x+w*.5,(z+Z)*.5,w,Z-z)
  if(Z<=59.348)g.rect(f,x-.503,(z+Z)*.5,1.148,Z-z)
 }
 for(let [x,X,z,Z]of northRuns){
  g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z)
  if(x<22)g.rect(f,(x+X)*.5,Z+.558,X-x,1.206)
 }
 for(let [x,z,X,Z]of westRuns){
  g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z)
  if(X===5.34||X===7.034)g.rect(f,X+.51,(z+Z)*.5,1.157,Z-z)
 }
 for(let [x,z]of [[21.265,12.1],[21.265,18.485],[45.41,12.1],[45.41,18.485]])g.rect(f,x,z,.46,.461)
 g.rect(f,45.733,20.872,6.171,1.517)
}
// A shallow box gutter separates the two tile slopes. The reception sky
// light uses the same pitch and sits on a raised curb over the open slot.
export function gull(f,w,d,y,l,rise=2.198,glass=false,slot=2.086,tile=clay){
 const roofW=w*.5,u=slot*.5,k=d*.5
 const ear=0x77604f
 for(let s of [-1,1]){
  let A=[s*roofW,y,0],B=[s*u,y+rise,0]
  f.beam(A,B,.198,d,tile,M.TILE)
  f.box(s*roofW,y-.136,0,.187,.343,d+.117,white,M.STUCCO)
  f.box(s*u,y+rise+.163,0,.173,.439,d+.097,ivory,M.STUCCO)
  if(l)for(let j=0;j<ceil(d/.213);j++){
   let z=d*((j+.5)/ceil(d/.213)-.5)
   let a=[A[0],y+.091,z],b=[B[0],B[1]+.093,z]
   f.beam(a,b,.055,.039,tint(tile,j%3===1?1.172:.871),M.TILE)
  }
 }
 for(let t of [-1,1]){
  let q=f.sub(0,k*t,t<0?pi:0)
  for(let s of [-1,1]){
   let a=q.p(s*roofW,y-.057,0),b=q.p(s*u,y-.057,0),c=q.p(s*u,y+rise+.139,0)
   q.b.tri(...(s>0?[b,a,c]:[a,b,c]),milk,M.STUCCO)
   q.beam([s*roofW,y+.023,.105],[s*u,y+rise+.134,.105],.268,.206,white,M.STUCCO)
  }
  q.box(0,y+rise*.5,.061,slot+.133,rise+.362,.154,white,M.STUCCO)
 }
 if(!glass){
  f.box(0,y+rise-.064,0,slot,.166,d,ear,M.ROOF)
  return
 }
 f.box(0,y+rise+.291,0,slot,.087,d,0xb7cbd7,M.GLASS)
 for(let j=0;j<=round(d/.921);j++)f.box(0,y+rise+.213,d*(j/round(d/.921)-.5),slot+.135,.155,.057,basalt,M.METAL)
 for(let x of [-u,0,u])f.box(x,y+rise+.147,0,.061,.124,d,basalt,M.METAL)
}
export function ironSeat(q,l,c=0xd4c7b9){
 const t=ironS
 q.box(0,.421,0,.519,.089,.489,c,M.FABRIC)
 for(let s of [-1,1]){
  q.box(.239*s,.479,-.219,.032,.929,.035,t,M.METAL)
  q.box(.241*s,.282,.199,.035,.559,.039,t,M.METAL)
  q.box(.241*s,.601,0,.032,.042,.477,t,M.METAL)
 }
 q.box(0,.938,-.219,.502,.041,.037,t,M.METAL)
 if(l>1)for(let i=-2;i<=2;i++)q.box(i*.074,.693,-.219,.018,.472,.024,t,M.METAL)
}
function balcony(q,w,j,l,i,pond=false){
 let solid=pond&&j===0,d=solid?1.303:1.152
 q.box(0,.016,d*.5,w+.052,.139,d+.102,linen,M.STUCCO)
 if(!l){
  q.box(0,.966,d,w,.047,.06,zinc,M.METAL)
  for(let k=0;k<9;k++)q.front(w*(k/9-.5),.522,d+.025,.052,.927,zinc,M.METAL)
  return
 }
 let c=solid?0x8b7f72:zinc
 q.box(0,.991,d,w,.058,.071,c,M.METAL)
 q.box(0,.159,d,w,.043,.061,c,M.METAL)
 let n=round(w/(solid?.865:l>1?.126:.214))
 for(let k=0;k<n;k++)q.box(w*(k/n-.5),.561,d,k%6===0||solid?.049:.019,.856,solid?.069:.022,c,M.METAL)
 if(solid)q.box(0,.481,d,w,.494,.067,ecru,M.STUCCO)
 if(j===3){
  q.box(0,2.369,.587,w+.089,.126,1.292,0xb2a596,M.STUCCO)
  q.box(0,2.317,1.192,w+.083,.159,.104,zinc,M.METAL)
  if(l>1)for(let t of [-1,0,1])q.box(t*w*.354,2.278,.652,.055,.085,1.273,ironS,M.METAL)
 }
 q.box(-w*.5,1.039,d*.496,.168,2.063,d*.994,milk,M.STUCCO)
 if(l>1){
  q.box(-w*.5,1.022,d*.452,.176,1.889,d*.849,0xb8aa97,M.CLAP)
  for(let z of [.143,d-.143])q.box(-w*.5,.989,z,.192,2.115,.076,milk,M.METAL)
  q.box(-w*.5-.058,.991,d*.49,.077,.045,d,white,M.PLANK)
  if(j<2&&(i%3!==2||solid)){
   for(let k of [-1,1])ironSeat(q.sub(k*.728,.565,k*.923,.08),j?1:2,j?0xcdbfae:0xaea89a)
   q.pole(0,.714,.057,.548,.022,ironS,M.METAL)
   q.pole(0,.714,.609,.037,.242,ironS,M.METAL,.241,10)
   q.pole(0,.714,.646,.013,.225,0x808d87,M.GLASS,.226,10)
  }
 }
}
function roomBay(f,w,n,h,l,bal,offset=0,first=0,pond=false){
 let bay=w/n
 for(let i=0;i<n;i++){
  let p=f.sub(bay*(i+.5-n*.5),0)
  for(let j=first;j<h;j++){
   let q=p.sub(0,.012,0,deck+F*j)
   let a=offset+i*11+j*7,k=(a%17+17)%17
   let screened=k<4||k===12,shade=k%3?0xc5beb0:0xb4a599
   let width=min(bay-.624,bal?2.36:2.063),bottom=bal?.098:.694,t=2.242
   q.box(0,(bottom+t)*.5,.041,width+.132,t-bottom+.125,.106,basalt,M.METAL,31)
   q.front(0,(bottom+t)*.5,.111,width,t-bottom,screened?shade:[0x657375,0x787e7a,0x748182,0x5f6e76][k%4],screened?M.BLINDS:M.WINDOW)
   if(l){
    q.box(0,(bottom+t)*.5,.135,.042,t-bottom,.063,basalt,M.METAL)
    q.box(0,bottom-.043,.124,width+.169,.074,.134,bal?basalt:linen,M.METAL)
    if(l>1&&!screened){
     let d=width*(k%5+1)*.042
     for(let s of [-1,1])q.front(s*(width-d)*.5,(bottom+t)*.5,.124,d,t-bottom-.011,shade,M.BLINDS)
    }
   }
   if(bal)balcony(q,bay,j,l,i,pond)
  }
 }
}
function end(p,w,n,l,entry=false){
 p.box(0,height(n)-.126,.053,w+.132,.237,.194,white,M.STUCCO)
 for(let j=0;j<n;j++){
  let q=p.sub(0,.017,0,deck+F*j)
  if(j===0&&entry){
   door(q,0,.018,1.924,2.312,bronzeS,l,'',true,M.WINDOW,false,.05)
   q.box(0,2.438,.56,2.993,.146,1.151,bronzeS,M.METAL)
   if(l)for(let s of [-1,1])q.box(s*1.232,1.81,.117,.124,.329,.172,milk,M.GLOW)
  }else{
   for(let s of [-1,1]){
    let x=s*w*.267
    q.box(x,1.395,.043,min(w*.24,1.823),1.452,.107,basalt,M.METAL)
    q.front(x,1.395,.107,min(w*.24-.092,1.746),1.362,0x748283,j===1?M.BLINDS:M.WINDOW)
    if(l)q.front(x,1.396,.123,.036,1.396,basalt,M.METAL)
   }
  }
 }
}
// The arrival nearest the tracks also serves as a lobby for this wing.
// An elevator and the guest-room passages meet the covered route here.
function liftLobby(f,x,z,Z,w,l){
 let X=x+w*.5,zc=(Z+z)*.5
 const wood=0x996747,port=0x544235,steel=0x98918a,light=0xffe5af
 for(let r of [-1,1]){
  let q=f.sub(X,r===1?Z:z,r===1?pi:0)
  q.box(0,1.342,0,w,2.655,.125,milk,M.STUCCO)
  q.box(0,.244,.084,w,.165,.076,port,M.PLANK)
  q.box(0,2.527,.086,w,.112,.102,wood,M.PLANK)
  q.flat(0,.174,1.193,w,.091,0x867265,M.TRAVERTINE)
  for(let i=0;i<4;i++){
   let u=(i-1.5)*w*.237
   if(i===0||i===3){
    pane(q,u,3.813,.328,2.376,3,basalt,M.WINDOW,l,.098,2.104,.05,[0x657675,0x728483][i/3])
    if(l)for(let s of [-1,1])q.front(u+s*1.546,1.213,.117,.663,1.739,ecru,M.BLINDS)
   }else if(r===-1){
    let p=q.sub(u,0)
    for(let s of [-1,1])pane(p,s*1.488,1.097,.329,2.364,1,port,M.BLINDS,l,.119,0,.042,0xcab79f)
    door(p,0,.163,1.842,2.392,port,l,'',true,M.WINDOW,true,.147)
    p.flat(0,.18,.68,2.347,.914,basalt,M.FABRIC)
    let t=i===1?'028 – 079':'001 – 027'
    p.box(1.237,1.613,.196,.848,.268,.088,port,M.METAL)
    sign(p,1.237,1.611,.251,.743,.137,t,white,'Sans',560,2)
   }
   let a=u+2.262
   if(r<0||i!==1){
    q.box(a,1.944,.122,.245,.513,.107,port,M.METAL)
    q.box(a,1.944,.201,.174,.417,.111,light,M.GLOW)
    if(l)for(let s of [-1,1])q.box(a,1.944+s*.182,.251,.198,.016,.027,steel,M.METAL)
   }
  }
  for(let i of [-1,1])q.box(i*(w*.5-.401),1.402,.342,.46,2.513,.461,basalt,M.SPLITFACE)
 }
 let p=f.sub(X,Z,pi)
 p.box(0,1.337,.124,6.963,2.344,.144,wood,M.PLANK)
 for(let s of [-1,1]){
  let u=1.398*s
  p.box(u,1.316,.216,1.697,2.319,.092,port,M.METAL)
  for(let k of [-1,1]){
   p.box(u+k*.381,1.268,.273,.747,2.194,.042,k===1?steel:0x9e998f,M.METAL)
   if(l)for(let j=0;j<4;j++)p.front(u+k*(.729-.012*j),1.292,.299,.008,2.106,tint(steel,1.284),M.METAL)
  }
  p.box(u,2.424,.267,.34,.097,.05,basalt,M.METAL)
  sign(p,u,2.421,.308,.061,.076,s>0?'1':'4',light,'Sans',650,1,true)
  p.box(u,.177,.328,1.644,.018,.141,steel,M.CHROME)
  if(l){
   p.box(u*1.762,1.576,.221,.146,.199,.062,port,M.METAL)
   sign(p,u*1.762,1.571,.259,.126,.112,'1',white)
  }
 }
 p.box(0,1.403,.232,.154,.405,.057,steel,M.CHROME)
 if(l){
  for(let i of [-1,1])p.disk(0,1.411+i*.059,.269,.026,.026,i>0?light:port,M.GLOW,10)
  p.box(0,1.989,.248,.137,.108,.048,0x8b332e,M.METAL)
  p.box(4.291,1.596,.088,.683,.489,.079,port,M.PLANK)
  sign(p,4.291,1.673,.141,.548,.087,'PALO ALTO',ivory,'Sans',630,7)
  sign(p,4.291,1.555,.141,.492,.077,'BUILDING',ivory,'Sans',570,9)
  p.box(-4.217,1.265,.117,.571,.809,.115,white,M.METAL)
  p.front(-4.217,1.269,.182,.485,.722,0x5c4842)
  p.front(-4.211,1.201,.193,.192,.486,0xa74131)
  p.front(-4.214,1.246,.204,.139,.133,white)
  p.front(-4.214,1.478,.196,.08,.063,0x95908a)
  p.box(-4.214,1.259,.214,.501,.732,.026,0x6b7979,M.GLASS)
 }
 for(let j=0;j<8;j++){
  let u=(j-3.5)*2.993
  f.box(X+u,2.559,zc,.085,.072,Z-z,port,M.PLANK)
  if(l&&j<7)for(let s of [-1,1]){
   f.pole(X+u+1.498,zc+s*1.69,2.529,.081,.148,port,M.METAL,.138,8)
   f.pole(X+u+1.498,zc+s*1.69,2.511,.021,.118,light,M.GLOW,.117,8)
  }
 }
 for(let s of [-1,1]){
  let q=f.sub(X+s*(w*.5-.872),zc,-pi*.5*s)
  q.box(0,2.446,0,2.967,.294,.079,port,M.PLANK)
  sign(q,0,2.445,.052,2.748,.169,'Palo Alto Building',ivory,'Sans',500,2,false,true)
  sign(q.sub(0,0,pi),0,2.445,.052,2.388,.163,s===1?'Parking':'Pool & Lobby',ivory,'Sans',520,2)
 }
}
// The Stanford Building lobby meets the water garden on the east
// return, just beyond the Sequoia and Oak meeting-room block.
function stanfordEntry(f,l){
 let q=f.sub(4.289,-5.252,-pi*.5)
 roomBay(q,9.283,2,4,l,false,-8,1)
 for(let s of [-1,1]){
  pane(q,2.731*s,3.091,.281,2.391,3,bronzeS,M.WINDOW,l,.055,2.098,.054,0x777a74)
  q.box(s*1.127,1.833,.141,.129,.373,.121,0xffe0aa,M.GLOW)
 }
 door(q,0,.164,2.023,2.451,bronzeS,l,'',true,M.WINDOW,true,.099)
 q.box(0,2.648,.762,5.693,.151,1.679,basalt,M.METAL)
 q.box(0,2.589,1.568,5.711,.344,.097,white,M.STUCCO)
 sign(q,0,2.589,1.631,2.497,.201,'Stanford Building',basalt,'Sans',540,1,false,true)
 q.flat(0,.183,.661,2.431,1.091,0x524942,M.FABRIC)
 if(l)for(let i=-1;i<=1;i++)q.pole(i*1.553,.656,2.526,.067,.085,0xffe1ac,M.GLOW,.082,8)
}
export function roomWings(f,l){
 for(let [x,z,Z,w,n,b,cx]of eastRuns){
  let y=deck+F*b,h=H-y
  f.box(x+w*.5,h*.5+y-.088,(z+Z)*.5,w,h+.177,Z-z,ivory,M.STUCCO)
  if(Z<=59.348){
   roomBay(f.sub(x,(z+Z)*.5,pi*.5),Z-z,n,4,l,true,round(z),b,true)
   roomBay(f.sub(x+w,(z+Z)*.5,-pi*.5),Z-z,n,4,l,false,round(Z),b)
  }
  if(b)liftLobby(f,x,z,Z,w,l)
 }
 for(let [x,z,Z]of [[31.188,-41.99,-23.878],[32.842,-23.876,-8.903],[34.55,-8.9,7.656],[33.831,7.656,21.534],[29.97,21.562,32.945],[28.078,32.949,48.043],[26.291,48.042,59.334]])gull(f.sub(x,(z+Z)*.5),10.04,Z-z,H+.28,l)
 for(let z of [-48.172,-16.333,.254,32.976,51.413]){
  let x=z< -38?38.371:z<0?39.734:z<18?41.553:z<43?34.496:32.951
  firebox(f,x,H,z,1.118,.978,l)
 }
 end(f.sub(31.191,63.891),8.256,4,l,true)
 end(f.sub(39.539,21.566),12.354,4,l)
 for(let [x,X,z,Z,n]of northRuns){
  f.box((x+X)*.5,H*.5,(z+Z)*.5,X-x,H,Z-z,milk,M.STUCCO)
  if(X-x>3)roomBay(f.sub((x+X)*.5,z,pi),X-x,n,4,l,false,round(z))
  if(x<22)roomBay(f.sub((x+X)*.5,Z),X-x,n,4,l,true,round(Z),0,true)
 }
 gull(f.sub(4.105,-49.112,pi*.5),10.036,14.448,H+.294,l)
 gull(f.sub(23.916,-50.877,pi*.5),10.038,25.446,H+.274,l)
 end(f.sub(39.564,-48.152,-pi*.5),9.813,4,l,true)
 for(let [x,z,X,Z,n]of westRuns){
  f.box((x+X)*.5,height(n)*.5,(z+Z)*.5,X-x,height(n),Z-z,ecru,M.STUCCO)
  let count=max(1,round((Z-z)/4.103))
  if(Z-z>3.2&&x<-14.018)roomBay(f.sub(x,(Z+z)*.5,pi*.5),Z-z,count,n,l,false,round(z*.24))
  if(X>5)roomBay(f.sub(X,(Z+z)*.5,-pi*.5),Z-z,count,n,l,true,round(Z*.819),0,true)
  if(X===-2.967&&z>-44.401)roomBay(f.sub(X,(Z+z)*.5,-pi*.5),Z-z,count,n,l,true,round(Z*.831),0,true)
 }
 for(let [x,z,Z,n,w]of [[-9.022,-59.221,-42.414,4,9.613],[-8.77,-42.323,-25.461,4,10.013],[-8.612,-25.384,-9.883,4,9.921],[.326,-27.733,-9.895,4,8.659],[.493,-9.88,-.649,4,7.487],[-11.013,-70.084,-61.577,2,6.448],[-19.034,-42.344,-25.417,3,7.614],[-24.748,-23.242,-14.524,2,8.933]])gull(f.sub(x,(z+Z)*.5),w,Z-z,height(n)+.192,l,w*.217)
 end(f.sub(-24.807,-14.488),10.351,2,l,true)
 end(f.sub(-10.663,-70.101,pi),7.203,2,l)
 stanfordEntry(f,l)
 for(let [x,z]of [[-13.44,-51.611],[-13.438,-37.219],[4.691,-22.01]])firebox(f,x,H,z,.866,.778,l)
}
// The east roof survey includes the short raised plant room separately.
export function roofTower(f,l){
 let q=f.sub(36.867,-25.779,-pi*.5)
 q.box(0,11.076,0,3.787,1.189,7.629,0xc5bfb1,M.STUCCO)
 q.box(0,11.661,0,3.963,.153,7.815,white,M.METAL)
 for(let t of [-1,1]){
  let p=q.sub(0,t*3.84,t<0?pi:0)
  p.box(0,11.044,0,1.774,.591,.097,zinc,M.METAL)
  if(l)for(let j=0;j<6;j++)p.box(0,10.856+j*.074,.083,1.643,.036,.074,basalt,M.METAL)
 }
}
