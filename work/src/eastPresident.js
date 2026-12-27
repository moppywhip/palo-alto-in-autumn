// The former Hotel President at Cowper. Local u increases toward the
// Varsity. Seven low glazed bays sit below six-storey stucco end pavilions,
// tied together by the projecting dark timber gallery at the sixth floor.
import {M,pi,TAU,sin,cos,min,max,abs,ceil,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver,bronze,pane,door,shell,course,tiles} from './millwork.js'
import {glazing,glass,entry,room,counter,tracklights} from './display.js'
import {bush,pots} from './garden.js'
import {canopy} from './props.js'
import {side,sides,openings,wall,crown,balcony,ceilingLamp,twoTop} from './eastMasonry.js'

const white=0xf5eee2,sand=0xdecfb9,clay=0xae6243,walnut=0x48332a,bronzed=0x785037,metal=0x282829
const W=38.2,D=16.9,X=W*.5,wood=0x382827,gable=6.29,roof=21.75
const roomBays=[[1.436,1.014],[3.118,1.014],[4.812,1.014],
 [8.197,1.952],[10.858,.955],[12.643,.955],[15.962,1.952],[19.1,1.404],
 [22.238,1.952],[25.557,.955],[27.342,.955],[30.003,1.952],
 [33.388,1.014],[35.082,1.014],[36.764,1.014]]

// Steel sashes on painted plaster returns. Thin front planes for the
// muntins keep the density of the upper floors independent of LOD.
function sash(q,w,b,t,l,round=false,sideWall=false){
 const R=rng(q.x+t*1.17)
 const c=R.pick([0x837660,0x55534e,0xaeada6,0xb5aa99,0xb5a791,0x90877c])
 const n=w>1.56?4:w>1.292?3:2
 const y=round?t-w*.5:t
 if(round){
  q.arch(0,b,0,w,t-b,c,M.WINDOW)
  q.ring(0,y,.021,w/2-.03,w/2-.03,.048,metal,M.METAL,11)
  for(let i=1;i<=3;i++){
   const a=i*pi/4
   q.beam([0,y,.029],[cos(a)*w/2,y+sin(a)*w/2,.03],.026,.036,metal,M.METAL)
  }
 }else q.front(0,(b+t)/2,0,w,t-b,c,M.WINDOW,[0,0,1,1])
 if(l&&R()>.546&&!sideWall){
  let h=R.b(.213,.684)
  q.front(0,y-h/2,.01,w,h,R.pick([0xc0ac96,0x8d846c,0xac9987]),M.BLINDS)
  q.front(0,y-h,.015,w,.026,0x776249)
 }
 for(let u of [y,b])q.front(0,u,.023,w+.012,.054,metal,M.METAL)
 const rows=l&&!sideWall?5:3
 if(l||!sideWall){
  for(let i=0;i<=n;i++){
   let x=(i/n-.5)*w
   q.front(x,(b+y)*.5,.025,i===0||i===n?.047:w>1.5&&abs(x)<.04?.05:.025,y-b,metal,M.METAL)
  }
  for(let i=1;i<rows;i++)q.front(0,b+(y-b)*i/rows,.027,w,rows===3?.031:.023,metal,M.METAL)
 }
 q.front(0,b-.052,.125,w+.056,.064,sand,M.STONE)
}

function guestRooms(f,w,bays,l,sideWall=false,top=4){
 for(let i=0;i<top;i++){
  const y=5.351+i*3.16
  const q=openings(f,w,y,y+3.16,white,M.STUCCO,bays.map(([u,v])=>[u-v/2,u+v/2,y+.742,y+2.389,.133]))
  for(let a of q)sash(a,a.w,a.s,a.h,l,false,sideWall)
 }
}

function gallery(f,l){
 const a=f.sub(gable,0),G=W-gable*2,n=7
 wall(a,0,G,17.991,roof,0xcdbaa5)
 a.box(G/2,18.108,.684,G+.23,.254,1.542,wood,M.PLANK)
 a.box(G/2,18.136,1.406,G+.181,.345,.143,0x362725,M.PLANK)
 for(let i=0;i<n;i++){
  let u=G*(i+.5)/n
  pane(a,u,2.411,18.273,20.649,4,walnut,23,l,.031,20.236,.053,0x85705d)
  if(l)a.front(u,20.789,.037,2.524,.167,0xe2d4bf,M.FABRIC)
  for(let j=0;j<(l?6:3);j++){
   let x=G*(i+(j+.5)/(l?6:3))/n
   a.box(x,17.917,.72,.139,.266,1.538,wood,M.PLANK,45)
   if(l===2)a.box(x,17.794,1.276,.147,.171,.381,walnut,M.PLANK)
  }
  for(let y of [18.34,19.124,19.201])a.box(u,y,1.302,G/n,.079,.097,wood,M.PLANK)
  if(l)for(let j=0;j<22;j++){
   const x=G*(i+(j+.5)/22)/n
   a.box(x,18.752,1.292,.074,.795,.081,walnut,M.PLANK,13)
   if(l===2)a.front(x,18.784,1.337,.101,.119,wood,M.PLANK)
  }
 }
 for(let i=0;i<=n;i++){
  let x=G*i/n
  for(let s of sides){
   a.box(x+s*.153,19.778,1.231,.166,3.302,.186,wood,M.PLANK)
   if(l){
    a.box(x+s*.153,18.687,1.234,.228,1.041,.231,wood,M.PLANK)
    a.box(x+s*.151,21.133,1.23,.367,.176,.267,walnut,M.PLANK)
    a.beam([x+s*.15,20.779,1.245],[x+s*.71,21.246,1.244],.129,.132,wood,M.PLANK)
   }
  }
 }
 a.box(G/2,21.244,1.293,G+.546,.244,.242,wood,M.PLANK)
 if(l)for(let i=0;i<56;i++)a.box(G*(i+.5)/56,21.33,.878,.134,.211,1.811,wood,M.PLANK,45)
 a.box(G/2,21.459,.761,G+.039,.171,1.835,0x62412d,M.PLANK)
 tiles(a,G/2,21.58,-.434,G+.26,2.434,.843,clay,l)
}

function pavilion(q,l){
 const x=gable/2
 wall(q,0,gable,17.991,roof,white)
 q.b.tri(q.p(0,roof,0),q.p(gable,roof,0),q.p(x,23.119,0),white,M.STUCCO)
 for(let u of [1.436,3.118,4.812]){
  sash(q.sub(u,.018),1.057,18.486,20.202,l,true)
  for(let y of [18.471,18.841,19.28])q.front(u,y,.113,1.13,.029,metal,M.METAL)
  if(l)for(let j=-4;j<=4;j++)q.front(u+.12*j,18.882,.126,.02,.795,metal,M.METAL)
 }
 // Three impost blocks around a circular attic vent.
 q.disk(x,21.86,.022,.226,.226,sand,M.STONE,12)
 q.disk(x,21.86,.026,.121,.121,0x625642,M.METAL,12)
 if(l){
  q.ring(x,21.86,.035,.168,.168,.047,white,M.STONE,13,0,TAU)
  for(let j=-1;j<2;j++)q.front(x,21.86+j*.045,.031,.233,.027,metal,M.METAL)
  for(let j=0;j<6;j++)q.front(x+.239*cos(pi*j/3),21.86+.239*sin(pi*j/3),.038,.103,.1,sand,M.STONE)
 }
 q.box(x,18.332,.037,gable,.176,.205,sand,M.STONE)
 if(l){
  balcony(q,l,x,5.521,5.223,.797,metal,1.08)
  for(let j=-2;j<=2;j++){
   q.box(x+j*.941,5.292,.19,.199,.332,.433,sand,M.STONE)
   q.beam([x+j*.941,5.132,.061],[x+j*.941,5.392,.688],.19,.169,sand,M.STONE)
  }
 }
 for(let s of sides){
  let u=x+s*(x+.156)
  q.beam([u,21.742,.116],[x,23.194,.115],.163,.355,clay,M.TILE)
  q.b.quad(q.p(u,21.78,.292),q.p(x,23.245,.292),q.p(x,23.245,-D-.117),q.p(u,21.78,-D-.117),clay,M.TILE,[s*.415*q.u,.91,s*.415*q.v])
  if(l)for(let j=1;j<=17;j++){
   const xx=u+(x-u)*j/17,h=21.785+1.461*j/17
   q.pipe([xx,h,.337],[xx,h,-.431],.078,tint(clay,j%2?.871:1.036),M.TILE,.073,6)
  }
 }
}


// Two brass-edged bands of coloured tile and the clipped corners of each
// of the old display windows are especially visible at walking height.
function tilesBelow(q,x,w,h,l){
 q.box(x,(.144+h)/2,.011,w,h-.144,.068,0x967b54,M.TILE)
 q.box(x,h,.052,w,.067,.128,0x564538,M.METAL)
 if(l===2){
  let R=rng(q.x+x+1929),n=ceil(w/.149)
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
   let v=(h-.17)/3
   q.front(x+w*((i+.5)/n-.5),.167+v*(.5+j),.049,w/n-.01,v-.01,R.pick([0x519793,0x74938a,0xc19253,0xb08046,0xbf856d,0xdbbd87,0x648376]),M.STUCCO)
  }
  q.front(x,.193,.055,w,.049,0xd1ba96,M.LIMESTONE)
 }
}

function lantern(q,l){
 if(!l)return
 q.box(0,2.866,.084,.143,.336,.142,metal,M.METAL)
 q.box(0,2.773,.224,.073,.067,.336,metal,M.METAL)
 q.pole(0,.343,2.755,.081,.052,bronze,M.METAL,.147,6)
 q.pole(0,.343,2.831,.306,.125,0xffedab,M.GLOW,.166,6)
 q.pole(0,.343,3.123,.154,.217,metal,M.METAL,.033,6)
 q.ball(0,3.299,.343,.035,bronzed,M.METAL,.043,.035,6)
 if(l===2)for(let i=0;i<6;i++){
  let a=TAU*i/6
  q.pipe([.125*cos(a),2.835,.343+.125*sin(a)],[.168*cos(a),3.134,.343+.168*sin(a)],.013,metal,M.METAL,.015,5)
 }
}

function screen(f,q,x,l){
 const w=q.w,d=.468,p=3.607,h=2.963
 for(let s of sides){
  let j=s*w*.5
  f.b.tri(f.p(x+j,p,.006),f.p(x+j,h,.006),f.p(x+j-s*d,p,.006),white,M.STUCCO,[-f.v,0,f.u])
  q.beam([j-s*d,p,.126],[j,h,.126],.068,.211,metal,M.METAL)
  q.box(j,h-.092,.091,.081,.254,.196,metal,M.METAL)
 }
 q.front(0,(p+h)*.5,-.004,w,p-h+.103,0x746047,M.FABRIC)
 q.box(0,p,.138,w-d*2,.112,.234,metal,M.METAL)
 q.box(0,h-.131,.144,w,.204,.234,metal,M.METAL)
 const n=ceil(w/(l?.118:.312))
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5),H=p-(p-h)*max(0,1-(w/2-abs(u))/d)
  q.box(u,(h+H)/2,.125,j%4===1?.067:.029,H-h,.217,metal,M.METAL,13)
  if(l)q.front(u+.015,(h+H)/2,.236,.013,H-h,0x615347,M.METAL)
 }
}

function barbersPole(f,l){
 let p=f.sub(0,.243)
 p.pole(0,0,1.684,.741,.104,0xefeee6,M.GLOW,.104,12)
 if(l){
  // Red and blue ribbons follow actual helices around the cylinder.
  const H=1.696,L=.716
  for(let j=0;j<2;j++)for(let i=0;i<35;i++){
   const a=i*TAU/14+j*pi,b=(i+1)*TAU/14+j*pi
   const v=(a,h)=>p.p(.107*cos(a),H+h,.107*sin(a))
   const y=i*(L-.077)/35,z=(i+1)*(L-.077)/35
   p.b.quad(v(a,y),v(a,y+.076),v(b,z+.076),v(b,z),j?0xc23f39:0x3d6c9a,M.GLOW)
  }
 }
 for(let y of [1.616,2.422]){
  p.pole(0,0,y,.081,.132,silver,M.CHROME,.132,9)
  p.box(0,y+.023,-.116,.073,.047,.242,metal,M.METAL)
 }
 for(let s of sides)p.ball(0,2.067+s*.425,0,.109,metal,M.CHROME,.088,.109,8)
}

function barbers(q,l){
 const d=q.w*.5
 if(!l){
  pane(q,0,q.w,.16,2.87,3,walnut,56,l)
  return
 }
 room(q,q.w,2.895,3.951,0xc2bbae,0xc8c6b6,white)
 entry(q,d-.583,0,1.134,2.87,bronzed,l,'490',false,2.433)
 glazing(q,-.563,q.w-1.152,.361,2.871,1,metal,l,0,2.58)
 tilesBelow(q,-.569,q.w-1.137,.351,l)
 tracklights(q,-.056,-1.046,2.848,q.w-.344,4,l,0x776b52)
 const seal=pic('presidentBarber',319,121,(g,w,h)=>{
  g.strokeStyle='#fff9db';g.lineWidth=2
  g.beginPath();g.ellipse(w/2,h/2,w/2-4,h/2-4,0,0,TAU);g.stroke()
  textFit(g,'PRESIDENT',w/2,44,235,37,'Fraunces',800,'#fff3d3',5)
  textFit(g,'BARBER SHOP',w/2,81,190,24,'Sans',640,'#fff7dd',6)
 })
 sign(q,-.544,1.781,.029,1.752,.634,seal,0xeae2cb)
 if(l!==2)return
 for(let i=0;i<3;i++){
  let a=(i-1)*1.294
  q.front(a,1.976,-3.93,1.107,1.586,bronzed,M.PLANK)
  q.front(a,1.965,-3.921,1.013,1.497,0x97adab,M.GLASS)
  counter(q.sub(a,-3.594),1.164,1.063,.582,walnut,0xefe3cc)
  for(let j of [-1,1])q.pole(a+j*.327,-3.471,1.064,.244,.047,j>0?0x588679:0xbb5c42,M.METAL,.052,7)
  const v=q.sub(a,-2.313,i*.1-.12)
  v.pole(0,0,.165,.086,.306,metal,M.METAL,.265,12)
  v.pole(0,0,.244,.354,.102,silver,M.CHROME,.098,8)
  v.box(0,.645,0,.592,.156,.591,0x7f2f28,M.FABRIC)
  v.box(0,.945,-.251,.576,.521,.151,0x7f3026,M.FABRIC)
  v.box(0,1.276,-.29,.322,.178,.123,0x652c24,M.FABRIC)
  v.box(0,.434,.44,.49,.053,.227,metal,M.METAL)
  for(let s of sides){
   v.box(s*.322,.731,.015,.056,.251,.061,silver,M.CHROME)
   v.box(s*.327,.89,0,.096,.075,.433,0x3d3230)
   v.beam([s*.215,.637,.131],[s*.215,.43,.435],.035,.041,silver,M.CHROME)
  }
 }
}

function cigarRoom(q,l){
 if(!l){pane(q,0,q.w,.16,2.876,3,walnut,52,l);return}
 const u=(q.w-1.242)/2
 room(q,q.w,2.897,3.885,0x836348,0x91816b,0xaf9271)
 entry(q,0,.029,1.236,2.878,bronzed,l,'480',false,2.359)
 for(let s of sides){
  let x=s*(.621+u/2)
  glazing(q,x,u,.507,2.87,1,metal,l,0,2.58)
  tilesBelow(q,x,u,.5,l)
  q.front(x,2.147,-.381,u-.043,1.185,0xdbcdb9,M.FABRIC)
  q.box(x,1.561,-.369,u-.065,.043,.042,bronzed,M.METAL)
  ceilingLamp(q,x,2.836,-1.146,.398,.418,0xf9ca81)
  counter(q.sub(x,-1.123),u-.096,.812,.964,0x865232,0x462c1f)
  if(l!==2)continue
  for(let j=0;j<3;j++)q.box(x-.381+j*.414,.859,-.828,.356,.095,.289,j%2?0xb37a3a:0xbb9055,M.MAPLE)
  const v=q.sub(s*(q.w/2-.115),-2.51,s*pi/2)
  for(let j=0;j<6;j++){
   const h=.657+j*.325
   v.box(0,h,.128,2.298,.047,.279,0x9a5a36,M.PLANK)
   for(let k=0;k<7;k++){
    v.box(-.972+k*.321,h+.103,.13,.265,.162,.214,[0x854623,0xb5825a,0xbc8851,0x8b602f][(j*3+k)%4],M.PLANK)
    v.front(-.972+k*.321,h+.104,.239,.174,.074,0xd7b579)
   }
  }
 }
 sign(q,-(u+.971)/2,1.984,.028,u-.067,.341,'Hemingway',0x664627,'Fraunces',676,1)
}


function graduate(q,l){
 const w=q.w
 q.front(0,1.749,-.358,w+.007,2.305,0xebe0ce,M.FABRIC)
 if(l)for(let i=0,n=l===2?35:12;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.front(x,1.747,-.354,w/n*.454,2.301,i%2?0xd3c8ba:0xf1eadc,M.FABRIC)
 }
 glazing(q,0,w,.621,2.876,3,metal,l,0,0,.041,.332)
 tilesBelow(q,0,w,.611,l)
 let logo=pic('graduate488',454,207,(g,w,h)=>{
  textFit(g,'Graduate',w/2,84,w*.91,112,'Fraunces',684,'#fff',0,true)
  textFit(g,'PALO ALTO',w/2,162,w*.72,38,'Sans',824,'#fff',7)
 })
 sign(q,0,1.641,.056,w*.788,1.287,logo,0xc38c34)
}

function lou(q,l){
 let w=q.w
 room(q,w,2.887,4.785,0x9f7c5c,0x6f4939,0xdcc195)
 glazing(q,0,w,.608,2.868,3,metal,l,0,0,.041,.316)
 tilesBelow(q,0,w,.601,l)
 if(!l)return
 const logo=pic('lou488',352,133,(g,w,h)=>{
  textFit(g,'Lou & Herbert’s',w/2,64,w-14,52,'Fraunces',676,'#fff4dd',1,true)
  textFit(g,'CAFÉ   •   BAR',w/2,103,193,17,'Sans',742,'#ffeac9',5)
 })
 sign(q,0,1.756,.018,2.434,.807,logo,0xffedc5)
 counter(q.sub(0,-2.574),w-.421,1.167,.676,0x72472a,0xcfac79)
 for(let s of [-1,0,1]){
  ceilingLamp(q,1.281*s,2.875,-1.723,.461,.388,0xffc27b)
  let x=s*1.258
  q.front(x,1.664,-4.744,1.109,1.733,0x4b2b21,M.PLANK)
  for(let j=0;j<4;j++){
   let b=1.107+j*.381
   q.box(x,b,-4.56,1.103,.039,.317,0xb77943,M.MAPLE)
   q.front(x,b-.02,-4.389,1.071,.033,0xffdb8f,M.GLOW)
   if(l===2)for(let k=0;k<6;k++){
    let u=x+(k-2.5)*.143
    q.pole(u,-4.518,b+.02,k%2?.227:.199,.057,[0x638666,0x803a21,0x9a5833][k%3],M.GLASS,.038,6)
    q.front(u,b+.13,-4.46,.081,.075,0xf1d7a8)
   }
  }
 }
}

// Two screened bays at the Cowper corner. The temporary graphics describe
// the café in the adjacent hotel. The exact lettering has changed.
function covered(q,l,j){
 let w=q.w,a=j===2?2.231:1.177,d=(w-a)/2
 q.front(0,1.532,-.084,w,2.738,0x423332,M.FABRIC)
 for(let s of sides){
  let u=s*(a+d)*.5
  q.front(u,1.513,-.059,d,2.687,s<0?0x473533:0xa2312e,M.FABRIC)
  if(l){
   for(let y of [.302,2.731])q.front(u,y,-.041,d-.159,.015,0xf1bf7a)
   for(let i of sides)q.front(u+i*(d/2-.093),1.514,-.041,.013,2.418,0xf1bf7a)
   if(s<0){
    sign(q,u,1.741,-.033,d-.162,.359,'Lou &',0xedd7b1,'Fraunces',577,1)
    sign(q,u,1.426,-.033,d-.169,.286,'Herbert’s',0xedd7b1,'Fraunces',577,1)
   }else{
    sign(q,u,1.916,-.033,d-.218,.362,j===1?'DAY':'CAFÉ',0xffdebf,'Fraunces',626,3)
    sign(q,u,1.564,-.033,.323,.247,'&',0xedb47f,'Fraunces',544)
    sign(q,u,1.26,-.033,d-.228,.345,j===1?'NIGHT':'BAR',0xffdcba,'Fraunces',626,4)
   }
  }
 }
 q.front(0,1.516,-.037,a,2.708,0x9f362c,M.FABRIC)
 entry(q,0,0,a,2.836,bronzed,l,'',j===2,2.384)
 for(let s of sides)glazing(q,s*(a+d)/2,d,.163,2.834,1,bronzed,l,-.023,2.379,.034,.315)
 if(l){
  sign(q,0,1.715,.036,a*.783,.269,'GRADUATE',0xffdbb0,'Sans',720,3)
  sign(q,0,1.534,.036,a*.516,.112,'PALO ALTO',0xffdbb0,'Sans',653,6)
 }
}

function marquee(f,l){
 let x=X,w=4.338,d=2.539
 const q=f.sub(x,0)
 q.box(0,2.936,d*.5,w,.231,d,0x252122,M.METAL)
 q.box(0,3.121,d-.051,w,.488,.142,metal,M.METAL)
 for(let s of sides){
  let v=q.sub(-s*w/2,d/2,s*pi/2)
  v.box(0,3.117,0,d,.513,.163,metal,M.METAL)
  v.box(0,3.509,0,d*.674,.368,.162,metal,M.METAL)
  v.box(0,3.697,.017,d*.753,.081,.213,0x423d37,M.METAL)
  v.box(0,2.842,.017,d+.08,.064,.221,0x413c35,M.METAL)
  sign(v,0,3.477,.101,d*.592,.317,'HOTEL',0xffefcd,'Sans',810,4,true,true)
  sign(v,0,3.087,.101,d*.831,.329,'PRESIDENT',0xffefcd,'Sans',810,3,true,true)
  if(!l)continue
  for(let r of sides){
   let k=r*d*.457
   v.ring(k,3.232,.125,.081,.081,.027,0x5c4f41,M.METAL,12,0,TAU)
   v.disk(k,3.232,.126,.032,.032,0x685945,M.METAL,8)
   v.pole(k,0,3.321,.189,.045,metal,M.METAL,.024,6)
   v.ball(k,3.497,0,.049,metal,M.METAL,.058,.049,6)
  }
  q.beam([s*(w/2-.077),2.158,-.015],[s*(w/2-.077),2.851,1.461],.077,.074,metal,M.METAL)
  q.box(s*(w/2-.077),2.496,.016,.133,.822,.119,metal,M.METAL)
  for(let i=0;i<4;i++){
   let a=f.sub(x+s*(w/2-.083),.193+i*.243,pi/2)
   a.ring(0,2.511+i*.058,.006,.158-i*.023,.176-i*.022,.027,metal,M.METAL,13,0,TAU*.962)
  }
 }
 for(let y of [2.872,3.378])q.box(0,y,d,w+.046,.056,.17,bronze,M.METAL)
 sign(q,0,3.122,d+.047,w-.343,.432,'HOTEL PRESIDENT',0xfff1d3,'Sans',796,5,true,true)
 if(l){
  for(let i=-5;i<=5;i++){
   let h=abs(i)%2?.13:.169
   let a=q.sub(i*.374,d-.116)
   a.ring(0,3.409,.024,h,h,.024,metal,M.METAL,15,0,TAU*.96)
   a.disk(0,3.483,.038,.043,.043,0x82684d,M.METAL,7)
  }
  for(let y of [.341,.892,1.443,1.994])for(let s of [-1,0,1]){
   q.box(s*1.268,2.811,y,1.159,.026,.479,0xe1ce98,M.GLOW)
   q.front(s*1.268,2.811,y+.241,1.073,.019,0x9a6d3f,M.METAL)
  }
 }
}

function blade(f,l){
 let base=f.sub(.238,1.105)
 for(let y of [6.971,9.39])base.box(0,y,-.61,.124,.139,1.197,metal,M.METAL)
 base.box(0,8.195,0,.257,3.154,.695,metal,M.METAL)
 for(let s of sides){
  base.box(0,8.195+s*1.62,0,.282,.199,.49,0x473631,M.METAL)
  base.ball(0,8.195+s*1.744,0,.113,bronze,M.METAL,.126,.115,7)
  let q=base.sub(-s*.129,0,s*pi/2)
  for(let z of sides)q.front(z*.319,8.195,.014,.016,3.094,0xd5a65c)
  const mark=pic('graduateBlade',122,618,(g,w,h)=>{
   let a='GRADUATE'
   for(let i=0;i<a.length;i++)textFit(g,a[i],w/2,h*(i+.53)/a.length,78,66,'Sans',584,'#ff8c58',1)
  })
  sign(q,0,8.2,.034,.595,3.061,mark,paper,'Sans',642,0,true)
 }
}

function lobby(q,l){
 let w=q.w
 room(q,w,3.589,5.689,0x9d8667,0xbcac8a,0xf4dfc4)
 if(!l){pane(q,0,q.w,.169,2.845,3,bronze,50,l);return}
 entry(q,0,-.462,1.876,2.917,0x684531,l,'488',true,2.426)
 q.front(0,3.231,-.496,1.912,.661,walnut,M.MAPLE)
 for(let s of sides){
  let dx=(w-1.904)/2
  let a=s*(.949+dx/2)
  glazing(q,a,dx,.159,2.922,1,bronze,l,-.464,2.415,.068)
  q.front(a,3.231,-.497,dx,.667,walnut,M.PLANK)
  q.box(s*(w/2-.077),1.542,-.143,.214,2.784,.641,0x4f724b,M.TILE)
  if(l===2)for(let j=0;j<17;j++){
   const c=[0x58764d,0x99724c,0xc48d49,0x705f40,0x585846][j%5]
   q.front(s*(w/2-.077),.25+j*.157,.182,.191,.146,c,M.STONE)
  }
 }
 tracklights(q,0,-2.662,3.509,w-.326,4,l)
 counter(q.sub(.571,-4.629),w-.977,1.109,.846,walnut,0xc59059)
 q.front(.164,1.968,-5.618,w-.817,1.23,bronzed,M.PLANK)
 sign(q,.168,2.087,-5.602,w-1.286,.487,'Graduate',0xffcc61,'Fraunces',694,3,true)
 for(let x of [-.952,.946])ceilingLamp(q,x,3.543,-3.849,.478,.716)
}


function roofDeck(f,l){
 const w=W-gable*2
 f.flat(X,21.753,-D/2,w,D,0x9e8c72,M.PLANK)
 for(let y of [21.989,22.474,22.918]){
  f.box(X,y,-1.493,w,.064,.068,bronze,M.METAL)
  f.box(X,y,-D+.519,w,.064,.067,bronze,M.METAL)
 }
 if(l)for(let i=0;i<=22;i++){
  let x=gable+i*w/22
  f.box(x,22.346,-1.5,.064,1.179,.061,metal,M.METAL)
  f.box(x,22.346,-D+.519,.064,1.179,.061,metal,M.METAL)
 }
 f.box(X,23.085,-11.215,16.471,2.741,5.023,white,M.STUCCO)
 f.box(X,24.496,-11.215,16.765,.184,5.438,0x9d6540,M.TILE)
 f.box(13.857,24.309,-12.71,3.432,5.141,3.537,0xd1bb98,M.STUCCO)
 f.box(13.857,26.999,-12.71,3.689,.266,3.796,0xb36140,M.TILE)
 if(l)for(let j=0;j<5;j++){
  const x=9.207+j*4.867
  pane(f,x,2.845,21.978,24.181,3,metal,23,l,-8.686,23.822,.054,0x82796d)
  const q=f.sub(x,-5.502,0,21.761)
  canopy(q,1.533,2.833,j%2?0xc15934:0xc17a51,l,true)
  q.pole(0,0,.042,.72,.086,bronzed,M.METAL)
  q.pole(0,0,.761,.049,.571,sand,M.STONE,.567,9)
 }
}

function crossStreet(f,l){
 const bays=[[1.228,1.53],[4.727,1.073],[7.106,1.487],[10.322,1.882],[12.211,.733],[14.411,1.727]]
 guestRooms(f,D,bays,l,true,5)
 wall(f,0,D,21.151,roof,white)
 f.box(D/2,21.615,.024,D+.167,.288,.356,sand,M.STONE)
 f.box(D/2,21.804,.052,D+.26,.079,.413,clay,M.TILE)
 if(l)for(let i of [5.572,8.199,10.826]){
  let x=i===10.826?10.31:i
  balcony(f,l,x,5.767,i===10.826?2.711:1.949,.407,metal,.874)
 }
 crown(f,D,5.223,sand,.142)
 const [s,r,v]=openings(f,D,0,5.351,white,M.STUCCO,[
  [1.211,3.632,.157,2.716,.146],[7.802,8.873,.158,2.527,.182],
  [11.741,16.271,.158,3.598,.184]
 ])
 door(s,0,0,s.w,s.h,0x625348,l,'',true,41,false,1.831)
 door(r,0,0,r.w,r.h,walnut,l,'',false,23,false,1.963)
 covered(v,l,2)
 screen(f,v,14.006,l)
 f.box(9.938,1.678,.023,1.345,.781,.119,metal,M.METAL)
 sign(f,9.938,1.813,.094,1.089,.248,'Graduate',0xf4dfb1,'Fraunces',652,1,true)
 sign(f,9.938,1.544,.094,.926,.129,'PALO ALTO',0xf4dfb1,'Sans',638,4,true)
 f.box(5.889,1.128,.112,.476,1.313,.267,0x8b877f,M.METAL)
 if(l)for(let i=0;i<5;i++)f.front(5.881,1.536-.051*i,.247,.323,.023,0x4f4b43)
}

function rear(f,w,l){
 const bays=Array.from({length:Math.floor(w/3)},(_,j)=>[(j+.5)*w/Math.floor(w/3),1.61])
 wall(f,0,w,0,roof,0xe5d8c1)
 f.box(w/2,21.71,0,w,.226,.203,sand,M.STONE)
 if(l)for(let i=0;i<5;i++)for(let [x] of bays){
  const y=6.221+i*3.16
  f.front(x,y+.713,.017,1.662,1.469,0x7c7266,M.WINDOW,[0,0,1,1])
  f.front(x,y+.713,.032,.058,1.467,metal,M.METAL)
  f.front(x,y-.048,.028,1.722,.079,white,M.STONE)
 }
 if(l)for(let x of [2.78,w-2.04])door(f,x,.034,1.431,2.737,0x746557,l,'',false,41,false,1.891)
}

function checkIn(l,f){
 if(!l)return
 canopy(f,1.176,2.688,0xb5302f,l,false)
 const q=f.sub(0,-.141,pi)
 q.box(0,.529,0,.733,1.056,.484,0x4b2922,M.MAPLE)
 q.box(0,1.084,0,.832,.076,.556,bronzed,M.PLANK)
 q.front(0,.532,.247,.657,.86,0x9b3430,M.FABRIC)
 if(l===2){
  sign(q,0,.742,.255,.546,.143,'VALET',0xfff4d6,'Sans',677,5)
  sign(q,0,.557,.254,.568,.103,'PARKING',0xfff4d6,'Sans',646,3)
  q.box(.243,1.141,.032,.233,.014,.286,0xe3d0b2)
 }
}

export function hotelWalls(g){
 g.rect(new Frame(null,482.141,8.423),0,0,.879,.665,.039)
}

export function president(b,r,l){
 const f=side(b,r)
 const widths=[[1.008,5.574],[6.439,11.061],[11.908,16.337],[17.196,21.004],[21.863,26.292],[27.139,31.761],[32.626,37.192]]
 const bays=openings(f,W,0,5.351,white,M.STUCCO,widths.map(([x,X])=>[x,X,.157,3.612,.177]))
 for(let [i,q] of bays.entries()){
  let x=(widths[i][0]+widths[i][1])/2
  if(i!==3)screen(f,q,x,l)
  if(i<2)covered(q,l,i)
  else if(i===2)barbers(q,l)
  else if(i===3)lobby(q,l)
  else if(i===4)lou(q,l)
  else if(i===5)graduate(q,l)
  else cigarRoom(q,l)
 }
 barbersPole(f.sub(11.695,0),l)
 for(let x of [6.007,16.736,26.746,32.181])lantern(f.sub(x,0),l)
 marquee(f,l)
 blade(f,l)
 crown(f,W,5.223,0xe4d5bf,.163)
 guestRooms(f,W,roomBays,l)
 gallery(f,l)
 pavilion(f,l)
 pavilion(f.sub(W-gable,0),l)
 crossStreet(side(b,r,3),l)
 rear(side(b,r,1),D,l)
 rear(side(b,r,2),W,l)
 roofDeck(f,l)
 checkIn(l,new Frame(b,482.141,8.423,pi,.154))
}

