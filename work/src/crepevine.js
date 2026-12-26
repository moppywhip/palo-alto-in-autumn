// The narrow 1919 parcel, its on-street dining decks and two strips of
// sidewalk seating. The two decks fit on either side of the surveyed
// plane tree. Placement, passengers and collisions all use the same layout.
import {Frame} from './mesh.js'
import {pi,TAU,sin,cos,min,max,abs,tint,rng,M,round} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {iron,silver,paper,shell,reveal,pane} from './millwork.js'
import {glazing,glass,entry,counter,tracklights,tablet} from './display.js'
import {bush,tuft} from './garden.js'

const gold=0xb29257,cream=0xe6ccab,beige=0xd6b598,coffee=0x4a352b,black=0x24232a
const reed=0xc79561,toffee=0x956144,terracotta=0xcf6639,pine=0x356141,stone=0x918075
const pewter=0x636163,lime=0xe2d3bc,cherry=0x76412c
const fd=11.43,W=7.66,Z=-6.493,F=.154,base=294.15
export const panels=[[290.963,296.66],[299.279,305.161]]
const C=W*.5,deckDepth=2.073
const front=(b,y=0)=>new Frame(b,base,-fd,0,y)
const vine=b=>front(b,F)
function tabletop(q,l,j=0){
 const a=rng(j*307+1051),h=.751
 q.box(0,h-.021,0,.704,.052,.642,0x746863,M.STONE)
 q.box(0,h+.011,0,.693,.017,.634,0xbab0a1,M.STONE)
 q.pole(0,0,.037,.683,.055,black,M.METAL,.061,8)
 if(!l)return
 q.pole(0,0,0,.043,.258,iron,M.METAL,.241,11)
 // Rattan tray, napkins, salt & pepper, Cholula and ketchup.
 let v=q.sub(a.b(-.062,.06),-.195,a.b(-.102,.203),h+.024)
 v.box(0,.018,0,.273,.046,.133,coffee,M.PLANK)
 for(let [x,w,H,c,k] of [[-.1,.021,.093,paper,0],[-.058,.021,.088,0x635447,0],[.011,.031,.139,0x952f18,1],[.087,.038,.146,0xb62e22,2]]){
  v.pole(x,.004,.023,H,w,c,M.MATTE,w*.937,9)
  v.pole(x,.004,.023+H,.028,w*.94,c,M.MATTE,w*(k===1?.427:.75),9)
  v.pole(x,.004,.051+H,k===1?.024:.019,w*(k===1?.468:.872),k===1?gold:k===2?paper:silver,M.METAL)
  if(k)v.pole(x,.004,.058,.046,w*1.044,0xffdf99,M.STONE)
 }
 v.box(0,.059,-.049,.155,.083,.059,cream,M.PLANK)
 for(let k=0;k<5;k++)v.box(0,.084,-.067+k*.008,.142,.086+a.b(0,.037),.006,paper,M.STONE)
 if(l===1)return
 for(let d of [-1,1]){
  const p=q.sub(d*.185,.077,d*pi/2,h+.022)
  if((j+2*d)%5===0)continue
  p.pole(0,0,.003,.018,.105,0xbbb7ac,M.STONE,.118,14)
  p.pole(0,0,.016,.013,.114,paper,M.STONE,.133,14)
  p.pole(0,0,.034,.021,.086,a.pick([0xb77938,0xcf9343,0xa88159]),M.STONE,.092,11)
  for(let i=0;i<6;i++)p.ball(a.b(-.063,.061),.054,a.b(-.067,.04),.024,a.pick([0xae4230,0x943929,0xffbe55,0x76a949]),M.GRASS,.014,.018,5)
  p.box(-.194,0,.019,.073,.005,.172,0xe6dace)
  p.box(-.194,.008,.022,.011,.006,.153,silver,M.CHROME)
  p.pole(.194,.08,.004,.095,.039,cream,M.STONE,.044,9)
  p.pole(.194,.08,.1,.001,.037,coffee,M.STONE)
  p.ring(.237,.052,.082,.018,.024,.007,cream,M.STONE,9,-pi*.5,pi*.5)
 }
}
const wicker=()=>pic('367 herringbone cafe weave',110,110,(g,w,h)=>{
 g.fillStyle='#373538';g.fillRect(0,0,w,h)
 for(let i=0;i<22;i++)for(let j=-2;j<22;j++){
  const step=i%8>3?1:-1
  g.fillStyle=((j+2*(i%2)+i)%4===0||((j+2*(i%2)+i)%4===1))?'#e7d3b6':'#837873'
  if(step>0)g.fillRect(i*5,j*5,4,4.5)
  else g.fillRect(i*5+1,j*5+1,4,4)
 }
})
// Tubular frame, curved woven cane and looped arms. +Z faces the table.
function bistro(q,l){
 if(!l)return
 q.box(0,.423,0,.413,.067,.418,coffee,M.PLANK)
 q.flat(0,.464,0,.401,.405,paper,M.SIGN,wicker())
 const N=l===1?6:14,[u,v,U,V]=wicker()
 const weave=i=>[u+(U-u)*i/N,v,u+(U-u)*(i+1)/N,V]
 const p=(j,y=0)=>{
  const a=pi*(j/N-.5)
  return [.207*sin(a),.427+y*(.327+.142*cos(a)),-.104-.132*cos(a)-.038*y]
 }
 for(let j=0;j<N;j++){
  const A=p(j),B=p(j+1),T=p(j,1),U=p(j+1,1)
  q.pipe(T,U,.017,black,M.METAL,.018,6)
  // Both sides are independently wound for the street and sidewalk.
  q.b.quad(q.p(...A),q.p(...B),q.p(...U),q.p(...T),paper,M.SIGN,null,weave(j))
  q.b.quad(q.p(...B),q.p(...A),q.p(...T),q.p(...U),cream,M.SIGN,null,weave(N-1-j))
 }
 for(let s of [-1,1]){
  for(let d of [-1,1])q.pipe([s*.207,.014,d*.211],[s*.189,.43,d*.15],.014,black,M.METAL,.019,6)
  const r=q.sub(s*.206,0)
  r.pipe([0,.411,-.105],[0,.754,-.142],.016,black,M.METAL)
  if(l===1)continue
  r.pipe([0,.409,.152],[0,.628,.155],.016,black,M.METAL)
  r.pipe([0,.63,.153],[0,.671,-.127],.021,reed,M.PLANK)
 }
 q.pipe([-.181,.199,-.068],[.181,.199,-.068],.013,black,M.METAL)
}
export function deckSeats(b,table,seat){
 for(let [i,[L,H]]of panels.entries()){
  for(let k=0;k<3;k++){
   let j=3*i+k
   const q=new Frame(b,L+.979+k*((H-L-1.957)/2),Z+.15,0,F)
   table?.(q,j)
   for(let d of [-1,1])seat?.(q.sub(d*.608,0,pi*.5*d+sin(j*671+d)*.069),j,d)
  }
 }
 // At the shop, leave the central door, the sidewalk and the tree clear.
 for(let i of [0,1]){
  const q=vine(b).sub(i?6.188:1.498,.517)
  table?.(q,6+i)
  for(let d of [-1,1])seat?.(q.sub(d*.628,0,d*pi*.5),6+i,d)
 }
}
export function cafeBarriers(g){
 for(let [x,X] of panels)g.rect(new Frame(null,(x+X)/2,Z),0,0,X-x,deckDepth,.083)
 for(let u of [1.498,6.188])g.rect(vine(null),u,.469,1.924,.937,.027)
}


// Outdoor dining structure. Keep the gaps on the curb side open for
// service, with the thin black rail facing the roadway.
function planters(f,l,w,index){
 let R=rng(1548+index)
 let q=f.sub(index?w*.5-.326:-w*.5+.329,-.71)
 q.box(0,.27,0,.512,.538,.366,0x725443,M.PLANK)
 for(let y of [.147,.282,.416,.55])q.box(0,y,.019,.533,.014,.398,0x3f3831,M.METAL)
 for(let i=0;i<4;i++){
  let x=R.b(-.15,.15),z=R.b(-.116,.116)
  q.pole(x,z,.462,1.061,.021,toffee,M.PLANK,.009,6)
  bush(q,x,.913,z,.276,R.b(.615,.965),R.pick([0x566e34,0x496331,0x808c53]),R,l)
 }
}
function pergola(f,w,l,index){
 let n=4,d=deckDepth/2,rail=0x303136
 const wood=0xa6684c,timber=0x905639,cedar=0xbe7954
 f.box(0,-F/2+.008,0,w,F-.008,2*d,0x5d524c,M.PLANK)
 f.box(0,.128,d-.059,w,.248,.12,0x4a4039,M.PLANK)
 f.box(0,2.583,0,w+.108,.056,2*d+.038,0xd4c6b2,M.METAL)
 f.box(0,2.543,0,w+.126,.067,2*d+.071,0x948777,M.METAL)
 for(let s of [-1,1]){
  f.box(0,2.399,s*(d-.089),w+.048,.228,.146,wood,M.PLANK)
  f.box(0,2.483,s*(d-.098),w+.146,.028,.201,cedar,M.PLANK)
  f.box(0,2.596,s*d,w+.152,.069,.068,0xeae6d9,M.METAL)
  f.box(s*(w*.5-.055),2.407,0,.132,.188,2*d,timber,M.PLANK)
  f.box(s*(w*.5-.054),.608,0,.062,1.192,2*d-.159,rail,M.METAL)
 }
 for(let j=0;j<n;j++){
  let x=(w-.147)*(j/(n-1)-.5)
  f.box(x,2.369,0,.132,.167,2*d-.038,timber,M.PLANK)
  for(let s of [-1,1]){
   let z=s*(d-.085)
   f.box(x,1.148,z,.103,2.297,.103,wood,M.PLANK)
   f.box(x,.136,z,.142,.236,.138,0x4f4742,M.METAL)
   if(!l)continue
   f.box(x,2.396,s*(d-.004),.099,.238,.016,0x9a9485,M.METAL)
   for(let a of [-1,1]){
    if(j===0&&a===-1||j===n-1&&a===1)continue
    f.beam([x,1.961,z],[x+.384*a,2.301,z],.079,.076,timber,M.PLANK)
   }
   if(l===2){
    f.box(x,2.006,z,.131,.041,.137,0xa6937a,M.METAL)
    for(let y of [2.34,2.439])f.disk(x,y,s*d+.012,.012,.012,0x3a3633,M.METAL,7)
   }
  }
 }
 for(let y of [.269,1.042])f.box(0,y,d-.065,w,.043,.047,rail,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  let x=s*w*.5
  // Reflective end markers and folded metal caps.
  f.pole(x,d+.081,.031,1.139,.041,0xe9e4d7,M.METAL,.049,7)
  for(let i=0;i<3;i++)f.pole(x,d+.081,.83+.117*i,.05,.054,0xababa8,M.METAL,.054,7)
  for(let i=0;i<8;i++)f.box(x,.151*i+.065,-.01,.093,.141,1.944,tint(0xb8895f,.842+sin(i)*.063),M.PLANK)
  f.box(x,1.198,0,.126,.044,2*d-.08,wood,M.PLANK)
 }
 let nrail=round(w/.127)
 for(let j=0;j<nrail;j++)f.box(w*((j+.5)/nrail-.5),.628,d-.073,.022,.813,.026,rail,M.METAL)
 for(let i=0;i<16;i++)f.flat(0,.009,-d+.068+.129*i,w-.028,.005,0x4c423c,M.STONE)
 for(let j=0;j<9;j++){
  let x=w*((j+.5)/9-.5)
  f.box(x,2.464,0,.078,.145,2*d,wood,M.PLANK)
  for(let z of [-d,d]){
   f.pole(x,z,2.31,.202,.011,rail,M.METAL,.012,5)
   f.ball(x,2.289,z,.029,0xffcf76,M.GLOW,.041,.031,7)
  }
 }
 if(l===2){
  for(let i=0;i<62;i++){
   let z=-d+(i+.5)*2*d/62
   f.box(0,2.624,z,w+.121,.031,.013,0xafa696,M.METAL,29)
  }
  // Short hanging wisteria strands along the sidewalk edge of the canopy.
  const r=rng(36717+index)
  for(let x=-(w/2)+.14;x<w/2-.127;x+=r.b(.14,.391)){
   const z=-.94+r.b(-.032,.098),m=r.b(.163,.442)
   f.pipe([x,2.38,z],[x-.061,2.241-m,z+.038],.007,0x5f7936,M.PLANK,.004,4)
   const tone=r.pick([0xf3e8cf,0xf7e6ec,0xf3e0ca,0xb6bc83])
   for(let i=0;i<16;i++){
    let v=i/16,t=i*2.39,k=.013+.028*(1-v)
    let X=x-.058*v,Y=2.283-v*m,Z=z+.026*v
    let bud=f.sub(X,Z,t,Y)
    const pt=(a,y,u)=>bud.p(k*a,y*k,k*u)
    let c=i<3?0x788c54:tint(tone,r.b(.82,1.093))
    f.b.quad(pt(.02,.1,0),pt(.954,.01,-.69),pt(1.344,-.836,.073),pt(.954,-.016,.748),c,M.STUCCO)
    for(let s of [-1,1]){
     let a=pt(.79,-.205,.11*s),b=pt(.823,-1.27,.519*s),d=pt(.356,-1.021,.077*s)
     f.b.tri(a,b,d,tint(c,.99),M.STUCCO)
     f.b.tri(d,b,a,tint(c,.773),M.STUCCO)
    }
   }
  }
 }
 planters(f,l,w,index)
}


// Oversized menu panels with chalked dividers, patterned after the
// counter service boards. Prices omitted so these can stay legible.
function chalk(j){
 return pic('367 counters '+j,305,342,(g,w,h)=>{
  g.fillStyle='#272f28';g.fillRect(0,0,w,h)
  const t=(s,y,d,c='#fffedb')=>textFit(g,s,152,y,267,d,'Narrow',560,c,3)
  let rows=[
   ['SAVORY CREPES','Santa Fe','California','San Francisco','Tuscany','Greek','Florentine','Pesto'],
   ['EGGS & MORE','Country scramble','California','French toast','Eggs Benedict','Veggie omelet','Bagel & lox','Pancakes'],
   ['SWEET CREPES','The Sunset','Nutella','Tri-Berry','Jamaican','The Riviera','Strawberry','Santas Favorite'],
   ['SANDWICHES','Turkey Club','Chicken','Grilled Cheese','Salmon','Tuna Melt','B.L.T.','Veggie']
  ][j]
  t(rows[0],37,32,['#fac69d','#f2ec92','#efb3b5','#a7debb'][j])
  for(let i=0;i<7;i++)t(rows[1+i],78+i*38,20)
  g.strokeStyle='#d6d892';g.lineWidth=2
  g.strokeRect(7,7,w-14,h-14);g.fillStyle='#e7ebc1';g.fillRect(19,58,w-38,2)
 })
}
function kitchen(q,l){
 q.box(C,.082,-14.859,W-.072,.158,29.682,0x8f6849,M.PLANK)
 q.box(C,4.276,-14.872,W-.088,.293,29.676,coffee,M.PLANK)
 for(let s of [-1,1])q.box(C+s*(C-.071),2.111,-14.864,.082,4.184,29.648,0xba9163,M.STUCCO)
 q.box(C,2.155,-21.438,W-.2,4.286,.175,0x7d3b2c,M.STUCCO)
 if(!l)return
 let v=q.sub(3.343,-7.371)
 counter(v,5.221,1.113,.873,0xbb8753,0x9a6947,M.PLANK)
 for(let j=0;j<26;j++)v.box(-2.42+.194*j,.641,.438,.048,.879,.029,cherry,M.PLANK)
 v.box(.019,1.484,-.26,1.939,.724,.49,pewter,M.METAL)
 for(let s of [-1,1])v.pole(.19+s*.797,-.271,1.806,.152,.101,iron,M.CHROME)
 tablet(v,-1.878,.041,1.112,l)
 v.box(0,2.155,-3.341,5.66,4.31,.129,0xd6b47f,M.BRICK)
 for(let j=0;j<4;j++){
  let x=-2.064+1.361*j
  v.box(x,2.712,-2.803,1.371,1.672,.146,coffee,M.PLANK)
  v.front(x,2.71,-2.714,1.292,1.533,paper,M.SIGN,chalk(j))
  for(let s of [-1,1])v.pole(x+.571*s,-2.803,3.381,.783,.012,iron,M.METAL)
 }
 for(let j=0;j<5;j++){
  let z=-1.94-j*3.647
  q.box(C,3.964,z,W-.111,.347,.143,0x633c24,M.PLANK)
  if(j%2===1)tracklights(q,C,z+.084,3.769,6.482,6,l)
  for(let x of [1.513,3.762,6.182]){
   q.pole(x,z,2.759,1.097,.013,iron,M.METAL)
   q.pole(x,z,2.613,.239,.218,0xcc7a38,M.PLANK,.079,11)
   q.pole(x,z,2.6,.025,.218,0xffda81,M.GLOW,.218,11)
   q.ball(x,2.597,z,.064,0xfbd579,M.GLOW)
  }
 }
 // Narrow rows of tables behind the bronze folding doors.
 insideSeats(q.b,(t,k)=>tabletop(t,l,k+8),t=>bistro(t,l))
 for(let j=0;j<13;j++){
  q.box(7.49,1.371,-.433-j*.474,.124,1.526,.422,0x743f29,M.PLANK)
  q.sub(7.411,-.469-j*.474,pi/2).front(0,1.384,.001,.367,1.115,j%2?0xcda15a:0xac7343,M.PLANK)
 }
 let R=rng(367)
 for(let x of [2.291,5.406]){
  q.pole(x,-.482,.139,.478,.142,terracotta,M.STONE,.212,12)
  q.pole(x,-.482,.593,.064,.224,0xbd6832,M.STONE,.226,12)
  bush(q,x,.563,-.482,.376,1.149,x<4?0x426533:0x68742d,R,l)
 }
}
export function insideSeats(b,table,seat){
 for(let x of [1.043,6.529])for(let j=0;j<(x>4?4:3);j++){
  const q=vine(b).sub(x,-1.073-1.824*j,pi*.5)
  const i=(x<4?0:3)+j
  table?.(q,i)
  for(let d of [1,-1])seat?.(q.sub(d*.577,0,d*pi*.5),i,d)
 }
}


function letters(f,l){
 const uv=pic('367 caps',574,91,(g,w,h)=>textFit(g,'CREPEVINE',w/2,h/2,w-19,81,'Fraunces',653,'#fff',6))
 for(let j=0;j<(l===2?7:1);j++)f.front(C,4.979,.033+j*.016,3.441,.543,j===6?iron:coffee,M.SIGN,uv)
}
function face(f,l){
 const a=.794,w=W-2*a,t=4.354
 f.front(C,(6.582+t)/2,0,W,6.582-t,0xe3c5a6,M.BRICK)
 f.box(C,6.573,0,W,.113,.284,coffee,M.METAL)
 f.box(C,6.229,.025,W,.294,.117,0xd4b797,M.BRICK)
 f.box(C,6.077,.059,W,.031,.189,0xba9c82,M.STONE)
 for(let s of [-1,1]){
  const x=C+s*(W-a)/2
  f.box(x,2.177,-.131,a,t,.292,0xe2c4a3,M.BRICK)
  f.box(x,.473,-.114,a,.938,.283,0x514747,M.STONE)
  if(!l)continue
  f.box(x,2.602,.063,.199,.975,.106,black,M.METAL)
  f.box(x,2.633,.142,.17,.732,.079,0xd12019,M.METAL)
 }
 let q=reveal(f,C,w,.152,t,.201,0x725849,M.PLANK)
 glazing(q,0,w,3.121,t-.016,3,toffee,l,.013,0,.131,.682)
 q.box(0,3.061,.017,w,.253,.224,0xb78b59,M.PLANK)
 for(let s of [-1,1]){
  let x=s*w/3
  glazing(q,x,w/3-.062,.203,2.98,2,toffee,l,.018,0,.112,.448)
  q.box(x,.341,.028,w/3,.367,.141,0x844c28,M.PLANK)
  q.box(x,.533,.11,w/3,.042,.094,0xc19d67,M.PLANK)
 }
 entry(q,0,0,w/3-.031,2.978,toffee,l,'367',true,2.491,.165,true)
 q.box(0,.139,.101,w,.049,.254,stone,M.STONE)
 if(l===2){
  for(let j=0;j<18;j++){
   q.pole(-2.972+.349*j,.202,4.223,.081,.024,iron,M.METAL)
   q.ball(-2.972+.349*j,4.193,.202,.032,0xffcf6a,M.GLOW,.036,.031,6)
  }
 }
 letters(f,l)
}
export function crepevine(b,r,l){
 const q=front(b)
 shell(b,r,l,0xdbc4ac,M.BRICK,'N')
 face(q,l)
 kitchen(q,l)
 panels.forEach(([x,X],i)=>pergola(new Frame(b,(x+X)/2,Z,0,F),X-x,l,i))
 deckSeats(b,(q,k)=>tabletop(q,l,k),t=>bistro(t,l))
}

