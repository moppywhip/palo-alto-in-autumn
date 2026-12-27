import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {restaurant,coveredPatio,michaelWalls,michaelPeople,cornerRoom,sideWindow} from './westMichael.js'

const pearl=0xeee7d9,fog=0xb6b5a1,charcoal=0x374043,ash=0x858a8a,lichen=0xb9b459
const plaster=0xd8cbb3,rose=0x956b63,tea=0x806d54,olive=0x808855,ivory=0xebe1ca
const story=3.135,plinth=3.934
export function highFoot(r){
 // County outlines trace the upper floors over the ground-level entrance
 // and awning. Leave the paving along both streets continuous below them.
 const p=r[4].map((n,i)=>i%2?max(n,432.9):min(n,-95.16))
 return p
}
function glassRail(q,w,l,d=1.032){
 const r=q.sub(0,d)
 for(let y of [.143,1.046])r.box(0,y,0,w,.056,.059,charcoal,M.METAL)
 r.box(0,.589,-.021,w,.861,.032,0x78807c,M.GLASS)
 if(l){
  for(let k=-2;k<=2;k++)r.box(k*w*.246,.555,.021,.037,1.008,.041,charcoal,M.METAL)
  for(let d of [-1,1]){
   let s=q.sub(d*(w/2-.029),.514,d*pi/2)
   s.box(0,.559,0,1.053,.875,.033,0x75807d,M.GLASS)
   s.box(0,1.047,0,1.095,.057,.065,charcoal,M.METAL)
  }
 }
}
function metalBrow(q,w,l){
 q.box(0,0,.427,w+.284,.072,.847,0x687576,M.METAL)
 if(!l)return
 for(let d of [-1,1])q.beam([.389*w*d,.02,.761],[.389*w*d,.389,.053],.041,.043,charcoal,M.METAL)
 for(let i=0;i<7;i++)q.box(0,.071,.099+i*.114,w+.319,.065,.053,0x758689,M.METAL)
}
function lightSet(q,w,l,two,height=1.969){
 // Light stucco reveal, shadow gap, raised aluminum sash and thin sill.
 let n=two?2:3
 q.box(0,0,.049,w+.379,height+.296,.174,plaster,M.STUCCO)
 q.box(0,0,.109,w+.079,height+.117,.108,0x484844,M.METAL)
 pane(q,0,w,-height/2,height/2,n,charcoal,23,l,.174,two?0:.396,.059)
 q.box(0,-height/2-.081,.114,w+.336,.097,.263,0xc5bba7,M.STONE)
}
function glazedBalcony(f,u,l,c,k){
 f.box(0,1.55,-.056,u+.014,3.173,.163,tint(c,.812),M.STUCCO)
 f.box(0,.064,.659,u+.057,.242,1.456,0xa59e8c,M.STUCCO)
 pane(f,0,u-.812,.192,2.532,3,charcoal,23,l,.059)
 glassRail(f.sub(0,.284),u-.145,l)
 if(l===2&&k%3===0){
  let side=k%2?-1:1
  f.box(.219*side,.514,.68,.638,.071,.48,0x6c5241,M.PLANK)
  f.box(.219*side,.376,.68,.084,.36,.085,iron,M.METAL)
  for(let d of [-1,1])f.box(.219*side+d*.181,.767,.391,.036,.363,.069,iron,M.METAL)
  f.box(.219*side,.956,.391,.642,.158,.081,0x6c5241,M.PLANK)
  pots(f,-side*1.236,.831,rng(216+k),l,.718,k%2?0xb56549:0,.177)
 }
}
function bay(q,w,h,l,c,mode,j){
 // Upper stories alternate a pale box bay with a shallow screened balcony,
 // the red entry towers having a strip of louvers above every sash.
 let depth=mode===0?.677:mode===1?1.354:mode===2?.579:1.258
 let n=3
 q.box(0,(h+plinth)/2,depth/2-.063,w+.048,h-plinth+.043,depth+.126,c,M.STUCCO)
 let v=q.sub(0,depth)
 cap(v,w,h,mode===3?0x877763:pearl,M.STONE,.292)
 let corn=v.sub(0,.039,0,h-.037)
 if(mode===1||mode===3)metalBrow(corn,w,l)
 for(let k=0;k<n;k++){
  let y=plinth+story*k,p=v.sub(0,0,0,y)
  if(mode===0){
   glazedBalcony(p,w,l,c,j+k)
   p.box(-w/2+.072,1.562,.446,.164,3.174,.907,tint(c,.902),M.STUCCO)
  }else if(mode===2){
   p.box(0,.077,.593,w+.069,.182,1.399,pearl,M.STONE)
   for(let s of [-1,1])lightSet(p.sub(s*w*.219,0,0,1.579),w*.266,l,true,1.965)
  }else{
   const W=mode===1?w-.999:w-1.471
   lightSet(p.sub(0,0,0,1.619),W,l,false,1.983)
   if(mode===3||k===2)metalBrow(p.sub(0,.113,0,2.847),W,l)
  }
 }
 if(mode===0)v.box(0,h-.484,.562,w+.069,.14,1.369,c,M.STUCCO)
 q.box(0,plinth-.034,depth/2,w+.061,.185,depth+.274,tint(c,.9),M.STUCCO)
}
function eightHundred(q,w,l){
 const c=0x3f3832,wall=0x807563
 let v=q.sub(0,-.056)
 grating(v,0,w,.179,3.968,4,charcoal,23,l,0,2)
 door(v,0,.065,2.052,2.804,charcoal,l,'',true,23,true,.17)
 q.box(0,3.087,.652,w+.382,.231,1.683,c,M.METAL)
 q.box(0,3.037,1.476,w+.422,.118,.074,0x675243,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w*.5-.085),1.506,.069,.274,3.067,.24,wall,M.STONE)
  q.pipe([s*1.214,3.069,1.34],[s*1.214,3.872,.054],.028,c,M.METAL)
  q.box(s*1.143,2.967,.827,.178,.03,.146,0xffe7b3,M.GLOW)
 }
 sign(q,0,3.427,1.429,2.961,.388,'800 HIGH',0x332d29,'Sans',665,7)
 if(l===2){
  q.box(-1.493,1.397,.291,.431,.483,.067,0x5d5d5b,M.CHROME)
  q.front(-1.493,1.454,.33,.284,.199,0x434644,M.GLASS)
  for(let k=-2;k<=2;k++)q.front(-1.493+k*.064,1.328,.338,.038,.061,0xc1beb4)
 }
}
function mainRoad(q,w,h,l,first){
 const n=12,u=w/n
 const arrangement=first?
  [[1,rose],[0,lichen],[2,ash],[1,ash],[0,lichen],[0,lichen],[3,rose],[0,lichen],[1,fog],[0,lichen],[1,ash],[2,tea]]:
  [[1,ash],[2,olive],[0,lichen],[3,rose],[0,pearl],[1,ash],[0,lichen],[0,lichen],[3,rose],[2,pearl],[3,rose],[0,olive]]
 for(let j=0;j<n;j++){
  const x=u*(j+.5-n/2),v=q.sub(x,0)
  let [mode,c]=arrangement[j],entry=!first&&j===9
  let height=h-.447*(mode===0)+.447*(mode===3)-.314*(mode===2)
  bay(v,u,height,l,c,mode,j)
  if(first&&j>=10){sideWindow(v,u,l);continue}
  if(entry){eightHundred(v,u,l);continue}
  v.box(0,plinth*.493,-.046,u+.011,plinth,.149,tint(c,.76),M.STUCCO)
  if(j===3||j===6){
   door(v,0,.054,1.353,2.677,charcoal,l)
   v.box(0,2.821,.484,1.911,.158,1.118,c,M.STONE)
   if(l)for(let d of [-1,1])v.box(1.213*d,1.774,.139,.112,.322,.132,0xb7b6ac,M.METAL)
  }else{
   lightSet(v.sub(0,0,0,2.042),u-1.408,l,false,1.873)
   if(l)for(let k=-3;k<=3;k++)v.front(0,2.182+.144*k,.231,u-1.618,.026,0xbeb9ae,M.METAL)
  }
  v.box(0,.273,.082,u+.014,.347,.213,fog,M.STONE)
 }
}
function secondary(q,w,h,l,i,first){
 let floorColor=i%3===1?0xb0a68e:i%4===1?0xb6917b:0xbab9ae
 q.front(0,h/2,-.044,w+.098,h+.081,floorColor,M.STUCCO)
 cap(q,w,h,0xa09580)
 const courtyard=first?[0,8,10,12,14].includes(i):[2,4,6,22].includes(i)
 if(w<2.022)return
 const n=max(1,round(w/4.496)),u=w/n
 for(let j=0;j<n;j++){
  let x=(j+.5)*u-w/2,frame=q.sub(x,0)
  for(let k=1;k<=3;k++){
   const y=plinth+story*(k-1)
   if(y+2.01>h)continue
   if(courtyard&&(k+j)%3===0&&u>3.902)glazedBalcony(frame.sub(0,.041,0,y),u-.074,l,floorColor,0)
   else{
    const c=0xc8ba9e,W=min(2.456,u-.866)
    frame.box(0,y+1.597,.026,W+.176,2.089,.127,c,M.STUCCO)
    pane(frame,0,W,y+.636,y+2.538,2,charcoal,23,l,.099,y+2.055)
    if(l)frame.box(0,y+.603,.159,W+.171,.075,.21,0xe1d7bf,M.STONE)
   }
  }
  if((j===1&&courtyard)||i%2===0&&n===1&&w>=2.36){
   door(frame,0,.062,1.242,2.497,iron,l)
   if(l)frame.box(0,2.769,.474,1.782,.116,1.041,ash,M.METAL)
  }else if(w>3.37)grating(frame,0,u-.977,1.046,2.689,2,charcoal,23,l,.037,2,.06)
 }
}
function homerUpper(q,w,h,l,front){
 const n=front?4:max(1,round(w/3.928))
 let u=w/n
 let color=front?0x9e988b:0xc2beae
 q.box(0,(plinth+h)/2,-.114,w+.043,h-plinth+.016,.37,color,M.STUCCO)
 q.box(0,plinth,.123,w+.055,.194,.443,pearl,M.STUCCO)
 cap(q,w,h,plaster)
 for(let k=0;k<n;k++){
  let v=q.sub((k+.5)*u-w/2,.091)
  for(let y=plinth+1.613;y<h-.9;y+=story){
   let W=min(u-.829,3.091)
   if(W>1)lightSet(v.sub(0,0,0,y),W,l,false)
   if(k!==0&&l)v.box(-u/2,y,.087,.223,3.176,.254,pearl,M.STUCCO)
  }
 }
}
const fountainLocations=[[-111.45,468.601],[-111.01,489.518],[-113.003,514.113],[-113.753,533.276]]
function fountain(v,l){
 const tile=0x5e7978
 v.pole(0,0,.107,.353,.871,0xab9d8a,M.STONE,.861,14)
 v.pole(0,0,.427,.092,.881,pearl,M.STONE,.898,14)
 v.pole(0,0,.514,.017,.793,tile,M.GLASS,.769,14)
 v.pole(0,0,.531,.317,.088,0x819387,M.STONE,.107,9)
 v.pole(0,0,.804,.087,.248,0xbdb0a4,M.STONE,.278,11)
 v.pole(0,0,.884,.041,.254,0x7a918a,M.GLASS,.262,11)
 if(l)for(let j=0;j<7;j++){
  let p=v.sub(0,0,j*pi*2/7)
  p.pipe([0,.934,.134],[0,.871,.296],.012,0xb9c5bc,M.GLASS,.018,5)
  p.pipe([0,.871,.295],[0,.53,.374],.018,0xb9c5bc,M.GLASS,.009,5)
 }
}
function highCourt(b,r,l){
 let first=r[0]===65484,R=rng(r[0]),shape=highFoot(r),h=r[2]
 const updated=r.slice()
 updated[4]=shape
 if(first){
  b.poly([[...shape.slice(2,40),-104.303,443.827]],h-.458,0x837b70,M.GRAVEL)
  b.poly([[...shape.slice(0,4),-104.303,443.827,...shape.slice(40)]],h-story-.091,0x887e71,M.GRAVEL)
  const step=new Frame(b,-104.284,439.276,pi*.5)
  step.box(0,h-story*.511,-.054,9.445,3.287,.147,0xc1bba9,M.STUCCO)
  step.box(4.607,h-story*.499,1.878,.155,3.297,3.886,0xb3a290,M.STUCCO)
 }else b.poly([shape],h-.458,0x837b70,M.GRAVEL)
 if(first){coveredPatio(b,l);cornerRoom(b,l)}
 const front=first?15:17
 perimeter(b,updated,(q,w,i)=>{
  if(i===front){mainRoad(q,w,h,l,first);return}
  if(!first){secondary(q,w,h,l,i,false);return}
  if(i===20){
   restaurant(q,w,l)
   homerUpper(q,w,h-story,l,true)
   return
  }
  if(i===21){
   q.front(0,(h-story)/2,-.025,w+.05,h-story,0xaba28e,M.STUCCO)
   homerUpper(q,w,h-story,l,false)
   for(let j=0;j<3;j++)grating(q,(j-1)*3.223,2.508,.46,2.946,2,charcoal,50,l,.027,2)
   return
  }
  if(i===19||i===18||i===16||i===17){
   if(i===18){
    sideWindow(q,w,l,true)
   }else if(i===16&&w>1.4)sideWindow(q,w,l)
   else q.front(0,1.99,-.019,w+.06,4.031,tea,M.STUCCO)
   homerUpper(q,w,h,l,false)
   return
  }
  secondary(q,w,i===0?h-story:h,l,i,true)
 })
 if(first){
  const attic=new Frame(b,-114.056,438.738)
  attic.box(0,h-story+.77,0,17.552,2.419,8.965,0x8b8073,M.STUCCO)
  attic.box(0,h-story+1.987,0,17.783,.137,9.196,0x988b78,M.STONE)
  for(let d of [-1,1])for(let j=0;j<4;j++){
   const q=attic.sub(d*(1.581+j*1.637),-4.493,pi)
   q.front(0,h-story+.915,.043,1.39,1.304,0x625b51,M.METAL)
   if(l)for(let n=0;n<7;n++)q.box(0,h-story+.418+n*.161,.061,1.381,.062,.121,0x837565,M.METAL)
  }
 }
 for(let i of first?[0,1]:[2,3]){
  const [x,z]=fountainLocations[i],p=new Frame(b,x,z)
  p.flat(0,.119,0,3.456,3.514,0xb5a28c,M.HERRINGBONE)
  fountain(p,l)
 }
 const g=new Frame(b,-93.045,first?461.247:520.363)
 g.flat(-.696,.116,0,3.533,51.134,0xae9e8a,M.STONE)
 const row=first?[0,1,3,5,8,9]:[0,1,4,6,8,10,11]
 for(let j of row){
  let z=(j-5.5)*4.281
  let p=g.sub(-1.614,z,pi/2)
  p.box(0,.272,0,2.963,.304,.649,0xb5b39e,M.STONE)
  p.box(0,.428,0,2.789,.047,.556,0x675946,M.SOIL)
  for(let k=-2;k<=2;k++)bush(p,k*.568,.444,.026,.341,R.b(.426,.843),R.pick([0x505f39,0x475930,0x425832]),R,l,k%4===1?0xb5a03b:0)
 }
}
function stairTower(b,r,l){
 const h=13.817
 b.poly([r[4]],h,0x978974,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.025,w+.054,h,0xafaa94,M.STUCCO)
  cap(q,w,h,0x8e8675)
  if(w<4.82)return
  for(let j=0;j<4;j++){
   let y=1.214+j*3.059
   grating(q,0,i%2?w-1.95:1.722,y,y+1.475,3,charcoal,23,l,.041,3)
  }
  if(i===3)door(q,0,.153,2.205,2.898,iron,l,'',true)
 })
}
export const highCourts={65484:highCourt,65483:highCourt,65482:stairTower}
export function courtWalls(g){
 michaelWalls(g)
 for(let [x,z]of fountainLocations)g.post(new Frame(null,x,z),0,0,.872)
 for(let [center,row]of [[461.247,[0,1,3,5,8,9]],[520.363,[0,1,4,6,8,10,11]]]){
  let p=new Frame(null,-94.659,center)
  for(let j of row)g.rect(p,0,(j-5.5)*4.281,.634,2.951)
 }
}
export function highCourtSeats(dine,stand){michaelPeople(dine,stand)}

