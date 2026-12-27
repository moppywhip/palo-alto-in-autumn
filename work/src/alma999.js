// The high red parapet is not the roof. The barrel behind it rises
// almost two metres higher and turns down at both ends. The old retail
// shell has two separate entrances around the Addison corner.
import {Frame} from './mesh.js'
import {pi,M,max,min,rng} from './palette.js'
import {openings,letters} from './eastMasonry.js'
import {glazing,room,entry,counter,tracklights,tablet} from './display.js'
import {pane,silver,paper} from './millwork.js'
import {bush,tuft} from './garden.js'

const X=-161.609,Z=663.784,D=28.142,W=31.883
const frame=b=>new Frame(b,X,Z,.0021)
const rouge=0xb75547,terra=0xaf4c43,plinth=0xab9880,glassTrim=0x403931,oldGold=0xb89057
const plaster=0xe9dec5,honey=0xbe9463,pitch=0x483c37
const grade=.152,top=5.826,h=3.107
const lanes=[.937,3.974,6.993,10.04,13.064,16.081,19.109,22.139,25.165]
const back=[[1.065,3.205],[7.614,10.032],[11.981,14.186],[15.246,17.409],[18.546,20.737],[21.834,24.029]]

export function redWalls(g){
 const q=frame(null)
 g.rect(q,W*.5,D*.5,W,D,.085)
 g.rect(q,29.696,D+1.066,3.045,2.13,.103)
 g.rect(q,6.143,D+.913,2.544,1.124,.062)
 for(let u of [17.63,20.913,24.366])g.rect(q,u,D+.497,.172,1.219,.063)
}
export function redGrade(x,z){
 if(x<-166||z<663||x> -129||z>698)return null
 const u=x-X+(z-Z)*.0021,v=z-Z-(x-X)*.0021
 if(u<0&&v>0&&v<D&&u> -1.42)return grade
 if(v>D&&v<D+2.681&&u>0&&u<W){
  if(u>14.231&&u<24.529&&v<D+1.328)return .216
  return grade
 }
 return null
}

export function barrelRoof(x,z){
 const d=z-14.051,ds=d*d
 const fall=.004721*(x-15.897)
 let a=7.74842+ds*(.000013828*ds-.018903)+.0005733*d+fall
 // Rounded cornice at Addison and the back. The original air
 // equipment shelf breaks the barrel on the northern edge.
 a=max(a,4.373+fall)
 const inset=min(1,x/7.744,(W-x)/7.516)
 return a-(1-inset)*(a-(x<W*.5?3.967:4.55))+.029*(inset-.5)
}
function deck(f,l){
 const cols=l===2?16:l?10:5,rows=l===2?29:l?17:10
 const pos=(u,v)=>f.p(u,barrelRoof(u,v),v)
 const sizes=[0,7.744,W-7.516,W]
 const cloth=0xbdb3a0
 for(let j=0;j<rows;j++){
  const z=D*j/rows,v=D*(j+1)/rows
  for(let k=0;k<3;k++){
   const a=sizes[k],w=sizes[k+1]-a,n=k===1?1:cols
   for(let i=0;i<n;i++){
    const x=a+i*w/n,u=a+(i+1)*w/n
    f.b.quad(pos(x,v),pos(u,v),pos(u,z),pos(x,z),cloth,M.ROOF,undefined,[x*.37,v*.37,u*.37,z*.37])
   }
  }
  if(l===2&&j>0&&j%3===0)f.pipe([7.744,barrelRoof(7.744,z),z],[24.367,barrelRoof(24.367,z),z],.014,0xa39c8f,M.METAL,.014,5)
 }
 for(let side of [0,D]){
  const q=f.sub(side?0:W,side,side?0:pi)
  for(let x=0;x<W-.01;x+=W/18){
   const i=side?x:W-x,j=side?x+W/18:W-x-W/18
   q.b.quad(q.p(x,3.64,0),q.p(x+W/18,3.64,0),q.p(x+W/18,barrelRoof(j,side),0),q.p(x,barrelRoof(i,side),0),terra,M.STUCCO)
  }
 }
 // Paired venting skylights. One bay of roof plant behind the
 // higher wall, with a shallow service walk to the alley.
 for(let x of [12.432,14.987])for(let z of [16.778,19.239]){
  const q=f.sub(x,z,0,barrelRoof(x,z))
  q.box(0,.061,0,2.354,.612,2.348,silver,M.METAL)
  q.b.ball(q.p(0,.319,0),1.092,.21,1.078,0xd2dbda,M.GLASS,l?14:8,l?6:4)
 }
 if(!l)return
 for(let x of [6.028,9.094,12.349,15.927,19.091,22.404,25.572]){
  const y=barrelRoof(x,2.078),v=f.sub(x,1.775)
  v.box(0,y+.106,0,2.693,1.412,2.416,0x86857a,M.METAL)
  v.box(0,y+.811,0,2.792,.106,2.517,0xd4cebc,M.METAL)
  v.pole(0,0,y+.87,.05,.774,0x5b5951,M.METAL,.718,10)
  if(l===2)for(let j=0;j<10;j++)v.front(0,y-.312+j*.083,1.219,2.243,.038,0x343932,M.METAL)
 }
}

function office(q,l,i){
 let color=i%2?0xd6cebc:0xcbbfa3
 pane(q,0,q.w,grade,h,1,glassTrim,M.BLINDS,l,0,2.489,.046,0xd5c9a9)
 if(!l)return
 q.box(0,.234,.043,q.w,.166,.142,glassTrim,M.METAL)
 q.front(0,1.552,.012,q.w-.115,2.711,color,M.FABRIC,null,[.977,.974,.842,.858])
 for(let s of [-1,1]){
  q.box(q.w*s*.5,1.615,.085,.049,2.896,.061,glassTrim,M.METAL)
  q.box(0,1.628+s*1.431,.06,q.w,.075,.085,glassTrim,M.METAL)
 }
 q.box(-.436,1.609,.066,.057,2.926,.067,glassTrim,M.METAL)
 if(l===2)for(let k=0;k<31;k++)q.front(0,2.92-k*.082,.024,q.w-.123,.014,0xb6aa90,M.FABRIC)
}
function lobby(q,l,index){
 const t=3.117,depth=3.156
 const doors=index===0
 const b=grade,c=glassTrim
 room(q,q.w+.11,3.357,depth,plaster,0xc1ad92,paper,b,.09)
 if(doors)entry(q,0,0,q.w,t,c,l,'',true,2.474,grade)
 else{
  glazing(q,0,q.w,grade,t,1,c,l,0,2.479,.057,.37)
  q.box(-q.w*.199,(t+b)/2,.003,.055,t-b,.093,c,M.METAL)
 }
 if(!l)return
 const v=q.sub(0,-depth)
 v.box(0,1.602,-.001,q.w+.105,2.954,.127,0xe8d6b6,M.STUCCO)
 v.front(0,1.644,.074,q.w-.09,2.649,0xdcb688,M.GLOW,null,[.749,.827,.918,.834])
 v.box(0,3.027,.823,q.w,.072,.111,0xffedc4,M.GLOW)
 if(doors){
  reception(q,l,grade,1,2.514)
  return
 }
 const r=rng(index+.431)
 if(index===8||index===5){
  counter(v.sub(0,.462),q.w-.247,.864,.62,0xb29876,0xeae0c8,M.PLANK,grade)
  for(let x of [-.712,.712])v.box(x,1.583,.237,.047,1.891,.051,oldGold,M.METAL)
  for(let j=0;j<4;j++){
   let y=.925+j*.395
   v.box(0,y,.227,1.488,.054,.359,honey,M.VINYL)
   for(let k=0;k<5;k++){
    let x=-.511+k*.201+r.b(-.038,.039)
    if(r()<.19)continue
    let h=r.b(.103,.232)
    v.pole(x,.307,y+.024,h,.063,r.pick([paper,0x656749,0xa46b57,0x5c625b]),M.VINYL,.046,8)
    v.pole(x,.307,y+.023+h,.038,.038,oldGold,M.CHROME)
   }
  }
 }else{
  v.box(0,1.76,.085,1.036,1.268,.057,pitch,M.PLANK)
  v.front(0,1.76,.119,.967,1.197,0xe3d8c2)
  for(let j=0;j<7;j++)v.disk(r.b(-.221,.249),r.b(1.513,2.011),.133+j*.009,r.b(.044,.172),r.b(.051,.183),r.pick([0xba7155,0x847f68,0xa3986b,0x779897]))
  v.pole(.414,1.216,grade,.491,.146,0x90755d,M.VINYL,.204)
  bush(v,.414,.627,1.216,.423,.735,0x748244,r,l)
  v.box(-.349,.481,1.464,.754,.613,.666,0xc4a988,M.FABRIC)
  v.box(-.349,.76,1.183,.726,.453,.124,0xd0b89a,M.FABRIC)
 }
}

function alma(q,l){
 // Widths distributed according to axes A–E on the exterior schedule.
 // More lights now extend to the floor than in the old planning set.
 const c=lanes.map((x,i)=>[x,x+2.046,grade,h,i===0?.461:.371])
 let views=openings(q,D,0,top,rouge,M.STUCCO,c,.398)
 q.box(D/2,top-.036,-.413,D+.065,.081,.993,0xa2473a,M.METAL)
 q.box(D*.501,3.258,-.31,D,.14,.591,terra,M.STUCCO)
 for(let [i,v] of views.entries()){
  if(i===2||i===3||i===7)office(v,l,i)
  else lobby(v,l,i)
  if(!l)continue
  const x=lanes[i]+1.023
  q.box(x,3.142,-.124,2.121,.064,.19,0x933c34,M.METAL)
  if(l===2)q.box(x,h-.018,-.169,1.611,.04,.05,0xffe4b8,M.GLOW)
 }
 letters(q,23.015,4.889,.061,4.776,.573,'L&P AESTHETICS',0xf7ecdb,'Narrow',551,13)
 letters(q,27.677,1.628,.039,.631,.278,'999',paper,'Serif',534,18)
 for(let s of [0,D]){
  const v=q.sub(s,0,s===0?-pi*.5:pi*.5)
  v.front(.395,top/2,.004,.79,top,rouge,M.STUCCO)
  v.box(.396,top-.13,.01,.813,.098,.06,terra,M.METAL)
  v.box(.747,2.856,.003,.107,5.712,.102,0xac483b,M.METAL)
 }
 q.sub(0,-.79,pi).front(-D/2,4.817,0,D,1.996,terra,M.STUCCO)
 if(!l)return
 for(let u of [4.793,10.926,17.068,23.034]){
  q.flat(u,.147,2.987,.91,1.377,0x79553a,M.SOIL)
  const r=rng(u*34)
  for(let i=0;i<9;i++){
   const x=u-.761+i*.19
   for(let v of [2.706,3.466]){
    bush(q,x,.114,v,.351,r.b(.446,.519),r.pick([0x4e622f,0x536336,0x586631]),r,l)
   }
  }
 }
}

function reception(q,l,b,s,depth){
 const r=rng(depth+s+38)
 const p=q.sub(0,-depth)
 counter(p,1.594,b+.876,.527,honey,plaster,M.PLANK,b)
 tablet(p,-s*.427,.071,b+.89,l,2)
 if(l!==2)return
 for(let i=0;i<3;i++){
  let z=.009-.032*i
  p.box(.046,b+.999+i*.032,z,.196,.216,.022,[0x8e7562,0xb6af97,0xe0d3bf][i],M.FABRIC)
  p.front(.045,b+1.067+i*.032,z+.014,.109,.013,0x72533a)
 }
 p.pole(s*.528,.031,b+.883,.211,.082,0xc8a07e,M.VINYL,.063,11)
 for(let j=0;j<8;j++){
  let x=s*.528+r.b(-.132,.132),z=r.b(-.069,.117),t=b+r.b(1.263,1.443)
  p.pipe([s*.531,b+1.074,.034],[x,t,z],.005,0x747543,M.BARK,.004,4)
  p.ball(x,t,z,r.b(.047,.067),r.pick([0xe3cab3,0xf7eee2,0x995e56]),M.FABRIC,.054,.053,7)
 }
}

function addison(q,l){
 const a=back.map(([x,u],i)=>[x,u,i>1?.214:grade,h,i===1?.538:i>3?.489:.272])
 let lights=openings(q,W,0,3.652,terra,M.STUCCO,a)
 q.box(W*.5,3.644,-.092,W+.053,.052,.192,terra,M.STUCCO)
 for(let [i,v]of lights.entries()){
  if(i===0||i===2||i===3){
   office(v,l,i+10)
  }else{
   // Two inset glazed doors to 105 Addison. The former port
   // between the first delivery bay and Alma is barrel-canopied.
   room(v,v.w+.196,3.203,2.275,0xcfc4b6,0xb19a7e,plaster,v.s)
   if(i===1)entry(v,0,0,v.w,h,glassTrim,l,'999',true,2.421,grade)
   else{
    entry(v,-.45,0,1.114,h,glassTrim,l,'',false,2.421,v.s,true)
    glazing(v,.6,1.012,v.s,h,1,glassTrim,l,0,2.421,.043,.291)
   }
   if(l){
    v.box(0,2.941,-1.068,1.171,.086,.641,0xffecbd,M.GLOW)
    tracklights(v,0,-1.19,2.91,1.296,2,l)
    reception(v,l,v.s,i===4?-1:1,1.791)
   }
  }
 }
 // First opening, freestanding sign on low plinth, walled courtyard.
 q.box(6.143,.379,.911,2.57,.51,1.113,0x674940,M.STONE)
 q.box(6.144,.634,.906,2.66,.075,1.183,plinth,M.STONE)
 q.box(6.142,1.667,.906,2.315,2.086,.891,rouge,M.STUCCO)
 q.box(6.142,2.732,.905,2.43,.092,.987,plinth,M.STONE)
 letters(q,6.157,1.941,1.385,1.84,.241,'L&P AESTHETICS',paper,'Narrow',552,10)
 letters(q,21.263,3.468,.055,.593,.228,'105',paper,'Serif',530,18)
 q.box(19.374,.16,.646,10.297,.111,1.341,0xcabcaa,M.AGGREGATE)
 for(let u of [17.624,20.909,24.351]){
  q.box(u,.456,.556,.194,.561,1.136,plinth,M.STONE)
  q.box(u,.758,.561,.221,.047,1.161,0xbcab99,M.STONE)
 }
 q.box(29.73,1.061,.976,3.17,1.96,2.16,0x655a4d,M.CLAP)
 q.box(29.737,2.052,1.035,3.268,.072,2.298,0x5f594c,M.METAL)
 if(!l)return
 q.box(1.844,3.331,.513,2.275,.084,1.17,0x846c61,M.METAL)
 q.box(8.789,3.417,.398,3.706,.085,1.075,0x654335,M.METAL)
 for(let x of [7.273,10.331])q.pipe([x,4.049,.01],[x,3.436,.882],.012,silver,M.METAL)
 let r=rng(51597)
 for(let x of [1.435,3.529,11.557,13.181,26.403]){
  q.box(x,.154,.612,1.648,.191,1.188,0x66533c,M.SOIL)
  q.box(x,.212,1.223,1.683,.232,.103,plinth,M.STONE)
  for(let i=0;i<6;i++)bush(q,x+r.b(-.52,.52),.209,r.b(.341,.939),.446,r.b(.4,.859),r.pick([0x516235,0x627741,0x677844]),r,l,i===1?0xfcf5d9:0)
 }
 for(let i=0;i<12;i++)tuft(q,25+.18*i,.184,2.162,.333,r.b(.387,.778),0x7f8948,r)
}
function alley(f,l){
 const v=f.sub(W,D,-pi*.5)
 v.front(D/2,2.471,0,D,4.942,0xa85343,M.STUCCO)
 v.box(D/2,4.928,-.113,D+.067,.111,.288,0x8f4a39,M.METAL)
 v.sub(0,-.166,pi).front(-D/2,4.452,0,D,1.047,0x9f4d43,M.STUCCO)
 for(let i=0;i<9;i++){
  const x=.937+i*3.023
  v.box(x+1.016,2.725,.013,2.041,.714,.068,0x783328,M.METAL)
  pane(v,x+1.019,1.995,2.414,3.026,2,glassTrim,M.BLINDS,l,.057,0,.042)
 }
 for(let x of [2.442,7.814,15.96,23.887]){
  v.box(x,1.268,.045,1.184,2.281,.083,0x684d43,M.METAL)
  v.box(x,2.453,.171,1.299,.069,.364,0x403b37,M.METAL)
  if(!l)continue
  v.box(x+.393,1.227,.128,.196,.061,.084,silver,M.METAL)
  v.pole(x-.746,.053,.102,4.789,.061,0x724134,M.METAL)
  for(let j=0;j<8;j++)v.front(x,.387+j*.069,.091,.884,.037,0x533a30)
 }
 const rear=f.sub(W,0,pi)
 rear.front(W/2,1.834,0,W,3.668,terra,M.STUCCO)
}
export function almaClinic(b,rec,l){
 const q=frame(b)
 q.flat(-.69,grade,14.017,1.452,28.194,0xb9b3a5,M.AGGREGATE)
 q.flat(W/2,grade,D+1.331,W,2.672,0xc6b5a5,M.CONCRETE)
 deck(q,l)
 alma(q.sub(0,0,pi*.5),l)
 addison(q.sub(0,D),l)
 alley(q,l)
}
