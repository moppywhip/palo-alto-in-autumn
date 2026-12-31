// Street furniture and markings at the Lowell bike filter. The traffic
// islands are in the city's road outlines. Each tree belongs to the
// canopy survey so that it casts the same shadow as the rest of the block.
import {pic,textFit} from './atlas.js'
import {Frame,up} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {bush,tuft} from './garden.js'

const steel=0x898983,paint=0xd9d5bf
const x=170.68,z=1695.72
const islands=[[168.228,1695.527,-1],[172.943,1695.633,1]]
const postR=.124

function diamond(f,h,w,z,c){
 const p=f.p(0,h,z)
 const corners=[[0,w],[w,0],[0,-w],[-w,0]].map(([u,v])=>f.p(u,h+v,z))
 for(let k=0;k<4;k++)f.b.tri(p,corners[(k+1)%4],corners[k],c,M.METAL)
}

function island(f,l,X,Z,side){
 const p=f.sub(X-x,Z-z,.034*side,.137)
 const r=rng(X*31+Z)
 p.box(0,.489,0,.18,.987,.178,0x583d2b,M.PLANK)
 for(const a of [0,pi]){
  const face=p.sub(0,0,a)
  diamond(face,.838,.307,.097,0x796039)
  diamond(face,.838,.298,.1,0xe4a728)
  if(l){
   diamond(face,.838,.281,.103,0x956a21)
   diamond(face,.838,.274,.106,0xe6a527)
   for(const y of [.657,1.013])face.disk(0,y,.11,.012,.012,steel,M.METAL,6)
  }
 }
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
function blockName(q,label,number,y){
 const w=label==='TENNYSON'?1.106:.918,h=.179
 q.box(0,y,0,w,h,.028,0xa7a598,M.METAL)
 const uv=pic('Bryant blade '+label+' '+number,248,48,(g,W,H)=>{
  g.fillStyle='#e4e3d8';g.fillRect(0,0,W,H)
  g.lineWidth=2;g.strokeStyle='#a3a097';g.strokeRect(1,1,W-2,H-2)
  textFit(g,label,95,25,176,39,'Narrow',630,'#212626',1.6)
  textFit(g,number,214,31,50,19,'Sans',530,'#343934',.2)
 })
 for(const a of [0,pi])q.sub(0,0,a).front(0,y,.017,w-.002,h,0xffffff,M.SIGN,uv)
}
function names(p,y,street,block,number){
 p.box(0,y+.042,0,.071,.414,.068,steel,M.METAL)
 blockName(p,street,block,y+.172)
 blockName(p.sub(0,0,pi*.5),'BRYANT',number,y-.023)
}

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
  names(q.sub(0,0,-q.a),2.913,'LOWELL','200','1700')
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
 names(t,2.57,'TENNYSON','200','1700')
 diamond(q,y,.501,.04,0x312e20)
 diamond(q,y,.489,.043,0xf9c329)
 const label=pic('Bryant above Tennyson',132,77,(c,w,h)=>{
  textFit(c,'NO',66,18,59,33,'Narrow',620,'#272419',2.5)
  textFit(c,'OUTLET',66,58,129,33,'Narrow',620,'#272419',2.4)
 })
 q.front(0,y-.008,.047,.637,.365,0xffffff,M.SIGN,label)
 if(l===2)for(const d of [-.279,.27])q.disk(0,y+d,.051,.011,.011,steel,M.METAL,6)
}

export function lowellFilter(nav,insert){
 insert(170.641,1813.084,tennyson,[nav.height(...noOutlet),nav.height(...namePole)],8.095)
 insert(x,z,center,null,5.48)
}
export function lowellWalls(nav){
 nav.disc(x,z,postR)
 nav.disc(...noOutlet,.058)
 nav.disc(...namePole,.065)
 for(const [X,Z] of islands)nav.disc(X,Z,.135)
}
