import {queen} from './queen.js'
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// 164's stair tower, perforated steel canopy and narrow third-floor gallery
// use the existing elevation on sheet A3.01, before the proposed renovation.
const zinc=0xa5adb0,silverBlue=0x91a7af,delph=0x739b98,coral=0xd9aba1,dust=0xc69b89,stone=0xdac8ad,warm=0xe4d6ba,white=0xe9e5da,ironwood=0x453f37,teak=0x896045,oak=0xb28d61,ironGray=0x5a5d5a
function cantilever(q,w,l){
 q.box(0,11.47,1.242,w,.487,.134,zinc,M.METAL)
 q.box(0,11.147,1.324,w,.183,.132,silverBlue,M.METAL)
 q.box(0,11.672,.412,w,.113,1.712,zinc,M.METAL)
 if(l)for(let j=0;j<=6;j++){
  const x=w*(j/6-.5)
  q.box(x,11.142,.504,.049,.122,1.87,zinc,M.METAL)
  if(l===2)q.box(x,11.417,1.321,.017,.459,.016,0x626d6e,M.METAL)
 }
}
function ham164(b,r,l){
 const h=11.709
 b.poly([r[4]],h-.253,0x999794,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===1||i===2)return
  if(i===3){
   let main=q.sub(.391,0)
   main.box(0,3.922,-.052,9.263,7.847,.172,coral,M.STUCCO)
   main.box(0,9.778,-.967,9.32,3.921,.207,0xcfcdc2,M.STUCCO)
   main.box(0,7.703,-.138,9.534,.188,2.183,white,M.STONE)
   main.box(0,7.431,.062,9.341,.66,.099,coral,M.STUCCO)
   for(let [x,width,n] of [[-2.836,1.599,2],[1.524,5.778,3]]){
    if(x<0)door(main,x,.092,width,3.098,zinc,l,'',true,23)
    else pane(main,x,width,.195,3.121,n,zinc,23,l,.064,2.739,.063,delph)
    main.box(x,3.251,.72,width+.671,.124,1.641,zinc,M.METAL)
    if(l)for(let d of [-1,1])main.beam([x+d*width*.434,3.647,.074],[x+d*width*.434,3.327,1.348],.019,.019,ironGray,M.METAL)
   }
   for(let i=-1;i<=1;i++){
    let x=i*2.851
    pane(main,x,1.968,4.323,6.239,2,white,23,l,.065,5.784,.061,0x9bbbb2)
    pane(main,x,1.71,7.736,10.883,2,zinc,23,l,-.787,10.312,.062,0x83aaa4)
   }
   if(l)for(let j=-4;j<=4;j++){
    const x=j*1.134
    main.box(x,8.266,.879,.042,1.085,.056,zinc,M.METAL)
    if(j>=-3&&j<=3)main.box(x+.571,3.631,.047,.015,7.131,.021,dust,M.STONE)
   }
   for(let j=0;j<4;j++)main.box(0,7.875+j*.298,.885,9.207,.049,.054,white,M.METAL)
   sign(main,-4.149,1.746,.057,.521,.221,'164',ironwood,'Sans',530,4)
   for(let y of [3.615,6.637])main.box(0,y,.052,9.349,.026,.028,dust,M.STONE)
   cantilever(main,9.706,l)
   main.box(4.581,9.718,-1.023,.261,3.928,2.596,coral,M.STUCCO)
   main.box(4.241,10.116,-.063,.527,1.094,.129,0x96ada4,M.GLASS)
  }else{
   q.front(0,h*.5,-.047,w+.109,h,i===4||i===5?coral:0xd8bbb0,M.STUCCO)
   cap(q,w,h,zinc,M.METAL)
   if(i===4||i===0){
    for(let j=0;j<3;j++){
     let y=1.174+j*3.597
     pane(q,-3.713,4.131,y,y+1.79,3,zinc,23,l,.049,y+1.328,.054,delph)
     pane(q,3.736,3.47,y,y+1.79,2,zinc,23,l,.048,y+1.328,.053,delph)
    }
   }else if(i===5){
    pane(q,1.417,7.659,4.41,6.217,4,zinc,23,l,.043,5.884,.061,delph)
    pane(q,1.58,7.219,7.929,10.886,4,zinc,23,l,.026,10.469,.071,delph)
    q.box(1.397,11.018,.643,8.027,.201,1.474,silverBlue,M.METAL)
    q.box(-1.283,1.493,.037,4.818,2.772,.149,ironGray,M.TIN)
    door(q,3.371,.085,1.316,2.748,bronze,l)
   }
  }
 })
 const stair=new Frame(b,-43.976,149.249,pi)
 stair.box(0,7.148,-1.525,1.919,13.659,3.038,0xacb7bc,M.CLAP)
 stair.box(0,1.74,-1.417,1.936,3.516,3.184,coral,M.STUCCO)
 for(let y of [4.53,7.932,9.687,11.421])grating(stair,0,.928,y,y+1.026,2,white,23,l,.068,2,.041,0x87aaa4)
 stair.box(0,13.989,-1.523,1.963,.097,3.083,zinc,M.METAL)
 stair.box(1.021,12.568,-8.786,3.944,1.834,9.147,0xb9b8ab,M.TIN)
}
function roomStrip(q,w,l,c=0xe6d4b4){
 room(q,w,2.841,7.597,c,0xac8a62,white)
 for(let z of [-1.162,-4.827])tracklights(q,0,z,2.774,w-.731,4,l,0x574737)
 q.box(0,2.498,-7.447,w-.443,.042,.061,0xffda9a,M.GLOW)
}
function clayPot(q,x,z,y,sc,c,l,p=0){
 q.pole(x,z,y,.467*sc,.169*sc,c,M.STUCCO,.257*sc,l===2?11:7)
 q.pole(x,z,y+.397*sc,.087*sc,.267*sc,tint(c,1.163),M.STUCCO,.269*sc,l===2?11:7)
 q.pole(x,z,y+.482*sc,.012,.231*sc,ironwood,M.SOIL)
 if(p&&l){
  const R=rng(78321+x+z+sc+y)
  tuft(q,x,y+.481*sc,z,sc*.438,sc*.849,p,R)
  if(l===2)tuft(q,x+.062*sc,y+.456*sc,z-.051*sc,.434*sc,.528*sc,tint(p,1.171),R)
 }
}
function galerie(q,w,l){
 roomStrip(q,w,l,0xd8cabb)
 for(let i of [-1,1])for(let z of [-2.448,-5.633]){
  let t=q.sub(i*w*.39,z)
  t.box(0,1.336,0,.997,2.207,1.991,0x795c42,M.PLANK)
  for(let j=0;j<3;j++){
   let h=.542+j*.618
   t.box(-i*.565,h,0,.399,.068,1.993,oak,M.PLANK)
   if(l)for(let d of [-1,0,1]){
    clayPot(t,-i*.667,d*.548,h+.044,.724,[0x758664,0xd7bc9a,0xa86c49][(j+d+1)%3],l)
   }
  }
 }
 const R=rng(150)
 for(let i of [-1,1]){
  let t=q.sub(i*w*.283,-1.472)
  for(let j of [-1,1])for(let a of [-1,1])t.box(j*.736,.536,a*.294,.087,.804,.087,ironwood,M.PLANK)
  t.box(0,.937,0,1.643,.084,.724,teak,M.PLANK)
  if(l){
   for(let j=-1;j<=1;j++)clayPot(t,j*.53,.026,.986,1.04-.21*j,[0xc0a67e,0x73857e,0xb35431][j+1],l,0x628343)
   clayPot(t,.423,.658,.153,1.074,0xb69a7e,l,0x66894a)
   pots(t,-.389,.726,R,l,1.359,0xaa4232)
  }
 }
 q.box(0,1.501,-7.472,1.807,2.086,.158,brown,M.PLANK)
 q.box(0,1.531,-7.367,1.634,1.957,.077,0xdfbe89,M.FABRIC)
 q.disk(.274,1.744,-7.321,.497,.583,0xaa613e,M.FABRIC,13)
 q.disk(-.361,1.312,-7.311,.341,.406,0x5f7659,M.FABRIC,12)
 counter(q.sub(.243,-5.962),2.07,1.084,.736,0xb78454,0xe2caa1)
 tablet(q,.137,-5.928,1.083,l)
}
const brown=0x674837
function nails(q,w,l){
 roomStrip(q,w,l,0xe9d2c1)
 for(let i of [-1,1]){
  let p=q.sub(i*w*.304,-.878,i<0?.616:-.612)
  for(let j=0;j<3;j++){
   let t=q.sub(i*w*.341,-1.138-j*1.851,i<0?pi/2:-pi/2)
   t.box(0,.359,0,1.052,.392,1.109,0xbc9b88,M.METAL)
   t.box(0,.658,0,.988,.262,.752,0xc5a591,M.FABRIC)
   t.box(0,1.177,-.294,.912,1.057,.31,0xe2c4ae,M.FABRIC)
   t.box(0,1.653,-.25,.624,.261,.383,0xd1ab90,M.FABRIC)
   for(let s of [-1,1])t.box(s*.467,.891,0,.134,.369,.824,0xac7860,M.PLANK)
   t.pole(0,.717,.157,.301,.269,white,M.METAL,.384,9)
   t.pole(0,.717,.444,.031,.298,0x758483,M.METAL)
   if(l)t.box(.273,.759,.534,.066,.591,.069,zinc,M.CHROME)
  }
  p.box(0,.746,.084,1.017,1.141,.302,0xc1a084,M.PLANK)
  p.box(0,1.317,.081,1.115,.074,.417,0xd8b791,M.PLANK)
  if(l===2)for(let j=-4;j<=4;j++){
   p.pole(j*.103,.104,1.359,.088,.041,[0xb86472,0x8e5551,0x743137,0xd3a39d,0xbd9b5a][(j+5)%5],M.MATTE,.04,6)
   p.pole(j*.103,.104,1.444,.059,.026,ironwood,M.MATTE,.023,5)
  }
 }
 counter(q.sub(0,-4.978),1.971,1.043,.735,0xe1cbb5,white)
 tablet(q,-.23,-4.917,1.042,l)
 q.disk(0,1.778,-7.556,.699,.699,0xb78956,M.METAL,18)
 q.disk(0,1.778,-7.542,.651,.651,0x829395,M.METAL,18)
}
function yoga(q,w,l){
 roomStrip(q,w,l,0xcaa578)
 let f=q.sub(-1.743,-2.314,.177)
 counter(f,1.952,1.188,.732,0x96623c,0xbe9665)
 tablet(f,-.273,.051,1.185,l,0)
 const R=rng(833)
 if(l)pots(q,-1.373,-.771,R,l,1.497)
 for(let j=0;j<3;j++){
  let h=.636+j*.594
  q.box(2.237,h,-2.001,.917,.056,2.271,teak,M.PLANK)
  if(l)for(let i=-2;i<=2;i++){
   const x=2.113,y=h+.197,z=-1.939+i*.393,c=[0xc18661,0x739690,0x795460,0x446f6a,0x867692][(i+j+2)%5]
   q.pipe([x,y,z-.302],[x,y,z+.076],.136,c,M.FABRIC,.146,9)
   q.pipe([x,y,z+.067],[x,y,z+.092],.076,tint(c,.51),M.FABRIC,.078,8)
  }
 }
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)q.flat((i-1.5)*1.138,.173,-4.105-j*1.748,.691,1.54,0x8f5d5e,M.FABRIC)
 q.box(0,1.642,-7.435,4.715,1.917,.046,0x9aaca5,M.METAL)
 if(l)for(let i=-1;i<=1;i++)q.box(i*1.161,1.643,-7.401,.055,1.983,.044,silver,M.METAL)
}


function matSide(q,x,w,l){
 let p=q.sub(x,0)
 glazing(p,0,w,.397,2.823,2,ironGray,l,0,0,.053,.426)
 p.box(0,.254,0,w+.029,.293,.124,stone,M.STONE)
 if(l)p.box(0,.401,.047,w+.039,.087,.208,white,M.STONE)
}
function studioFront(q,w,l,j){
 ;[yoga,nails,galerie][j](q,w,l)
 const v=1.083,drop=j===2?1.257:.684
 for(let s of [-1,1]){
  let span=w*.5-v
  matSide(q,s*(v+span*.5),span,l)
  const side=q.sub(s*v,-drop/2,s===1?-pi/2:pi/2)
  glazing(side,0,drop,.411,2.83,1,ironGray,l,0,0,.049,.377)
  side.box(0,.254,0,drop+.049,.288,.148,stone,M.STONE)
 }
 entry(q,0,-drop,2.167,2.84,ironGray,l,['158','156','150'][j],true,2.453)
 q.flat(0,.152,.229-drop/2,2.171,drop+.556,0x796e61,M.TILE)
 for(let s of [-1,1])q.box(s*(w/2+.097),1.466,.002,.249,2.793,.23,warm,M.STUCCO)
 q.box(0,3.741,0,w+.243,1.837,.214,warm,M.STUCCO)
 if(j===0){
  sign(q,0,3.528,.12,3.898,.426,'YOGASOURCE',0x3c3029,'Sans',490,7)
  q.ring(-2.146,1.519,.048,.369,.369,.025,white,M.METAL,26,0,pi*2)
  q.ring(-2.146,1.526,.049,.164,.366,.022,white,M.METAL,19,0,pi*2)
  q.ring(-2.146,1.523,.049,.362,.167,.021,white,M.METAL,18,0,pi*2)
  if(l)sign(q,-2.151,1.007,.063,1.272,.107,'YOGA  SOURCE',white,'Sans',570,4)
 }else if(j===1){
  sign(q,0,3.729,.124,3.166,.571,'Mangosteen',0x312c28,'Script',542,0)
  sign(q,.253,3.378,.125,1.745,.221,'nails & spa',0x312c28,'Sans',616,3)
  if(l){
   q.box(2.171,1.968,-.107,.898,.477,.044,0x292020,M.METAL)
   sign(q,2.161,1.912,-.062,.667,.223,'OPEN',0xff5941,'Sans',594,1,true)
   q.box(2.173,2.099,-.052,.716,.042,.041,0x6bbde5,M.GLOW)
   for(let d of [-1,1])q.box(2.171+.343*d,2.467,-.09,.014,.742,.022,ironwood,M.METAL)
  }
 }else{
  sign(q,0,3.865,.124,2.472,.436,'GALERIE',0x342f28,'Serif',480,6)
  sign(q,0,3.514,.124,2.217,.196,'HOME & GARDEN',0x362f2a,'Sans',520,4)
  if(l){
   const R=rng(5667)
   for(let s of [-1,1])pots(q,s*1.469,.35,R,l,1.147)
   pots(q,-1.854,.369,R,l,.753,0x92583a)
  }
 }
}
function triptych(b,r,l){
 const h=5.869
 b.poly([r[4]],h-.206,0x9d9a8e,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  cap(q,w,h,stone,M.STUCCO)
  if(i===3){
   let stride=(w-.346)/3
   for(let j=0;j<3;j++)studioFront(q.sub((j-1)*stride,0),stride-.277,l,j)
   q.box(0,5.198,-.131,w,1.249,.481,warm,M.STUCCO)
   q.box(0,4.691,.111,w-.224,.079,.119,0xd2b997,M.STONE)
   q.box(0,5.416,.101,w-1.429,.058,.093,0xcfbb9d,M.STONE)
   for(let s of [-1,1]){
    let p=q.sub(s*w/2,0)
    p.box(-s*.123,2.922,.026,.369,5.809,.371,0xe2cfb5,M.STUCCO)
    p.box(-s*.117,5.914,.027,.458,.247,.381,stone,M.STONE)
    p.box(-s*.728,5.338,.108,.077,.222,.098,0xcfbb9d,M.STONE)
    p.box(-s*.626,5.236,.113,.231,.073,.092,0xcfbb9d,M.STONE)
    p.box(-s*.511,4.984,.126,.069,.534,.094,0xcfbb9d,M.STONE)
    q.box(s*w*.1664,5.366,.054,.373,1.694,.337,stone,M.STUCCO)
    q.box(s*w*.1664,6.219,.056,.441,.146,.409,stone,M.STONE)
    q.box(s*2.461,5.526,.156,.315,.317,.087,ironwood,M.METAL)
    if(l)for(let j=-1;j<=1;j++)q.box(s*2.461+j*.081,5.513,.206,.027,.233,.023,0x9c866b,M.METAL)
   }
   q.box(0,5.836,.057,6.881,.596,.298,stone,M.STUCCO)
   q.box(0,6.147,.129,6.929,.094,.318,warm,M.STONE)
   q.box(0,5.563,.172,3.891,.463,.123,0xc8b99f,M.STONE)
   // Only the last word of this eroded inscription is unambiguous.
   sign(q,.511,5.569,.243,1.647,.239,'BUILDING',0x84795e,'Serif',555,4)
   if(l)for(let j=0;j<4;j++){
    const x=-1.203+j*.242
    q.box(x,5.568,.239,.031,.144,.018,0x978b70,M.STONE)
    q.box(x+.057,5.617,.239,.111,.031,.017,0x988a6f,M.STONE)
    q.box(x+.102,5.579,.241,.038,.104,.014,0xa19276,M.STONE)
   }
   q.flat(0,.133,.614,w,1.517,0xc2beaf,M.CONCRETE)
   return
  }
  q.front(0,h*.5,-.06,w+.142,h,i===4?warm:0xd5cabc,M.STUCCO)
  if(i===4){
   q.box(0,.331,.047,w,.451,.114,0xc6bda9,M.STONE)
   q.box(0,4.695,.099,w,.121,.181,0xd4bf9b,M.STONE)
   q.box(0,4.981,.069,w,.46,.102,stone,M.STUCCO)
   for(let j=-2;j<=2;j++){
    let p=q.sub(j*5.257,.031)
    p.box(0,2.87,0,.277,5.665,.163,stone,M.STUCCO)
   }
   for(let j=0;j<4;j++)grating(q,j*1.364+5.196,1.047,2.207,3.759,2,0xaf9f89,23,l,.037,3,.052)
   door(q,2.631,.113,1.215,2.611,ironwood,l)
  }else if(i===5){
   for(let j=-2;j<=2;j++){
    let x=j*4.278
    grating(q,x,1.833,1.749,3.336,4,white,23,l,.063,3,.045)
    if(j!==0&&j%2===0)door(q,x*.819,.229,1.163,2.523,zinc,l)
   }
  }else if(w>7){
   for(let j=0;j<5;j++)grating(q,j*2.493-4.448,1.296,1.638,3.033,3,white,23,l,.023,3,.055)
  }
 })
}


// A small hand-drawn figure on the wall next to the service court.
// Draw the coloured areas with transparent space around the outline.
function paintedPorter(){
 return pic('hamilton-yellow-coat',268,241,c=>{
  const dot=(x,y,r,C)=>{c.fillStyle=C;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
  const path=(C,...vs)=>{c.fillStyle=C;c.beginPath();c.moveTo(vs[0],vs[1]);for(let j=2;j<vs.length;j+=2)c.lineTo(vs[j],vs[j+1]);c.closePath();c.fill()}
  const shade='#6d4c2c',dark='#343130',sienna='#a76a39',gold='#c98f2f',ochre='#e2ab41'
  path('#887557',112,228,106,182,112,101,143,63,189,65,211,89,219,188,199,226)
  path('#655235',100,114,134,108,144,134,145,158,169,209,153,216,124,175,111,155)
  path('#89602c',109,126,139,129,143,165,154,191,141,178)
  path('#61401e',103,111,136,101,136,132,116,164,105,218,79,215,88,156)
  path(gold,104,109,133,106,127,133,103,173,103,214,83,213,91,156)
  path(ochre,110,114,118,123,96,158,87,207,86,181,91,150)
  path('#be812b',116,133,129,142,103,167,95,179,93,171)
  path('#392e22',81,208,105,212,104,221,63,221,62,216)
  path('#2e261e',156,210,168,206,176,218,146,224,141,221,144,216)
  path('#5c3817',98,48,123,44,139,71,143,113,99,127,85,78)
  path(gold,90,61,111,52,126,59,137,96,113,99,106,119,97,118,90,98)
  path('#956722',118,73,140,100,117,111,110,103)
  path(ochre,92,68,104,62,112,83,101,107,94,94)
  path('#62412d',67,41,81,30,100,39,107,50,87,72,74,64)
  path('#ba7a54',71,45,98,50,84,68,73,63,69,57,65,56)
  path('#452d21',61,46,68,34,83,29,96,32,102,46,90,55,82,47)
  path('#654633',66,44,72,36,86,32,96,36,80,35,75,43)
  dot(74,51,1.9,dark)
  path(shade,91,69,114,67,111,99,90,122,64,137,57,128,83,103)
  path(ochre,91,66,106,67,99,98,83,112,63,130,58,125,78,102)
  path(sienna,59,123,69,133,59,141,51,138,53,132)
  path('#e4b150',99,57,112,49,134,57,138,67,109,63)
  path('#4e4436',133,108,105,114,93,111,96,117,132,113)
  c.save();c.translate(117,38);c.rotate(-.198)
  c.fillStyle='#484749';c.fillRect(-1,1,57,69)
  for(let i=0;i<11;i++){
   c.fillStyle=['#797b7c','#898681','#64686b'][i%3]
   c.fillRect(i*5,5,4,60)
   c.fillStyle='#a9aba6';c.fillRect(i*5+1,8,1,53)
  }
  c.fillStyle='#81807f';c.fillRect(-3,-1,61,7);c.fillRect(0,66,55,4)
  c.fillStyle='#373b3b';c.fillRect(-2,-1,59,2)
  dot(17,-6,8,'#43736a');dot(13,-14,4,'#668c74');dot(19,-13,4,'#709680')
  dot(12,-14,1.4,'#d2d3b9');dot(18,-13,1.4,'#d2d3b9')
  c.restore()
 })
}
function frosted(q,x,w,l,n){
 const timber=0x573936
 q.box(x,.404,.041,w,.522,.174,0xb4794e,M.BRICK)
 pane(q,x,w,.657,2.769,1,timber,23,l,.071,0,.066,0x667879)
 q.box(x,1.728,.121,w-.113,2.026,.022,0x829895,M.BLINDS)
 if(l)for(let y of [1.041,2.327])q.box(x,y,.139,w-.126,.052,.013,0x384e4b,M.METAL)
 q.box(x,2.796,.073,w,.139,.152,timber,M.PLANK)
 grating(q,x,w,2.933,3.759,n,timber,23,l,.079,2,.076,0x77695d)
}
function motif(q,x,y,z,s,l){
 const t=q.sub(x,z,0,y)
 for(let [u,v,c] of [[-.132,-.061,0x97bc4a],[.095,.173,0x6690c1],[.19,-.088,0xd37145]]){
  if(l)t.ring(u*s,v*s,.011,.141*s,.132*s,.05*s,c,M.METAL,14,0,2*pi)
  else t.disk(u*s,v*s,.01,.16*s,.16*s,c,M.METAL,7)
 }
 t.box(-.071*s,.051*s,0,.521*s,.043*s,.029,0x69868b,M.METAL)
}
function glassOffice(q,w,l){
 const s=0xc7c3b8
 q.box(0,2.516,-.126,w+.038,5.111,.211,s,M.STUCCO)
 q.box(-w/2+.369,2.848,-.112,.72,5.634,.261,s,M.STUCCO)
 cap(q,w,5.144,0xb3aba0,M.STONE)
 const t=q.sub(-w/2+5.434,0)
 t.box(0,1.628,.044,8.147,2.971,.143,0x787068,M.METAL)
 for(let d of [-1,1])pane(t,d*2.851,2.246,.499,3.067,2,zinc,23,l,.151,0,.049)
 door(t,0,.195,2.328,3.061,zinc,l,'',true,23)
 sign(t,0,2.758,.309,.698,.188,'120',white,'Sans',586,6)
 t.box(0,.311,.119,8.143,.322,.157,concrete,M.CONCRETE)
 sign(t,.237,4.071,.021,3.683,.833,'Matroid',0x392f38,'Sans',511,-3)
 motif(t,-1.907,4.068,.037,1.217,l)
 let p=q.sub(w/2-6.31,0)
 p.box(0,1.643,.019,9.326,2.988,.119,0x7b776f,M.STONE)
 grating(p,.197,5.387,.247,3.094,2,zinc,23,l,.134,4,.064,0x65757b)
 sign(p,.17,1.617,.204,2.489,.498,'Matroid',0xc3c3b7,'Sans',534,-3)
 door(p,-3.603,.126,1.533,3.039,zinc,l)
 door(p,3.742,.114,1.306,3.028,zinc,l)
 sign(p,3.736,2.614,.227,.568,.181,'116',white)
 p.box(0,3.238,.464,9.566,.126,1.136,ironGray,M.METAL)
}
const concrete=0xbeb9ac
// The parcel geometry includes a fenced patio between two distinct wings.
// Its cedar gate is the pedestrian edge on High, well behind the curb.
function highCourtOutline(r){
 const p=r[4].slice()
 p[8]=-93.296;p[10]=-93.27;p[12]=-93.378;p[14]=-93.347
 p[16]=-94.25;p[18]=-94.332
 return p
}
export function highCourtFoot(g,r){
 if(r[0]!==64483)return false
 g.poly(highCourtOutline(r),.13)
 return true
}
const cocoa=0x694634
function cedarCourt(q,w,l){
 const R=rng(610)
 q.flat(0,.154,-4.799,w+.061,9.726,0x936d52,M.BRICKWALK)
 q.box(0,1.2,-.076,w,2.261,.13,0x99603b,M.PLANK)
 let n=round(w/.177)
 if(l)for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),h=R.b(2.119,2.183),color=R.pick([0xc58b5c,0xb57948,0xbb8259,0xbb8052])
  q.box(x,.146+.5*h,.031,w/n-.008,h,.057,color,M.PLANK,29)
  q.box(x,.151+h,.031,w/n-.042,.055,.057,color,M.PLANK,29)
  if(l===2&&j%3===0)for(let y of [.472,1.831])q.disk(x,y,.063,.011,.011,cocoa,M.METAL,4)
 }
 for(let x of [-1.587,1.357,1.437]){
  q.box(x,1.263,.041,.126,2.322,.122,0xa0734d,M.PLANK)
  if(x<1.4)q.box(x,.954,.129,.093,.244,.058,ironwood,M.METAL)
 }
 let b=q.sub(0,-8.966)
 b.box(0,1.37,-1.141,w+.378,2.742,2.617,0xdccfb8,M.STUCCO)
 b.box(0,2.319,.037,w+.21,.169,.386,0xdeceb5,M.PLANK)
 tiles(b,0,2.561,-1.438,w+.237,2.296,.619,0xaa6848,l)
 for(let d of [-1,1]){
  const f=q.sub(d*w*.5,-4.525,d*pi/2)
  f.box(0,d<0?1.906:2.126,-.112,9.128,d<0?3.946:4.324,.208,0xe3d5be,M.STUCCO)
  if(d<0){
   f.box(0,2.891,1.342,8.853,.422,2.866,0xa48160,M.STUCCO)
   tiles(f,0,2.787,-.168,9.346,2.912,1.246,0x995937,l)
   if(l)for(let j=-2;j<=2;j++)f.beam([1.983*j,2.297,1.118],[1.983*j,2.837,2.515],.148,.161,0xdecba9,M.PLANK)
  }else{
   for(let y of [3.391,3.525])f.box(0,y,.037,8.841,.031,.067,0x847265,M.METAL)
   barnLamp(f,-.931,3.266,.166,l)
  }
 }
 for(let j=0;j<8;j++)q.box(2.665-j*.495,2.655,-4.156,.198,.179,6.125,0x975f3e,M.PLANK)
 q.box(.924,2.548,-1.712,4.394,.137,.192,cocoa,M.PLANK)
}
function icePlant(b,r,l){
 const h=4.932,beige=0xdbc8ae,terracotta=0x9c6043,espresso=0x583d2e
 r=r.slice();r[4]=highCourtOutline(r)
 const p=r[4]
 b.poly([[...p.slice(0,8),-108.324,181.019,-108.31,163.18,...p.slice(16)]],4.433,0x988b78,M.GRAVEL)
 b.poly([[-108.324,181.019,...p.slice(8,12),-102.317,173.603,-102.358,163.178,-108.31,163.18]],2.929,0x978672,M.ROOF)
 const v=new Frame(b,-108.215,171.917,-pi/2)
 v.box(0,2.422,0,18.536,4.711,.237,0xb8ae9b,M.STUCCO)
 perimeter(b,r,(q,w,i)=>{
  if(i===6){cedarCourt(q,w,l);return}
  if([4,5,7].includes(i)){
   q.box(0,1.551,-.061,w+.097,3.178,.151,0xdccfbb,M.STUCCO)
   cap(q,w,3.24,0xc1b399)
   q.box(-w*.393,.859,.038,.114,1.357,.175,concrete,M.METAL)
   return
  }
  if(i===3){
   const m=q.sub(-7.574,0),n=w-15.046
   m.box(0,2.276,-.064,n+.094,4.599,.194,0xc4b597,M.STUCCO)
   cap(m,n,4.624,concrete)
   for(let j=-1;j<=1;j++)grating(m,j*4.66,2.126,1.196,3.054,2,concrete,23,l,.069,2)
   const u=q.sub(n*.5,.021)
   u.box(0,1.556,-.071,15.143,3.177,.203,0xdecbb2,M.STUCCO)
   cap(u,15.113,3.222,concrete)
   door(u,2.718,.111,1.117,2.728,espresso,l)
   sign(u,2.727,2.539,.239,.471,.155,'610',white)
   grating(u,-3.341,2.623,1.295,2.565,2,espresso,23,l,.111,2)
   return
  }
  if(i===11){
   // Left-hand ice plant projects in front of the original corner office.
   const division=9.492
   let p=q.sub((division-w)/2,0)
   p.box(0,h*.5,-.116,division+.163,h,.193,beige,M.STUCCO)
   p.box(0,h-.352,.039,division+.139,1.297,.184,0xab8564,M.STUCCO)
   p.box(0,3.981,.096,division+.189,.166,.273,white,M.STONE)
   tiles(p,0,h-.06,-.511,division+.38,.817,.466,terracotta,l)
   frosted(p,-2.436,3.743,l,5)
   frosted(p,2.407,3.736,l,5)
   p.box(0,2.031,.102,1.014,3.714,.211,espresso,M.METAL)
   pane(p,0,.917,.357,2.698,1,espresso,23,l,.229)
   p.box(0,1.534,.278,.82,2.183,.032,0x80918c,M.BLINDS)
   sign(p,0,2.439,.314,.499,.142,'132',ironwood)
   grating(p,0,1.018,2.877,3.742,2,espresso,23,l,.249,2)
   p.box(0,2.782,.22,1.213,.193,.151,espresso,M.METAL)
   glassOffice(q.sub(division/2,0),w-division,l)
   return
  }
  q.front(0,h/2,-.024,w+.075,h,i===0||i===1||i===2?0xb8b5a8:beige,M.STUCCO)
  if(i===8||i===9||i===10){
   q.box(0,4.521,.047,w+.129,1.286,.164,0xaa866a,M.STUCCO)
   q.box(0,3.97,.093,w+.189,.135,.247,white,M.STONE)
   tiles(q,0,h-.171,-.427,w+.237,.779,.477,terracotta,l)
   if(i===9){
    q.box(-1.373,1.552,.064,1.121,2.796,.136,espresso,M.PLANK)
    q.box(-1.375,1.62,.129,.945,2.293,.039,0x829291,M.BLINDS)
    q.box(-1.374,.449,.17,.501,.067,.061,zinc,M.METAL)
    q.box(-1.373,1.912,.167,.911,.057,.031,espresso,M.PLANK)
    sign(q,-1.375,1.985,.194,.432,.18,'136',ironwood)
    sign(q,-1.375,1.818,.195,.542,.113,'HAMILTON',ironwood)
    frosted(q,.781,2.314,l,3)
    q.pole(-.551,.114,.123,3.623,.063,beige,M.METAL)
   }else if(i===10)grating(q,0,.893,1.151,3.194,1,espresso,23,l,.051,2)
   else{
    if(l)sign(q,-4.268,1.086,.021,1.961,1.903,paintedPorter(),white)
    for(let [x,H]of [[-2.394,6.881],[1.357,5.453]]){
     const t=q.sub(x,.448)
     t.box(0,.176,0,.711,.13,.849,0xa58b67,M.SOIL)
     queen(t,H,2.031,.286,H*31,l)
    }
    q.box(3.817,2.236,.063,.884,.673,.074,0xc7beb2,M.METAL)
    if(l)for(let i=0;i<5;i++)q.front(3.819,2.413-i*.089,.108,.596,.021,0x8e887d,M.METAL)
   }
  }else cap(q,w,h,concrete,M.STONE)
 })
}
export const hamiltonFront={59267:ham164,59269:triptych,64483:icePlant}
export function salonWalls(g){
 const f=new Frame(null,-73.267,151.094,pi)
 g.post(f,-1.856,.37,.143)
 for(let d of [-1,1])g.post(f,d*1.461,.348,.167)
 for(let z of [160.038,156.285])g.post(new Frame(null,-93.838,z),0,0,.198)
}

