// Street furniture and markings at the Lowell bike filter. The traffic
// islands are in the city's road outlines. Each tree belongs to the
// canopy survey so that it casts the same shadow as the rest of the block.
import {diamond,reflectorPost,blockBlades} from './localSigns.js'
import {pic,textFit} from './atlas.js'
import {Frame,up} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {bush,tuft} from './garden.js'

const steel=0x898983,paint=0xd9d5bf
const x=170.68,z=1695.72
const islands=[[168.228,1695.527,-1],[172.943,1695.633,1]]
const postR=.124

function island(f,l,X,Z,side){
 const p=f.sub(X-x,Z-z,.034*side,.137)
 const r=rng(X*31+Z)
 reflectorPost(p,l)
 if(!l)return
 for(const [d,k,w,h] of [[.5,.14,.255,.16],[.966,.638,.38,.256],[1.526,1.004,.339,.229],
                          [1.699,.434,.285,.173],[1.676,-.601,.389,.219],[1.088,-.395,.345,.202]]){
  bush(p,d*side,0,k,w,h,r.pick([0x446135,0x576536,0x49532d]),r,l)
 }
 if(l===2)for(let i=0;i<22;i++){
  const d=r.b(.37,1.737)
  tuft(p,d*side,-.015,r.b(-.584,.671)*d+.128,.191,r.b(.091,.218),0x65733d,r)
 }
}

function center(b,_,level){
 const f=new Frame(b,x,z)
 for(const side of islands)island(f,level,...side)
 // The central white delineator has a narrow amber reflector at the top.
 f.pole(0,0,.007,.041,.168,0x494941,M.METAL,.137,9)
 f.pole(0,0,.048,1.036,.049,0xe5e2d6,M.MATTE,.045,9)
 if(!level)return
 f.pole(0,0,.039,.123,.099,0x77766d,M.METAL,.063,10)
 for(const y of [.238,.648,.888])f.pole(0,0,y,.089,.051,0xcca066,M.MATTE,.05,10,false)
 for(const a of [0,pi]){
  const g=f.sub(0,0,a)
  g.disk(0,1.064,.052,.099,.103,0xd9a158,M.METAL,12)
  g.disk(0,1.064,.055,.082,.087,0xd29247,M.MATTE,12)
 }
 if(level===2)for(let i=0;i<4;i++){
  const a=(i+.5)*pi*.5
  f.pole(.13*cos(a),.13*sin(a),.042,.017,.014,0xb4aea1,M.METAL,.014,6)
 }
 // Faded ring and opposing arrows. The tail of each arrow is in the
 // narrowest part of its bike passage. Both heads point away from it.
 const edge=(i,r)=>f.p(r*cos(i*pi/16),.017,r*sin(i*pi/16))
 for(let i=0;i<32;i++){
  b.quad(edge(i,.463),edge(i+1,.463),edge(i+1,.521),edge(i,.521),0xc5a568,M.WHITELINE,up)
 }
 for(const s of [-1,1]){
  const q=f.sub(s*1.024,0,s>0?pi:0)
  q.flat(0,.016,.151,.145,1.394,paint,M.WHITELINE)
  for(const k of [-1,1])q.sub(k*.163,.673,k*.732).flat(0,.018,0,.14,.493,paint,M.WHITELINE)
 }
}


// These two junctions still have the smaller black lettering on white
// metal blades. The block number is printed at the right on each side.
const noOutlet=[176.803,1811.074],namePole=[164.374,1814.804]
export function localStop(q,street,side,l){
 if(!l)return
 // Yellow W4-4P panel, just below the octagon.
 const sign=pic('Bryant cross traffic warning',272,102,(c,w,h)=>{
  c.fillStyle='#ffbf29';c.fillRect(0,0,w,h)
  c.lineWidth=3;c.strokeStyle='#342b17'
  c.beginPath();c.roundRect(5,5,w-10,h-10,10);c.stroke()
  textFit(c,'CROSS TRAFFIC',136,29,239,34,'Narrow',600,'#28251e',.7)
  textFit(c,'DOES NOT STOP',136,73,241,34,'Narrow',610,'#28251e',.7)
 })
 q.box(0,1.813,.056,.737,.289,.022,0x7e7f77,M.METAL)
 q.front(0,1.813,.069,.729,.278,0xffffff,M.SIGN,sign)
 if(street==='Lowell Avenue'&&!side&&q.x<170){
  blockBlades(q.sub(0,0,-q.a),2.913,'LOWELL','200','1700')
 }
}

function tennyson(b,h,l){
 const q=new Frame(b,...noOutlet,-.024,h[0])
 q.pole(0,0,0,2.637,.032,0xb3b4ad,M.METAL,.032,l?9:6)
 const y=2.375
 diamond(q,y,.518,.037,0xf4c446)
 diamond(q.sub(0,0,pi),y,.517,-.034,0x94948b)
 const t=new Frame(b,...namePole,.013,h[1])
 t.pole(0,0,0,2.575,.036,0xa4a397,M.METAL,.036,l?9:6)
 if(!l)return
 blockBlades(t,2.57,'TENNYSON','200','1700')
 diamond(q,y,.501,.04,0x312e20)
 diamond(q,y,.489,.043,0xf9c329)
 const label=pic('Bryant above Tennyson',132,77,(c,w,h)=>{
  textFit(c,'NO',66,18,59,33,'Narrow',620,'#272419',2.5)
  textFit(c,'OUTLET',66,58,129,33,'Narrow',620,'#272419',2.4)
 })
 q.front(0,y-.008,.047,.637,.365,0xffffff,M.SIGN,label)
 if(l===2)for(const d of [-.279,.27])q.disk(0,y+d,.051,.011,.011,steel,M.METAL,6)
}

// Small red and white parking signs on the verges beside the bicycle
// filter. The eastern post sits just north of the neighborhood book box.
export const lowellSigns=[[164.27,1696.23,-1.865,1],[176.84,1697.086,1.829,-1]]
function parkingPlate(b,[x,z,a,dir,y],l){
 const q=new Frame(b,x,z,a,y),h=2.162
 q.pole(0,0,-.047,h+.284,.032,steel,M.METAL,.031,l?9:5)
 q.box(0,h,.045,.324,.471,.021,0xbab7ac,M.METAL)
 const label=pic('Lowell parking '+dir,110,163,(c,w,h)=>{
  const red='#a8312b'
  c.fillStyle='#efece2';c.fillRect(0,0,w,h)
  c.strokeStyle=red;c.lineWidth=3
  c.beginPath();c.roundRect(4,4,w-8,h-8,9);c.stroke()
  textFit(c,'NO',55,29,76,36,'Narrow',730,red,1)
  textFit(c,'PARKING',55,61,94,24,'Narrow',660,red,.4)
  textFit(c,'ANY',55,89,87,24,'Narrow',700,red,1.3)
  textFit(c,'TIME',55,113,84,24,'Narrow',690,red,1.3)
  c.fillStyle=red;c.beginPath()
  for(const [x,y] of [[-39,-4],[13,-4],[12,-11],[39,0],[12,11],[13,4],[-39,4]])
   c.lineTo(55+x*dir,139+y)
  c.closePath();c.fill()
 })
 q.front(0,h,.057,.321,.467,0xffffff,M.SIGN,label)
 if(!l)return
 q.pole(0,0,-.046,.116,.056,0x888681,M.METAL,.051,9)
 for(const d of [-.193,.191]){
  q.box(0,h+d,0,.069,.028,.086,0x858480,M.METAL)
  q.pole(0,0,h+d-.015,.03,.038,0xbfbdb3,M.METAL,.038,8)
  q.disk(0,h+d,.058,.009,.009,steel,M.METAL,7)
 }
}
export function lowellFilter(nav,insert){
 for(const row of lowellSigns){
  const [X,Z]=row
  insert(X,Z,parkingPlate,[...row,nav.height(X,Z)],.5)
 }
 insert(170.641,1813.084,tennyson,[nav.height(...noOutlet),nav.height(...namePole)],8.095)
 insert(x,z,center,null,5.48)
}
export function lowellWalls(nav){
 for(const [X,Z] of lowellSigns)nav.disc(X,Z,.058)
 nav.disc(x,z,postR)
 nav.disc(...noOutlet,.058)
 nav.disc(...namePole,.065)
 for(const [X,Z] of islands)nav.disc(X,Z,.135)
}
