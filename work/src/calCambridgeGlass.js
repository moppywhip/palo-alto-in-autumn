// 366 Cambridge Avenue. Two storeys of nearly full-height glazing between
// tall white returns. The roof steps down twice behind the glass shade.
// The west wall faces the angled parking, the east one the service gap.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,sash} from './calBirchJoinery.js'
import {plant} from './calParkFrame.js'
import {ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {municipal,parkCambridge} from './calCambridgeLot.js'

const plaster=0xd3d0c9,shadow=0xb0aca4,trim=0x3e3838,iron=0x443c3b
const aluminum=0xc4c4bb,glassGreen=0x73908b
const width=7.494,mid=width/2
const office=f=>f.sub(81.578,-109.938,-.00521)
const footprint=[0,0,.61,0,.612,-.143,1.573,-.145,1.574,-.068,
 1.764,-.068,1.765,-.249,5.738,-.248,5.74,-.065,5.907,-.066,5.913,-.144,
 6.88,-.144,6.88,-.009,7.494,-.011,7.494,-27.21,0,-27.21]

function frontage(p,l){
 const q=p.sub(mid,-.252)
 // The central bay has four panes and two recessed entrance leaves.
 // Green blinds cover the bottom row. The upper glass remains clear.
 const bars=[-1.984,-.994,0,.994,1.984]
 sash(q,l,bars,{base:.169,head:2.868,sill:.195,doors:[1,2],transom:0,kick:.201,
  width:.075,coating:.41,frame:aluminum,blind:glassGreen,clear:true})
 for(let s of [-1,1]){
  q.box(s*1.479,1.629,.033,.961,.062,.063,aluminum,M.METAL)
  q.box(s*2.086,3.021,.094,.139,5.856,.343,trim,M.METAL)
  const t=p.sub(mid+s*2.659,-.15)
  sash(t,l,[-.473,.476],{base:.162,head:2.893,sill:.174,transom:1.616,width:.057,frame:iron,clear:true,blind:0x87a59b,coating:.409})
  sash(t,l,[-.472,.473],{base:3.047,head:6.544,sill:3.054,transom:4.722,width:.055,
   frame:aluminum,coating:.593,clear:true})
  t.front(0,4.815,-.531,.963,3.556,0x3e4645,M.MATTE)
  t.box(0,2.974,.003,.997,.139,.147,trim,M.METAL)
  if(l){
   q.box(s*2.049,3.048,.262,.048,5.784,.017,0x675553,M.METAL)
   for(let y of [.896,1.599,2.297])q.box(s*1.94,y,.063,.073,.129,.04,iron,M.METAL)
  }
 }
 q.box(0,2.989,.072,4.042,.169,.363,iron,M.METAL)
 q.box(0,5.836,.067,4.038,.19,.331,iron,M.METAL)
 sash(q,l,bars,{base:3.137,sill:3.143,head:5.727,transom:4.538,width:.049,frame:aluminum,coating:.571,clear:true})
 // Leave a real setback behind the upper glazing. The lower mullions
 // and ceiling return are visible through the reflected tree.
 q.front(0,4.37,-3.618,4.977,3.01,0x514c43,M.STUCCO)
 q.box(0,3.061,-1.819,4.197,.081,3.644,0x898171,M.CONCRETE)
 q.box(0,5.818,-1.833,4.209,.109,3.694,0x958c7c,M.STUCCO)
 for(let s of [-1,1])q.box(s*2.052,4.367,-1.866,.109,2.713,3.721,0x726759,M.STUCCO,15)
 sash(q.sub(0,-.19),l,bars,{base:5.917,sill:5.924,head:7.755,transom:7.183,frame:aluminum,coating:.502,clear:true,blind:0x9cb5a9})
 if(!l)return
 for(let j=0;j<3;j++){
  const x=-1.713+1.398*j
  q.box(x,5.687,-1.042,1.146,.055,.129,0x716d60,M.METAL)
  q.box(x,5.657,-1.042,1.11,.011,.094,0xffedc9,M.GLOW)
  q.box(x,3.423,-1.29,.222,.632,.326,0x333738,M.MATTE)
  q.box(x,3.774,-1.291,1.024,.081,.559,0xae8b67,M.PLANK)
 }
 q.box(-2.029,1.343,.341,.212,.332,.093,0x998e81,M.METAL)
 q.front(-2.024,1.363,.392,.14,.136,0x333836,M.METAL)
 q.disk(.455,1.456,.009,.069,.069,0xd3b465,M.MATTE,12)
 sign(q,-1.488,2.553,.031,.367,.138,'366',0xede8da,'Sans',590,4)
 if(l===2)for(let j=-1;j<=1;j++){
  for(let k=-1;k<=1;k++)q.disk(-2.025+j*.034,1.263+k*.042,.396,.009,.009,0x444640,M.METAL,6)
 }
}

function canopy(q,l){
 const p=q.sub(mid,.043)
 // A pitched shade with a translucent underside and projecting black fins.
 const ribs=[-2.14,-1.068,0,1.068,2.14]
 for(let i=1;i<ribs.length;i++){
  const a=ribs[i-1],b=ribs[i]
  p.b.quad(p.p(a,5.843,1.002),p.p(b,5.843,1.002),p.p(b,6.556,-.475),p.p(a,6.556,-.475),0x82a09a,M.WINDOW)
  p.b.quad(p.p(a,6.541,-.475),p.p(b,6.541,-.475),p.p(b,5.828,1.002),p.p(a,5.828,1.002),0x6f9189,M.WINDOW)
 }
 for(let x of ribs){
  const v=[x,5.787,1.054],w=[x,6.561,-.537]
  p.pipe(v,w,.074,iron,M.METAL,.078,4)
  if(l)p.pipe([x,5.749,1.049],[x,6.528,-.535],.026,trim,M.METAL,.03,5,false)
 }
 p.box(0,5.819,1.03,4.357,.086,.079,trim,M.METAL)
}

function massing(q,l){
 // The first three metres are higher than the flat service roof.
 // The last four and a half metres form a low utility wing.
 q.box(mid,2.912,-13.461,width,5.804,18.572,shadow,M.STUCCO,31)
 q.box(mid,1.928,-25.009,width-.016,3.814,4.472,plaster,M.STUCCO,31)
 q.box(mid,6.869,-1.355,width-.03,2.336,1.729,plaster,M.STUCCO)
 q.box(mid,5.821,-12.488,width-.304,.091,20.531,0xb4ada0,M.GRAVEL)
 for(let s of [-1,1]){
  const x=mid+s*(mid-.301)
  q.box(x,3.999,-1.148,.602,7.942,2.289,plaster,M.STUCCO)
  q.box(x,7.999,-1.137,.637,.084,2.381,0xe0ded5,M.METAL)
  q.box(mid+s*(mid-.075),3.469,-12.511,.149,6.897,20.449,plaster,M.STUCCO,15)
  q.box(mid+s*(mid-.073),6.943,-12.521,.191,.089,20.499,0x918d85,M.METAL)
  q.box(mid+s*(mid-.088),4.179,-25.027,.188,.692,4.479,plaster,M.STUCCO)
  q.box(mid+s*(mid-.082),4.549,-25.029,.209,.076,4.513,0x99968b,M.METAL)
 }
 q.box(mid,7.894,-.185,width-1.17,.274,.419,0xe6e3db,M.STUCCO)
 q.box(mid,6.307,-22.713,width-.327,1.028,.156,plaster,M.STUCCO)
 q.box(mid,4.112,-27.191,width-.343,.589,.128,plaster,M.STUCCO)
 for(let s of [-1,1]){
  const x=mid+s*2.684
  q.box(x,6.995,-.36,1.046,.953,.162,0xabb1a0,M.METAL)
  q.box(x,7.551,-.343,1.042,.236,.201,0xc5c4b7,M.METAL)
 }
 if(!l)return
 // The service walls have almost no openings. Retain the panel joints
 // and small downpipe instead of repeating storefront glass along them.
 for(let side of [1,-1]){
  const p=q.sub(side>0?0:width,-11.6,side*pi/2)
  for(let y of [1.954,4.014,5.927])p.front(0,y,.006,21.991,.021,0xb8b6af,M.STUCCO)
  const end=side===1?-9.37:9.218
  p.pole(end,.083,.231,5.693,.056,0x898984,M.METAL,.056,7)
  for(let y of [.813,3.001,5.713])p.box(end,y,.092,.167,.047,.161,0x717372,M.METAL)
 }
 plant(q,l,2.163,-7.018,5.853,1.673,2.016,.859)
 plant(q,l,5.71,-8.187,5.868,1.742,2.031,.796)
 plant(q,l,mid,-21.247,5.874,5.786,2.043,.846)
 const r=rng(366)
 for(let i=0;i<4;i++)bush(q,mid+.838*i-1.239,.145,-28.662,.541,r.b(.726,1.424),0x5f753c,r,1)
}

function draw(b,r,l){
 const f=cal(b),q=office(f)
 municipal.draw(f,l)
 massing(q,l)
 frontage(q,l)
 canopy(q,l)
}
function walls(g,f){
 g.poly(ring(office(f),footprint))
 municipal.block(g,f)
}
export const glazedOffice={
 ...site(44688,draw,walls,municipal.grade,municipal.extent),
 prepare(d,r){r[1]=3;r[2]=8.063;r[3]=0;r[9]=r[10]=r[11]=null},
 radius:42,extra:parkCambridge
}
