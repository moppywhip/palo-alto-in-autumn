import {M,pi,TAU,sin,cos,ceil,rng,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {tablet} from '../display.js'
import {bush} from '../garden.js'
import {glow,brass,chrome,black,milk,wall,rail,boards,soffitLamp} from './shopfront.js'
import {blades} from './flowers.js'
import {bottle} from './merch.js'
import {casework,stand,box,desk,lamp,globe} from './retail.js'
import {tfkFoot,tfkD,tfkN,tfkSpan,eastA} from './gardenPlan.js'
import {ride,earth,harvest,drinkBoard} from './trueArt.js'
import {setting,lumber} from './trueCraft.js'

const cream=0xf6eedf,linen=0xded8cb,leaf=0x6f8a2e,soil=0x393121,iron=0x31332c
const green=0x768d30,sour=0xa2ae48,drift=0xd4b796,honey=0xd7ae78,copper=0xb98052
const cold=0xc0c0b8,grate=0x525553,light=0xfffde2,umber=0x654531
const H=4.57,L=14.072,z1=-10.296,mid=6.207
function banquette(q,w,l,double){
 const back=0x718b22,chair=0x637913
 q.box(0,.206,0,w,.347,.492,0x3f332e,M.PLANK,31)
 q.box(0,.39,0,w,.144,.601,leaf,M.FABRIC)
 q.box(0,.722,-.267,w,.692,.18,back,M.FABRIC)
 q.box(0,1.071,-.282,w+.008,.086,.207,umber,M.MAPLE)
 if(l){
  const n=ceil(w/.288)
  for(let j=0;j<n;j++){
   const x=(j+.5)*w/n-w*.5
   q.box(x,.765,-.157,w/n-.012,.56,.042,tint(back,j%2?.976:1.013),M.FABRIC,31)
   if(l===2){
    for(let y of [.634,.847])q.disk(x,y,-.127,.015,.016,chair,M.MATTE,5)
    if(j%2===0)q.box(x,.374,.289,.019,.128,.047,0x4a5715,M.FABRIC,31)
   }
  }
 }
 if(double){
  q.box(0,1.012,-.514,w,.219,.425,0x554130,M.PLANK,31)
  q.box(0,1.131,-.51,w,.047,.448,0x34312a,M.METAL)
  if(l){
   const R=rng(467.31)
   for(let j=-w*.5+.143;j<w*.5;j+=.182){
    blades(q,j,1.105,-.544,.123,R.b(.387,.576),R.pick([0x375c33,0x759954,0x6d955b,0x9cbd72]),R,6)
   }
  }
 }
}
const quarter=pi*.5
const guests=[
 [23,26,0,22],[0,0],[29,31,34,24],[25,36],[0,0,0,0],[27,21,26,20],[22,0],[32,31],
 [23,24,21,20],[0,0],[35,28,0,24],[30,21],[0,21],[0,0],[22,25],[34,25],
 [27,0,32,28],[0,0],[0,0],[21,22],[0,0],[33,31],[0,0,30,25],[22,29]
]
function diningTables(q,cb){
 let k=0
 for(let [x,a]of [[.549,-quarter],[mid-.548,quarter],[mid+.548,-quarter]]){
  for(let i=0;i<8;i++){
   let z=z1+(i-3.5)*1.718
   let seats=guests[k++]
   cb(q.sub(x,z,a),seats.length===4?1.338:.816,seats)
  }
 }
 // Separate two-tops by the large windows.
 for(let [x,a,n] of [[1.721,quarter,[22,31]],[4.206,quarter,[0,0]],[6.722,quarter,[25,20]],[9.535,quarter,[33,31]]]){
  cb(q.sub(x+.659,-1.573,a),.841,n,true)
 }
}
function stool(a,l,c,high=false){
 if(high){
  a.pole(0,0,0,.037,.213,iron,M.METAL,.2,9)
  a.pole(0,0,.033,.621,.047,iron,M.METAL,.048,7)
  a.pole(0,0,.629,.074,.204,c,M.MAPLE,.205,10)
  if(l)a.pole(0,0,.148,.025,.174,iron,M.METAL,.175,9)
  return
 }
 a.box(0,.433,0,.451,.061,.424,0xb6b3aa,M.FABRIC)
 for(let s of [-1,1]){
  a.beam([s*.199,.012,.211],[s*.181,.427,.171],.033,.033,c,M.METAL)
  a.beam([s*.198,.012,-.209],[s*.187,.866,-.231],.034,.034,c,M.METAL)
 }
 a.box(0,.858,-.217,.416,.044,.039,c,M.METAL)
 if(l)for(let u of [-.101,0,.101])a.beam([u,.452,-.169],[u,.827,-.218],.033,.021,c,M.METAL)
}
function table(q,w,l,people,single){
 let n=w>1.1?2:1
 q.box(0,.75,.667,w,.054,.782,honey,M.MAPLE)
 q.pole(0,.667,0,.044,.231,cold,M.METAL,.223,7)
 q.pole(0,.667,.041,.684,.064,cold,M.METAL,.063,7)
 let P=rng(q.z*1.17)
 for(let j=0;j<n;j++)for(let s=0;s<2;s++){
  let a=q.sub((j-(n-1)*.5)*.671,s*1.337,s*pi)
  if(single||s)stool(a,l,cream)
  if(l)setting(a,.484,.779,l,people[j+s*n])
 }
 if(l){
  const p=q.sub(w*.354,.67,0,.778)
  p.pole(0,0,0,.114,.067,cream,M.LIMESTONE,.086,9)
  blades(p,0,.083,0,.073,.126,leaf,P,8)
  for(let u of [-.127,-.192])p.pole(u,0,0,.141,.03,u<-.15?copper:milk,M.MAPLE,.026,6)
 }
}
function drum(f,l,wide){
 const h=2.721,r=wide?.889:.622
 for(let a of [-1,1])f.pole(r*a*.622,0,h+.587,H-h-.51,.012,iron,M.METAL,.012,5)
 f.pole(0,0,h,.721,r*.97,0x563421,M.PLANK,r*.97,l?23:12)
 if(l){
  for(let i=0;i<8;i++)f.pole(0,0,h+i*.091,.069,r,tint(umber,1.044+.073*cos(3*i)),M.PLANK,r,23,false)
  for(let i=0;i<5;i++)f.sub(0,0,i*TAU/5).box(0,h+.347,r-.014,.047,.773,.039,iron,M.METAL)
 }
 f.pole(0,0,h-.028,.021,r*.911,glow,M.GLOW,r*.911,l?19:11)
 f.pole(0,0,H-.073,.019,r*1.218,0xffda96,M.GLOW,r*1.23,l?19:13)
}
export function diningRoom(q,l){
 const X=tfkN(-tfkD)
 q.box(.083,2.528,-tfkD*.5,.166,5.057,tfkD,0x80614e,M.PLANK,15)
 wall(q,0,X+.146,0,4.969,0x845a41,M.PLANK,.192,.191-tfkD)
 let left=q.sub(.179,-.116,-quarter),right=q.sub(tfkSpan,0,quarter-eastA)
 right.box(-tfkD*.5,H*.5,.047,tfkD+.062,H,.109,0xf2e4d1,M.TILE,15)
 lumber(left,0,tfkD-.396,.119,H,.017,l,0xb37a50,.291)
 lumber(q,0,10.677,.027,H,.265-tfkD,l,0xc29669,.281)
 q.box(9.744,H+.06,-9.754,19.214,.123,19.346,0xa17a55,M.PLANK,32)
 for(let [x,a,d]of [[.549,-quarter,0],[mid-.548,quarter,true],[mid+.548,-quarter,0]])banquette(q.sub(x,z1,a),L,l,d)
 diningTables(q,(s,w,v,m)=>table(s,w,l,v,m))
 if(!l)return
 // The little flecks pick up the oak grain through their gaps.
 left.front(9.343,2.569,.049,6.023,2.54,0xfffaeb,M.SIGN,ride())
 q.front(6.571,2.815,-tfkD+.317,3.008,2.834,milk,M.SIGN,earth())
 q.box(3.128,1.598,-tfkD+.308,2.112,3.196,.141,0x70503e,M.MAPLE)
 q.box(3.128,1.512,-tfkD+.421,1.934,3.032,.071,0x4d3930,M.PLANK)
 for(let side of [-1,1]){
  q.box(3.121+.903*side,1.363,-tfkD+.477,.043,.623,.041,chrome,M.CHROME)
  let p=q.sub(3.116+side*1.372,-18.836)
  p.pole(0,0,0,.563,.224,0x535444,M.METAL,.331,9)
  bush(p,0,.517,0,.411,1.182,0x566732,rng(side),l)
 }
 for(let z of [-5.743,-10.29,-14.984]){
  drum(q.sub(6.154,z),l,true)
  for(let x of [1.399,3.832,8.478,10.676])soffitLamp(q,x,H,z+.537,l,cold,.09)
 }
 for(let x of [1.336,3.893,6.111,9.831])globe(q,x,2.618,-1.65,.12,black,H,l)
 for(let x of [1.35,10.533]){
  q.box(x,H-.041,z1,.069,.126,L+.583,iron,M.METAL)
  for(let j=-3;j<=3;j++)soffitLamp(q,x,H-.098,z1+j*2.008,l,iron,.068)
 }
 for(let [x,z]of [[2.111,-2.079],[11.923,-4.124],[10.826,-12.876]])q.box(x,2.245,z,.192,4.49,.188,iron,M.METAL,15)
}
function servers(q,l,n=4){
 let P=rng(q.x+q.z*4.009)
 for(let i=0;i<n;i++){
  let x=1.564*i
  q.box(x,.729,0,1.519,1.417,.878,0xb0ada6,M.METAL)
  q.box(x,1.303,.043,1.555,.349,.908,0xd9d5cc,M.METAL)
  q.box(x,1.689,.054,1.588,.431,.947,0x65665e,M.METAL)
  q.box(x,1.721,.543,1.074,.313,.084,0x393d36,M.GLASS)
  if(!l)continue
  for(let j=-1;j<=1;j++)q.disk(x+j*.191,1.393,.527,.038,.038,0xe56333,M.GLOW,7)
  q.box(x,1.94,.119,1.544,.064,1.133,chrome,M.METAL)
  for(let j=0;j<4;j++){
   let c=P.pick([0x665040,0xbc8050,0x3c4c33,0x794442])
   bottle(q.sub(x-.588+.321*j,.217,0,1.977),c,l,1.144,1,black)
  }
 }
}
const barX=17.782
const barRow=[[-5.034,23],[-5.944,0],[-6.867,0],[-7.813,0],[-8.751,31],[-9.648,0],[-10.611,24]]
export function kitchen(q,l){
 const pass=q.sub(11.247,-13.87,quarter)
 casework(pass,10.673,1.024,1.351,0xb28560,M.MAPLE,cream)
 const bar=q.sub(barX,-7.88,quarter)
 const back=q.sub(19.463,-7.883,quarter)
 casework(bar,7.721,1.081,.886,0x45413a,M.METAL,0xd4bb96)
 casework(back,7.774,.958,.557,0x959590,M.METAL,chrome)
 for(let [z,k]of barRow)stool(q.sub(barX-.766,z,-quarter),l,sour,true)
 for(let [x,z]of [[16.321,-2.261],[18.977,-2.282]])desk(q.sub(x,z),l,1.364,.724,0xb78055,M.PLANK,0xefe2c7)
 for(let i=0;i<5;i++){
  let a=pass.sub(-4.319+i*2.129,0)
  for(let j=0;j<2;j++){
   let u=-.414+j*.793
   a.pole(u,0,2.857,H-2.861,.011,iron,M.METAL,.011,5)
   a.pole(u,0,2.562,.364,.215,cream,M.METAL,.094,10)
   a.pole(u,0,2.548,.037,.187,light,M.GLOW,.18,9)
  }
 }
 q.box(15.281,1.951,-14.341,6.641,3.764,.271,0xded7ca,M.TILE)
 q.box(14.843,3.655,-16.995,6.726,1.064,2.892,cold,M.METAL)
 servers(q.sub(12.644,-18.778),l,4)
 for(let i=0;i<4;i++){
  const a=q.sub(12.578+1.617*i,-13.972)
  a.box(0,1.559,0,1.63,1.277,.235,0xddceb9,M.TILE)
  a.box(0,2.278,0,1.679,.083,.554,cold,M.METAL)
  a.box(0,2.196,.178,1.611,.057,.137,glow,M.GLOW)
 }
 if(!l)return
 const P=rng(837.1)
 for(let [x,z,y,d,n]of [[-.04,-.061,1.071,0,1],[-.034,-.302,1.272,.044,9]]){
  for(let i=0;i<n;i++){
   const a=pass.sub(-4.411+1.122*i,z,0,y)
   if(i%3===0){
    for(let j=0;j<4;j++)a.pole(0,0,.041*j,.046,.141,linen,M.LIMESTONE,.17,8)
    a.box(0,-.198,0,.356,.153,.347,cream,M.MATTE,15)
   }else{
    a.pole(0,0,-.178,.157,.088,0x936c47,M.MAPLE,.163,8)
    for(let s of [-1,1])a.ball(.128*s,-.009,0,.104,P.pick([0xba4524,0xcb9636,0x9f8745]),M.MATTE,.081,.091,7)
   }
  }
 }
 const s=q.sub(tfkSpan,0,quarter-eastA)
 s.front(-7.513,2.884,.113,4.742,1.323,milk,M.SIGN,drinkBoard())
 s.front(-13.491,2.069,.123,2.449,2.452,milk,M.SIGN,harvest())
 for(let z of [-4.523,-10.651]){
  const t=s.sub(z,.493)
  t.box(0,2.891,0,1.164,.751,.117,black,M.METAL)
  t.front(0,2.891,.066,1.036,.646,0x819093,M.GLASS)
  t.front(0,2.637,.073,1.032,.08,0x9b5334,M.MATTE)
 }
 for(let i=0;i<2;i++){
  let h=1.422+i*.443
  back.box(0,h,-.044,7.429,.056,.363,copper,M.MAPLE)
  back.box(0,h-.045,.08,7.412,.024,.061,glow,M.GLOW)
  for(let j=0;j<23;j++){
   let c=P.pick([0x504731,0x3e4c3a,0x665346,0x704324,0xa69b7b])
   bottle(back.sub(-3.444+j*.301,.026,0,h+.031),c,l,P.b(1.049,1.529),j%2,iron)
  }
 }
 for(let i=-2;i<=2;i++){
  let x=i*1.343
  bar.pole(x,0,2.435,.467,.313,cream,M.MATTE,.163,11)
  bar.pole(x,0,2.381,.081,.269,glow,M.GLOW,.276,10)
  bar.pole(x,0,2.878,1.696,.017,iron,M.METAL,.017,6)
  const plant=bar.sub(x,.083,0,1.083)
  plant.pole(0,0,0,.137,.08,milk,M.LIMESTONE,.088,9)
  blades(plant,0,.117,0,.109,.179,0x679047,P,8)
 }
}
export function truePeople(plan,q){
 for(let [x,a]of [[.549,-quarter],[mid-.548,quarter],[mid+.548,-quarter]])box(plan,q.sub(x,z1,a),0,-.045,L,.651)
 diningTables(q,(s,w,v,one)=>{
  let n=v.length/2
  box(plan,s,0,.667,w,.751)
  for(let j=0;j<n;j++)for(let i=0;i<2;i++){
   let a=s.sub((j-(n-1)*.5)*.671,i*1.337,i*pi)
   if(one||i)box(plan,a,0,0,.425,.471)
   if(v[j+i*n])plan.seat(a,v[j+i*n])
  }
 })
 box(plan,q,11.247,-13.87,1.349,10.692)
 box(plan,q,barX,-7.88,.889,7.721)
 box(plan,q,19.461,-7.882,.557,7.774)
 box(plan,q,15.381,-14.337,6.697,.334)
 box(plan,q,14.863,-18.757,6.221,.918)
 for(let [z,k]of barRow){
  let a=q.sub(barX-.766,z,-quarter)
  box(plan,a,0,0,.401,.413)
  if(k)plan.seat(a.sub(0,0,0,.237),k)
 }
 for(let x of [16.321,18.977])box(plan,q,x,-2.261,1.364,.724)
 for(let [x,z]of [[2.111,-2.079],[11.923,-4.124],[10.826,-12.876]])box(plan,q,x,z,.213,.211)
 for(let p of [
  [3.483,-18.211,1.093,22,cream],[9.458,-14.784,-2.857,23,cream],[9.581,-7.253,-1.217,36],
  [12.728,-13.314,3.166,28,cream],[13.218,-16.421,-1.138,29,cream],
  [12.562,-10.889,-3.183,25,cream],[18.657,-7.576,3.669,23,cream],
  [18.609,-10.532,2.884,22,cream],[16.246,-3.13,1.478,31,iron],[16.36,-1.331,-1.541,32]
 ])stand(plan,q,...p)
 for(let x of [2.418,6.46,9.942,15.767])for(let z of [-3.441,-9.86,-16.028])lamp(plan,q,x,z,3.677,.883)
}
