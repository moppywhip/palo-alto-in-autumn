// Fraternal Hall, University at High. The older part is fifty by ninety
// one feet. The thirty-four foot annex picks up the ornament and cornice.
// All elevations share the same brick piers, repeated castings and frieze.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,tint,rng,round,max,abs} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {pane,reveal,course,door,archBand,tiles,paper,iron,silver} from './millwork.js'
import {oneTwentyFour,walls124} from './southUniversity.js'
import {aryaDoors,banquet,banquetWalls} from './banquet.js'
const front=11.417,east=-92.943,west=-108.183,depth=38.1,width=15.24,H=9.754
const clay=0x984639,joints=0x674239,rose=0xcab8b9,putty=0xcfc1b2,marble=0xf1e9d8,
 alabaster=0xe3dcd1,white=0xf6f2e7,shade=0xb4a998,trim=0xd8cebf,steel=0x424642,
 slate=0x48515b,milk=0xe4dace,claret=0x372325,gold=0xc7a77e,canopy=0x352529

// Repeated raised rosettes and the fluted ends of paired console brackets.
function medallion(q,x,y,z,r,l){
 q.disk(x,y,z,r,r,shade,14,12)
 q.ring(x,y,z+.007,r*.84,r*.84,r*.17,alabaster,14,14,0,TAU)
 if(l===2)for(let j=0;j<7;j++){
  let a=j/7*TAU
  q.disk(x+r*.494*cos(a),y+r*.494*sin(a),z+.013,r*.269,r*.269,marble,14,7)
 }
 q.disk(x,y,z+.019,r*.245,r*.249,marble,14,8)
}
function corbel(q,x,y,z,r,l){
 q.box(x,y-.04,z+.098,r,.087,.275,alabaster,14)
 q.beam([x,y-.058,z+.21],[x,y-.344,z+.036],.113,r*.722,putty,14)
 if(l===2){
  let f=q.sub(x,z+.181)
  f.box(0,y-.139,.089,r*.62,.109,.041,alabaster,14)
  for(let s of [-1,1]){
   let v=f.sub(s*r*.36,.0,-pi*.5*s)
   v.disk(0,y-.14,.029,.096,.096,marble,14,11)
   v.ring(0,y-.139,.034,.056,.056,.013,shade,14,9,0,TAU)
   f.beam([s*r*.262,y-.153,.105],[s*r*.187,y-.329,-.055],.034,.034,marble,14)
  }
  f.box(0,y-.36,-.079,r*.564,.055,.131,alabaster,14)
 }
}
function parapet(q,w,breaks,l){
 let steps=[[-.067,.081,.12,.866],[.032,.177,.143,1.12],[.193,.069,.345],[.264,.081,.395,.94],
 [.412,.213,.544,.92],[.568,.132,.657],[.659,.062,.792,1.056],[.737,.116,.844],[.889,.19,.714,.976],[1.029,.106,.822],[1.12,.083,.91,1.13]]
 const y=H-1.162
 course(q,0,y,-.026,w+1.567,alabaster,steps)
 if(!l)return
 for(let i=0;i<breaks.length-1;i++){
  let [a,b]=breaks.slice(i,i+2),n=round((b-a)/.594)
  let bump=i%2===0?.13:0
  const span=b-a
  let f=q.sub((a+b)/2,bump)
  if(bump){
   f.box(0,6.113,-.133,span,5.205,.266,rose,1)
   course(f,0,y,0,span+.082,marble,steps)
  }
  if(l===2)for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*span
   f.box(x,y+.348,.672,.231,.167,.205,alabaster,14)
   f.box(x,y+.466,.672,.306,.054,.256,marble,14)
   f.beam([x,y+.421,.74],[x,y+.031,.114],.096,.166,putty,14)
   f.beam([x,y+.246,.457],[x,y+.016,.125],.092,.111,alabaster,14)
   f.box(x,y+.014,.131,.225,.048,.236,marble,14)
  }
 }
}
function baluster(q,x,y,z,h,l){
 let a=h/10
 if(l!==2){q.box(x,y+h/2,z,.055,h,.045,alabaster,1);return}
 q.pole(x,z,y,a*1.1,.055,marble,M.STONE,.052,6)
 q.pole(x,z,y+a*1.1,a*1.8,.038,trim,14,.06,7)
 q.pole(x,z,y+a*2.89,a*3.3,.061,alabaster,14,.022,7)
 q.pole(x,z,y+a*6.19,a*2.9,.022,alabaster,14,.042,6)
 q.pole(x,z,y+a*9.089,a*.911,.057,marble,14,.054,6)
}
function fan(q,w,b,s,l,z=0){
 const r=w/2
 q.arch(0,b,z,w,s-b+r,0x3c4145,M.GLASS,l?21:9)
 q.box(0,s,z+.039,w+.167,.085,.127,alabaster,14)
 if(l){
  let u=q.sub(0,z)
  for(let j=-2;j<=2;j++){
   let k=pi*j/6
   u.pipe([0,s,.048],[sin(k)*r,s+r*cos(k),.048],.011,putty,17)
  }
  u.ring(0,s,.071,.173,.173,.019,alabaster,14,12)
  u.ring(0,s,.079,r-.035,r-.035,.055,putty,14,19)
  for(let d of [-1,1])u.box(d*w*.246,(s+b)/2,.021,.041,s-b,.039,trim,17)
 }
}


// Cast balconies in the single punched openings. The little rails cut
// across the arch below its spring line and sit clear of the fanlight.
function balcony(q,l){
 const y=6.044,r=.593
 course(q,0,4.627,0,2.123,trim,[[-.223,.113,.344],[-.136,.081,.458,1.07],[.014,.275,.361],[.209,.126,.395],[.311,.087,.482,1.15]])
 q.box(0,6.108,.079,1.959,2.241,.166,putty,14)
 fan(q,1.169,4.914,y,l,.191)
 archBand(q,0,y,.361,2*r,r,.064,marble,14,l)
 archBand(q,0,y,.31,2*r+.127,r+.063,.145,trim,14,l)
 archBand(q,0,y,.364,2*r+.293,r+.147,.047,alabaster,14,l)
 q.box(0,6.999,.204,1.777,.277,.236,alabaster,14)
 course(q,0,7.232,.075,2.196,alabaster,[[-.091,.072,.275,.92],[-.012,.097,.365],[.092,.111,.417,1.055],[.165,.059,.477]])
 // Split pediment over the crest.
 q.box(0,7.588,.147,.795,.426,.295,alabaster,M.STONE)
 q.box(0,7.837,.161,.978,.118,.344,marble,14)
 q.b.tri(q.p(-.448,7.876,.255),q.p(.448,7.876,.255),q.p(0,8.119,.255),shade,14)
 for(let s of [-1,1]){
  q.beam([0,8.132,.221],[s*.535,7.849,.221],.078,.275,marble,14)
  q.box(s*.816,5.83,.159,.354,1.869,.337,alabaster,14)
  q.box(s*.88,5.11,.248,.33,.537,.372,trim,14)
  q.box(s*.815,5.401,.274,.445,.083,.404,marble,14)
  q.box(s*.78,y,.211,.346,.079,.371,marble,14)
  if(!l)continue
  q.pole(s*.862,.26,7.414,.086,.112,putty,14,.074)
  q.ball(s*.862,7.577,.262,.127,marble,14,.131,.135,9)
  corbel(q,s*.947,7.206,.216,.321,l)
  corbel(q,s*.841,4.377,.067,.329,l)
  q.beam([s*.409,7.77,.272],[s*.641,7.377,.272],.12,.143,alabaster,14)
  q.pole(s*.824,.366,5.423,1.123,.081,marble,14,.068)
  medallion(q,s*.787,6.66,.367,.13,l)
  medallion(q,s*.78,4.652,.375,.138,l)
  q.ring(s*.541,7.52,.34,.073,.098,.043,marble,14,13,0,TAU)
  for(let j=0;j<4;j++){
   let x=s*(.125+.097*j)
   q.ring(x,4.658,.379,.066,.074,.028,marble,14,13,-1.9,2.678)
  }
 }
 if(l){
  medallion(q,0,7.602,.307,.155,l)
  medallion(q,0,4.655,.409,.169,l)
  q.box(0,5.687,.401,1.368,.046,.053,marble,14)
  for(let j=-4;j<=4;j++){
   const x=.137*j
   q.pole(x,.397,4.944,.763,.016,alabaster,17,.016,6)
   if(l!==2)continue
   q.ring(x,5.772,.398,.052,.059,.011,marble,17,11,0,TAU)
   q.pole(x,.403,5.853,.074,.023,trim,17,.004,5)
  }
 }
}


function gallery(q,w,n,l){
 let bay=w/n,r=bay/2-.244
 q.box(0,6.181,-.044,w,3.813,.145,rose,1)
 course(q,0,5.066,.008,w+.124,alabaster,[[-.202,.093,.278,.886],[-.109,.119,.364],[0,.105,.439]])
 const y=6.586
 for(let i=0;i<n;i++){
  const a=q.sub((i+.5-n/2)*bay,.022)
  fan(a,r*2,5.003,y,l,.056)
  if(n===6&&(i===0||i===5)){
   a.arch(0,5.977,.098,2*r,y+r-5.977,0xd2bd9e,1,21)
   a.front(0,6.271,.105,2*r,.584,slate,16)
  }
  a.box(0,y-.027,.118,bay+.11,.136,.28,trim,14)
  a.box(0,5.804,.171,bay,.139,.243,marble,14)
  archBand(a,0,y+.031,.271,2*r,r,.101,alabaster,14,l)
  archBand(a,0,y+.031,.233,2*r+.194,r+.097,.1,marble,14,l)
  archBand(a,0,y+.031,.214,2*r+.379,r+.189,.074,putty,14,l)
  if(l){
   a.box(0,y+r+.207,.247,.122,.265,.162,alabaster,14)
   for(let j=-3;j<=3;j++)baluster(a,j*r*.263,5.09,.237,.655,l)
   for(let s of [-1,1])a.box(s*(bay/2-.106),5.841,.112,.238,1.543,.247,marble,14)
  }
 }
 for(let j=0;j<=n;j++){
  const x=(j-n/2)*bay
  q.box(x,5.834,.141,.284,1.575,.262,alabaster,14)
  q.box(x,6.554,.184,.424,.153,.31,marble,14)
  if(l){
   q.box(x,5.801,.268,.178,1.193,.061,putty,14)
   q.front(x,5.781,.317,.157,1.209,rose,1)
   if(j%2===0)corbel(q,x,4.846,0,.258,l)
  }
 }
}
function pier(q,l){
 q.box(0,1.255,-.573,1.219,2.499,1.255,clay,M.BRICK)
 q.box(0,.119,-.541,1.229,.248,1.204,joints,M.BRICK)
 q.box(0,2.566,-.55,1.258,.414,1.263,milk,14)
 q.box(0,2.844,-.498,1.379,.174,1.368,alabaster,14)
 q.box(0,2.965,-.479,1.454,.119,1.481,trim,14)
 if(!l)return
 for(let f of [q,q.sub(.608,-.571,-pi/2),q.sub(-.608,-.571,pi/2)]){
  for(let j=-2;j<=2;j++){
   const x=.241*j
   f.box(x,2.469,.079,.097,.216,.043,marble,14)
   f.ring(x,2.554,.104,.096,.112,.013,alabaster,14,10)
   f.box(x,2.362,.102,.137,.03,.024,trim,14)
  }
  f.box(0,2.733,.078,1.263,.04,.049,marble,14)
 }
}
function fanport(a,l,n,w,d,slate){
 const p=a.sub(0,-d)
 p.box(0,1.474,-.114,w+.026,2.929,.137,shade,1)
 pane(p,0,w,.204,2.849,n,marble,slate,l,.025,2.243,.086,0xdcd4bd)
 for(let j=0;j<n;j++){
  let x=(j+.5-n/2)*w/n
  p.box(x,.398,.095,w/n-.068,.377,.053,trim,14)
  p.front(x,.401,.125,w/n-.184,.252,alabaster,14)
  p.box(x,.668,.093,w/n,.105,.061,marble,14)
  p.box(x,2.275,.102,w/n,.123,.101,marble,14)
 }
 if(l)for(let s of [-1,1]){
  p.pole(.144*s,.226,.978,.464,.016,gold,19)
  for(let y of [1.027,1.403])p.pipe([.144*s,y,.119],[.144*s,y,.223],.024,gold,M.METAL)
 }
 a.box(0,.084,-d*.509,w+.192,.159,d+.13,0xb3816d,M.BRICKWALK)
 a.box(0,2.964,-d*.5,w+.283,.161,d+.171,claret,12)
 if(l)for(let j=1-n;j<n;j+=2)a.pole(j*w/(2*n),-d*.5,2.857,.031,.057,0xffedc9,20,.064,8)
}
function plaque(q,l){
 const w=5.86,y=4.616
 q.box(0,3.769,.039,w,1.697,.118,trim,14)
 q.box(0,3.489,.094,w-1.642,1.143,.054,rose,1)
 for(let s of [-1,1]){
  const x=s*(w/2-.425)
  q.box(x,3.787,.118,.843,1.503,.122,alabaster,14)
  if(l){
   q.ring(x,3.581,.205,.226,.348,.054,putty,14,20,0,TAU)
   q.ring(x,3.581,.21,.243,.369,.036,marble,14,20,0,TAU)
   medallion(q,x,3.969,.227,.11,l)
  }
 }
 course(q,0,y,0,w+.073,marble,[[-.129,.078,.212,.941],[-.037,.124,.256],[.067,.088,.298]])
 if(l)for(let j=-7;j<=7;j++)medallion(q,j*.381,4.283,.197,.153,l)
 let u=q.sub(0,.164)
 sign(u,0,3.53,.037,1.359,.166,'ECLIPSE',white,'Sans',558,6)
 if(l){
  u.ring(-.267,3.53,.038,.299,.311,.025,paper,14,18,-1.565,1.563)
  u.ring(-.267,3.53,.038,.315,.329,.016,paper,14,12,1.671,4.599)
 }
 for(let s of [-1,1]){
  let x=s*2.363
  q.box(x,2.089,.141,.106,.318,.183,claret,17)
  q.box(x,2.119,.311,.132,.277,.134,0xf9dda3,20)
  q.pole(x,.311,2.246,.139,.144,claret,17,.034,5)
  q.pole(x,.311,1.849,.129,.034,claret,17,.129,5)
 }
}


function arya(q,w,l){
 // Lettered dark fascia turns through the corner. Set the medallion
 // slightly proud so it reads from either sidewalk.
 q.box(0,3.414,.154,w+.389,.714,.299,claret,M.METAL)
 for(let y of [3.068,3.756])q.box(0,y,.304,w+.392,.037,.081,steel,17)
 const a=w<=7?.487:.64,W=w<=7?5.464:8.72,mid=-W*.184
 sign(q,mid-W*.149-.32,3.415,.316,W*.285,a,'ARYA',white,'Sans',620,4)
 sign(q,mid+W*.321+.325,3.415,.316,W*.606,a,'STEAKHOUSE',white,'Sans',580,4)
 const v=q.sub(mid,.311)
 v.disk(0,3.41,.018,.278,.278,gold,19,24)
 v.ring(0,3.41,.023,.251,.251,.021,paper,14,23,0,TAU)
 v.disk(0,3.41,.026,.213,.213,claret,1,22)
 if(l){
  for(let j=0;j<10;j++){
   const t=j*TAU/10
   v.ring(.116*sin(t),3.414+.116*cos(t),.029,.074,.074,.018,marble,14,11,0,TAU)
  }
  v.disk(0,3.41,.036,.052,.052,marble,14,12)
 }
}
// High's long elevation has independently spaced groups of piers.
// Measure offsets along the wall from its south corner.
function high(q,l){
 let G1=-16.45,G2=-5.809,G3=16.087
 const bays=[G1,G2,G3],W=[5.208,5.878,5.927],range=[-19.05,-13.87,-8.738,-2.886,13.135,19.05]
 q.box(0,6.411,-.279,depth,5.929,.581,rose,1)
 parapet(q,depth,range,l)
 for(let i=0;i<3;i++){
  let v=q.sub(bays[i],0),w=W[i]
  v.box(0,3.882,-.201,w,1.936,.488,rose,1)
  balcony(v.sub(0,.131),l)
  for(let s of [-1,1])pier(v.sub(s*(w-1.219)/2,-.01),l)
  if(i===2){
   arya(v,w,l)
   aryaDoors(v,w-2.421,l,true)
  }else{
   fanport(v,l,4,w-2.417,.863,23)
   if(i===1){
    plaque(v.sub(0,.073),l)
    sign(v,0,2.551,-.743,.478,.156,'514',paper,'Serif',647,6)
   }else{
    v.box(0,3.236,.009,w+.026,.384,.228,rose,1)
    sign(v,0,2.563,-.731,.451,.151,'516',gold,'Serif',633,4)
    let r=v.sub(-2.24,.004)
    r.box(0,3.496,.506,.101,.086,1.061,steel,17)
    r.box(0,3.357,.058,.079,.392,.111,steel,17)
    for(let d of [.296,.82])r.box(0,3.32,d,.016,.327,.02,steel,17)
    r.box(0,2.871,.578,.128,.694,.944,0x4e6f69,17)
    r.box(0,2.871,.578,.144,.614,.869,0xb8c2ad,17)
   }
  }
 }
 gallery(q.sub(-11.291,0),5.122,2,l)
 gallery(q.sub(5.106,0),15.712,6,l)
 q.box(-11.306,2.315,-.214,5.29,4.629,.428,rose,1)
 q.box(-11.31,.189,-.13,5.191,.381,.287,clay,M.BRICK)
 let p=q.sub(-10.021,0)
 p.arch(0,.161,.011,1.102,2.307,shade,M.STONE,21)
 p.arch(0,.162,.038,1.071,2.291,rose,1,20)
 p.box(-.416,1.058,.072,.071,.174,.044,steel,17)
 p.box(0,1.717,.049,.427,.133,.043,canopy,17)
 if(l)sign(p,0,1.727,.078,.363,.097,'SERVICE',white)
 q.box(5.119,3.916,-.114,16.177,2.094,.257,rose,1)
 let start=-2.901
 for(let i=0;i<=4;i++){
  let x=5.151+(i-1.5)*2.97
  const end=i===4?13.169:x-.568
  q.box((start+end)*.5,1.471,-.633,end-start,3.179,1.285,rose,1)
  q.box((start+end)*.5,.145,-.473,end-start,.29,.997,clay,5)
  if(i<4){
   const v=q.sub(x,0)
   v.box(0,2.859,-.238,1.274,.165,.445,rose,1)
   pane(v,0,1.185,.148,2.775,2,alabaster,23,l,-.299,.898,.124,0x858787)
   for(let s of [-1,1]){
    v.box(.258*s,1.944,-.218,.361,1.452,.021,slate,16)
    v.box(.269*s,.753,-.215,.482,.612,.024,milk,1)
   }
   v.box(0,1.501,-.18,.133,2.656,.042,alabaster,14)
  }
  start=x+.568
 }
}
export function fraternal(b,r,l){
 oneTwentyFour(b,l)
 const q=new Frame(b,east-width/2,front,pi),v=new Frame(b,east,front+depth/2,-pi/2)
 const w=width
 q.box(0,6.398,-.284,w,5.968,.582,rose,1)
 q.box(0,3.324,-.134,w,.825,.313,claret,17)
 parapet(q,w,[-w/2,-2.568,2.568,w/2],l)
 for(let x of [-4.443,0,4.443])balcony(q.sub(x,x?.148:.038),l)
 arya(q,w,l)
 let shift=(w-1.219)/4
 for(let j=-2;j<=2;j++){
  if(j!==-2)pier(q.sub(j*shift,0),l)
  if(j!==2)aryaDoors(q.sub((j+.5)*shift,0),shift-1.217,l,false)
 }
 high(v,l)
 // Party wall, low annex and light well.
 q.box(0,4.75,-depth+.176,w,9.434,.297,rose,1)
 q.box(-w/2+.154,4.745,-depth+.58,.269,9.495,1.114,rose,1)
 q.box(w/2-.179,4.755,-depth*.5,.315,9.521,depth-.329,rose,1)
 q.box(0,6.289,-depth*.5,w-1.714,5.803,depth-1.583,0x987a65,1)
 banquet(b,l)
 q.box(0,9.246,-depth*.5,w-.41,.161,depth-.456,0xaca99f,13)
 for(let j=0;j<3;j++){
  q.box(0,9.603,-9.713-j*6.237,5.216,.532,4.35,0xcbcac3,13)
  q.box(0,10.249,-9.732-j*6.237,4.817,1.215,3.268,0xaba69c,17)
 }
 for(let s of [-1,1]){
  let u=q.sub(s*2.846,-depth,pi)
  pane(u,0,3.481,4.181,7.45,5,alabaster,23,l,.001,6.388,.062)
  door(u,0,.033,1.224,2.741,milk,l,'',false,23)
 }
 q.box(0,.067,-1.475,w,.127,2.92,0x8f7e6c,14)
}
export function hallWalls(g){
 walls124(g)
 const q=new Frame(null,east-width/2,front,pi)
 let span=(width-1.219)/4
 g.rect(q,0,-(depth+10.401)/2,width-1.824,depth-10.401,.069)
 banquetWalls(g)
 for(let i=-2;i<=2;i++)g.rect(q,i*span,-.542,1.225,1.316,.097)
 const v=new Frame(null,east,front+depth/2,-pi/2)
 for(let [x,X] of [[-19.058,-17.817],[-15.085,-7.005],[-4.089,14.324],[17.823,19.055]]){
  g.rect(v,(x+X)*.5,-.553,X-x,1.211,.095)
 }
 g.rect(q,width/2-.593,-(depth+10.122)/2,1.28,depth-10.122,.103)
}

