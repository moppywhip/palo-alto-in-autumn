// Low silver poles along the parking block. Their small oval heads and
// two-sided banners are distinct from the signal poles at El Camino.
import {M,pi,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {ash,sidewalk} from './calAshPlan.js'

const half=pi/2,alum=0xb2b9b6,shadow=0x646e70,grey=0x919a99,steel=0x444d51
// u, v, direction of light arm in avenue frame, banner design
export const lights=[
 [121.412,9.848,pi],[157.854,10.575,pi,1],
 [186.071,-5.094,0],[188.041,9.984,pi,2],
 [235.767,-6.384,0,1],[271.036,-10.941,0],
 [288.424,-10.391,0],[252.81,99.379,half]
]
const bolts=(q,l)=>{
 q.pole(0,0,0,.046,.184,grey,M.METAL,.177,8)
 if(!l)return
 for(let s of [-1,1])for(let r of [-1,1]){
  q.pole(s*.096,r*.096,.038,.054,.023,shadow,M.METAL,.022,6)
  q.pole(s*.096,r*.096,.085,.023,.013,alum,M.METAL,.012,6)
 }
}
function pennant(q,n,l){
 const width=.715,h=1.741
 // Two horizontal stays and a stitched strip down the leading edge.
 for(let y of [3.985,5.757]){
  q.pole(0,0,y-.036,.086,.096,shadow,M.METAL,.095,9)
  q.pipe([0,y,0],[.873,y,0],.024,grey,M.METAL,.024,7)
  q.ball(.878,y,0,.034,alum,M.METAL,.034,.034,6)
 }
 q.box(.477,4.869,0,width,h,.018,n===1?0x78a335:0x457b8b,M.FABRIC)
 if(!l)return
 const uv=pic('Cal Ave • banner '+n,128,304,c=>{
  c.fillStyle=n===1?'#abc634':'#488e96';c.fillRect(0,0,128,304)
  const shades=n===1?['#457449','#83a32c','#f6d557','#235c51']:['#275c6a','#71b8ae','#f3c847','#abca6c']
  for(let j=0;j<6;j++){
   const x=j%2?129:0,y=142+28*j,dx=j%2?-1:1
   c.fillStyle=shades[j%4];c.beginPath();c.moveTo(x,y)
   c.bezierCurveTo(x+dx*15,y-54,x+dx*57,y-57,x+dx*116,y-61)
   c.bezierCurveTo(x+dx*96,y-25,x+dx*46,y+12,x,y)
   c.fill()
  }
  c.fillStyle='#f9f5e7';c.fillRect(0,0,128,62)
  textFit(c,'CALIFORNIA',64,18,106,19,'Sans',650,'#38736b',1)
  textFit(c,'AVENUE',64,43,103,22,'Sans',730,'#397552',1.7)
  textFit(c,'PALO ALTO',64,286,108,15,'Sans',660,'#fffdf5',1.4)
 })
 for(const k of [0,pi])q.sub(.477,0,k).front(0,4.869,.012,width-.01,h-.022,0xffffff,M.SIGN,uv)
 q.box(.122,4.868,0,.026,h,.028,0xd3d1a4,M.FABRIC)
}
function standard(b,[u,v,a,n],l){
 const q=ash(b).sub(u,v,a,sidewalk)
 bolts(q,l)
 q.pole(0,0,.039,7.135,.091,alum,M.METAL,.054,l===2?11:7)
 q.pole(0,0,7.161,.056,.061,grey,M.METAL,.055,8)
 const path=[[0,7.016,0],[0,7.183,.671],[0,7.349,1.291],[0,7.418,1.788]]
 for(let j=0;j<3;j++)q.pipe(path[j],path[j+1],.042,grey,M.METAL,.038,8)
 q.ball(0,7.41,2.03,.147,grey,M.METAL,.081,.394,11)
 q.box(0,7.361,2.091,.262,.044,.48,steel,M.METAL)
 q.box(0,7.332,2.138,.237,.028,.327,0xffefcc,M.GLOW)
 if(n)pennant(q.sub(0,0,half),n,l)
 if(!l)return
 for(let y of [6.944,7.067])q.pole(0,0,y,.038,.081,shadow,M.METAL,.084,9)
 q.box(0,.621,.083,.093,.278,.026,grey,M.METAL)
 q.box(0,1.552,.079,.062,.134,.026,0x405463,M.METAL)
 for(let i=0;i<4;i++)q.box(0,1.582-.019*i,.093,.036,.006,.004,alum,M.METAL)
 if(l===2){
  q.box(0,7.442,1.804,.178,.086,.326,alum,M.METAL)
  for(let j=0;j<6;j++)q.box(0,7.483,j*.062+1.77,.157,.046,.025,grey,M.METAL)
 }
}

export const stationSign=[303.054,8.807]
function direction(b,[u,v],l){
 const q=ash(b).sub(u,v,pi-.192,sidewalk)
 bolts(q,l)
 q.pole(0,0,.032,3.82,.059,grey,M.METAL,.051,9)
 q.pole(0,0,3.85,.065,.053,alum,M.METAL,.034,8)
 const s=q.sub(0,0,-.307)
 s.box(0,2.08,.064,1.143,.537,.039,0x1c6d53,M.METAL)
 q.box(0,2.959,.057,.612,.741,.027,0xe8e6df,M.METAL)
 if(!l)return
 const uv=pic('Cal Ave / Train station arrow',256,119,c=>{
  c.fillStyle='#176c54';c.fillRect(0,0,256,119)
  c.lineWidth=4;c.strokeStyle='#e4eede';c.strokeRect(4,4,248,111)
  textFit(c,'TRAIN',101,36,128,37,'Narrow',650,'#fff',1)
  textFit(c,'STATION',101,83,157,37,'Narrow',650,'#fff',1)
  c.fillStyle='#fff';c.fillRect(211,35,10,63)
  c.beginPath();c.moveTo(192,50);c.lineTo(216,16);c.lineTo(240,50);c.closePath();c.fill()
 })
 s.front(0,2.08,.085,1.14,.534,0xffffff,M.SIGN,uv)
 const tile=pic('Cal Ave / skating',128,164,c=>{
  c.fillStyle='#ebeae2';c.fillRect(0,0,128,164)
  c.lineWidth=3;c.strokeStyle='#303538';c.strokeRect(4,4,120,156)
  for(const [i,t] of ['Skateboarding','and','Rollerblading','Prohibited'].entries())
   textFit(c,t,64,22+i*26,107,i===1?14:19,'Narrow',650,'#343330')
  c.beginPath();c.moveTo(24,120);c.lineTo(106,120);c.stroke()
  textFit(c,'PALO ALTO',64,139,95,12,'Sans',620,'#393e37')
 })
 q.front(0,2.959,.073,.608,.734,0xffffff,M.SIGN,tile)
 for(let y of [1.926,2.231,2.661,3.24])
  q.pole(0,0,y,.055,.069,alum,M.METAL,.07,9)
}

export const parkingPosts=[[270.41,102.68],[278.84,102.69]]
function curbSign(b,[u,v],l){
 const q=ash(b).sub(u,v,0,sidewalk)
 q.pole(0,0,0,2.692,.035,grey,M.METAL,.034,7)
 q.box(0,2.391,.037,.334,.467,.023,0xf3f0da,M.METAL)
 if(!l)return
 const uv=pic('Sherman / curb sign',108,144,c=>{
  c.fillStyle='#f0efe2';c.fillRect(0,0,108,144)
  c.strokeStyle='#aa3028';c.lineWidth=3;c.strokeRect(4,4,100,136)
  textFit(c,'NO',54,39,60,34,'Sans',730,'#aa3028')
  textFit(c,'PARKING',54,76,92,23,'Narrow',730,'#aa3028')
  c.beginPath();c.moveTo(18,113);c.lineTo(90,113);c.stroke()
  for(const x of [18,90]){
   const d=x===18?10:-10
   c.beginPath();c.moveTo(x+d,106);c.lineTo(x,113);c.lineTo(x+d,120);c.stroke()
  }
 })
 q.front(0,2.391,.052,.33,.462,0xffffff,M.SIGN,uv)
 for(const y of [2.224,2.578])q.box(0,y,-.027,.199,.033,.033,alum,M.METAL)
}
export const serviceMeter=[253.073,91.481]
function meter(b,[u,v],l){
 const q=ash(b).sub(u,v,half,.151)
 q.pole(0,0,0,1.115,.051,grey,M.METAL,.049,8)
 q.box(0,1.088,0,.173,.279,.129,steel,M.METAL)
 q.ball(0,1.213,0,.132,shadow,M.METAL,.152,.089,9)
 q.box(0,1.229,.072,.141,.085,.033,0x424d53,M.GLASS)
 if(l){
  q.box(0,1.228,.093,.085,.041,.01,0x94b0a6,M.PLA)
  q.box(.033,1.128,.074,.056,.017,.025,shadow,M.METAL)
  q.pole(0,0,.011,.074,.079,alum,M.METAL,.069,8)
 }
}

// Park Boulevard's printed mesh is mounted on a continuous line of red
// water barriers. Keep each module clear of the entrance off the alley.
export const fence=[239.398,59.619,8,1.884]
function colorPanel(i){
 return pic('Park / screen '+i,299,208,c=>{
  const rand=rng(i*375+77)
  const water=['#197991','#705878','#894749','#775e48','#446373']
  c.fillStyle=['#7f9f69','#a5aa57','#5b965e','#c6ac5c'][i%4]
  c.fillRect(0,0,299,208)
  const sweep=(top,span,col,offset=0)=>{
   c.fillStyle=col;c.beginPath()
   for(let j=0;j<=25;j++){
    let x=j*12,y=top+span*Math.sin(j*.26+offset+i*6.5)
    if(!j)c.moveTo(x,y)
    else c.lineTo(x,y)
   }
   c.lineTo(302,209);c.lineTo(0,209);c.closePath();c.fill()
  }
  sweep(56,43,'#7b9fc0')
  sweep(112,32,water[i%5],2.54)
  sweep(178,54,'#607b38',.22)
  for(let [x,y,a,r,h,col] of [[74,112,-.471,41,108,'#e66937'],[151,79,.662,32,92,'#d59534'],[238,144,-.912,32,88,'#a54858']]){
   c.save();c.translate(x,y);c.rotate(a+i*.523)
   c.fillStyle=col;c.beginPath();c.moveTo(0,-h)
   c.bezierCurveTo(r*1.8,0,r*.879,h,0,h);c.bezierCurveTo(-r*1.7,h/2,-r,-h*.6,0,-h);c.fill()
   c.strokeStyle='#39453c';c.lineWidth=3
   c.beginPath();c.moveTo(0,-h*.807);c.lineTo(0,h)
   for(let n=-3;n<=3;n++){
    const z=n*h/5
    for(let d of [-1,1]){
     c.moveTo(0,z+.172*h);c.lineTo(d*(1-Math.abs(n)/8)*r*.689,z-.12*h)
    }
   }
   c.stroke();c.restore()
  }
  for(let j=0;j<2800;j++){
   c.fillStyle=rand()>.5?'rgba(21,26,21,.22)':'rgba(249,236,214,.22)'
   c.fillRect(rand()*299,rand()*208,2.54,2.63)
  }
  c.fillStyle='rgba(40,45,40,.19)'
  for(let j=1;j<300;j+=4)c.fillRect(j,0,1,208)
  for(let j=1;j<208;j+=4)c.fillRect(0,j,299,1)
 })
}
function printedMesh(b,[u,v,n,pitch],l){
 const f=ash(b).sub(u,v,-half,.019)
 const red=0xa83924
 for(let j=0;j<n;j++){
  const q=f.sub(-pitch*(j+.5),0)
  q.box(0,.142,0,pitch-.028,.284,.579,red,M.MATTE)
  q.box(0,.486,0,pitch-.024,.522,.317,0xcd4428,M.MATTE)
  q.box(0,1.399,0,pitch-.042,1.291,.045,0x617458,M.FABRIC)
  q.pole(pitch*.5,0,.372,1.777,.025,steel,M.METAL,.025,7)
  q.pipe([-pitch*.5,2.051,0],[pitch*.5,2.051,0],.023,steel,M.METAL,.023,6)
  if(l){
   for(const side of [-1,1]){
    const p=q.sub(0,0,side===1?0:pi)
    p.front(0,1.407,.026,pitch-.058,1.267,0xffffff,M.SIGN,colorPanel(j%4))
    for(const d of [-1,1]){
     p.box(.556*d,.517,.161,.285,.115,.013,0x672618,M.MATTE)
     p.box(.379*d,.351,.195,.099,.241,.185,0xb63e24,M.MATTE)
    }
    for(let k=0;k<3;k++)p.box(-pitch*.479,1.017+.453*k,.024,.095,.026,.026,grey,M.METAL)
   }
   q.pole(.481,0,.743,.041,.093,0x64312a,M.MATTE,.088,9)
  }
 }
 f.pole(-pitch*n,0,.372,1.777,.025,steel,M.METAL,.025,7)
}

export function midblockLights(world,insert){
 const f=ash(null),g=world.nav
 const point=(row,fn,r)=>{
  const q=f.sub(row[0],row[1])
  g.disc(q.x,q.z,r,0,true)
  insert(q.x,q.z,fn,row,8.32)
 }
 for(const row of lights){
  const [u,v,a]=row
  const q=f.sub(u,v,a).sub(0,2.078)
  world.light.add(q.x,q.z,8.184,.617)
  point(row,standard,.134)
 }
 point(stationSign,direction,.093)
 for(const p of parkingPosts)point(p,curbSign,.077)
 point(serviceMeter,meter,.083)
 const [u,v,n,d]=fence
 g.rect(f,u,v+.5*n*d,.588,d*n-.02,.027)
 const centre=f.sub(u,v+.5*n*d)
 insert(centre.x,centre.z,printedMesh,fence,.5*n*d+1)
}
