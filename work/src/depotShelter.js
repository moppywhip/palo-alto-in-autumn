// Waiting shelter along Alma. The raised capitals are made of metal
// strips so their depth and shadows are visible from the side.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,abs,max,min,ceil,mix,rng,tint} from './palette.js'
import {seatRow} from './benches.js'
import {bench} from './props.js'
import {depotBin} from './depotFixtures.js'
import {pic,textFit,sign} from './atlas.js'
import {platformY} from './stationPlan.js'
import {buildPatch} from './pathPaving.js'
const ivory=0xf3e1c5,sand=0xd5c4a5,lime=0xe2d2b5,earth=0xb4a48e,red=0xaa5342
const nickel=0xb3b3ac,bronze=0x645247,gray=0x818582,white=0xfff9e8,iron=0x3b433f
const lamp=0xffcd85,glazing=0x71908d,teak=0x654637
const middle=-64.214,street=-197.746,walk=-202.297
const length=17.198,width=street-walk,back=width*.5
const cabin=b=>new Frame(b,walk+back,middle,pi/2,platformY)
const sill=-200.588
buildPatch([[sill,platformY,middle-length*.5],[street,platformY,middle-length*.5],
 [street,platformY,middle+length*.5],[sill,platformY,middle+length*.5]],
 'Waiting shelter',0xbcb4a1,M.CONCRETE,9)
const panelW=3.579
export function stationType(f,y,z,scale,l){
 const text='PALO ALTO',spacing=.83*scale
 const point=(x,y)=>[x*scale,y*scale,z+.039]
 for(let i=0;i<text.length;i++){
  const q=f.sub((i-4)*spacing,0,0,y)
  const draw=(a,b,c,d)=>q.beam(point(a,b),point(c,d),.068*scale,.063,nickel,M.METAL)
  const curve=(x,y,r,t,a,b)=>{
   let n=ceil((b-a)*(l===2?4.8:2.65))
   for(let j=0;j<n;j++){
    const g=mix(a,b,j/n),h=mix(a,b,(j+1)/n)
    draw(x+cos(g)*r,y+sin(g)*t,x+cos(h)*r,y+sin(h)*t)
   }
  }
  switch(text[i]){
  case 'P':
   draw(-.246,-.434,-.246,.419);draw(-.243,.4,.021,.4)
   curve(.014,.196,.229,.206,-pi/2,pi/2);draw(-.246,-.011,.014,-.011);break
  case 'A':
   draw(-.349,-.421,-.003,.429);draw(.003,.429,.349,-.421);draw(-.202,-.117,.196,-.117);break
  case 'L':draw(-.218,.424,-.218,-.425);draw(-.243,-.403,.239,-.403);break
  case 'O':curve(0,0,.363,.416,0,2*pi);break
  case 'T':draw(-.301,.406,.301,.406);draw(0,.404,0,-.433);break
  }
 }
}
const stops=['San Francisco','22nd Street','Bayshore','South San Francisco','San Bruno','Millbrae','Burlingame','San Mateo','Hayward Park','Hillsdale','Belmont','San Carlos','Redwood City','Menlo Park','Palo Alto','California Avenue','San Antonio','Mountain View','Sunnyvale','Lawrence','Santa Clara','San Jose Diridon','Tamien']
function timetable(rail){
 return pic('depot-information-'+rail,278,318,(g,w,h)=>{
  g.fillStyle='#e0dfd5';g.fillRect(0,0,w,h)
  g.fillStyle='#264c31';g.fillRect(0,0,w,39)
  textFit(g,rail?'Rail Service':'Transit Center',138,19,239,24,'Sans',580)
  if(rail){
   g.fillStyle='#d44337';g.fillRect(56,49,7,252)
   for(const [i,t]of stops.entries()){
    const y=53+i*11,j=i===14
    g.fillStyle=j?'#203646':'#f6f5e9';g.beginPath();g.arc(59,y,j?6:2.16,0,2*pi);g.fill()
    g.fillStyle=j?'#b63d31':'#303436'
    g.font=(j?'bold ':'')+'9px Sans'
    g.fillText(t,78,y+3,130)
    if(i%3===0||j){g.fillStyle='#465b6d';g.fillRect(228,y-3,16,5)}
   }
  }else{
   g.save();g.translate(128,163);g.rotate(.55)
   g.fillStyle='#abbbae';g.fillRect(-55,-84,125,158)
   g.fillStyle='#66655f';g.fillRect(-4,-108,8,234)
   g.strokeStyle='#f4f2e6';g.lineWidth=8
   for(let u of [-72,-25,29,82]){g.beginPath();g.moveTo(u,-112);g.lineTo(u,126);g.stroke()}
   g.strokeStyle='#cf382c';g.lineWidth=3;g.setLineDash([8,3])
   g.beginPath();g.moveTo(-2,-115);g.lineTo(-2,126);g.stroke()
   g.fillStyle='#934430';g.fillRect(-48,-37,18,58);g.fillRect(8,-1,14,29)
   g.fillStyle='#194980';g.fillRect(-98,-56,24,17);g.fillRect(-98,13,24,17)
   g.restore()
   textFit(g,'PALO ALTO   •   CALTRAIN',w*.5,301,204,17,'Sans',675,'#323a33')
  }
 })
}
function endWall(f,l){
 f.box(0,1.255,0,width,2.534,.217,lime,M.STUCCO)
 for(const side of [f.sub(0,.109),f.sub(0,-.109,pi)]){
  for(const s of [-1,1]){
   const u=.478*s
   side.front(u,1.384,.005,.883,1.946,glazing,M.GLASS)
   if(l)for(let i=0;i<4;i++)side.box(u+(i-1.5)*.292,1.384,.028,i%3===0?.056:.025,2.004,.053,0xdac4a1,M.METAL)
   if(l)for(let j=0;j<7;j++)side.box(u,1.379+(j-3)*.318,.029,.874,.026,.046,0xd8c1a0,M.METAL)
  }
  for(const h of [.372,2.385])side.box(0,h,.027,2.027,.071,.113,sand,M.STONE)
 }
}
function shelter(b,_,l){
 const f=cabin(b),z=back,h=2.447,W=length*.5
 f.box(0,-.792,walk+back-(sill+street)*.5,length,1.574,street-sill,earth,M.CONCRETE,15)
 f.box(0,1.181,-z+.114,length,2.761,.238,lime,M.STUCCO)
 f.box(0,.119,-z+.246,length,.248,.114,earth,M.STONE)
 f.box(0,h+.23,0,length+.073,.489,width+.076,lime,M.STUCCO)
 f.box(0,h+.517,0,length+.109,.092,width+.103,0xc0806d,M.STUCCO)
 for(let i=0;i<3;i++)f.box(0,h+.074+i*.182,0,length+.114,.128,width+.12,red,M.STUCCO)
 for(let s of [-1,1]){
  endWall(f.sub((W-.118)*s,0,-s*pi/2),l)
  if(l)stationType(f.sub(W*s,0,-s*pi/2),h+.267,.063,.357,l)
  for(const [u,r]of [[2.058,.411],[6.481,.222]]){
   f.pole(u*s,z-.398,0,h+.061,r,ivory,M.STUCCO,r,l===2?28:13)
   f.pole(u*s,z-.398,-.024,.062,r+.011,sand,M.STONE,r+.009,16)
  }
  const q=f.sub(s*3.009,-z+.817)
  bench(q,panelW,l,teak,iron)
  const t=f.sub(s*2.584,-z+.289)
  t.box(0,1.692,0,1.267,1.409,.09,bronze,M.METAL)
  if(l)t.front(0,1.693,.052,1.211,1.357,white,M.SIGN,timetable(s===1))
  depotBin(f.sub(s*6.473,-z+.928),l)
 }
 stationType(f,h+.265,z+.064,.471,l)
 for(let x of [-5.749,-1.918,1.918,5.749]){
  f.pole(x,.06,h-.099,.082,.142,bronze,M.METAL,.157,9)
  f.pole(x,.06,h-.173,.112,.084,lamp,M.GLOW,.124,9)
  if(l)f.pole(x,.06,h-.186,.019,.094,gray,M.METAL,.087,9)
 }
}


function mast(b,[x,z,angle,access,grade],l){
 const f=new Frame(b,x,z,angle,grade)
 f.pole(0,0,-.01,4.809,.084,gray,M.METAL,.062,11)
 f.pole(0,0,.002,.167,.17,nickel,M.METAL,.147,12)
 for(let h of [.172,4.217,4.356,4.704])f.pole(0,0,h,.049,.081,steelDark,M.METAL,.081)
 for(const s of [1,-1]){
  const dx=.42*s
  f.pipe([0,4.35,0],[0,4.692,0],.026,gray,M.METAL)
  let p=[0,4.692,0],N=l===2?13:6
  for(let j=1;j<=N;j++){
   const a=j*pi/N,next=[dx*(1-cos(a)),4.692+.408*sin(a),0]
   f.pipe(p,next,.025,gray,M.METAL,.025,7)
   p=next
  }
  const u=dx*2
  f.pole(u,0,4.43,.273,.072,gray,M.METAL,.024)
  f.pole(u,0,4.084,.337,.193,steelDark,M.METAL,.095,13)
  f.pole(u,0,4.067,.139,.32,gray,M.METAL,.138,16)
  f.pole(u,0,4.054,.022,.322,steelDark,M.METAL,.322,17)
  f.pole(u,0,4.021,.038,.215,white,M.GLOW,.189,16)
  if(!l)continue
  f.pole(u,0,4.257,.026,.158,gray,M.METAL,.159,14)
  f.pole(u,0,4.109,.012,.281,nickel,M.METAL,.284,14)
  if(access){
   f.pipe([0,2.942,0],[s*.196,2.942,0],.027,steelDark,M.METAL)
   f.pole(s*.203,0,2.858,.201,.1,0x323635,M.METAL)
   f.ball(s*.194,2.849,0,.089,0x383636,M.GLASS)
  }
 }
 if(access){
  for(const a of [0,pi]){
   const q=f.sub(0,0,a)
   q.box(0,2.346,.084,.377,.564,.031,white,M.METAL)
   q.disk(0,2.513,.101,.067,.067,0xc20019)
   sign(q,0,2.514,.111,.246,.054,'Caltrain',0x2c2529,'Sans',800,0)
   sign(q,0,2.366,.108,.324,.099,'Accessible',0x222b31,'Sans',620,0)
   sign(q,0,2.263,.109,.28,.071,'Route',0x222b31,'Sans',620,1)
   sign(q,0,2.158,.109,.193,.079,'↑',0x1e3869,'Sans',740,0)
  }
 }
}
const steelDark=0x656862
export function waitingRoom(world,insert){
 const g=world.nav,f=cabin(null),z=back
 insert(f.x,f.z,shelter,null,12)
 g.rect(f,0,-z+.095,length,.224,.056)
 for(const s of [-1,1]){
  g.rect(f,s*(length/2-.118),0,.217,width,.051)
  for(const [u,r] of [[2.058,.411],[6.481,.222]])g.post(f,u*s,z-.398,r)
  g.rect(f,s*3.009,-z+.817,panelW,.671,.086)
  seatRow(g,f.sub(s*3.009,-z+.817),'Northbound',4,.836)
  g.rect(f,s*6.473,-z+.928,.66,.66,.015)
  world.light.add(f.x,middle+s*3.195,5.094,.574)
 }
 const locations=[
  [-203.156,-56.847,0,true],[-203.272,-62.9,pi/2],[-203.348,-70.309,pi/2],
  [-203.352,-79.23,pi/2],[-201.161,-88.792,pi/2],[-205.834,-100.817,pi/2],
  [-205.867,-125.917,pi/2,true],[-205.796,-136.811,pi/2],[-198.487,-98.08,0],
  [-197.394,-122.48,0],[-232.779,-130.073,pi/2],[-232.864,-138.629,pi/2]
 ]
 for(const spec of locations){
  const [x,z,a,t]=spec
  const y=g.floor({x,z})
  insert(x,z,mast,[x,z,a,t,y],5.6)
  g.disc(x,z,.154,1);world.light.add(x,z,6.4,.743)
 }
}
export function shelterGuests(dine){
 const f=cabin(null)
 for(const [x,k] of [[-3.971,23],[-2.557,31],[1.956,34],[2.757,36],[4.328,20]]){
  dine(f.sub(x,-back+.814,.085*sin(x*3),.018),k)
 }
}
