import {M,pi,rng,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {fleet} from './calWestGrantParking.js'
import {entrance} from './calWestGrantNorthPlan.js'
import {poolOutline} from './calWestGrantNorthPool.js'
import {bush,tuft} from './garden.js'

const floor=.136,grey=0x766f65,white=0xded7c4,blue=0x315684
const box=(u,v,U,V,h,c,m)=>[[u,v,U,v,U,V,u,V],h,c,m]
export const beds=[
 [[-179.26,50.421,-149.12,50.45,-149.117,97.878,-162.023,98.017,-165.245,97.57,-165.57,99.321,
  -175.167,99.308,-175.405,96.311,-179.385,96.216],floor,grey,M.ROAD],
 [[-179.282,50.673,-176.643,50.704,-176.751,55.276,-179.286,55.341],.147,0x705137,M.SOIL],
 [[-149.342,50.586,-148.485,50.586,-147.992,98.143,-147.994,99.186,-161.085,99.176,-161.065,97.541,-149.315,97.53],.144,0xab9982,M.CONCRETE],
 box(-179.301,55.396,-176.932,62.993,.15,0xb3a488,M.CONCRETE),
 box(-177.169,60.953,-172.176,63.397,entrance,0xb3a189,M.CONCRETE),
 box(-160.601,58.916,-156.218,97.624,entrance,0xb19f87,M.CONCRETE),
 [poolOutline,.225,0xc7b291,M.CONCRETE],
 [[-179.293,63.272,-178.025,63.674,-177.955,94.822,-174.711,94.996,-174.64,99.211,-178.997,99.217,-179.402,95.003],.189,0x745031,M.SOIL],
 [[-164.818,97.088,-161.242,96.989,-161.059,99.308,-165.337,99.266],.201,0x736145,M.SOIL],
 box(-159.981,71.181,-158.623,79.711,.226,0x755135,M.SOIL)
]
const w=-175.121,e=-163.598
const vehicles=[
 [w,74.167,pi-.023,0,0xe9e6de,floor],
 [w,79.796,pi+.018,4,0x44474a,floor],
 [w,85.442,.008,1,0xe7e5db,floor],
 [w,91.136,pi-.032,3,0xb1b2b6,floor],
 [e,87.968,.016,2,0x325777,floor],
 [e+.037,93.873,-.017,10,0xe9e6db,floor]
]
export const cars=fleet(vehicles)
function marking(f,l,g){
 for(let [x,a,n,d,s] of [[w,72.747,8,2.839,-1],[e,74.052,8,2.862,1]]){
  for(let j=0;j<n;j++){
   if(s===1&&j===2)continue
   const z=a+d*(j+.5)
   if(g){g.rect(f,x+s*2.506,z,.159,1.512);continue}
   f.box(x+s*2.506,.187,z,.179,.107,1.507,0xc3b5a0,M.CONCRETE,31)
   if(l===2)for(let k of [-1,1])f.pole(x+s*2.503,z+k*.585,.239,.018,.028,0x89847a,M.METAL,.025,6)
  }
  if(!g)for(let j=0;j<=n;j++)f.flat(x,floor+.006,a+d*j,5.424,.072,s===1&&(j===3||j===4)?blue:white,M.WHITELINE)
 }
 if(g)return
 // Blue parking bay with a striped access lane on its left.
 f.flat(e,.144,81.202,5.314,2.787,0x466a95,M.MATTE)
 for(let j=0;j<10;j++){
  const q=f.sub(e-2.174+j*.481,81.201,.299)
  q.flat(0,.149,0,.082,2.825,white,M.WHITELINE)
 }
 const p=f.sub(e,84.081,pi/2)
 p.flat(0,.147,0,1.181,1.181,0x335b8e,M.MATTE)
 p.pole(.133,-.371,.15,.007,.097,white,M.MATTE,.095,9)
 for(let [u,v,a,b,t]of [[.081,-.166,.217,.074,-1.389],[.013,-.041,.221,.064,0],[-.073,.092,.371,.068,.107],[-.252,.241,.299,.068,-1.168]]){
  p.sub(u,v,t).flat(0,.157+.019*v,0,a,b,white,M.MATTE)
 }
 for(let j=0;j<9;j++){
  const t=-.926+j*.503
  p.sub(.042+.239*cos(t),.171+.226*sin(t),t).flat(0,.154,0,.052,.091,white,M.MATTE)
 }
}
function posts(f,l,g){
 const points=[[-180.978,75.63,.151],[-181.143,97.948,.094],[-178.491,64.027,.062],[-160.491,83.827,.048],[-160.324,94.897,.043]]
 if(g){
  for(let [x,z,d]of points)g.post(f,x,z,d)
  return
 }
 const steel=0xa6a08f,black=0x393c36
 // A single long-necked cobra light, separate from the low black post.
 const q=f.sub(points[0][0],points[0][1],pi/2)
 q.pole(0,0,.111,8.376,.102,steel,M.METAL,.055,8)
 q.pole(0,0,.13,.356,.195,0x87877f,M.METAL,.131,8)
 const offset=t=>[0,8.413+1.876*sin(t),2.017*(1-cos(t))]
 for(let j=0;j<9;j++)q.pipe(offset(j*pi/18),offset((j+1)*pi/18),.054,steel,M.METAL,.051,7,false)
 q.ball(0,10.296,2.336,.141,steel,M.METAL,.102,.377,9)
 q.ball(0,10.207,2.362,.124,0xffeac7,M.GLOW,.072,.294,9)
 const m=q.sub(0,0,-pi/2)
 m.box(0,2.972,.128,.859,.419,.036,0x406a55,M.METAL)
 sign(m,0,3.041,.151,.706,.123,'PARKING',white,'Sans',685,3)
 sign(m,0,2.876,.153,.746,.091,'SHERMAN AV',white,'Sans',620,2)
 const mast=f.sub(points[1][0],points[1][1])
 mast.pole(0,0,.124,3.671,.056,steel,M.METAL,.048,8)
 for(let j=0;j<2;j++){
  const t=mast.sub(0,0,pi*j/2),y=3.386+j*.264
  t.box(0,y,0,1.148,.238,.055,0xdfdfca,M.METAL)
  for(let a of [0,pi]){
   const p=t.sub(0,0,a)
   p.front(0,y,.029,1.101,.218,0xf5f3e5,M.METAL)
   sign(p,0,y,.035,1.054,.137,j?'El Camino Real':'Sherman Av',black,'Sans',682,2)
  }
 }
 const lamp=f.sub(points[2][0],points[2][1])
 lamp.pole(0,0,.124,5.139,.046,black,M.METAL,.042,7)
 lamp.pole(0,0,5.23,.134,.194,black,M.METAL,.291,9)
 lamp.pole(0,0,5.35,.106,.298,black,M.METAL,.209,9)
 lamp.pole(0,0,5.212,.043,.174,0xffeaa9,M.GLOW,.222,8)
 for(let j=3;j<5;j++){
  const p=f.sub(points[j][0],points[j][1],pi/2)
  p.pole(0,0,.135,2.15,.036,steel,M.METAL,.031,7)
  p.box(0,2.091,.042,.323,.486,.031,steel,M.METAL)
  p.front(0,2.091,.063,.313,.477,j===3?blue:white,M.METAL)
  const c=j===3?white:0x973723
  sign(p,0,2.177,.072,.283,.066,j===3?'RESERVED':'NO',c,'Sans',692,1)
  sign(p,0,2.038,.073,.264,.062,'PARKING',c,'Sans',696,1)
 }
}
export function court(f,l,g){
 posts(f,l,g)
 marking(f,l,g)
 if(g){
  cars.occupy(g)
  g.rect(f,-178.484,51.997,1.352,2.676)
  g.rect(f,-178.469,80.14,1.056,31.128)
  g.rect(f,-176.664,97.019,3.322,3.983)
  g.rect(f,-159.249,75.413,1.308,8.497)
  return
 }
 f.box(-177.981,.193,79.201,.122,.164,31.286,0xbda987,M.CONCRETE,31)
 f.box(-176.399,.194,94.874,3.136,.157,.153,0xbba985,M.CONCRETE,31)
 f.box(-159.291,.19,71.295,1.404,.152,.123,0xaca088,M.CONCRETE,31)
 f.box(-159.947,.19,75.529,.124,.152,8.296,0xaca187,M.CONCRETE,31)
 const r=rng(44717)
 // The little topiary rises above the rest of the eastern hedge.
 f.pole(-159.193,75.49,.203,.918,.075,0x715138,M.PLANK,.044,7)
 bush(f,-159.193,.781,75.489,.646,1.748,0x49592a,r,l?1:0)
 for(let j=0;j<29;j++)bush(f,-178.443,.184,64.927+1.041*j,.593,r.b(.652,.917),r.pick([0x3f5c2c,0x5e6832,0x666c39]),r,l?1:0)
 for(let j=0;j<5;j++)bush(f,-177.84,.123,51.125+.891*j,.841,r.b(1.137,2.085),0x59612d,r,l?1:0)
 for(let j=0;j<9;j++)bush(f,-159.331,.181,71.756+.914*j,.638,r.b(.682,.896),r.pick([0x5d672f,0x657838,0x495d24]),r,l?1:0)
 if(l)for(let j=0;j<28;j++)tuft(f,r.b(-178.405,-175.1),.184,r.b(95.171,99.086),.319,r.b(.312,.584),r.pick([0x7d803f,0x737948,0x687741]),r)
}
