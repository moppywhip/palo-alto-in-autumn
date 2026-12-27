import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// High from Lytton to the parking court behind the theatre. Grid lines
// are parcel boundaries checked against the independent laser sections.
const front=-77.727,first=-131.154,second=-118.049,third=-95.31,fourth=-81.496,last=-72.434
const beige=0xe1cfac,old=0xb79f79,light=0xeee2c8,limest=0xc6b38f
const steel=0x65605a,zinc=0x8c8d84,black=0x242525,gate=0x4b5353,glassC=0x81938f
const sky=0x55a6ae,tile=0x7d796d,white=0xf1ebdc,L=.146
const segmentHigh=(b,n,s,x=front)=>segment(b,x,n,x,s)
function stonePier(p,w,l,h=4.31,a=.292,c=beige){
 p.box(0,h*.5,-.341,w,h,.682,c,M.STUCCO)
 p.box(0,.415,.026,w+.058,.773,a,limest,M.STONE)
 if(l)for(let i=0;i<5;i++)p.front(0,.812+i*.555,.008,w,.022,0x927b5b,M.STONE)
}
function upper(p,w,l,n,balcony=true){
 p.box(0,6.293,-.117,w,4.033,.239,light,M.STUCCO)
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*w/n
  const u=p.sub(x,0),v=min(1.472,w/n*.546)
  u.box(0,6.318,.066,v+.307,2.406,.209,beige,M.STUCCO)
  pane(u,0,v,5.255,7.403,2,0x746552,i%2?41:23,l,.181,0,.046,glassC)
  u.box(0,5.159,.228,v+.311,.119,.295,limest,M.STONE)
  for(let s of [-1,1])u.box(s*(v/2+.079),6.401,.173,.167,2.317,.311,light,M.STUCCO)
  if(balcony&&(i===n-1||i===0)){
   u.box(0,5.073,.258,v+.528,.17,.722,limest,M.STONE)
   u.box(0,5.912,.554,v+.477,.069,.074,black,M.METAL)
   if(l)for(let j=-5;j<=5;j++)u.box(j*(v+.421)/10,5.521,.553,.028,.797,.031,black,M.METAL)
   for(let s of [-1,1])u.box(s*(v/2+.214),5.916,.34,.051,.071,.514,black,M.METAL)
  }
 }
 for(let [y,h,d,c]of [[4.369,.147,.367,limest],[4.524,.173,.49,beige],[4.734,.216,.266,light],[8.185,.164,.321,old],[8.33,.176,.517,beige],[8.458,.109,.604,light]])p.box(0,y,.055,w+.081,h,d,c,M.STONE)
}
function medallion(p,l){
 p.box(0,1.817,.189,.583,1.818,.132,0x573e32,M.METAL)
 p.box(0,1.823,.269,.451,1.672,.067,0x497e77,M.METAL)
 if(!l)return
 for(let j=0;j<5;j++){
  let a=p.sub(0,.304,0,1.19+j*.289)
  a.disk(j%2?.032:-.05,0,.016,.096,.173,0x4f9990,M.METAL,14)
  for(let k=0;k<2;k++)a.beam([-.151,.122,.043],[.158,k===0?.045:-.129,.043],.041,.036,0x78b3a7,M.METAL)
 }
}
function arc180(q,w,l){
 const rise=.742,t=2.942
 q.box(0,2.133,-.162,w+.224,4.225,.297,beige,M.STUCCO)
 q.arch(0,.727,.011,w,t-.727+rise,0xaaa99b,M.GLASS,20)
 grating(q,0,w,.689,t,3,steel,M.WINDOW,l,.033,3,.052,glassC)
 archBand(q,0,t-.127,.085,w+.128,rise+.23,.132,light,M.STONE,l,23)
 for(let s of [-1,1])q.box(s*(w*.5+.092),1.797,.074,.171,2.287,.215,light,M.STONE)
 q.box(0,.438,.147,w+.363,.645,.392,beige,M.STONE)
 q.box(0,.718,.15,w+.383,.102,.428,light,M.STONE)
 if(l){
  for(let s of [-1,1])q.box(s*w/6,t+.246,.077,.056,.616,.076,steel,M.METAL)
  q.box(0,t+.061,.088,w,.087,.113,steel,M.METAL)
 }
}
function office180(q,l){
 // Door / two windows / secondary service door. Left return has
 // sculptural metalwork and a matching arch along Lytton.
 const w=q.len
 upper(q,w,l,5)
 q.box(0,3.84,-.353,w,1.213,.658,beige,M.STUCCO)
 q.box(1.61,3.433,.031,w-3.22,.132,.231,light,M.STONE)
 const portal=q.sub(-1.472,-.314)
 room(portal,2.192,3.355,4.738,0xddd0b6,0xa69682,0xe7dac2,L)
 entry(portal,0,0,1.469,3.289,steel,l,'',false,2.669)
 for(let s of [-1,1])portal.box(.903*s,1.596,-.017,.386,3.362,.314,0x9b8866,M.STUCCO)
 portal.box(0,.092,.161,1.886,.135,.377,0xb6a790,M.LIMESTONE)
 if(l){
  portal.box(0,2.823,-2.561,.763,.087,.627,0xffedcf,M.GLOW)
  counter(portal.sub(.421,-3.619),1.099,1.148,.562,0xae8e65,0xefdbb0)
  tablet(portal,.52,-3.52,1.161,l)
 }
 arc180(q.sub(-4.878,0),1.633,l)
 for(let [x,d]of [[-6.201,.704],[-3.39,1.25],[-.274,.743],[1.984,.432],[4.716,.651],[6.28,.561]])stonePier(q.sub(x,0),d,l,3.38)
 medallion(q.sub(-6.211,0),l)
 for(let x of [.851,3.296]){
  const p=q.sub(x,-.146)
  p.box(0,1.736,-.206,2.19,3.403,.278,0xcbbb9d,M.STUCCO)
  grating(p,0,1.712,.838,3.226,3,steel,M.WINDOW,l,.012,3,.046,0x9ba5a6)
  p.box(0,.438,.093,1.866,.884,.294,limest,M.STONE)
  p.box(0,.824,.112,1.926,.077,.353,light,M.STONE)
 }
 q.box(5.553,1.734,-.277,1.083,3.446,.195,old,M.STUCCO)
 q.box(5.529,1.626,-.122,.88,2.922,.123,0xb49c78,M.STONE)
 if(l)for(let j=1;j<5;j++)q.front(5.529,.224+j*.556,-.051,.869,.022,0x866754,M.STONE)
}
function gable180(b,l){
 const east=-68.999,z=(first+second)*.5,w=east-front,d=second-first
 const q=new Frame(b,(east+front)/2,z,pi)
 // Surveyed ridge runs parallel to High.
 for(let s of [-1,1]){
  b.quad(q.p(0,11.781,d*.5),q.p(w*.5*s,8.443,d*.5),q.p(w*.5*s,8.443,-d*.5),q.p(0,11.781,-d*.5),tile,M.SHAKE)
  q.box(s*w*.5,8.364,0,.39,.188,d+.149,0x9a917b,M.METAL)
  const f=q.sub(0,s*d*.5,s<0?pi:0)
  b.tri(f.p(-w*.5,8.345,0),f.p(0,11.894,0),f.p(w*.5,8.345,0),light,M.STUCCO)
  for(let k of [-1,1]){
   f.beam([0,11.922,.02],[k*(w*.5+.135),8.457,.02],.423,.498,beige,M.STUCCO)
   f.beam([0,12.148,.035],[k*(w*.5+.172),8.647,.035],.088,.549,0x948265,M.STONE)
  }
  f.box(0,8.45,0,w+.397,.283,.571,beige,M.STONE)
  if(l)for(let j=0;j<5;j++)f.box(0,9.108+j*.082,.03,1.14-.134*j,.049,.094,old,M.METAL)
 }
 q.box(0,11.823,0,.217,.186,d+.251,0x958779,M.METAL)
 const north=q.sub(0,d/2)
 upper(north,w,l,3)
 const south=q.sub(0,-d/2,pi)
 upper(south,w,l,4,false)
 upper(q.sub(-w/2,0,pi/2),d,l,5,false)
 for(let i=0;i<3;i++)arc180(north.sub((i-1)*2.669,0),1.893,l)
 for(let j=0;j<4;j++)stonePier(north.sub((j-1.5)*2.668,0),j===0||j===3?.722:.566,l)
 medallion(north.sub(3.942,0),l)
}
function ly180(b,r,l){
 const p=segmentHigh(b,first,second)
 office180(p,l)
 gable180(b,l)
 const q=segment(b,-47.238,first,-68.998,first),w=q.len
 // Long low wing, with the enclosed mechanical return at the east
 // and the central stair head behind the terrace.
 const f=q.sub(0,-.143)
 f.box(0,2.147,-.268,w,4.296,.373,beige,M.STUCCO)
 f.box(0,4.153,.139,w,.362,.479,light,M.STONE)
 f.box(0,4.558,.093,w,.529,.383,beige,M.STUCCO)
 f.box(0,4.874,.112,w,.179,.462,light,M.STONE)
 for(let j=0;j<8;j++){
  let t=f.sub((j-3.5)*w/8,0)
  if(j===6)door(t,0,.134,1.971,3.487,steel,l,'180',true,M.WINDOW,true)
  else grating(t,0,w/8-.544,.739,3.556,3,steel,j===1||j===4?41:M.WINDOW,l,.122,3,.052,0x919a9a)
  t.box(-w/16,2.034,.121,.319,4.083,.462,beige,M.STUCCO)
  t.box(-w/16,.392,.19,.374,.603,.537,limest,M.STONE)
  if(l)t.box(0,3.694,.269,w/8-.327,.116,.284,light,M.STONE)
 }
 for(let q of [segment(b,-47.238,second,-47.238,first),segment(b,front,second,-47.238,second)]){
  q.front(0,2.36,0,q.len,4.72,beige,M.STUCCO)
  cap(q,q.len,4.885,limest)
  if(q.len<14){
   strip(q,0,.914,9.543,2.359,steel,l,1.549,.045,0xb1afa5)
   door(q,-5.46,.134,1.211,2.655,gate,l)
  }
 }
 const v=new Frame(b)
 v.box(-62.441,4.548,-124.61,30.447,.297,13.14,0xc5bca9,M.CONCRETE)
 v.box(-50.835,5.427,-121.558,6.868,1.617,6.791,0xc5b493,M.STUCCO)
 v.box(-50.835,6.519,-121.61,7.104,.618,7.197,zinc,M.METAL)
 v.box(-63.027,5.894,-125.918,6.248,2.306,4.729,0xc2b9a3,M.METAL)
 for(let j=-1;j<=1;j++)v.pole(-50.026,-121.808+j*1.87,6.785,.118,.759,0x4b514e,M.METAL)
 for(let k=0;k<9;k++)v.box(-67.521+1.244*k,5.301,-131.094,.057,1.298,.061,black,M.METAL)
 v.box(-62.541,5.931,-131.094,12.014,.076,.078,black,M.METAL)
 if(!l)return
 for(let j=0;j<9;j++)v.box(-62.071+j*.679,6.485,-123.379,.271,.213,2.221,old,M.PLANK)
 let R=rng(180)
 for(let j=0;j<8;j++){
  let x=-66.366+j*1.548
  v.pole(x,-130.569,4.702,.423,.31,0x7d624a,M.STONE,.384)
  bush(v,x,5.189,-130.547,.408,.761,0x678147,R,l)
 }
}
const panel411=0xe4ded2
function high411(b,r,l){
 // A private open patio occupies the lower, tree-facing bay along
 // Hotel Keen. Two lanterns face each other across the roof.
 const q=segmentHigh(b,second,third),W=q.len,face=18.067,h=5.718
 const p=q.sub((face-W)/2,0)
 p.box(0,4.464,-.147,face+.017,2.64,.374,panel411,M.STUCCO)
 p.box(0,3.373,.118,face+.021,.186,.203,0xb0b0a8,M.METAL)
 cap(p,face,h,0xb5b3aa,M.METAL)
 p.box(0,5.318,.017,face,.174,.199,0xc4c3ba,M.STONE)
 p.box(0,5.217,.086,face,.028,.109,0x646564,M.METAL)
 room(p,face,4.673,9.131,0xe9e3d7,0xc0b19f,0xb2b0a0,L)
 entry(p,-7.899,-.182,1.686,3.309,black,l,'411',true,2.458,L)
 p.box(-8.904,1.653,0,.305,3.349,.359,panel411,M.STUCCO)
 glazing(p,.948,15.644,.204,3.294,9,black,l,-.095,2.536,.064,.468)
 p.box(-6.897,1.561,-.031,.217,3.122,.276,black,M.METAL)
 p.box(8.926,1.629,.071,.249,3.257,.369,panel411,M.STUCCO)
 // The mark is visible in the street photograph. The 2026 marketing
 // sheet does not establish the business's occupancy after July.
 sign(p,-6.382,4.502,.077,3.382,.951,'glooko',0x2376bc,'Sans',720,-3)
 counter(p.sub(-5.379,-4.381),3.237,1.208,.936,0xc1a37d,0xe6dfd1)
 if(l){
  tablet(p,-4.679,-4.39,1.21,l)
  for(let j=0;j<6;j++){
   const v=p.sub(1.289+j*1.676,-4.699)
   v.box(0,.941,0,1.491,.102,.877,0xc1aca0,M.PLANK)
   for(let k of [-1,1])v.box(k*.536,.533,0,.088,.779,.714,white,M.METAL)
   v.box(0,1.374,.023,.756,.418,.093,0x31332f,M.METAL)
   v.box(0,1.133,0,.167,.278,.089,silver,M.METAL)
  }
  for(let x of [-7.864,-5.072,-2.145,.879,3.818,6.671]){
   p.box(x,4.364,-4.651,.199,.418,9.152,old,M.PLANK)
   p.box(x+.72,4.143,-4.661,.089,.049,8.763,0xfff5e5,M.GLOW)
  }
  for(let j=0;j<9;j++){
   const a=p.sub(1.464,-8.86)
   a.front(j*.779-3.337,2.164,.042,.618,2.489,[0xb55729,0x4f5288,0x3c8679,0x965737][j%4],M.FABRIC)
  }
 }
 const v=new Frame(b)
 v.box(-62.529,5.105,-109.044,30.387,.521,18.01,0xb7b3a9,M.TIN)
 v.box(-47.511,2.747,-109.041,.417,5.489,18.116,panel411,M.STUCCO)
 v.box(-62.391,2.72,-100.24,30.389,5.437,.476,0xa49b84,M.STUCCO)
 for(let x of [-69.845,-54.982]){
  v.box(x,5.651,-109.631,5.809,.852,1.277,zinc,M.METAL)
  v.box(x,6.163,-109.716,5.956,.211,1.634,0xcecfca,M.METAL)
  if(l)for(let j=-2;j<=2;j++)v.box(x+j*1.034,5.656,-108.953,.881,.761,.108,0xd3d4d5,M.GLASS)
 }
 v.box(-45.91,1.966,-99.483,4.695,3.936,8.283,panel411,M.STUCCO)
 const u=q.sub(face*.5,0),back=W-face
 u.box(0,2.392,-.094,back,4.757,.279,0x635444,M.PLANK)
 u.box(0,4.647,.053,back+.111,.228,.361,black,M.METAL)
 u.front(0,3.228,.049,back-.284,2.393,0x9faca8,M.GLASS)
 if(l){
  for(let j=0;j<7;j++)u.box((j/6-.5)*back,3.33,.07,.043,2.362,.122,black,M.METAL)
  for(let j=0;j<23;j++)u.box((j/22-.5)*back,1.184,.071,.143,2.117,.103,0x665849,M.PLANK)
  let f=rng(411)
  for(let j=0;j<3;j++)bush(u,(j-1)*1.487,1.068,-1.719,.948,2.537,0x65783e,f,l)
 }
}


// The five projecting fins carry four double-height glazed bays and the
// thin flat canopy. Two pairs of entry doors occupy the centre bays.
const approachTrees=[[-93.562,5.991,0xb88131],[-84.193,6.423,0x859a58],[-78.633,5.264,0x758942]]
const lobby=0x958472,hotelConcrete=0x777268,fin=0xbdb09d,flame=0xd99964
function welcome(p,l){
 room(p,7.403,2.904,7.386,0xe5d9c3,0xbda894,white,L)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*1.863
  if(j===1||j===2)entry(p,x,-.118,1.721,2.764,0x544d42,l,'',true,2.619,L,true)
  else glazing(p,x,1.717,.204,2.754,1,black,l,-.12,0,.058,.397)
 }
 counter(p.sub(.897,-3.934),3.531,1.24,.83,0xb99571,0x836c50,M.STONE)
 for(let j=0;j<2;j++)tablet(p,.142+1.234*j,-3.871,1.241,l)
 p.box(0,.153,-.692,3.289,.029,.762,0x474037,M.FABRIC)
 p.box(.938,1.669,-7.227,3.751,2.535,.257,0x777c7d,M.PLANK)
 sign(p,.94,2.063,-7.042,2.149,.402,'HOTELKEEN',white,'Sans',620,0,true)
 for(let k=0;k<3;k++)tracklights(p,.533,-1.369-k*2.109,2.819,4.633,6,l,0xa9a396)
 if(!l)return
 // Open stair behind left window, wall art and illuminated millwork.
 const q=p.sub(-2.837,-1.164)
 for(let i=0;i<15;i++){
  q.box(0,.249+i*.174,-.264*i,1.247,.121,.287,0x766150,M.PLANK)
  if(i%3===0)for(let s of [-1,1])q.box(.595*s,.697+i*.174,-i*.264,.032,.974,.051,black,M.METAL)
 }
 for(let s of [-1,1])q.beam([s*.597,1.189,.016],[s*.597,3.765,-3.974],.067,.071,black,M.METAL)
 for(let k=0;k<17;k++){
  const v=p.sub(-.571+k*.181,-3.512)
  v.box(0,.764,0,.151,.871,.039,k%2?0xd4a880:0xe6c59e,M.PLANK)
 }
 let f=p.sub(3.666,-3.731,pi/2)
 f.front(0,1.657,.034,3.947,1.742,0x93866e,M.FABRIC)
 const R=rng(425)
 for(let j=0;j<63;j++){
  let a=f.sub(R.b(-1.751,1.751),.059+j*.0004,0,R.b(-.531,.713)+1.571)
  a.disk(0,0,0,R.b(.04,.198),R.b(.093,.263),R.pick([0x9d552e,0x88aca9,0xe5d9bf,0xd6ad70,0x5a5646]),M.FABRIC,9)
 }
}
function hotelKeen(b,r,l){
 const q=segmentHigh(b,third,fourth),w=q.len
 for(let [z,h,t]of approachTrees){
  let p=new Frame(b,-79.493,z)
  p.flat(0,.155,0,.798,1.013,0x493c32,M.SOIL)
  if(l)for(let k of [-1,1])p.box(k*.412,.147,0,.033,.026,1.064,0x423f3b,M.IRON)
  gardenTree(p,0,0,h,1.542,t,z*358,l,0,true)
 }
 const f=q.sub(.368,-.094)
 welcome(f,l)
 // Radiant cove above the curtain wall and glass fins on the piers.
 for(let j=0;j<5;j++){
  let a=f.sub((j-2)*1.863,0)
  a.box(0,4.903,.119,.324,9.817,.389,fin,M.CONCRETE)
  if(l){
   a.box(0,6.372,.366,.073,6.39,.142,0xb6a696,M.METAL)
   a.box(0,6.353,.462,.044,6.337,.079,0xf1dfc8,M.GLOW)
   for(let m=0;m<5;m++)a.box(0,3.324+m*1.483,.418,.078,.091,.113,black,M.METAL)
  }
  if(j===4)break
  const p=a.sub(.9315,0)
  for(let m=0;m<2;m++){
   let y=2.992+m*2.838
   p.box(0,y-.109,-.065,1.723,.312,.268,gate,M.METAL)
   const u=p.sub(0,-.247)
   room(u,1.939,y+2.916,3.241,0xb7aba2,0x94826e,0xe3d6c4,y-.076)
   glazing(p,0,1.627,y,y+2.664,1,gate,l,-.141,m?0:y+2.249,.058,.593)
   if(m)p.box(0,8.504,-.273,1.832,1.231,.231,0x70787b,M.GLASS)
   if(m&&j<2||!m&&j===3){
    for(let k=0;k<13;k++){
     let x=(k-6)*.135
     p.box(x,y+1.312,-.387+.054*(k%2),.144,2.627,.078,k%2?0x989695:0xb6b6b4,M.FABRIC)
    }
   }else if(l){
    p.box(0,y+2.61,-1.872,.919,.104,.383,0xffebcd,M.GLOW)
    p.front(0,y+1.286,-3.423,1.17,1.084,0xbd8461,M.FABRIC)
    p.box(0,y+.481,-1.183,1.142,.728,.728,0xa87550,M.PLANK)
   }
  }
  p.box(0,9.143,.004,1.661,.472,.504,hotelConcrete,M.METAL)
 }
 f.box(0,9.612,.006,7.797,.634,.529,hotelConcrete,M.CONCRETE)
 f.box(0,10.072,.629,8.502,.107,1.689,0x515254,M.METAL)
 f.box(0,9.982,.59,8.313,.11,1.621,0x384361,M.METAL)
 f.box(0,9.947,.442,7.737,.047,.124,0xb6c7f1,M.GLOW)
 for(let s of [-1,1]){
  const a=s<0?-w/2:4.176,c=s<0?-3.417:w/2
  const p=q.sub((a+c)/2,0),d=c-a
  p.box(0,4.506,-.385,d,9.108,.699,0x6c655b,M.CONCRETE)
  cap(p,d,9.071,0x635f59,M.METAL)
  for(let j=1;j<4;j++)p.front(-d/2+d*j/4,4.234,-.029,.014,8.447,0x4b443d,M.METAL)
  sign(p,0,2.473,.069,1.416,.192,'HOTELKEEN',0xffedd0,'Sans',695,0,true,true)
  p.box(0,2.716,.023,.193,.086,.169,0x494949,M.METAL)
  p.box(0,2.667,.08,.136,.029,.113,0xffe6bc,M.GLOW)
  if(s===1){
   p.box(d*.373,2.15,.083,.207,.309,.173,white,M.METAL)
   sign(p,d*.373,2.152,.179,.183,.109,'425',black,'Sans',610,1)
  }
 }
 let v=new Frame(b)
 v.box(-60.699,8.635,-88.375,34.031,.332,13.754,0xc4beb0,M.GRAVEL)
 v.box(-43.826,4.48,-88.375,.633,9.026,13.823,0xb4a896,M.STUCCO)
 for(let [z,a]of [[third,pi],[fourth,0]]){
  let p=new Frame(b,-60.723,z,a)
  p.box(0,4.431,-.182,34.1,8.886,.379,0xb9ad9c,M.STUCCO)
  cap(p,34.121,9.033,zinc,M.METAL)
  for(let m=0;m<3;m++)for(let j=0;j<8;j++){
   let u=p.sub((j-3.5)*4.027,0)
   pane(u,0,1.607,.761+m*2.685,2.427+m*2.685,2,steel,M.BLINDS,l,.04,0,.043,0xb9bcbd)
   u.box(0,.708+m*2.685,.109,1.776,.081,.199,fin,M.CONCRETE)
  }
 }
 for(let j=0;j<10;j++){
  let x=-70.718+j*2.799
  v.box(x,9.138,-93.449,1.981,.693,1.909,0x8d9089,M.METAL)
  v.pole(x,-93.449,9.458,.053,.671,0x383f3d,M.METAL)
  if(l)v.pole(x,-93.449,9.493,.046,.147,0xaca8a0,M.METAL)
 }
 v.box(-69.836,9.442,-89.06,4.146,1.279,3.642,hotelConcrete,M.CONCRETE)
 v.box(-69.836,10.085,-89.06,4.309,.105,3.887,0xafb0ab,M.METAL)
}
function hall429(b,r,l){
 const q=segmentHigh(b,fourth,last),w=q.len,R=rng(429)
 const buff=0x998166,edge=0x624b35
 q.box(0,3.42,-.361,w,6.869,.653,buff,M.SPLITFACE)
 if(l){
  // Variegated thin stone courses and a row of upright coping stones.
  let y=.23
  for(let k=0;k<46;k++){
   let h=k%5===2?.171:.131,x=-w*.5
   while(x<w*.5-.01){
    let a=min(w*.5-x,R.b(.336,1.247))
    q.front(x+a/2,y+h/2,-.029+.006*(k%2),max(.009,a-.018),h-.013,tint(buff,R.b(.87,1.19)),M.TRAVERTINE)
    x+=a
   }
   y+=h
  }
  for(let j=0;j<47;j++)q.front(w*((j+.5)/47-.5),6.451,.017,w/47-.016,.384,tint(buff,R.b(.931,1.298)),M.TRAVERTINE)
 }
 cap(q,w,6.849,limest)
 for(let [x,d] of [[-1.783,2.972],[3.602,1.413]]){
  const p=q.sub(x,.011)
  for(let j=0;j<2;j++){
   p.box(0,1.304+.939*j,0,d,.759,.163,0x392a20,M.METAL)
   p.box(0,1.304+.939*j,.091,d-.137,.622,.073,0x90633e,M.GLASS)
  }
  if(x<0){
   sign(p,0,2.294,.148,2.261,.172,'KINGDOM HALL',cream,'Sans',645,2)
   sign(p,0,1.361,.148,2.426,.195,'OF JEHOVAH’S WITNESSES',cream,'Sans',594,6)
   barnLamp(p,0,2.943,.047,l,black)
  }
 }
 let p=q.sub(1.281,.068)
 p.arch(0,.147,0,2.193,2.937,0x664d39,M.STONE,17)
 p.arch(0,.153,.019,2.037,2.797,0xc08750,M.GLASS,17)
 for(let s of [-1,1]){
  p.box(1.052*s,1.096,.04,.116,2.044,.144,edge,M.METAL)
  p.box(.477*s,1.172,.096,.844,1.889,.075,0x865e35,M.PLANK)
  for(let j=0;j<2;j++)p.box(.486*s,.758+.937*j,.146,.697,.794,.058,0xc3925c,M.PLANK)
  p.box(.114*s,1.268,.2,.069,.407,.091,gold,M.METAL)
 }
 p.ring(0,2.047,.18,1.109,1.039,.208,limest,M.STONE,17)
 if(l)for(let j=-3;j<=3;j++){
  const x=j*.286
  p.box(x,1.439,.186,.033,1.801+1.061*(1-x*x),.049,edge,M.IRON)
 }
 for(let y of [.214,2.106])p.box(0,y,.175,2.128,.063,.056,edge,M.IRON)
 sign(p,0,3.533,.051,.493,.237,'429',0x301f13,'Sans',670,6)
 const v=new Frame(b),x=-43.525,W=x-front
 v.box((front+x)/2,6.391,(fourth+last)/2,W,.283,w,0xc1bab0,M.GRAVEL)
 const side=segment(b,front,last,x,last)
 side.box(0,3.418,-.219,W,6.824,.437,0xb8ab90,M.STUCCO)
 cap(side,W,6.861,0xb9ab93,M.METAL)
 side.box(0,.406,.014,W,.773,.079,0x9c9783,M.CONCRETE)
 for(let j=0;j<7;j++){
  const a=side.sub((j-3)*4.698,.023)
  a.box(0,3.366,0,.117,6.731,.159,0x9f9885,M.METAL)
  if(l){
   a.box(.434,5.3,.019,.342,.147,.297,0x5a574c,M.METAL)
   a.box(.434,5.216,.127,.303,.044,.239,0xf3d4a1,M.GLASS)
  }
 }
 const back=segment(b,x,last,x,fourth)
 back.box(0,3.359,-.217,w,6.816,.423,buff,M.SPLITFACE)
 cap(back,w,6.859,limest,M.STONE)
 door(back,.91,.032,2.212,2.466,black,l,'',true,M.BLINDS)
}
function patio(b,r,l){
 // Service court behind The Patio. Its north canopy and the open west
 // end are visible through the narrow lane alongside 411 High.
 const f=new Frame(b,-37.04,-100.16),v=new Frame(b)
 v.box(-36.895,1.709,-93.362,10.417,3.42,8.743,0xb0a18b,M.STUCCO)
 v.box(-36.888,3.456,-93.41,10.587,.124,8.931,0xacaaa0,M.METAL)
 v.box(-36.843,1.873,-105.331,10.813,3.731,5.175,0xa5927f,M.STUCCO)
 v.box(-36.809,3.761,-105.304,10.891,.159,5.226,0xd3d0c3,M.TIN)
 v.box(-42.384,1.993,-100.664,2.114,3.982,7.081,0xaf9c86,M.STUCCO)
 v.box(-41.18,2.103,-109.711,.291,4.091,4.002,0x776147,M.PLANK)
 let R=rng(412)
 for(let x of [-39.443,-37.211,-34.882]){
  v.pole(x,-104.281,3.78,.715,.315,zinc,M.METAL,.453)
  v.pole(x,-104.281,4.414,.136,.547,0xc3c1b0,M.TIN)
 }
 const wall=f.sub(0,-2.501)
 wall.front(0,1.848,0,9.91,3.699,0x7b4731,M.BRICK)
 if(!l)return
 counter(f.sub(0,-1.741),6.944,1.134,.608,0x6e4c37,0xae885c)
 for(let j=0;j<3;j++){
  const q=f.sub((j-1)*2.939,-2.351)
  q.box(0,2.426,0,1.272,.817,.183,black,M.METAL)
  q.front(0,2.427,.109,1.211,.741,0x3b5842,M.GLASS)
  for(let k=0;k<6;k++)q.front((k-2.5)*.193,2.417,.112,.013,.697,cream,M.METAL)
 }
 for(let j=0;j<8;j++){
  const x=(j-3.5)*.874
  f.pole(x,-.917,.116,.675,.057,black,M.METAL)
  f.pole(x,-.917,.791,.069,.228,0xa87a55,M.PLANK)
 }
 f.box(0,3.618,.514,9.826,.127,3.428,cream,M.FABRIC)
 for(let j=0;j<=5;j++){
  const x=9.614*(j/5-.5)
  f.box(x,3.446,.22,.072,.157,4.334,0x624530,M.PLANK)
  f.pole(x,-1.713,3.124,.216,.054,black,M.METAL)
  f.ball(x,3.094,-1.713,.087,0xffdb9c,M.GLOW)
 }
 for(let j=0;j<5;j++)bush(f,(j-2)*1.897,.44,1.918,.396,.687,R.pick([0x739053,0x637444]),R,l)
}
export const highRow={59629:ly180,51473:high411,51471:hotelKeen,59630:hall429,64442:patio}
export function measureHigh(g,r){
 const w=new Frame(null)
 let i=r[0],z,Z,x
 if(i===59629){z=first;Z=second;x=-47.238}
 else if(i===51473){z=second;Z=third;x=-47.321;g.rect(w,-45.91,-99.483,4.695,8.283)}
 else if(i===51471){z=third;Z=fourth;x=-43.508;for(let [z]of approachTrees)g.post(w,-79.493,z,.132)}
 else if(i===59630){z=fourth;Z=last;x=-43.525}
 else if(i===64442){
  g.rect(w,-36.939,-98.496,10.679,18.784)
  g.rect(w,-42.384,-100.664,2.114,7.081)
  g.rect(w,-41.18,-109.711,.291,4.002)
  return true
 }else return false
 g.rect(w,(front+x)/2,(Z+z)/2,x-front,Z-z)
 return true
}
export function highGuests(dine,stand){
 stand(new Frame(null,-78.584,-88.982,.294),24)
 stand(new Frame(null,-78.69,-113.722,1.282),33)
}

