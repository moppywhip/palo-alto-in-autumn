// Upper University, southeast side of Waverley. Two segments of the
// brick bank wall and the later four-storey office building at 428.
import {M,pi,TAU,sin,cos,abs,round,ceil,max,min,rng,tint} from './palette.js'
import {Frame,unit} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {shell,pane,door,reveal,bronze,silver,iron,paper,course} from './millwork.js'
import {glazing,entry,room,counter,tracklights} from './display.js'
import {bush} from './garden.js'
import {side,sides,wall,openings,vault,letters,crown,frameWindow,grille,ceilingLamp} from './eastMasonry.js'

const brick=0xa06046,stone=0x977160,frame=0x403631
function bankLetters(f,l,u,y){
 const q=f.sub(u,.431)
 const red=0xc3252a
 q.box(-1.208,y+.061,0,1.171,.751,.133,red,M.METAL)
 q.b.tri(q.p(-1.794,y-.309,.068),q.p(-1.208,y-.554,.068),q.p(-.622,y-.309,.068),red)
 for(let s of sides)q.beam([-1.21,y-.511,0],[-1.21+s*.564,y-.297,0],.072,.13,red,M.METAL)
 sign(q,-1.208,y+.043,.074,1.032,.622,'us',0xfafbf5,'Sans',850,-4,true,true)
 letters(q,.52,y+.066,.042,2.184,.778,'bank',0xf2f2e9,'Sans',798,-3,true)
 if(l)for(let x of [-1.212,.032,1.307])q.pipe([x,y,-.436],[x,y,.013],.05,frame,M.METAL,.05,7)
}

// Individual sprays over a continuous mat of ivy. The lower profile follows
// the clipped arches and subsides before the exposed brick at the east end.
export function ivy(f,l,w,H,profile,seed,plaque=0){
 let R=rng(seed)
 const n=ceil(w/.42)
 const points=[]
 for(let i=0;i<=n;i++){
  const u=w*i/n
  const h=min(H+.031,profile(u)+R.b(-.106,.115))
  points.push([u,h,H+R.b(-.079,.09),R.b(.081,.125)])
 }
 for(let i=0;i<n;i++){
  const [u,y,h,d]=points[i],[v,t,H2,D]=points[i+1]
  if(y>=h&&t>=H2)continue
  f.b.quad(f.p(u,y,d),f.p(v,t,D),f.p(v,H2,D),f.p(u,h,d),0x334a29,M.MOSS,
   unit(-f.v,.081,f.u),[u/2.365,y/2.365,v/2.365,H2/2.365],[.664,.725,.964,.99])
  if(!l)continue
  const count=ceil(max(h-y,.01)/(l===2?.264:.457))
  for(let k=0;k<=count;k++){
   let x=u+R()*(v-u),z=d+R.b(.02,.139),Y=y+(h-y)*k/count
   let face=f.a+R.b(-.324,.317),up=R.b(.091,.533)
   let sz=R.b(.542,.841)*(l===1?1.32:1)
   const color=tint(R.pick([0x304628,0x425f30,0x55622b,0x354f2e,0x4d6633,0x566637,0x445327]),R.b(.884,1.142))
   const p=f.p(x,Y+R.b(-.082,.073),z)
   f.b.spray(p,face,R.b(-.381,.239),sz,sz*R.b(.813,1.18),R.b(-1,1),color,M.SHRUB,unit(-sin(face),up,cos(face)),R.b(.784,1.102),k%2)
   if(l===2&&(k===0||R()<.247)&&abs(x-plaque)>1.88){
    let N=unit(-sin(face),R.b(-.112,.341),cos(face))
    f.b.spray(f.p(x,Y-.127,z+.069),face,R.b(-.55,.34),.436,.522,R.b(-.713,.561),0x6b762e,M.SHRUB,N,.954)
   }
  }
 }
}

function ATM(q,l){
 const red=0xb72029
 q.box(0,1.293,.034,1.156,2.156,.221,0x505054,M.METAL)
 q.box(0,1.898,.137,1.076,.897,.082,0x243f69,M.METAL)
 q.box(0,1.286,.138,.936,1.093,.182,0x888b8e,M.METAL)
 q.box(0,1.512,.24,.548,.457,.079,0x252b32)
 q.front(0,1.51,.285,.47,.365,0x4678a9,M.GLOW)
 q.box(0,1.032,.297,.892,.171,.249,0x424b51,M.METAL)
 sign(q,0,2.084,.191,.538,.225,'ATM',paper,'Sans',674,4,true)
 if(l<2)return
 sign(q,0,1.529,.299,.292,.083,'us bank',paper,'Sans',682,1,true)
 for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)
  q.box(i*.037,1.131,.274+j*.046,.029,.014,.027,i||j!==2?silver:red,M.METAL)
 for(let i=-1;i<=1;i+=2){
  q.front(i*.348,1.444,.241,.138,.031,iron)
  q.front(i*.376,1.513,.241,.039,.025,0x64d77b,M.GLOW)
 }
 q.box(0,.682,.177,.803,.162,.136,0x353636,M.METAL)
 q.front(0,.703,.251,.433,.037,iron)
 q.box(.319,1.13,.336,.201,.027,.109,iron)
}

// Triplets of recessed windows have a course of radial soldier bricks
// and a metal fanlight with a half-round frame above the door rail.
function bankFront(f,l,w,H,centres,doorIndex=-1,atmIndex=-1){
 let u=0
 for(let [j,x] of centres.entries()){
  const r=.77,spring=2.413,sill=j===doorIndex||j===atmIndex?.159:.484
  wall(f,u,x-r,0,H,brick,M.BRICK)
  wall(f,x-r,x+r,0,sill,brick,M.BRICK)
  let q=vault(f,l,x,r*2,sill,spring,r,H,.332,brick,M.BRICK,0x915039,.196)
  for(let s of sides){
   f.box(x+s*.863,1.306,.037,.175,2.116,.107,0x88442d,M.BRICK,29)
   f.box(x+s*.856,spring-.087,.042,.26,.169,.204,stone,M.STONE)
  }
  q.front(0,2.519,-.085,1.624,1.446,0x544c46,M.GLASS)
  q.ring(0,spring,-.005,r-.084,r-.084,.068,frame,M.METAL,l?18:8)
  if(l)for(let k=1;k<4;k++)q.beam([0,spring,.001],[(r-.037)*cos(k*pi/4),spring+(r-.03)*sin(k*pi/4),.001],.04,.051,frame,M.METAL)
  if(j===doorIndex){
   door(q,0,0,1.521,spring,frame,l,'',true,23,false,.228)
   sign(q,0,2.651,.059,.518,.202,'400',paper,'Sans',529,7)
   sign(q,0,1.823,.087,.974,.182,'PALO ALTO',paper,'Sans',749,5)
  }else if(j===atmIndex){
   q.front(0,1.291,0,1.544,2.344,0x55392e,M.METAL)
   if(l)ATM(q,l)
  }else pane(q,0,1.51,sill,spring,2,frame,41,l,.018,1.817,.056,0xa99783)
  f.box(x,sill-.032,.013,1.684,.096,.174,stone,M.STONE,29)
  u=x+r
 }
 wall(f,u,w,0,H,brick,M.BRICK)
 f.box(w/2,H-.152,-.006,w+.007,.279,.189,0x90523e,M.BRICK)
}

const westHedge=[[4.819,6.536],[20.642,8.385]]
export function bankNav(g){
 const row=g.city.b.find(r=>r[0]===59695)
 const f=side(null,row,1)
 for(let [x,w] of westHedge)g.rect(f,x,.407,w,.693,.052)
}

export function bank(b,r,l){
 const n=side(b,r),w=n.len,h=r[2]
 shell(b,r,l,brick,M.BRICK,'SW')
 bankFront(n,l,w,h,[7.887,10.126,12.361],1)
 ivy(n,l,w,h+.087,x=>x<5.418?1.164:x<14.756?3.335-.126*cos(x*pi):.814,400,17.624)
 bankLetters(n,l,17.247,4.947)
 const v=side(b,r,1)
 bankFront(v,l,v.len,h,[9.302,11.702,14.102],1,2)
 ivy(v,l,v.len,h+.067,x=>x<7.996?.886:x<15.647?3.372-.13*cos(x*pi):.986,400.3,3.941)
 bankLetters(v,l,3.763,4.923)
 if(!l)return
 for(let q of [n.sub(6.364,.031),v.sub(7.96,.032)]){
  q.box(0,1.748,.072,.383,.521,.134,0x583729,M.METAL)
  q.front(0,1.749,.144,.339,.49,0xf3f0df)
  q.front(0,1.906,.15,.308,.094,0x212e56)
  sign(q,0,1.907,.158,.228,.064,'us bank',paper,'Sans',819,4)
  q.front(0,1.844,.155,.313,.019,0xc13427)
  if(l===2)for(let i=0;i<6;i++)q.front(0,1.792-i*.036,.155,.224,.016,frame)
 }
 const R=rng(400)
 for(let [u,W] of westHedge){
  v.box(u,.206,.411,W,.132,.736,0x96604a,M.BRICK)
  const n=ceil(W/.594)
  for(let j=0;j<n;j++)bush(v,u+W*((j+.5)/n-.5),.207,.402,.423,R.b(.597,.871),0x576332,R,l)
 }
}

export function bankEast(b,r,l){
 let f=side(b,r).sub(0,-.008)
 const w=r[4][2]-373.223
 shell(b,r,l,brick,M.BRICK,'S')
 bankFront(f,l,w,r[2],[2.529,4.711,6.893])
 ivy(f.sub(7.815,0),l,w-7.815,r[2]-.029,x=>max(1.061,5.345-1.922*x),400.76)
 if(l){
  grille(f,9.022,.917,.042,.717,1.064,0x583f32,l)
  f.pole(1.113,.086,.131,r[2]-.227,.063,0x7d442f,M.METAL)
  f.box(5.846,1.497,.102,.282,.493,.096,0x753029,M.METAL)
  sign(f,5.846,1.497,.157,.225,.128,'FDC',paper,'Sans',752,2)
 }
}

// The west-facing island shows the open shelves and three wire stools;
// taller cabinets behind use the back-lit display, integrated ovens,
// inset pulls and light-oak finish visible on Indoorra's showroom page.
function cabinetry(f,l){
 const oak=0xc6a47d,birch=0xe3c49a,top=0xe6dfd4,choc=0x644b38
 room(f,11.626,3.902,6.568,0xb9b0a1,0x978c81,0xd3c9bf)
 if(!l)return
 f.box(0,1.708,-6.422,10.116,3.123,.339,choc,M.PLANK)
 f.box(0,.637,-6.193,9.962,.914,.882,oak,M.MAPLE)
 f.box(0,1.097,-6.195,9.979,.069,.936,top,M.TRAVERTINE)
 f.front(0,1.784,-6.231,4.437,1.353,0xe9ddce,M.TRAVERTINE)
 for(let j=-6;j<=6;j++){
  const u=j*.753
  if(abs(j)>=3){
   let y0=.273
   for(let h of [1.059,.714,1.087]){
    const oven=abs(j)===3&&h===.714
    f.box(u,y0+h*.5,-5.952,.738,h-.014,.422,oven?0x2d2927:oak,oven?M.METAL:M.MAPLE)
    if(oven){
     f.front(u,y0+h*.484,-5.721,.672,.427,0x292725,M.GLASS)
     f.box(u,y0+.535,-5.68,.587,.038,.077,silver,M.CHROME)
     f.front(u,y0+.632,-5.724,.107,.043,0xe9edeb,M.GLOW)
     for(let x of sides)f.disk(u+x*.209,y0+.633,-5.731,.032,.032,silver,M.CHROME,8)
    }
    y0+=h
   }
  }else{
   for(let [y,h] of [[.611,.824],[2.843,.627]])f.box(u,y,-5.928,.746,h,.395,oak,M.MAPLE,29)
   f.box(u,.967,-5.721,.452,.019,.063,choc,M.METAL)
   f.box(u,2.512,-6.046,.737,.039,.317,0xffdfb8,M.GLOW)
   f.box(u,2.041,-6.071,.738,.029,.292,birch,M.PLANK)
   if(l===2)for(let i of [-1,0,1])f.pole(u+i*.124,-6.051,2.067,.149,.045,0xece4d5,M.LIMESTONE,.048,8)
  }
 }
 f.box(0,1.115,-5.946,.712,.067,.343,choc,M.METAL)
 f.pole(0,-6.129,1.1,.49,.026,iron,M.METAL)
 f.pipe([0,1.579,-6.126],[0,1.57,-5.922],.026,iron,M.METAL)
 f.pole(0,-5.914,1.491,.112,.025,iron,M.METAL)
 f.box(-2.54,.65,-2.752,4.537,.939,1.238,oak,M.MAPLE)
 f.box(-.474,.693,-2.711,5.544,.977,1.288,choc,M.PLANK)
 f.box(-.236,1.175,-2.711,8.572,.131,1.46,top,M.TRAVERTINE)
 f.box(-4.489,.673,-2.725,.122,1.027,1.446,top,M.TRAVERTINE)
 for(let i=0;i<5;i++){
  const u=-3.843+i*.613
  f.box(u,.663,-2.213,.032,.891,.434,oak,M.PLANK)
 }
 f.box(-2.609,.684,-2.238,2.528,.042,.461,birch,M.PLANK)
 for(let x of [-.271,.447,1.191,1.889]){
  f.pole(x,-1.791,.828,.072,.23,0x563924,M.PLANK,.23,11)
  for(let s of sides)for(let z of sides)f.pipe([x+s*.213,.16,-1.794+z*.202],[x+s*.115,.859,-1.794+z*.116],.012,iron,M.METAL,.012,5)
  f.box(x,.408,-1.658,.314,.027,.025,iron,M.METAL)
 }
 for(let i=0;i<4;i++)f.box(0,3.872,-.871-1.551*i,10.144,.023,.034,0xffedda,M.GLOW)
 f.box(3.212,1.368,-2.452,.518,.309,.32,0x463d32,M.STONE)
 let R=rng(432)
 for(let s of sides){
  f.pole(s*5.088,-2.875,.158,.509,.236,0x837062,M.STONE,.326,10)
  for(let i=0;i<9;i++){
   const a=TAU*i/9,dy=R.b(1.49,2.321)
   let p=[s*5.088+.352*cos(a),dy,-2.875+.293*sin(a)]
   f.pipe([s*5.088,.599,-2.875],p,.014,0x52613f,0,.007,5)
   f.b.spray(f.p(...p),a,.127,.557,.918,R.b(-.363,.4),0x3f6033,M.SHRUB,unit(-sin(a),.382,cos(a)))
  }
 }
}

function showroom(f,l){
 const trim=0x917162
 const bays=openings(f,12.124,0,4.276,trim,M.STONE,[
  [.711,3.644,.171,3.284,.189],[4.503,7.478,.16,3.287,.475],[8.354,11.402,.169,3.287,.197]
 ])
 for(let x of [.31,4.064,7.916,11.752]){
  f.box(x,.527,.038,.623,.807,.147,0x614737,M.STONE)
  for(let j=0;j<3;j++)f.front(x,1.037+j*.812,.035,.621,.041,0x674939)
 }
 sign(f,.343,1.412,.132,.417,.187,'432',0xe4dccb,'Sans',632,6)
 if(l)cabinetry(f.sub(6.053,-.014),l)
 for(let [i,q] of bays.entries()){
  if(!l){q.front(0,1.703,.014,q.w,3.141,0x352e29,M.GLASS);continue}
  if(i!==1)glazing(q,0,q.w,.201,3.257,1,frame,l,0,2.727,.071,.464)
  else{
   entry(q,0,0,2.054,3.279,frame,l,'',true,2.619,.16,true)
   for(let s of sides)glazing(q,s*1.258,.452,.166,3.262,1,frame,l,0,2.619,.057)
   sign(q,0,2.927,.123,2.297,.369,'INDOORRA',0xf7eee2,'Sans',421,8,false,true)
  }
 }
 if(l===2){
  sign(bays[0],0,1.764,.089,1.953,.293,'INDOORRA',0xf7eee2,'Sans',422,9)
  sign(bays[0],0,1.587,.089,1.977,.103,'KITCHENS  /  CABINETRY',0xf2eee2,'Sans',513,12)
  f.flat(6.003,.161,.013,2.324,.831,0x483a31,M.FABRIC)
 }
}

export function office428(b,r,l){
 const finish=0xb27b5b,trim=0x9f8171,rose=0xb99981,lintel=0x865747
 const f=side(b,r),W=f.len,h=r[2]
 shell(b,r,l,finish,M.BRICK,'S')
 showroom(f,l)
 wall(f,0,12.124,4.271,14.397,finish,M.BRICK)
 for(let j=0;j<3;j++){
  for(let x of [2.204,6.049,9.918]){
   const y=5.586+j*3.412
   frameWindow(f,x,y,2.901,2.222,frame,l,3,0x718486,y+.446)
   if(l){
    f.box(x,y+1.246,.019,3.241,.194,.205,0x925339,M.BRICK,29)
    f.box(x,y-1.247,.033,3.323,.116,.21,lintel,M.BRICK,29)
   }
  }
 }
 const e=f.sub(12.123,.079),w=W-12.123
 for(let s of sides){
  const u=w/2+s*2.251
  e.box(u,3.935,-.049,1.318,7.897,.292,trim,M.STONE)
  for(let i=0;i<6;i++)e.box(u,.787+i*1.236,.067,1.273,1.168,.188,tint(rose,1-.007*i),M.STONE,29)
 }
 const a=vault(e,l,w/2,3.24,.16,5.303,1.635,7.913,1.046,rose,M.STONE,trim,.136)
 e.box(w/2,4.277,-.048,3.254,1.215,.26,0x775041,M.STONE)
 letters(e,w/2,4.283,.102,1.486,.561,'428',0xd9b284,'Fraunces',425,7)
 a.front(0,5.624,-.078,3.349,2.806,0x665340,M.GLASS)
 a.ring(0,5.291,.027,1.492,1.473,.126,frame,M.METAL,24)
 for(let i=0;i<6;i++)a.beam([0,5.298,.022],[1.52*cos(pi*i/6),5.296+1.52*sin(pi*i/6),.023],.043,.055,frame,M.METAL)
 a.box(0,5.312,.028,3.225,.113,.14,frame,M.METAL)
 door(a,0,.013,1.994,3.715,frame,l,'',true,23,true,.154)
 for(let s of sides)pane(a,s*1.311,.621,.158,3.73,1,frame,23,l,.047,2.413,.068)
 a.flat(0,.172,.644,2.551,.797,0x51443b,M.FABRIC)
 if(l){
  e.box(.536,1.55,.186,.491,.587,.153,iron,M.METAL)
  sign(e,.536,1.728,.27,.34,.111,'428',paper,'Sans',521,5)
  for(let i=0;i<4;i++)e.front(.537,1.577-i*.061,.27,.355,.022,0xc0b7ac)
  ceilingLamp(e,w*.5,3.795,-.59,.489,.581)
 }
 wall(e,0,w,7.838,14.381,finish,M.BRICK)
 for(let j=0;j<2;j++)frameWindow(e,w/2,9.115+3.467*j,3.448,2.241,frame,l,3,0x74858a,9.57+3.467*j)
 course(f,W/2,14.478,.086,W+.063,rose,[[0,.204,.259],[.174,.128,.429,.824],[.28,.091,.731,1.066],[.397,.157,.824],[.53,.09,.928]])
 wall(f,0,W,14.33,h,finish,M.BRICK)
 if(l)for(let j=0;j<28;j++)f.box(.37+j*.64,14.613,.283,.166,.261,.528,trim,M.STONE,30)
 crown(f,W,h,rose,.213)
}
