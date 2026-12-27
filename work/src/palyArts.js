// Paly from Embarcadero. The municipal roof polygon spans the PAC,
// its deep public loggia and an entire courtyard building. Author the
// separate volumes below in the same coordinates as the surveyed tower.
import {queen} from './queen.js'
import {pi,TAU,cos,sin,atan2,abs,hypot,min,max,tint,round,rng,M} from './palette.js'
import {Frame,segment,unit} from './mesh.js'
import {cap,pitched,slope} from './clay.js'
import {vault,archedMoulding,schoolPane} from './mission.js'
import {schoolPoint,campus,schoolPoly,schoolRect} from './schoolFrame.js'
import {pic,sign,textFit} from './atlas.js'
import {greens,bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
const stucco=0xf1dfc4,pale=0xffedd0,wood=0x683a26,rail=0x453128,bronze=0x755745,
 magnolia=0xd0bb9b,clay=0xa35135,trim=0xe4ceb2,iron=0x342f2c
const hall=(b)=>campus(b).sub(-153,-63,.594)
const loggia=(b)=>campus(b).sub(-99.16,-41.866,-pi/2)
const end=(b)=>campus(b).sub(-105.412,-41.866)
const portals=[0,4.654,8.538,12.437,16.345,20.217,24.827]
const palms=[[-95.178,-56.38,5.744,2.791,.371],[-95.827,-41.849,6.528,3.123,.394],[-108.883,-40.728,4.518,2.389,.328],[-124.624,-39.92,5.435,2.846,.375],[-84.942,-62.78,4.641,2.231,.335],[-75.911,-63.725,4.832,2.469,.327],[-66.675,-63.886,4.616,2.271,.35]]
// Arc of free-standing wooden trellis. Each pair of adjacent columns
// carries a bay of rafter tails. The canopy follows the outer gallery.
const peristyle=Array.from({length:8},(_,i)=>{
 let a=-.789+.594*i/7
 return [-123.426+37.627*sin(a),-76.288+37.627*cos(a)]
})
const shell=[-101.758,-64.66,-101.94,-44.824,-111.21,-44.824,-111.342,-41.943,-120.02,-42.861,-124.393,-42.91,-129.25,-43.38,-133.98,-44.59,-138.48,-46.49,-142.65,-49.02,-146.4,-52.15,-149.64,-55.8,-152.31,-59.9,-153.38,-63.56,-129.54,-98.08,-100.47,-98.85,-100.161,-66.557]
const planters=[[-93.882,-42.71,-84.19,-41.23],[-83.28,-44.02,-69.18,-42.407],[-96.924,-57.117,-93.73,-55.997],[-97.093,-42.423,-94.433,-41.283]]
export function pacWalls(g){
 g.poly(schoolPoly(shell),.102)
 const q=loggia(null),t=end(null)
 for(let u of portals)g.rect(q,u,-.342,.818,.709,.063)
 for(let x of [-5.91,-2.811,2.811,5.919])g.rect(t,x,-.323,.667,.687,.069)
 for(let p of peristyle)g.rect(campus(null),p[0],p[1],.609,.636,.036)
 for(let p of planters)schoolRect(g,...p,.04)
 for(let [x,z,h,w,d] of palms)g.post(campus(null),x,z,d*.576)
 for(let j=0;j<11;j++)g.post(campus(null),-111.698+j*1.372,-39.845-.024*j,.072)
}
function theatrePoster(i){
 return pic('pac banner '+i,148,319,(c,w,h)=>{
  const hue=['#8b3933','#193e46','#8e583a','#473b62','#25544d'][i%5]
  c.fillStyle='#eee2c7';c.fillRect(0,0,w,h)
  c.fillStyle=hue;c.fillRect(6,6,w-12,h-12)
  c.fillStyle='#d9a75f'
  let x=w*.5
  c.beginPath()
  for(let j=0;j<10;j++){
   let r=j%2?17:44,t=pi*.2*j-pi*.5
   c.lineTo(x+r*cos(t),103+r*sin(t))
  }
  c.closePath();c.fill()
  textFit(c,'PALY',x,33,w-33,21,'Serif',600,'#f8ecd0',18)
  textFit(c,['THEATRE','MUSIC','DANCE','ARTS','CHOIR'][i%5],x,184,w-26,27,'Narrow',700,'#fff1d5',5)
  c.fillStyle='#d2b28c';c.fillRect(18,216,w-36,2)
  textFit(c,'PERFORMING',x,243,w-30,15,'Sans',600,'#f9e6c0',3)
  textFit(c,'ARTS CENTER',x,268,w-30,15,'Sans',600,'#f9e6c0',3)
 })
}
function shade(f,w,l){
 let c=0x784630
 f.box(0,4.059,.694,w,.182,1.526,c,M.PLANK)
 f.box(0,4.146,1.483,w+.072,.264,.132,wood,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*(w*.46),3.896,.673,.108,.181,1.671,wood,M.PLANK)
  f.pipe([s*(w*.45),4.189,1.364],[s*(w*.45),4.951,-.172],.013,rail,M.METAL)
 }
 if(l)for(let i=0;i<9;i++)f.box(0,3.931,.086+i*.157,w,.083,.089,bronze,M.PLANK)
}
function boxOffice(q,i,w,l){
 let h=i===0?5.301:3.573
 q.front(0,1.961,.015,w,3.829,0x735340,M.PLANK)
 for(let j of [-1,1]){
  const d=w*.421
  q.front(j*.5*d,1.871,.035,d-.079,2.519,0x514544,M.GLASS)
  q.box(j*.5*d,1.153,.204,d,.08,.476,0x8e7a63,M.LIMESTONE)
  q.box(j*.5*d,2.895,.088,d-.012,.04,.054,bronze,M.METAL)
 }
 if(!l)return
 if(i===3||i===2){
  for(let j=0;j<4;j++){
   let x=(j-1.5)*.577,y=2.016+.308*cos(.34+j*4.74)
   q.front(x,y,.094,.551,.789,0xd4bd91,M.FABRIC)
   sign(q,x,y,.097,.534,.775,theatrePoster(i+j))
  }
 }
 q.box(0,h-.128,.066,w-.052,.111,.182,bronze,M.METAL)
 q.box(0,1.129,.198,w,.063,.538,trim,M.STUCCO)
 q.box(0,1.737,.053,.112,2.813,.086,rail,M.METAL)
}
// Large recessed glass bays have their own inner volume, kept distinct
// from the reflected campus. Brass rails, pulls and kick plates are lit.
function lobby(q,w,h,l,pair,corner=0){
 const glass=l?78:M.GLASS
 const col=l?0x8aff00:0x484946
 const n=pair?4:3
 q.box(0,h*.5,-2.284,w,h,4.536,0x534235,M.STUCCO,corner?corner===-1?48:58:62)
 if(l){
  q.flat(0,.164,-2.213,w,4.496,0xc4ab84,M.TERRAZZO)
  if(corner!==-1)q.front(0,h*.5,-4.518,w,h,0x88503c,M.PLANK)
  for(let j of [-1,1]){
   if(corner===j||corner===-1)continue
   q.box(w*.451*j,h*.5,-1.972,.113,h-.038,3.933,0x613c25,M.PLANK,31)
   for(let i=0;i<4;i++)q.box(w*.419*j,1.614,-1.531-.549*i,.048,2.9,.083,0xaa8b61,M.PLANK)
  }
  for(let x of [-w*.228,w*.228]){
   if(corner*x>0||corner===-1)continue
   q.front(x,1.631,-4.5,w*.43,3.02,0x534231,M.PLANK)
   q.box(x,1.244,-4.391,w*.399,.133,.061,0xc0a56b,M.METAL)
   q.box(x,h-.317,-1.638,.252,.066,.236,0xffdba2,M.GLOW)
  }
 }
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,h*.5,0,.081,h,.107,bronze,M.METAL)
  if(j===n)continue
  let v=x+.5*w/n,d=w/n-.081
  q.front(v,1.428,-.006,d,2.432,col,glass)
  q.front(v,(h+2.71)/2,-.006,d,h-2.71,col,glass)
  if(pair&&(j===1||j===2)){
   q.box(v,.251,.042,d,.182,.041,bronze,M.METAL)
   q.box(v,1.245,.039,d,.083,.091,bronze,M.METAL)
   if(l)q.box(v+(j===1?.328:-.328),1.338,.104,.034,.587,.072,0xb7a27a,M.METAL)
  }
 }
 for(let y of [.164,2.689,3.81,h-.017]){
  if(y<h)q.box(0,y,0,w,.091,.196,bronze,M.METAL)
 }
}


function auditorium(b,l){
 const f=campus(b),q=hall(b)
 // Fly loft 30.5 x 13.8. The tiled house sits below and in front.
 q.box(18.069,8.513,-35.831,30.548,17.011,13.647,stucco,M.STUCCO,31)
 pitched(q.sub(18.069,-35.831,-pi/2),13.647,30.548,17.014,21.368,l,clay,stucco,.189,.102)
 q.box(18.068,4.889,-16.249,27.441,9.674,25.581,stucco,M.STUCCO,31)
 pitched(q.sub(18.068,-16.249),27.441,25.581,9.715,14.823,l,clay,stucco,.411,.189)
 for(let k of [-1,1]){
  let t=q.sub(18.069+k*15.275,-35.831,-k*pi/2)
  for(let x of [-3.491,0,3.491]){
   t.front(x,13.822,.027,.516,5.053,0xb8a489,M.STUCCO)
   t.box(x-.233,13.732,.067,.103,5.261,.139,pale,M.STUCCO,31)
   t.box(x,11.227,.048,.602,.137,.141,pale,M.STUCCO,31)
  }
  t.box(0,16.706,.154,13.793,.324,.384,trim,M.STUCCO)
  t.box(0,17.015,.03,13.804,.383,.294,pale,M.STUCCO)
  t.box(0,18.37,.038,.608,.837,.104,trim,M.STUCCO)
  let w=q.sub(18.067+k*13.721,-16.249,-k*pi/2)
  for(let j=-2;j<=2;j++)w.box(j*5.024,7.771,.109,.416,3.882,.238,trim,M.STUCCO)
 }
 // Curved glazed foyer forms an arc around the south end of the hall.
 let p=[-153.38,-63.56,-152.31,-59.9,-149.64,-55.8,-146.4,-52.15,-142.65,-49.02,-138.48,-46.49,-133.98,-44.59,-129.25,-43.38,-124.39,-42.9,-119.52,-43.13,-114.72,-44.1,-108.481,-47.281]
 b.poly([schoolPoly([...p,-102.24,-66.14,-101.671,-98.637,-129.49,-98.059])],6.127,0xc4b398,M.GRAVEL)
 for(let i=0;i<p.length-2;i+=2){
  const t=segment(b,...schoolPoint(p[i],p[i+1]),...schoolPoint(p[i+2],p[i+3]))
  const w=t.len
  t.box(0,5.639,0,w+.081,1.513,.527,stucco,M.STUCCO,31)
  t.box(0,6.371,0,w+.131,.077,.598,trim,M.STONE)
  t.box(-w*.5,2.533,-.042,.623,5.066,.607,stucco,M.STUCCO,31)
  t.box(w*.49,2.533,-.042,.136,5.066,.607,stucco,M.STUCCO,31)
  let g=t.sub(0,-.187)
  if(i===0||i===20)g.box(0,2.457,.023,w,4.953,.093,stucco,M.STUCCO,31)
  else lobby(g,w-.269,4.913,l,i===6||i===16)
  t.box(0,.279,.26,w*.993,.288,.263,trim,M.STONE)
  if(l){
   shade(t,w-.163,l)
   t.pipe([-w*.397,.12,.367],[-w*.397,6.111,.367],.063,bronze,M.METAL)
   t.box(-w*.342,3.234,.43,.124,.176,.168,0xf9e1b8,M.GLOW)
   t.box(-w*.342,3.419,.43,.261,.159,.219,bronze,M.METAL)
  }
 }
 const t=f.sub(-153.38,-63.56,-.965)
 t.box(20.79,3.183,-.047,41.782,6.374,.341,stucco,M.STUCCO,31)
 for(let i=1;i<9;i++){
  let x=i*4.436
  t.box(x,3.145,.086,.411,6.265,.254,pale,M.STUCCO)
  if(i===4||i===8){
   t.box(x-1.816,1.316,.193,2.662,2.355,.164,bronze,M.METAL)
   for(let s of [-1,1])t.front(x-1.816+s*.63,1.27,.285,1.213,2.289,0x93745b,M.METAL)
  }
 }
 let west=f.sub(-114.47,-98.397,pi)
 west.box(0,3.158,-.147,30.184,6.359,.391,stucco,M.STUCCO,31)
 west.box(0,6.369,.096,30.24,.164,.344,trim,M.STONE)
 for(let x of [-11.2,4.36,11.82]){
  west.box(x,1.383,.042,1.471,2.559,.093,bronze,M.METAL)
  west.box(x,2.737,.269,1.784,.131,.631,wood,M.METAL)
 }
}
function portico(b,l){
 const f=loggia(b),q=end(b)
 // Paired arched ends of the side loggia. The box office is set
 // another two metres back, with an open walking lane the whole way.
 const eave=8.753
 pitched(campus(b).sub(-105.412,-54.323),12.522,24.914,eave,11.991,l,clay,stucco,.391,.195)
 f.box(12.447,8.323,-6.29,24.942,.858,12.548,stucco,M.STUCCO)
 f.box(12.439,8.688,.109,25.228,.201,.461,0xbc9465,M.STUCCO)
 f.box(12.439,8.29,.052,25.03,.207,.28,trim,M.STUCCO)
 q.box(-6.023,4.161,-11.719,.667,8.288,23.556,stucco,M.STUCCO,31)
 q.box(.038,8.397,-.346,12.391,.949,.516,stucco,M.STUCCO)
 for(let i=0;i<portals.length;i++){
  const x=portals[i],t=f.sub(x,0)
  t.box(0,4.141,-.339,.82,8.287,.701,stucco,M.STUCCO,31)
  t.box(0,.48,-.352,.92,.711,.787,magnolia,M.STUCCO)
  t.box(0,8.141,-.346,.968,.204,.786,trim,M.STUCCO)
  if(i===portals.length-1)continue
  let u=portals[i+1]-x,a=t.sub(u/2,0)
  const first=i===0,last=i===portals.length-2
  if(first||last){
   vault(a,0,5.378,.013,u-.801,2.661,.683,stucco,l?21:9)
   archedMoulding(a,0,5.378,.073,(u-.8)/2,.137,.273,pale,l)
   if(last)a.box(0,3.582,-3.196,u,7.392,.293,stucco,M.STUCCO)
   else lobby(a.sub(.506,-2.631),u-.411,7.623,l,true,-1)
  }else{
   a.box(0,7.369,-.343,u-.794,1.532,.688,stucco,M.STUCCO,31)
   a.box(0,6.565,-.335,u-.819,.109,.761,pale,M.STUCCO)
   a.box(0,i<=3?3.919:6.201,-2.847,u+.043,i<=3?7.886:3.415,.326,stucco,M.STUCCO,31)
   if(i<=3)boxOffice(a.sub(0,-2.66),i,u-.627,l)
   else lobby(a.sub(0,-2.642),u-.261,4.354,l,true)
  }
  if(!last&&l)shade(a,u-.554,l)
  if(l&&!first){
   t.box(0,5.265,.494,.067,.087,1.028,wood,M.METAL)
   for(let s of [-1,1])sign(t.sub(0,.593,s*pi*.5),0,4.756,.016,.745,1.314,theatrePoster(i))
  }
 }
 // The main gable faces Tower Drive. The center arch returns under
 // a second, lower arch at right angles to the box office.
 for(let s of [-1,1]){
  let v=q.sub(s*2.811,0)
  v.box(0,4.024,-.318,.751,8.075,.717,stucco,M.STUCCO,31)
  v.box(0,5.405,-.292,.823,.119,.78,pale,M.STUCCO)
  let t=q.sub(4.398*s,0)
  t.box(0,7.127,-.391,2.699,3.333,.707,stucco,M.STUCCO)
  t.box(0,3.531,-2.59,4.093,6.788,.233,stucco,M.STUCCO)
  t.box(0,1.992,-2.412,1.061,3.928,.162,bronze,M.METAL)
  t.front(0,2.05,-2.322,.922,3.608,0x494744,M.GLASS)
  t.box(0,3.027,.118,2.437,.266,1.174,wood,M.PLANK)
  if(l){
   let h=t.sub(-.929*s,0)
   h.box(0,4.186,.078,.151,.407,.197,iron,M.METAL)
   h.beam([0,4.146,.097],[0,4.375,.671],.081,.056,iron,M.METAL)
   h.pole(0,.672,4.341,.183,.054,iron,M.METAL)
   h.pole(0,.672,4.513,.414,.099,0xf6e9ce,M.GLOW,.18,5)
   h.pole(0,.672,4.915,.199,.217,iron,M.METAL,.067,5)
   h.pole(0,.672,5.102,.114,.049,iron,M.METAL,.024,5)
  }
 }
 q.box(-5.833,4.115,-.366,.951,8.153,.769,stucco,M.STUCCO)
 q.box(5.791,4.115,-.366,.973,8.153,.769,stucco,M.STUCCO)
 vault(q,0,5.362,.024,4.891,3.312,.702,stucco,22)
 archedMoulding(q,0,5.362,.079,2.449,.119,.222,pale,l)
 lobby(q.sub(.444,-2.706),6.427,7.786,l,true,1)
 q.box(.414,7.833,-2.671,6.688,.286,.262,pale,M.STUCCO)
 q.box(0,5.24,.052,4.957,.427,.294,bronze,M.METAL)
 q.box(0,5.489,.089,5.023,.064,.383,0x514339,M.METAL)
 sign(q,0,5.236,.209,4.714,.296,'PERFORMING ARTS CENTER',0xf0d3a8,'Serif',620,1,false,true)
 let letters=pic('Paly name in arch',702,370,(ctx,w,h)=>{
  let label='PALO ALTO HIGH SCHOOL'
  for(let j=0;j<label.length;j++){
   if(label[j]===' ')continue
   let a=-1.409+2.818*j/(label.length-1)
   ctx.save()
   ctx.translate(w/2+314*sin(a),h-326*cos(a))
   ctx.rotate(a)
   textFit(ctx,label[j],0,0,41,54,'Serif',710,'#fff')
   ctx.restore()
  }
 })
 sign(q,0,6.953,.212,6.551,3.445,letters,0x402d21)
 // Forged metal globe above the entrance lettering.
 let g=q.sub(0,.226,0,9.818)
 g.ring(0,0,.006,.752,.745,.041,bronze,M.METAL,27,-pi*.66,pi*1.121)
 g.ring(0,0,.033,.547,.746,.039,bronze,M.METAL,19,.72*pi,1.73*pi)
 for(let x of [-.546,.149,.486])g.beam([x-.017,-.697,.019],[x+.174,.814,.019],.056,.066,bronze,M.METAL)
 for(let y of [-.254,.24])g.beam([-.813,y-.114,.039],[.862,y+.087,.039],.049,.069,bronze,M.METAL)
}
function trellis(b,l){
 const F=campus(b),plinth=0xd2c6ae
 for(let j=0;j<peristyle.length;j++){
  let [x,z]=peristyle[j],k=atan2(z+76.288,x+123.426)-pi/2
  let t=F.sub(x,z,k)
  t.box(0,1.752,0,.594,3.28,.589,stucco,M.STUCCO)
  t.box(0,3.345,0,.714,.136,.735,magnolia,M.STUCCO)
  t.box(0,3.419,0,.79,.079,.82,trim,M.CONCRETE)
  t.beam([-.202,3.491,0],[-.757,3.892,0],.192,.453,wood,M.PLANK)
  t.beam([.202,3.491,0],[.757,3.892,0],.192,.453,wood,M.PLANK)
  if(j===peristyle.length-1)continue
  let q=segment(b,...schoolPoint(x,z),...schoolPoint(...peristyle[j+1]))
  for(let v of [-.179,.179])q.box(0,3.652,v,q.len+.114,.413,.109,wood,M.PLANK)
  q.box(0,3.931,0,q.len+.112,.137,.231,wood,M.PLANK)
  for(let p of [-.46,.46])q.box(0,3.99,p,q.len+.254,.222,.108,0x805039,M.PLANK)
  if(l)for(let i=0;i<11;i++){
   let x=q.len*(i/11-.5)
   q.box(x,4.123,0,.087,.229,1.541,0x92513a,M.PLANK)
   q.box(x,4.23,0,.105,.04,1.59,0xa76c45,M.STONE)
  }
  for(let i=0;i<3;i++){
   q.box(0,.079+.098*i,-.142-.355*i,q.len+.15,.163+.202*i,1.061-.052*i,plinth,M.CONCRETE)
  }
 }
 let pts=schoolPoly([-143.283,-47.001,...peristyle.flat(),-109.438,-40.918,-97.179,-40.055,-94.111,-39.479,-87.491,-40.408,-83.524,-42.596,-83.151,-64.446,-107.59,-65.418,-119.139,-50.442])
 b.poly([pts],.148,0xb5a68e,M.CONCRETE)
 for(let [x,z,h,w,d] of palms)queen(F.sub(x,z),h,w,d,-x*13+z,l)
 for(let p of planters){
  let [a,v,X,Z]=p,w=X-a,d=Z-v,q=F.sub((a+X)*.5,(v+Z)*.5)
  q.box(0,.345,0,w,.498,d,0xcbb9a1,M.CONCRETE)
  q.flat(0,.601,0,w-.59,d-.47,0x684d31,M.SOIL)
  let R=rng(q.x)
  for(let j=0;j<w/1.29;j++){
   let x=-w*.5+.46+j*1.263
   if(l===2&&j%2===0)strapLeaves(q,x,.607,0,1.054,.981,greens[2],R)
   else bush(q,x,.58,R.b(-.23,.23),.558,.663,greens[6],R,l||1)
  }
 }
 // Bicycle guards on the low entrance kerb
 for(let j=0;j<11;j++){
  let q=F.sub(-111.698+j*1.372,-39.845-.024*j)
  q.pole(0,0,.098,.905,.067,bronze,M.METAL,.061,9)
  q.pole(0,0,.838,.075,.072,0xe3ce9f,M.METAL)
 }
}
export function performingArts(b,l){
 auditorium(b,l)
 portico(b,l)
 trellis(b,l)
}

