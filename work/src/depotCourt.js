// Old Alma entrance. The 1940 depot's octagonal fountain and light
// survive beside a much newer pickup curb, ramps and tactile paving.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,abs,rng} from './palette.js'
import {apron,taxiX,taxiY,outerX} from './depotPlan.js'
import {pathLevel} from './pathPaving.js'
import {arrow,pavementWord,warning} from './macArthurPaving.js'
import {bush,greens,gardenTree} from './garden.js'
import {pic,textFit} from './atlas.js'
import {specs} from './motors.js'
import {hoop} from './props.js'
import {depotBin} from './depotFixtures.js'

const iron=0x505352,curb=0xbab5a7,aged=0xb5ac99
const red=0xa83a32,cream=0xe4e0cc,white=0xf9f6f1,steel=0x909491
const spots=[
 [-191.335,-111.658,-pi/2-.019,6,0xf5f6f8,taxiY+.003],
 [-191.372,-118.539,-pi/2+.02,0,0x313943,taxiY+.003],
 [-191.315,-132.047,-pi/2-.01,2,0x908c88,taxiY+.003]
]
const well=[-193.892,-56.82],column=[-193.743,-50.828]
const grade=(x,z)=>pathLevel(x,z)?.y??.106
const beds=[[-195.967,-116.76,3.082,2.94],[-196.219,-107.566,3.772,3.028]]
const rackX=-195.354,rackZ=-137.436
const nearX=-193.353
function bowl(q,l){
 // Chamfered clay basin with a fluted rim and four drinking valves.
 const body=0xb98058,tile=0xd09871,rim=0xd1a77f
 q.pole(0,0,-.29,.321,1.069,aged,M.CONCRETE,1.142,8)
 q.pole(0,0,.028,.117,.404,body,M.TILE,.302,8)
 q.pole(0,0,.129,.555,.236,tile,M.TILE,.207,8)
 q.pole(0,0,.662,.191,.394,body,M.TILE,.694,8)
 q.pole(0,0,.791,.157,.731,tile,M.TILE,.734,8)
 for(const [y,r]of [[.125,.27],[.624,.259],[.811,.741],[.908,.742],[.949,.763]]){
  q.pole(0,0,y,.038,r,rim,M.TILE,r,8)
 }
 q.pole(0,0,.983,.013,.678,0x9e603f,M.TILE,.66,8)
 q.pole(0,0,.996,.009,.15,iron,M.METAL,.15,14)
 if(l===2)for(let j=-3;j<=3;j++)q.flat(0,1.002,j*.036,.246-abs(j)*.025,.012,0x272c25)
 for(let k=0;k<4;k++){
  const f=q.sub(0,0,pi*k*.5+pi/8)
  f.pole(0,.563,.973,.082,.047,steel,M.METAL,.042,9)
  f.ball(0,1.062,.557,.061,0x8e8f8a,M.CHROME)
  f.pipe([0,1.06,.57],[0,1.086,.474],.027,steel,M.METAL)
  f.pipe([0,1.065,.615],[0,1.076,.703],.018,steel,M.CHROME)
  f.pole(0,.7,1.039,.056,.034,iron,M.METAL)
 }
}
function pendant(f,l){
 // Octagonal Marbelite pole, paired collars and an opal drop lens.
 for(const [h,d,r,R]of [[-.344,.377,.461,.443],[.029,.227,.397,.357],[.252,.137,.361,.244],[.382,4.972,.243,.139],[5.349,.159,.158,.192]])
  f.pole(0,0,h,d,r,aged,M.AGGREGATE,R,8)
 f.pole(0,0,5.494,.272,.177,iron,M.METAL,.092,12)
 f.ball(0,5.79,0,.087,iron,M.METAL)
 const v=t=>[-.11-.964*t,5.642+.105*sin(pi*t),0]
 for(let j=0;j<10;j++)f.pipe(v(j/10),v((j+1)/10),.036,iron,M.METAL,.037,8)
 f.pipe([-.093,5.357,0],[-.753,5.727,0],.021,iron,M.METAL)
 f.pole(-1.075,0,5.382,.302,.054,iron,M.METAL,.053)
 f.pole(-1.075,0,5.221,.224,.291,iron,M.METAL,.087,15)
 f.pole(-1.075,0,5.199,.028,.287,steel,M.METAL,.288,16)
 f.ball(-1.075,5.036,0,.206,0xffe3b3,M.GLOW,.314,.206,l?17:8)
 f.pole(-1.075,0,4.704,.063,.02,iron,M.METAL,.103,9)
}
function stopsign(f,l){
 f.pole(0,0,0,2.631,.041,steel,M.METAL,.037,9)
 f.box(0,2.394,.047,.526,.73,.037,white,M.METAL)
 if(!l)return
 f.front(0,2.398,.072,.504,.704,white,M.SIGN,pic('depot-cars',148,206,(c,w,h)=>{
  c.fillStyle='#f1f0e5';c.fillRect(0,0,w,h)
  c.strokeStyle='#a83934';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8)
  for(const [j,s]of ['PASSENGER','LOADING','ONLY','5 MINUTE','LIMIT'].entries())
   textFit(c,s,74,26+38*j,126,28,'Narrow',770,'#9e2926',3)
 }))
}
function court(b,_,l){
 const f=new Frame(b),p=new Frame(b,0,0,0,apron),R=rng(1591)
 bowl(f.sub(...well,pi/8,grade(...well)),l)
 pendant(f.sub(...column,pi,grade(...column)),l)
 for(const [x,z,w,d]of beds){
  const q=p.sub(x,z)
  q.box(0,.062,0,w,.178,d,curb,M.CONCRETE)
  q.box(0,.155,0,w-.373,.026,d-.346,0x725336,M.SOIL)
  for(const s of [-1,1]){
   q.box((w/2-.093)*s,.187,0,.19,.088,d,aged,M.STONE)
   q.box(0,.186,(d/2-.093)*s,w-.383,.086,.188,aged,M.STONE)
  }
  if(!l)continue
  for(let j=0;j<16;j++){
   const a=pi*2*j/16,r=R.b(.64,.843)
   bush(q,cos(a)*r*(w*.5-.449),.151,sin(a)*r*(d*.5-.426),R.b(.372,.645),R.b(.236,.499),R.pick(greens),R,l,j%4===0?0xc3683d:0)
  }
  gardenTree(q,0,0,3.122,w*.399,0x969338,x*6,l)
  for(let i of [-1,1])for(let j of [-1,1]){
   const x=i*w*.439,z=j*d*.421
   q.pole(x,z,.155,.482,.027,steel,M.METAL)
   if(i===1)q.pipe([x,.635,z],[-x,.635,z],.019,steel,M.METAL)
  }
  for(let s of [-1,1])q.pipe([s*w*.439,.635,-d*.421],[s*w*.439,.635,d*.421],.018,steel,M.METAL)
 }
 const car=f.sub(0,0,0,taxiY)
 // White curb and short red return at the nose of the bay.
 for(let [z,Z,c]of [[-140.107,-137.607,red],[-137.607,-104.412,white],[-104.412,-98.818,red]]){
  p.box(taxiX-.089,-.064,(z+Z)*.5,.197,.152,Z-z,c,M.CONCRETE)
 }
 p.beam([taxiX,.139-apron,-144],[taxiX,-.049,-140.107],.151,.166,curb,M.CONCRETE)
 car.box(outerX-.069,.04,-119.46,.152,.136,41.289,curb,M.CONCRETE)
 for(const z of [-101.869,-122.857,-136.991])stopsign(p.sub(nearX,z,-pi/2),l)
 for(let i=0;i<3;i++)hoop(p.sub(rackX,rackZ+i*.957,-pi/2),l,[0,0xa5c556,0x384748][i])
 depotBin(p.sub(-196.231,-131.914),l)
 warning(p.sub(-203.72,-105.269),l,2.551,.557,.009)
 if(!l)return
 for(const z of [-136.641,-125.866,-103.614])arrow(car.sub(-188.286,z),0,.006)
 for(const z of [-137.483,-130.579,-123.677,-116.775,-109.873,-103.221]){
  car.flat(-192.068,.006,z,1.303,.082,cream,M.WHITELINE)
 }
 for(const [v,n] of [[-127.811,'ONLY'],[-125.877,'LOADING']])pavementWord(car.sub(-191.401,v),n,2.045,1.238,.006)
 for(let z=-138.573;z<=-104;z+=3.751)car.flat(-189.989,.007,z,.091,1.483,cream,M.WHITELINE)
 for(const [x,z]of [[-195.681,-125.104],[-195.927,-102.333]]){
  p.pole(x,z,.003,.012,.352,0x5f5b50,M.METAL,.353,18)
  p.pole(x,z,.016,.009,.293,0x878177,M.METAL,.293,18)
  for(let k=-4;k<=4;k++)p.flat(x,.026,z+k*.052,.498-abs(k)*.04,.018,0x575448)
 }
}
export function forecourt(world,insert){
 const g=world.nav
 insert(-193,-93,court,null,56)
 for(const item of spots){
  const [x,z,a,t]=item,[w,d]=specs[t]
  g.rect(new Frame(null,x,z,a),0,0,w-.122,d-.067,.083)
  world.lotCars.push(item)
 }
 for(const [x,z,w,d]of beds)g.rect(new Frame(null,x,z),0,0,w,d,.037)
 for(const z of [-101.869,-122.857,-136.991])g.disc(nearX,z,.055)
 g.disc(...well,.733);g.disc(...column,.365)
 g.rect(new Frame(null,rackX,rackZ+.957),0,0,1.957,2.529,.086)
 g.rect(new Frame(null,-196.231,-131.914),0,0,.66,.66,.015)
 world.light.add(column[0]+1.067,column[1],6.58,.582)
}
