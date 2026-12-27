// Neither side of Cowper is a row of single-family houses at this point.
// This side changes from the irregular stone office to the pair of flats
// with fireplaces and then back to a single-storey bungalow at Homer.
import {Frame} from './mesh.js'
import {M,pi,min,round,tint,rng} from './palette.js'
import {hipped,downspout,sconce} from './woodwork.js'
import {hipped as apron} from './eastHeritage.js'
import {side,grille} from './eastMasonry.js'
import {pots,gardenTree,tuft} from './garden.js'
import {sign} from './atlas.js'
import {pair,skin,chimney,border,pave} from './eastHomeParts.js'
import {downingLots} from './eastHome454.js'
import {boxDoor,cooler,drive,gunmetal,porcelain,plinth,slider,siding,stack,rail,touchpad} from './eastHomeModern.js'

const h=pi*.5,clay=0x8c4d37,wheat=0xe1d5b7,ivory=0xf0e6d3
const coke=0x433429,mocha=0x6b4938,bark=0x684636,umber=0x524333
const sand=0x9f856a,olive=0x586533
function railScreen(q,l,w,y=.844,top=2.732){
 const k=top-y
 for(let x of [-w/2,w/2])q.box(x,(top+y)*.5,0,.132,k+.164,.167,ivory,M.PLANK)
 for(let v of [y,y+.196,top-.19,top])q.box(0,v,-.013,w,.069,.098,ivory,M.PLANK)
 if(!l)return
 const count=round(w/.129)
 for(let i=1;i<count;i++)q.box(w*(i/count-.5),(top+y)*.5,.029,.047,k,.062,porcelain,M.PLA,13)
}
export function medical720(b,r,l,nav){
 downingLots(b,r[0],l,nav)
 const f=new Frame(b,501.845,329.026,-h)
 if(nav){
  nav.rect(f,-5.429,.901,3.985,1.121,.106)
  nav.rect(f,5.921,-.176,3.618,.795,.108)
  nav.rect(f,7.492,-1.186,.252,4.676,.088)
  nav.disc(502.934,327.025,.151)
  return
 }
 // The entrance gate and low screens trace each change in the street wall.
 // The outer stone mass at the left stands higher than the brown shingle band.
 let ring=r[4]
 b.poly([ring],3.374,0xb3a898,M.GRAVEL)
 for(let i=0;i<ring.length/2;i++){
  const q=side(b,r,i),w=q.len
  const front=i>=5&&i<=8
  q.front(w/2,1.608,0,w,3.514,front?0x8c765e:0xafa180,front?M.SPLITFACE:M.STUCCO)
  q.box(w/2,.23,.027,w,.332,.083,0x7e705a,M.STONE,29)
  if(front)continue
  if(w>7){
   for(let j=0,n=round(w/3.739);j<n;j++)slider(q,l,w*(j+.5)/n,1.745,.012,min(2.84,w/n-.861),1.183,3,ivory,.873,0x7d8881)
  }
  if(i===0||i===9||i===10)q.box(w*.5,3.32,0,w+.033,.247,.194,0x78664e,M.METAL,31)
 }
 apron(f.sub(.143,-10.671),16.852,23.948,2.908,4.237,l,0x736357,ivory,M.ROOF,4.586,.48)
 // Irregular diagonal stone piers crop both ends of the roofline.
 const q=f.sub(-5.14,.811,.129)
 skin(q,0,-3.648,4.251,7.682,.086,3.748,sand,M.SPLITFACE)
 q.box(0,3.704,-3.641,4.359,.129,7.873,umber,M.METAL)
 skin(f,-4.723,-13.189,4.751,16.439,.02,3.234,0x9c8669,M.SPLITFACE)
 const i=side(b,r,6)
 const a=side(b,r,8)
 for(let u of [i,a]){
  const w=u.len-.366,x=u.len/2
  slider(u,l,x,1.709,.063,w,1.924,3,umber,.377,0x777c6f)
  railScreen(u.sub(x,.221),l,w+.13,.861,2.816)
  u.box(x,.777,.189,w+.346,.161,.309,ivory,M.STONE)
  u.box(x,2.707,.474,w+.773,.161,1.039,ivory,M.PLA)
 }
 f.box(-.301,1.474,.039,.927,2.829,.34,sand,M.SPLITFACE)
 f.box(-.321,2.78,.871,5.736,.19,1.187,0xe7dec8,M.PLA)
 // A shallow covered entry bends toward the parking strip and Forest.
 const courtyard=f.sub(5.938,-.819)
 courtyard.box(0,2.677,-1.47,4.357,.218,5.508,ivory,M.PLA)
 for(let x of [-1.849,1.848]){
  courtyard.box(x,1.43,1.253,.177,2.584,.177,porcelain,M.PLANK)
  courtyard.box(x,.221,1.253,.278,.174,.29,0xae9f83,M.CONCRETE)
  courtyard.box(x,2.493,-1.069,.151,.197,4.611,porcelain,M.PLANK)
  sconce(courtyard,x,2.05,1.349,l)
 }
 if(l)for(let i=0;i<7;i++)courtyard.box(0,2.509,-2.796+i*.52,3.817,.136,.066,ivory,M.PLA)
 railScreen(courtyard.sub(.849,1.172),l,1.637,.067,2.363)
 railScreen(courtyard.sub(1.851,-.852,-h),l,4.118,.628,2.464)
 railScreen(courtyard.sub(-1.589,1.172),l,.457,.075,2.467)
 let door=f.sub(6.328,-2.387)
 boxDoor(door.sub(-.416,.323,0,.151),l,umber,true)
 if(l){
  sign(courtyard,-.712,2.705,1.297,.591,.166,'720',gunmetal,'Sans',520,6)
  courtyard.box(.221,1.457,1.271,.618,.397,.058,0x594b37,M.METAL)
  sign(courtyard,.221,1.524,1.306,.495,.089,'LAKHA   •   BAIRD',0xf5dfaa,'Serif',650,1)
  sign(courtyard,.221,1.393,1.306,.419,.061,'ORAL SURGERY',ivory,'Sans',590,3)
  touchpad(courtyard.sub(-1.241,1.24))
 }
 pave(f.sub(5.226,-1.158),1.931,4.126,.146,0xbaab96,M.CONCRETE,3)
 drive(f.sub(10.981,-21.956),4.407,25.672,0x8f8576)
 for(let [x,z] of [[1.361,-6.494],[3.059,-10.361],[-1.386,-11.292],[-3.121,-14.667],[1.05,-17.848]])cooler(f.sub(x,z,0,3.354),l,1.22,.797,.746)
 border(f.sub(1.604,1.149),l,4.547,1.677,1.235,0x66743d,0,720)
 border(f.sub(-5.288,1.635),l,3.274,.941,1.792,0x3f593a,0,721)
 border(f.sub(-8.037,-.409,-h),l,3.073,1.295,2.008,olive,0,722)
 gardenTree(f,2.001,1.103,3.167,1.098,0x869147,721,l)
 if(l>1)for(let i=0;i<5;i++)tuft(f,-3.116+.784*i,.143,1.276,.721,.604,0x89934e,rng(4.81*i))
}

function pairedReturns(f,l,w,d,first,nav){
 const deco=first?mocha:coke
 const v=first?5.47:6.134
 const bal=first?2.981:3.169
 for(let s of pair){
  const q=f.sub(s*w*.5,0,-s*h)
  const windows=first?[.74,3.464,6.377,8.177,10.981,14.512,19.282,21.449]:[1.473,3.918,5.927,7.551,9.132,11.543,13.672,15.588,17.92,20.41]
  const extent=first?22.627:d
  if(nav){
   if(first){
    const z=s<0&&first?1.869:1.076
    for(let j=0;j<=6;j++)nav.post(q,s*(extent-.591)*j/6,z-.061,.064)
    nav.rect(q,first&&s<0?-18.267:s*15.838,z+.61,1.118,1.159,.079)
    nav.rect(q,first&&s<0?-16.667:s*14.357,z+.608,4.376,1.157,.092)
   }
   continue
  }
  const apt=q
  for(let [j,x] of windows.entries()){
   const narrow=first?j===2||j===5:j===2||j===3||j===6||j===7
   const dark=first&&s>0&&x<2||!first&&s>0&&x<2.03
   const dev=first&&s<0&&x>5.322?.979:0
   const room=apt.sub(s*x,dev)
   if(dark)siding(room.sub(first?.601:0,0),l,2.679,bal,v,first?clay:deco)
   if(!narrow&&j%4===1){
    boxDoor(room.sub(0,0,0,.154),l,deco,false)
    sconce(room,-.681,1.871,0,l)
    plinth(room.sub(0,.348),l,1.517)
   }else slider(room,l,0,narrow?1.994:1.612,.013,narrow?.737:1.491,narrow?.51:1.178,2,porcelain,j%2?.16:-.367)
   if(first&&j%4===1){
    boxDoor(room.sub(0,0,0,bal+.017),l,deco)
    sconce(room,-.684,bal+1.711,0,l)
   }else if(x<d-1)slider(room,l,0,narrow?bal+1.712:bal+1.191,.026,narrow?.699:1.591,narrow?.478:1.186,2,porcelain,j%3?.078:.437)
  }
  downspout(apt,s*2.933,.067,v-.04,deco,l,.183)
  if(first){
   let z=s<0&&first?1.869:1.076,span=extent-.591
   q.box(s*span/2,bal-.117,z*.473,span,.183,z,ivory,M.STUCCO)
   rail(q.sub(0,z/2,h),l,z,bal-.016,.984,deco,6)
   const far=s<0?18.267:15.838
   for(let [from,to] of [[0,far-.589],[far+.59,span]])rail(q.sub(s*(from+to)/2,z),l,to-from,bal-.016,.984,deco,6)
   const service=q.sub(s*far,z+.614,s*h)
   if(l){
    for(let i=0;i<17;i++){
     const y=bal-(bal-.155)*i/17
     service.box(0,y-.043,.548+i*.224,1.071,.092,.251,0xb1a38f,M.CONCRETE,31)
    }
    service.box(0,bal-.059,-.046,1.123,.112,1.091,0xb1a38f,M.CONCRETE)
    for(let d of pair){
     service.beam([d*.485,bal-.112,.407],[d*.485,.189,4.312],.119,.064,deco,M.METAL)
     service.pipe([d*.514,bal+.871,.407],[d*.514,1.126,4.312],.028,deco,M.METAL)
     for(let j=0;j<=4;j++)service.pole(d*.512,.409+.977*j,bal*(1-j/4)+j*.032-.052,.973,.024,deco,M.METAL)
    }
    rail(service.sub(0,-.574),l,1.124,bal,.917,deco)
    service.box(.498,bal/2,-.482,.069,bal,.074,deco,M.METAL)
    service.box(-.498,bal/2,-.482,.069,bal,.074,deco,M.METAL)
    pots(q,4.587*s,z-.376,rng(724.278*s),l,.603,0xd99777,bal)
    pots(q,8.499*s,z-.343,rng(721.267*s),l,.652,0,bal)
   }
   if(l)for(let j=0;j<=6;j++){
    q.box(s*.994*span*j/6,bal/2,z-.061,.093,bal,.093,deco,M.METAL)
   }
   q.box(s*span/2,v-.168,z*.482,span+.06,.136,z+.135,0xcdb790,M.PLANK)
  }
 }
 if(nav)return
 const back=f.sub(0,-d,pi)
 for(let x of [-w*.279,0,w*.272])for(let y of [1.521,bal+1.332])slider(back,l,x,y,0,1.755,1.239,2,porcelain,x<0?.13:-.33)
}
function frontFlats(f,l,first){
 const w=first?10.481:9.713,v=first?5.514:6.184
 const offset=first?-.494:-.691,k=first?-.932:.003
 const base=first?2.863:3.197
 const stone=first?0xae8771:0x986f55
 const cladding=first?0x915433:0x683e2d
 const face=f.sub(offset,k)
 // A broad random-ashlar chimney divides light stucco from the darker
 // wood-clad corner. The two chimney shafts are deliberately unequal.
 stack(face.sub(0,.349),l,first?1.18:1.352,.812,v+1.532,stone,first?721:736)
 const x=first?3.242:2.747
 const right=f.sub(x,0)
 let width=first?3.889:4.115
 siding(right,l,width,base,v-.123,cladding,.149)
 f.box(x,base,.056,width,.067,.146,tint(cladding,.869),M.METAL)
 slider(right,l,.229,base+1.453,.039,2.085,1.366,first?2:3,porcelain,-.138,0x93938a)
 slider(right,l,.229,1.529,.009,2.023,1.292,3,porcelain,first?.243:-.255)
 slider(face,l,-2.111,base+1.259,0,1.232,1.337,2,porcelain,.276)
 slider(face,l,-2.111,1.553,0,1.21,1.332,2,porcelain,-.151)
 if(first){
  slider(f,l,.511,4.528,.021,1.057,.552,2,porcelain,.543)
  slider(f,l,.54,1.674,.021,.941,.918,2,porcelain,.378)
 }else{
  for(let t of pair)f.box(x+.229+t*1.269,1.537,.057,.381,1.447,.087,0x4e4938,M.PLANK,29)
  grille(f,.331,.372,.023,.692,.283,0x765648,l)
 }
 sign(right,.781,base+.389,.054,1.354,.255,first?'724–732':'734–740',0xf6eee1,'Sans',490,3)
 if(l){
  f.box(w*.5-.055,base+(v-base)*.5,.031,.112,v-base,.161,tint(cladding,.778),M.PLANK)
  downspout(f,w*.5-.055,.137,v-.211,tint(cladding,.621),l,.097)
  for(let x of [1.779,-3.107])grille(f,x,.435,.02,.675,.284,0x886949,l)
 }
}
export function flats724(b,r,l,nav){
 const f=new Frame(b,497.424,344.16,-h-.0011)
 const w=10.481,d=23.284
 if(nav){
  nav.rect(f,-.494,-.58,1.224,.815,.096)
  pairedReturns(f,l,w,d,true,nav)
  return
 }
 const stucco=0xece3d2
 skin(f,0,-12.139,w,22.414,.01,5.62,stucco,M.STUCCO)
 skin(f,2.568,-.623,5.385,1.253,.012,5.607,stucco,M.STUCCO)
 skin(f,-5.733,-17.873,1.213,10.435,.022,5.539,stucco,M.STUCCO)
 skin(f,-2.643,-9.193,6.875,5.243,.019,5.538,stucco,M.STUCCO)
 hipped(f.sub(.923,-11.993),10.374,25.864,5.573,7.067,0x716a5d,0xe4d3af,l,.738)
 hipped(f.sub(-2.914,-8.496),8.608,7.505,5.533,7.215,0x746b5f,0xe4d3af,l,.492)
 hipped(f.sub(-2.905,-18.446),8.695,11.543,5.538,6.994,0x70685b,0xe4d3af,l,.545)
 skin(f,-.828,-27.08,10.472,9.427,.06,2.692,0xcfc3a6,M.STUCCO)
 hipped(f.sub(-.828,-27.09),10.995,9.969,2.706,3.166,0x756b5f,0xc8b896,l,.269)
 const garage=f.sub(-.825,-31.845,pi)
 for(let x of [-3.266,0,3.266]){
  garage.box(x,1.352,.042,3.09,2.323,.102,0xb9ac93,M.PLANK)
  if(l===2)for(let i=0;i<7;i++)garage.box(x,.316+i*.305,.105,3.036,.029,.033,0x887968,M.METAL,17)
 }
 pairedReturns(f,l,w,d,true)
 frontFlats(f,l,true)
 // Common walk cuts back around the south-facing stair.
 pave(f.sub(-6.031,-18.649),1.017,18.926,.146,0xbcac95,M.CONCRETE,13)
 // A shallow dogleg between the hedge and the end balcony.
 pave(f.sub(-6.028,-.161,.212),1.113,6.898,.145,0xb2a794,M.CONCRETE,5)
 border(f.sub(-7.706,-5.524,h),l,12.622,1.071,.751,0x4c6232,0,728)
 border(f.sub(-7.963,1.767),l,1.064,1.305,.807,0x728b5c,0xbb634b,734)
 border(f.sub(-3.236,1.374),l,3.341,2.218,1.173,0x4d643c,0,724)
 border(f.sub(-.346,.956),l,1.924,1.941,1.412,0x624137,0xd2846d,725)
 border(f.sub(3.347,1.487),l,3.006,1.756,1.262,olive,0,727)
 border(f.sub(2.633,3.816),l,4.285,1.426,.624,0x7d864b,0xddd098,728)
 border(f.sub(-2.217,4.193),l,3.416,1.154,.487,0x755739,0xd9a66e,729)
 if(l)pots(f,.553,2.448,rng(727.9),l,1.101,0xe1b590)
}
export function flats734(b,r,l,nav){
 const f=new Frame(b,496.568,359.861,-h-.0053)
 const w=9.714,d=22.557
 if(nav){
  nav.rect(f,-.691,.345,1.362,.836,.062)
  pairedReturns(f,l,w,d,false,nav)
  nav.rect(f,0,-23.584,5.946,1.638,.081)
  nav.rect(f,5.441,3.266,1.113,.268,.117)
  return
 }
 skin(f,0,-d/2,w,d,.064,6.152,0xe8dfcd,M.STUCCO)
 f.box(0,6.165,-d/2,w+.863,.256,d+.705,0x463d33,M.PLANK)
 f.box(0,6.287,-d/2,w+.902,.078,d+.771,0x7d705d,M.METAL)
 f.flat(0,6.352,-d/2,w+.498,d+.331,0xcec9bc,M.GRAVEL)
 pairedReturns(f,l,w,d,false)
 frontFlats(f,l,false)
 const rear=f.sub(0,-22.576,pi)
 boxDoor(rear.sub(-2.362,.116,0,3.175),l,mocha)
 rear.box(-2.061,3.136,.827,1.751,.165,1.546,ivory,M.CONCRETE)
 rail(rear.sub(-2.061,1.611),l,1.751,3.178,.957,coke)
 for(let i=0;i<17;i++)rear.box(-1.105+i*.236,3.186-i*.175,.926,.253,.086,1.171,0xc0b091,M.CONCRETE)
 for(let s of pair){
  rear.beam([-1.132,3.114,.884+s*.581],[2.791,.195,.884+s*.581],.118,.071,coke,M.METAL)
  rear.beam([-1.116,4.066,.884+s*.581],[2.911,1.086,.884+s*.581],.047,.047,coke,M.METAL)
  for(let j=0;j<5;j++)rear.box(-1.116+j*.982,3.573-.722*j,.884+s*.581,.038,.992,.041,coke,M.METAL)
 }
 // Narrow utility strip between the paired flat buildings.
 f.box(5.512,.942,3.261,1.153,1.57,.292,0xaaa79c,M.STUCCO)
 f.box(5.529,1.727,3.269,1.209,.111,.361,0xbcb29f,M.METAL)
 if(l)for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const x=5.502+(i-1)*.314,y=1.021+j*.261
  f.box(x,y,3.422,.309,.253,.066,0x938a79,M.METAL)
  f.front(x,y+.039,3.46,.211,.022,0x413b2f)
  f.disk(x+.094,y-.052,3.464,.018,.018,0x433829,M.METAL,6)
 }
 if(l)grille(f,5.522,.531,3.421,.896,.43,0xa39e8e,l)
 for(let x of [-2.057,2.749])for(let z of [-5.257,-14.836,-19.323])cooler(f.sub(x,z,0,6.356),l,.96,.715,.441)
 drive(f.sub(-6.925,-24.918),3.217,33.485)
 pave(f.sub(5.551,-19.682),1.073,21.839,.1445,0xb5aa98,M.CONCRETE,14)
 pave(f.sub(5.563,1.337),2.9,1.049,.146,0xb5aa98,M.CONCRETE,1)
 pave(f.sub(4.052,1.492),1.024,6.397,.143,0xb5aa98,M.CONCRETE,4)
 border(f.sub(6.559,1.075),l,.971,2.007,.987,0x5c6e40,0xe29076,738)
 border(f.sub(-1.193,1.789),l,6.213,1.799,1.212,0x546037,0,735)
 border(f.sub(2.549,1.473),l,1.855,1.704,1.338,0x485934,0xddd190,736)
 border(f.sub(-2.547,5.448),l,2.554,1.418,.621,0x5e7138,0,738)
 border(f.sub(1.746,4.928),l,2.113,1.328,.93,0x59846c,0xdf775d,739)
 if(l)for(let x of [-.874,.873])pots(f,x+1.179,3.181,rng(740+x),l,.802,0xdfb77f)
}

