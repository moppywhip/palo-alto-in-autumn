// Exterior walls and furniture on the two sides of Encina Drive.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {jamba,juiceTables} from './villageCorners.js'
import {village,arcadeGrade} from './villagePlan.js'
import {glazing,entry,tracklights} from './display.js'
import {flowers} from './lotus.js'
import {bush,tuft,pots} from './garden.js'
import {sign} from './atlas.js'
import {pendant,bistro} from './villageGoods.js'
import {menu} from './villageMenus.js'

const cream=0xf6f1e8,black=0x262524,iron=0x3c3b39,
 olive=0x93aa39,oak=0x66513b,
 stone=0xbaa993

function logo(q,s,y,z,w,c){
 sign(q,s,y+.071*w,z,w,.257*w,'ASIAN',c,'Narrow',780,3,false,true)
 sign(q,s,y-.136*w,z,.624*w,.211*w,'BOX',c,'Narrow',790,3,false,true)
 for(let j of [-1,1])q.front(s+j*.412*w,y-.139*w,z,.163*w,.024*w,c)
 // Outline of the two-wheeled market cart above the lettering.
 q.front(s,y+.265*w,z,.569*w,.026*w,c)
 q.front(s,y+.351*w,z,.36*w,.018*w,c)
 for(let a of [-1,1]){
  q.front(s+a*.137*w,y+.314*w,z,.017*w,.095*w,c)
  q.ring(s+a*.105*w,y+.238*w,z,.042*w,.042*w,.011*w,c,M.MATTE,10,0,TAU)
 }
}
export function boxFront(f,l){
 // The centre is a square pickup light with a solid panel below it.
 f.box(0,1.282,-.191,4.883,2.687,.166,cream,M.STUCCO,12)
 for(let x of [-2.29,-1.086,1.074,2.29]){
  const w=Math.abs(x)>2?.302:.249
  f.box(x,1.214,-.019,w,2.448,.254,cream,M.STUCCO)
  f.box(x,.126,.016,w+.026,.271,.207,0xe2dccc,M.PLANK)
 }
 for(let x of [-1.68,1.674]){
  entry(f,x,-.051,.886,2.221,cream,l,'',false,2.133,.019,true)
  f.box(x,2.338,-.054,.985,.213,.187,cream,M.PLANK)
  if(l){
   f.disk(x,1.551,.019,.197,.197,cream,M.MATTE,20)
   logo(f,x,1.528,.025,.303,black)
   f.front(x,.906,.023,.291,.198,0xefe9d6,M.MATTE)
   sign(f,x,.949,.031,.239,.047,x<0?'PICK UP':'ORDER',iron,'Narrow',750,3)
   for(let j of [0,1,2])f.front(x,.894-j*.023,.031,.161+(j%2)*.068,.007,oak)
  }
 }
 f.box(0,.426,0,1.954,.857,.197,cream,M.STUCCO)
 f.box(0,.05,.079,1.936,.118,.084,stone,M.CONCRETE)
 f.box(0,.874,.101,2.012,.104,.358,cream,M.PLANK)
 f.box(0,2.294,0,1.929,.303,.171,cream,M.STUCCO)
 glazing(f,0,1.876,.911,2.165,1,cream,l,-.041,0,.066,.249)
 f.box(0,2.483,.244,1.392,.128,.231,black,M.METAL)
 if(l){
  logo(f,0,1.542,-.013,.834,cream)
  sign(f,0,1.239,-.009,1.031,.061,'STREET FOOD',cream,'Narrow',520,8)
  for(let j=-2;j<=2;j++)f.box(0,2.481+j*.018,.364,1.276,.007,.008,0x655f55,M.METAL)
  for(let x of [-.612,.612])f.box(x,2.614,.23,.041,.216,.053,iron,M.METAL)
 }
}
function plaster(q,a,b,c=0xcabb9e){
 const w=b-a,x=(a+b)*.5
 q.box(x,1.244,-.065,w,2.608,.156,c,M.STUCCO,31)
 q.box(x,.112,.028,w,.229,.102,tint(c,.843),M.CONCRETE,31)
 q.box(x,.239,.081,w,.032,.043,stone,M.CONCRETE)
}
function bay(q,a,b,trim,l,n,h=.37){
 const w=b-a,x=a+w*.5
 q.box(x,h*.5,-.069,w,h,.205,trim,M.PLANK)
 q.box(x,h,.016,w+.014,.064,.182,tint(trim,1.113),M.METAL)
 glazing(q,x,w-.067,h,2.419,n,trim,l,.014,n>1?1.971:0,.061,.324)
}
export function shopReturn(f,w,l){
 const q=f.sub(-w*.5,0,0,arcadeGrade)
 const trim=cream
 q.box(w*.5,2.675,-.032,w,.548,.229,trim,M.PLANK,31)
 q.box(w*.5,2.432,.057,w+.017,.097,.156,tint(trim,1.109),M.PLANK)
 q.box(w*.5,-.071,-1.33,w,.123,2.865,stone,M.CONCRETE,31)
 const a=4.004,b=9.878
 const x=(a+b)*.5,d=b-a
 const corner=3.343
 bay(q,.044,corner,trim,l,2,.628)
 plaster(q,corner,a,cream)
 plaster(q,b,w,0xe0dbce)
 q.box(x,1.288,-2.874,d,2.711,.129,0xe5caa7,M.STUCCO)
 q.box(x,2.644,-1.428,d,.165,2.844,cream,M.STUCCO)
 q.flat(x,.014,-1.424,d,2.938,0xbda185,M.TRAVERTINE)
 for(let u of [a,b])q.box(u,1.28,-1.343,.141,2.672,2.931,trim,M.PLANK)
 q.front(x,1.331,-2.799,d-.137,2.513,0xf3dec7,57,[.035,.044,.913,.981])
 bay(q,a+.071,b-1.294,trim,l,3,.541)
 q.box(b-.652,1.212,-.112,1.274,2.417,.257,trim,M.PLANK,12)
 for(let x of [b-1.22,b-.144])q.box(x,1.218,-.093,.133,2.456,.309,trim,M.PLANK,31)
 entry(q,b-.682,-.15,1.112,2.414,trim,l,'21',false,2.139,.026,true)
 if(!l)return
 const m=q.sub(x,0)
 tracklights(m,0,-1.259,2.469,d-.421,5,l,iron)
 for(let t of [-1,1])pendant(m,t*d*.27,-.917,2.031,.144,iron,l)
 q.pole(3.687,.009,.011,2.422,.034,0xbbb3a5,M.METAL)
 logo(q,.773,1.462,.054,.76,cream)
 q.front(3.694,1.549,.043,.488,.709,iron)
 q.front(3.694,1.547,.05,.439,.648,cream)
 sign(q,3.694,1.787,.057,.41,.069,'ASIAN BOX',iron,'Narrow',730)
 for(let j=0;j<12;j++)q.front(3.69,1.709-.038*j,.057,.315+.064*(j%3===1),.011,j%4===0?olive:iron)
 for(let u of [5.146,7.246])bistro(q.sub(u,-.84),l,olive)
 m.box(0,.997,-2.322,d-.284,.091,.536,oak,M.PLANK)
 for(let i=0;i<6;i++)m.pole((i-2.5)*.793,-2.107,.024,.941,.047,black,M.METAL,.036,7)
 const v={scene:'box',text:'ASIAN BOX'}
 q.box(10.917,1.492,.099,1.572,.547,.085,iron,M.METAL)
 q.front(10.917,1.492,.145,1.532,.457,0xffffff,M.SIGN,menu(v,1))
}

// Ribbed, round terracotta pots along the oak tree well.
const jars=[[97.383,.667],[98.689,.724],[100.861,.758],[102.326,.777]]
const tables=[[97.494,-.853,-.025],[100.224,-.914,.056],[104.194,-4.919,pi*.5],[104.257,-7.117,pi*.5]]
function tub(f,l,r,i){
 const w=r.b(.316,.351),redware=tint(0xc57243,r.b(.833,1.149))
 for(let j=0;j<8;j++){
  const radius=k=>w*(1-.034*(k-4)**2)
  f.pole(0,0,.003+j*.071,.074,radius(j),redware,M.STONE,radius(j+1),l===2?14:8,false)
  if(l===2)f.pole(0,0,.002+j*.071,.019,radius(j)+.006,tint(redware,.896),M.STONE,radius(j)+.009,14,false)
 }
 f.pole(0,0,.557,.047,.222,redware,M.STONE,.222,13)
 if(l){
  f.pole(0,0,.592,.018,.19,0x61402b,M.SOIL,.19,12)
  flowers(f,0,.785,0,.271,l,r,true)
  for(let u of [-1,1])bush(f,u*.096,.571,0,.19,.279,0x526838,r,l,[0xf3da69,0xf4ede5,0xaa5982,0xf6b03d][(i+(u>0?1:0))%4])
 }
}
function patioTable(q,l){
 q.box(0,.726,0,1.621,.086,.621,olive,M.METAL)
 for(let s of [-1,1]){
  for(let t of [-1,1])q.box(.745*s,.354,.245*t,.052,.712,.055,olive,M.METAL)
  q.box(.755*s,.099,0,.066,.042,.567,olive,M.METAL)
  if(l){
   // Cast chair frames with fan backs on either side of a slatted seat.
   let v=q.sub(.494*s,.244,.193*s)
   for(let j=-3;j<=3;j++)v.box(j*.055,.448,0,.047,.031,.429,iron,M.METAL)
   for(let a of [-1,1])for(let b of [-1,1])v.pipe([.216*a,0,.224*b],[.154*a,.459,.153*b],.015,iron,M.METAL,.013,5)
   v.ring(0,.677,.219,.185,.219,.022,iron,M.METAL,11)
   for(let j=-3;j<=3;j++){
    const x=j/3
    v.pipe([x*.136,.449,.19],[x*.192,.686+.208*sin((x+1)*pi/2),.22],.009,iron,M.METAL,.013,4)
   }
  }
 }
 if(l===2)for(let j=-5;j<=5;j++)q.box(j*.143,.77,0,.138,.011,.603,tint(olive,.866+.08*cos(j)),M.METAL,17)
}
export function encinaPatio(b,k,l){
 const q=village(b,arcadeGrade),r=rng(718)
 q.flat(100.016,.008,.625,7.484,1.174,0x805437,M.SOIL)
 for(let j of [-1,1])q.box(100.016,.026,.617+j*.611,7.494,.056,.073,0xb4a494,M.CONCRETE)
 for(let [j,[x,z]] of jars.entries())tub(q.sub(x,z),l,r,j)
 for(let t of tables)patioTable(q.sub(...t),l)
 const map=q.sub(103.147,.569,-.204)
 for(let j of [-1,1])map.box(j*.422,.765,0,.056,1.521,.053,iron,M.METAL)
 map.box(0,1.639,0,1.012,1.419,.081,iron,M.METAL)
 map.box(0,2.371,0,1.053,.074,.126,black,M.METAL)
 for(let side of [0,pi]){
  const f=map.sub(0,0,side)
  f.front(0,1.536,.046,.89,1.107,cream,M.MATTE)
  f.front(0,2.213,.047,.907,.169,0xbdbf6a,M.MATTE)
  if(!l)continue
  sign(f,0,2.22,.054,.869,.103,'TOWN & COUNTRY',iron,'Fraunces',637,2)
  for(let [i,key] of ['PARKING','DRIVE AISLE','PLEASE SLOW'].entries()){
   f.front(0,1.957-i*.219,.052,.808,.211,[0xcbbe79,0xd45e31,0xd45e31][i])
   sign(f,0,1.953-i*.219,.061,.757,.098,key,i?cream:black,'Narrow',720,4)
  }
  const s=side===0?1:-1
  f.front(-s*.051,1.211,.057,.433,.081,0xb94b21)
  f.b.tri(f.p(s*.096,1.071,.057),f.p(s*.336,1.211,.057),f.p(s*.096,1.351,.057),0xb94b21,M.MATTE)
 }
 // Timber grille over the side pickup passage and the tiled return.
 for(let z of [-11.976,-15.496])q.box(104.139,2.674,z,5.302,.167,.162,oak,M.PLANK)
 for(let j=0;j<=7;j++)q.box(102.061+j*.638,2.807,-13.674,.133,.145,4.024,oak,M.PLANK)
 for(let j=0;j<6;j++)q.box(104.434,2.916,-11.966-j*.689,4.96,.086,.098,tint(oak,1.249),M.PLANK)
 for(let [x,z,w] of [[99.016,-3.311,5.394],[103.959,-6.735,.194]]){
  q.box(x,2.654,z,w,.188,w<1?6.993:.181,black,M.PLANK)
 }
 if(!l)return
 const hanging=q.sub(102.681,-8.563,.085,.077)
 hanging.box(0,2.246,0,.803,.603,.063,cream,M.PLANK)
 for(let side of [0,pi])logo(hanging.sub(0,0,side),0,2.197,.038,.671,iron)
 for(let s of [-1,1])hanging.pole(.289*s,0,2.454,.27,.011,black,M.METAL)
 for(let [x,z] of [[103.889,.339],[104.505,-.492],[105.278,-1.169],[104.884,-3.139]])tuft(q,x,.011,z,.731,.648,0xa8904a,r)
 for(let j=0;j<4;j++){
  let p=q.sub(96.497+j*.142,-.094)
  p.pole(0,0,.026,.551,.031,black,M.METAL,.027,6)
  p.box(0,.583,0,.148,.139,.569,j<2?0x244f83:0x36623b,M.METAL)
 }
 pots(q,103.978,-10.218,r,l,1.379,0xf4c847,0)
}
export function encinaPlacement(world,insert){
 const q=village(null),g=world.nav,at=q.sub(101.421,-6.361)
 insert(at.x,at.z,encinaPatio,1,11.331)
 for(const [d,a] of juiceTables)g.rect(q.sub(jamba.lo-.538,-5.19+d,pi/2+a),0,0,1.307,.839,.046)
 for(let [x,z] of jars)g.post(q,x,z,.294)
 for(let t of tables)g.rect(q.sub(...t),0,.073,1.628,.746,.047)
 g.rect(q,103.147,.569,.993,.209,.079)
 g.post(q,103.978,-10.218,.388)
 for(let [x,z,r,s] of [[99.043,-4.275,3.41,.41],[100.321,-10.393,4.06,.49]]){
  let p=q.sub(x,z)
  world.light.add(p.x,p.z,r,s)
 }
}
