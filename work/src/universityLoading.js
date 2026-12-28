// North side of the service lane behind the 300 block. The laser survey
// places the shops and their neighbours at slightly different depths.
import {Frame} from './mesh.js'
import {pi,min,max,abs,round,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver} from './millwork.js'
import {loadingCars} from './laneCars.js'

const zinc=0xb0afa6,lead=0x645f55,black=0x332f2a
const steel=M.METAL,paint=M.MATTE
const back=41.893,brickBack=41.927
const shelf=0xa8947c
const rooftop=[
 // x, z, case width, depth, height, fan side
 [232.13,31.23,1.428,1.941,1.23,1],[236.55,34.2,1.704,2.003,1.407,-1],
 [240.69,34.34,1.173,2.156,1.054,1],[237.87,37.74,1.32,1.111,.899,-1],
 [243.78,30.675,1.214,1.393,.914,-1],[245.81,26.97,1.547,1.491,1.019,1],
 [243.55,37.31,1.241,1.041,1.124,1],[241.102,37.709,.837,1.168,1.041,-1],
 [215.67,18.539,.935,1.132,1.243,-1],[221.513,23.975,1.429,1.101,1.211,1],
 [224.916,23.757,3.109,1.199,1.103,1],[216.834,30.572,1.167,2.741,1.205,1],
 [225.834,34.083,1.287,.972,1.003,-1],[224.282,40.387,1.279,1.203,.962,-1]
]
const stacks=[
 [231.521,27.235,.327,.613],[233.627,29.927,.392,1.687],
 [235.129,29.674,.264,.893],[234.42,40.186,.415,1.127],
 [237.158,40.613,.356,.763],[241.182,28.068,.39,1.129],
 [244.803,33.312,.333,.913],[242.654,33.225,.214,.947],
 [244.269,29.247,.118,2.27],[244.573,29.247,.118,2.116],
 [223.607,17.551,.276,.982],[223.357,19.758,.347,1.148],
 [216.538,27.69,.394,1.21],[217.464,27.9,.351,1.117],
 [220.236,27.837,.36,1.173],[223.231,29.639,.206,.982],
 [227.476,31.411,.29,1.246],[227.941,37.658,.238,1.424]
]
export function loadingSurvey(d){
 for(let r of d.b){
  const k=r[0],p=r[4]
  if(k===59383||k===59385)p[p.length-3]=p[p.length-1]=k===59383?brickBack:back
  // Retain the surveyed west office and the south side of this block.
  if(k===64451)r[4]=p.slice(0,8).concat([217.61,64.71,217.61,64.282,248.967,64.282,248.967,49.532,
    217.61,49.532,217.61,49.487,193.514,49.487,193.514,46.97])
 }
}
function roofHeight(x,z){
 if(x<229.9)return 6.199+(z-11.47)*.022
 return 7.634-abs(x-239.713)*.068
}
// The aerial photographs show closely spaced exhaust cowls, cooling
// units, four twin skylights, and one small parabolic dish.
export function condenser(p,l,w,d,h,s=1){
 const q=p.sub(0,0,s<0?pi:0)
 q.box(0,.095,0,w+.12,.19,d+.12,0x807e77,steel)
 q.box(0,h*.5+.128,0,w,h-.156,d,0xbdbdb7,steel)
 q.box(0,h+.021,0,w+.031,.089,d+.057,0xd1d2ce,steel)
 q.box(-.041*w,h*.473+.129,d/2,w*.782,h*.698,.03,0x3b4a46,steel)
 const v=q.sub(0,0,-pi/2)
 v.box(0,h*.475+.114,w*.5,d*.766,h*.688,.023,0x425154,steel)
 if(!l)return
 for(let a of [q,v]){
  const X=a===q?w:d,z=(a===q?d:w)/2+.031
  let n=round(h*8)
  for(let i=1;i<n;i++)a.box(-.023*X,h*(.113+.677*i/n)+.12,z,.779*X,.017,.033,zinc,steel)
 }
 const R=min(w,d,h)*.317,n=l===2?14:7
 q.pole(0,0,h+.06,.041,R,0x353838,steel,R,n)
 q.pole(0,0,h+.097,.046,R*.294,0x838383,steel,R*.322,n)
 if(l===2)for(let i=0;i<6;i++)q.sub(0,0,i*pi/3).box(R*.617,h+.139,0,R*.779,.021,.018,0x939395,steel)
}
function cowl(p,l,r,h){
 const n=l===2?10:7
 p.box(0,.08,0,2*r,.19,2*r,0x8b8983,steel)
 p.pole(0,0,.077,h*.552,r*.664,zinc,steel,r*.664,n)
 p.pole(0,0,h*.503,.078,r*.754,0x747977,steel,r*.756,n)
 p.pole(0,0,h*.562,h*.355,r*.651,0x565854,steel,r*.942,n)
 p.pole(0,0,h*.773,.113,r*.951,silver,steel,r,n)
 p.pole(0,0,h*.866,h*.127,r,0xc5c4bd,steel,r*.587,n)
}
function rooftopRuns(f,l){
 // Outlets tie into the long horizontal runs near the back. The red
 // uprights just beyond them are visible over the eastern parapet.
 const q=f.sub(249.109,40.537,pi/2),rust=0xb04d2e
 for(let s of [-1,1]){
  q.pole(.316*s,.334,7.197,2.071,.023,rust,steel)
  q.pipe([.316*s,9.267,.334],[.316*s,9.425,.194],.023,rust,steel)
  q.pipe([.316*s,9.424,.195],[.316*s,9.425,-.118],.023,rust,steel)
  for(let y of [7.573,8.849])q.pipe([.313*s,y,.305],[.313*s,y,-.273],.018,rust,steel)
 }
 for(let i=0;i<8;i++)q.pipe([-.312,7.234+i*.273,.335],[.312,7.234+i*.273,.335],.021,rust,steel)
 for(let [x,z,a,Z]of [[232.107,31.529,0,4.664],[240.501,34.531,0,2.454],[243.137,30.033,0,7.198],[246.299,27.173,0,1.907],[244.132,32.27,pi/2,3.322]]){
  const v=f.sub(x,z,a,roofHeight(x,z))
  v.box(0,.296,Z*.5,.483,.37,Z,0xa1a6a4,steel)
  if(l===2)for(let i=.691;i<Z;i+=1.127)v.box(0,.289,i,.499,.416,.056,0x737a78,steel)
 }
 const u=f.sub(232.06,36.174,0,7.099)
 u.box(2.618,.516,0,5.557,.374,.506,zinc,steel)
 u.box(.01,.413,-.004,.611,.598,.547,zinc,steel)
 if(l<2)return
 for(let x of [230.884,234.628,239.069,242.385,247.871]){
  const t=f.sub(x,31.197,0,roofHeight(x,31.197))
  let dir=x<239.71?.068:-.068
  for(let i=0;i<2;i++)t.pipe([i*.118,.126,-3.76],[i*.118,.126,8.609],.023,zinc,steel)
  for(let i=0;i<5;i++)t.box(.059,.056,i*2.794-2.873,.419,.095,.119,lead,steel)
  t.pipe([.112,.116,7.442],[.956,.117+dir*.857,7.442],.036,lead,steel)
 }
}
function roof(b,l,right){
 const f=new Frame(b),x0=right?229.9:210.4,x1=right?249.38:229.9,Z=right?back:brickBack
 const match=x=>right?x>229.9:x<229.9
 const R=rng(right?448:791)
 for(let [x,X]of right?[[x0,239.713],[239.713,x1]]:[[x0,x1]]){
  const N=l===2?round(X-x):1
  for(let i=0;i<N;i++){
   const L=x+(X-x)*i/N,H=L+(X-x)/N
   const p=(u,v)=>f.p(u,roofHeight(u,v),v)
   b.quad(p(L,11.472),p(L,Z),p(H,Z),p(H,11.472),tint(0xadaaa4,R.b(.958,1.048)),M.GRAVEL)
  }
 }
 if(right)f.box(239.64,7.643,11.691,19.421,.173,.117,0xa59d8e,steel)
 else f.box(220.147,6.576,11.639,19.447,.84,.131,0x935443,M.BRICK)
 for(let x of [x0+.075,x1-.074]){
  const p=new Frame(b,x,(Z+11.47)/2,pi/2),W=Z-11.47,
    h=right?7.733:7.036
  p.box(0,h*.5,0,W,h,.106,right?0xc5baaa:0xb28068,M.STUCCO)
  p.box(0,h,.007,W-.101,.074,.174,zinc,steel)
 }
 if(right){
  // The front parapet is higher than its shallow gable.
  f.box(239.639,7.31,11.608,19.469,.717,.114,0xdbcdbd,M.STUCCO)
  for(let x of [229.9,249.38]){
   const p=[f.p(x,6.926,Z),f.p(239.713,6.926,Z),f.p(239.713,7.634,Z)]
   if(x>239.713)p.reverse()
   b.tri(...p,0xc1b4a7,M.STUCCO)
   f.beam([x,roofHeight(x,Z),Z+.016],[239.713,7.634,Z+.016],.097,.14,zinc,steel)
  }
 }
 for(let [x,z,w,d,h,s]of rooftop){
  if(!match(x))continue
  condenser(f.sub(x,z,0,roofHeight(x,z)-.074),l,w,d,h,s)
 }
 if(!l)return
 for(let [x,z,r,h]of stacks){
  if(match(x))cowl(f.sub(x,z,0,roofHeight(x,z)-.025),l,r,h)
 }
 for(let x of right?[232.05,236.43,240.813,246.221]:[219.08]){
  const y=roofHeight(x,24.663)
  f.box(x,y+.048,24.614,1.808,.223,2.673,0x8d928d,steel)
  for(let s of [-1,1]){
   f.box(x,y+.206,24.614+s*.627,1.543,.094,1.178,0xe3e2d4,M.TRAVERTINE)
   f.box(x,y+.211,24.614+s*.617,1.314,.143,1.014,0xcecfc6,M.MATTE)
  }
 }
 if(right){
  rooftopRuns(f,l)
  const q=f.sub(243.929,29.256,.147,7.33)
  q.box(0,.085,0,1.357,.231,1.357,0x606462,steel)
  q.pole(-.243,0,.142,.782,.053,lead,steel)
  q.beam([-.249,.848,0],[.051,1.118,.019],.088,.149,silver,steel)
  q.disk(0,1.147,0,.524,.46,0x9e9d93,steel,15)
  q.disk(0,1.147,.029,.473,.412,0xc4c1b7,steel,15)
  q.pipe([0,.689,0],[0,1.163,.447],.033,lead,steel)
 }else{
  for(let [x,z,X]of [[227,34.141,229.07],[224.98,40.22,227.712],[221.865,27.848,222.269]]){
   f.box((X+x)/2,roofHeight(x,z)+.125,z,X-x,.286,.196,zinc,steel)
  }
 }
}

// The alley is a dead end at the Apple side wall. Leave a walkable line
// along it and approaches to each service door between the bins and cars.
const bins=[
 [211.317,43.031,-.026,2.485,1.178,0x336460,'RECYCLE'],
 [215.904,42.525,-.039,.717,.763,0x475954,'LANDFILL'],
 [225.199,42.61,.021,2.014,1.173,0x2d5e69,'RECYCLE'],
 [225.871,44.118,pi/2-.14,.764,.779,0x928968,'LANDFILL'],
 [228.929,42.453,-.171,.728,.742,0x446747,'COMPOST'],
 [237.113,42.65,.115,.734,.764,0x3e684a,'COMPOST'],
 [238.028,42.633,.008,.719,.748,0x626260,'LANDFILL'],
 [245.463,42.697,-.006,1.95,1.213,0x375965,'RECYCLE'],
 [248.497,44.476,pi/2-.071,.742,.758,0x3a503e,'COMPOST'],
]
const services=[
 // Number, door axis, width, colour, header, louvre, jamb light side
 [318,213.352,1.059,0x726357,2.29,1,-1],
 [320,217.73,1.102,0x9f5345,2.336,2,-1],
 [322,222.891,1.32,0x556463,2.42,0,1],
 [324,227.786,1.052,0x46443d,2.309,1,-1],
 [326,234.951,1.425,0x584a43,2.415,2,-1],
 [328,239.439,1.068,0x969286,2.321,0,1],
 [338,247.367,1.119,0x5e6665,2.402,1,1],
]
const meters=[[214.721,1],[219.843,2],[223.999,1],[230.692,1],[232.61,2],[241.762,3]]
export function loadingWalls(g){
 loadingCars(g)
 for(let [x,z,a,w,d]of bins)g.rect(new Frame(null,x,z,a),0,0,w,d,.062)
 for(let [x,n]of meters)g.rect(new Frame(null,x,x<229.9?brickBack:back),0,.181,.338*n,.346,.052)
}
function roller(p,l,w,d,c,label){
 const large=w>1,H=large?1.478:1.076
 p.box(0,H*.519+.131,0,w*.968,H-.195,d*.951,c,steel)
 p.box(0,H-.056,0,w,.102,d,tint(c,1.185),paint)
 p.box(0,.264,0,w*.875,.155,d*.914,tint(c,.701),steel)
 p.box(0,H+.041,0,w-.022,.092,d-.026,large?0x3d4444:tint(c,.784),paint)
 if(!l)return
 for(let s of [-1,1]){
  const t=p.sub(w*s*.417,-d*.337,pi/2)
  t.pipe([0,.116,-.047],[0,.116,.047],.112,0x222427,paint,.112,9)
  if(large){
   t.pipe([-.789,.104,-.041],[-.789,.104,.041],.104,0x29292a,paint,.104,9)
   p.box(.449*w*s,.807,d*.481,.064,1.126,.066,tint(c,1.18),steel)
   p.box(.29*w*s,H+.092,-.008,.156,.073,d*.856,0x4a4742,paint)
   p.box(.497*w*s,.998,0,.149,.275,d*.791,tint(c,.817),steel)
   p.sub(.58*s,0,.05).box(0,.573,.581,.117,.372,.027,silver,steel)
  }
 }
 p.pipe([-.344*w,H+.031,d*.525],[.344*w,H+.031,d*.525],.029,tint(c,.65),steel)
 p.box(0,H*.719,.477*d,large?.55:.356,large?.262:.155,.016,0xdedecf,paint)
 if(l===2){
  sign(p,0,H*.719,.477*d+.011,large?.472:.314,large?.134:.091,label,0x334436,'Narrow',620,3)
  const R=rng(p.x*278)
  if(large){
   for(let i=0;i<8;i++)p.box(w*((i+.5)/8-.5),H+.083,.046,.041,.06,.964,0x363a39,steel)
   for(let j=0;j<12;j++)p.front(w*R.b(-.42,.42),H*R.b(.286,.60),.477*d,R.b(.044,.128),.011,tint(c,R.b(.813,1.4)),paint)
  }
  for(let i=0;i<4;i++)p.box((i-1.5)*w*.212,.486,.477*d,.035,.214,.017,tint(c,1.15),paint)
 }
}
function slats(q,x,y,z,w,h,l,c){
 q.box(x,y,z,w,h,.071,c,steel)
 q.front(x,y,z+.037,w-.061,h-.073,0x302f2b,steel)
 const N=l===2?round(h/.059):round(h/.112)
 for(let i=1;i<N;i++)q.box(x,y-h*.5+i*h/N,z+.051,w-.074,h/N*.524,.024,c,steel)
}
function delivery(q,l,[n,x,w,c,h,v,s]){
 const a=q.sub(x,0)
 a.box(0,h*.5+.115,.043,w+.138,h+.048,.114,tint(c,.69),steel)
 a.box(0,h*.5+.122,.089,w,h-.097,.063,black,steel)
 const split=w>1.2
 for(let [u,k,r]of split?[[-.168*w,.658*w,s],[.332*w,.324*w,-s]]:[[0,w,s]]){
  a.box(u,h*.5+.126,.118,k-.013,h-.143,.052,c,steel)
  a.box(u,.268,.137,k-.024,.207,.028,tint(c,1.163),steel)
  if(!l)continue
  for(let Y of [.448,1.268,h-.163])a.box(u-r*k*.473,Y,.149,.042,.137,.047,zinc,steel)
 }
 a.box(0,h+.255,.154,w+.291,.055,.357,tint(c,.766),steel)
 if(!l)return
 const u=split?.075:s*(w*.5-.108)
 if(v)slats(a,split?-.163*w:0,v===1?.709:1.979,.14,split?.579:w*.604,.382,l,tint(c,.86))
 a.box(u,1.067,.164,.096,.288,.039,silver,steel)
 a.pipe([u,1.107,.172],[u,1.107,.252],.034,iron,steel)
 a.pipe([u,1.107,.245],[u-s*.117,1.107,.245],.021,zinc,steel)
 a.box(0,1.491,.158,.331,.178,.025,shelf,paint)
 sign(a,0,1.491,.176,.232,.117,String(n),0x282522,'Sans',700,4)
 let k=(w/2+.261)*s
 a.box(k,2.156,.059,.196,.241,.143,0x686153,steel)
 a.box(k,2.142,.122,.175,.159,.109,0xffe4b3,M.GLOW)
 a.box(k,2.272,.124,.27,.082,.289,lead,steel)
 if(l<2)return
 a.box(s*(w*.5+.186),1.37,.066,.092,.143,.054,0x343631,paint)
 a.disk(s*(w*.5+.186),1.369,.097,.021,.021,zinc,steel,8)
 for(let j=0;j<3;j++)a.box(k,2.079+j*.063,.183,.227,.016,.02,lead,steel)
 a.pipe([k,2.206,.028],[k,2.942,.028],.019,zinc,steel)
 if(n===326||n===322||n===318){
  const uv=pic('loading-service',155,95,(g,w,h)=>{
   g.fillStyle='#eee8da';g.fillRect(0,0,w,h)
   g.fillStyle='#803331';g.fillRect(2,2,w-4,35)
   textFit(g,'PLEASE',w/2,20,116,22,'Narrow',650,'#fff7f0',3)
   textFit(g,'KEEP DOOR',w/2,53,138,24,'Narrow',690,'#49392d',2)
   textFit(g,'CLEAR',w/2,78,122,19,'Sans',680,'#3d372c',3)
  })
  sign(a,0,1.222,.163,.264,.162,uv)
 }
}
function supply(q,l,n){
 const silverGrey=0x938f86
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*.353,h=1.473+j*.054
  q.box(x,h-.043,.144,.327,.786,.277,silverGrey,steel)
  q.box(x,h-.043,.282,.29,.735,.059,tint(silverGrey,1.072),steel)
  q.pipe([x,h+.125,.276],[x,h+.125,.358],.119,lead,steel,.096,10)
  q.disk(x,h+.125,.362,.088,.088,0xe7e5d0,paint,11)
  if(l<2)continue
  q.front(x,h+.145,.367,.071,.032,0x282920,steel)
  q.front(x-.031,h-.068,.316,.107,.076,0xf7ede4,paint)
  q.box(x+.093,h-.255,.323,.034,.146,.057,iron,steel)
  q.pole(x,.171,.074,1.15,.039,zinc,steel)
  q.pole(x,.118,h+.239,.848,.037,zinc,steel)
 }
 q.box(0,2.477,.101,n*.378,.208,.181,zinc,steel)
 q.pole(0,.073,2.48,1.073,.061,zinc,steel)
}
function cases(q,l,x,w,c){
 q.box(x,4.075,.016,w+.157,1.277,.066,tint(c,.819),M.STONE)
 const t=q.sub(x,.052)
 const k=w/2
 t.front(0,4.073,.013,w,1.136,0x5d6460,M.WINDOW)
 for(let s of [-1,1])t.box(0,4.075+s*.599,.017,w+.092,.079,.105,c,steel)
 if(l)for(let i=0;i<=4;i++)t.box(-k+w*i/4,4.075,.03,.05,1.131,.073,c,steel)
 if(l===2)for(let i=1;i<3;i++)t.box(0,3.475+i*.397,.022,w,.043,.048,c,steel)
}
function eastEnd(f,l){
 // The exposed length of the glazed store's west party wall between
 // the two eaves. A stone plinth, horizontal cuts and a metal drip.
 const q=f.sub(249.376,45.726,pi/2),W=7.66,H=8.998
 q.box(0,.315,.023,W,.372,.061,0x928d82,M.STONE)
 q.box(0,.496,.032,W,.049,.097,0xa19b8c,steel)
 q.box(0,9.098,.049,W,.092,.153,0xabaca6,steel)
 if(!l)return
 const R=rng(340),N=11
 for(let i=0;i<N;i++){
  const d=(H-.526)/N
  let X=-W/2
  for(let j=0;j<6&&X<W/2;j++){
   const A=min(W/2,X+W*(j===0&&i%2?.105:.213))
   q.front((A+X)*.5,.526+(i+.5)*d,.014+R.b(.002,.013),A-X-.015,d-.017,tint(0xb8b5aa,R.b(.943,1.041)),M.LIMESTONE)
   X=A
  }
 }
 if(l===2){
  for(let u of [-3.408,3.496])q.box(u,4.766,.026,.019,8.466,.023,0x696661,M.MATTE)
  for(let j=0;j<9;j++)q.box(j*.856-3.414,.495,.091,.027,.044,.026,0x777771,steel)
 }
}
export function loadingLane(f,l){
 eastEnd(f,l)
 f.flat(229.814,.13,45.655,39.209,7.88,0x8f8981,M.ROAD)
 f.flat(220.138,.134,42.268,19.534,.757,0x968f81,M.CONCRETE)
 f.flat(239.733,.134,42.233,19.544,.696,0xb0a895,M.CONCRETE)
 f.flat(229.841,.133,48.941,39.481,1.265,0x9f958a,M.CONCRETE)
 if(!l)return
 const R=rng(456)
 for(let x=210.5;x<249.38;x+=2.13){
  f.flat(x,.136,49.021,.017,1.014,0x5d594d,M.STONE)
  f.flat(x-.05,.136,42.236,.019,.665,0x665f51,M.STONE)
 }
 for(let [x,z]of [[214.83,48.157],[242.389,48.159],[234.691,42.689]]){
  f.flat(x,.138,z,.786,.356,0x424339,steel)
  for(let j=-6;j<=6;j++)f.flat(x+.055*j,.141,z,.027,.299,0x656966,steel)
 }
 if(l===2)for(let j=0;j<41;j++){
  const t=f.sub(R.b(210.437,249.091),R.b(42.158,48.916),R.b(-.83,.83))
  const n=R()<.658
  t.flat(0,.139,0,n?R.b(.106,.351):.097,.029,n?0x746e62:R.pick([0xc69347,0xa87948,0xa04f28]),n?M.ROAD:M.FABRIC)
 }
}
export function shopBack(b,rec,l){
 const right=rec[0]===59385
 roof(b,l,right)
 const f=new Frame(b),q=f.sub(0,right?back:brickBack),x0=right?229.9:210.4,x1=right?249.38:229.9
 const w=x1-x0,mid=(x1+x0)*.5,H=right?6.926:6.997
 const colour=right?0xb6a692:0x9e6756
 q.box(mid,H/2,-.126,w-.091,H,.252,colour,right?M.STUCCO:M.BRICK)
 q.box(mid,.345,.009,w,.69,.077,right?0x8a8170:0x815d53,M.CONCRETE)
 if(!right)q.box(mid,H,.016,w,.154,.186,zinc,steel)
 for(let row of services)if((row[1]>229.9)===right)delivery(q,l,row)
 if(!l)return
 for(let [x,z,a,W,d,C,label]of bins){
  if((x>229.9)===right)roller(f.sub(x,z,a,.135),l,W,d,C,label)
 }
 for(let [x,n]of meters)if((x>229.9)===right)supply(q.sub(x,0),l,n)
 for(let [x,W]of right?[[231.72,1.706],[235.79,2.072],[241.923,1.617],[247.288,1.409]]:[[212.861,1.517],[216.611,1.433],[223.115,1.728],[227.778,1.413]]){
  if(x===216.611||x===241.923)slats(q,x,4.146,.083,W,.976,l,lead)
  else cases(q,l,x,W,right?0x817568:0x734c42)
 }
 for(let x of right?[230.171,238.36,243.991,248.96]:[210.714,218.571,225.896,229.448]){
  q.pole(x,.092,.25,H-.312,.061,zinc,steel)
  q.pipe([x,.306,.09],[x,.231,.253],.06,lead,steel)
  if(l===2)for(let j=0;j<5;j++)q.pole(x,.091,.542+j*1.469,.066,.072,lead,steel)
 }
 for(let Y of [2.91,3.047,5.159])q.pipe([x0+.124,Y,.067],[x1-.124,Y,.067],.018,Y<3.1?zinc:lead,steel)
 if(l<2)return
 for(let i=0;i<10;i++)q.box(x0+.295+i*2.003,2.952,.067,.079,.228,.091,zinc,steel)
 for(let [x,a]of right?[[233.942,1.448],[245.178,1.04]]:[[219.052,1.047],[224.142,1.218]]){
  q.box(x,5.789,.136,a,.544,.311,0x807f77,steel)
  slats(q,x,5.778,.311,a-.071,.457,l,0x949188)
  q.box(x,6.416,.088,.172,.762,.158,zinc,steel)
 }
}
