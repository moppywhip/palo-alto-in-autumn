// Teal double doors, white return, low tiled corner at the break in
// the arcade and the sign under its end grain.
import {glass} from './display.js'
import {M,pi,cos,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {wildseed,entryFrame,louvers} from './wildPlan.js'

const white=0xf8f3e6,snow=0xfffbf4,teal=0x07655f,brass=0xac804f
const plank=M.PLANK,metal=M.METAL,iron=0x262525
const logotype=()=>pic('wildseed • transom',592,74,(g,w,h)=>{
 g.fillStyle='#faf3e8';g.fillRect(0,0,w,h)
 g.lineWidth=1.84;g.strokeStyle='#b98958';g.strokeRect(2,2,w-4,h-4)
 for(let side of [-1,1]){
  g.save();g.translate(w*.5+side*259,h*.5);g.scale(side,1)
  g.strokeStyle='#236963';g.lineWidth=2.22
  for(let i of [-1,1]){
   const x=20*i
   for(let j=-2;j<=2;j++){
    g.beginPath();g.moveTo(x-6,j*11.54);g.lineTo(x+6,j*11.54);g.stroke()
   }
  }
  for(let j=0;j<5;j++){
   g.beginPath();g.moveTo(-8.7,-29+11.31*j);g.lineTo(0,-20+11.31*j)
   g.lineTo(8.7,-29+11.31*j);g.stroke()
  }
  g.restore()
 }
 g.fillStyle='#b99569';g.fillRect(w*.5-155,12,1.7,47)
 textFit(g,'wildseed',w*.5,h*.492,319,44,'Sans',314,'#a57540',6.85)
})
const bill=()=>pic('wildseed • reception',181,246,(g,w,h)=>{
 g.fillStyle='#f8f5ed';g.fillRect(0,0,w,h)
 textFit(g,'wildseed',w/2,23,102,17,'Sans',396,'#815629',2.95)
 g.strokeStyle='#387472';g.strokeRect(13,40,w-26,1)
 const r=rng(35215)
 for(let [j,label]of ['BRUNCH','LUNCH','DINNER'].entries()){
  textFit(g,label,w/2,55+j*61,80,8,'Sans',610,'#387472',2.1)
  for(let i=0;i<5;i++){
   g.fillStyle=i%2?'#867860':'#a49787'
   g.fillRect(21,67+i*7.24+61*j,r.b(64,121),1.9)
   g.fillRect(150,67+i*7.24+61*j,9,1.9)
  }
 }
})
function slab(f,u,b,h,w,d,z,c,l){
 f.box(u,(b+h)/2,z,w,h-b,d,c,plank)
 if(!l)return
 for(const s of [-1,1]){
  const q=f.sub(u,z,s<0?pi:0),t=d*.5+.017
  for(const k of [-1,1]){
   q.box(k*(w/2-.039),(b+h)/2,t,.077,h-b,.037,tint(c,k<0?1.06:.876),plank)
   q.box(0,(b+h)/2+k*((h-b)/2-.034),t-.002,w-.114,.067,.036,c,plank)
  }
 }
}
// The controls are attached to the moving sash, including the opening
// side of the threshold push plates and glazing strip.
function doors(f,l){
 const R=wildseed.opening/2,h=2.348
 const q=f.sub(0,-wildseed.recess)
 q.box(0,.012,0,1.989,.026,.279,0xb4996b,M.STONE)
 q.box(0,h+.052,-.01,1.915,.114,.161,teal,plank)
 for(const side of [-1,1]){
  const pivot=q.sub(side*R,0),leaf=pivot.sub(-side*R*.5,0)
  q.box(side*(R+.048),h*.5,-.007,.104,h+.014,.19,teal,plank)
  const first=f.b.vi
  glass(leaf,0,R-.161,.643,h-.122,0,.219)
  for(const s of [-1,1]){
   leaf.box(s*(R*.5-.052),1.177,0,.092,2.312,.085,teal,plank)
   if(l===2)leaf.box(s*(R*.5-.101),1.44,.023,.013,1.624,.041,0x558978,plank)
  }
  slab(leaf,0,.028,.648,R-.049,.053,0,teal,l)
  leaf.box(0,h-.078,.001,R-.068,.124,.105,teal,plank)
  if(l){
   const x=-side*(R*.5-.071)
   for(const y of [.197,1.26,2.114])leaf.pole(side*(R*.5-.029),.048,y,.087,.017,brass,metal,.017,6)
   leaf.box(x,1.019,.063,.056,.277,.033,brass,metal)
   leaf.pole(x,.125,.848,.431,.019,0xc6c3af,M.CHROME,.019,9)
   for(const y of [.864,1.249])leaf.pipe([x,y,.041],[x,y,.124],.016,0xbba580,M.CHROME)
   leaf.box(0,.986,-.081,R-.128,.038,.041,0x927a53,metal)
   leaf.box(x,1.017,-.088,.048,.187,.036,brass,metal)
   leaf.box(.145*side,h-.157,-.096,.369,.094,.084,0xad9671,metal)
   leaf.pipe([.291*side,h-.107,-.107],[.13*side,h+.061,-.162],.012,0xa49d86,metal)
   if(side<0){
    leaf.box(0,1.823,-.017,.561,.324,.012,0xf5f2e7,M.FABRIC)
    leaf.pole(0,.003,1.654,.336,.006,0xb3b3af,metal)
    leaf.front(0,1.869,.023,.179,.026,teal)
    for(let i=0;i<4;i++)leaf.front(0,1.816-i*.028,.026,.298+.058*cos(i),.011,0x969079)
   }
  }
  for(let j=first;j<f.b.vi;j++){
   f.b.v[j*5+3]=side*(4096+pivot.x)
   f.b.v[j*5+4]=4096+pivot.z
  }
 }
}
function porch(f,l){
 const q=entryFrame(f.b)
 doors(q,l)
 for(let s of [-1,1]){
  const w=s===1?.614:.822,x=s*(1.016+w*.5)
  slab(q,x,.002,.643,w,.108,-.12,teal,l)
  glass(q,x,w,.643,2.204,-.141,.157)
  q.box(x,2.287,-.119,w+.065,.193,.142,teal,plank)
  q.box(s*(1.021+w),1.177,-.117,.087,2.357,.177,teal,plank)
 }
 const top=0x146f66
 q.box(-.061,2.424,-.114,3.826,.088,.165,top,plank)
 q.box(-.139,2.66,-.091,4.362,.451,.234,white,plank)
 q.box(-1.986,1.25,-.084,.201,2.497,.226,snow,plank)
 q.box(1.842,1.241,-.069,.309,2.482,.274,snow,plank)
 q.box(2.061,1.248,-.086,.071,2.492,.154,white,plank)
 q.box(1.992,2.27,-.069,.164,.498,.204,white,plank)
 glass(q,2.011,.091,.564,2.118,-.113,.21)
 slab(q,1.984,.003,.585,.195,.108,-.072,snow,l)
 const fz=.328
 q.box(-.064,2.686,fz,2.912,.38,.112,brass,metal)
 q.front(-.064,2.686,fz+.06,2.891,.363,snow,M.SIGN,logotype())
 q.box(1.827,1.412,.116,.262,.356,.073,white,plank)
 q.front(1.827,1.418,.157,.228,.309,snow,M.SIGN,bill())
 q.box(.014,2.563,-.296,.439,.172,.117,white,metal)
 sign(q.sub(0,0,pi),0,2.559,.358,.299,.137,'EXIT',0x0b864e,'Sans',771,0)
 if(!l)return
 for(const x of [-1.888,1.743]){
  q.box(x,2.863,.228,.22,.137,.18,iron,metal)
  q.box(x,2.801,.26,.184,.059,.146,0xffeabe,M.GLOW)
  q.box(x,2.739,.367,.113,.041,.081,0x988576,metal)
 }
 sign(q,.972,1.761,-.029,.066,.048,'110',0xf0d295,'Sans',527,1)
 q.flat(0,.019,.315,1.878,.647,0x826147,M.FABRIC)
}
function panes(f,x,X,n,h,l,i){
 const w=(X-x)/n,yy=.744,z=-.098,c=i%2===0?snow:white
 glass(f,(x+X)/2,X-x,yy,h,z,.138)
 f.box((x+X)*.5,yy/2,z-.03,X-x,yy,.219,white,plank)
 for(let j=0;j<=n;j++){
  const u=x+w*j
  f.box(u,(h+yy)/2,z,.106,h-yy+.019,.139,c,plank)
  if(j===n||!l)continue
  const t=u+w*.5,blind=.066+(i===0&&j===1?.182:i%3===1?.058:0)
  f.box(t,h-blind*.5,z-.121,w-.084,blind,.046,0xece7d5,M.FABRIC)
  f.box(t,h-blind-.014,z-.128,w-.07,.019,.059,0xdbd6c7,metal)
  f.box(t,h-.032,z-.083,w-.031,.065,.082,white,metal)
  f.box(t,yy+.018,z-.008,w-.093,.042,.156,tint(white,.934),plank)
  if(l===2){
   for(const K of [-1,1]){
    f.box(t+K*(w*.5-.063),1.537,z+.042,.019,h-yy-.076,.043,snow,plank)
    f.box(t+K*(w*.5-.08),yy*.5,-.25,.073,yy,.043,c,plank)
   }
   f.box(t,.121,-.253,w-.062,.112,.057,c,plank)
   f.box(t,yy-.129,-.237,w-.051,.128,.086,c,plank)
   if(i%3===1)f.pipe([t+w*.432,h-.064,z-.147],[t+w*.432,h-.46,z-.147],.004,0x8b765e,metal)
  }
 }
 f.box((x+X)*.5,yy-.018,z-.029,X-x+.069,.055,.38,snow,plank)
}
function beamEnd(f,x,h,l){
 f.box(x,1.297,-.127,h>2.8?.354:.261,2.591,.302,white,plank)
 f.box(x,1.332,-.32,.292,2.663,.131,snow,plank)
 if(l===2)for(const v of [-1,1])for(let y of [2.237,2.471])
  f.box(x+v*.07,y,-.393,.029,.026,.024,0xb9b2a4,metal)
}
function speaker(f,x,z){
 const v=f.sub(x,z,-.216)
 v.box(0,2.466,0,.178,.145,.159,iron,M.MATTE)
 v.disk(0,2.459,.083,.067,.062,0x130f0d,metal)
 v.disk(0,2.462,.085,.049,.045,0x3a332e,M.FABRIC)
}
export function wildFront(f,l){
 porch(f,l)
 const q=f.sub(0,80.54)
 let start=171.681
 for(let [i,x]of louvers.entries()){
  panes(q,start,x-.126,i===0?2:3,2.184,l,i+2)
  beamEnd(q,x,2.57,l)
  start=x+.137
 }
 q.box(180.778,2.409,-.137,18.41,.492,.314,white,plank)
 q.box(180.756,2.432,-.321,18.311,.416,.095,snow,plank)
 q.box(180.756,2.192,-.316,18.317,.085,.133,tint(white,.963),plank)
 const z=171.56,Q=f.sub(z,0,pi/2)
 for(let [i,[a,b,n]]of [[65.203,68.231,2],[68.569,72.632,3],[72.984,76.319,3]].entries()){
  panes(Q,a,b,n,2.258,l,i)
  beamEnd(Q,a-.167,2.804,l)
 }
 Q.box(64.82,1.377,-.093,.967,2.756,.197,white,plank)
 Q.box(70.297,2.597,-.151,11.984,.676,.292,white,plank)
 Q.box(70.285,2.365,-.309,11.988,.276,.09,snow,plank)
 if(l){
  speaker(q,172.248,.074)
  speaker(q,179.714,.136)
  speaker(Q,70.511,.117)
  speaker(Q,75.974,.116)
 }
}

// The corner itself is uncovered. A short run of tiled eave projects
// over the nameboard, then the open slats of the pergola take over.
export function cornerRoof(f,l){
 const w=0x665548,r=rng(32011),wood=0x53493d
 // All heights here are relative to the finished parquet.
 const Z=81.351,z=75.144,L=170.924,R=177.732
 const y=t=>2.767+.206*(Z-t),h=y(z)
 f.b.quad(f.p(L,y(Z),Z),f.p(R,y(Z),Z),f.p(R,h,z),f.p(L,h,z),0xb66b48,M.TILE)
 f.box((L+R)/2,2.677,Z-.057,R-L,.153,.149,wood,plank)
 for(const X of [L,R])f.beam([X,y(Z)-.082,Z],[X,h-.082,z],.175,.12,w,plank)
 if(l){
  for(let i=0;i<33;i++){
   const x=L+(i+.5)*(R-L)/33
   f.pipe([x,y(Z)+.006,Z],[x,h+.007,z],.072,tint(0xc66b43,r.b(.73,1.167)),M.TILE,.058,7)
   if(l===2)f.pipe([x,y(Z)+.003,Z+.005],[x,y(Z)+.008,Z+.009],.047,0x4d3028,M.TILE,.044,7)
  }
  for(let i=0;i<15;i++){
   const x=L+(i+.5)*(R-L)/15
   f.beam([x,2.604,Z-.022],[x,2.813,80.297],.172,.095,wood,plank)
  }
  for(let i=0;i<13;i++){
   const t=76.519+i*.371
   f.box(171.431,y(t)-.229,t,1.046,.183,.114,wood,plank)
  }
  f.box(171.177,2.907,78.642,.193,.174,4.981,tint(w,.883),plank)
  f.box(171.146,2.982,78.594,.231,.154,5.441,wood,plank)
  for(let i=0;i<6;i++)f.box(171.186,3.087+i*.185,78.812-i*.437,.419,.194,4.621-i*.871,tint(0x82705a,.892+.047*i),plank)
 }
 const oak=0x655843
 for(let x of [171.841,174.221,176.604]){
  f.beam([x,2.607,81.194],[x,2.638,83.005],.156,.133,oak,plank)
  f.pipe([x,2.764,80.972],[x,2.616,82.99],.016,tint(oak,.713),metal)
 }
 for(let j=0;j<9;j++)f.box(174.605,2.699,81.365+j*.192,6.238,.122,.088,tint(oak,r.b(.716,1.044)),plank)
 // The line continues over the lean-to beyond the lower sign.
 for(const [a,b]of [[64.292,75.25],[75.148,76.129]]){
  const z=(a+b)/2
  f.box(173.537,2.994,z,3.981,.129,b-a,0x82654b,M.ROOF,31)
  f.box(174.291,3.301,z,.202,1.191,b-a,0x84694f,plank)
 }
}
