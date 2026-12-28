import {Frame,Batch,unit} from './mesh.js'
import {M,pi,TAU,hypot,sin,cos,atan2,smooth,clamp,round,abs,floor,min,max,mix,rng,blend,tint} from './palette.js'
// The original street cast ends with four cyclists (40–43). Interior
// staff and seated diners have separate clothes, headwear and hand props.
const designs=[
// shoulders, skin, hair, cut, clothing, trousers, extra
 [1.07,0xcf9170,0x221917,'crop','jacket',0x35404b,'pack'],
 [.89,0xe6aa8a,0x442a20,'pony','sweater',0x435677,'scarf'],
 [.98,0x975f46,0x211b19,'bun','puffer',0x2d3436,'shades'],
 [1.1,0xedb79b,0x795039,'cap','hoodie',0x364459,'pack'],
 [.93,0xc28a64,0x29201e,'bob','coat',0x463537,'tote'],
 [1.02,0x8d5641,0x241e1d,'curls','jacket',0x886945,'glasses'],
 [.931,0xeac29c,0xb77647,'bob','jacket',0x5a6371,'glasses'],
 [1.04,0xd28e67,0x242020,'knit','sweater',0x2f3840,'beard'],
 [.907,0xf0b285,0xcc9e62,'ponytail','denim',0x453c38,'pack'],
 [.978,0xf3c599,0xb6aca3,'crop','puffer',0x405261,'glasses'],
 [1,0xbb8061,0x1d181c,'crop','hoodie',0x4c4e51,'phones'],
 [.913,0xe7ab8a,0x241b1c,'bun','coat',0x31343c,'scarf'],
 [1.133,0xcd8e6b,0x2e201b,'crop','denim',0x322c29,'beard'],
 [.954,0x855038,0x261c18,'curls','sweater',0x425477,'tote'],
 [.921,0xe1baa1,0x282326,'bob','puffer',0x2c353f,'pack'],
 [.971,0xe0a581,0x513831,'knit','hoodie',0x3e4b62,'scarf'],
 [.924,0xdba884,0x251c1a,'ponytail','jacket',0x384557,'phone'],
 [1.023,0xbe8266,0x211d1b,'crop','sweater',0x534840,'phone'],
 [1.037,0xe4ab86,0x573b2f,'cap','jacket',0x394a60,'cup'],
 [.959,0xb27454,0x2b1e1d,'bun','puffer',0x343032,'cup'],
 [1.044,0xd29a7a,0x31211c,'helmet','jacket',0x2d323a,'pack'],
 [.928,0x985f3f,0x211c19,'helmet','sweater',0x31343d,'pack'],
 [1.034,0xebb48b,0x624124,'helmet','denim',0x384251,'shades'],
 [.895,0xe1a07b,0x231818,'helmet','hoodie',0x484b52,'ponytail'],
 // The front of house and line staff.
 [.911,0xd58f6c,0x271c17,'bun','polo',0x282e37,'apron'],
 [1.063,0xc77e57,0x201716,'cap','tee',0x30303a,'apron'],
 [.971,0xe7ae86,0x251815,'crop','chef',0x272830,'glasses'],
 [1.093,0x996342,0x1e1713,'crop','chef',0x24252a,'beard'],
 // Everyday indoor looks.
 [.942,0xe5b68c,0x271718,'ponytail','tee',0x626a7d,'glasses'],
 [.983,0xb26e4b,0x20191b,'curls','polo',0x81573b,'watch'],
 [1.052,0xe7ac85,0x3a241c,'crop','oxford',0x384655,'glasses'],
 [.904,0x995b48,0x211914,'bun','knit',0x31313e,'earrings'],
 // 52–63 carry a pair of chopsticks in the right hand.
 [1.066,0xe4ad89,0x262326,'crop','polo',0x263441,'glasses'],
 [.88,0xdb916a,0x261a1a,'pony','tee',0x555979,'earrings'],
 [1.013,0xb47753,0x251a16,'curls','sweater',0x353235,'beard'],
 [.929,0xe4ab8b,0x372321,'bob','knit',0x374547,'glasses'],
 [1.109,0xeab98f,0xa49d8e,'crop','oxford',0x4e4238,'watch'],
 [.944,0x985544,0x20181b,'bun','tee',0x283541,'earrings'],
 [1.014,0xc7846c,0x1e1614,'cap','hoodie',0x524638,'watch'],
 [.89,0xebb883,0x261e1a,'ponytail','sweater',0x363742,'earrings'],
 [.975,0xe8be92,0x472e24,'crop','tee',0x555b63,'watch'],
 [.932,0xe4a576,0x7b492a,'bob','denim',0x253343,'watch'],
 [1.053,0x885137,0x221d1c,'crop','oxford',0x3e4356,'beard'],
 [.944,0xecc7ad,0x40231a,'bun','jacket',0x495969,'glasses']
]
// 64 and 65 belong to the controllable walker and bicycle.
const runners=[
 [1.023,0x965a42,0x252022,'curls','tee',0x1e4037,'track'],
 [.902,0xe2a475,0x311e1d,'ponytail','tee',0x303238,'track'],
 [1.047,0xdea97a,0x231916,'crop','tee',0x1b262a,'track'],
 [.914,0xb17156,0x211c1c,'bun','tee',0x244436,'track']
]
// Separate studio outfits have soft leggings and grip socks. The public
// model IDs between the distance runners and these guests belong to
// leaves and to the Marguerite buses.
const studio=[
 [.913,0xdfa986,0x382823,'ponytail','tee',0x242832,'studio'],
 [.964,0x975f3e,0x211d1c,'bun','tee',0x423441,'studio'],
 [1.021,0xe8b99c,0x3f241c,'crop','tee',0x222930,'studio'],
 [.902,0xb97551,0x231c17,'ponytail','tee',0x292c37,'studio'],
 [1.046,0x996044,0x191818,'curls','tee',0x243434,'studio'],
 [.916,0xf0bc9b,0xad7546,'bun','tee',0x504651,'studio']
]
const outfit=k=>k>=88?studio[k-88]:k>=66?runners[k-66]:designs[k-20]
export const people=[...designs.map((_,i)=>i+20),...runners.map((_,i)=>i+66),...studio.map((_,i)=>i+88)]
export function shoulders(k){return outfit(k)[0]}
export const palette=[0x344552,0x265766,0x2b393b,0x9b5640,0xd0a474,0xb34631,0x5d6c53,0x526d75,0x586376,0x435232,0x303135,0x292d3a,0x272c37,0x677579,0x406683,0x8e403e,0xddd3b9,0x52343e,0xaa7453,0xe9d4b8,0x2c5551,0xbe7c3c,0x334946]
const ink=0x242225,wool=0xe3dbc9,denim=0x3b556c,silver=0x8b908e
const dye=75,skin=76,knit=77,leather=M.MATTE
const toeShade=0xdcd9ce
// Vertices carry up to two skinning indices. UV.y = next bone + (0..1)
// weight. These materials use interpolated dye instead of atlas coordinates.
export function bind(b,v,k,k2=k,w=0){
 for(let i=v;i<b.vi;i++){
  const p=i*5
  let f=typeof w==='function'?w(b.v[p+1]):w
  b.v[p+3]=f>=.99999?k2:k
  b.v[p+4]=f>=.99999?k2:k2+f
 }
}
// Closed contours through measured cross sections. Smooth normals follow the
// profile from one section to the next, including shoes, jacket and jawline.
export function loft(b,rings,c,m,n=12,z=0,squareness=1){
 let k=b.vi
 b.space((rings.length+2)*n,n*6*rings.length)
 const root=u=>Math.sign(u)*Math.pow(abs(u),squareness)
 for(let j=0;j<rings.length;j++){
  const [y,x,r,w,kz=0,shade=1]=rings[j]
  const A=rings[max(j-1,0)],B=rings[min(j+1,rings.length-1)]
  for(let i=0;i<n;i++){
   let a=i*TAU/n,C=cos(a),S=sin(a)
   let u=root(C),v=root(S)
   let l=C/max(.001,r),q=S/max(.001,w)
   let dx=B[1]-A[1]+u*(B[2]-A[2]),dz=(B[4]||0)-(A[4]||0)+v*(B[3]-A[3])
   let N=unit(l*(B[0]-A[0]),-l*dx-q*dz,q*(B[0]-A[0]))
   b.vert([x+r*u,y,z+kz+w*v],N,c,m,0,0,shade)
   let s=k+j*n+i,t=k+j*n+(i+1)%n
   if(j){b.idx(s-n,s,t);b.idx(t,t-n,s-n)}
  }
 }
 let top=k+(rings.length-1)*n
 for(let j=1;j<n-1;j++){b.idx(k,k+j,k+j+1);b.idx(top,top+j+1,top+j)}
}
function hairCap(b,l,hair,cut,wide){
 let n=l===2?24:l?13:8,k=b.vi
 const long=['bob','pony','ponytail','bun'].includes(cut)
 const dense=cut==='curls',hat=['helmet','knit','cap'].includes(cut)
 const m=l===2?9:l?5:3
 b.space(n*(m+1),n*m*6)
 for(let i=0;i<n;i++){
  const a=i*TAU/n,u=cos(a),v=sin(a)
  let t0=mix(long?-.961:-.683,.332,smooth(-.28,.867,u))
  t0+=.036*cos(a*4)+.017*cos(a*11)
  for(let j=0;j<=m;j++){
   let t=mix(t0,pi*.5,j/m),scale=(dense?1.146:1)+.023*sin(a*13+2*t)
   let x=.006+.105*scale*u*cos(t),y=1.62+.128*scale*sin(t),z=.091*wide*scale*v*cos(t)
   if(long&&u<.1&&j<2)y-=max(0,-u)*.037
   let o=(i*(m+1))+j,p=k+o,q=k+(o+(m+1))%(n*(m+1))
   b.vert([x,y,z],unit(u*cos(t),sin(t),v*cos(t)),tint(hair,.983+.12*sin(7*a)),knit,0,0,j?.99:.826)
   if(j){b.idx(p-1,p,q);b.idx(q,q-1,p-1)}
  }
 }
 if(!l)return
 const ball=(p,x,y,z,c)=>b.ball(p,x,y,z,c,knit,l===2?10:7,l===2?7:4)
 if(cut==='curls'||cut==='bun'){
  let r=rng(313)
  if(cut==='bun')ball([-.103,1.683,0],.075,.072,.067,hair)
  for(let i=0;i<(l===2?24:9);i++){
   let a=i*2.4,t=r.b(-.422,1.45)
   if(cos(a)>.324)t=max(t,.746)
   let u=cut==='bun'?.022:.036
   ball([.092*cos(a)*cos(t),1.621+.139*sin(t),.079*sin(a)*cos(t)],u,u*1.181,u,tint(hair,r.b(.781,1.236)))
  }
 }
 if(cut==='pony'||cut==='ponytail'){
  ball([-.106,1.657,0],.052,.051,.054,hair)
  loft(b,[[1.302,-.168,.021,.019],[1.414,-.161,.044,.048],[1.529,-.171,.043,.059],[1.61,-.146,.056,.044],[1.68,-.129,.029,.034]],hair,knit,l===2?11:7)
 }
 if(cut==='bob')for(let d of [-1,1]){
  loft(b,[[1.37,-.04,.066,.037,d*.096],[1.444,-.023,.097,.047,d*.089],[1.54,-.023,.104,.043,d*.069],[1.625,-.023,.073,.031,d*.069],[1.681,-.025,.042,.021,d*.066]],hair,knit,l===2?11:7)
 }
 if(hat){
  let hard=cut==='helmet',cap=cut==='cap',c=hard?0xe1dfd6:cap?0x344056:0x9d6551
  loft(b,[[1.638,0,.119,.105],[1.664,0,.119,.104],[1.724,-.004,.103,.09],[1.769,0,.057,.064],[1.778,0,.021,.022]],c,knit,l===2?16:9)
  if(cap)ball([.112,1.669,0],.088,.007,.091,c)
  if(hard&&l===2){
   for(let d of [-1,1]){
    b.tube([.037,1.669,d*.098],[.068,1.484,d*.055],.007,.006,ink,leather,5)
    b.tube([-.074,1.653,d*.091],[.056,1.511,d*.061],.007,.006,ink,leather,5)
    for(let j=-1;j<2;j++)ball([.087+j*.031,1.715-j*.021,d*.063],.021,.016,.016,0x373d3c)
   }
  }else if(!cap)loft(b,[[1.641,0,.119,.108],[1.672,0,.125,.104],[1.687,0,.119,.101]],tint(c,1.213),knit,16)
 }
}
export function face(b,l,tone,hair,cut,extra,width){
 let wide=clamp(width,.926,1.03)
 const start=b.vi,glasses=extra==='glasses'||extra==='shades'
 if(!l){
  b.ball([.019,1.603,0],.099,.134,.083,tone,skin,7,5)
 }else{
  loft(b,[
   [1.485,.064,.032,.026*wide,0,.728],[1.497,.052,.052,.046*wide,0,.862],
   [1.526,.031,.074,.065*wide],[1.553,.023,.083,.075*wide],
   [1.587,.02,.088,.081*wide],[1.606,.016,.087,.082*wide],
   [1.625,.013,.094,.081*wide],[1.658,.014,.089,.079*wide],
   [1.709,.009,.068,.053*wide],[1.73,.01,.033,.025*wide]
  ],tone,skin,l===2?22:11,0,.881)
 }
 const dot=(x,y,z,w,h,d,c,m=skin,N=8,V=5)=>b.ball([x,y,z],w,h,d,c,m,N,V)
 const line=(x,y,z,X,Y,Z,r,c,m=skin,R=r)=>b.tube([x,y,z],[X,Y,Z],r,R,c,m,5,false)
 const dark=blend(tone,0x5c251d,.284)
 if(l){
  for(let d of [-1,1]){
   dot(.006,1.575,d*.08*wide,.016,.032,.012,tone)
   if(l===2)dot(.016,1.576,d*.087*wide,.008,.017,.005,dark)
  }
  loft(b,[[1.552,.109,.009,.014],[1.559,.111,.016,.016],[1.569,.11,.019,.011],[1.614,.094,.012,.01]],tint(tone,1.013),skin,8)
  if(extra==='beard'){
   loft(b,[[1.461,.062,.034,.038],[1.481,.049,.059,.056],[1.497,.039,.068,.068],[1.52,.027,.081,.066],[1.539,.023,.082,.066]],tint(hair,1.36),knit,16)
   for(let d of [-1,1])line(.104,1.544,0,.099,1.538,d*.026,.006,hair,knit,.008)
  }
  if(l===2){
   let lip=blend(tone,0x91251f,.472)
   dot(.108,1.527,0,.004,.0048,.019,lip)
   for(let d of [-1,1]){
    line(.108,1.531,0,.102,1.535,d*.026,.0023,0x783d34,skin,.0014)
    line(.105,1.537,0,.106,1.538,d*.012,.002,lip)
    dot(.112,1.555,d*.011,.006,.0018,.0037,dark)
    const hairline=blend(hair,dark,.466)
    line(.105,1.617,d*.014,.095,1.623,d*.04,.0041,hairline,knit,.0044)
    line(.095,1.623,d*.04,.084,1.618,d*.053,.0045,hairline,knit,.0015)
    let z=.033*wide*d
    dot(.097,1.598,z,.0072,.0056,.016,0xe0d4bb)
    dot(.104,1.598,z,.0025,.0053,.0054,0x513326)
    dot(.1063,1.598,z,.0014,.0036,.0036,0x211c1b)
    dot(.1071,1.6,z+.0012,.0013,.0013,.0014,0xfff7e7)
    line(.103,1.6,d*.02,.104,1.604,d*.032,.0018,hair,knit)
    line(.105,1.604,d*.032,.094,1.601,d*.049,.00187,hair,knit)
   }
  }
  if(extra==='earrings')for(let d of [-1,1]){
   dot(.008,1.55,d*.089*wide,.004,.009,.004,0xd59833,M.METAL)
   dot(.008,1.536,d*.089*wide,.006,.008,.006,wool,M.STONE)
  }
  if(glasses){
   const f=new Frame(b,0,0,-pi/2)
   for(let h of [-1,1]){
    f.ring(h*.036,1.599,.113,.028,.021,.0037,ink,leather,15,0,TAU)
    line(.113,1.606,h*.063,.016,1.598,h*.084,.0032,ink,leather)
    if(extra==='shades')dot(.112,1.599,.036*h,.007,.023,.031,0x2c2930,leather)
   }
   line(.114,1.601,-.007,.114,1.601,.007,.0035,ink,leather)
  }
 }
 hairCap(b,l,hair,cut,wide)
 if(extra==='phones'&&l){
  for(let h of [-1,1])dot(.011,1.577,h*.09,.046,.045,.028,ink,leather)
  for(let i=0;i<11;i++){
   let t=i*pi/11,u=t+pi/11
   line(.008,1.582+.196*sin(t),.101*cos(t),.008,1.582+.196*sin(u),.101*cos(u),.009,ink,leather)
  }
 }
 // Keep a visible neck above layers. Broader backs have shorter necks.
 for(let j=start;j<b.vi;j++)b.v[j*5+1]+=.033-.064*(width-1)
 bind(b,start,1)
}
export function upper(b,l,tone,style,extra,w){
 const n=l===2?16:l?11:6,bulky=style==='puffer',hood=style==='hoodie',coat=style==='coat',open=style==='jacket'||style==='denim'||coat
 const jacket=style==='denim'?0xc7deed:0xffffff
 const V=bulky?1.16:hood?1.066:1,trunk=w*V
 let first=b.vi
 const ball=(p,x,y,z,c,m=leather)=>b.ball(p,x,y,z,c,m,l===2?12:8,l===2?7:4)
 const reach=(v,h,c,s,m=dye)=>b.tube(v,h,s,s,c,m,l===2?8:5,false)
 loft(b,[[1.388,-.008,.074,.071,0,.761],[1.47,.001,.056,.059,0,.879],[1.582,.017,.051,.045]],tone,skin,n)
 bind(b,first,0,1,y=>smooth(1.433,1.535,y)*.76)
 first=b.vi
 let lower=coat?.752:bulky?.896:.889
 let rings=[
  [lower,-.007,.142*V,coat?.227:.203*max(w,.999),0,.875],
  [lower+.054,-.004,.133*V,coat?.223:.197*max(w,.999)],
  [.967,-.003,.121*V,.188*max(trunk,.994)],[1.067,0,.104*V,.149*trunk,0,.959],
  [1.165,.002,.113*V,.151*trunk],[1.275,.012,.128*V,.164*trunk],
  [1.342,.008,.12*V,.177*trunk],[1.398,0,.098*V,.204*w],
  [1.417,0,.086*V,.182*w],[1.447,0,.069,.105*w,0,.891],[1.453,0,.069,.063,0,.763]]
 if(!l)rings=rings.filter((_,i)=>[0,3,5,7,10].includes(i))
 loft(b,rings,jacket,dye,n)
 if(l){
  // Raised seams, collar and layered outer clothing.
  if(open){
   let prev=null
   for(let [y,x,r] of rings){
    const d=y>1.33?mix(.046,.069,(y-1.33)/.148):y<.98?.068:.038
    let a=[x+r+.003,y,-d],e=[x+r+.003,y,d]
    if(prev){
     b.quad(prev[0],prev[1],e,a,extra==='beard'?0x34383a:wool,knit,[1,0,0])
     for(let i of [0,1])reach(prev[i],i===0?a:e,tint(jacket,.74),.006)
    }
    prev=[a,e]
   }
   for(let d of [-1,1]){
    b.tri([.098,1.461,d*.068],[.133,1.338,d*.121],[.156,1.226,d*.031],0xdcd9d0,dye,unit(1,.27,d*.33))
    if(l===2){
     reach([.119,1.098,d*.135],[.102,.999,d*.077],0xe5e1d9,.006)
     for(let i=0;i<4;i++)ball([.135+.012*sin(i),1.247-i*.093,d*.059],.004,.006,.006,silver,M.METAL)
    }
   }
  }else{
   if(hood||bulky){
    ball([-.095,1.405,0],.092,.108,.16,0xeaeaea,dye)
    for(let d of [-1,1])reach([.033,1.444,d*.104],[-.141,1.378,d*.146],0xe9e7e6,.047)
   }
   if(bulky){
    for(let j=1;j<8;j++){
     let s=rings[j],v=rings[j-1],k=(v[0]+s[0])*.5
     loft(b,[[v[0]+.001,v[1],v[2]*1.004,v[3]*1.003,0,.823],[k,(v[1]+s[1])*.5,(v[2]+s[2])*.531,(v[3]+s[3])*.531],[s[0]-.001,s[1],s[2]*1.004,s[3]*1.003,0,.954]],0xffffff,dye,n)
     reach([v[1]+v[2]+.011,v[0],0],[s[1]+s[2]+.011,s[0],0],ink,.006,leather)
    }
   }
   if(hood)for(let d of [-1,1])reach([.088,1.445,d*.042],[.156,1.284-d*.024,d*.036],wool,.004,knit)
   loft(b,[[1.434,.002,.074,.091],[1.455,.003,.078,.087],[1.474,.003,.069,.075]],0xe0e0da,dye,n)
   if(style==='sweater')loft(b,[[.889,-.007,.143,.204],[.927,-.004,.139,.201]],0xdddddb,dye,n)
  }
  if(extra==='track'){
   // White raglan piping and a varsity P stitched on the left chest.
   for(let s of [-1,1]){
    reach([.08,1.43,.082*s],[.075,1.313,.156*s],wool,.006,knit)
    reach([.075,1.313,.156*s],[.036,1.263,.165*s],wool,.006,knit)
    reach([.036,1.263,.165*s],[.023,1.023,.153*s],wool,.006,knit)
   }
   const mark=(u,v,U,V)=>reach([.139-.48*u,1.293+v,-u],[.139-.48*U,1.293+V,-U],wool,.0052,knit)
   mark(.051,0,.051,.075);mark(.045,.075,.087,.075);mark(.051,.037,.086,.037)
   mark(.087,.037,.087,.075);mark(.044,0,.059,0)
  }
  if(style==='tee')loft(b,[[1.435,.017,.067,.099],[1.448,.016,.069,.091],[1.453,.016,.057,.081]],0xc6c6c6,dye,n)
  if(style==='polo'||style==='oxford'||style==='chef'){
   const chef=style==='chef'
   for(let d of [-1,1]){
    b.tri([.082,1.464,d*.057],[.092,1.4,d*.12],[.137,1.359,d*.024],0xcdc9c3,dye,unit(1,.521,d*.446))
    b.tri([.082,1.464,d*.057],[.133,1.387,0],[.137,1.359,d*.024],0xf0ece7,dye,unit(1,.236,0))
   }
   if(chef)loft(b,[[1.407,.006,.084,.11],[1.455,.012,.083,.095],[1.481,.01,.075,.081]],0xd6d3d1,dye,n)
   if(l===2)for(let [y,x] of [[1.344,.129],[1.26,.14],[1.183,.121],[1.101,.112],[1.027,.111],[.963,.12]]){
    if(style==='polo'&&y<1.235)break
    for(let d of chef?[-1,1]:[0])ball([x,y,d*.037],.003,.006,.006,chef?0x181719:wool,leather)
   }
  }
  if(style==='knit'){
   for(let i=0;i<7;i++){
    let y=.988+i*.062,x=y<1.213?.115:y>1.321?.136:.147
    let width=y<1.211?.155:y>1.322?.191:.17
    loft(b,[[y,.008,x,width],[y+.009,.008,x+.002,width+.001]],wool,knit,n)
   }
   loft(b,[[1.407,0,.096,.128],[1.434,.013,.093,.101],[1.481,.009,.068,.077]],0xeeebe6,dye,n)
  }
  if(extra==='apron'||style==='chef'){
   const c=style==='chef'?0x33333a:0x634637
   // Twill waist tie and a divided hip pocket with bound edges.
   loft(b,[[.863,-.012,.151,.207],[.916,0,.143,.199],[1.014,0,.123,.182]],c,knit,n,0,.77)
   loft(b,[[.97,0,.133,.187],[1.001,0,.128,.186]],tint(c,.742),knit,n)
   let panel=[[.862,.143,.136],[.986,.131,.136],[1.111,.112,.101],[1.27,.149,.103],[1.334,.137,.101]]
   for(let i=1;i<panel.length;i++){
    let [y,x,z]=panel[i-1],[Y,X,Z]=panel[i]
    if(style==='chef'&&i>1)break
    b.quad([x,y,-z],[x,y,z],[X,Y,Z],[X,Y,-Z],c,knit,[1,0,0])
    for(let d of [-1,1])reach([x,y,z*d],[X,Y,Z*d],tint(c,1.33),.004,knit)
   }
   if(extra==='apron'){
    b.quad([.144,1.283,-.082],[.144,1.283,-.013],[.146,1.314,-.013],[.146,1.314,-.082],wool,knit,[1,0,0])
    for(let d of [-1,1]){
     reach([.134,1.332,.089*d],[.051,1.45,.083*d],c,.011,knit)
     reach([.051,1.45,.083*d],[-.09,1.431,.088*d],c,.009,knit)
     ball([.139,1.313,.089*d],.004,.008,.008,0xd4ac65,M.METAL)
    }
   }
   reach([.15,.945,-.085],[.15,.945,.085],0xb2977e,.004,knit)
   reach([.15,.945,.017],[.151,.864,.017],0xb2977e,.003,knit)
  }
  if(extra==='scarf'){
   const scarf=style==='coat'?0xe9b574:style==='hoodie'?0x804541:0xd68d4c
   loft(b,[[1.365,.049,.082,.071],[1.417,.024,.11,.129],[1.447,.01,.105,.135],[1.491,.006,.087,.111]],scarf,knit,n)
   for(let d of [-1,1])reach([.118,1.421,d*.021],[.155,1.113+.049*d,d*.055],scarf,.038,knit)
  }
  if(extra==='pack'||extra==='ponytail'){
   const c=hood?0x775844:style==='jacket'?0x232e32:0x3e505c
   loft(b,[[.997,-.168,.073,.133],[1.022,-.186,.09,.147],[1.287,-.181,.09,.149],[1.394,-.162,.076,.119],[1.425,-.165,.059,.072]],c,leather,n,0,.694)
   for(let d of [-1,1]){
    let z=.117*d*w
    reach([-.176,1.192,z],[.084,1.147,1.227*z],c,.024,leather)
    reach([.079,1.146,1.22*z],[.09,1.339,1.157*z],c,.024,leather)
    reach([.091,1.339,1.147*z],[.048,1.444,z],c,.023,leather)
    reach([.048,1.444,z],[-.161,1.428,z],c,.025,leather)
    reach([-.152,1.443,z],[-.155,1.304,z],c,.023,leather)
   }
   if(l===2){
    ball([-.254,1.109,0],.057,.115,.129,tint(c,1.133),leather)
    reach([-.268,1.379,.046],[-.268,1.388,-.056],0xc0ac8c,.011,knit)
    reach([-.306,1.155,.088],[-.306,1.155,-.087],0x1f2628,.005,leather)
   }
  }
  if(extra==='tote'){
   const strap=0x735040
   for(let d of [-1,1]){
    reach([0,1.465,-.179],[d*.102,1.136,-.277],strap,.013,leather)
    reach([d*.102,1.136,-.277],[d*.139,.939,-.262],strap,.013,leather)
   }
   loft(b,[[.692,0,.138,.049],[.777,0,.151,.068],[.96,.003,.155,.061],[.985,0,.169,.057]],0xcfb48b,knit,n,-.267,.642)
  }
 }
 bind(b,first,0,2,y=>smooth(1.053,.901,y)*.804)
}
export function limbs(b,l,tone,hair,style,trousers,extra,w,i,meal){
 let d=i*2-1,z=.089*d,k=3+i*6,n=l===2?11:l?8:5,slim=w<1? .905:1.02
 let start=b.vi
 const cuff=style==='hoodie'||style==='puffer'
 const pants=style==='coat'?tint(trousers,.77):trousers
 const track=extra==='track',sock=extra==='studio'
 const boot=style==='coat'||extra==='beard'||style==='denim',shoe=track?(w<1?0xe9bd80:0x47656d):boot?0x4d372b:style==='hoodie'?0xe1dccc:0x34383e
 const band=boot?0x252626:toeShade
 const ball=(p,x,y,z,c,m=leather)=>b.ball(p,x,y,z,c,m,l===2?8:6,l===2?5:4)
 if(track){
  loft(b,[[.452,.009,.058*slim,.056*slim],[.515,.009,.064*slim,.059*slim],[.657,0,.081*slim,.073*slim],[.735,0,.082,.074]],tone,skin,n,z)
  loft(b,[[.657,0,.104*slim,.092*slim],[.683,-.002,.099*slim,.094*slim],[.847,-.004,.118*slim,.097*slim],[.927,0,.123,.094]],pants,knit,n,z)
  if(l)for(let x of [-.014,.014])b.tube([x,.662,z+d*.092*slim],[x,.9,z+d*.097*slim],.005,.005,wool,knit,5,false)
 }else loft(b,[[.454,.01,.071*slim,.067*slim],[.529,.007,.079*slim,.07*slim],[.665,-.003,.091*slim,.082*slim],[.827,-.01,.113*slim,.09*slim,0,.872],[.917,0,.093,.087,0,.771]],pants,knit,n,z)
 bind(b,start,k,k+1,y=>.5*smooth(.539,.446,y))
 start=b.vi
 if(track){
  loft(b,[[.128,0,.039,.035],[.184,.003,.035,.034],[.302,-.017,.052*slim,.047*slim],[.358,-.012,.054*slim,.05*slim],[.428,.002,.051*slim,.05*slim],[.504,.008,.059*slim,.058*slim]],tone,skin,n,z)
  loft(b,[[.087,0,.046,.044],[.153,0,.043,.041],[.186,.003,.04,.037]],wool,knit,n,z)
  if(l)loft(b,[[.164,.002,.043,.04],[.173,.003,.042,.039]],pants,knit,n,z)
 }else loft(b,[[.111,0,.052,.051,0,.851],[.179,0,.054,.052],[.228,-.005,.054,.046],[.344,-.015,.066*slim,.062*slim],[.452,0,.071*slim,.067*slim],[.507,.006,.072*slim,.069*slim]],pants,knit,n,z)
 if(l&&!track&&!sock){
  loft(b,[[.104,0,.057,.053],[.145,0,.056,.054]],tint(pants,1.152),knit,n,z)

 }
 bind(b,start,k+1,k,y=>.521*smooth(.437,.517,y))
 start=b.vi
 if(sock){
  loft(b,[[.001,.052,.114,.042],[.013,.054,.119,.047],[.041,.052,.109,.046],[.064,.022,.088,.041],[.089,.005,.052,.044],[.138,0,.049,.048]],wool,knit,n,z,.757)
  if(l===2)for(let k=0;k<3;k++)b.tube([.095+.018*k,.011,z-.035],[.095+.018*k,.011,z+.035],.004,.004,ink,knit,5)
 }else{
 loft(b,[[.002,.061,.126,.046],[.013,.061,.132,.05],[.029,.061,.133,.051]],band,leather,n,z,.669)
 loft(b,[[.025,.061,.131,.052],[.058,.061,.132,.052],[.078,.035,.101,.049],[.106,.004,.066,.048],[boot?.152:.111,0,.058,.05]],shoe,leather,n,z,.706)
 if(l===2){
  for(let u=0;u<4;u++)b.tube([.067+.014*u,.107-.0063*u,z-.03],[.067+.014*u,.107-.0063*u,z+.03],.0027,.0027,boot?ink:wool,knit,5)
  b.tube([-.011,.052,z+.049*d],[.068,.057,z+.051*d],.006,.003,band,leather,5)
 }
 }
 bind(b,start,k+2)
 let h=k+3;z=d*.194*w
 let wide=cuff?1.145:1
 start=b.vi
 const short=style==='polo'||style==='tee'||style==='chef'
 if(!short)loft(b,[[1.084,-.002,.053*wide,.052*wide],[1.138,-.003,.057*wide,.055*wide],[1.288,.003,.067*wide,.061*wide],[1.361,-.003,.067*wide,.062*wide],[1.395,0,.051*wide,.048*wide,-d*.006],[1.413,-.003,.034,.018,-d*.017]],0xf3f3f3,dye,n,z)
 const rolled=style==='oxford'
 if(short){
  // Split the sleeve just above the elbow. Do not interpolate the
  // material through the wrist when the forearm turns.
  loft(b,[[1.085,-.001,.049,.048],[1.119,0,.051,.051],[1.227,.001,.059,.059]],tone,skin,n,z)
  loft(b,[[1.202,.002,.071,.067],[1.216,0,.073,.069],[1.31,.002,.069,.066],[1.385,0,.059,.055],[1.413,-.004,.04,.031,-d*.024]],0xf2f3f1,dye,n,z)
 }
 bind(b,start,h,h+1,y=>smooth(1.162,1.08,y)*.519)
 start=b.vi
 if(short||rolled){
  loft(b,[[.845,.001,.029,.027],[.892,.002,.033,.034],[1.026,.003,.051,.049],[1.126,0,.05,.051]],tone,skin,n,z)
  if(rolled){
   loft(b,[[.993,.001,.057,.057],[1.066,.001,.064,.059],[1.129,.001,.053,.057]],0xf8f8f8,dye,n,z)
   loft(b,[[.977,.001,.066,.063],[1.012,0,.067,.063]],0xd0d1d0,dye,n,z)
  }
  if((extra==='watch'||extra==='track')&&d<0){
   loft(b,[[.858,.002,.037,.037],[.886,.002,.036,.038]],ink,leather,n,z)
   ball([0,.874,z-.036],.021,.021,.007,0xc2b0a2,M.METAL)
   ball([0,.874,z-.041],.018,.018,.005,0x27232b,M.GLASS)
  }
 }else{
 loft(b,[[.845,0,.04,.036],[.898,.003,.041,.039],[1.014,.001,.056*wide,.053*wide],[1.124,0,.055*wide,.057*wide]],0xffffff,dye,n,z)
 if(l)loft(b,[[.843,0,.039,.038],[.885,0,.046,.046]],0xdcdcd5,dye,n,z)
 }
 bind(b,start,h+1,h,y=>.593*smooth(1.068,1.138,y))
 start=b.vi
 let handles=extra==='phone'||extra==='cup',grip=handles&&d>0
 const hand=track||grip||hair==='helmet'||meal&&d>0
 loft(b,[[hand?.749:.703,.003,.025,.012],[.754,-.001,.042,.017],[.784,.005,.043,.023],[.828,.002,.035,.022],[.862,0,.028,.021]],tone,skin,n,z)
 if(l===2){
  b.tube([.021,.799,z],[.048,.752,z-.016*d],.017,.009,tone,skin,7)
  for(let i=-1;i<=2;i++)ball([i*.018-.011,hand?.752:.719,z-d*(hand?.019:.012)],.01,hand?.02:.031,hand?.022:.011,tone,skin)
 }
 if(grip){
  let f=new Frame(b,0,z)
  if(extra==='phone'){
   f.box(-.007,.779,-.018,.168,.011,.081,ink,leather)
   f.box(-.007,.786,-.018,.153,.005,.073,0x688295,leather)
  }else{
   // The raised forearm turns this cup upright, parallel to the street.
   f.pipe([-.062,.754,-.045],[.064,.754,-.045],.034,0xf3eada,leather,.048,12)
   f.pipe([-.025,.754,-.045],[.022,.754,-.045],.041,0xb08655,knit,.045,12)
   f.pipe([.057,.754,-.045],[.077,.754,-.045],.051,ink,leather,.047,12)
  }
 }
 bind(b,start,h+2)
}
function utensils(b,l){
 const start=b.vi
 for(let d of [-1,1]){
  const f=new Frame(b)
  f.pipe([0,0,.003*d],[.224,0,.01*d],.0028,0x50301c,M.MAPLE,.0044,l===2?7:4)
  f.pipe([.201,0,.0092*d],[.207,0,.0095*d],.0048,0xc7a16b,M.METAL,.0048,6)
 }
 bind(b,start,15)
}
export function bicycle(b,l,color){
 const q=new Frame(b),rim=.337
 let start=b.vi
 let tube=(p,v,r,c=color)=>q.pipe(p,v,r,c,M.METAL,r,l===2?8:5)
 for(let a of [
  [-.552,rim,-.036,.323],[-.552,rim,-.217,.718],[-.219,.715,.29,.774],[-.032,.321,.335,.698],
  [-.038,.32,-.217,.871],[.29,.82,.551,rim],[.302,.805,.239,1.038]
 ])tube([a[0],a[1],0],[a[2],a[3],0],.022)
 q.ball(-.21,.889,0,.141,ink,leather,.043,.083,9)
 tube([.248,1.027,-.239],[.248,1.027,.239],.017,silver)
 for(let d of [-1,1])tube([.255,1.023,d*.2],[.127,1.008,d*.2],.022,ink)
 if(l){
  q.ring(-.036,.323,.057,.077,.077,.023,ink,M.METAL,16,0,TAU)
  for(let r of [-.066,.062])tube([-.55,rim+r,.057],[-.036,.312+r,.057],.007,ink)
  tube([-.557,.761,-.089],[-.557,.761,.089],.018,0xbb4933)
  tube([-.777,.726,0],[-.254,.726,0],.018,silver)
  for(let d of [-1,1])tube([-.552,rim,d*.079],[-.714,.735,d*.073],.011,silver)
 }
 bind(b,start,15)
 for(let i=0;i<2;i++){
  let d=i*2-1,x=d*.552
  start=b.vi
  const n=l===2?32:l?22:11
  for(let z of l===2?[-.012,.012]:[0])q.ring(x,rim,z,rim-.041,rim-.041,.041,0x242528,leather,n,0,TAU)
  tube([x,rim,-.068],[x,rim,.068],.034,silver)
  if(l)for(let j=0;j<(l===2?20:10);j++){
   let a=j*TAU/(l===2?20:10)
   tube([x,rim,.018*(j%2?1:-1)],[x+(rim-.026)*cos(a),rim+(rim-.026)*sin(a),0],.0035,silver)
  }
  bind(b,start,16+i)
  start=b.vi
  q.box(0,0,0,.115,.026,.094,ink,leather)
  bind(b,start,18+i)
  start=b.vi
  tube([-.039,.308,d*.066],[-.039,.308,d*.136],.018,ink)
  bind(b,start,15)
  // Blend only the end of the crank to the moving pedal.
  start=b.vi
  tube([-.039,.308,d*.075],[0,0,-d*.046],.016,silver)
  bind(b,start,15,18+i,y=>y<.158?1:0)
 }
}
export function person(id,l){
 const b=new Batch(l===2?9600:l?2860:1110)
 let [w,tone,hair,cut,style,pants,extra]=outfit(id),meal=id>=52&&id<=63
 face(b,l,tone,hair,cut,extra,w)
 upper(b,l,tone,style,extra,w)
 for(let j=0;j<2;j++)limbs(b,l,tone,cut,style,pants,extra,w,j,meal)
 if(meal)utensils(b,l)
 if(id>=40&&id<=43)bicycle(b,l,[0x504337,0x288489,0x272f36,0xa1422c][id-40])
 return b
}
