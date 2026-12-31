// Timber reflectors on the bicycle cut-throughs and the city's
// older white enamel street blades. Distances in metres.
import {M,pi} from './palette.js'
import {pic,textFit} from './atlas.js'

const steel=0x898983
export function diamond(f,h,w,z,c){
 const p=f.p(0,h,z)
 const corners=[[0,w],[w,0],[0,-w],[-w,0]].map(([u,v])=>f.p(u,h+v,z))
 for(let k=0;k<4;k++)f.b.tri(p,corners[(k+1)%4],corners[k],c,M.METAL)
}

export function reflectorPost(p,l){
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
}

function blockName(q,label,number,y){
 const w=label.length>7?1.106:.918,h=.179
 q.box(0,y,0,w,h,.028,0xa7a598,M.METAL)
 const uv=pic('Palo Alto white blade '+label+' '+number,248,48,(g,W,H)=>{
  g.fillStyle='#e4e3d8';g.fillRect(0,0,W,H)
  g.lineWidth=2;g.strokeStyle='#a3a097';g.strokeRect(1,1,W-2,H-2)
  textFit(g,label,95,25,176,39,'Narrow',630,'#212626',1.6)
  textFit(g,number,214,31,50,19,'Sans',530,'#343934',.2)
 })
 for(const a of [0,pi])q.sub(0,0,a).front(0,y,.017,w-.002,h,0xffffff,M.SIGN,uv)
}
export function blockBlades(p,y,street,block,number,cross='BRYANT'){
 p.box(0,y+.042,0,.071,.414,.068,steel,M.METAL)
 blockName(p,street,block,y+.172)
 blockName(p.sub(0,0,pi*.5),cross,number,y-.023)
}
