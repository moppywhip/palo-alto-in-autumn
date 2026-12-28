// North on Emerson. Two different cross sections shown in the county scan.
// For evidence and approximations see references/lincoln.md.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash,lathe,spindles,stairs} from './carpentry.js'
import {transomDoor,sconce,downspout} from './woodwork.js'
import {shell,clipped,cedarFence} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {roof} from './roof.js'
import {bush,greens,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {sign} from './atlas.js'

const ivory=0xede3c9,cream=0xd8c7a9,clay=0x875c46,ash=0x857668
const glass=0x899d9c,slate=0x645c58,shade=0x352e2a
const sage=0x62746a,teal=0x2b4945,cedar=0x814b36,ochre=0xbf8649,umber=0x654330
const trim=(f,x,y,z,w,h,d,c=ivory)=>f.box(x,y,z,w,h,d,c,M.PLANK)

export const emersonCottages={50531:gable27,50533:diamonds35}
export function emersonLawns(data){
 if(!data.shrub)return
 const a=[]
 for(let i=0;i<data.shrub.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  if(x>9.055&&x<41.077&&z>765.779&&z<796.124)continue
  a.push(...data.shrub.slice(i,i+3))
 }
 data.shrub=a
}

// The fascia turns the corner at the small pediments. Four narrow
// courses catch a shadow beneath the projecting top moulding.
function eaves(f,y,w,l,paint=ivory,teeth=false){
 trim(f,0,y,.081,w,.142,.177,paint)
 if(!l)return
 trim(f,0,y+.076,.142,w+.16,.047,.233,paint)
 trim(f,0,y-.083,.074,w+.019,.044,.145,tint(paint,.796))
 trim(f,0,y-.135,.036,w-.119,.042,.106,paint)
 if(l===2&&teeth){
  const n=Math.round(w/.151)
  for(let i=0;i<n;i++)trim(f,w*((i+.5)/n-.5),y-.081,.163,.062,.079,.066,paint)
 }
}
function rake(f,y,w,h,z,l,paint=ivory){
 const x=w*.5
 for(let s of [-1,1]){
  f.beam([0,y,z],[s*x,y-h,z],.13,.177,paint,M.PLANK)
  if(!l)continue
  f.beam([0,y+.082,z+.036],[s*x,y-h+.082,z+.036],.049,.22,tint(paint,1.105),M.PLANK)
  f.beam([0,y-.11,z+.016],[s*(x-.193),y-h+h*.193/x-.11,z+.016],.046,.122,tint(paint,.864),M.PLANK)
 }
}
function shadeSash(f,x,y,w,h,n,panes,l,paint=ivory,z=.018){
 const q=f.sub(x,z,0,y)
 sash(q,0,0,0,w,h,n,paint,l,panes,glass)
 if(!l)return
 trim(q,0,h*.5+.145,.094,w+.34,.057,.199,paint)
 trim(q,0,-h*.5-.151,.061,w+.082,.089,.107,paint)
 for(let s of [-1,1])trim(q,s*(w*.5+.08),.028,.032,.053,h+.194,.059,tint(paint,.862))
}
function postCap(f,x,z,y,w,c){
 for(let [j,H,W]of [[0,.081,0],[.059,.034,.073],[.089,.025,.122]])
  trim(f,x,y+j,z,w+W,H,w+W,c)
}
function brass(q,x,y,z,label){
 trim(q,x,y,z,.39,.152,.041,teal)
 sign(q,x,y,z+.024,.314,.108,label,0xf9db9d,'Serif',640,5)
 for(let i of [-1,1])q.ball(x+i*.172,y,z+.027,.009,ochre,M.METAL,.009,.009,5)
}
function foundation(f,w,h,l){
 f.box(0,(h+.078)*.5,.005,w,h-.078,.083,clay,M.BRICK)
 trim(f,0,h-.05,.06,w+.08,.111,.154,cream)
 if(l)for(let x=-w/2+.454;x<w/2-.29;x+=1.098){
  f.front(x,.292,.053,.361,.166,shade,M.IRON)
  for(let j=0;j<4;j++)trim(f,x,.229+.042*j,.066,.368,.019,.037,ash)
 }
}

function gable27(b,row,l,nav){
 const f=new Frame(b),q=f.sub(21.432,771.136,pi/2),top=.653
 garden27(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1027rear'][0],.107)
  nav.rect(q,0,1.021,8.083,2.095,.062)
  nav.rect(q,-1.943,2.528,2.177,1.059,.054)
  return
 }
 const [,south,back,,,north]=shell(b,50531,l,sage,ivory,slate,top,M.CLAP)
 const [,side,r]=shell(b,'1027rear',l,sage,cream,slate,.52,M.CLAP)
 // The back addition has a flat lintel and shorter sashes.
 shadeSash(side,0,1.924,1.381,1.113,2,3,l)
 shadeSash(r,-1.749,1.83,1.612,1.338,2,1,l)
 shadeSash(back,.263,4.817,1.742,1.044,2,3,l)
 for(let [g,idx]of [[south,1],[north,-1]]){
  for(let x of [-1.994,1.277])shadeSash(g,x,2.106,1.497,1.485,2,1,l)
  shadeSash(g,idx<0?.985:-.39,5.085,1.322,1.387,2,3,l)
  eaves(g,3.353,idx<0?7.395:9.446,l,ivory)
 }
 // The west gable sits above a shallower full-width skirt. The two
 // lower posts flank the steps and have their own short turned shafts.
 foundation(q.sub(0,1.926),7.97,top,l)
 trim(q,0,top-.059,1.02,8.118,.121,2.079,0x8e644c)
 trim(q,0,2.976,.939,8.014,.055,1.941,0xc7c8af)
 eaves(q.sub(0,1.853),2.781,8.131,l)
 for(let s of [-1,1]){
  trim(q,3.934*s,2.746,1.023,.184,.204,1.974)
  spindles(q.sub(s*3.892,.914,pi/2),0,0,top,1.64,.799,ivory,l,false)
  downspout(q,s*3.976,1.975,2.861,0x9eab98,l)
 }
 const posts=[-3.867,-3.047,-.841,1.429,3.858]
 for(let [i,x]of posts.entries()){
  let landing=i===1||i===2,H=landing?1.107:top
  if(landing){
   q.box(x,.826,1.823,.346,.546,.341,clay,M.BRICK)
   postCap(q,x,1.823,1.042,.346,ivory)
  }
  lathe(q,x,1.823,H,2.703-H,.118,ivory,l,true)
  if(i&&i!==2){
   const left=posts[i-1]
   spindles(q,(left+x)/2,1.821,top,x-left-.214,.798,ivory,l,false)
  }
 }
 stairs(q.sub(-1.944,2.039),1.888,top,l,cream,true,.323,0xa6927d)
 transomDoor(q.sub(-1.95,0),.018,top,0x924b32,ivory,l,3)
 for(let x of [-3.178,-.704])sconce(q,x,2.011,.112,l)
 if(l)brass(q,-1.949,2.779,2.112,'1027')
 shadeSash(q,1.582,1.973,2.817,1.632,3,2,l)
 // The gable face runs on the steep clipping plane of the roof, a
 // third of a metre in front of the wall at the first storey. Return
 // the sill, shutters and attic vent all the way into that plane.
 const loft=f.sub(20.986,771.141,pi/2)
 eaves(loft,4.054,5.879,l,ivory,true)
 trim(loft,0,5.098,-.131,2.161,1.745,.27,ivory)
 shadeSash(loft,0,5.125,1.981,1.534,2,3,l)
 for(let s of [-1,1]){
  let g=loft.sub(s*1.321,.046)
  trim(g,0,5.082,-.085,.394,1.697,.344,teal)
  if(l>1)for(let j=0;j<23;j++)trim(g,0,4.326+.068*j,.094,.298,.028,.052,tint(teal,1.239))
 }
 rake(loft,7.826,6.245,3.788,.038,l)
 if(l){
  trim(loft,0,6.657,-.094,.565,.586,.36)
  loft.front(0,6.653,.105,.438,.449,teal,M.PLANK)
  for(let j=0;j<7;j++)trim(loft,0,6.486+j*.054,.13,.408,.021,.079,sage)
 }
 for(let s of [-1,1])trim(q,s*3.937,1.743,.069,.108,2.141,.111,cream)
}


function diamond(f,y,r,l){
 const q=f.sub(0,.069,0,y),p=i=>[[0,r,0],[r,0,0],[0,-r,0],[-r,0,0]][i%4]
 q.b.quad(...[0,1,2,3].map(i=>q.p(...p(i))),0x769093,M.GLASS,[-q.v,0,q.u])
 for(let i=0;i<4;i++){
  q.beam(p(i),p(i+1),.091,.147,ivory,M.PLANK)
  if(l)q.sub(0,.056).beam(p(i),p(i+1),.042,.086,cream,M.PLANK)
 }
 if(l>1)for(let i of [-1,1]){
  for(let j=1;j<=3;j++){
   const d=r*j/4
   q.beam([i*d,r-d,.041],[-i*(r-d),-d,.041],.013,.02,ivory,M.PLANK)
  }
 }
}
function sideGable(g,i,l){
 const y=i?5.389:5.43
 coursing(g,3.922,.614,3.55,umber,l)
 shadeSash(g,0,2.094,2.441,1.727,3,2,l)
 for(let x of [-1.915,1.915]){
  trim(g,x,2.048,.079,.119,2.807,.168,ivory)
  if(l){
   trim(g,x,3.361,.108,.246,.122,.206,cream)
   trim(g,x,3.422,.127,.301,.054,.248,ivory)
  }
 }
 eaves(g,3.569,4.469,l,ivory,true)
 coursing(g,3.953,3.695,y-.046,umber,l,.749)
 rake(g,y,4.739,1.767,.453,l)
 diamond(g,4.238,.372,l)
 downspout(g,i?2.018:-2.008,.268,3.622,0xb8ac91,l)
}
function diamonds35(b,row,l,nav){
 const f=new Frame(b),q=f.sub(21.224,787.511,pi/2),top=.737
 garden35(f,l,nav)
 if(nav){
  for(let j of [0,1])nav.poly(lincolnRoofs['1035front'+j][0],.124)
  nav.rect(q,0,.941,5.089,1.943,.037)
  nav.rect(q,0,2.534,2.439,1.261,.04)
  return
 }
 const [,s,back,,,n]=shell(b,50533,l,cedar,ivory,slate,.541)
 for(let i of [0,1]){
  const [g,right,,left]=shell(b,'1035front'+i,l,cedar,ivory,slate,.596)
  sideGable(g,i,l)
  let wing=i?right:left
  shadeSash(wing,0,2.207,.714,1.538,1,2,l,cream)
 }
 // Two changes in pitch above the entry connect the pediments.
 roof(b,{9:[0],10:lincolnRoofs['1035entry'][1]},l,{color:cedar,side:M.SHAKE,trim:ivory,shingles:slate,finish:M.ROOF})
 foundation(q.sub(0,1.759),5.141,top,l)
 trim(q,0,top-.051,.921,5.372,.11,1.891,0x9a745d)
 trim(q,0,2.972,.865,5.105,.087,1.847,cream)
 eaves(q.sub(0,1.614),2.946,5.387,l,ivory,true)
 for(let s of [-1,1]){
  for(let x of [1.348,2.046])lathe(q,s*x,1.641,top,2.157,.145,ivory,l)
  spindles(q,s*1.706,1.636,top,.463,.802,ivory,l,false)
  shadeSash(q,s*1.696,1.925,.789,1.634,1,2,l)
  trim(q,s*.962,1.841,.068,.111,2.193,.169)
  if(l)sconce(q,s*.977,2.351,.151,l)
 }
 stairs(q.sub(0,1.848),2.208,top,l,ivory,true,.319,0xab9079)
 transomDoor(q,.038,.711,0x763b2a,ivory,l,4)
 if(l){
  trim(q,0,2.918,1.94,.424,.214,.18,ivory)
  brass(q,0,2.895,2.038,'1035')
 }
 eaves(q,4.644,9.043,l,ivory,true)
 for(let x of [-1.191,1.191])shadeSash(q,x,5.595,1.81,1.426,2,2,l)
 eaves(q,6.594,5.192,l,ivory)
 coursing(q,5.299,6.704,8.629,umber,l,.748)
 diamond(q,7.255,.42,l)
 rake(q,8.625,9.049,3.371,.463,l)
 shadeSash(back,-1.956,1.946,1.295,1.404,2,1,l)
 shadeSash(back,3.768,2.241,2.066,1.19,2,1,l)
 shadeSash(back,.095,5.499,1.794,1.549,2,3,l)
 for(let [g,dir]of [[s,1],[n,-1]]){
  let x=dir*(g.x-25.034)
  for(let a of [-1.928,1.621])shadeSash(g,x+a,2.147,1.346,1.452,2,3,l)
  shadeSash(g,x,4.888,1.616,1.201,2,1,l)
  let d=g.sub(x,0)
  eaves(d,3.622,6.468,l,ivory)
  rake(d,6.813,6.502,3.062,.463,l)
  diamond(d,5.886,.259,l)
 }
 shadeSash(n,-4.894,2.144,1.643,1.532,2,2,l)
}

function walk(f,x,X,z,w,l,stone,band){
 const k=Math.round((X-x)/.78),r=rng(x+X+z)
 f.flat((x+X)/2,.122,z,X-x,w,band,M.BRICKWALK)
 if(l)for(let j=0;j<k;j++){
  f.flat(x+(X-x)*(j+.5)/k,.128,z,(X-x)/k-.016,w-.187,tint(stone,r.b(.926,1.064)),M.SLATE)
 }
}
// The pale rectangular walk, run of dividers and three garden boxes
// occupy the strip to the right of the front lawn in the county aerial.
function garden27(f,l,nav){
 cedarFence(f.sub(31.207,765.814),19.553,1.747,l,nav,0x855942)
 cedarFence(f.sub(40.832,771.864,pi/2),12.085,1.813,l,nav)
 clipped(f,l,nav,[[9.46,766.2,18.743,766.2,1.274,.773],[18.549,766.2,26.18,766.231,1.633,.703],
  [10.427,777.046,18.824,776.944,.768,.741,0x637032],[25.27,777.799,40.825,777.683,1.923,1.073]])
 for(let i=0;i<3;i++){
  let q=f.sub(11.499+i*2.405,775.545,-.034)
  if(nav){nav.rect(q,0,0,1.969,1.473,.035);continue}
  q.box(0,.237,0,1.935,.238,1.498,0x927259,M.PLANK)
  q.flat(0,.36,0,1.747,1.359,0x61432a,M.SOIL)
  if(l){
   const r=rng(8029+i)
   for(let s of [-1,1]){
    trim(q,0,.367,s*.712,2.01,.071,.109,0xb48659)
    trim(q,s*.952,.369,0,.111,.073,1.425,0xaf855b)
   }
   for(let a=0;a<12;a++){
    let X=-(1.365/2)+.458*(a%4),z=(Math.floor(a/4)-1)*.448
    if(i===0&&a%3===0)tuft(q,X,.381,z,.187,.335,0x587a40,r)
    else strapLeaves(q,X,.361,z,.167,r.b(.186,.348),r.pick(greens),r)
   }
   for(let s of [-1,1])trim(q,.662*s,.839,.537,.04,.983,.052,ochre)
   trim(q,0,1.276,.527,1.435,.049,.047,ochre)
   if(l===2)for(let i=-2;i<=2;i++)trim(q,i*.21,.813,.516,.009,.92,.01,cream)
  }
 }
 if(nav)return
 walk(f,8.914,18.431,769.189,1.729,l,0xc3aa88,0x9b6b51)
 walk(f,9.058,18.764,773.941,.643,l,0xb89e81,0x887057)
 f.flat(18.377,.134,773.212,1.674,6.302,0xbca684,M.SLATE)
 let r=rng(2401)
 for(let i=0;i<12;i++)bush(f,19.109,.118,770.79+i*.365,.289,r.b(.376,.822),r.pick(greens),r,l)
 for(let i=0;i<10;i++)bush(f,17.347+i*.544,.121,767.122,.587,r.b(.591,1.182),r.pick(greens),r,l)
 if(l===2)for(let i=0;i<36;i++)tuft(f,r.b(9.346,16.764),.127,r.b(766.552,767.282),.147,r.b(.256,.613),r.pick(greens),r)
}
function garden35(f,l,nav){
 cedarFence(f.sub(30.66,796.09),20.136,1.627,l,nav,0x956846)
 cedarFence(f.sub(40.841,787.071,pi/2),18.117,1.773,l,nav)
 clipped(f,l,nav,[[17.139,779.602,21.953,779.192,1.334,.615],
  [18.519,781.722,18.57,784.54,.778,.698],[15.275,794.827,25.792,795.438,1.796,.901],
  [10.289,796.004,15.665,795.317,1.443,.627]])
 if(nav){
  nav.disc(16.347,792.087,.639)
  nav.disc(15.916,785.286,.558)
  return
 }
 walk(f,8.933,18.109,787.52,1.572,l,0xb48460,0x986344)
 f.flat(14.076,.12,778.417,10.321,.593,0x9e8061,M.GRAVEL)
 let r=rng(713220)
 for(let [x,z,w,h,c]of [[16.347,792.087,1.092,1.883,0x575f2c],[15.916,785.286,.822,1.711,0x6e692e],
  [18.637,791.115,.693,1.195,0x58632b],[18.58,792.947,.703,1.548,0x425734],
  [11.122,780.318,.462,.651,0x6f7a3e],[16.053,778.795,.676,.937,0x466136],
  [11.118,793.097,.886,.856,0x555a2f],[10.686,794.081,.763,.726,0x5c7429]
 ])bush(f,x,.116,z,w,h,c,r,l)
 if(l!==2)return
 for(let j of [-1,1])for(let i=0;i<26;i++){
  let x=r.b(10.167,17.686),z=787.553+j*r.b(1.087,1.768)
  if(i%5)strapLeaves(f,x,.114,z,r.b(.118,.283),r.b(.19,.394),r.pick(greens),r)
  else tuft(f,x,.108,z,.141,.319,r.pick(greens),r)
 }
}
