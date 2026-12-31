// The station-side walls turn with the curve of the curb. See the
// attribution and location of the real flower mural in references/calPark.md.
import {M,pi,rng,cos,sin} from './palette.js'
import {pic} from './atlas.js'
import {seatBoards,publicBench} from './calParkSeats.js'
import {floor,extent,local} from './calParkFrame.js'
import {inside} from './mesh.js'
import {pots,bush,tuft} from './garden.js'
import {gardenGate,lead,stone,stucco,white,tile,eaves,ink} from './calParkSpans.js'

// An original painting for the wall, with loose, fan-shaped leaves and
// layers of curled orange petals. Every stroke is generated in the atlas.
function flowers(c,w,h){
 const r=rng(149)
 c.save()
 c.scale(w/832,h/320)
 const base=c.createLinearGradient(0,0,132,320)
 base.addColorStop(0,'#225352');base.addColorStop(.46,'#204b48');base.addColorStop(1,'#172f39')
 c.fillStyle=base;c.fillRect(0,0,832,320)
 c.lineCap='round'
 function leaf(x,y,a,len,width,side,col){
  c.save();c.translate(x,y);c.rotate(a);c.scale(side,1)
  c.beginPath();c.moveTo(0,0)
  c.bezierCurveTo(-width*.9,-len*.16,-width*.63,-len*.63,width*.63,-len)
  c.quadraticCurveTo(width*.13,-len*.657,width*.32,-len*.516)
  c.quadraticCurveTo(width*.496,-len*.251,0,0);c.fillStyle=col;c.fill()
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-width*.41,-len*.55,width*.512,-len*.927)
  c.lineWidth=2;c.strokeStyle='rgba(119,192,154,.49)';c.stroke()
  c.restore()
 }
 for(let [x,y,a] of [[-32,337,.322],[153,246,-.321],[207,373,.019],[443,209,-.727],[536,386,.272],[702,342,-.277],[810,321,.078],[844,121,-.965]]){
  for(let i=0;i<8;i++){
   leaf(x,y,a+r.b(-1.16,1.08),r.b(79,242),r.b(18,49),i%2?1:-1,r.pick(['#33786a','#316b5b','#206678','#267c87','#285d45','#529369']))
  }
 }
 function blossom(x,y,size,lean,slant){
  c.save();c.translate(x,y);c.rotate(lean);c.scale(size,size*slant)
  const shades=['#9d351d','#cc4217','#ee6221','#ff9222']
  for(let j=0;j<4;j++){
   const n=13-j*2,L=104-j*21
   for(let i=0;i<n;i++){
    c.save();c.rotate(2*pi*(i/n)+j*.407+r.b(-.114,.114));c.scale(r.b(.91,1.074),r.b(.81,1.056))
    const S=L*.359
    c.beginPath();c.moveTo(-1,-L*.113)
    c.bezierCurveTo(-S*.427,-L*.454,-S*1.214,-L*.767,-S*.81,-L*.946)
    c.bezierCurveTo(-S*.3,-L*1.138,S*.859,-L*1.023,S*.832,-L*.817)
    c.quadraticCurveTo(S*.832,-L*.527,-1,-L*.113)
    const a=c.createLinearGradient(0,-L,0,-L*.24)
    a.addColorStop(0,j>1?'#ffb448':'#fc7832');a.addColorStop(.38,shades[j]);a.addColorStop(1,'#751f1e')
    c.fillStyle=a;c.fill();c.strokeStyle='#f6a849';c.lineWidth=2.11;c.stroke()
    c.beginPath();c.moveTo(-S*.669,-L*.94);c.bezierCurveTo(-S*.216,-L*.939,S*.709,-L*.712,-S*.104,-L*.329)
    c.strokeStyle='#f6b759';c.lineWidth=1.801;c.stroke()
    c.beginPath();c.moveTo(-S*.514,-L*.909);c.quadraticCurveTo(S*.309,-L*.756,S*.028,-L*.512)
    c.strokeStyle='#c4491e';c.lineWidth=2.131;c.stroke()
    c.restore()
   }
  }
  for(let j=0;j<17;j++){
   const a=j*2.399,rho=1+j*.827
   c.beginPath();c.arc(rho*cos(a),rho*sin(a),r.b(2.8,4.13),0,2*pi)
   c.fillStyle=r.pick(['#ebb346','#ff9b21','#cf4721']);c.fill()
  }
  c.restore()
 }
 for(let p of [[108,226,.77,-.379,.874],[247,152,1.308,.327,.846],[385,262,.832,-.124,.866],[531,119,1.019,-.428,.953],[667,195,1.153,.331,.885],[791,88,.573,.639,.911]])blossom(...p)
 for(let i=0;i<1114;i++){
  c.fillStyle=i%2?'rgba(255,202,156,.106)':'rgba(34,49,46,.16)'
  c.fillRect(r()*832,r()*320,r.b(.37,2.94),r.b(.39,1.77))
 }
 c.restore()
}

function segment(f,x,z,X,Z){
 const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(z-Z,x-X))
 q.width=Math.hypot(X-x,Z-z)
 return q
}
function screen(q,l,g,h,d=.285,cap=false){
 const w=q.width
 if(g){g.rect(q,0,-d/2,w,d,.048);return}
 q.box(0,h/2,-d/2,w+.053,h,d,stucco,M.STUCCO,31)
 if(cap){
  q.box(0,h+.045,-d/2,w+.138,.106,d+.239,eaves,M.PLANK)
  for(let s of [-1,1]){
   const p=(x,y)=>q.p(x,h+.061+.381*y,-d/2+s*(1-y)*(.243+d/2))
   q.b.quad(p(-s*w/2,0),p(s*w/2,0),p(s*w/2,1),p(-s*w/2,1),tile,M.FRENCH_TILE)
  }
  q.box(0,h+.457,-d*.5,w+.13,.093,.172,tile,M.FRENCH_TILE)
 }else q.box(0,h+.019,-d/2,w+.071,.069,d+.046,white,M.STUCCO)
}
function service(q,l){
 q.box(0,1.211,.024,q.width-.851,2.233,.091,white,M.STUCCO)
 for(let s of [-1,1]){
  q.front(s*(q.width-.972)*.25,1.212,.079,(q.width-.979)*.493,2.121,0xd6cab4,M.METAL)
  q.box(.104*s,1.183,.119,.057,.151,.044,lead,M.METAL)
  if(l)for(let y of [.356,2.017])q.box((q.width-.984)*.472*s,y,.101,.095,.041,.046,stone,M.METAL)
 }
}
function seat(q,l,g,x,w){
 if(g)publicBench(g,q.sub(x,.468,0,.143),w,'California Avenue by the station')
 else seatBoards(q.sub(x,.468,0,.143),w,l,0x714833,lead)
}
function papers(f,l,g){
 const q=f.sub(337.283,30.231,pi+.074)
 if(g){g.rect(q,0,0,1.19,.536,.049);return}
 for(let [x,h] of [[-.279,1.118],[.283,.947]]){
  const blue=x<0?0x1d4984:0x2360ae
  q.box(x,.141+h*.5,0,.518,h,.443,blue,M.METAL)
  q.box(x,.156+h,.018,.556,.073,.49,blue,M.METAL)
  q.front(x,h-.073,.228,.429,.317,ink,M.GLASS)
  q.front(x,h-.069,.233,.341,.258,0xb8b69d,M.FABRIC)
  if(!l)continue
  q.box(x,h-.273,.261,.352,.034,.068,stone,M.METAL)
  for(let i=0;i<3;i++)q.front(x,h+.013-i*.044,.239,.246,.016,lead)
  q.front(x,h-.416,.227,.364,.061,0xbac8d3)
 }
}

const frontage=[
 279.67,13.161,279.679,15.348,289.583,15.794,289.612,17.079,296.874,17.284,
 300.344,16.543,307.833,18.199,307.852,19.325,311.509,19.763,311.511,21.171,
 316.406,22.378,321.066,24.429,326.578,25.963,327.393,26.843,329.693,27.694,
 329.828,29.461,332.663,30.408,335.538,31.133,344.607,31.591,344.658,28.787,
 337.605,28.292,334.977,27.018,330.23,23.834,326.689,22.166,320.796,21.576,
 314.87,18.692,311.604,17.187,310.074,14.171,308.316,14.285,306.834,13.71,302.08,13.137
]
export const wallGrade={
 extent:extent(279.6,13.102,344.721,31.645),
 grade(x,z){
  const [u,v]=local(x,z)
  return inside(u,v,frontage)?.143:null
 }
}
export function stationWall(f,l,g){
 if(!g)floor(f,frontage,.143,0xbeaf99,M.CONCRETE)
 const gate=f.sub(293.682,14.673,pi+.026)
 gardenGate(gate,l,g,6.213,'',1.269,2.049)
 for(let s of [-1,1]){
  if(g)g.post(gate,1.945*s,.446,.293)
  else pots(gate,1.945*s,.448,rng(340+s),l,1.135)
 }
 const connections=[
  [296.803,14.714,297.046,14.08,3.068],
  [297.045,14.077,300.634,14.189,3.061],
  [300.634,14.188,300.605,15.693,3.073],
  [300.605,15.693,307.807,17.747,3.112],
  [307.807,17.747,307.793,18.836,3.099],
  [307.793,18.836,311.392,19.194,3.071],
  [311.392,19.194,311.521,20.341,3.062],
  [311.521,20.341,316.521,21.417,3.316],
  [316.521,21.417,321.046,23.751,3.277],
  [321.046,23.751,326.811,25.047,3.275],
  [326.811,25.047,327.505,26.186,3.269],
  [327.505,26.186,329.483,26.86,3.253]
 ]
 for(let i=0;i<connections.length;i++){
  const [x,z,X,Z,h]=connections[i],q=segment(f,x,z,X,Z)
  const capped=i===7||i===8||i===9
  screen(q,l,g,h,capped?1.046:.329,capped)
  if(i===7||i===9)for(let s of [-1,1])seat(q,l,g,s*(i===9?1.624:1.23),1.96)
  if(i===8)seat(q,l,g,0,2.139)
  if(g)continue
  if(i!==2&&i!==4&&i!==6&&i!==10)q.flat(0,.146,.603,q.width-.387,1.217,0xb97859,M.BRICKWALK)
  if(i===1||i===5)service(q,l)
  if(i===3)q.front(0,1.622,.011,q.width-.045,2.965,0xffffff,M.SIGN,pic('Cal Park • dahlias',832,320,flowers))
  if(i===7||i===9)for(let u of [-1.809,1.81]){
   q.box(u,2.565,.083,.139,.299,.157,stone,M.METAL)
   q.front(u,2.548,.166,.118,.22,0xffdfa5,M.GLOW)
  }
 }
 const portal=f.sub(331.022,27.404,pi+.329)
 gardenGate(portal,l,g,3.329,'159',.837,1.611)
 screen(segment(f,332.583,27.942,335.198,28.926),l,g,3.195)
 screen(segment(f,335.198,28.926,335.093,30.547),l,g,3.162)
 papers(f,l,g)
 if(!g){
  // The trees frame the sitting area. A small grate and
  // mulch ring let the roots emerge between the seats and the curb.
  for(let [u,v] of [[314.25,19.85],[324.207,23.0]]){
   const a=f.sub(u,v,.218)
   a.flat(0,.148,0,.931,.938,0x645448,M.SOIL)
   if(l)for(let x of [-.423,.423]){
    a.flat(x,.153,0,.093,.931,stone,M.CONCRETE)
    a.flat(0,.153,x,.751,.085,stone,M.CONCRETE)
   }
  }
  const r=rng(155)
  for(let x of [334.416,334.88,335.39,335.792,341.241,342.01,342.65,343.218]){
   const z=x>340?30.559:29.496
   bush(f,x,.147,z,.65,r.b(.864,1.606),r.pick([0x566440,0x5a7140,0x47603b]),r,l)
   if(l)tuft(f,x,.141,z-.26,.686,.478,0x8e9754,r)
  }
 }
}
