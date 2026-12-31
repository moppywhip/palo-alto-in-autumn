// Bins of fruit under the red awnings and along the produce wall.
// Exposed layers have independent silhouettes and colour variation.
// The darker stock below fills the gaps between the top two courses.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {banana,pumpkin} from './wholeFoodsHarvest.js'
import {span} from './willowApproachCraft.js'
import {oxSide} from './calOxfordMarketPlan.js'
import {white,nickel,bronze,black} from './calOxfordTerracePlan.js'

const pine=0xb97e49,trim=0x825332,iron=0x302e25
const varieties=[
 ['ORANGES',0xea8728],['TOMATOES',0xc83223],['YELLOW ONIONS',0xe1b368],
 ['BLACK PLUMS',0x59293d,'1.69'],['GREEN APPLES',0x94ae39],['BANANAS',0xe5be38],
 ['CANTALOUPE',0xe0c47c],['RED ONIONS',0x902e45],['RED APPLES',0xb43322],
 ['WHITE ONIONS',0xe0d0a1],['YELLOW NECTARINES',0xe9904d,'1.99'],['AVOCADOS',0x465338],
 ['LIMES',0x86a62f],['POMEGRANATES',0x982435],['LEMONS',0xf0be2b],
 ['PUMPKINS',0xd4752a],['CUCUMBERS',0x406a37],['LETTUCE',0x83a34d],
 ['RED PEPPERS',0xbb3628],['EGGPLANT',0x51374b],['CABBAGE',0xb9c385],
 ['PEARS',0xc5b14b],['PERSIMMONS',0xdd682a],['DATES',0x76442b]
]
function card(q,k,y,z,h=.172){
 const [name,,price]=varieties[k],r=q.sub(0,z)
 r.box(0,y-.14,.018,.017,.228,.014,nickel,M.METAL)
 r.box(0,y,.019,.317,h,.015,white,M.MATTE)
 const id=pic('Market bin '+k,148,74,(c,w,H)=>{
  c.fillStyle='#f1f0dc';c.fillRect(0,0,w,H)
  textFit(c,name,w*.5,H*(price?.248:.461),w*.966,H*(price?.301:.477),'Narrow',736,'#211d17')
  if(price){
   textFit(c,'$'+price,w*.457,H*.729,w*.667,H*.444,'Sans',728,'#181719')
   textFit(c,'/LB',w*.841,H*.739,w*.157,H*.187,'Sans',571,'#342c25')
  }else{
   c.fillStyle='#6b8239';c.fillRect(4,65,w-8,5)
  }
 })
 for(let yaw of [0,pi])r.sub(0,.019,yaw).front(0,y,.012,.308,h*.957,0xffffff,M.SIGN,id)
}
function fruit(q,x,y,z,k,r,R,feature,l){
 const c=tint(varieties[k][1],R.b(.878,1.114))
 if((k===15||k===5)&&feature){
  if(k===15)pumpkin(q,x,y,z,r,c,l,R)
  else banana(q,x,y-r*.59,z,.861,l,R)
  return
 }
 const stem=[1,2,4,7,8,11,13,15,18,21,22].includes(k)
 const tall=(k===21||k===11||k===18?1.313:1)*r*R.b(.881,1.033)
 if(k===16||k===19||k===5){
  const f=q.sub(x,z,R.b(-1.142,.526))
  f.ball(0,y,0,r*.615,c,M.VINYL,r*.726,1.184*r,l===2?6:4)
  if(feature)f.pipe([0,y,r],[.013,y+.012,r*1.354],.014,0x547038,M.MATTE,.009,4,false)
  return
 }
 // A smooth open hemisphere limits the number of hidden faces.
 const n=feature?6:l===2?5:4,h=feature?4:l===2?3:2
 const b=q.b
 b.space(n*h+1,n*(6*h-3))
 for(let j=0;j<h;j++){
  const a=-.532+(1.908*j)/(h-1),w=cos(a),u=sin(a)
  for(let i=0;i<n;i++){
   const angle=i*2*pi/n+j*.016,v=cos(angle)*w,d=sin(angle)*w
   const norm=[q.u*v-q.v*d,u,q.v*v+q.u*d]
   const at=b.vert(q.p(x+r*v,y+tall*u,z+r*d),norm,tint(c,.953+.087*v),M.VINYL,i/n,j/h,.816+.166*u)
   if(j){
    let prev=i?at-1:at+n-1
    b.idx(prev-n,prev,at);b.idx(prev-n,at,at-n)
   }
  }
 }
 const tip=b.vert(q.p(x,y+tall*.989,z),[0,1,0],c,M.VINYL,0,1)
 for(let i=0;i<n;i++)b.idx(tip-n+i,tip,tip-n+(i+1)%n)
 if(!feature)return
 if(stem){
  q.pipe([x,y+tall*.892,z],[x+.009,y+tall*1.127,z-.004],.0047,0x69502e,M.PLANK,.0033,4,false)
  q.b.quad(q.p(x,y+tall*1.051,z),q.p(x+.016,y+tall*1.221,z+.011),
    q.p(x+.051,y+tall*1.217,z),q.p(x+.033,y+tall*1.13,z-.017),0x3c6622,M.MATTE)
 }
 if(R()<.28)q.ball(x-r*.516,y+tall*.729,z+r*.429,.012,0xf6ebcb,M.MATTE,.009,.009,4)
}
function heap(q,l,k,w,d,y,seed,front=true){
 const c=varieties[k][1],R=rng(seed),g=k===6||k===15||k===20||k===17
 const pitch=g?.236:k===5?.164:.138,n=Math.max(2,Math.round((w-.039)/pitch))
 const m=Math.max(2,Math.round((d-.046)/pitch))
 q.box(0,y-.071,0,w-.041,.144,d-.054,tint(c,.851),M.MATTE,31)
 if(!l)return
 for(let a=0;a<n;a++)for(let b=0;b<m;b++){
  if(l===1&&!(a%3===1&&b%2===0))continue
  const x=((a+.49+R.b(-.081,.071))/n-.5)*(w-.098)
  const z=((b+.5+R.b(-.088,.087))/m-.5)*(d-.062)
  const y1=y+R.b(-.012,.022)+Math.max(0,.059-Math.abs(x)*.154-Math.abs(z)*.129)
  const feature=l===2&&(R()<.23||k===5&&a%2===1||k===15)
  fruit(q,x,y1,z,k,pitch*R.b(.404,.619),R,feature,l)
 }
 if(front&&l===2)card(q,k,y+.279,-d*.348)
}
function stand(q,l,g,w,d,groups,seed,high=.808,outside=false){
 if(g){g.rect(q,0,0,w,d,.033);return}
 q.box(0,high*.481,0,w-.093,high*.956,d-.104,trim,M.PLANK,15)
 q.box(0,high-.047,0,w+.04,.086,d+.028,iron,M.METAL,31)
 const dx=w/groups[0].length,dz=d/groups.length
 if(l)for(let a of [-1,1]){
  const p=q.sub(0,d*.5*a,a>0?0:pi)
  for(let j=0;j<(high>.7?4:2);j++)
   p.box(0,.159+.152*j,-.043,w-.044,.134,.047,j%2?pine:0xc38552,M.PLANK,29)
  for(let s of [-1,1])p.box((w/2-.065)*s,high*.521,-.026,.102,high-.117,.09,0x895532,M.PLANK,29)
 }
 for(let i=0;i<groups.length;i++)for(let j=0;j<groups[i].length;j++){
  const k=groups[i][j],x=(j+.5)*dx-w/2,z=(i+.5)*dz-d/2
  const t=q.sub(x,z,outside?pi:0)
  t.box(0,high+.062,0,dx-.011,.176,dz-.012,0xb88a61,M.PLANK,15)
  if(l){
   for(let s of [-1,1]){
    const v=t.sub(0,.5*s*dz,s>0?0:pi)
    v.front(0,high+.103,.007,dx-.043,.084,0x624b38,M.PLANK)
    v.front(0,high+.099,.013,dx-.351,.047,0x352e28)
   }
  }
  heap(t,l,k,dx,dz,high+.157,seed+i*13+j*17)
 }
}
export function exteriorBins(q,l,g){
 for(let [i,items]of [[0,[2,9,1,0]],[1,[7,8,10,4]],[2,[0,13,3,6]],[3,[11,7,0,6]]]){
  const p=q.sub(-4.469+i*3.794,2.878)
  stand(p,l,g,3.768,.888,[items],3451+i*29,.869,true)
  if(g||!l)continue
  p.pole(-1.466,.269,.671,.775,.023,bronze,M.METAL,.022,6,false)
  p.pole(-1.466,.269,1.421,.288,.096,white,M.MATTE,.098,7)
 }
 // Seasonal crates flank the open paths through to Oxford.
 stand(q.sub(13.551,.687,-.126),l,g,2.457,.884,[[15,6,9]],871,.534)
}
function chilled(q,l,g,len,seed,start){
 if(g){g.rect(q,0,.427,len,.861,.045);return}
 const n=Math.max(3,Math.round(len/1.286)),w=len/n
 q.box(0,1.32,.147,len-.029,2.635,.221,iron,M.METAL,31)
 q.box(0,.287,.431,len,.558,.807,0x31302e,M.METAL,31)
 q.box(0,2.503,.404,len+.016,.134,.768,0x424434,M.METAL)
 if(l)q.box(0,2.417,.737,len,.042,.064,0xe2edbd,M.GLOW)
 for(let i=0;i<n;i++){
  const x=((i+.5)/n-.5)*len,t=q.sub(x,0)
  if(l)for(let j=0;j<4;j++){
   const y=.623+.433*j,z=.869-.088*j
   const type=[1,14,18,11,19,8,17,20,16,18,9,21,12,16,7,17]
   const k=type[(i+start+j*3)%type.length]
   t.box(0,y-.027,z-.338,w-.009,.047,.679,0x353631,M.METAL,31)
   t.front(0,y+.143,z-.094,w-.012,.229,tint(varieties[k][1],.739),M.MATTE)
   const R=rng(seed+86*i+j)
   for(let k1=0;k1<7;k1++){
    const a=(k1-3)*(w-.057)/7
    if(l===2)fruit(t,a,y+R.b(.078,.147),z-.104,k,R.b(.074,.111),R,false,l)
    else if(k1%2===0)t.box(a-.03,y+.079,z-.046,.189,.149,.091,varieties[k][1],M.VINYL,29)
   }
   t.box(0,y+.031,z-.024,w-.034,.069,.041,iron,M.METAL)
   t.front(.093,y+.023,z,.158,.059,0xf1e9b2)
   if(l===2)sign(t,.094,y+.021,z+.005,.148,.048,varieties[k][0],black,'Sans',659)
  }
  if(!i||i===n-1)t.box((i?1:-1)*(w*.5-.052),1.234,.415,.073,2.423,.803,black,M.METAL)
 }
}
export function harvest(q,l,g){
 const islands=[
  [2.99,5.312,[[11,8,4],[0,10,13]],-1.44],
  [5.832,5.449,[[6,3,2],[16,17,19]],-1.441],
  [8.691,5.579,[[1,9,0],[21,11,8]],-1.434],
  [2.577,11.944,[[4,14,8],[13,12,3]],-1.658],
  [5.625,11.774,[[6,5,22],[8,5,10]],-1.682],
  [4.182,17.296,[[14,5,7],[17,18,9]],.033]]
 for(let [i,[x,z,a,turn]]of islands.entries())stand(q.sub(x,-z,turn),l,g,i<3?3.117:3.847,1.536,a,1031+i*73)
 const line=span(q,oxSide(21.872),-21.872,oxSide(3.321),-3.321)
 chilled(line,l,g,line.len,217,0)
 chilled(q.sub(5.665,-24.076),l,g,7.373,815,4)
}
