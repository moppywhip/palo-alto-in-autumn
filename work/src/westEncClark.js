import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {chalk,sandstone,lime,quoin,travertine,umber,copper,pink,fall,darkClay,orangeTile,brick,sepia,dark,bronzed,dove,trim,shadow,green,teal,cool,gray,brass,black,sage,moss,olive,jade,soil,darkBlue,ocean,water,pool,plaster,light,pale,terrace,post,lead,creamTile,oliveDrab,westFacing,eastFacing,Y,roofArea,casement,clinicEaves,course,clinicWall,services,turret,archPass,splitWall,clinicEntry,medicalCross} from './westEncMed.js'
// At Clark the long wings rotate to follow the train tracks. The
// covered route across the front and its barrel roof are separate
// from the heavier curved atrium wall.
const house=b=>village(b).sub(35.119,-288.32,.9134)
const creamPanel=0xecd6b3,lightPanel=0xf4e1c1,beige=0xddc9ae
const tawny=0xb89d81,creamTile2=0xe9ceab,cafe=0x916352,rich=0x8e4435
const mahogany=0x813a2f,redPier=0xa45848,greenBlue=0x85958c
const metal=0x626364,rib=0x6b6965,spandrel=0x9da7a2,lightGray=0xc1c3be
const panes=0x536f76,aluminum=0xbdc3be,mullion=0x46504f,shutter=0x474f50
const brickBrown=0x806759,ochre=0xb37f5d,roof=0xbeb8a8,blindGray=0x899499
const clarkA=14.288,clarkB=13.873
const plane=[-.482,-.083,21.279,-.101,21.291,-5.186,23.818,-6.088,26.206,-6.794,
 28.989,-7.236,31.495,-7.284,33.412,-7.099,36.143,-6.683,39.586,-5.692,40.894,-5.574,
 52.687,-5.557,52.664,-13.526,56.397,-13.596,56.311,-22.791,52.652,-22.863,52.628,-27.779,
 34.089,-27.67,34.052,-27.412,21.27,-27.451,21.087,-27.802,-.488,-27.737,-.475,-24.351,
 -3.793,-23.921,-3.849,-14.681,-.443,-14.632]
const stairX=36.819,stairZ=-5.038
const shelter=[29.053,-1.686,45.263,-1.708,53.076,-4.306,62.839,-7.812,68.117,-10.967]
const shelterPiers=[]
for(let i=0;i<shelter.length/2-1;i++){
 const e=edge(shelter,i),n=max(1,round(e.w/3.96))
 for(let j=0;j<=n;j++){
  if(j===0||i===3&&j===1)continue
  let x=e.x+j*e.dx/n,z=e.z+j*e.dz/n
  for(let s of [-1,1])shelterPiers.push([x-.904*s*sin(e.a),z+.904*s*cos(e.a)])
 }
}
const entryX=30.449,columnPositions=[[28.555,.06],[32.347,.061],[28.565,-5.113],[32.347,-5.107]]
const awning=surface([49.341,-268.716,53.864,-262.054,55.095,-263.093,63.055,-252.908,79.38,-241.761,85.488,-239.918,86.033,-242.924,80.864,-244.726,65.13,-255.452,59.348,-268.714,56.308,-273.141],.174,0xbdafa0,M.CONCRETE)
const sidewalk=surface([24.587,-300.855,25.464,-293.914,27.997,-285.807,31.391,-279.897,34.446,-275.277,40.867,-268.59,50.269,-261.91,55.787,-258.298,63.712,-251.845,70.484,-247.936,79.451,-248.532,90.146,-254.242,93.508,-259.668,87.054,-269.528,60.762,-303.853,53.758,-309.792,49.066,-306.585,32.904,-295.324],.157,0xc2b5a2,M.CONCRETE)
const detour=surface([39.047,-264.831,41.277,-261.692,43.581,-258.032,51.749,-252.925,59.634,-248.496,65.567,-245.143,67.343,-247.173,66.354,-249.656,55.403,-259.983,49.593,-264.372,43.644,-267.354],.149,0x777573,M.ROAD)
const eastern=surface([81.339,-253.447,81.132,-245.521,81.596,-239.651,82.668,-231.907,85.32,-232.614,84.021,-241.874,84.237,-249.326,85.329,-253.763],.153,0xb7aa97,M.CONCRETE)
export function clarkHeight(x,z){return awning.at(x,z)??sidewalk.at(x,z)??eastern.at(x,z)??detour.at(x,z)}
const planToWorld=loop=>{
 let p=[],q=house(null)
 for(let j=0;j<loop.length;j+=2){let [x,,z]=q.p(loop[j],0,loop[j+1]);p.push(x,z)}
 return p
}
const stopPole=[34.523,1.719]
const aquaPipe=[18.721,1.346]
const frontEdge=[[-1.757,1.632],[2.081,2.443],[5.156,2.771],[12.853,2.088],[15.931,1.957]]
const stairFoot=[33.014,-5.003,40.592,-4.917,40.589,-8.579,33.089,-8.661]
export function clarkFoot(g,r){
 let f=house(null)
 if(r[0]===900007){
  for(let [x,z]of shelterPiers)g.post(f,x,z,.112)
  for(let [x,z]of columnPositions)g.post(f,x,z,.226)
  g.post(f,...stopPole,.063)
  return true
 }
 if(r[0]!==62572)return false
 g.poly(planToWorld(plane),.126)
 g.poly(planToWorld(stairFoot),.113)
 for(let [x,z]of frontEdge)g.post(f,x,z,.459)
 g.rect(f,...aquaPipe,1.221,.446)
 g.rect(f,9.337,1.199,6.694,.684)
 g.rect(f,46.812,-4.913,8.778,.881)
 for(let x of [21.771,24.176,27.225])g.post(f,x,-4.315,.103)
 return true
}
export function clarkGuests(dine,stand){
 let f=house(null)
 for(let [x,z,a,k]of [[25.81,-4.046,.741,31],[26.918,-3.498,-1.911,27],[32.875,-2.294,-.688,23],[37.237,-1.708,.379,28],[61.426,-7.248,-.283,32],[11.742,4.781,-1.176,22]])stand(f.sub(x,z,a),k)
}
function sideBay(p,x,w,b,h,l,split=true,wh=0){
 let q=p.sub(x,0)
 q.box(0,b+h*.5,.055,w+.126,h+.088,.133,0xc5ad93,M.STUCCO)
 pane(q,0,w,b,b+h,1,mullion,wh?M.BLINDS:M.WINDOW,l,.131,split?b+.443*h:0,.051,wh?0xc3b7a9:0x547179)
 if(l){
  q.front(0,b+h*.489,.115,w-.092,h-.093,panes,M.GLASS)
  q.box(0,b-.038,.154,w+.134,.077,.226,tawny,M.STUCCO)
  for(let s of [-1,1])q.box((w*.5+.051)*s,b+h*.5,.134,.113,h+.099,.181,beige,M.STUCCO)
 }
}
function wall(p,w,h,l,{n=round(w/3.051),solid=false,c=creamPanel,first=true,portal=false}={}){
 splitWall(p,w,0,h,portal?[[0,2.38]]:[],(q,W,b,t)=>{
  q.box(0,(t+b)*.5,-.149,W+.073,t-b,.277,c,M.STUCCO)
  if(!b)q.box(0,.47,-.027,W+.081,.779,.164,brickBrown,M.SPLITFACE)
 })
 p.box(0,h-.068,.012,w+.156,.152,.167,lightPanel,M.STUCCO)
 p.box(0,h+.021,.014,w+.183,.108,.223,spandrel,M.METAL)
 for(let y of [3.257,6.916,10.825,h-.583])p.front(0,y,.021,w,.029,tawny)
 if(solid||w<1.576||!n)return
 let pitch=w/n
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*pitch,W=min(1.216,pitch*.599)
  if(l){
   const a=x+.5*pitch,b=portal&&abs(a)<1.19?2.858:h*.0115
   p.front(a,(h*.9685+b)*.5,.019,.018,h*.9685-b,0xc7ae94)
  }
  sideBay(p,x,W,8.865,1.503,l,true,j%6===0)
  sideBay(p,x,W,5.024,1.551,l,true,j%8===5)
  if(first)sideBay(p,x,W,.986,1.811,l,true,j%4===2)
 }
}
function westernFace(p,w,l){
 wall(p,w,clarkA,l,{solid:true})
 const band=0xad8672
 p.box(-.875,5.608,.016,w-4.113,9.737,.131,gray,M.TRAVERTINE)
 for(let y of [.993,4.966,8.889]){
  let W=w-4.728
  pane(p,-.879,W,y,y+2.041,8,mullion,M.WINDOW,l,.107,y+1.326,.069,0x506774)
  p.box(-.872,y-.236,.115,W+.208,.33,.211,spandrel,M.METAL)
  p.box(-.875,y+2.074,.264,W+.463,.098,.734,lightGray,M.METAL)
  if(l)for(let i=-4;i<=4;i++)p.beam([-.875+i*W/8,y+2.089,.581],[-.875+i*W/8,y+2.243,.111],.035,.041,spandrel,M.METAL)
 }
 for(let x of [-9.686,8.099]){
  p.box(x,1.904,.072,.938,3.285,.191,band,M.SPLITFACE)
  p.box(x,3.871,.137,.934,.178,.293,beige,M.STONE)
  if(l)for(let j=0;j<5;j++)p.front(x,.773+j*.568,.183,.933,.018,0xceac94,M.STONE)
 }
 p.box(-.892,11.093,.239,w-4.24,.216,.804,0xe2d4be,M.STUCCO)
 p.box(-.891,11.215,.321,w-4.123,.078,.847,mullion,M.METAL)
 if(l)for(let x of [-8.161,8.226]){
  p.box(x,11.707,.093,.18,.129,.248,shutter,M.METAL)
  p.box(x,11.629,.165,.164,.062,.174,light,M.GLOW)
 }
}
function clarkDoor(f,l){
 let p=f.sub(entryX,-7.217)
 room(p,5.421,3.165,3.548,0xaf9a7d,0xb7a391,0xc6b6a4,.173)
 entry(p,0,0,2.451,3.165,mullion,l,'',true,2.288,.181)
 for(let s of [-1,1]){
  glazing(p,s*1.966,1.427,.191,3.162,2,mullion,l,.06,2.266,.046,.484)
  if(l){
   p.front(s*.629,1.234,.071,1.123,.079,dove)
   p.front(s*1.438,1.59,.106,.356,.555,lightGray)
   p.front(s*1.433,1.713,.114,.321,.107,teal)
   p.pole(s*1.061,-1.105,3.026,.084,.194,light,M.GLOW)
  }
 }
 p.box(0,2.707,.077,3.327,.561,.084,teal,M.METAL)
 sign(p,0,2.71,.132,2.915,.331,'Clark Building',dove,'Sans',645)
 if(l){
  counter(p.sub(-.827,-2.421),2.677,1.111,.623,0x957653,beige,M.PLANK)
  tablet(p,-1.273,-2.39,1.123,l)
  pots(p,1.867,-1.834,rng(45693),l,1.407,0xc37067,.178)
  p.flat(0,.188,.61,2.854,1.02,0x454c45,M.FABRIC)
 }
}
function lobbyWall(f,l){
 for(let i=2;i<=6;i++){
  const e=edge(plane,i),q=f.sub(e.cx,e.cz,e.a)
  q.box(0,8.711,-.219,e.w+.072,10.941,.423,panes,M.GLASS)
  for(let k=0;k<3;k++){
   let b=3.267+3.198*k
   pane(q,0,e.w-.018,b,b+2.439,2,mullion,M.WINDOW,l,.061,b+1.438,.036,0x476274)
   q.box(0,b+2.826,.014,e.w+.047,.741,.189,spandrel,M.METAL)
   q.box(0,b+2.495,.348,e.w+.122,.141,.824,aluminum,M.METAL)
   q.box(0,b+2.563,.709,e.w+.122,.117,.067,frame,M.METAL)
  }
  q.box(0,12.834,.357,e.w+.077,.131,.924,frame,M.METAL)
  q.box(e.w*.5-.063,8.062,.491,.128,9.563,.211,mahogany,M.METAL)
  if(i<=3){
   q.box(0,1.688,-.082,e.w+.063,3.041,.143,frame,M.METAL)
   pane(q,0,e.w-.067,.219,3.228,2,mullion,M.WINDOW,l,.025,2.174,.049,panes)
  }
 }
 f.box(26.878,1.661,-7.184,1.967,3.058,.304,mullion,M.METAL)
 pane(f,26.967,1.778,.221,3.133,2,frame,M.WINDOW,l,-7.003,2.153,.046,panes)
 clarkDoor(f,l)
 for(let x of [21.771,24.176,27.225])f.pole(x,-4.315,.169,3.053,.121,redPier,M.STUCCO,.123,10)
 f.box(24.449,3.141,-5.244,6.21,.169,3.28,metal,M.METAL)
}
const frame=0x737b79
function stairBox(f,l){
 for(let i=7;i<=9;i++){
  let e=edge(plane,i),p=f.sub(e.cx,e.cz,e.a)
  p.box(0,13.066,-.126,e.w+.143,1.683,.297,greenBlue,M.METAL)
  p.box(0,13.926,.034,e.w+.137,.113,.279,mullion,M.METAL)
  if(l)p.box(-.52,13.094,.058,.036,1.487,.044,metal,M.METAL)
 }
 let q=f.sub(stairX,stairZ),w=7.573,h=12.301,d=3.741
 q.box(0,h*.5,-d,w+.487,h,.197,0xb7ad94,M.STUCCO)
 q.box(0,12.251,-d*.491,w+.174,.182,d+.207,blindGray,M.METAL)
 for(let s of [-1,1]){
  let p=q.sub(s*w*.5,-d*.5,-s*pi*.5)
  glazing(p,0,d,.182,h,3,mullion,l,.009,6.812,.067,.416)
  p.box(0,3.971,.046,d,.114,.145,spandrel,M.METAL)
  p.box(0,8.056,.046,d,.112,.145,spandrel,M.METAL)
 }
 for(let k=0;k<6;k++){
  const rise=1.969,D=4.377,b=.213+k*rise,s=k%2?1:-1,z=s>0?-1.12:-2.655
  q.box(-s*2.973,b-.127,z,1.719,.246,1.403,0xbeb7a4,M.CONCRETE)
  q.beam([-s*D*.5,b-.068,z],[s*D*.5,b+rise-.068,z],.186,1.409,0xc9bfae,M.CONCRETE)
  for(let n=0;n<12;n++){
   let x=s*D*((n+.5)/12-.5),y=b+(n+1)*rise/12
   if(l)q.box(x,y-.082,z,D/12+.024,.162,1.436,0xe0dbca,M.CONCRETE)
   if(n%3===1)q.pole(x,z+.659,y-.086,.987,.031,aluminum,M.METAL)
  }
  for(let s2 of [-1,1])q.pipe([-s*D*.5,b+.992,z+.659*s2],[s*D*.5,b+.992+rise,z+.659*s2],.04,aluminum,M.METAL)
  q.box(-s*3.037,b+.881,z+.68,1.502,.076,.065,aluminum,M.METAL)
  q.box(0,b+.893,-d+.151,2.123,.163,.081,0xc3c0aa,M.STUCCO)
 }
 glazing(q,0,w,.184,h,5,mullion,l,.015,3.267,.089,.241)
 for(let y of [1.331,5.912,8.437,11.171])q.box(0,y,.058,w+.074,.063,.098,mullion,M.METAL)
 q.box(0,12.271,.044,w+.157,.106,.152,aluminum,M.METAL)
 q.box(0,.163,.036,w+.077,.109,.137,lead,M.METAL)
}
function eastPanel(q,w,l){
 wall(q,w,clarkB,l,{n:4,first:false})
 q.box(0,1.833,.021,w-.261,3.217,.161,mullion,M.METAL)
 pane(q,0,w-.472,.237,3.288,6,frame,M.WINDOW,l,.137,2.444,.049,panes)
 q.box(0,3.339,.316,w-.239,.147,.653,lightGray,M.METAL)
}
function screen(f,l){
 // The survey shows an arc of horizontal fins above the concave lobby.
 const arc=[12.884,-8.194,17.371,-9.812,23.046,-11.521,28.151,-12.344,32.671,-12.465,37.672,-11.911,43.111,-10.222,43.022,-24.145,12.958,-24.097]
 visit(f,arc,(p,w)=>{
  p.box(0,14.968,0,w+.078,2.426,.186,0x898883,M.METAL)
  for(let y of [13.825,16.126])p.box(0,y,.049,w+.106,.124,.277,metal,M.METAL)
  if(l){
   for(let k=0;k<11;k++)p.box(0,13.994+k*.183,.119,w-.008,.076,.061,0x706f69,M.METAL)
   for(let x of [-w*.479,0,w*.479])p.box(x,15.031,.186,.065,2.25,.072,blindGray,M.METAL)
  }
 })
 for(let x of [18.944,33.032])services(f.sub(x,-18.079),9.621,8.113,13.961,15.694,l,0xa09f92,2)
}
function concreteRibs(f,l){
 const Q=f.sub(entryX,.791)
 const rise=.831,r=2.737,top=3.298,D=7.697,n=l?22:12
 const pt=(i,h=0)=>[r*cos(i*pi/n),top+rise*sin(i*pi/n)+h]
 for(let i=0;i<n;i++){
  let [x,y]=pt(i),[X,Y]=pt(i+1)
  Q.b.quad(Q.p(x,y,0),Q.p(x,y,-D),Q.p(X,Y,-D),Q.p(X,Y,0),rib,M.METAL)
  Q.b.quad(Q.p(x,y-.123,-D),Q.p(x,y-.123,0),Q.p(X,Y-.123,0),Q.p(X,Y-.123,-D),0x805746,M.PLANK)
  for(let z of [0,-D])Q.beam([x,y-.094,z],[X,Y-.094,z],.168,.144,frame,M.METAL)
  if(l&&i%2===0)Q.box(x,y+.019,-D*.5,.042,.069,D+.029,shutter,M.METAL)
 }
 Q.box(0,3.202,-.712,4.366,.271,.317,metal,M.METAL)
 Q.box(0,3.129,-5.865,4.357,.223,.337,frame,M.METAL)
 for(let [x,z]of columnPositions){
  f.pole(x,z,.148,2.96,.211,creamPanel,M.STUCCO,.217,13)
  f.pole(x,z,.146,.811,.226,0xc89e7e,M.STONE,.231,13)
  f.pole(x,z,3.052,.153,.269,beige,M.STONE,.263,13)
 }
 if(l)for(let z of [-2.628,-4.133]){
  Q.pole(0,z,3.589,.326,.021,mullion,M.METAL)
  Q.pole(0,z,3.511,.176,.159,light,M.GLOW,.158,9)
 }
}
function pedestrian(f,l){
 concreteRibs(f,l)
 visit(f,shelter,(p,w,j)=>{
  let d=2.716
  p.box(0,3.041,0,w+.431,.142,d,0x888477,M.METAL)
  for(let s of [-1,1]){
   p.box(0,2.938,.921*s,w+.4,.147,.157,metal,M.METAL)
   p.box(0,3.103,1.337*s,w+.491,.135,.154,frame,M.METAL)
  }
  if(l){
   let n=round(w/.422)
   for(let i=0;i<n;i++)p.box(w*((i+.5)/n-.5),2.947,.021,.078,.114,d+.217,metal,M.METAL)
   for(let k=0;k<round(w/3);k++)p.box(-w*.5+1.503+3.232*k,2.853,0,.894,.054,.139,light,M.GLOW)
  }
 },true)
 for(let [x,z]of shelterPiers){
  f.pole(x,z,.151,2.711,.086,redPier,M.STUCCO,.087,9)
  f.pole(x,z,2.827,.061,.113,creamPanel,M.STUCCO,.118)
  f.pole(x,z,.157,.139,.138,metal,M.METAL,.134)
 }
 let q=f.sub(...stopPole,-.251)
 q.pole(0,0,.148,2.238,.044,galv,M.METAL)
 q.disk(0,2.278,0,.492,.492,galv,M.METAL,8)
 q.disk(0,2.281,.041,.476,.476,dove,M.METAL,8)
 q.disk(0,2.281,.057,.444,.444,0xae2e21,M.METAL,8)
 sign(q,0,2.286,.068,.747,.262,'STOP',dove,'Sans',713)
}
const galv=0xadafa9
function clarkGarden(f,l){
 const R=rng(8957)
 f.box(9.337,.191,1.199,6.696,.149,.695,soil,M.SOIL)
 f.box(46.812,.217,-4.913,8.771,.18,.857,soil,M.SOIL)
 for(let [x,z]of frontEdge)pots(f,x,z,R,l,1.213,0xc95643,.15)
 for(let i=0;i<8;i++)bush(f,6.693+.779*i,.227,1.194,.554,R.b(.451,.914),i%2?olive:moss,R,l)
 for(let i=0;i<10;i++)bush(f,42.971+.878*i,.238,-4.917,.537,R.b(.56,1.038),i%2?jade:moss,R,l)
 let p=f.sub(...aquaPipe)
 for(let x of [-.443,.443])p.pole(x,0,.166,.659,.096,0xbba983,M.METAL,.095,9)
 p.pipe([-.462,.747,0],[.454,.747,0],.069,0x2d6791,M.METAL)
 for(let s of [-.239,.238]){
  p.pole(s,0,.668,.221,.119,0x225373,M.METAL)
  p.pole(s,0,.91,.123,.035,frame,M.METAL)
  p.pole(s,0,.973,.049,.119,0x254e68,M.METAL)
 }
}
function clarkHall(f,l){
 roofArea(f,plane,13.896,roof)
 visit(f,plane,(p,w,i)=>{
  if(i===0){westernFace(p,w,l);return}
  if(i>=2&&i<=9)return
  if(i===10){eastPanel(p,w,l);return}
  if(i===11||i===25){
   wall(p,w,i===11?clarkB:clarkA,l,{n:i===11?2:5,first:false,portal:w>7.649})
   if(w>7.649){
    clinicEntry(p,2.38,l,'',.112)
    p.box(0,3.027,.378,3.521,.179,1.449,metal,M.METAL)
   }
   return
  }
  if(i===1||w<5.38||i===13||i===23){wall(p,w,i<15&&i>9?clarkB:clarkA,l,{solid:true});return}
  wall(p,w,i<18?clarkB:clarkA,l)
 })
 lobbyWall(f,l)
 stairBox(f,l)
 screen(f,l)
 clarkGarden(f,l)
}
export const clarkSite={
 62572(b,r,l){
  clarkHall(house(b),l)
  sidewalk.draw(b)
  detour.draw(b)
  if(l){
   const q=house(b)
   for(let j=0;j<9;j++)q.flat(entryX,.166,2.061+j*.637,3.084,.348,0xeae5d8,M.WHITELINE)
   q.flat(33.969,.166,3.512,.266,4.131,dove,M.WHITELINE)
  }
 },
 900007(b,r,l){
  awning.draw(b)
  eastern.draw(b)
  pedestrian(house(b),l)
 }
}
