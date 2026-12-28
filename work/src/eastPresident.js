// The former Hotel President at Cowper. Local u increases toward the
// Varsity. Seven low glazed bays sit below six-storey stucco end pavilions,
// tied together by the projecting dark timber gallery at the sixth floor.
import {M,pi,TAU,sin,cos,max,abs,ceil,tint,rng} from './palette.js'
import {glazedBays,west,east,front,back,frontLights,entryDesk} from './graduatePlan.js'
import {graduateLetter} from './graduatePrint.js'
import {presidentRoof} from './presidentRoof.js'
import {lobby488} from './graduateLobby.js'
import {pic,sign,textFit} from './atlas.js'
import {paper,silver,bronze,pane,door,tiles} from './millwork.js'
import {barber490,paper480,covered} from './presidentRetail.js'
import {glazing} from './display.js'
import {canopy} from './props.js'
import {side,sides,openings,wall,crown,balcony} from './eastMasonry.js'

const white=0xf5eee2,sand=0xdecfb9,clay=0xae6243,walnut=0x48332a,bronzed=0x785037,metal=0x282829
const W=east-west,D=back-front,X=W*.5,wood=0x29211f,gable=6.164,roof=21.75
const roomBays=[[1.436,1.014],[3.118,1.014],[4.812,1.014],
 [8.141,1.934],[11.269,.986],[12.868,.986],[15.735,1.927],[18.732,1.426],
 [21.73,1.927],[24.597,.986],[26.196,.986],[29.324,1.934],
 [32.653,1.014],[34.347,1.014],[36.029,1.014]]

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
    a.box(x+s*.151,21.133,1.23,.296,.176,.267,walnut,M.PLANK)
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
  q.b.quad(q.p(u,21.78,.292),q.p(x,23.245,.292),q.p(x,23.245,-4.272),q.p(u,21.78,-4.272),clay,M.TILE,[s*.415*q.u,.91,s*.415*q.v])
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

function curtained(q,l,name){
 const w=q.w
 glazing(q,0,w,.574,2.834,2,metal,l,0,0,.034,.249)
 tilesBelow(q,0,w,.575,l)
 if(name)sign(q,0,1.643,.043,w*.817,1.577,pic('488 window script',518,256,graduateLetter),0xffe6a7)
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

function crossStreet(f,l){
 const bays=[[1.388,1.311],[4.779,1.202],[7.112,1.656],[10.186,1.706],[12.663,.903],[15.481,1.701],[17.924,1.013]]
 guestRooms(f,D,bays,l,true,5)
 wall(f,0,D,21.151,roof,white)
 f.box(D/2,21.615,.024,D+.167,.288,.356,sand,M.STONE)
 f.box(D/2,21.804,.052,D+.26,.079,.413,clay,M.TILE)
 if(l)for(let [x,w]of [[5.614,1.836],[10.234,2.622],[15.429,3.134]])
  balcony(f,l,x,5.767,w,.407,metal,.874)
 crown(f,D,5.223,sand,.142)
 const [s,,v]=openings(f,D,0,5.351,white,M.STUCCO,[
  [.518,3.893,.157,2.822,.146],[7.266,8.655,.157,2.527,.182],
  [12.403,18.147,.158,3.598,.184]
 ])
 // Valet's underground garage. The glazed upper part of the shutter
 // returns the reflection of Cowper behind a protective dark grille.
 s.front(0,1.515,-.029,s.w,2.724,0x362f2c,M.PLANK)
 for(let i=0;i<18;i++){
  const y=.238+.143*i
  s.box(0,y,.024,s.w,.137,.054,i>=9&&i<=12?0x4c4543:0x645b54,i>=9&&i<=12?M.GLASS:M.METAL)
 }
 for(let i=-3;i<=3;i++)s.box(i*.537,1.606,.06,.047,2.347,.041,walnut,M.METAL)
 f.box(2.169,3.061,.039,1.218,.391,.13,metal,M.METAL)
 sign(f,2.169,3.075,.108,1.042,.166,'VALET ONLY',paper,'Sans',700,3)
 covered(v,l,2)
 screen(f,v,15.275,l)
 f.box(9.938,1.678,.023,1.345,.781,.119,metal,M.METAL)
 sign(f,9.938,1.813,.094,1.089,.248,'Graduate',0xf4dfb1,'Script',400,1,true)
 sign(f,9.938,1.544,.094,.926,.129,'PALO ALTO',0xf4dfb1,'Sans',638,4,true)
 f.box(5.889,1.128,.112,.476,1.313,.267,0x8b877f,M.METAL)
 if(l)for(let i=0;i<5;i++)f.front(5.881,1.536-.051*i,.247,.323,.023,0x4f4b43)
 for(let x of [6.968,8.923])lantern(f.sub(x,0),l)
}
function rear(f,w,l,ground=true){
 const bays=Array.from({length:Math.floor(w/3)},(_,j)=>[(j+.5)*w/Math.floor(w/3),1.61])
 wall(f,0,w,ground?0:4,roof,0xe5d8c1)
 f.box(w/2,ground?21.702:21.71,0,w,.226,.203,sand,M.STONE)
 if(l)for(let i=0;i<5;i++)for(let [x] of bays){
  const y=6.221+i*3.16
  f.front(x,y+.713,.017,1.662,1.469,0x7c7266,M.WINDOW,[0,0,1,1])
  f.front(x,y+.713,.032,.058,1.467,metal,M.METAL)
  f.front(x,y-.048,.028,1.722,.079,white,M.STONE)
 }
 if(ground)return
 openings(f,w,0,4,0xe5d8c1,M.STUCCO,[
  [13.065,15.179,.904,3.132,.113],[16.52,18.637,.904,3.132,.113],
  [22.533,23.733,.904,2.41,.116]
 ])
 for(let x of [1.027,3.026,8.792,12.114,w-1.813])door(f,x,.034,1.293,2.737,0x746557,l,'',false,41,false,1.891)
 for(let x of [3.448,6.751,10.602,24.907,28.949,31.156,34.914]){
  const q=f.sub(x,.049)
  q.box(0,1.615,0,.741,1.592,.147,0x958578,M.METAL)
  if(l)for(let i=0;i<18;i++)q.box(0,.973+.077*i,.091,.608,.017,.052,metal,M.METAL)
 }
 if(l)for(let x of [5.927,27.095,32.076]){
  f.pole(x,.173,.1,20.95,.051,0x8b7c66,M.METAL,.056,9)
  for(let j=0;j<7;j++)f.pole(x,.173,.492+j*3.127,.051,.076,metal,M.METAL,.076,9)
 }
 // The rescue balconies project three and a half feet over the service strip.
 for(let j=0;j<5;j++){
  const y=5.791+j*3.16,x=18.72
  balcony(f,l,x,y,4.562,.957,metal,.974)
  if(j===4)continue
  const r=j%2?1:-1
  for(let z of [.364,.938]){
   f.beam([x+r*1.596,y,z],[x-r*1.596,y+3.169,z],.083,.059,ironColor,M.METAL)
   f.beam([x+r*1.596,y+.86,z],[x-r*1.596,y+4.018,z],.037,.04,metal,M.METAL)
  }
  if(l)for(let k=1;k<=15;k++){
   const u=x+r*1.596*(1-k/8),Y=y+.1975*k
   f.box(u,Y,.647,.239,.035,.566,ironColor,M.METAL)
   f.box(u,Y+.466,.94,.021,.865,.037,metal,M.METAL)
  }
 }
}
const ironColor=0x313231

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

export function president(b,r,l){
 const f=side(b,r)
 const widths=glazedBays
 const bays=openings(f,W,0,5.351,white,M.STUCCO,widths.map(([x,X])=>[x,X,.157,3.612,.177]))
 for(let [i,q] of bays.entries()){
  let x=(widths[i][0]+widths[i][1])/2
  if(i!==3)screen(f,q,x,l)
  if(i<2)covered(q,l,i)
  else if(i===2)barber490(q,l,tilesBelow)
  else if(i===3)lobby488(b,l)
  else if(i===4||i===5)curtained(q,l,i===4)
  else paper480(q,l,tilesBelow)
 }
 barbersPole(f.sub(11.902,0),l)
 for(let x of frontLights)lantern(f.sub(x,0),l)
 marquee(f,l)
 blade(f,l)
 crown(f,W,5.223,0xe4d5bf,.163)
 guestRooms(f,W,roomBays,l)
 gallery(f,l)
 pavilion(f,l)
 pavilion(f.sub(W-gable,0),l)
 crossStreet(side(b,r,3),l)
 rear(side(b,r,1),D,l)
 rear(side(b,r,2),W,l,false)
 f.box(W+.22,4.652,-D*.5,.451,9.201,D,white,M.STUCCO)
 presidentRoof(b,l)
 checkIn(l,entryDesk(b))
}
