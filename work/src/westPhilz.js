import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// A continuous coffee room around the corner of Forest and Alma. Its front
// and side window frames are both open into the same interior volume.
const steel=0x706f6c,ironwork=0x3f4342,linen=0xf0eddf,creamStone=0xdbcdb7,wood=0x885f3f,honey=0xd2a673
const plaza=b=>new Frame(b,-153.245,273.115,-.0445)
const angle=b=>new Frame(b,-159.87,273.41,1.541)
function kettle(q,l){
 q.disk(0,0,.092,.335,.329,0x302729,M.METAL,21)
 q.disk(-.017,-.018,.117,.301,.298,0xf7a627,M.METAL,21)
 q.box(-.011,.176,.151,.534,.047,.033,0xfcbd54,M.METAL)
 q.ring(.021,.093,.136,.182,.32,.051,0x382728,M.METAL,21)
 q.beam([-.199,.127,.121],[-.403,.291,.122],.048,.049,0x372928,M.METAL)
 q.box(-.401,.304,.13,.106,.062,.046,0x332727,M.METAL)
 q.disk(0,.263,.144,.044,.047,0x453733,M.METAL,11)
 if(l){
  for(let [x,t] of [[-.939,'Philz'],[1.031,'Coffee']]){
   let w=x<0?1.484:1.537
   for(let [a,b] of [[-.034,-.041],[.023,-.029],[.008,.019]])sign(q,x+a,b,.05,w,.626,t,0x362632,'Script',690,0)
   sign(q,x,0,.086,w,.619,t,linen,'Script',670,0,false,true)
  }
 }
}
function teacup(q,x,z,y,l,c=linen){
 if(!l)return
 q.pole(x,z,y,.129,.041,c,M.STONE,.054,9)
 q.pole(x,z,y+.125,.017,.055,0x38281f,M.MATTE,.053,9)
 q.pole(x,z,y+.032,.064,.046,0xcb9e63,M.MATTE,.051,9)
 if(l===2)q.disk(x,y+.067,z+.049,.019,.018,0x784b35,M.MATTE,7)
}
function cafeRoom(q,l){
 const w=12.923,h=4.154,d=12.484
 q.box(.022,.124,-d/2,w,.093,d,0x90775e,M.STONE)
 q.box(.027,h+.093,-d/2,w,.178,d,0x978566,M.PLANK)
 q.front(.023,h/2,-d,w,h,0x7b553f,M.BRICK)
 q.sub(w/2,-d/2,pi/2).front(0,h/2,0,d,h,0x8a674c,M.PLANK)
 // Keep the west side open to the windows facing Alma.
 let bar=q.sub(.525,-5.765)
 counter(bar,9.57,1.243,.854,0xb68c5c,0x785835,M.PLANK)
 bar.box(2.465,1.911,-2.511,3.648,3.626,.281,0x936346,M.BRICK)
 bar.box(-2.255,1.935,-2.537,6.587,3.907,.288,0xb18056,M.PLANK)
 if(!l)return
 // Angled menu boards, funnel-shaped pour-over cones, cups with sleeves,
 // oscillating stem pendants and a standing ledge along the glass.
 for(let j=0;j<3;j++){
  const v=bar.sub(-4.556+j*1.922,-2.25)
  v.box(0,2.741,0,1.735,1.339,.132,0x464945,M.PLANK)
  sign(v,0,3.229,.073,1.431,.151,['DARKER','MEDIUM','LIGHTER'][j],0xe6d79d,'Narrow',610,4)
  if(l===2)for(let k=0;k<6;k++){
   v.front(-.188,3.012-k*.145,.076,1.072-(k%3)*.084,.029,linen,M.MATTE)
   v.front(.592,3.016-k*.145,.075,.159,.037,linen,M.MATTE)
  }
 }
 bar.box(2.296,1.448,-1.693,3.581,.649,.857,0x645142,M.PLANK)
 for(let k=0;k<7;k++){
  let x=1.131+.387*k
  bar.pole(x,-1.632,1.765,.597,.159,0x262323,M.MATTE,.171,10)
  bar.pole(x,-1.632,2.352,.066,.182,0xad8f69,M.STONE,.17,10)
  bar.box(x,2.12,-1.455,.147,.112,.023,linen,M.MATTE)
 }
 for(let j=-4;j<5;j++){
  const t=bar.sub(j*.419-.644,.092)
  t.pole(0,0,1.235,.247,.071,silver,M.CHROME,.082,9)
  t.pole(0,0,1.478,.176,.043,j%3===0?0x4a6460:0xd9d9ce,M.STONE,.133,9)
  t.pole(0,0,1.647,.041,.13,0x372820,M.MATTE,.129,9)
  t.box(.11,1.39,.015,.042,.13,.041,0x2c2424,M.METAL)
 }
 for(let i=0;i<4;i++){
  teacup(bar,2.87+.211*i,.171,1.265,l)
  bar.pole(3.875+.178*i,.081,1.278,.417,.053,linen,M.STONE,.066,11)
 }
 tablet(bar,2.365,.044,1.263,l)
 for(let j=-4;j<=4;j++){
  let v=q.sub(j*1.203,-3.038-.116*(j%3)),h=2.876+(j%2)*.238
  v.pole(0,0,h,4.182-h,.013,0x322423,M.METAL)
  v.pole(0,0,h-.223,.281,.172,0x5b4741,M.METAL,.057,11)
  v.ball(0,h-.246,0,.098,0xffdfa3,M.GLOW)
 }
 tracklights(q,2.943,-5.57,3.917,6.034,4,l)
 q.box(-4.071,1.047,-.414,4.512,.091,.511,wood,M.PLANK)
 for(let j=0;j<3;j++){
  const x=-5.587+j*1.462
  q.pole(x,-.98,.177,.657,.038,iron,M.METAL)
  q.pole(x,-.98,.808,.068,.237,honey,M.PLANK,.235,11)
  q.pole(x,-.98,.173,.065,.228,iron,M.METAL,.175,9)
  q.pole(x,-.517,.184,.864,.036,iron,M.METAL)
  if(j!==1)teacup(q,x,-.453,1.089,l)
 }
}
function forestEntrance(q,w,l){
 const h=7.498
 cafeRoom(q,l)
 q.box(0,(h+4.085)*.5,-.133,w+.041,h-4.081,.298,creamStone,M.LIMESTONE)
 q.box(0,.114,-.271,w+.027,.228,.568,creamStone,M.STONE)
 for(let [x,u]of [[-6.314,.641],[-1.047,.846],[3.089,.895],[6.304,.689]]){
  q.box(x,2.144,-.316,u,4.241,.739,creamStone,M.LIMESTONE)
  if(l)q.box(x,.211,-.319,u+.062,.121,.849,0xc8b7a4,M.STONE)
 }
 const fronts=[[-3.757,4.512],[1.004,3.257],[4.736,2.437]]
 for(let [i,[x,u]] of fronts.entries()){
  let v=q.sub(x,0)
  if(i===2){
   entry(v,0,-.543,u,4.12,steel,l,'101',true,3.073,.143,true)
  }else{
   glazing(v,0,u,.254,4.12,i===0?2:1,steel,l,-.48,3.517,.069,.413)
   v.box(0,.211,-.284,u,.163,.607,0x74685b,M.STONE)
   if(l)v.box(0,1.127,-.428,u,.038,.044,ironwork,M.METAL)
  }
  v.box(0,3.657,.175,u,.072,1.62,0x8f8c83,M.METAL)
  v.box(0,3.667,.987,u+.029,.107,.059,0x66635f,M.METAL)
  if(l){
   for(let s of [-1,1])v.pipe([s*(u*.434),3.669,.894],[s*(u*.434),4.075,-.168],.021,steel,M.METAL)
   for(let j=0;j<6;j++)v.box(0,3.617,-.367+.215*j,u,.033,.068,steel,M.METAL)
  }
 }
 kettle(q.sub(-3.747,.078,0,4.899),l)
 for(let i=0;i<3;i++){
  const h=4.232+i*1.248
  if(l)q.front(0,h,.023,w,.018,0xb1a18c,M.STONE)
 }
 for(let i=0;i<6;i++)if(l)q.box((i-2.5)*2.237,5.876,.031,.017,3.209,.019,0xb5a692,M.STONE)
 cap(q,w,h,0xe3d6c6)
}
const yellow=0xffc832
function parasol(p,l){
 const h=2.514,r=1.276,n=8
 p.pole(0,0,0,h+.047,.031,0x71563a,M.PLANK)
 p.pole(0,0,h,.124,.047,wood,M.PLANK,.037,7)
 for(let i=0;i<n;i++){
  const a=i*pi*2/n,b=(i+1)*pi*2/n
  const u=[cos(a)*r,h-.461,sin(a)*r],v=[cos(b)*r,h-.461,sin(b)*r]
  p.b.tri(p.p(0,h,0),p.p(...v),p.p(...u),i%2?yellow:0xfcc33c,M.FABRIC)
  const underside=([x,y,z])=>p.p(x,y-.012,z)
  p.b.tri(p.p(0,h-.012,0),underside(u),underside(v),0xf1af28,M.FABRIC)
  p.b.quad(underside(u),underside(v),p.p(...v),p.p(...u),0xe7a624,M.FABRIC)
  if(l){
   p.pipe([0,h-.046,0],u,.014,wood,M.PLANK,.012,5)
   p.pipe([0,h-.677,0],[u[0]*.591,h-.306,u[2]*.591],.011,wood,M.PLANK,.012,5)
  }
 }
}
function cafeSet(p,l,id,shade){
 if(shade)parasol(p,l)
 const c=id%3===1?0x414445:0xe2ded0
 p.pole(0,0,.636,.043,.365,c,M.METAL,.367,17)
 p.pole(0,0,.016,.646,.046,steel,M.METAL)
 p.pole(0,0,.008,.047,.268,iron,M.METAL,.201,13)
 if(l){
  teacup(p,-.22,.064,.681,l)
  if(id%2===0)teacup(p,.233,-.066,.681,l)
 }
 for(let d of [-1,1]){
  let v=p.sub(.661*d,0,d*pi/2)
  if(!l){v.box(0,.431,0,.464,.069,.452,c,M.METAL);continue}
  for(let k=-2;k<=2;k++)v.box(0,.434,.089*k,.43,.034,.074,c,M.METAL)
  for(let j=0;j<3;j++)v.box(0,.624+j*.091,-.23-j*.019,.439,.065,.024,c,M.METAL)
  for(let s of [-1,1]){
   v.beam([s*.202,.032,.244],[s*.202,.874,-.282],.034,.034,c,M.METAL)
   v.beam([s*.202,.029,-.224],[s*.202,.431,.191],.039,.042,c,M.METAL)
  }
 }
}
// Location, rotation in plan, yellow sunshade and occupied seats.
const terrace=[
 [-156.756,274.295,.167,true,3],[-152.276,274.073,-.121,false,1],
 [-141.721,271.596,.221,true,3],[-138.557,270.764,-.153,false,0],
 [-135.272,271.747,.024,true,1],[-132.629,271.196,-.142,true,2],
 [-161.612,268.865,1.735,true,2],[-161.785,265.445,1.396,true,3],[-161.641,259.166,1.483,true,1]
]
export function philzWalls(g){
 for(let [x,z,a]of terrace)g.rect(new Frame(null,x,z,a),0,0,1.776,.628)
 g.rect(plaza(null),5.418,.621,1.582,.648)
}
export function philzPeople(dine,stand){
 for(let [i,[x,z,a,,mask]]of terrace.entries())for(let d of [-1,1]){
  if(mask&(d<0?1:2))dine(new Frame(null,x,z,a,z>272?.139:.118).sub(d*.62,0,d*pi/2),20+((i*3+d+2)%15))
 }
 const v=plaza(null)
 stand(v.sub(.951,-4.187,-1.847),25)
 stand(v.sub(1.68,-3.416,-1.71),32)
 stand(v.sub(-1.047,-6.882,1.427),29)
 stand(v.sub(3.397,-6.647,1.534),20)
}
export function philz(b,r,l){
 let h=7.498
 b.poly([r[4]],h-.031,0xa59986,M.GRAVEL)
 let v=plaza(b)
 v.flat(-2.716,.113,-26.821,16.901,54.156,0xb7b6ad,M.CONCRETE)
 let courtyard=new Frame(b,-137.478,270.719)
 courtyard.flat(0,.114,0,14.61,3.377,0xbbb8ae,M.CONCRETE)
 perimeter(b,r,(q,w,i)=>{
  if(i===1){forestEntrance(q,w,l);return}
  if(i===0){
   const side=angle(b),end=12.771
   side.box(-end/2,5.773,-.147,end,3.414,.366,creamStone,M.LIMESTONE)
   side.box(-end/2,.216,-.183,end,.188,.387,0xac9e8b,M.STONE)
   for(let k=0;k<3;k++){
    const p=side.sub(-end*(k+.5)/3,0)
    glazing(p,0,3.753,.268,4.143,2,steel,l,-.241,3.086)
    p.box(-2.093,2.195,-.118,.526,4.281,.404,creamStone,M.LIMESTONE)
    if(l)for(let j=0;j<5;j++)p.box(0,3.656,.074+.153*j,3.822,.053,.078,steel,M.METAL)
   }
   kettle(side.sub(-2.276,.069,0,4.788),l)
   let u=w-end,t=q.sub(-end/2,0),n=7
   t.box(0,(h+4.073)/2,-.156,u,h-4.058,.332,creamStone,M.LIMESTONE)
   for(let k=0;k<n;k++){
    let a=t.sub(u*((k+.5)/n-.5),0)
    a.box(-u/(2*n),2.109,-.091,.771,4.296,.218,creamStone,M.LIMESTONE)
    if(k===2){
     grating(a,0,u/n-.818,.149,4.104,3,steel,23,l,0,2)
     door(a,0,.071,2.433,3.155,ironwork,l,'',true)
     if(l)sign(a,0,3.719,.177,.848,.396,'663',linen)
    }else grating(a,0,u/n-.733,.159,4.141,3,steel,23,l,-.076,2)
    if(l)a.box(0,3.598,.407,u/n-.743,.105,1.183,steel,M.METAL)
   }
   cap(q,w,h,linen)
   return
  }
  if(i===2){
   q.box(0,5.763,-.152,w,3.426,.336,creamStone,M.LIMESTONE)
   glazing(q,0,w-.086,.228,4.103,2,steel,l,-.176,3.066)
   q.box(0,.134,-.146,w,.197,.331,0xbba689,M.STONE)
   return
  }
  if(i===5){
   // The east terrace is set back from the corner and shaded by a
   // second-floor loggia with a single long rectangular opening.
   for(let d of [-1,1])q.box(d*(w*.5-.314),3.767,-.163,.628,7.471,.331,creamStone,M.LIMESTONE)
   q.box(0,4.429,-.128,w,2.337,.266,creamStone,M.LIMESTONE)
   q.box(0,7.343,-.146,w,.271,.28,creamStone,M.LIMESTONE)
   let porch=reveal(q,0,w-1.221,5.615,7.228,2.194,creamStone)
   grating(porch,0,w-1.221,5.637,7.244,7,steel,23,l,.03,2)
   for(let k=-1;k<=1;k++){
    const p=q.sub(k*4.122,0)
    grating(p,0,3.829,.174,3.306,2,steel,23,l,-.111,2)
    p.box(1.947,1.74,-.085,.352,3.381,.203,creamStone,M.LIMESTONE)
    p.box(0,3.077,.316,3.851,.097,1.143,steel,M.METAL)
   }
   return
  }
  q.front(0,h*.5,-.054,w+.113,h+.066,0xc1b6a4,M.STUCCO)
  cap(q,w,h,0xcbbcad)
  if(w>7.13){
   const n=max(1,round(w/5.518)),u=w/n
   for(let k=0;k<n;k++){
    let f=q.sub(u*((k+.5)-n/2),0)
    grating(f,0,u-.721,3.967,6.487,3,silver,23,l,.028,2)
    if(i===10&&k===2){
     f.box(0,1.817,.046,u-.671,3.411,.124,0x586468,M.METAL)
     if(l)for(let j=0;j<15;j++)f.front(0,.237+j*.212,.124,u-.741,.041,0x424c4f,M.METAL)
    }else if(i!==8)grating(f,0,u-.739,.881,3.116,3,silver,23,l,.033,2)
    else door(f,0,.023,1.288,2.761,iron,l)
   }
  }
 })
 // Upper office storey with recessed dark glass and a deep slatted brow.
 let loft=new Frame(b,-152.721,244.716,-.024)
 loft.box(0,8.711,0,12.388,2.497,46.762,0x857965,M.STUCCO)
 loft.box(0,10.145,0,14.816,.411,47.364,creamStone,M.LIMESTONE)
 for(let d of [-1,1]){
  const a=loft.sub(0,0,d*pi*.5).sub(0,6.191)
  pane(a,0,46.815,7.558,9.967,27,steel,23,l,.026)
  for(let k=0;k<(l?6:2);k++)a.box(0,9.85,.298+k*.217,47.602,.081,.118,ironwork,M.METAL)
  const c=loft.sub(0,d*23.389,d===1?0:pi)
  pane(c,0,12.313,7.593,9.944,6,steel,23,l,.022)
  for(let e of [-1,1])c.box(4.779*e,8.971,.221,.65,2.906,.588,creamStone,M.LIMESTONE)
 }
 for(let [i,[x,z,a,shade]] of terrace.entries())cafeSet(new Frame(b,x,z,a,z>272?.141:.115),l,i,shade)
 const colors=[0x329abe,0x249470,0x605e5b]
 for(let i=0;i<3;i++){
  let bin=v.sub(4.876+i*.569,.647)
  bin.box(0,.586,0,.486,.913,.544,colors[i],M.MATTE)
  bin.box(0,1.053,0,.537,.093,.578,ironwork,M.MATTE)
  if(l)bin.box(0,.841,.279,.183,.146,.019,linen,M.METAL)
 }
}
export const philzShop={68025:philz}

