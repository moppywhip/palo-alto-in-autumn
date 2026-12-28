// 640 and 646 Waverley. Absolute positions in metres traced from the
// existing site on sheet 18 of the third review submittal. The south
// return of the front porch was enclosed well before the gallery moved.
import {Frame} from './mesh.js'
import {pi,M,clamp,rng,tint} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {parkKip} from './eastHomeKipling.js'
import {tuft,bush} from './garden.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {sash} from './carpentry.js'
const light=0xeae8de,slate=0x524d4b,cream=0xd4c9b1,blue=0xacaeac
const brick=0xa7785b,gray=0x615c52,base=0xb5aea4,wood=0x61443a,iron=0x454949
const porch640=[326.05,229.702,310.81,229.702,310.81,234.011,314.899,234.011,
 314.899,235.094,315.691,235.094,315.691,237.041,327.632,237.041,327.632,232.86,326.05,232.86]
const porch646=[298.755,234.43,302.14,234.43,302.14,233.847,304.671,233.847,
 304.671,234.43,306.085,234.43,306.085,238.748,303.684,238.748,303.684,242.391,298.755,242.391]
const h=pi/2
export const courtCar=[[311.565,241.274,.013,3,0x343436,.144]]
// Upper landing, orientation towards street, stair width, run, threshold.
const front=[327.632,232.082,-h,1.515,1.244,1.084,5,0xe4e4dc]
const side=[313.93,235.397,0,1.385,.762,.796,4,0xa9a492]
const rear=[306.086,239.717,-h,1.849,1.075,.972,5,0xcbb89c]
const back=[301.597,233.181,pi,.913,.735,.866,4,0xaea89f]
const levels=[front,side,rear,back]
export function waverleySurvey(data){
 const a=data.b.find(([id])=>id===64476),b=data.b.find(([id])=>id===64477)
 if(!(a&&b))return
 a[4]=porch640.slice()
 b[4]=porch646.slice()
 surveyAprons(data,[[335.188,241.003,h,2.113,1.369,.384]],64476)
}
export function waverleyCourtGrade(x,z){
 if(x<298.2||x>330.574||z<227.721||z>242.733)return null
 if(x>=326.037&&x<=327.636&&z>229.668&&z<232.867)return front[5]
 if(x>=303.674&&x<=306.091&&z>238.743&&z<242.385)return rear[5]
 if(x>=312.24&&x<=314.906&&z>=233.998&&z<=235.401)return side[5]
 if(x>=299.53&&x<=303.101&&z>=233.176&&z<=234.433)return back[5]
 for(let i=0;i<levels.length;i++){
  const [a,b,,w,d,t]=levels[i]
  const u=i%2?x-a:z-b,v=i%2?i===3?b-z:z-b:x-a
  if(Math.abs(u)<w/2+.019&&v>=0&&v<=d+.016)return .143+(t-.143)*clamp(1-v/d)
 }
 return .143
}
function stairs(b,l,row,g){
 const [x,z,a,w,d,top,n,c]=row
 const q=new Frame(b,x,z,a),step=(top-.143)/n
 if(g){
  for(let s of [-1,1]){
   let p=q.sub(s*w/2,0),k=p.sub(0,d)
   g.wall(p.x,p.z,k.x,k.z,.064)
  }
  return
 }
 for(let j=0;j<n;j++){
  const H=(n-j)*step
  const t=q.sub(0,(j+.5)*d/n)
  t.box(0,.135+H/2,0,w+.043,H+.016,d/n+.004,c,M.CONCRETE,29)
  t.box(0,.135+H,d*.369/n,w+.056,.021,.038,light,M.PLANK)
 }
 for(let s of [-1,1]){
  const k=q.sub(s*w/2,0)
  k.beam([0,top+.885,0],[0,1.031,d],.053,.057,light,M.PLANK)
  k.beam([0,top,-.009],[0,.154,d+.024],.13,.138,c,M.PLANK)
  for(let j of [0,1]){
   k.box(0,(j?.143:top)+.416,j*d,.089,.919,.078,light,M.PLANK)
   if(l)k.box(0,(j?.143:top)+.904,j*d,.133,.037,.123,c,M.PLANK)
  }
  if(l)for(let j=1;j<n;j++)k.box(0,top+.428-step*j,j*d/n,.026,.897,.029,light,M.PLANK)
 }
}
const barriers=[
 [327.493,229.792,327.493,231.286,.087],
 [326.091,229.789,327.51,229.789,.093],
 [312.342,234.023,312.342,235.374,.062],
 [312.35,235.344,313.204,235.344,.089],
 [303.672,242.288,306.012,242.288,.115],
 [306.024,240.701,306.024,242.296,.077],
 [299.534,233.274,301.128,233.274,.076],
 [302.081,233.267,303.078,233.267,.069],
 [298.581,242.654,329.812,242.654,.059]
]
export function courtNav(g,r){
 const main=r[0]===64476
 g.poly(main?porch640:porch646,.086)
 for(let t of main?[front,side]:[rear,back])stairs(null,0,t,g)
 if(main){
  for(let wall of barriers)g.wall(...wall)
  g.poly([321.506,237.04,323.454,237.04,323.454,237.578,321.506,237.578])
  g.poly([315.684,234.945,315.684,236.174,314.676,236.174,314.676,234.945])
  for(let car of courtCar)parkKip(g,car)
  g.disc(307.133,241.561,.179)
  g.disc(329.004,234.921,.167)
 }else{
  g.disc(303.75,233.45,.436)
  g.disc(306.331,237.45,.265)
 }
 return true
}
function asphalt(b,l){
 const f=new Frame(b)
 f.flat(314.532,.142,235.272,32.073,14.817,0x77756e,M.ROAD)
 f.flat(326.579,.147,233.986,8.024,8.226,0xbcb4a6,M.CONCRETE)
 f.flat(319.382,.146,237.487,6.391,1.223,0xb5b3a8,M.AGGREGATE)
 f.flat(320.605,.144,228.681,19.895,1.842,0xb7b4a3,M.CONCRETE)
 f.flat(329.647,.149,232.094,1.995,1.738,brick,M.BRICKWALK)
 for(let j=0;j<6;j++)f.flat(316.239+2.717*j,.151,237.56,.014,1.074,gray,M.CONCRETE)
 // Joint at the edge of the asphalt, drain cover and vented steel hatch.
 f.flat(323.098,.15,238.119,13.988,.041,0x847567,M.CONCRETE)
 f.flat(315.147,.155,235.671,.975,1.164,iron,M.METAL)
 f.flat(321.923,.153,237.29,.774,.447,iron,M.METAL)
 if(l){
  for(let j=0;j<8;j++)f.flat(321.61+.089*j,.156,237.29,.034,.421,gray,M.METAL)
  for(let j=0;j<2;j++)f.flat(314.922+.452*j,.165,235.671,.428,1.094,0x716f62,M.METAL)
  f.flat(323.177,.153,237.216,.368,.317,gray,M.METAL)
  for(let j=0;j<7;j++)f.flat(323.177,.156,237.101+j*.036,.311,.013,iron,M.METAL)
 }
 const R=rng(646)
 if(l===2)for(let i=0;i<43;i++){
  const x=R.b(310.931,329.52),z=R.b(238.32,242.04)
  f.flat(x,.144+(i%3)*.0006,z,R.b(.03,.153),R.b(.02,.085),R.pick([0x827971,0x6b6a66,0x62625b]),M.GRAVEL)
 }
 const p=new Frame(b,314.196,242.657)
 p.box(0,1.018,0,31.263,1.744,.091,0xe2dbce,M.PLANK)
 for(let y of [.27,1.798])p.box(0,y,0,31.283,.138,.131,light,M.PLANK)
 for(let i=-7;i<=7;i++){
  let t=p.sub(i*2.221,0)
  t.box(0,1.031,0,.127,1.891,.148,light,M.PLANK)
  if(l){
   t.box(0,2.004,0,.165,.066,.193,cream,M.PLANK)
   if(i<7)for(let j=1;j<=12;j++)t.box(j*.171,1.038,-.048,.011,1.388,.017,0xc0b7a7,M.PLANK)
  }
 }
}
function landscaping(f,l){
 const R=rng(640)
 f.flat(328.753,.152,234.846,1.869,3.822,0x73604d,M.SOIL)
 for(let i=0;i<6;i++){
  const x=R.b(328.294,328.922),z=233.041+.591*i
  bush(f,x,.161,z,R.b(.27,.462),R.b(.384,.617),R.pick([0x41552c,0x5a6b36,0x415538]),R,l)
 }
 for(let [x,z,y]of [[329.004,234.921,2.781],[307.133,241.561,2.344]]){
  f.pole(x,z,.106,y*.91,.063,0x615044,M.BARK,.036,6)
  bush(f,x,y*.524,z,.55,y*.517,0x4b582e,R,l)
  if(l)for(let j=0;j<8;j++)tuft(f,x+R.b(-.416,.37),.15,z+R.b(-.386,.321),.267,.3,0x797438,R)
 }
}
export function galleryGround(b,l){
 asphalt(b,l)
 landscaping(new Frame(b),l)
 stairs(b,l,front)
 stairs(b,l,side)
}

// A hipped plane from eave to ridge. A short hip at the front also
// caps the shallow windowed dormer at 640.
export function bungalowHip(f,l,w,d,y,height,hip,trim=light,roof=slate){
 const ridge=d/2-hip,H=y+height
 f.box(0,y-.104,0,w-.119,.183,d-.123,trim,M.PLANK)
 for(let s of [-1,1]){
  const end=f.sub(0,s*d/2,s===1?0:pi)
  const run=f.sub(s*w/2,0,-s*h)
  let L=end.p(-w/2,y,0),R=end.p(w/2,y,0),P=end.p(0,H,-hip)
  f.b.tri(L,R,P,roof,M.ROOF)
  const a=run.p(-d/2,y,0),b=run.p(d/2,y,0),c=run.p(ridge,H,-w/2),k=run.p(-ridge,H,-w/2)
  f.b.quad(a,b,c,k,roof,M.ROOF)
  for(let j of [-1,1])end.beam([j*w/2,y+.012,0],[0,H+.013,-hip],.109,.133,slate,M.ROOF)
  for(let [p,W]of [[end,w],[run,d]]){
   p.box(0,y-.054,.002,W+.031,.123,.11,trim,M.PLANK)
   if(!l)continue
   p.box(0,y+.024,.019,W+.072,.042,.134,tint(roof,1.117),M.ROOF)
   p.box(0,y-.114,.053,W+.027,.053,.067,trim,M.PLANK)
   let n=Math.round(W/.58)
   for(let j=0;j<n;j++)p.box(((j+.5)/n-.5)*W,y-.196,-.247,.073,.069,.352,cream,M.PLANK)
  }
 }
 f.box(0,H+.026,0,.118,.078,ridge*2+.021,roof,M.ROOF)
}
export function porchRail(f,l,width,y){
 f.box(0,y+.361,0,width,.753,.108,blue,M.CLAP)
 f.box(0,y+.789,0,width+.041,.082,.211,light,M.PLANK)
 f.box(0,y+.063,0,width+.006,.115,.141,cream,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  f.box(s*(width/2-.062),y+.404,.031,.137,.825,.151,light,M.PLANK)
  f.box(s*(width/2-.062),y+.839,.04,.17,.045,.182,light,M.PLANK)
 }
}
export function rainPipe(f,l,x,H){
 if(!l)return
 f.box(x,H*.46+.065,.14,.063,H*.92,.068,light,M.METAL)
 f.beam([x,H*.925,.139],[x,H-.163,.433],.063,.066,cream,M.METAL)
 f.beam([x,.197,.132],[x,.168,.271],.063,.062,light,M.METAL)
 for(let y of [.538,H-.76])f.box(x,y,.115,.082,.027,.15,base,M.METAL)
}
function machinery(b,l){
 const t=new Frame(b,303.76,233.474,pi)
 t.box(0,.231,0,.873,.168,.701,base,M.CONCRETE)
 t.box(0,.798,.044,.701,.981,.687,blue,M.METAL)
 t.box(0,1.262,.043,.733,.074,.709,light,M.METAL)
 t.pole(0,.031,1.283,.026,.29,iron,M.METAL)
 if(l){
  for(let j=-4;j<=4;j++){
   t.flat(j*.06,1.318,.031,.013,.59,base,M.METAL)
   t.box(0,.774+.078*j,.394,.647,.026,.019,iron,M.METAL)
  }
 }
 const p=new Frame(b,306.287,237.451,-h)
 p.pole(0,0,.13,1.103,.045,iron,M.METAL)
 p.box(0,.749,0,.331,.35,.202,base,M.METAL)
 p.pole(0,.038,1.016,.166,.108,iron,M.METAL)
 p.box(.236,.964,-.013,.113,.106,.126,brick,M.METAL)
 p.pipe([.226,.137,0],[.226,.965,.012],.025,gray,M.METAL)
 const v=new Frame(b,305.397,234.39,pi)
 v.box(0,1.413,0,.368,.571,.213,0x87817f,M.METAL)
 v.disk(0,1.493,.114,.116,.116,light,M.MATTE,11)
 v.pipe([0,.123,.053],[0,3.773,.077],.041,gray,M.METAL)
}
// The smaller 1904 building has an L-shaped return facing the shared
// driveway, a second porch towards Gilman, and a deep cross gable.
export function studio646(b,r,l){
 stairs(b,l,rear)
 stairs(b,l,back)
 const f=new Frame(b),gable=new Frame(b,302.597,237.914,-h)
 f.box(301.219,1.818,238.411,4.932,3.439,7.959,cream,M.CLAP)
 f.box(304.864,1.786,236.595,2.438,3.381,4.301,0xd4cbb2,M.CLAP)
 f.box(303.41,1.776,234.181,2.525,3.336,.684,cream,M.CLAP)
 f.box(302.416,.395,236.638,7.356,.612,4.481,0x8a7567,M.BRICK)
 f.box(301.204,.419,240.42,4.989,.645,3.976,0x806b5d,M.BRICK)
 bungalowHip(gable,l,9.61,10.378,3.292,2.577,4.991,cream,0x75624c)
 f.box(304.892,.522,240.579,2.425,.882,3.683,gray,M.CLAP)
 f.box(304.888,.935,240.584,2.475,.071,3.761,cream,M.PLANK)
 const p=new Frame(b,303.697,239.733,-h)
 door(p.sub(0,.025,0,.839),0,.002,1.104,2.181,wood,l,'',false,23,true,.766)
 sign(p,0,2.696,.109,.403,.181,'646',light,'Sans',603,7)
 sash(p,-1.692,2.029,.008,.961,1.23,1,light,l,1,0x96917e)
 const e=new Frame(b,306.037,240.591,-h)
 porchRail(e.sub(-1.059,0),l,1.536,.966)
 porchRail(e.sub(-1.703,-1.144,h),l,2.281,.959)
 // Paired gable posts and a smaller pent roof over the north windows.
 e.box(0,3.302,-1.159,4.439,.273,3.226,cream,M.PLANK)
 e.b.tri(e.p(-2.199,3.389,.369),e.p(2.199,3.389,.369),e.p(0,4.843,.369),0xd5c3a3,M.CLAP)
 for(let s of [-1,1]){
  let a=e.sub(s*2.214,.528)
  e.box(s*1.672,2.07,0,.162,2.334,.179,light,M.PLANK)
  e.box(s*1.67,3.053,0,.294,.179,.221,cream,M.PLANK)
  e.beam([s*2.211,3.391,.411],[0,4.84,.411],.137,.175,light,M.PLANK)
  e.b.quad(a.p(0,3.443,0),a.p(-2.214*s,4.898,0),a.p(-2.214*s,4.898,-2.994),a.p(0,3.443,-2.994),0x705e4e,M.ROOF,[0,.834,-s*.552])
 }
 e.box(0,3.833,.392,1.204,.378,.087,wood,M.PLANK)
 if(l)for(let j=-2;j<=2;j++)e.box(0,3.825+.061*j,.439,1.149,.034,.061,cream,M.PLANK)
 const a=new Frame(b,306.089,236.587,-h)
 sash(a,.257,1.975,0,2.586,1.584,3,light,l,1,0xa29780)
 a.box(0,3.186,.339,4.335,.155,.816,light,M.PLANK)
 rainPipe(a,l,1.978,3.377)
 const c=new Frame(b,301.564,234.423,pi)
 c.box(.267,.505,.588,3.532,.714,1.274,gray,M.CLAP)
 c.box(.257,.827,.598,3.59,.078,1.308,light,M.PLANK)
 door(c.sub(0,.026,0,.726),0,0,.981,2.162,wood,l,'',false,23,false,.863)
 for(let x of [1.938,-.389])c.box(x,1.991,1.119,.138,2.343,.125,light,M.PLANK)
 c.box(.231,3.127,.69,3.713,.213,1.694,light,M.PLANK)
 c.box(.231,3.26,.676,3.776,.071,1.761,slate,M.ROOF)
 const v=new Frame(b,298.749,238.211,h)
 sash(v,-1.018,1.945,.011,1.376,1.375,2,light,l)
 sash(v,1.363,2.236,.011,.986,.742,1,light,l)
 rainPipe(v,l,2.788,3.404)
 machinery(b,l)
}
