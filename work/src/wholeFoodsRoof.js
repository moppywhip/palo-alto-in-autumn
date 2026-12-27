// Existing canopy, barrel at Homer and shallower ridged roof toward
// Forest. The profile below is measured in world coordinates from 3DEP.
// Skin and inner deck are separate so players see the rafters from below.
import {M,pi,sin,cos,min,max,mix,abs,atan2,hypot,round,tint} from './palette.js'
import {wholeLevel,storeEdge,homerEntrance,emersonEntrance} from './wholeFoodsPlan.js'
const chalk=0xddd9cc,steel=0xbcbab1,truss=0x756454,iron=0x483e35,
      zinc=0xa9aca7,red=0x98432f,deck=0xdfdace,dark=0x54514c
const jointZ=390.642,archZ=413.61-3.582,archX=-9.147-3.908
const lip=emersonEntrance+3.441
const oldZ=[390.642,391.505,392.512,393.639,395.134,396.876,398.448,400.266,402.079,403.894,405.226,406.765,408.276,409.409,archZ,411.214,412.271,413.553]
const oldY=[5.74,6.012,6.449,7.072,7.674,7.967,8.223,8.467,8.537,8.491,8.37,8.138,7.953,7.846,7.46,6.832,6.514,6.172]
const northX=[-41.018,-30.212,-28.766,-20.162,-12.999,-9.197]
const northY=[4.817,5.112,5.115,6.927,5.282,4.868]
function at(x,knots,Y){
 for(let i=1;i<knots.length;i++)if(x<knots[i])return mix(Y[i-1],Y[i],max(0,(x-knots[i-1])/(knots[i]-knots[i-1])))
 return Y.at(-1)
}
function height(x,z){
 const y=at(z,oldZ,oldY),u=min(1,max(0,(x+40.123)/4.31)),v=min(1,max(0,(-x-11.289)/4.15))
 return mix(x< -27?6.021:6.307,y,min(u,v))-wholeLevel
}
const ridge=x=>at(x,northX,northY)-wholeLevel
function top(q,x,z,X,Z,rise,glass=false){
 const v=(a,b,h)=>q.p(a,rise(a,b)-h,b)
 const A=h=>v(x,z,h),B=h=>v(x,Z,h),C=h=>v(X,Z,h),D=h=>v(X,z,h)
 if(glass)q.b.quad(A(.05),B(.05),C(.05),D(.05),0x75ff78,78)
 else{
  q.b.quad(A(0),B(0),C(0),D(0),0xaba99d,M.ROOF)
  q.b.quad(D(.158),C(.158),B(.158),A(.158),deck,M.PLANK)
 }
}
function web(q,x,z,X,Z,rise,base,c=chalk){
 const a=rise(x,z),b=rise(X,Z)
 q.b.quad(q.p(x,base,z),q.p(X,base,Z),q.p(X,b,Z),q.p(x,a,z),c,M.STUCCO)
}
function factory(q,l){
 const z0=352.898,z1=jointZ,open=emersonEntrance-3.441
 // Continuous diffusing roof light beside the lower service roof.
 for(let j=0;j<northX.length-1;j++){
  const x=northX[j],X=northX[j+1],Z=j===4?open:z1
  top(q,x,z0,X,Z,ridge,j===1)
  web(q,x,Z,X,Z,ridge,4.041)
  web(q,x,z0,X,z0,ridge,4.13)
  if(j===1){
   for(let U of [x,X])q.box(U,4.761,(Z+z0)/2,.115,.483,Z-z0,steel,M.METAL)
   for(let t=z0;t<Z;t+=1.328)q.box((x+X)*.5,4.889,t,X-x,.089,.064,0xc6bda1,M.METAL)
  }
 }
 q.box(-20.171,6.773,(z0+z1)/2,.281,.105,z1-z0,steel,M.METAL)
 for(let x of [-29.976,-28.769]){
  q.box(x,4.418,371.785,.127,.41,37.504,truss,M.METAL)
  q.box(x,4.215,371.785,.292,.061,37.489,iron,M.METAL)
 }
 for(let z=354.223;z<z1;z+=5.937){
  // Straight tie, double angle struts and open king-post.
  q.box(-35.584,4.194,z,10.81,.239,.217,truss,M.METAL)
  q.box(-19.021,4.079,z,19.548,.106,.179,truss,M.METAL)
  q.box(-19.023,4.014,z,19.566,.053,.216,iron,M.METAL)
  const points=[-28.87,-26.652,-24.382,-22.29,-20.162,-17.593,-14.914,-12.143,-9.21]
  const p=x=>[x,ridge(x)-.256,z]
  for(let j=1;j<points.length;j++){
   let X=points[j],x=points[j-1]
   q.beam(p(x),p(X),.178,.194,truss,M.METAL)
   if(!l)continue
   const a=(j<=4)?X:x,b=(j<=4)?x:X
   q.beam([b,4.104,z],p(a),.079,.096,truss,M.METAL)
   q.box(X,(4.074+p(X)[1])*.5,z,.063,p(X)[1]-4.074,.078,truss,M.METAL)
   q.box(X,4.103,z,.203,.2,.204,0x65564a,M.METAL)
  }
 }
 if(l)for(let x=-28.27;x< -9.3;x+=1.452){
  const end=x>archX?open:z1
  q.box(x,ridge(x)-.205,(end+z0)/2,.097,.094,end-z0,0xbeb4a2,M.PLANK)
 }
}
function greatHall(q,l){
 // The two openings interrupt otherwise continuous hipped roof strips.
 const xs=[-41.021,-40.124,-35.811,homerEntrance-2.849,homerEntrance+2.849,-15.441,archX,-11.289,-9.209]
 for(let i=0;i<xs.length-1;i++){
  const x=xs[i],X=xs[i+1]
  for(let j=0;j<oldZ.length-1;j++){
   const z=oldZ[j],Z=oldZ[j+1]
   if(z>=archZ&&i===3)continue
   if(Z<=lip&&i>=6)continue
   top(q,x,z,X,Z,height)
  }
  if(i<6)web(q,x,jointZ-.046,X,jointZ-.046,height,4.066)
  if(i!==3)web(q,x,oldZ.at(-1),X,oldZ.at(-1),height,5.183)
 }
 // Open ridges under both barrel-vaulted entrances.
 for(let x of [homerEntrance-2.849,homerEntrance+2.849]){
  web(q,x,archZ,x,413.512,()=>6.709,5.212)
  q.box(x,5.193,411.78,.136,.54,3.53,truss,M.METAL)
 }
 for(let z of [emersonEntrance-3.441,lip]){
  web(q,archX,z,-9.182,z,()=>6.776,4.31)
  q.box(-11.197,4.601,z,4.031,.344,.172,truss,M.METAL)
 }
 web(q,archX,emersonEntrance-3.441,archX,lip,()=>6.713,4.557)
 web(q,homerEntrance-2.849,archZ,homerEntrance+2.849,archZ,()=>7.341,5.675)
 q.box(-25.151,4.161,jointZ,31.764,.362,.243,truss,M.METAL)
 q.box(-25.151,3.949,jointZ,31.789,.094,.356,iron,M.METAL)
 // Bowstring trusses across the bright main room, following the rise of
 // the ceiling. A suspended walkway for wiring runs along the west bay.
 for(let x of [-39.034,-35.943,-31.608,-25.571,-20.065,-14.519,-11.12]){
  const z0=x>archX?lip:jointZ,z1=413.561,lo=x< -37||x> -14
  const y=lo?4.355:4.633
  q.box(x,y,(z0+z1)/2,.163,.196,z1-z0,truss,M.METAL)
  q.box(x,y-.118,(z0+z1)/2,.227,.053,z1-z0,iron,M.METAL)
  const p=z=>[x,height(x,z)-.251,z]
  let A=p(z0)
  for(let j=1;j<oldZ.length;j++){
   const z=oldZ[j]
   if(z<=z0)continue
   const B=p(z)
   q.beam(A,B,.178,.191,truss,M.METAL)
   if(l&&j%2===0){
    const c=oldZ[j-1],C=p(c)
    q.beam([x,y+.055,c],C,.066,.069,truss,M.METAL)
    q.beam(C,[x,y+.048,z],.081,.112,truss,M.METAL)
    q.beam([x,y+.048,max(z0,oldZ[j-2])],C,.081,.112,truss,M.METAL)
    q.box(x,y+.094,z,.182,.24,.246,0x5a4d41,M.METAL)
    if(l===2)for(let s of [-1,1])q.pipe([x-.102,y+.144,z+s*.081],[x+.102,y+.144,z+s*.081],.019,steel,M.METAL,.019,5)
   }
   A=B
  }
 }
 if(l){
  for(let j=1;j<oldZ.length-1;j++){
   const z=oldZ[j]
   for(let [x,X]of [[-40.761,-35.811],[-35.811,z<archZ? -15.441:homerEntrance-2.849],
     [homerEntrance+2.849,-15.441],[-15.441,-11.286],[-11.286,-9.267]]){
    if((z<archZ&&x===homerEntrance+2.849)||(z<lip&&x>=-15.441))continue
    q.beam([x,height(x,z)-.19,z],[X,height(X,z)-.19,z],.102,.098,0xbfb4a2,M.PLANK)
   }
  }
 }
}

function lights(q,l){
 const enamel=0xd6d3c5,white=0xffefcf,chain=0x655e51
 // Track-mounted broad fluorescent strips in the lower market hall.
 for(let i=0;i<9;i++){
  const x=-38.524+i*3.319,z0=354.74,z1=387.139,y=3.695
  q.box(x,y+.143,(z0+z1)/2,.095,.114,z1-z0,zinc,M.METAL)
  for(let j=0;j<8;j++){
   const z=356.582+j*4.011
   q.box(x,y+.063,z,.392,.096,3.465,enamel,M.METAL)
   q.box(x,y+.007,z,.337,.033,3.353,0xfff7e5,M.GLOW)
   if(!l)continue
   q.pole(x,z,y+.164,max(.28,ridge(x)-y-.284),.012,chain,M.METAL,.012,5)
   for(let s of [-1,1])q.box(x+s*.063,y-.013,z,.011,.018,3.38,0xdedbd0,M.METAL)
  }
 }
 // Swaged metal reflectors in the vaulted room. Slim hanging cords go
 // up to the roof deck. The glass diffusers are visible from below.
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  const x=-38.129+i*4.369,z=393.098+j*4.308
  const top=height(x,z),y=4.014+.206*sin(pi*j/4)
  q.pole(x,z,y+.346,top-y-.447,.016,chain,M.METAL,.016,5)
  q.pole(x,z,y+.229,.191,.103,0x948e81,M.METAL,.087,7)
  q.pole(x,z,y+.036,.237,.323,enamel,M.METAL,.09,l?16:7)
  q.pole(x,z,y,.039,.342,zinc,M.METAL,.343,l?16:7)
  q.pole(x,z,y-.017,.024,.308,white,M.GLOW,.321,l?16:8)
  if(l)q.ball(x,y-.026,z,.122,white,M.GLOW,.087,.122,7)
 }
 if(!l)return
 // Spun ductwork and safety red fire mains.
 for(let [x,y,r]of [[-36.817,4.834,.25],[-23.152,5.521,.334],[-16.843,5.479,.302]]){
  q.pipe([x,y,391.986],[x,y,411.674],r,zinc,M.METAL,r,14)
  for(let i=0;i<10;i++){
   const z=392.462+2.047*i
   q.pipe([x,y,z],[x,y,z+.048],r+.029,steel,M.METAL,r+.029,14)
   for(let s of [-1,1])q.pole(x+s*r,z,y,max(.189,height(x,z)-y-.078),.01,iron,M.METAL,.012,5)
   if(i%2)continue
   q.box(x,y-.968*r,z+.262,.243,.087,.378,steel,M.METAL)
   if(l>1)for(let k=-3;k<=3;k++)q.box(x+k*.028,y-.965*r-.05,z+.266,.013,.019,.324,iron,M.METAL)
  }
 }
 for(let x of [-27.174,-20.031,-13.026]){
  q.pipe([x,3.933,353.113],[x,3.933,390.509],.033,red,M.METAL)
  q.pipe([x,3.933,390.417],[x,4.347,391.723],.033,red,M.METAL)
  q.pipe([x,4.347,391.716],[x,4.347,412.952],.033,red,M.METAL)
  if(l>1)for(let z=355.1;z<=412.38;z+=3.949){
   const y=z>391?4.332:3.909
   q.pole(x,z,y-.12,.126,.021,red,M.METAL)
   q.pole(x,z,y-.131,.029,.042,zinc,M.METAL,.028,6)
  }
 }
}
function plant(q,l){
 // Sheet-metal ventilator running across the lower roof.
 const z=388.461,r=1.714,u=-35.709,X=-26.873,y=5.017,n=13
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n,p=(x,t)=>q.p(x,y+sin(t)*r,z+cos(t)*r)
  q.b.quad(p(u,a),p(X,a),p(X,b),p(u,b),steel,M.METAL)
  for(let x of [u,X])q.b.tri(q.p(x,y-.113,z),p(x,a),p(x,b),steel,M.METAL)
 }
 for(let [x,z,h,w,d]of [[-37.972,395.096,7.131,2.105,6.646],[-24.185,383.654,7.922,2.28,1.201],
  [-36.94,376.813,5.783,2.442,3.911],[-33.283,356.16,5.871,3.104,3.911],
  [-37.45,364.47,5.653,3.114,2.441],[-35.638,384.032,5.907,3.284,3.711]]){
  const b=height(x,z)
  const bottom=x<-30&&z<jointZ?4.82:z>jointZ?b-.194:ridge(x)-.136
  if(h-bottom<.056)continue
  q.box(x,(bottom+h)/2,z,w,h-bottom,d,0x92938a,M.METAL)
  q.box(x,h+.071,z,w+.119,.142,d+.094,zinc,M.METAL)
  if(l)for(let s of [-1,1]){
   q.pole(x,z+s*d*.246,h+.133,.029,min(w,d)*.177,0x494f4a,M.METAL,.175*min(w,d),10)
   q.box(x+s*w*.495,h-.249,z,.077,.369,d*.624,dark,M.METAL)
  }
 }
}
export function storeRoof(q,l){
 factory(q,l)
 greatHall(q,l)
 lights(q,l)
 plant(q,l)
}
