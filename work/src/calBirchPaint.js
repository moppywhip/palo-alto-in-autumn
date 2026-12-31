// Two unusually high storefronts under the same very low slab. The paint
// store continues past the central pier to a third, half-covered window.
import {seatPlan,east as seating} from './calBirchSeats.js'
import {M,pi,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {planter} from './wildGreens.js'
import {ring} from './willowApproachCraft.js'
import {cal,polishWest as x,polishEast as X} from './calBirchPlan.js'
import {dark,metal,paper,blade,conduit,edge,panel,room,sash,serviceDoor,site,ventilator} from './calBirchJoinery.js'
const grey=0xada598,wall=0xe6ddca,sill=.495,frame=0xa5a6a2
const street=-13.519,z=-13.983,porch=-12.337,step=-35.79,back=-45.592
const front=4.21,rise=5.614,h=3.784,maize=0xf1c670,wine=0x722439,red=0xb02f2c
const pots=[[35.944,-13.43,1.421],[36.656,-13.171,1.285],[45.733,-13.357,1.756]]
const outline=[x,street,31.829,street,31.829,z,36.296,z,36.296,street,36.798,street,
 36.798,z,39.531,z,39.531,street,40.016,street,40.016,z,45.279,z,45.279,street,
 X,street,X,back,x,back]
function walls(g,f){
 seatPlan(cal(null),0,g,seating)
 g.poly(ring(f,outline))
 for(let [x,z,s]of pots)g.post(f,x,z,.119*s)
}
const polishColors=[0x852035,0xb24b47,0xf3ab9b,0xc18e8f,0x824264,0x72484a,0xe1a383,0x605076,0x8d6e86]
function nailRoom(q,l){
 room(q,l,31.721,36.372,h,7.092,0xbba690,0xb2a39b,M.TERRAZZO)
 if(!l)return
 const r=rng(364)
 const p=q.sub(31.937,-3.262,-pi/2)
 p.box(0,1.421,0,3.903,2.188,.108,0xc9ab8e,M.MAPLE)
 for(let i=0;i<6;i++){
  const y=.592+i*.299
  p.box(0,y,.083,3.741,.036,.218,paper,M.MAPLE)
  for(let j=0;j<22;j++){
   const u=(j-10.5)*.158
   p.front(u,y+.079,.183,.105,.106,polishColors[(j+3*i)%9],M.GLAZE)
   if(l===2)p.front(u,y+.164,.18,.051,.072,r.pick([dark,dark,metal]),M.MATTE)
  }
 }
 for(let i=0;i<3;i++){
  const t=q.sub(35.534,-1.55-i*1.796,pi/2-.204)
  t.box(0,.387,0,.772,.482,.698,0x8e6c54,M.VERTICAL_SIDING)
  t.box(0,.518,-.047,.824,.203,.819,0xc4a48c,M.FABRIC)
  t.box(0,.996,-.321,.764,.966,.213,0x825849,M.FABRIC)
  t.ball(0,1.43,-.242,.379,0xbe8c71,M.FABRIC,.152,.117,7)
  for(let s of [-1,1])t.box(s*.427,.749,.021,.126,.132,.638,0xa97c5b,M.MAPLE)
  t.pole(0,.612,.161,.289,.284,paper,M.GLAZE,.32,10)
  t.pole(0,.612,.446,.021,.263,0x949f9b,M.GLAZE,.29,10)
 }
 for(let u of [32.992,34.867]){
  q.pole(u,-2.584,2.632,1.169,.014,metal,M.METAL)
  q.pole(u,-2.584,2.429,.224,.224,0xffdfa8,M.GLOW,.142,9)
 }
 q.box(32.657,.599,-1.011,1.279,.863,.586,0xbca080,M.VERTICAL_SIDING)
 q.box(32.657,1.041,-1.003,1.407,.063,.619,0xe0cabe,M.STONE)
}
function paintSamples(){
 return pic('cal 360 wall chips',390,155,(g,w,h)=>{
  g.fillStyle='#373435';g.fillRect(0,0,w,h)
  for(let i=0;i<39;i++)for(let j=0;j<8;j++){
   const sat=i<4?4:35+(i%3)*8,t=87-j*7
   g.fillStyle='hsl('+((i-4)*9.86)+','+sat+'%,'+t+'%)'
   g.fillRect(2+i*9.92,2+j*19.071,9.02,17.223)
  }
 })
}
function paintRoom(q,l){
 room(q,l,36.731,45.364,h,8.493,0xe2d4c2,0xa69c8c,M.CONCRETE)
 if(!l)return
 // Display the chip wall obliquely. Its sample cards turn into a solid
 // gradient at street distance and individual columns in a close view.
 for(let [x,z,a,W]of [[39.871,-6.114,.048,5.417],[36.914,-3.51,-pi/2,3.731]]){
  const f=q.sub(x,z,a)
  f.box(0,1.616,0,W+.168,2.099,.254,0x3b3934,M.METAL)
  sign(f,0,1.585,.132,W,1.853,paintSamples())
  f.box(0,.514,.177,W+.132,.616,.703,0xbfb2a1,M.PLANK)
 }
 for(let i=0;i<3;i++){
  const u=38.451+i*2.427
  q.box(u,3.563,-3.741,.202,.059,4.287,0xffedd0,M.GLOW)
  for(let z of [-1.824,-5.679])q.pole(u,z,3.584,.249,.017,metal,M.METAL)
 }
 q.box(43.68,.665,-3.022,2.996,1.006,.702,0xa37144,M.STRIP_OAK)
 q.box(43.68,1.168,-3.022,3.124,.087,.792,0x846d5e,M.STONE)
 for(let [u,v,w,n]of [[38.115,-1.346,2.141,7],[43.649,-4.946,2.236,7]]){
  const r=rng(3054*u)
  for(let j=0;j<3;j++){
   const y=.335+.469*j
   q.box(u,y,v,w,.074,.591,grey,M.METAL)
   for(let i=0;i<n;i++){
    const t=q.sub(u+(i-(n-1)*.5)*.266,v+.107,.02*(i%2),y+.037)
    const color=r.pick([0xcdb4a4,0x935950,0xab3529,0x426e7f,0xe3ce87])
    if(l===2&&v>-3){
     t.pole(0,0,.001,.302,.111,paper,M.METAL,.12,9)
     t.pole(0,0,.041,.151,.114,color,M.MATTE,.118,9,false)
     t.pole(0,0,.282,.032,.124,metal,M.METAL,.127,9)
    }else{
     t.front(0,.158,.104,.238,.306,paper,M.METAL)
     t.front(0,.16,.107,.227,.174,color)
    }
   }
  }
  for(let j of [-1,1])q.box(u+j*(w/2-.053),.726,v,.068,1.144,.572,grey,M.METAL)
 }
}
function draw(b,r,l){
 seatPlan(cal(b),l,null,seating)
 const f=cal(b),q=f.sub(0,z),cap=f.sub(0,porch),width=X-x,u=(x+X)/2
 for(let [a,A,y] of [[back,step,rise],[step,porch,front]]){
  edge(f,X,A===porch?street:A,X,a,.023,y,0xd6c6b1)
  edge(f,x,a,x,A===porch?street:A,.023,y,0xbfae94)
  f.flat(u,y,(a+A)/2,width,A-a,0xb5aa98,M.GRAVEL)
 }
 edge(f,X,porch,X,street,h,front,wall)
 edge(f,x,street,x,porch,h,front,wall)
 edge(f,X,back,x,back,.024,rise,0xb6a68e)
 panel(f,x,X,front,rise,step,0xaba18f,M.STUCCO)
 panel(f,x,X,h,front,porch,wall)
 cap.box(u,4.21,-.05,width+.008,.063,.119,0xb2a890,M.TIN,31)
 f.box(u,h+.041,(z+porch)/2,width,.082,porch-z,wall,M.STUCCO,32)
 const rear=f.sub(X,back,pi)
 for(let x of [1.141,12.232])serviceDoor(rear,l,x,.135,1.102,2.341,0x7e7060,true)
 rear.box(5.733,1.679,.041,4.137,3.223,.142,0x665446,M.METAL,29)
 rear.front(5.733,1.65,.122,3.967,3.105,0xa69b86,M.FLUTED_METAL)
 conduit(rear,l,9.346,.819,4.127)
 for(let t of [1.827,4.854,7.925,11.292]){
  rear.front(t,4.423,.008,2.207,1.141,0x665c4c,M.METAL)
  for(let s of [-1,1])rear.front(t+.529*s,4.422,.012,.974,.996,0x8b8781,M.WINDOW)
 }
 for(let [x,z] of [[34.468,-33.109],[36.452,-30.867],[37.737,-27.762],[35.816,-25.715]])ventilator(f,l,x,front,z,1.307,1.273,.987)
 f.box(40.413,4.546,-28.823,5.58,.608,.471,0x958d80,M.TIN,31)
 for(let [a,A]of [[x,31.829],[36.296,36.798],[39.531,40.016],[45.279,X]]){
  const mask=(a===x?5:A===X?9:13)
  q.box((a+A)/2,1.926,.213,A-a,3.795,.516,wall,M.STUCCO,mask)
 }
 nailRoom(q,l)
 paintRoom(q,l)
 const opt={head:h-.006,transom:2.344,sill,frame,width:.054,fill:wall}
 sash(q,l,[31.835,33.566,34.604,36.289],{...opt,doors:[1],num:364,frame:0xa19788,fill:0xe4c8bc,sill:.284})
 sash(q,l,[36.822,38.174,39.505],opt)
 sash(q,l,[40.036,40.968,43.127,45.263],{...opt,doors:[0],num:360,sill:.53})
 panel(q,40.985,45.162,.569,1.542,.092,0xbab0a6,M.MATTE)
 sign(q,42.239,1.097,.101,2.363,.309,'Benjamin Moore',paper,'Sans',600,0)
 for(let [x,label]of [[44.146,'COLOR'],[44.154,'STUDIO']])sign(q,x,label==='COLOR'?1.133:.94,.105,.79,.171,label,paper,'Sans',600,2)
 // Position each name on the deep lip of the shared projecting canopy.
 blade(cap,l,34.088,4.098,.061,1.891,.218,'NAIL SPA',wine,'Sans',true,700,2)
 sign(cap,34.091,3.833,.056,1.317,.098,'LA JOLIE',0x713d36,'Serif',600,5)
 cap.box(40.179,3.994,.084,3.992,.523,.171,0x7e3930,M.METAL,61)
 cap.front(39.902,3.996,.177,3.438,.489,red,M.MATTE)
 cap.front(41.896,3.996,.178,.55,.495,paper)
 sign(cap,39.187,4.121,.181,1.982,.202,'Benjamin Moore',paper,'Sans',650,0)
 sign(cap,39.627,3.889,.181,2.997,.227,'California Paint Company',maize,'Sans',700,0,false,true)
 sign(cap,41.896,4.008,.185,.489,.166,'360',dark,'Sans',650)
 for(let [x,z,s]of pots)planter(f.sub(x,z,0,.14),0x66816c,l,rng(x*118),s)
 if(l){
  q.front(35.417,2.176,.071,1.427,.128,wine)
  sign(q,35.417,2.18,.076,1.299,.124,'APPOINTMENTS',paper)
  q.front(34.029,.239,.137,1.011,.077,0x896b58,M.METAL)
  for(let z of [-1.36,-.281])for(let x of [34.018,38.66,43.434])cap.pole(x,z,3.728,.066,.086,0xffdcac,M.GLOW,.089,8)
 }
}
export const paint=site(59420,draw,walls)
