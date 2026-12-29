import {takeaway} from './takeaway.js'
import {chairLook,chairModels,implements552,cape552,clientA} from './barberRig.js'
import {linen,shaker,tins,swizzle} from './barWork.js'
import {garments,handlers,handlerKey} from './canineRig.js'
import {restingHand} from './hands.js'
import {curve,patch,bell} from './tailor.js'
import {bodice,clothLimb,fingers,scarf as woolScarf} from './wardrobe.js'
import {dinnerKnife,dinnerFork} from './silverware.js'
import {streetFace} from './faces.js'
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
// Keep hands and wire tools specific to the cooking school.
const cooks=[
 [1.003,0xd69d76,0x3b281e,'crop','chef',0x282b31,'beard'],
 [.901,0xe9ac7e,0x2b1b14,'bun','tee',0x272735,'apron'],
 [1.062,0xae744e,0x211915,'curls','polo',0x4b575f,'apron'],
 [.932,0x89573d,0x221714,'ponytail','tee',0x433b45,'apron'],
 [.986,0xf2bd93,0x975f36,'cap','oxford',0x344049,'apron'],
 [.966,0xeab489,0x392014,'ponytail','tee',0x586471,'apron'],
 [.919,0xa56c48,0x201713,'bun','knit',0x53424a,'apron'],
 [1.043,0xad7653,0x221716,'crop','polo',0x3a3530,'apron']
]
// Variants 102..113 share their street clothes with the chopstick diners.
// A seated person keeps their face, hair, build and trousers. Set
// shoulder bags down before sitting so they cannot pierce chair backs.
const seatedKey=handlerKey+handlers.length
const casual=[
 [20,'oxford','watch'],[23,'polo','watch'],[24,'knit','earrings'],
 [28,'denim','earrings'],[33,'sweater','glasses'],[34,'jacket','earrings']
]
const seatedLooks=casual.map(([id,style,detail])=>{
 const row=designs[id-20].slice();row[4]=style;row[6]=detail
 return row
})
// Empty hands at the table use the same outfit and face as during
// service. The fork, knife and chopsticks only exist in eating poses.
const freeHands=[55,56,58,59,60,61,62,63,66,68,69,104,106,108,109,111,112,113]
const freeKey=180
export function whenSeated(k){
 const j=freeHands.indexOf(k)
 if(j>=0)return freeKey+j
 const i=casual.findIndex(a=>a[0]===k)
 return i<0?k:seatedKey+i
}
const workLook=k=>chairLook(k)??barLook(k)
const barLook=k=>k===linen||k===swizzle?44:k===shaker?49:k===tins?45:k
const outfit=k=>workLook(k)!==k?designs[workLook(k)-20]:k>=seatedKey?seatedLooks[k-seatedKey]:k>=handlerKey?designs[garments[k-handlerKey]-20]:k>=102?designs[k-102+32]:k>=94?cooks[k-94]:k>=88?studio[k-88]:k>=66?runners[k-66]:designs[k-20]
export const people=[...designs.map((_,i)=>i+20),...runners.map((_,i)=>i+66),...studio.map((_,i)=>i+88),...cooks.map((_,i)=>i+94),...Array.from({length:12},(_,i)=>102+i),...seatedLooks.map((_,i)=>seatedKey+i),linen,shaker,tins,swizzle,...chairModels,...freeHands.map((_,i)=>freeKey+i)]
export function shoulders(k){return outfit(freeHands[k-freeKey]??k)[0]}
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
// Drivers use the middle or distant portrait. They are posed in the car
// mesh itself, with the same facial proportions as someone on foot.
export function upper(b,l,tone,style,extra,w,id=0){
 const n=l===2?16:l?11:6,bulky=style==='puffer',hood=style==='hoodie',coat=style==='coat',open=style==='jacket'||style==='denim'||coat
 const jacket=style==='denim'?0xc7deed:0xffffff
 const V=bulky?1.16:hood?1.066:1,trunk=w*V
 let first=b.vi
 const ball=(p,x,y,z,c,m=leather)=>b.ball(p,x,y,z,c,m,l===2?12:8,l===2?7:4)
 const reach=(v,h,c,s,m=dye)=>b.tube(v,h,s,s,c,m,l===2?8:5,false)
 const neckWidth=mix(.891,1.045,smooth(.89,1.116,w))
 const throat=[[1.388,-.008,.074,.081],[1.441,-.005,.061,.066],[1.472,.001,.052,.054],[1.511,.005,.049,.05],[1.549,.007,.051,.052],[1.584,.012,.048,.042]]
 patch(b,l===2?27:l?15:7,l===2?11:l?6:3,(u,v)=>{
  const a=u*TAU,C=cos(a),S=sin(a),y=1.388+.196*v
  const [x,p,q]=curve(throat,y)
  const muscle=.00341*bell(C-(.804-(y-1.443)*6.11),.209)*sin(v*pi)*S*S
  const shadow=.879+.077*sin(pi*v)-.262*smooth(1.467,1.549,y)*(.728+.298*C)
  return [[x+(p*neckWidth+muscle)*C,y,(q*neckWidth+muscle)*S],tone,skin,shadow]
 })
 bind(b,first,0,1,y=>smooth(1.433,1.566,y)*.951)
 first=b.vi
 let lower=coat?.752:bulky?.896:.889
 let rings=[
  [lower,-.007,.142*V,coat?.227:.203*max(w,.999),0,.875],
  [lower+.054,-.004,.133*V,coat?.223:.197*max(w,.999)],
  [.967,-.003,.121*V,.188*max(trunk,.994)],[1.067,0,.104*V,.149*trunk,0,.959],
  [1.165,.002,.113*V,.151*trunk],[1.275,.012,.128*V,.164*trunk],
  [1.342,.008,.12*V,.177*trunk],[1.398,0,.098*V,.204*w],
  [1.417,0,.086*V,.182*w],[1.447,0,.069,.105*w,0,.891],[1.453,0,.069,.063,0,.763]]
 if(l&&extra==='apron'){
  // Tuck the shirt through the waist tie, including the broad cap
  // uniform. The hem must stay inside the apron when leaning in.
  for(let j=0;j<3;j++){
   rings[j][2]*=.911
   rings[j][3]=Math.min(rings[j][3],.18-j*.006)
  }
 }
 if(!l)rings=rings.filter((_,i)=>[0,3,5,7,10].includes(i))
 if(l===2)bodice(b,rings,style,extra,jacket,id)
 else loft(b,rings,jacket,dye,n)
 if(l){
  // Raised seams, collar and layered outer clothing.
  if(open&&l<2){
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
  }else if(!open){
   if(hood||bulky){
    ball([-.095,1.405,0],.092,.108,.16,0xeaeaea,dye)
    for(let d of [-1,1])reach([.033,1.444,d*.104],[-.141,1.378,d*.146],0xe9e7e6,.047)
   }
   if(bulky&&l<2){
    for(let j=1;j<8;j++){
     let s=rings[j],v=rings[j-1],k=(v[0]+s[0])*.5
     loft(b,[[v[0]+.001,v[1],v[2]*1.004,v[3]*1.003,0,.823],[k,(v[1]+s[1])*.5,(v[2]+s[2])*.531,(v[3]+s[3])*.531],[s[0]-.001,s[1],s[2]*1.004,s[3]*1.003,0,.954]],0xffffff,dye,n)
     reach([v[1]+v[2]+.011,v[0],0],[s[1]+s[2]+.011,s[0],0],ink,.006,leather)
    }
   }
   if(hood)for(let d of [-1,1])reach([.088,1.445,d*.042],[.156,1.284-d*.024,d*.036],wool,.004,knit)
   loft(b,[[1.434,.002,.074,.091],[1.455,.003,.078,.087],[1.474,.003,.069,.075]],0xe0e0da,dye,n)
   if(style==='sweater'&&l<2)loft(b,[[.889,-.007,.143,.204],[.927,-.004,.139,.201]],0xdddddb,dye,n)
  }
  if(extra==='track'&&l===1){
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
   if(l===1)for(let i=0;i<7;i++){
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
   if(l===2)woolScarf(b,scarf,style)
   else loft(b,[[1.365,.049,.082,.071],[1.417,.024,.11,.129],[1.447,.01,.105,.135],[1.491,.006,.087,.111]],scarf,knit,n)
   if(l===1)for(let d of [-1,1])reach([.118,1.421,d*.021],[.155,1.113+.049*d,d*.055],scarf,.038,knit)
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
export function limbs(b,l,tone,hair,style,trousers,extra,w,i,meal,lead=false,chair=0){
 let d=i*2-1,z=.089*d,k=3+i*6,n=l===2?11:l?8:5,slim=w<1? .905:1.02
 let start=b.vi
 const cuff=style==='hoodie'||style==='puffer'
 const pants=style==='coat'?tint(trousers,.77):trousers
 const track=extra==='track',sock=extra==='studio'
 const boot=style==='coat'||extra==='beard'||style==='denim',shoe=track?(w<1?0xe9bd80:0x47656d):boot?0x4d372b:style==='hoodie'?0xe1dccc:0x34383e
 const band=boot?0x252626:toeShade
 const fabric=(rows,col,mat,kind)=>{
  if(l===2)clothLimb(b,rows,z,col,mat,kind,d,(.03419*(tone&255)+kind*.717)*d)
  else loft(b,rows,col,mat,n,z)
 }
 const ball=(p,x,y,z,c,m=leather)=>b.ball(p,x,y,z,c,m,l===2?8:6,l===2?5:4)
 if(track){
  loft(b,[[.452,.009,.058*slim,.056*slim],[.515,.009,.064*slim,.059*slim],[.657,0,.081*slim,.073*slim],[.735,0,.082,.074]],tone,skin,n,z)
  loft(b,[[.657,0,.104*slim,.092*slim],[.683,-.002,.099*slim,.094*slim],[.837,-.004,.114*slim,.094*slim],[.923,-.002,.096,.084]],pants,knit,n,z)
  if(l)for(let x of [-.014,.014])b.tube([x,.662,z+d*.092*slim],[x,.897,z+d*.089*slim],.005,.005,wool,knit,5,false)
 }else fabric([[.454,.01,.071*slim,.067*slim],[.529,.007,.079*slim,.07*slim],[.665,-.003,.091*slim,.082*slim],[.827,-.01,.113*slim,.09*slim,0,.872],[.917,0,.093,.087,0,.771]],pants,knit,0)
 bind(b,start,k,k+1,y=>.5*smooth(.539,.446,y))
 // The waistband moves with the pelvis. Blend the top of each leg back
 // onto that joint so one side does not swing through a tucked jersey.
 for(let j=start;j<b.vi;j++)if(b.v[j*5+1]>.789)b.v[j*5+4]=2+.998*smooth(.789,.916,b.v[j*5+1])
 start=b.vi
 if(track){
  loft(b,[[.128,0,.039,.035],[.184,.003,.035,.034],[.302,-.017,.052*slim,.047*slim],[.358,-.012,.054*slim,.05*slim],[.428,.002,.051*slim,.05*slim],[.504,.008,.059*slim,.058*slim]],tone,skin,n,z)
  loft(b,[[.087,0,.046,.044],[.153,0,.043,.041],[.186,.003,.04,.037]],wool,knit,n,z)
  if(l)loft(b,[[.164,.002,.043,.04],[.173,.003,.042,.039]],pants,knit,n,z)
 }else fabric([[.111,0,.052,.051,0,.851],[.179,0,.054,.052],[.228,-.005,.054,.046],[.344,-.015,.066*slim,.062*slim],[.452,0,.071*slim,.067*slim],[.507,.006,.072*slim,.069*slim]],pants,knit,1)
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
 if(chair===2)return // sleeves and hands lie completely under the cut cape
 let h=k+3;z=d*.194*w
 let wide=cuff?1.145:1
 start=b.vi
 const short=style==='polo'||style==='tee'||style==='chef'
 if(!short)fabric([[1.084,-.002,.053*wide,.052*wide],[1.138,-.003,.057*wide,.055*wide],[1.288,.003,.067*wide,.061*wide],[1.361,-.003,.067*wide,.062*wide],[1.395,0,.051*wide,.048*wide,-d*.006],[1.413,-.003,.034,.018,-d*.017]],0xf3f3f3,dye,2)
 const rolled=style==='oxford'
 if(short){
  // Split the sleeve just above the elbow. Do not interpolate the
  // material through the wrist when the forearm turns.
  loft(b,[[1.085,-.001,.049,.048],[1.119,0,.051,.051],[1.227,.001,.059,.059]],tone,skin,n,z)
  fabric([[1.202,.002,.071,.067],[1.216,0,.073,.069],[1.31,.002,.069,.066],[1.385,0,.059,.055],[1.413,-.004,.04,.031,-d*.024]],0xf2f3f1,dye,2)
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
 fabric([[.845,0,.04,.036],[.898,.003,.041,.039],[1.014,.001,.056*wide,.053*wide],[1.124,0,.055*wide,.057*wide]],0xffffff,dye,3)
 if(l)loft(b,[[.843,0,.039,.038],[.885,0,.046,.046]],0xdcdcd5,dye,n,z)
 }
 bind(b,start,h+1,h,y=>.593*smooth(1.068,1.138,y))
 start=b.vi
 let handles=extra==='phone'||extra==='cup',grip=handles&&d>0
 const hand=(lead&&d>0)||track&&chair!==3||grip||hair==='helmet'||meal&&(d>0||meal===2)
 if(grip&&extra==='cup')takeaway(b,l,z,tone,style==='puffer')
 else if(l===2&&(!hand||chair===1))restingHand(b,tone,d,z,false,chair===1)
 else if(l===2){
  loft(b,[[.751,.001,.036,.014,-d*.006,.924],[.768,.001,.039,.021],[.799,.001,.038,.023],[.832,0,.03,.02],[.868,0,.029,.026]],tone,skin,11,z,.79)
  fingers(b,tone,d,z,hand,false)
 }else loft(b,[[hand?.749:.703,.003,.025,.012],[.754,-.001,.042,.017],[.784,.005,.043,.023],[.828,.002,.035,.022],[.862,0,.028,.021]],tone,skin,n,z)
 if(grip&&extra==='phone'){
  const f=new Frame(b,0,z)
  f.box(-.007,.779,-.018,.168,.011,.081,ink,leather)
  f.box(-.007,.786,-.018,.153,.005,.073,0x688295,leather)
 }
 bind(b,start,h+2)
}
// Bone 15 starts at the bottom of the whisk. Its handle is grasped
// 206 mm from the tip. Bend each wire over a different meridian.
function wireWhisk(b,l){
 const start=b.vi,q=new Frame(b)
 const N=l===2?6:l?4:2,K=l===2?14:7
 q.pipe([.115,0,0],[.269,0,0],.012,ink,leather,.014,l?10:6)
 q.pipe([.104,0,0],[.137,0,0],.012,silver,M.METAL,.013,l?10:6)
 q.pipe([.267,0,0],[.278,0,0],.014,silver,M.METAL,.012,8)
 for(let j=0;j<N;j++){
  const a=pi*j/N
  let p
  for(let i=0;i<=K;i++){
   const t=i*TAU/K,r=.029*sin(t)*(.872-.293*cos(t))
   const next=[.056+.056*cos(t),r*cos(a),r*sin(a)]
   if(p)q.pipe(p,next,.00154,0xe1e1df,M.METAL,.00154,l===2?5:3,false)
   p=next
  }
 }
 bind(b,start,15)
}
function rollingPin(b,l){
 const start=b.vi,f=new Frame(b)
 f.pipe([0,0,-.147],[0,0,.147],.032,0xd9a873,M.PLANK,.032,l===2?16:8)
 for(let s of [-1,1]){
  f.pipe([0,0,s*.147],[0,0,s*.167],.008,silver,M.METAL,.012,6)
  f.pipe([0,0,s*.159],[0,0,s*.249],.015,0x855121,M.PLANK,.019,l?9:6)
  f.ball(0,0,s*.249,.019,0x875535,M.PLANK,.019,.011,7)
 }
 bind(b,start,15)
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
// The two metal tins meet at the wider rim. The hand pose presses on
// the flat ends and the whole assembly turns around the same center.
function barTool(b,l,id){
 const v=b.vi,q=new Frame(b)
 if(id===swizzle){
  q.pole(0,0,.009,.242,.00246,0xe3b578,M.CHROME,.00282,7)
  q.ball(0,.004,0,.009,0xc69548,M.CHROME,.014,.004,l===2?9:5)
  q.ball(0,.253,0,.0045,0xd19b58,M.METAL,.012,.005,6)
  if(l===2)for(let i=0;i<24;i++)
   q.pole(0,0,.089+i*.00445,.00152,.00277,0x7e5827,M.METAL,.00295,5,false)
 }else if(id===shaker||id===tins){
  const n=l===2?24:l?13:8
  const tin=(a,c,r,s,col,m=M.METAL)=>q.pipe([0,0,a],[0,0,c],r,col,m,s,n)
  tin(-.119,.033,.033,.044,0xb9bdbe,M.CHROME)
  tin(.033,.125,.04,.0315,0x87898a,M.CHROME)
  tin(-.127,-.119,.032,.033,0x989697)
  tin(.124,.129,.031,.03,0x969493)
  tin(.031,.038,.045,.045,0xd1cdca)
  if(l){
   tin(-.117,-.113,.0335,.034,0xd9dcda)
   tin(-.111,-.109,.034,.034,0x6d6b6c)
   tin(.11,.113,.0332,.033,0x454442)
   tin(.114,.117,.033,.0329,0xc7b997)
  }
 }else{
  // Two layers, rounded selvages and a shallow crease under the palm.
  // The stripes follow the folded fabric, including its rolled ends.
  const steps=l===2?36:l?20:10
  for(const fold of [0,1]){
   patch(b,l===2?32:l?20:12,steps,(u,v,i,j)=>{
    const square=x=>Math.sign(x)*abs(x)**.404
    const t=u*TAU
    const edge=smooth(.39,.509,abs(v-.5)),a=1-.958*edge
    const z=(v-.5)*.117+.002*fold
    const x=square(cos(t))*(.083-.006*fold)*(1-.112*edge)+.005*sin(v*7.94)+.002*fold
    const wave=fold*(.0022*cos(v*13+.71)+.0014*sin(88*x+9*v))
    const crease=.0027*smooth(.038,.079,abs(x))*(1+.54*cos(v*21))
    const y=.006+.0095*fold+.0048*square(sin(t))*a+wave+crease
    const band=Math.min(j,steps-j)
    const col=band===3||l===2&&band===5?0x275675:fold?0xf4eee3:0xd9d5c7
    return [[x,y,z],tint(col,.962+.036*cos(17*v+i*.45)),M.FABRIC]
   },true,true)
  }
 }
 bind(b,v,15)
}
export function person(id,l){
 const empty=freeHands[id-freeKey]
 if(empty)id=empty
 const task=id,barber=chairModels.includes(task),staff=barber&&task<clientA
 id=workLook(id)
 const b=new Batch(l===2?9600:l?2860:1110)
 const lead=handlers.includes(id)
 if(lead)id=garments[id-handlerKey]
 const [w,tone,hair,cut,style,pants,detail]=outfit(id)
 const extra=staff?'apron':barber?'':detail
 if(id>=seatedKey)id=casual[id-seatedKey][0]
 const meal=!empty&&id>=52&&id<=63
 streetFace(b,l,tone,hair,cut,extra,w,id)
 upper(b,l,tone,style,extra,w,id)
 for(let j=0;j<2;j++)limbs(b,l,tone,cut,style,pants,extra,w,j,empty?false:id>=99||staff?2:meal||id>=94||task===swizzle,lead,staff?1:barber?2:empty?3:0)
 if(empty)return b
 if(id>=102){
  const start=b.vi
  dinnerKnife(b,l,w)
  bind(b,start,8)
  const fork=b.vi
  dinnerFork(new Frame(b),l)
  bind(b,fork,15)
 }
 else if(id>=99)rollingPin(b,l)
 else if(id>=94)wireWhisk(b,l)
 if(staff)implements552(b,l,w,bind)
 else if(barber)cape552(b,l,w,task,bind)
 else if(workLook(task)!==task)barTool(b,l,task)
 if(meal)utensils(b,l)
 if(id>=40&&id<=43)bicycle(b,l,[0x504337,0x288489,0x272f36,0xa1422c][id-40])
 return b
}
