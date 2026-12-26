// 383 at Waverley. The original white cornice and vertical 383 survive
// the fit outs. Variable bay spacing on the return is estimated. The
// customer line runs by the open counter, tables to the left as you enter.
import {Frame} from './mesh.js'
import {pi,cos,sin,min,max,tint,rng,M} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {iron,silver,paper,shell,reveal} from './millwork.js'
import {glazing,entry,tracklights,counter,tablet,displayCase} from './display.js'
const black=0x282423,red=0xbf281f,ecru=0xf8e5c0,blue=0x21416b,soya=0x3b2421
const white=0xe6dfda,gray=0xbbbbb1,cinder=0x6c675e,flax=0xd7ae7d,honey=0xc28346
const walnut=0x84502f,oak=0xb9814a,bamboo=0xe9bf87,pewter=0x817f75,amber=0xf09c3e
const W=7.616,D=41.08,H=6.941,C=W/2,B=.165
export const udon=(b,y=0)=>new Frame(b,324.684,-11.43,0,y)
const badge=()=>pic('383 seal',150,149,(g,w,h)=>{
 g.fillStyle='#c52617';g.fillRect(0,0,w,h)
 for(let i=0;i<4;i++)textFit(g,'丸亀製麺'[i],41+(i%2)*68,39+(i>>1)*68,65,61,'Heiti TC',400)
})
function letters(f,x,y,z,w,l){
 const stamp=badge()
 const name=pic('383 marque',633,67,(g,w,h)=>textFit(g,'MARUGAME UDON',w/2,h/2,622,63,'Sans',859,'#fff',1.6))
 const a=w*.097,b=w-1.36*a
 for(let i=0;i<(l===2?6:1);i++){
  f.front(x+(w-b)*.5,y,z+.015+i*.016,b,b*.106,i<5?0x3b3130:black,M.SIGN,name)
 }
 f.box(x+(a-w)*.5,y,z+.055,a,.983*a,.098,red,M.STONE)
 f.front(x+(a-w)*.5,y,z+.106,a,a*.991,0xffede4,M.LIT,stamp)
}
// The canopy is only as deep as the angled hangers. Keep the middle
// clear enough to see the transom through a web of metal and glass.
function canopy(v,x,w,l){
 const p=v.sub(x,0,0,3.312),d=1.102
 for(let z of [.025,d])p.box(0,0,z,w,.082,.082,pewter,M.METAL)
 let n=Math.ceil(w/1.44)
 if(l){
  p.flat(0,.007,d*.5,w-.054,d-.053,0x973f00,78,[0,0,1,1])
  p.b.quad(p.p(-w/2,0,0),p.p(w/2,0,0),p.p(w/2,0,d),p.p(-w/2,0,d),0x973f00,78,[0,-1,0],[0,0,1,1])
  p.box(0,.011,d+.035,w+.069,.042,.033,0x9ebbbe,M.METAL)
 }
 for(let i=0;i<=n;i++){
  let u=(i/n-.5)*(w-.116)
  p.box(u,-.029,d/2,.054,.104,d+.074,silver,M.METAL)
  if(i===0||i===n||!(i%2)){
   p.pipe([u,.65,-.183],[u,.037,d-.096],.014,silver,M.CHROME)
   if(l===2){
    p.box(u,.634,-.156,.098,.129,.123,silver,M.METAL)
    p.box(u,.057,d-.099,.091,.122,.085,pewter,M.METAL)
    p.disk(u,.057,d-.052,.018,.018,silver,M.CHROME,7)
   }
  }
 }
}
function plaster(f,w,y,l,full=true){
 let top=f.sub(w/2,0)
 top.box(0,(H+y)/2,-.176,w,H-y,.347,white,M.STUCCO)
 top.box(0,H-.031,-.073,w+.078,.147,.365,iron,M.METAL)
 top.box(0,H-.568,.052,w+.144,.138,.189,white,M.STONE)
 top.box(0,H-.706,.017,w+.109,.146,.146,0xd2cdca,M.STONE)
 if(l)for(let j=0;j<3;j++)top.box(0,H-.617-.061*j,.127-j*.023,w+.119,.028,.056,white,M.STONE)
 if(!full)return
 top.box(0,y+.064,.03,w-.462,.087,.141,0xdfd7cd,M.STONE)
}
function university(f,l){
 let a=.522,r=.591,w=W-a-r,x=w/2+a,h=4.842
 plaster(f,W,h,l)
 for(let [u,d]of [[a*.5,a],[W-r/2,r]]){
  f.box(u,2.424,-.164,d,h,.334,white,M.STUCCO)
  f.box(u,.225,-.119,d+.043,.39,.311,0xc4bfbc,M.STONE)
 }
 const v=reveal(f,x,w,B,h,.217,white)
 glazing(v,0,w,3.182,h,5,iron,l,.007,0,.053,.648)
 for(let s of [-1,1])glazing(v,s*(w+2.148)/4,(w-2.148)*.5,B,3.187,2,iron,l,0,0,.056,.36)
 entry(v,0,0,2.147,3.184,iron,l,'',true,2.426,B,true)
 sign(v,0,4.539,.079,.774,.351,'383',paper,'Sans',680,4)
 for(let j=0;j<3;j++)sign(f,W-.303,2.994-j*.328,.015,.243,.322,'383'[j],0x8d7054,'Fraunces',610,1)
 canopy(f,x,w+.358,l)
 letters(f,x,5.536,.004,5.496,l)
}
function waverley(f,l){
 let g=f.sub(W,0,-pi*.5)
 // The shorter Waverley canopy wraps the exposed corner. The rear of
 // the long shop is back-of-house and faces the service lane.
 let h=4.836,t=29.041,A=[.544,4.181,4.914,9.905,10.618,15.553,16.286,21.336,22.081,26.393]
 plaster(g,D,h,l,false)
 for(let j=0;j<=A.length;j+=2){
  let a=A[j-1]||0,b=A[j]||D
  g.box((a+b)/2,h/2,-.183,b-a,h,.366,white,M.STUCCO)
  g.box((a+b)/2,.26,-.053,b-a,.463,.179,gray,M.STONE)
  if(j===A.length)break
  let w=A[j+1]-b,x=b+w/2,v=reveal(g,x,w,.466,h,.195,white)
  g.box(x,.266,-.173,w,.49,.358,0xd6d0c6,M.STUCCO)
  g.box(x,.497,-.063,w+.022,.076,.248,white,M.STONE)
  glazing(v,0,w,.527,h,j?4:3,iron,l,.003,3.196,.074,.454)
  if(j===0)canopy(g,x,w+.202,l)
  if(j===2||j===4){
   // Frosted knee-height band above the restaurant equipment.
   v.front(0,1.132,.037,w,1.174,0x8060c0,78,[0,0,1,1])
   v.box(0,1.742,.043,w,.053,.045,iron,M.METAL)
  }
  if(j===0||j>=6)for(let s of [-1,1]){
   let c=v.sub(s*w*.26,.038)
   c.front(0,2.011,.006,.346,.343,0xfffbf3,M.SIGN,badge())
  }
 }
 letters(g,4.972,5.541,.009,5.629,l)
 // Gas service and a pair of flush service doors.
 for(let [x,w]of [[32.712,1.074],[38.575,1.713]]){
  g.box(x,1.248,.027,w+.125,2.264,.078,cinder,M.METAL)
  g.box(x,1.246,.067,w,2.197,.041,0x9b9b92,M.METAL)
  if(l){
   g.box(x-.359,1.117,.117,.171,.037,.073,iron,M.METAL)
   for(let i=0;i<8;i++)g.box(x,.458+.048*i,.091,w*.693,.031,.048,pewter,M.METAL)
   g.box(x,2.582,.138,w+.342,.076,.374,gray,M.METAL)
   sign(g,x,1.77,.096,.463,.132,'383',iron)
  }
 }
 if(l){
  for(let i=0;i<3;i++){
   let x=t-1.018+.331*i
   g.box(x,1.177,.127,.268,.421,.254,pewter,M.METAL)
   g.pole(x,.144,.128,1.056,.04,gray,M.METAL)
   g.disk(x,1.213,.265,.083,.083,iron,M.CHROME,12)
  }
  g.pole(36.578,.056,.149,6.667,.084,gray,M.METAL)
 }
}


// Trays with blue-rimmed bowls, toppings, chopsticks and iced tea.
function meal(f,l,i){
 f.box(0,.017,0,.406,.029,.311,black,M.MATTE)
 if(l<2)return
 let a=f.sub(-.038,0,i*.831,.032)
 a.pole(0,0,0,.081,.069,paper,M.STONE,.126,15)
 a.pole(0,0,.076,.009,.126,blue,M.STONE,.127,17)
 a.pole(0,0,.085,.013,.127,ecru,M.STONE,.13,17)
 a.pole(0,0,.095,.004,.117,soya,M.STONE,.116,14)
 for(let k=0;k<9;k++){
  a.ball(cos(k*2)*.057,.1,sin(k*2)*.068,.028,[0xc5a556,0x659845,amber,paper][k%4],M.MATTE,.011,.033,6)
 }
 for(let d of [-1,1])a.pipe([-.146,.103,d*.008],[.137,.11,d*.008],.004,honey,M.PLANK,.006)
 f.pole(.138,.087,.03,.142,.036,0xb58533,M.MATTE,.043,8)
 f.pole(.138,.087,.171,.013,.044,white,M.MATTE,.044,8)
 f.pole(.151,.09,.182,.067,.005,paper,M.MATTE)
}
function table(f,l,i){
 f.box(0,.72,0,.796,.067,.838,flax,M.MAPLE)
 f.box(0,.03,0,.441,.047,.421,iron,M.METAL)
 f.box(0,.346,0,.098,.69,.098,black,M.METAL)
 if(l){
  f.box(0,.83,.314,.204,.152,.115,walnut,M.PLANK)
  f.box(0,.916,.312,.156,.066,.063,paper,M.MATTE)
  f.pole(-.191,.262,.756,.13,.038,soya,M.MATTE,.034,9)
  f.pole(-.191,.262,.881,.043,.037,red,M.MATTE,.031,8)
  if(i!==1&&i!==5)meal(f.sub(-.189,-.043,pi/2,.755),l,i)
  if(i%2===0)meal(f.sub(.189,-.043,-pi/2,.755),l,i+1)
 }
}
function chair(f,l){
 f.box(0,.434,0,.479,.061,.442,black,M.PLANK)
 f.box(0,.825,-.212,.461,.181,.062,iron,M.PLANK)
 if(!l)return
 for(let s of [-1,1])for(let d of [-1,1])f.beam([s*.219,0,d*.217],[s*.191,d===1?.44:.91,d*.207],.041,.044,black,M.METAL)
 for(let k=-2;k<=2;k++)f.box(k*.063,.62,-.206,.032,.332,.037,iron,M.PLANK)
}
export function noodleTables(b,top,seat){
 const f=udon(b,B)
 for(let j=0;j<11;j++){
  let q=f.sub(.851,-1.503-2.095*j,pi*.5)
  top?.(q,j)
  for(let d of [-1,1])seat?.(q.sub(d*.612,0,d*pi*.5),j,d)
 }
 for(let j=0;j<4;j++){
  let q=f.sub(6.87,-16.903-2.098*j,pi*.5)
  top?.(q,j+11)
  for(let d of [-1,1])seat?.(q.sub(d*.613,0,d*pi*.5),j+11,d)
 }
}
// Brushed metal steam table on the right. Numbered signs show the
// sequence from ordering noodles to choosing tempura and checking out.
function kitchen(f,l){
 let v=f.sub(4.716,-8.148,pi/2),w=12.221,h=1.074
 counter(v,w,h,1.007,walnut,silver)
 for(let x of [-4.796,-2.113,.79,3.914]){
  let y=x<1.1?1.974:1.557
  v.box(x,y,-.628,2.413,.128,.769,pewter,M.METAL)
  if(!l)continue
  for(let s of [-1,1])v.pole(x+s*1.177,-.449,h,y-h,.031,silver,M.CHROME)
  v.box(x,y-.077,-.561,2.364,.032,.043,ecru,M.GLOW)
 }
 for(let k=0;k<3;k++){
  let q=v.sub(5.272-3.737*k,.491),z=.059
  if(l)for(let s of [-1,1])q.pole(s*.361,z,3.209,1.689,.015,black,M.METAL)
  q.box(0,2.993,z,1.438,.486,.073,black,M.PLANK)
  q.box(-.501,2.99,.1,.328,.341,.027,red,M.STONE)
  sign(q,-.5,2.987,.124,.241,.27,String(k+1),paper,'Sans',716,1)
  sign(q,.137,3.041,.105,.827,.154,['UDON','TEMPURA','CASHIER'][k],paper,'Sans',741,5,true)
  if(l===2)sign(q,.137,2.896,.106,.583,.136,['うどん','天ぷら','お会計'][k],paper,'Heiti TC',400,3)
 }
 // Hood, the back line and chalk menu boards with bowl illustrations.
 v.box(.055,3.003,-2.179,w+.091,.932,.473,iron,M.METAL)
 v.box(-.41,.776,-2.402,w-.882,1.22,.483,gray,M.STONE)
 v.box(.102,2.139,-1.978,w+.146,.123,.555,pewter,M.METAL)
 v.box(.082,.62,-1.971,w+.153,.971,.789,silver,M.METAL)
 if(l){
  for(let x of [5.991,3.382,.34,-2.801,-5.799]){
   v.box(x,2.839,-2.391,.075,3.704,.097,iron,M.METAL)
   v.box(x,2.159,-2.157,.061,.058,.473,silver,M.METAL)
  }
  // From Waverley the open shelves frame a view of the cooks.
  for(let j=0;j<9;j++){
   let x=5.857-1.36*j
   v.box(x,2.296,-2.027,.749,.214,.437,j%3===0?0xd7ac76:paper,M.STONE)
   v.box(x,2.417,-2.037,.795,.049,.48,j%2?red:blue,M.MATTE)
   if(l===2)for(let k=0;k<3;k++)v.pole(x+.498,-2.054,2.187+k*.071,.144,.176,white,M.STONE,.19,9)
  }
  for(let i=0;i<3;i++){
   const x=-1.773+2.968*i,n=v.sub(x,-2.427,pi)
   n.box(0,2.977,0,1.663,.751,.062,0x44322c,M.PLANK)
   n.box(0,2.981,.04,1.596,.677,.022,0xe2bd8e,M.PLANK)
   n.front(-.495,2.983,.057,.449,.452,paper,M.SIGN,badge())
   sign(n,.212,3.071,.056,.88,.181,['UDON','TEMPURA','HANDMADE'][i],black,'Sans',787,3)
   sign(n,.212,2.857,.056,.514,.152,['うどん','天ぷら','自家製'][i],black,'Heiti TC',400,2)
  }
 }
 for(let i=0;i<3;i++){
  const tex=pic('Noodle menu '+i,367,156,(g,w,h)=>{
   g.fillStyle=['#232122','#a82f1c','#252124'][i];g.fillRect(0,0,w,h)
   textFit(g,['MARUGAME UDON','MADE FRESH','TEMPURA'][i],w/2,18,248,18,'Sans',780,'#fff1d5',3)
   let list=[['Kake','Nikutama','Kitsune'],['Beef','Curry','Tonkotsu'],['Shrimp','Squid','Yam']][i]
   for(let j=0;j<3;j++){
    let x=63+j*121
    for(let [r,c]of [[42,'#f7eac4'],[39,'#213f59'],[37,'#e3cc98'],[31,'#654338']]){
     g.fillStyle=c;g.beginPath();g.arc(x,80,r,0,2*pi);g.fill()
    }
    for(let k=0;k<25;k++){
     g.fillStyle=['#e5a85e','#ffc96b','#b69032','#71b45b','#e89d67'][k%5]
     g.beginPath();g.arc(x+cos(k*3.86)*k,80+sin(k*3.86)*k,3+(k%6),0,2*pi);g.fill()
    }
    textFit(g,list[j],x,138,116,15,'Sans',675,'#fef6ed',1)
   }
  })
  v.front(4.589-i*2.258,3.001,-1.929,2.101,.843,0xfff7e4,M.LIT,tex)
 }
 if(!l)return
 for(let i=0;i<50;i++)v.box(-6.044+i*.247,.608,.521,.194,.78,.068,i%3===1?oak:honey,M.PLANK)
 displayCase(v,-.343,-.062,4.87,.496,.622,h,l,pewter)
 tablet(v,-4.277,.178,h,l)
 tablet(v,-5.291,.178,h,l)
 for(let i=0;i<5;i++){
  let x=3.063+i*.566
  v.pole(x,-1.882,1.12,.366,.249,silver,M.METAL,.252,12)
  v.pole(x,-1.882,1.485,.041,.266,pewter,M.CHROME,.244,12)
  v.pole(x,-1.882,1.522,.031,.052,iron,M.METAL)
 }
 for(let i=0;i<6;i++){
  let x=3.351+i*.397
  for(let j=0;j<(i%3+3);j++)v.pole(x,.123,1.078+j*.048,.082,.104,paper,M.STONE,.144,10)
 }
 for(let i=0;i<9;i++){
  let x=-2.467+i*.504
  v.box(x,1.119,-.051,.456,.076,.471,cinder,M.METAL)
  v.box(x,1.153,-.051,.421,.029,.437,0xc78c37,M.MATTE)
  v.box(x,1.135,.247,.302,.112,.034,paper,M.MATTE)
  if(l===2)for(let j=0;j<4;j++)v.pipe([x-.162+j*.093,1.18,.155],[x-.118+j*.092,1.219,-.224],.042,j%2?0xe9b553:0xd19542,M.MATTE,.021,6)
 }
}


function room(f,l){
 let d=27.552,h=4.955,p=f.sub(0,0,-pi*.5)
 f.box(C,B-.054,-d/2,W,.108,d,0xafa59b,M.CONCRETE)
 f.box(C,h,-d/2,W,.126,d,black,M.STUCCO)
 f.box(C,h/2,-d,W,h,.216,0xd2ab81,M.PLANK)
 f.box(.031,h*.5,-d/2,.13,h,d,0xc2ab95,M.STUCCO)
 f.box(C,B+.007,-.975,2.101,.014,1.256,iron,M.FABRIC)
 p.box(d/2,.709,.178,d,1.036,.119,oak,M.PLANK)
 for(let j=0;j<7;j++){
  let x=j*3.516+2.484
  p.box(x,2.709,.181,.112,4.288,.136,walnut,M.PLANK)
  if(!l)continue
  // Navy and ecru noren carry the udon characters over the oak panelling.
  for(let i=-1;i<=1;i++){
   let u=x+.82*i
   p.box(u,2.6,.291,.783,1.481,.026,j%3===0?ecru:blue,M.FABRIC)
   sign(p,u,2.578,.309,.698,.694,'うどん'[i+1],j%3===0?black:paper,'Heiti TC',400,0)
   if(l===2)p.front(u,3.268,.307,.781,.014,j%3===0?walnut:iron)
  }
  p.pipe([x-1.314,3.384,.294],[x+1.314,3.384,.294],.032,black,M.METAL)
 }
 for(let x of [.955,2.575,6.105])f.box(x,4.558,-13.755,.263,.202,27.272,cinder,M.METAL)
 for(let i=0;i<8;i++){
  let z=-1.571-3.352*i
  tracklights(f,3.388,z,4.184,5.767,4,l)
  if(!l)continue
  for(let x of [.956,3.77]){
   f.pole(x,z,2.586,1.643,.012,black,M.METAL)
   f.ball(x,2.473,z,.214,i%3===2&&x>2?0xe18443:0xffd298,M.GLOW,.332,.219,12)
   if(l===2)for(let j of [-1,1]){
    f.pole(x,z,2.465+j*.281,.047,.136,black,M.METAL,.13,11)
    f.pole(x,z,2.47+j*.209,.017,.172,walnut,M.METAL,.172,11)
   }
  }
 }
 if(l){
  const v=f.sub(5.143,-24.654)
  counter(v,3.344,1.119,.873,walnut,pewter)
  for(let x of [-1.035,0,1.035]){
   v.box(x,1.703,-.121,.933,1.127,.609,iron,M.METAL)
   v.box(x,1.958,.201,.849,.444,.086,red,M.METAL)
   v.front(x,1.966,.247,.326,.324,white,M.SIGN,badge())
   for(let i=-1;i<=1;i++)v.pole(x+.207*i,.184,1.569,.211,.025,silver,M.CHROME)
  }
 }
 kitchen(f,l)
}
export function marugame(b,r,l){
 let q=udon(b)
 shell(b,r,l,white,M.STUCCO,'NE')
 university(q,l)
 waverley(q,l)
 room(q,l)
 if(l)noodleTables(b,(v,i)=>table(v,l,i),v=>chair(v,l))
}

