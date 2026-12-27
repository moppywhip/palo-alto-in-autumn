// 774 Emerson. Each street has a separate barrel vault. The cast canopy
// returns at Homer and steps in at both doors. Dimensions under
// references/wholeFoods.md. Floor datum used throughout the sales area.
import {pi,sin,cos,hypot,min,max,abs,round,tint,M} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glazing} from './display.js'
import {hoop} from './props.js'
import {wholeFrame,storeEdge,wholeFaces,wholeBins,wholeLoops,wholeRacks} from './wholeFoodsPlan.js'
import {storeRoof} from './wholeFoodsRoof.js'
const green=0x07503b,bright=0x23725a,white=0xf0eee6,steel=0xb5b5ac,iron=0x343630
const plaster=0xe8e3dc,pier=0xaba08f,cap=0xbcb2a1,water=0x827367,frame=0xb6ab99,
      silver=0xb4b5ae,pewter=0x757667,lintel=0x716351,coffee=0x4d382c

// Painted channel letters mounted on the three folds of the green brow.
// The first O in the lettering has a curved sprout above its left shoulder.
export function wholeWord(){
 return pic('whole.arch.letters',624,68,(c,w,h)=>{
  textFit(c,'WHOLE FOODS MARKET',312,41,610,48,'Georgia',720,'#fff',-.5)
  c.fillStyle='#fff'
  const sx=102
  c.beginPath()
  c.moveTo(sx,25)
  c.bezierCurveTo(sx-1,19,sx-5,15,sx-11,13)
  c.lineTo(sx-8,10)
  c.quadraticCurveTo(sx+3,15,sx+5,25)
  c.fill()
  c.beginPath()
  c.moveTo(sx-1,11)
  c.bezierCurveTo(sx+4,10,sx+11,17,sx+20,8)
  c.bezierCurveTo(sx+10,5,sx+8,1,sx-1,11)
  c.fill()
 })
}
function logo(q,w,d){
 const a=wholeWord(),H=w*68/624
 sign(q,.019,3.762,d+.022,w,H,a,0x06382a)
 sign(q,0,3.781,d+.038,w,H,a,0xf8f7f1)
}
function glass(q,x,w,b,t,n,l,z,crossbar=0,thick=.044,coating=.638,frit=0,c=frame){
 const start=q.b.vi
 glazing(q,x,w,b,t,n,c,l,z,crossbar,thick,coating)
 for(let i=start;i<q.b.vi;i++)if(q.b.n[i*4+3]===78){
  q.b.c[i*4+1]=255
  q.b.c[i*4+2]=frit
 }
}
function light(q,l){
 q.box(0,2.204,.276,.399,.178,.157,pewter,M.METAL)
 q.box(0,2.205,.326,.457,.114,.164,0xffefd0,M.GLOW)
 for(let s of [-1,1])q.box(0,2.201+s*.087,.33,.494,.057,.203,silver,M.METAL)
 if(l)for(let x of [-.151,.151])q.disk(x,2.288,.433,.009,.009,iron,M.CHROME,6)
}
function cornice(q,w,top){
 // Cap flashing, projecting upper bullnose and raised plaster fillet.
 q.box(0,top-.194,0,w,.386,.385,cap,M.STUCCO)
 q.box(0,top+.012,.011,w+.019,.052,.412,steel,M.METAL)
 q.box(0,top-.471,.025,w+.013,.077,.392,cap,M.CONCRETE)
 q.box(0,top-.411,.047,w,.053,.338,0x988574,M.STONE)
}
function pilaster(q,l,tall){
 let w=.878,h=tall?6.829:6.676
 q.box(0,3.263,.014,w,6.523,.478,pier,M.STUCCO)
 q.box(0,.427,.023,w+.023,.89,.503,water,M.TRAVERTINE)
 q.box(0,.897,.027,w+.043,.047,.533,plaster,M.STONE)
 q.box(0,.098,.025,w+.019,.193,.519,0x766960,M.STONE)
 q.box(0,h-.402,.043,w+.07,.829,.604,cap,M.CONCRETE)
 q.box(0,h+.026,.033,w+.092,.043,.641,0x988f83,M.METAL)
 q.box(0,h-.844,.021,w+.079,.061,.602,0xc1b4a3,M.STONE)
 q.box(0,3.274,1.036,w-.046,.235,1.74,pier,M.STUCCO)
 q.box(0,3.435,.328,w,.361,.519,pier,M.STUCCO)
 q.box(0,3.499,1.014,w-.075,.261,1.824,pier,M.STUCCO)
 light(q,l)
 if(!l)return
 // Clevis and brace from the pier to the upturned lip of the canopy.
 q.box(0,5.219,.286,.169,.224,.071,iron,M.METAL)
 q.pipe([0,5.205,.339],[0,4.266,1.736],.019,0x636862,M.METAL,.02,6)
 q.pipe([0,5.217,.296],[0,5.191,.393],.046,pewter,M.METAL,.034,7)
 for(let z of [-.011,.113])q.box(.008,6.626,z,.045,.038,.037,steel,M.METAL)
}
function canopy(q,w,d,l){
 q.box(0,3.676,d*.5-.006,w,.301,d-.012,coffee,M.PLANK)
 q.box(0,3.844,d-.102,w,.807,.209,green,M.METAL)
 q.box(0,4.072,d*.5-.072,w,.373,d-.149,0x58655b,M.METAL)
 for(let [y,h,u,c]of [[3.449,.058,.025,0x094735],[3.505,.023,.018,0x13664c],
                       [4.026,.054,.027,0x07533a],[4.114,.073,.047,green],
                       [4.212,.089,.072,0x0b553e],[4.28,.036,.087,0x175e46]])
  q.box(0,y,d+u/2,w+.017,h,u+.017,c,M.METAL)
 for(let s of [-1,1])q.box(s*(w/2-.023),3.856,d/2,.041,.818,d-.023,green,M.METAL)
 if(!l)return
 for(let j=0;j<5;j++)q.box(0,3.514,.231+j*(d-.425)/4,w,.031,.038,0x604736,M.PLANK)
 for(let s of [-1,1]){
  let x=w*.291*s
  q.box(x,3.494,.832,.23,.062,.259,0xbab6a9,M.METAL,47)
  q.box(x,3.461,.833,.174,.041,.199,0xffefd4,M.GLOW,47)
 }
}
function rebate(q,w){
 q.box(0,3.342,-.059,w,.358,.428,plaster,M.STUCCO)
 q.box(0,3.175,.033,w,.072,.376,cap,M.STONE)
 q.box(0,3.228,.076,w,.049,.349,plaster,M.STONE)
}
function canopyEnds(q,x,emerson,l){
 // Mitre at the junction. The steel soffit turns with both streets.
 const w=2.412,d=2.294,u=x+(emerson?-1:1)*w*.5
 const a=q.sub(u,0)
 if(!emerson){
  a.box(0,3.886,d/2,w,.723,d,coffee,M.PLANK)
  a.box(0,4.207,d/2,w,.115,d,0x58655b,M.METAL)
 }
 const h=emerson?.109:0
 a.box(0,3.844,d-.101+h,w,.807,.21,green,M.METAL)
 for(let [y,t,u]of [[3.45,.062,.032],[3.51,.023,.018],[4.026,.054,.027],[4.114,.073,.047],[4.212,.089,.072],[4.28,.036,.087]])
  a.box(0,y,d+h+u/2,w+.027,t,u+.021,green,M.METAL)
}

// The plywood cove sits inside the lip. The band above each transom
// supports a separate fanlight subdivided by slim radial mullions.
function rotunda(q,w,emerson,l){
 const h=emerson?6.613:6.607,r=emerson?3.563:2.986,u=r-.782
 const n=l?36:18,d=emerson?3.908:3.583,depth=.309
 const pt=(i,R,z)=>q.p(cos(i*pi/n)*R,h+sin(i*pi/n)*R,z)
 const skin=(R,a,b,col,m)=>{
  for(let j=0;j<n;j++)q.b.quad(pt(j,R,a),pt(j+1,R,a),pt(j+1,R,b),pt(j,R,b),col,m)
 }
 q.box(0,6.166,-.017,w,.856,.414,pier,M.CONCRETE)
 q.box(0,5.723,.007,w,.089,.479,cap,M.STONE)
 q.box(0,6.577,.02,w,.069,.501,steel,M.METAL)
 glass(q,0,w-.676,4.193,5.681,emerson?6:5,l,0,4.96,.042,.581,58)
 q.box(0,4.032,-.053,w,.38,.273,cap,M.CONCRETE)
 q.ring(0,h,depth,u,r-.782,.66,cap,M.STUCCO,n)
 q.ring(0,h,depth+.021,r-.132,r-.132,.144,0xc8c1b4,M.STONE,n)
 q.ring(0,h,depth+.04,r-.102,r-.102,.029,plaster,M.STONE,n)
 q.ring(0,h,depth+.055,u-.021,u-.021,.081,white,M.STONE,n)
 q.ring(0,h,depth+.004,u+.061,u+.061,.067,0x9a8d7d,M.STONE,n)
 q.ring(0,h,-.418,u,u,.801,0xc3b8a5,M.PLANK,n)
 skin(r,depth+.019,-.611,cap,M.CONCRETE)
 skin(r-.086,-.604,-d,0xc1c5bf,M.METAL)
 skin(u+.025,-.008,depth+.047,0x97846e,M.STONE)
 skin(u+.051,-d,-.428,0xe2d5be,M.PLANK)
 for(let j=0;j<n;j++){
  q.b.tri(q.p(0,h,-.019),pt(j,u+.021,-.019),pt(j+1,u+.021,-.019),0xaeff47,78)
  q.b.tri(q.p(0,h,-d),pt(j,r-.081,-d),pt(j+1,r-.081,-d),0xd5d1c6,M.STUCCO)
 }
 q.box(0,h-.741,-d+.042,2*(r-.08),1.518,.155,plaster,M.STUCCO)
 // Thin exterior ribs on the barrel and two interior curved rafters.
 for(let j=1;j<=4;j++){
  const z=-.601-(d-.677)*j/4
  skin(r-.056,z+.037,z-.038,silver,M.METAL)
  if(l&&j%2===0)skin(u+.026,z+.066,z-.067,pier,M.PLANK)
 }
 q.ring(0,h,.017,u-.071,u-.071,.073,frame,M.METAL,n)
 q.ring(0,h,.004,u*.414,u*.414,.034,frame,M.METAL,n)
 q.ring(0,h,-.062,u-.065,u-.065,.712,pier,M.CONCRETE,n)
 q.box(0,h+.029,-.015,u*2,.083,.117,frame,M.METAL)
 for(let i=1;i<12;i++){
  let a=i*pi/12,k=i%2?u*.419:.01
  let y=h+sin(a)*u
  q.beam([cos(a)*k,h+sin(a)*k,.002],[cos(a)*u,y,.002],.041,.052,frame,M.METAL)
  if(l&&i%3===0)q.pipe([cos(a)*(r-.119),h+sin(a)*(r-.119),-.618],
   [cos(a)*(r-.119),h+sin(a)*(r-.119),-d],.049,steel,M.METAL,.049,6)
 }
}
function signSticker(q,x,y,z,w,h,text,col,l){
 q.box(x,y,z,w,h,.009,white,M.MATTE,31)
 if(l)sign(q,x,y,z+.009,w-.015,h-.017,text,col,'Narrow',670,.4)
}
function sliding(q,w,emerson,l){
 // The stationary sidelights are behind the moving panels. The sensor is
 // shared by the two leaves. In the Emerson frame positive U faces -Z.
 const h=2.332,sash=1.052,T=emerson?18432:14336
 q.box(0,.008,.011,w,.043,.354,silver,M.METAL)
 q.box(0,h+.117,.021,w,.209,.239,frame,M.METAL)
 q.box(0,h+.018,.073,w,.073,.281,pewter,M.METAL)
 q.box(0,h+.147,.176,.398,.101,.141,iron,M.METAL)
 q.box(0,h+.147,.251,.213,.038,.022,0x4b6468,M.GLASS)
 q.box(0,h+.147,.269,.027,.026,.021,0x7fe759,M.GLOW)
 glass(q,0,w-.019,h+.225,3.184,emerson?6:4,l,-.004,0,.06,.587)
 for(let s of [-1,1]){
  const p=s*(w/4+sash*.5),n=w*.5-sash
  glass(q,p,n,.049,h-.014,emerson?2:1,l,-.082,1.008,.057,.488)
  q.box(p,.136,-.076,n,.225,.119,frame,M.METAL)
  q.box(p,1.012,-.075,n,.13,.118,frame,M.METAL)
  q.box(s*(w/2-.036),h/2,-.018,.089,h,.333,frame,M.METAL)
  if(l){
   const x=s*1.576
   q.disk(x,1.452,-.061,.111,.111,0xf8db68,M.MATTE,16)
   sign(q,x,1.455,-.058,.188,.057,'CAUTION',iron,'Narrow',710,0)
   sign(q,x,1.402,-.057,.151,.038,'AUTOMATIC',iron,'Narrow',640,0)
   signSticker(q,x,1.757,-.052,.31,.144,s>0?'STORE HOURS':'WELCOME',green,l)
   q.box(x,1.635,-.054,.303,.056,.008,green,M.MATTE)
   sign(q,x,1.633,-.046,.261,.038,s>0?'8 AM  –  10 PM':'WHOLE FOODS MARKET',white,'Sans',610,0)
   for(let i=0;i<3;i++)q.box(x,1.266-.04*i,-.051,.162-.011*i,.012,.007,white,M.MATTE)
  }
  const start=q.b.vi,v=q.sub(s*sash*.5,.101)
  glass(v,0,sash-.069,.093,h-.093,1,l,0,1.016,.054,.414)
  v.box(0,.139,0,sash-.011,.214,.102,frame,M.METAL)
  v.box(0,1.03,0,sash-.006,.129,.117,silver,M.METAL)
  v.box(0,1.034,.059,sash-.03,.056,.009,0x706b54,M.METAL)
  v.box(0,h-.056,0,sash-.009,.123,.098,frame,M.METAL)
  v.box(-s*(sash*.5-.018),h*.499,.003,.033,h-.084,.106,0x454645,M.MATTE)
  v.box(s*.464,.162,.063,.031,.129,.021,pewter,M.METAL)
  if(l){
   v.disk(0,1.493,.032,.104,.104,0xf8dc62,M.MATTE,16)
   for(let i=0;i<3;i++)v.box(0,1.541-.041*i,.037,.092+(i%2)*.048,.012,.007,iron,M.MATTE)
  }
  for(let i=start;i<q.b.vi;i++){
   q.b.v[i*5+3]=(emerson?-s:s)*(T+q.x)
   q.b.v[i*5+4]=T+q.z
  }
 }
 // Bronze edge guards and ribbed mat just inside the vestibule.
 q.flat(0,.006,-1.143,w-.216,1.934,0x3e4140,M.FABRIC)
 q.flat(0,.008,-1.141,w-.272,1.858,0x494a42,M.FABRIC)
 if(l)for(let j=0;j<26;j++)q.flat(0,.011,-.262-j*.069,w-.337,.012,0x343635,M.MATTE)
}

function storefront(q,w,kind,l){
 const u=w-.801
 rebate(q,w)
 if(kind==='solid'){
  q.box(0,1.629,-.053,w,3.271,.318,plaster,M.STUCCO)
  q.box(0,.461,.008,w,.941,.278,water,M.TRAVERTINE)
  return
 }
 if(kind==='service'){
  // The paired flush service doors just behind the long row of carts.
  const a=1.948,d=.052,glassWidth=u-a
  q.box(-u/2+a/2,1.582,-.089,a,3.212,.165,pier,M.STUCCO)
  for(let s of [-1,1]){
   let x=-u/2+a*(.5+s*.246)
   q.box(x,1.159,.004,a*.488,2.298,d,0x837969,M.METAL)
   q.box(x+s*.393,1.107,.049,.043,.188,.061,silver,M.METAL)
  }
  glass(q,a*.5,glassWidth,.17,3.157,4,l,-.014,2.22,.049,.564,42)
  q.box(a*.5,.114,.032,glassWidth,.259,.175,water,M.STONE)
  return
 }
 const n=kind==='sill'||kind==='address'?7:6
 const b=kind==='sill'||kind==='film'?2.222:.209
 glass(q,0,u,b,3.153,n,l,-.017,b>1?0:2.23,.047,.644)
 if(b>1){
  q.box(0,b*.498,-.031,w,b+.035,.181,plaster,M.STUCCO)
  q.box(0,.443,.038,w,.92,.211,water,M.TRAVERTINE)
  q.box(0,.899,.069,w,.049,.155,cap,M.STONE)
  if(l&&kind==='film'){
   q.box(0,1.627,.091,1.88,.551,.064,0x633f2c,M.PLANK)
   const stamps=pic('whole.coffee.banner',264,74,(c,w,h)=>{
    textFit(c,'COFFEE BAR',70,37,111,29,'Narrow',690,'#ead9ad',1)
    for(let j=0;j<8;j++){
     c.fillStyle=j%2?'#886343':'#ae7f4b'
     c.beginPath()
     c.ellipse(153+(j%4)*26,16+(j>>2)*34,12,7,j*1.364,0,pi*2)
     c.fill()
    }
   })
   sign(q,0,1.631,.126,1.872,.537,stamps)
  }
 }else{
  q.box(0,.113,-.008,w,.233,.209,water,M.STONE)
  q.box(0,.198,.015,w,.073,.174,frame,M.METAL)
 }
 if(kind==='address'){
  sign(q,u*(.5/n-.5),2.565,.035,.632,.324,'774',white,'Sans',460,3,false,true)
  // The lower half of the three lights nearest Homer has privacy film.
  const m=4*u/n
  q.front(-u*.5+m*.5,1.157,-.013,m,1.902,0x84ffc2,78)
  if(l)for(let i of [3,4,5,6]){
   let x=u*((i+.5)/n-.5)
   if(i===3){
    q.box(x,1.519,.008,.591,.361,.037,0x383d3a,M.MATTE)
    for(let j=0;j<6;j++)q.front(x,1.654-j*.048,.028,.5-(j%3)*.041,.013,silver,M.MATTE)
   }else signSticker(q,x,1.556+.115*sin(i*8),.016,i===4?.133:.227,i===4?.194:.309,i===5?'PICKUP':'774',green,l)
  }
 }
}
function facade(f,spec,l){
 const {emerson,anchor,piers:p,bays,words}=spec
 const base=f.sub(...anchor)
 for(let i=0;i<p.length;i++){
  const column=base.sub(p[i],0)
  if(!emerson||i>0)pilaster(column,l,bays[i]==='entry'||bays[i-1]==='entry')
  if(!emerson&&i===p.length-1){
   // A wrap-around corner base and an address light on each face.
   const u=f.sub(storeEdge.east,storeEdge.south-.179,-pi*.5)
   light(u.sub(0,.131),l)
   signSticker(u,0,1.637,.355,.287,.212,'SMOKE FREE',iron,l)
   signSticker(column,0,1.563,.268,.27,.221,'SMOKE FREE',iron,l)
  }
  if(i===bays.length)break
  const a=p[i],b=p[i+1],w=b-a,x=(a+b)/2,q=base.sub(x,0)
  const arch=bays[i]==='entry',d=arch?1.772:2.292
  if(arch){
   sliding(q,w-.837,emerson,l)
   rebate(q,w)
   rotunda(q,w,emerson,l)
   const panel=q.sub(-w*.5,0)
   signSticker(panel,0,1.714,.273,.374,.431,'WELCOME',green,l)
   signSticker(panel,.009,1.375,.27,.297,.16,'PALO ALTO',iron,l)
  }else{
   q.box(0,4.893,-.043,w,2.976,.346,plaster,M.STUCCO)
   cornice(q,w,emerson?6.536:6.448)
   storefront(q,w,bays[i],l)
  }
  if(bays[i]!=='solid')canopy(q,w,d,l)
  else canopy(base.sub(b-.665,0),1.33,d,l)
  if(words.includes(i))logo(q,emerson?3.506:3.955,d)
 }
 canopyEnds(base,emerson?p[0]:p.at(-1),emerson,l)
}
function recycling(q,l){
 // Three different lids and narrow sign slots on the sorting barrels.
 for(let j=-1;j<=1;j++){
  const x=j*.458,c=[0x234535,0x33567c,0x414241][j+1]
  q.pole(x,0,.002,.773,.189,c,M.MATTE,.206,10)
  q.pole(x,0,.747,.069,.218,tint(c,.691),M.MATTE,.231,10)
  q.pole(x,0,.815,.029,.225,tint(c,1.083),M.MATTE,.211,10)
  if(!l)continue
  q.box(x,.849,0,.247,.021,.126,0x242725)
  q.front(x,.586,.213,.234,.159,0xf4efdb,M.MATTE)
  sign(q,x,.594,.219,.214,.062,['COMPOST','RECYCLE','LANDFILL'][j+1],c,'Narrow',720,1)
  for(let s of [-1,1])q.box(x+s*.21,.721,0,.029,.052,.124,c,M.MATTE)
 }
}

export function trolley(q,l,last){
 // Green open lattice basket. The handles of the rows of nested
 // carts are spaced much more closely than their total length.
 if(!l){q.box(.035,.696,0,.917,.39,.53,green,M.METAL);return}
 for(let s of [-1,1]){
  let z=s*.275
  q.pipe([-.411,1.007,z],[-.177,.207,z],.021,steel,M.CHROME)
  q.pipe([-.341,.218,z],[.394,.218,z*.813],.018,green,M.METAL)
  q.pipe([-.313,.919,z],[.471,.859,z*.739],.029,green,M.METAL)
  q.pipe([-.251,.476,z*.854],[.421,.509,z*.728],.023,bright,M.METAL)
  for(let i=0;i<=9;i++){
   let t=i/9
   q.pipe([-.253+.68*t,.48+.023*t,z*(.85-t*.125)],[-.311+.792*t,.916-.059*t,z*(1-.253*t)],.012,green,M.METAL,.013,4)
  }
  if(l>1)for(let i=1;i<4;i++){
   let t=i/4
   q.pipe([-.247-.068*t,.48+.436*t,z*(.85+.15*t)],[.425+.049*t,.503+.356*t,z*(.725+.022*t)],.011,bright,M.METAL,.011,4)
  }
  for(let x of last?[-.318,.447]:[-.318]){
   let zz=x>0?z*.814:z
   q.box(x,.143,zz,.068,.157,.046,steel,M.METAL)
   q.pipe([x,.068,zz-.027],[x,.068,zz+.027],.064,iron,M.MATTE,.064,8)
  }
 }
 q.pipe([-.416,1.012,-.326],[-.416,1.012,.326],.029,green,M.METAL)
 q.box(.086,.495,0,.705,.039,.375,bright,M.METAL)
 q.box(-.267,.678,0,.033,.344,.428,green,M.METAL)
 q.box(-.223,.741,0,.183,.041,.421,bright,M.METAL)
 q.box(.458,.679,0,.029,.347,.388,green,M.METAL)
}

function sidewalk(f,l){
 for(let [x,z,a,n]of wholeRacks){
  let q=f.sub(x,z,a)
  if(!l){
   q.box(.035,.696,0,.917+(n-1)*.257,.39,.53,green,M.METAL)
   continue
  }
  for(let j=0;j<n;j++){
   trolley(q.sub((j-(n-1)*.5)*.257,0),l,j===n-1)
  }
 }
 for(let [x,z,a]of wholeBins)recycling(f.sub(x,z,a),l)
 for(let [x,z,a,c]of wholeLoops){
  let q=f.sub(x,z,a)
  hoop(q,l,c)
  if(l)for(let u of [-.331,.331])q.pole(u,0,-.019,.046,.059,pewter,M.METAL)
 }
}
// Court and west party wall are solid except for mechanical louvers.
function party(q,w,h,l){
 q.box(0,h*.5,-.128,w,h,.263,0xddd6c7,M.STUCCO)
 q.box(0,h+.018,-.117,w+.043,.097,.314,0xa99c8b,M.METAL)
 q.box(0,.257,-.074,w,.548,.207,water,M.CONCRETE)
 if(l)for(let x=-w/2+.87;x<w/2;x+=6.1){
  q.box(x,3.529,.047,1.33,.693,.109,0x60594d,M.METAL)
  for(let j=-5;j<=5;j++)q.box(x,3.521+j*.058,.108,1.27,.028,.036,0x887c68,M.METAL)
 }
}
export function wholeFoods(b,r,l){
 const f=wholeFrame(b),{west,east,north,south}=storeEdge
 const x=(west+east)/2,z=(north+south)/2,w=east-west,d=south-north
 f.box(x,-.091,z,w,.182,d,0xbfb5a8,M.TERRAZZO)
 party(f.sub(x,north,pi),w,6.463,l)
 party(f.sub(west,z,pi*.5),d,6.399,l)
 for(let q of wholeFaces)facade(f,q,l)
 sidewalk(f,l)
 storeRoof(f,l)
}
