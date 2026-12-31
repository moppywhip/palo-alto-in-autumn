// Mediterranean Wraps. A narrow, two-storey stucco shop at the higher
// end of the old Fine Arts facade. The service window sits below the
// paired sash and a little tiled pent roof.
import {pi,sin,cos,tint,M} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {entry,glazing,room,counter,tablet,glass} from './display.js'
import {shell,cap,units,downpipe,service,shutter,sash,aluminum,ink,enamel,cedar} from './calAshMasonry.js'
import {patio,chair} from './calAshPatios.js'
import {pendant,edgeLights} from './calAshShop.js'

const a=-66.838,b=-61.444,z=12.929,back=32.479
const blue=0x1f4678,navy=0x293545,red=0x9b3425,sand=0xe3b783,earth=0x9e5c43,olive=0x565331
const roast=0x885036,black=0x2a2525,mat=0xcdc5ae,peach=0xe7bf93,terra=0xa05238
const shade=0x283a58
export const wraps=[{
 name:'Mediterranean Wraps',
 style:{table:0xb69e7a,chairs:[0x473e37,0x42362d],seat:'weave',legs:0x564536,meal:0xac6c3b},
 rows:[[-66.214,8.046,.056,5,0],[-64.649,8.009,-.063,5,5],[-62.724,8.124,-.057,5,0]],
 heaters:[[-64.081,6.391,1]],
 flowers:[[-67.314,7.103,.64,0x9e5139,0,0,0xf5cb7c,true],[-65.576,6.254,1.312,0x946047,0,0,0xe6ac9b],
  [-61.705,8.174,1.481,0x985442,pi/2,0,0xe0b471],[-61.611,6.709,.691,0xb77956,0,1,0xdf7a59,true]]
}]
function roof(q,l){
 const c=0xa36d4e
 q.box(0,6.514,.223,q.len-.427,.229,.721,c,M.STUCCO,61)
 q.box(0,6.679,.623,q.len-.166,.112,.176,0x815d43,M.STUCCO,47)
 q.b.quad(q.p(-2.537,6.736,.665),q.p(2.537,6.736,.665),q.p(2.537,7.536,-1.583),q.p(-2.537,7.536,-1.583),terra,M.TIN)
 for(let s of [-1,1]){
  q.box(s*2.524,6.647,-.137,.352,.693,1.077,peach,M.STUCCO,31)
  cap(q.sub(s*2.514,-.139),.399,7.042,1.181,mat,.116)
 }
 if(!l)return
 for(let i=-13;i<=13;i++){
  const x=i*.182
  q.pipe([x,6.728,.694],[x,7.539,-1.588],.093,tint(terra,1+.142*cos(i*3.731)),M.STONE,.082,6,'start')
  if(i%3===1||i%3===-1&&i<0)q.box(x,6.356,.181,.077,.143,.544,0x573831,M.PLANK,15)
 }
}
function menu(v,l){
 const art=pic('California Mediterranean Wraps',323,183,(g,w,h)=>{
  g.fillStyle='#f0dfc7';g.fillRect(0,0,w,h)
  for(let [j,txt]of ['WRAPS','PLATES','SIDES'].entries()){
   const x=w*(j+.5)/3
   textFit(g,txt,x,26,87,21,'Serif',680,'#822d22',1)
   for(let i=0;i<7;i++){
    g.fillStyle=i===3?'#8d3d22':'#634237'
    g.fillRect(x-43,48+i*16,54+(i*67)%17,3)
    g.fillRect(x+24,48+i*16,13,3)
   }
  }
 })
 v.box(0,0,0,1.262,.819,.093,black,M.METAL,29)
 v.front(0,0,.055,1.209,.734,0xf2ede1,M.SIGN,art)
}
function food(q,l){
 // The grill and two upright rotisseries are visible from the sidewalk.
 const r=q.sub(.649,-5.223)
 r.box(0,1.911,-.241,2.328,1.51,.103,aluminum,M.CHROME,29)
 r.box(0,2.535,.031,2.542,.457,.731,0xa59a87,M.METAL,31)
 r.box(0,2.391,.397,2.651,.062,.081,0x625745,M.METAL,31)
 for(let s of [-1,1]){
  const x=s*.503
  r.pole(x,.089,1.066,1.209,.023,aluminum,M.CHROME,.023,6,false)
  r.pole(x,.089,1.413,.657,.148,s<0?roast:0xc7834c,M.MATTE,.257,9,'end')
  if(l===2)for(let j=1;j<7;j++){
   const radius=.148+.107*j/7
   r.pole(x,.089,1.418+j*.094,.026,radius+.009,tint(roast,1.171+.231*cos(6.712*j)),M.MATTE,radius,8,false)
  }
  r.box(x,1.164,.127,.868,.086,.862,aluminum,M.CHROME,31)
 }
 const c=q.sub(.357,-3.227)
 counter(c,3.238,1.213,.871,0x965835,0xd3c3a5)
 tablet(c,-1.077,.141,1.223,l)
 c.box(.459,1.239,-.099,2.03,.08,.406,aluminum,M.CHROME,31)
 for(let i=0;i<7;i++){
  const x=-.397+i*.281
  c.box(x,1.285,-.074,.264,.042,.391,[olive,0xcc562d,peach,0x648343,0xaf7144,0xa84534,0x8f9839][i],M.MATTE,31)
 }
 glass(c,.458,2.145,1.216,1.626,.299,.397)
 for(let x of [-.597,1.516]){
  c.box(x,1.422,.303,.031,.427,.039,sash,M.METAL,31)
  c.box(x,1.636,.096,.032,.054,.469,sash,M.METAL,31)
 }
 c.box(.458,1.647,.315,2.207,.063,.052,aluminum,M.METAL,31)
}
function shop(q,l){
 const p=q.sub(-.597,-.597)
 const W=4.019
 for(let x of [-2.667,1.553,2.622])q.box(x,1.638,-.311,.191,3.251,.657,sand,M.STUCCO,29)
 q.box(1.567,1.713,.036,.628,3.344,.092,peach,M.STUCCO,29)
 q.box(-1.038,.449,-.583,3.111,.831,.182,0x423627,M.PLANK,29)
 q.box(-1.038,.876,-.428,3.193,.071,.456,0x927a65,M.STONE,29)
 q.box(0,3.016,-.141,q.len,.309,.973,sand,M.STUCCO,45)
 service(q,l,2.211,-.457,0x615044,.691,2.539)
 q.box(2.209,2.737,-.471,.879,.333,.092,0x443e33,M.METAL,29)
 if(!l)return p.front(0,1.657,.037,W,2.679,0x394442,M.GLASS)
 entry(p,1.556,0,.914,2.886,aluminum,l,'433',false,2.367,.157)
 glazing(p,-.432,3.107,.87,2.883,2,navy,l,0,2.37,.045,.434)
 p.box(-1.541,.454,.055,.934,.831,.103,0x4e4535,M.PLANK,31)
 p.box(-1.309,2.278,.064,1.012,.428,.025,navy,M.METAL,31)
 sign(p,-1.32,2.277,.085,.787,.254,'OPEN',0xff755a,'Sans',700,4)
 room(p,W-.047,3.001,7.879,0xdbb994,0xab7f5d,0xe0c6a5)
 for(let i=-1;i<=1;i++){
  const x=i*1.236
  pendant(p,x,-1.037,2.971,2.218,0x824d2f,.12)
  if(i===-1)menu(p.sub(x,-4.901,0,2.194),l)
 }
 edgeLights(p,l,0,-2.651,2.937,3.454,5)
 food(p,l)
 const table=p.sub(-1.614,-1.633,-pi/2)
 table.box(0,.89,0,1.74,.068,.517,0xb08159,M.PLANK,31)
 for(let s of [-1,1])chair(table.sub(s*.441,.556,pi,.159),1,navy)
}
function front(q,l){
 q.box(0,4.923,-.249,q.len,3.883,.556,sand,M.STUCCO,61)
 for(let s of [-1,1]){
  const u=s*1.128,y=5.309
  q.box(u,y,.051,1.853,1.529,.105,tint(sand,.861),M.STUCCO,29)
  for(let j of [-1,0,1])q.front(u+.642*j,y,.108,j?.343:.891,1.287,j?0x34424e:0x45637b,M.WINDOW)
  if(l)q.box(u,4.602,.121,1.808,.119,.267,tint(sand,1.067),M.STONE,31)
 }
 roof(q,l)
 shop(q,l)
 q.disk(-.401,3.752,.213,.539,.533,blue,M.METAL,l?25:12)
 q.disk(-.401,3.752,.227,.484,.476,0xd7e8db,M.METAL,l?25:12)
 if(!l)return
 q.disk(-.401,3.831,.238,.442,.371,0x87b5c4,M.METAL,23)
 sign(q,-.503,3.855,.26,2.584,.372,'Mediterranean',0x9e3823,'Script',720,0,false,true)
 sign(q,-.401,3.548,.261,.865,.184,'WRAPS',0x153e6d,'Sans',780,1)
 for(let x of [-1.615,.796]){
  q.box(x,4.008,.126,.142,.326,.191,0x67492c,M.METAL,29)
  q.box(x,3.991,.203,.106,.231,.136,0xffdea5,M.GLOW,31)
 }
}
export function med(f,l){
 const q=shell(f,a,b,z,back,6.872,peach)
 front(q,l)
 f.box(-64.091,7.409,26.947,5.388,1.177,11.039,peach,M.STUCCO,31)
 units(f,l,6.879,[[-64.028,18.772,3.747,4.158,2.208,0xc5af98]])
 units(f,l,7.994,[[-65.271,24.411,1.053,1.886,.286],[-64.311,30.476,1.491,1.83,.377]])
 if(l){
  const rear=f.sub((a+b)/2,back)
  downpipe(rear,l,-2.234,7.973)
  service(rear,l,.769,.049,0x7b604d)
  shutter(rear,l,-1.038,2.135,.043,1.264,.829,0x836349)
  for(let i=0;i<2;i++)shutter(rear,l,(i-.5)*1.953,5.688,.043,1.386,1.451,0x867566)
 }
}
function tent(q,l,g){
 if(!g){
  q.box(0,2.504,0,3.177,.107,3.193,shade,M.FABRIC,63)
  for(let i=0;i<4;i++){
   const v=q.sub(0,0,i*pi/2)
   v.b.tri(v.p(-1.578,2.561,1.578),v.p(1.578,2.561,1.578),v.p(0,3.128,0),tint(shade,i%2?.903:1.058),M.FABRIC)
   if(!l)continue
   for(let j=-1;j<=1;j++){
    const x=j*1.024
    v.pipe([x-.514,2.464,1.539],[x+.511,2.182,1.539],.012,aluminum,M.METAL,.012,4,false)
    v.pipe([x-.514,2.182,1.539],[x+.511,2.464,1.539],.012,aluminum,M.METAL,.012,4,false)
   }
  }
 }
 for(let x of [-1.544,1.544])for(let z of [-1.54,1.54]){
  if(g)g.post(q,x,z,.085)
  else{
   q.box(x,1.224,z,.043,2.49,.043,aluminum,M.METAL,31)
   if(l===2)q.box(x,.061,z,.224,.118,.224,0x686767,M.CONCRETE,31)
  }
 }
}
export function medPatio(f,l,g){
 const v=f.sub(-64.437,7.873,0,.151)
 for(let s of [-1,1])tent(v.sub(1.618*s,0),l,g)
 for(let x of [-2.569,-1.223,.113,1.441,2.712]){
  if(g)g.rect(v,x,-1.799,1.331,.127,.022)
  else{
   v.box(x,.481,-1.799,1.281,.836,.054,0x914537,M.FABRIC,31)
   v.box(x,.949,-1.799,1.326,.044,.091,sash,M.METAL,31)
   for(let s of [-1,1])v.box(x+s*.629,.483,-1.799,.035,.932,.093,sash,M.METAL,31)
  }
 }
 patio(wraps[0],f,l,g)
}
