// Drive aisles and stalls in the shopping centre. Angled bays alternate at
// Coastal Oak and at the crossing by Trader Joe's. Layout and turning
// clearances checked against the 2025 Santa Clara County orthophoto.
import {southLots} from './losTrancos.js'
import {schoolSignals} from './palySignal.js'
import {ribbon} from './pathPaving.js'
import {Frame,edge} from './mesh.js'
import {gutter,drain,village,villageAprons,villageLocal,villagePos,lotGrade,rampEdge,patioPoint} from './villagePlan.js'
import {parkingBay} from './parking.js'
import {paint,specs} from './motors.js'
import {M,pi,cos,sin,hypot,rng,abs,ceil,round,max,min,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bush,tuft,greens} from './garden.js'

const ivory=0xfffaeb,iron=0x343432,beige=0xaba59b
// The lantern island beside Valley Way has its own concrete pan.
for(let i=1;i<gutter.length;i++){
 ribbon(gutter[i-1],gutter[i],drain[i],drain[i-1],.158,.119,'Valley Way',0xa99e87,M.CONCRETE,15,{skin:2})
}
function apronEdge(b,[x,z,a,w,fire],l){
 const q=new Frame(b,x,z,a)
 q.box(0,.217,0,w+.018,.121,.126,beige,M.CONCRETE,31)
 q.flat(0,.164,.021,w,.431,0x8f8c87,M.CONCRETE)
 q.flat(0,.168,-.019,w,.292,0xb6b0a4,M.CONCRETE)
 if(l===0)return
 const n=max(1,round(w/1.594))
 for(let j=0;j<n;j++){
  const u=(j+.5)*w/n-w*.5
  if(fire&&j%20<13){
   q.box(u,.239,0,w/n+.005,.09,.143,0xae3628,M.STUCCO,31)
   if(l===2&&j%4===1)for(let s of [0,pi])sign(q.sub(u,0,s),0,.235,.075,.873,.064,'FIRE LANE',ivory,'Narrow',700)
  }
  if(l===2){
   q.flat(u,.281,-.342,.013,.59,0x938c83)
   q.flat(u,.281,.346,.013,.59,0x938c83)
  }
 }
}
// Masonry around outdoor rooms and the bases of the carriage lights.
export function fieldstone(q,x,z,w,d,h,l,base=.197){
 const mortar=0x746355
 q.box(x,base+h*.5,z,w,h,d,mortar,M.STONE)
 if(!l)return
 let r=rng(q.x+x*.67+q.z*4+z*.34),rows=max(1,round(h/.181)),dy=h/rows
 for(let k=0;k<4;k++){
  let a=k*pi*.5,U=k%2?d:w,V=k%2?w:d,m=q.sub(x,z,a,base)
  for(let j=0;j<rows;j++){
   let p=-U*.5
   while(p<U*.5-.003){
    const W=U*.5-p,step=l===1?min(W,.46):W<.568?W:r.b(.143,.42)
    const c=tint(r.pick([0x97745d,0x836451,0xba9274,0x997763,0xbd9c80,0x795a4a,0x9b816d]),r.b(.83,1.06))
    m.box(p+step*.5,(j+.5)*dy,V*.5,step-.012,dy-.018,r.b(.048,.128),c,M.STONE,31)
    p+=step
   }
  }
 }
 q.box(x,base+h+.043,z,w+.128,.091,d+.128,0xb9977e,M.STONE,31)
}
export function lantern(q,x,z,y,l,twin=false){
 const sooty=0x262722
 q.pole(x,z,y,.1,.113,sooty,M.METAL,.106,8)
 q.pole(x,z,y+.075,.334,.103,0xffdfac,M.GLOW,.19,6)
 q.pole(x,z,y+.397,.062,.217,sooty,M.METAL,.226,6)
 q.pole(x,z,y+.446,.155,.229,0x48443d,M.METAL,.061,6)
 q.pole(x,z,y+.589,.11,.052,sooty,M.METAL,.014,6)
 if(l===2)for(let j=0;j<6;j++){
  const a=j*pi/3
  q.pipe([x+.105*cos(a),y+.083,z+.105*sin(a)],[x+.196*cos(a),y+.425,z+.196*sin(a)],.013,sooty,M.METAL,.013,4)
 }
}
function villageLamp(b,[x,z,a,street,twin],l){
 const q=new Frame(b,x,z,a)
 fieldstone(q,0,0,.719,.719,.826,l)
 q.pole(0,0,1.106,.194,.214,iron,M.METAL,.147,8)
 q.pole(0,0,1.27,2.895,.099,iron,M.METAL,.066,8)
 for(let h of [1.31,1.48,3.566,3.987])q.pole(0,0,h,.046,.111,iron,M.METAL,.13,9)
 if(twin){
  q.pole(0,0,4.116,.327,.087,iron,M.METAL,.022,8)
  for(let s of [-1,1]){
   q.pipe([0,4.018,0],[s*.491,4.018,0],.043,iron,M.METAL)
   q.pipe([0,3.661,0],[s*.404,4.017,0],.027,iron,M.METAL)
   lantern(q,s*.492,0,4.021,l)
  }
 }else lantern(q,0,0,4.116,l)
 if(street){
  const w=street.length>13?1.346:1.129
  q.box(-w*.5,3.29,0,w,.266,.062,0x17543d,M.METAL)
  for(let s of [0,pi]){
   const f=q.sub(-w*.5,0,s)
   sign(f,0,3.286,.036,w-.053,.171,street,ivory,'Narrow',580,4,false,true)
  }
 }
}
function island(b,[x,z,a,w,d,blossom],l){
 const q=new Frame(b,x,z,a)
 q.box(0,.226,0,w,.161,d,0xbbb29e,M.CONCRETE,31)
 q.flat(0,.309,0,w-.19,d-.19,0x765a46,M.SOIL)
 let g=rng(x+z*23),N=ceil(w/.922)
 for(let i=0;i<N;i++){
  let u=((i+.5)/N-.5)*w,h=g.b(.37,.79)
  bush(q,u,.281,g.b(-.16,.16),min(w*.47,d*.43,.806),h,g.pick(greens),g,l,blossom&&g()<.72?0xeb9e6d:0)
  if(l===2)for(let s of [-1,1])tuft(q,u+g.b(-.24,.24),.302,s*(d*.38-.071),.36,.427,g.pick([0xc8a753,0x85953e,0x97a64a]),g)
 }
}
function aisle(b,[x,z,a,w,kind],l){
 let f=new Frame(b,x,z,a,lotGrade)
 if(kind===0){
  const n=round(w/.61)
  for(let i=0;i<n;i++)f.flat(w*((i+.5)/n-.5),.014,0,.304,2.81,0xdbd8c2,M.WHITELINE)
  for(let s of [-1,1])f.flat(0,.015,1.399*s,w,.101,ivory,M.WHITELINE)
 }else if(kind===1){
  f.flat(0,.014,0,w,.189,ivory,M.WHITELINE)
  f.flat(0,.016,1.62,2.136,1.597,0xf8f7e5,M.SIGN,pic('village-stop',187,160,(g,w,h)=>{
   g.save();g.scale(.613,1);textFit(g,'STOP',w/.613/2,h*.5,w/.624,h*.96,'Narrow',700,'#fffee4',4);g.restore()
  }))
 }else{
  f.flat(0,.012,.42,.223,1.741,ivory,M.WHITELINE)
  for(let s of [-1,1])f.sub(.241*s,-.528,-.5*s).flat(0,.013,0,.206,1.117,ivory,M.WHITELINE)
 }
}
// Give the four Los Trancos rows their original starting positions in
// the paint and car list. A change in the number of stalls in any one
// aisle should have no effect on parking at the other end of the mall.
function parked(offset){
 const r=rng(2506)
 for(let i=0;i<offset;i++)r()
 return r
}
export function villageLots(world,insert){
 schoolSignals(world,insert)
 southLots(world,insert)
 const q=village(null),nav=world.nav,points=[]
 let R=parked(0)
 const put=(obj,fn,opts,r=4)=>insert(obj.x,obj.z,fn,[obj.x,obj.z,obj.a,...opts],r)
 for(let p of villageAprons)for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),c=q.sub(e.cx,e.cz,e.a)
  if(rampEdge(e))continue
  const red=p===villageAprons[1]&&e.x<56&&e.cz>93
  put(c,apronEdge,[e.w,red||e.w>39&&e.cz< -17],e.w*.51)
 }
 for(let [x,z,a,street,twin] of [
  [18.96,-.156,0,'El Palo Alto Ave',1],[103.877,-.781,0,'Encina Drive',1],[116.939,-3.219,pi/2,'El Palo Alto Ave',1],
  [129.97,14.341,pi/2,'Coastal Oak Ave',1],[166.6,14.2,pi/2,'El Palo Alto Ave',1],[222.85,12.219,0,'Hummingbird Way',1],
  [34,22.94,1.14,'Valley Way',1],[38.835,49.434,1.14],
  // Leave 4 cm between the stone caps of the patio return and the lantern.
  [...patioPoint(-4.89,4.201),.413],[46.444,110.135,0,'Los Trancos Ln',1],
  [91.42,86.48,0],[131.13,85.34,pi/2,'Coastal Oak Ave',1],[168.44,84,pi,'Los Trancos Ln',1],
  [226.4,85.31,0],[252.11,66.05,0,'Hummingbird Way',1],[249.71,94.427,pi,'Hummingbird Way',0],
  [149.37,23.67,pi/2],[150.04,57.11,pi/2],[132.401,104.331,0],[89.06,99.77,0],
  [263.51,60.97,0],[276.87,28.47,pi/2],[155.8,-37.11,0],[63.4,-37.08,0],[234.62,-41.2,0]
 ]){
  let c=q.sub(x,z,a)
  put(c,villageLamp,[street,twin]);nav.disc(c.x,c.z,.491);world.light.add(c.x,c.z,7.41,.948)
 }
 for(let [x,z,a,w,d,b] of [[19.44,17.96,0,12.4,3,1],[24.08,23.97,1.143,6.36,1.8,1],[3.998,20.634,1.14,9.254,2.317],[22.242,61.591,1.14,7,2.356],
  [38.7,79.89,1.14,9.3,2.67],[48.3,90.76,.873,8.39,2.57,1],[74,99.71,0,5.97,1.67],[91.43,99.8,0,11.62,1.61],[112.1,98.98,0,14.25,1.67],
  [133.28,88.97,0,8.72,2.473,1],[134.89,42.21,pi/2,9.13,1.45],[135.13,54.22,pi/2,7.5,1.76,1],[135.04,64.97,pi/2,6.47,1.5],
  [150.12,14.89,0,9.31,2.96],[150.15,25.23,0,8.96,2.24],[150.16,47.2,pi/2,61.63,1.806],[150.55,81.24,0,7.67,2.006,1],
  [214.52,102.24,0,9.17,1.94],[237.45,35.488,pi/2,25.4,1.695],[251.885,28.51,pi/2,35.77,2.306],
  [248.729,45.32,0,4.322,4.877,1],[248.91,58.859,0,4.009,5.137],[248.942,76.8,0,4.24,6.071],[275.21,30.32,pi/2,34.29,1.43],[285.33,43,pi/2,9.58,2.37],
  [65.79,.51,0,3.56,1.22],[144.46,-1.71,0,3.51,1.43],[183.34,-1.46,0,3.7,1.41],[202,-1.69,0,3.21,1.64],[222.486,-1.04,0,3.854,1.673],[228.788,-.993,0,1.945,1.673],[243.52,-7.01,0,3.99,3.28]
 ]){
  let c=q.sub(x,z,a)
  put(c,island,[w,d,b],w*.55)
  nav.rect(c,0,0,w-.084,d-.084,.093)
 }
 for(let [x,z,a,w,k] of [[111.76,7.06,pi/2,14,0],[129.1,9.7,pi,5,1],[112,-6.5,pi,5,1],[140.21,11.3,0,4.68,1],[159.49,77.84,pi,4.2,1],[150.56,84.72,pi/2,30.3,0],[138.5,91.95,pi,6.2,1],[43.71,91.58,pi/2,8.19,0],
 [242.19,43,pi,2,2],[241.56,14,0,2,2],[242.78,72,pi,2,2],[243.51,93.2,pi,2,2],[234.21,44.27,0,2,2],[141.89,39.82,0,2,2],[159.01,48.41,pi,2,2],[110.27,-14,pi,2,2],[57.42,7.4,-pi/2,2,2],[83.64,5.65,pi/2,2,2],[263,7.83,pi/2,2,2]]){
  put(q.sub(x,z,a),aisle,[w,k],w*.55)
 }

 // Each row has a physical pitch; the segment is from the centre of the
 // first stall to the centre of the last. Positive turns face into the walk.
 let placed=0,cars=0
 function row(x,z,X,Z,turn,ada=[],chance=.795){
  const a=Math.atan2(Z-z,X-x),w=hypot(X-x,Z-z),N=max(1,round(w/(2.793/abs(sin(turn)))))
  for(let i=0;i<=N;i++){
   let f=q.sub(x+(X-x)*i/N,z+(Z-z)*i/N,a+turn),blue=ada.includes(i)
   let ok=true
   for(let u of [-2.24,0,2.24])for(let v of [-.906,0,.906]){
    let [j,,k]=f.p(u,0,v)
    if(nav.occupied(j,k,.113)||nav.skin(j,k)!==10)ok=false
   }
   if(!ok||points.some(([u,v])=>hypot(f.x-u,f.z-v)<2.76))continue
   points.push([f.x,f.z]);placed++
   put(f,parkingBay,[blue,lotGrade])
   if(blue||R()>chance)continue
   const t=R.pick([0,1,1,1,2,2,3,5,5,6,7,8,8,9,10,11])
   let [L,W]=specs[t],c=f.sub(-.227+R.b(-.074,.067),R.b(-.092,.092),R.b(-.027,.027)+(R()<.137?pi:0))
   nav.rect(c,0,0,L-.13,W-.048,.088)
   world.lotCars.push([c.x,c.z,c.a,t,R.pick(paint),lotGrade+.003])
   cars++
  }
 }
 const A=pi/2+.51
 row(4.1,2.46,62.84,1.98,-A,[3,18])
 row(70.2,1.73,96.58,1.35,-A)
 row(21.43,11.51,119.94,10.57,pi-A,[0,26])
 row(119.32,.51,141.24,.31,-A,[0])
 row(148.46,.34,179.25,.09,-A)
 row(187.62,.019,198.23,-.09,-A)
 row(206.22,.13,218.04,-.16,-A)
 row(175.71,9.05,223.17,8.8,pi-A,[0,1,13])
 row(230.27,-.06,238.02,-.06,-pi/2)
 row(9.24,24.8,22.09,54.82,A)
 row(17.21,25.25,28.33,48.94,-1.061,[0,7])
 row(37.86,73.281,44.67,82.99,-1.061,[0])
 row(31.23,76.55,42.12,101.46,A)
 // Both drive aisles run the length of the court. The middle pair of
 // rows meet nose to nose, with the light next to the end tree.
 R=parked(686)
 row(72.612,90.37,126.36,90.25,-A,[0,12])
 R=parked(766)
 row(74.18,99.911,128.47,99.417,1.061)
 R=parked(804)
 row(71.21,105.406,129.48,104.776,-1.088)
 R=parked(883)
 row(58.19,114.67,141.31,113.55,2.08,[],.49)
 R=parked(998)
 row(136.58,19.76,136.68,38.18,1.061,[1])
 row(136.8,71.46,136.9,77.93,1.062)
 row(146.61,19.7,146.8,77.19,-A)
 row(153.73,28.94,153.93,77.06,1.061)
 row(163.19,19.31,163.17,79.21,-A,[0,7,8,15])
 row(184.783,88.6,187.656,88.613,-1.969,[0])
 row(190.89,88.626,229.67,88.8,-A)
 row(208.23,98.08,233.31,99.4,pi-A)
 row(178.417,101.774,182.774,105.957,pi/2,[],.59)
 row(189.079,112.362,233.11,115.87,A,[],.59)
 row(247.439,14.232,247.431,41.27,-pi/2,[2],.811)
 row(248.138,63.735,248.136,72.08,-pi/2,[],.93)
 row(233.531,62.766,233.51,77.361,pi/2,[],.88)
 row(248.231,81.543,248.298,87.136,-pi/2,[0,1],.25)
 row(255.19,14.18,255.36,45.81,-A)
 row(267.23,14.1,267.71,45.41,1.077)
 row(272.15,14.11,272.37,44.85,-A)
 row(288,2,306,31,1.55)
 row(255.1,60.55,295.19,60.45,pi/2,[0,1,3,9])
 row(262.064,97.892,271.14,97.94,-1.999)
 row(264.56,112.25,319.8,112.18,2,[],.65)
 row(18.1,-36.54,99.57,-38.21,1.25,[],.542)
 row(49.02,-42.31,103.07,-43.91,-1.16,[],.531)
 row(18.65,-49.83,102.87,-50.51,1.981,[],.587)
 row(21.23,-56.99,103.37,-57.38,-1.122,[],.586)
 row(118.58,-55.28,195.46,-57.44,-1.117,[],.541)
 row(119.01,-48.67,210.75,-50.76,2.091,[],.588)
 row(120.24,-35.62,179.97,-35.05,2.041,[],.59)
 // The service drive is aligned to the railway, at an angle to the
 // storefronts. There are two short rows beyond the loading bay.
 for(let [x,z,a,w,d] of [
  [-212.12,738.359,.013,3.76,1.914],[-212.761,748.242,0,3.74,1.116],
  [-213.963,762.52,pi/2,26.13,2.311],[-211.925,825.88,pi/2,4.97,2.461],
  [-212.05,835.72,0,3.234,2.478],[-228.12,792.116,.511,6.317,1.907],
  [-226.633,822.58,pi/2,6.46,1.627],[-225.376,778.247,.607,6.273,1.862],
  [-228.5,808.5,1.564,4.872,2.077],[-226.453,831.445,1.548,3.683,1.866],
  [-235,822,.585,4.331,2.188],[-232,841.5,.594,4.263,2.113],
  [-229,854,.566,3.835,1.947],[-241,817,.586,5.02,2.276]
 ]){
  let u=new Frame(null,x,z,a)
  put(u,island,[w,d,true],w*.5+1)
  nav.rect(u,0,0,w-.104,d-.132,.06)
 }
 for(let [x,z,Z,c] of [[-213.478,723.104,735.824,.889],[-213.682,741.123,746.165,.91],
  [-213.217,787.29,821.731,.684],[-213.318,829.933,833.048,.785],
  [-213.19,838.403,846.701,.81]]){
  row(...villageLocal(x,z),...villageLocal(x-.098,Z),-pi/2,[],c)
 }
 for(let [x,z,a] of [[-217.949,724.11,0],[-217.998,740.442,0],[-222.82,767.31,pi],
  [-222.7,839.768,pi],[-218.139,786.33,0],[-222.913,809.32,pi],[-224.84,738.638,.545]]){
  put(new Frame(null,x,z,a),aisle,[2,2])
 }
 row(146.714,102.746,146.714,108.431,-pi/2,[],.836)
 world.village={placed,cars}
}
