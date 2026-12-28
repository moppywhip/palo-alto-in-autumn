// El Palo Alto Avenue. Slim black jambs and brick kickplate at suite 9.
// A continuous ingredients line looks out over the window counter.
import {pi,TAU,M,rng,cos,sin,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,tablet,tracklights} from './display.js'
import {shopDoor,plaque,envelope} from './villageRoom.js'
import {poke as suite} from './villageSuitePlan.js'

const pale=0xf9efe0,iron=0x302e2d,slate=0x554842,steel=0xb0ada6,foil=0x898883,brick=0xb42621,
 white=0xfdfbf2,butcher=0xdaa76a
function fish(p,x,y,s){
 p.save();p.translate(x,y);p.scale(s,s)
 p.fillStyle='#d85d5b'
 p.beginPath();p.moveTo(-32,-24);p.lineTo(-27,-4);p.lineTo(-32,19);p.lineTo(-15,9)
 p.bezierCurveTo(4,25,37,18,53,0);p.bezierCurveTo(37,-19,4,-26,-15,-10)
 p.closePath();p.fill()
 p.fillStyle='#383336';p.beginPath();p.arc(39,-3,1.75,0,TAU);p.fill()
 for(let i=0;i<3;i++){
  p.beginPath();p.moveTo(31-i*9,-11+i*1.5)
  p.quadraticCurveTo(22-i*9,0,31-i*9,10-i*1.5)
  p.strokeStyle='#fff0d8';p.lineWidth=2;p.stroke()
 }
 p.restore()
}
function roundel(){
 return pic('poke-house-red',211,211,(p,w,h)=>{
  p.strokeStyle='#dc5d53';p.lineWidth=5
  p.beginPath();p.arc(105,105,99,0,TAU);p.stroke()
  textFit(p,'POKÉ',105,46,103,23,'Sans',640,'#dc5d53',7)
  fish(p,87,104,1.825)
  textFit(p,'HOUSE',105,163,115,21,'Sans',640,'#dc5d53',7)
 })
}
export function pokeBeam(f,v,l,y){
 plaque(f,v,l,y,-.337,3.764,pic('poke-house-lightbox',563,75,(p,w,h)=>{
  p.fillStyle='#fffaf4';p.fillRect(0,0,w,h)
  textFit(p,'POKÉ',133,36,182,56,'Sans',450,'#333133',2)
  textFit(p,'HOUSE',418,39,213,49,'Sans',450,'#333133',2)
  fish(p,259,39,.854)
 }))
 if(!l)return
 const blade=f.sub(-.242,.934,pi/2)
 for(let k of [-1,1]){
  blade.pole(.107*k,0,2.563,.2,.009,slate,M.METAL,.009,6)
  const q=blade.sub(0,0,k===1?0:pi)
  q.disk(0,2.399,.009,.219,.219,white,M.PLANK,26)
  q.front(0,2.399,.014,.409,.409,white,M.SIGN,roundel())
 }
}
export function pokeFront(f,v,l){
 shopDoor(f,v,l,suite,{b:.349,spacing:2.091,sill:0xb47353,material:M.BRICK,glassStrength:.283,h:2.303})
 if(!l)return
 f.front(.33,1.562,.023,.772,.772,white,M.SIGN,roundel())
 sign(f,.299,.882,.024,.873,.091,'POKÉ HOUSE',white,'Sans',620,7)
 f.front(-.414,1.21,.024,.206,.322,white,M.MATTE)
 f.front(-.393,1.615,.026,.256,.324,0x226951,M.MATTE)
 for(let j=0;j<3;j++)f.front(-.414,1.264-j*.047,.029,.153,.019,iron,M.MATTE)
 f.disk(-.393,1.647,.03,.085,.085,white,M.MATTE,14)
 sign(f,-.394,1.648,.036,.101,.096,'OPEN',0x226951,'Narrow',610,2)
}


const boards=[
 [['SIGNATURES','House Salmon','Spicy Tuna','Garlic Shrimp','Miso Salmon'],['HOT BOWLS','Teriyaki Chicken','Charred Salmon','Grilled Tofu']],
 [['BUILD YOUR OWN','Sushi Rice','Brown Rice','Spring Mix','Zucchini Noodles'],['PROTEIN','Ahi Tuna','Salmon','Scallops','Shrimp'],['SAUCE','House Shoyu','Ponzu','Spicy Mayo','Sesame']],
 [['TOPPINGS','Wakame','Edamame','Masago','Cucumber'],['CRUNCH','Crispy Onions','Garlic','Sesame','Furikake']]
]
function panel(i){
 const data=boards[i]
 return pic('poke-menu-'+i,i===1?449:297,208,(p,w,h)=>{
  p.fillStyle='#fff0d2';p.fillRect(0,0,w,h)
  p.strokeStyle='#dcc6b0'
  for(let j=1;j<10;j++){p.beginPath();p.moveTo(0,21*j);p.lineTo(w,21*j);p.stroke()}
  const ink='#382b26'
  textFit(p,data[0][0],w*.5,28,w*.827,27,'Sans',720,ink,7)
  for(let j=0;j<data.length;j++){
   const section=data[j],x=(j+.5)*w/data.length
   textFit(p,j||!i?section[0]:i===1?'BASE':'MIX-INS',x,65,w/data.length*.831,14,'Sans',740,ink,4)
   for(let n=1;n<section.length;n++)textFit(p,section[n],x,68+n*26,w/data.length*.838,13,'Sans',460,ink,1)
  }
 })
}
function toppings(q,w,d,l){
 const tones=[0xe77459,0xa53929,0xf2bf9b,0x92984f,0xe3a531,0xa3b97b,0x38774b,0x704529,0xe6bd6b,0x86a936,0x426132,0xe6ddd2,0xc9422a,0x687543,0xeea45c,0xf9d3a0,0x783c54,0x7a9739,0xb5c358,0x5f9144]
 const a=(w-.219)/10,r=rng(27)
 q.box(0,.994,0,w,.059,d,steel,M.CHROME)
 for(let i=0;i<10;i++)for(let j=0;j<2;j++){
  const x=(i-4.5)*a,z=.17-.359*j,c=tones[i+10*j]
  q.box(x,1.032,z,a-.012,.043,.347,foil,M.METAL,31)
  q.box(x,1.056,z,a-.052,.027,.311,c,M.MATTE,31)
  if(l===2){
   for(let k=0;k<16;k++){
    const p=q.sub(x+(k%4-1.5)*.067,z+(Math.floor(k/4)-1.5)*.071,r.b(-.489,.489))
    const size=r.b(.023,.053),h=r.b(.021,.061)
    p.box(0,1.072,0,size,h,size*.871,tint(c,r.b(.761,1.201)),M.MATTE,31)
   }
   if(i%2===0){
    q.ball(x+.011,1.112,z-.027,.046,steel,M.CHROME,.021,.062,6)
    q.pipe([x,1.126,z-.022],[x-.137,1.218,z-.086],.011,steel,M.CHROME,.017,6)
   }
  }
 }
 for(let x of [-w/2+.041,0,w/2-.041]){
  q.box(x,1.271,d/2-.058,.032,.537,.039,foil,M.CHROME)
  q.beam([x,1.52,d/2-.058],[x,1.581,-.189],.028,.048,foil,M.CHROME)
 }
 q.box(0,1.537,d/2-.056,w,.037,.061,steel,M.METAL)
 q.box(0,1.507,d/2-.091,w-.118,.013,.021,0xffebca,M.GLOW)
 glass(q,0,w-.099,1.027,1.53,d/2-.056,.117)
 const p=q.p.bind(q)
 q.b.quad(p(-w/2,1.537,d/2-.056),p(w/2,1.537,d/2-.056),p(w/2,1.589,-.193),p(-w/2,1.589,-.193),0x1a0000,78,[0,1,0],[0,0,1,1])
}
function stool(q){
 q.box(0,.737,0,.337,.034,.337,brick,M.METAL)
 q.box(0,.701,0,.292,.061,.296,0xa53d2e,M.METAL)
 for(let s of [-1,1]){
  for(let j of [-1,1])q.beam([s*.211,.025,j*.211],[s*.119,.694,j*.119],.036,.021,brick,M.METAL)
  q.box(.174*s,.278,0,.026,.036,.367,brick,M.METAL)
  q.box(0,.281,.174*s,.357,.041,.025,brick,M.METAL)
 }
}
function coldCase(f,l){
 const q=f.sub(0,0,pi/2)
 q.box(0,1.081,0,1.332,2.16,.694,iron,M.METAL)
 q.front(0,1.129,.349,1.212,1.658,0xe7e8dd,M.PLANK)
 q.box(0,2.004,.389,1.248,.211,.054,0xffe0af,M.GLOW)
 sign(q,0,2.002,.422,1.144,.123,'DRINKS',iron,'Narrow',710,14)
 for(let i=0;i<5;i++){
  const y=.31+.309*i
  q.box(0,y,.354,1.241,.042,.055,steel,M.METAL)
  q.box(0,y+.256,.348,1.231,.011,.011,0xfff2cf,M.GLOW)
  if(l===2)for(let j=0;j<9;j++){
   const x=.132*(j-4),c=[0xe6b826,0xa73627,0x7aa49d,0x558a54,0xe8dbba][(i+Math.floor(j/4))%5]
   q.pole(x,.343,y+.023,.159,.041,c,M.MATTE,.046,7)
   q.pole(x,.343,y+.181,.051,.045,white,M.MATTE,.02,7)
   q.pole(x,.343,y+.232,.019,.024,c,M.MATTE,.024,7)
   q.front(x,y+.11,.39,.066,.047,white)
  }
 }
 glass(q,0,1.284,.279,1.872,.421,.269)
 q.box(0,1.102,.451,.03,1.625,.048,iron,M.METAL)
}


function serviceWall(f,l){
 // White subway tile to the worktop, then a fine scallop mosaic
 // between the black surrounds of the backlit menu frames.
 const z=-6.828
 f.box(0,1.356,z,5.987,2.763,.092,0xeeefec,M.PLANK)
 const scales=pic('poke-tile',280,200,(p,w,h)=>{
  p.fillStyle='#f1f0ea';p.fillRect(0,0,w,h);p.strokeStyle='#c8c5bd';p.lineWidth=1.26
  for(let i=-1;i<=10;i++)for(let j=-1;j<=17;j++){
   p.beginPath();p.arc((i+(j%2)*.5)*28,j*12,14,pi,TAU);p.stroke()
  }
 })
 for(let i=-1;i<=1;i++){
  f.front(i*1.982,1.97,z+.054,1.982,1.491,white,M.SIGN,scales)
  const w=i===0?2.089:1.526
  const x=i===0?0:i*1.946
  for(let j of [-1,1]){
   f.box(x+w*.329*j,2.571,z+.119,.046,.406,.066,iron,M.METAL)
   f.box(x+w*.329*j,2.481,z+.208,.052,.051,.239,iron,M.METAL)
  }
  f.box(x,2.011,z+.265,w+.064,1.079,.107,iron,M.METAL)
  f.front(x,2.011,z+.324,w,1.008,white,M.LIT,panel(i+1))
 }
 f.box(0,.469,z+.423,5.971,.931,.761,foil,M.METAL)
 f.box(0,.972,z+.437,5.979,.084,.812,steel,M.CHROME)
 for(let i=-3;i<=3;i++){
  let x=i*.812
  f.box(x,.46,z+.808,.769,.743,.029,steel,M.METAL)
  f.box(x,.735,z+.856,.349,.025,.061,iron,M.METAL)
  if(i>0){
   f.pole(x,z+.482,1.023,.317,.266,white,M.PLANK,.278,14)
   f.pole(x,z+.482,1.341,.116,.284,steel,M.CHROME,.217,12)
   f.box(x,1.468,z+.482,.223,.038,.078,slate,M.METAL)
   f.box(x,1.211,z+.76,.158,.104,.048,iron,M.METAL)
  }else if(i<0)for(let j=0;j<4;j++){
   const b=x+(j-1.5)*.124
   f.pole(b,z+.454,1.018,.263,.049,[0xd59644,0x913423,0xdddbb3,0x774125][j],M.MATTE,.051,8)
   f.pole(b,z+.454,1.285,.052,.05,white,M.MATTE,.009,7)
  }
 }
}
function windowBar(q,l){
 q.box(0,1.063,.258,3.327,.057,.501,butcher,M.PLANK)
 for(let x of [-1.516,0,1.516]){
  q.box(x,.526,.28,.057,1.047,.047,iron,M.METAL)
  q.box(x,.191,.178,.057,.037,.275,iron,M.METAL)
 }
 if(l)for(let i=0;i<4;i++){
  const x=(i-1.5)*.793
  stool(q.sub(x,-.229,.143*Math.sin(i*7)))
  if(i===2){
   q.pole(x,.193,1.099,.149,.049,white,M.MATTE,.073,9)
   q.pole(x,.193,1.246,.017,.076,brick,M.MATTE,.074,9)
   q.pipe([x,1.255,.193],[x-.034,1.381,.203],.006,white,M.MATTE)
  }
 }
 q.box(-1.382,1.18,.297,.211,.174,.142,iron,M.METAL)
 q.front(-1.382,1.207,.376,.195,.079,white)
}
function pickup(q,l){
 const f=q.sub(0,0,-pi*.5)
 f.box(0,.435,0,2.278,.868,.466,0xb78456,M.PLANK)
 for(let i of [0,1]){
  const y=.885+i*.633
  f.box(0,y,0,2.315,.058,.505,butcher,M.PLANK)
  if(l)for(let j of [0,1,2]){
   const v=f.sub(-.711+j*.568,.019,(i-j)*.075,y)
   v.box(0,.184,0,.339,.312,.214,tint(0xc79959,1+.082*Math.sin(i+j)),M.MATTE)
   v.front(0,.198,.113,.165,.165,white,M.SIGN,roundel())
   v.ring(0,.334,.031,.083,.079,.009,steel,M.MATTE,12)
   v.box(.096,.268,.118,.082,.142,.008,white,M.MATTE)
  }
 }
 sign(f,0,2.172,-.208,1.563,.161,'ORDER PICKUP',iron,'Sans',620,9)
}
function register(q,l){
 for(let x of [-.78,-.533]){
  const n=x<-.6?8:11
  for(let i=0;i<n;i++)q.pole(x,-.184,1.03+i*.021,.084,.075,white,M.MATTE,.102,10)
 }
 tablet(q,.296,.071,1.031,l)
 q.box(.761,1.193,-.096,.201,.314,.173,slate,M.METAL)
 for(let i=-2;i<3;i++)q.pole(.752+i*.03,-.112,1.349,.179-.01*i,.011,0xe6d3a9,M.MATTE,.012,6)
 const bowl=q.sub(-.35,.138)
 bowl.pole(0,0,1.031,.096,.068,0xcfa670,M.MATTE,.127,13)
 bowl.pole(0,0,1.124,.009,.128,cream,M.MATTE,.127,13)
 const r=rng(712)
 for(let k=0;k<44;k++){
  const a=k*2.399,dist=.098*Math.sqrt(k/44)
  const t=bowl.sub(Math.cos(a)*dist,Math.sin(a)*dist,a)
  t.box(0,1.168-dist*.281,0,.027,.027,.026,r.pick([0xe77049,0xb23022,0x648132,0x517143,0xe2cd79,0xb1c563]),M.MATTE,31)
 }
}
const cream=0xf4e8d2
export function pokeStock(f,l){
 envelope(f,suite,0xb7aba0,0xf0eddf,0xdfdbd2,white,0x99948d)
 if(!l)return
 for(let j of [-2,-1,0,1,2])f.box(0,2.661,-3.668+j*1.397,5.984,.177,.134,white,M.PLANK)
 for(let x of [-2.127,0,2.127])tracklights(f.sub(x,-3.567,pi*.5),0,0,2.579,5.988,4,l,white)
 for(const [kind,x,z,w,d] of suite.pieces){
  const q=f.sub(x,z)
  switch(kind){
   case 'left':
    q.box(0,.53,.381,.703,1.052,.446,0xa16a43,M.PLANK)
    q.box(0,1.063,.38,.772,.055,.503,butcher,M.PLANK)
    stool(q.sub(0,-.184,-.091))
    break
   case 'bar':windowBar(q,l);break
   case 'drinks':coldCase(q,l);break
   case 'pickup':pickup(q,l);break
   case 'toppings':
   case 'register':{
    q.box(0,.492,0,w,.962,d,white,M.PLANK)
    q.box(0,.061,d*.5,w,.116,.022,steel,M.METAL)
    q.box(0,.998,.003,w,.061,d+.026,white,M.TRAVERTINE)
    if(kind==='toppings')toppings(q,w,d,l)
    else register(q,l)
    for(let i=0;i<3;i++){
     const y=.218+i*.294
     q.front(0,y+.142,d/2+.002,w,.005,0xbbaf9d)
     for(let j=0;j<Math.floor(w/.536);j++)q.front(-w/2+.548*j+(i%2?.267:.519),y,d/2+.003,.005,.291,0xbfb7ad)
    }
    break
   }
   case 'line':serviceWall(f,l);break
  }
 }
 const q=f.sub(2.947,-3.467,pi/2)
 q.front(0,1.709,0,.868,.868,white,M.SIGN,roundel())
}
