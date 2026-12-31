// 2209. The drive in from College reaches through the corner of
// the building to the parking bays in the lane. The upper windows
// sit inside a second metal frame, with sun shades at both floors.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {pane} from './calAshMasonry.js'
import {collegeLip} from './calYaleEastSedro.js'
import {planting} from './willowApproachCraft.js'
import {bollard} from './calAshPlan.js'
import {room,glazing} from './display.js'
import {station} from './calYaleDesk.js'

const warm=0xe0cfb1,grey=0xa3a8a8,pale=0xe8e3d7,dark=0x484644
const iron=0x303034,rim=0x7b746c,glass=0x546a72
const drive=131.47,garLeft=drive-2.8,garRight=drive+2.8
export const face=-181.339
const trees=[[139.176,183.846,2.034],[146.808,183.951,1.733]]
export function collegePaving(p,f){
 p.put(f,[-150.826,-182.831,-134.822,collegeLip(-134.822),-134.282,collegeLip(-134.282),-134.31,-180.991,-151.568,-181.183],
   .148,0xbfb7a9,M.CONCRETE)
 p.put(f,[-128.639,collegeLip(-128.639),-121.021,-182.458,-121.021,-181.272,-128.639,-181.272],.148,0xbfb7a9,M.CONCRETE)
 for(const [x,z,w]of trees)p.slab(-x-w/2,-x+w/2,-184.392,-z+.513,0x765944,M.SOIL,.153)
}
function stand(q,l,g,x){
 if(g)return g.rect(q,x,2.636,.657,.068,.044)
 const a=q.sub(x,2.636),color=0x414345
 const rod=(x,y,X,Y)=>a.pipe([x,y,0],[X,Y,0],.034,color,M.METAL,.034,7,false)
 for(let s of [-1,1]){
  rod(.31*s,.164,.31*s,.631)
  a.pole(.31*s,0,.132,.055,.078,color,M.METAL,.073,7)
 }
 const n=l===2?11:6
 for(let j=0;j<n;j++){
  const t=j*pi/n,k=(j+1)*pi/n
  rod(.31*Math.cos(t),.628+.291*Math.sin(t),.31*Math.cos(k),.628+.291*Math.sin(k))
 }
}
function beds(q,l,g){
 stand(q,l,g,135.312)
 stand(q,l,g,136.263)
 for(const [a,b]of [[122.513,128.598],[134.283,149.081]]){
  const x=(a+b)*.5,w=b-a
  if(g){g.rect(q,x,.422,w,.753,.039);continue}
  q.box(x,.371,.425,w,.531,.801,rim,M.CONCRETE,31)
  q.box(x,.643,.431,w+.011,.059,.813,0x8d8379,M.STONE,29)
  q.flat(x,.677,.421,w-.213,.618,0x5c4432,M.SOIL)
  if(l)for(const [i,k]of a>130?[[134.762,139.014],[146.571,148.441]]:[[122.845,125.934]]){
   planting(q,l,i,.433,k,.433,Math.ceil((k-i)*2.6),.181,.218,0x607337,413*b,0,.674)
  }
 }
 // The short speed limit post is just east of the driveway.
 if(g)return bollard(g,q,127.479,2.801,.058)
 q.pole(127.479,2.801,.135,3.667,.047,grey,M.METAL,.047,7)
 const v=q.sub(127.479,2.801,-pi/2)
 v.box(0,3.149,.064,.469,1.104,.048,pale,M.METAL)
 if(l){
  v.front(0,3.569,.093,.451,.249,0xd6e435,M.MATTE)
  for(const [s,y,h]of [['SCHOOL',3.565,.086],['SPEED',3.333,.109],['LIMIT',3.188,.109],['20',2.953,.231]])
   sign(v,0,y,.101,.389,h,s,iron,'Narrow',692,2)
  v.front(0,2.693,.091,.314,.081,grey,M.MATTE)
 }
}
function sideLights(q,l){
 pane(q,l,147.583,1.977,.013,1.891,2.924,grey,glass,1,1)
 q.box(147.583,2.959,.111,1.923,.042,.071,grey,M.METAL,61)
 q.box(142.93,2.957,.067,7.099,.177,.072,0xb9aa92,M.STUCCO,61)
 // Offset of the window frame from the lower stone face.
 const x=137.142,w=4.668
 glazing(q,x,w,.395,3.346,4,grey,l,.096,2.862,.071,.598)
 room(q.sub(x,.06),w+.076,3.451,5.214,0xb0a38c,0x9f907a,pale,.162)
 if(!l)return
 station(q.sub(x-.714,-2.638,.126),l,1.577)
 q.box(x,3.247,-2.227,2.193,.073,.481,0xffedc4,M.GLOW)
 for(let d of [-1,1]){
  q.box(144.173+d*.652,.967,.104,.128,.121,.171,d<0?0x893b32:rim,M.METAL)
  q.box(144.173+d*.652,.944,.208,.153,.136,.037,rim,M.METAL)
 }
 q.box(143.538,1.878,.079,.195,.171,.027,0x993c30,M.METAL)
 q.box(134.559,1.546,.083,.193,.326,.038,pale,M.METAL)
 sign(q,134.559,1.593,.114,.161,.042,'NO',0x963938)
 sign(q,134.559,1.539,.114,.174,.051,'PARKING',0x963938)
}
function placards(q,l){
 q.box(drive,4.164,.236,3.046,.59,.146,0xe3e1d7,M.METAL)
 q.box(144.061,4.119,.139,2.349,.723,.101,pale,M.METAL)
 q.box(146.311,7.451,.229,4.138,.664,.135,pale,M.METAL)
 q.box(128.178,2.427,.192,.201,.847,.271,iron,M.METAL)
 if(!l)return
 for(const [s,x,w,c]of [['Plan',-.965,.641,0x4787ba],['Meet',-.274,.739,0x152e55],
   ['Done',.469,.718,0x469667],['.com',1.108,.547,0x2b3256]])
  sign(q,drive+x,4.16,.317,w,.231,s,c,'Trebuchet MS',770,0)
 for(const [z,c]of [[.201,0xb59d96],[.219,0x821e31]])
  sign(q,144.061,4.12,z,1.418,.497,'APP',c,'Sans',872)
 sign(q,145.549,7.591,.312,2.216,.224,'Strategic Building',0x163953,'Sans',550,1)
 sign(q,145.98,7.312,.312,1.313,.219,'Innovation',0x23426b,'Sans',550,1)
 q.box(144.841,7.301,.317,.871,.074,.018,0x469667,M.METAL)
 sign(q,147.532,7.469,.315,1.101,.438,'SBI',0x4a889c,'Serif',735,1)
}
function upper(q,l){
 const a=q.sub(134.316,-.067)
 for(let u of [-1,1]){
  const x=u*4.851
  for(let y of [6.021,9.542]){
   pane(a,l,x,y,.016,9.379,2.457,grey,glass,2,7)
   // The lower slatted shelf stands clear of the main overhang.
   a.box(x,y+1.146,.611,9.482,.064,1.209,grey,M.METAL)
   if(l){
    a.box(x,y+1.109,1.236,9.521,.096,.059,pale,M.METAL,47)
    for(let i=-3;i<=3;i++){
     const b=x+i*1.318
     a.box(b,y+1.037,.627,.057,.089,1.149,0x6d7071,M.METAL,45)
     a.pipe([b,y+1.493,.063],[b,y+1.159,1.106],.019,grey,M.METAL,.017,5,false)
    }
   }
  }
 }
 for(let y of [4.77,7.896,11.186])a.box(0,y,.452,19.512,.387,1.251,grey,M.METAL)
 for(let x of [-9.662,-4.84,0,4.84,9.662])a.box(x,7.93,.896,.341,6.798,.383,grey,M.METAL)
 // The stone end carries a short high window beneath the broad eave.
 pane(q,l,146.857,9.914,.124,4.881,1.623,grey,glass,1,4)
 q.box(146.934,10.901,.478,5.026,.109,1.141,grey,M.METAL)
}
export function college(f,l,g){
 const q=f.sub(0,face,pi)
 beds(q,l,g)
 if(g){
  g.rect(q,125.414,-.143,6.512,.376,.057)
  return
 }
 const band=(a,b,y,h,z=.033)=>q.box((a+b)*.5,y,-.192,b-a,h,.384+z*2,warm,M.STUCCO,47)
 band(122.083,149.547,8.063,7.192,-.112)
 band(122.167,149.643,3.952,1.244)
 for(let [a,b]of [[122.107,garLeft],[garRight,134.83],[139.45,149.58]])
  band(a,b,1.703,3.374)
 q.box(137.151,.203,-.238,4.717,.403,.513,rim,M.STONE,13)
 q.box(135.875,11.463,.593,27.716,.355,1.56,pale,M.STUCCO)
 q.box(drive,3.226,-.943,5.713,.256,.385,warm,M.STUCCO)
 q.box(drive,3.601,-.712,5.707,.497,1.414,warm,M.STUCCO)
 sideLights(q,l)
 upper(q,l)
 placards(q,l)
}
