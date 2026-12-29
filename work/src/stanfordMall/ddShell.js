// The corner store is almost the opposite of its neighbors across
// Garden Walk. Reclaimed timber, mottled plaster, deep, dark-framed
// display windows, rounded east corner, and a detached glass lid.
import {M,pi,TAU,cos,sin,rng,ceil,tint,min,max} from '../palette.js'
import {glazing,glass} from '../display.js'
import {sign} from '../atlas.js'
import {globalArt} from './ddWindows.js'
import {site,point,along,arc} from './axis.js'
import {dd,north,west,south,east,SE,SW,NW,NE,center,r,turn,top,cap,L1,L0,ddOutline,laneDoor,backDoor,cafePair} from './ddPlan.js'
import {span,wall,rail,boards,slab,openPair,canopy,letters,soffitLamp,vents,chrome,brass,black,milk,glow} from './shopfront.js'
import {runway,lamp} from './retail.js'

export const shell=0xdcd7c7,sea=0xb7c4b7,smoke=0xa9afa3,iron=0x33312f,cedar=0xa16945
const muted=0xa59e8c,ochre=0x926747,chestnut=0xac714e,cream=0xefe8dc
const upperLo=6.599,upperHi=9.94
export const lowerHi=5.919,window=4.581
const anthro='ANTHROPOLOGIE'
function plaster(q,a,b,y,Y,c,l,n=1,d=.275,z=.023){
 if(b-a<=0||Y<=y)return
 wall(q,a,b,y,Y-y,c,M.STUCCO,d,z)
 if(!l||n<=1)return
 for(let i=1;i<n;i++){
  let x=a+(b-a)*i/n
  q.box(x,(y+Y)*.5,z+.005,.014,Y-y,.018,tint(c,.667),M.STONE,1)
 }
}
function timber(q,a,b,y,Y,l,c=cedar,z=.096,d=.261){
 boards(q,a,b,y,Y-y,d,l,c,z,M.PLANK,.129)
 // Backing behind the mixed lengths of reclaimed siding. Chamfered
 // shadow joints vary the courses at eye level.
 wall(q,a,b,y,Y-y,ochre,M.PLANK,.079,z-d+.016)
 if(l===2){
  const P=rng(q.x-q.z+a*17.04),n=ceil((b-a)/.129)
  for(let i=0;i<n;i++){
   let h=P.b(.807,2.611)
   while(h<Y-y-.219){
    q.box(a+(i+.5)*(b-a)/n,h+y,z+.002,(b-a)/n,.014,.023,0x603d2b,M.MATTE,1)
    h+=P.b(.691,2.861)
   }
  }
 }
}
function pane(q,a,b,y,Y,l,n,deep=.294,open=false){
 if(!open)wall(q,a,b,y,Y-y,0x4d6767,M.WINDOW,.15,-deep-.243)
 glazing(q,(a+b)*.5,b-a,y,Y,n,iron,l,-deep,0,.057,open?.374:.732)
 for(let x of [a,b])q.box(x,(y+Y)*.5,-deep*.5,.066,Y-y,deep+.099,iron,M.METAL,15)
 rail(q,a,b,y,deep+.121,.086,iron,-deep*.317)
 rail(q,a,b,Y,deep+.071,.061,0x56493d,-deep*.635)
 if(l&&!open)for(let i=0;i<n;i++){
  let x=a+(i+.5)*(b-a)/n
  q.front(x,Y-.457,-deep-.159,(b-a)/n,.926,0xb4aa98,M.BLINDS)
 }
}
function second(q,l,ranges,base=shell,open=false){
 const T=q.len
 plaster(q,0,T,lowerHi,upperLo,base,l,0,.283)
 let cursor=0
 for(let [x,X,n,see,color]of ranges){
  if(x>cursor)plaster(q,cursor,x,upperLo,upperHi,base,l,ceil((x-cursor)/6))
  pane(q,x,X,upperLo,upperHi,l,n,.181,see)
  if(color)plaster(q,x,X,lowerHi,upperLo,color,l,0,.18,.044)
  cursor=X
 }
 plaster(q,cursor,T,upperLo,upperHi,base,l,ceil((T-cursor)/6))
 plaster(q,0,T,upperHi,top,base,l,ceil(T/12.1),.283)
 rail(q,0,T,upperHi,.071,.019,tint(base,.813),.008,M.STUCCO)
 rail(q,0,T,top+.021,.373,.199,0xcec9be,-.038,M.METAL)
 rail(q,0,T,top+.106,.432,.084,0xdedbd2,-.011,M.METAL)
 if(l){
  rail(q,0,T,upperLo,.055,.019,tint(base,.846),.006,M.STUCCO)
  for(let u of [lowerHi,top-.113])rail(q,0,T,u,.102,.039,0xacaa9f,-.019,M.STONE)
 }
}
function shopfront(q,l,a,b,h=window,sill=.251,n=3,c=shell){
 pane(q,a,b,sill,h,l,n,.239,true)
 plaster(q,a,b,h,lowerHi,c,l,2)
 if(sill>.1)plaster(q,a,b,0,sill,c,l)
 else wall(q,a,b,0,sill,iron,M.METAL,.267,.027)
}
function saleDoor(q,l,x,w,h=3.517,c=iron){
 const r=w*.5
 openPair(q,x,-.139,w,h,c,l,{brassKick:true,split:2.841,silver:brass})
 rail(q,x-r-.077,x+r+.077,h,.376,.081,c,-.057)
 for(let s of [-1,1]){
  q.box(x+s*(r+.038),h*.5,-.139,.127,h,.306,c,M.METAL)
  q.box(x+s*(r+.122),h*.5,-.079,.044,h,.223,brass,M.METAL)
 }
}
function northSide(b,k,l){
 const q=north(b),N=q.len
 second(q,l,[[.061,5.361,4,false],[10.239,14.669,3,false],[25.517,31.688,4,false],[35.112,N-.058,6,false]])
 // The central window is pulled back into a broad, clean field of
 // lime-washed plaster. Beams above the entry connect to the soffit.
 shopfront(q,l,0,4.774,4.216,.891,3)
 plaster(q,4.774,13.301,0,lowerHi,shell,l,2)
 shopfront(q,l,13.301,22.71,3.326,.137,5)
 timber(q,22.71,26.186,0,3.55,l)
 timber(q,31.281,35.116,0,3.55,l)
 plaster(q,22.71,35.116,3.55,lowerHi,shell,l,2)
 shopfront(q,l,35.116,N,4.901,.098,5)
 const w=2.264
 saleDoor(q,l,laneDoor,w,3.55)
 for(let [x,X]of [[26.186,laneDoor-w*.5],[laneDoor+w*.5,31.281]])pane(q,x,X,.046,3.547,l,1,.158,true)
 canopy(q,25.967,31.526,1.604,3.647,iron,0x4e4133,l,{h:.173,n:5,lights:true,roof:iron})
 letters(q,laneDoor,3.967,1.639,4.912,.483,anthro,black,'Serif',492,9,false)
 if(!l)return
 for(let x of [23.329,25.81,31.743,34.497]){
  q.box(x,2.813,.197,.114,.256,.297,iron,M.METAL)
  q.pole(x,.294,2.572,.126,.123,iron,M.METAL,.071,9)
  q.pole(x,.294,2.536,.062,.086,glow,M.GLOW)
 }
 globalArt(q,l,13.446,22.537,0)
}
function westSide(b,k,l){
 const q=west(b),T=q.len
 second(q,l,[[.019,5.729,5,false],[28.443,T-.052,6,false]])
 shopfront(q,l,0,5.728,4.918,.097,4)
 plaster(q,5.728,15.911,0,lowerHi,shell,l,3)
 shopfront(q,l,15.911,23.387,3.228,.193,5)
 plaster(q,23.387,28.612,0,lowerHi,shell,l,2)
 shopfront(q,l,28.612,T,3.412,.117,5)
 if(l)globalArt(q,l,15.987,23.227,1)
}
function southSide(b,k,l){
 const q=south(b),T=q.len
 second(q,l,[[28.976,T,7,true,sea]])
 plaster(q,28.976,T,upperHi,top-.084,sea,l,2,.143,.048)
 let d=backDoor
 pane(q,0,d-1.115,.093,3.402,l,3,.209,true)
 saleDoor(q,l,d,2.226,3.414)
 timber(q,d+1.113,8.363,0,3.413,l)
 plaster(q,0,8.363,3.412,lowerHi,shell,l,2)
 timber(q,8.363,cafePair-1.827,0,4.128,l)
 timber(q,cafePair-1.827,cafePair-.998,0,3.403,l)
 saleDoor(q,l,cafePair,1.993,3.407)
 timber(q,cafePair+.996,34.956,0,3.402,l)
 timber(q,cafePair-1.827,34.956,3.402,4.127,l)
 pane(q,34.956,T,.917,3.982,l,3,.181,true)
 timber(q,34.956,T,0,.918,l)
 rail(q,34.956,T,3.984,.284,.292,iron,-.039)
 plaster(q,8.363,29.317,4.128,lowerHi,shell,l,2)
 plaster(q,29.317,T,4.128,lowerHi,sea,l)
 for(let x of [10.722,13.96,23.854,27.097]){
  wall(q,x-.557,x+.557,0,2.342,0xcec4b3,M.METAL,.053,.116)
  if(l){
   wall(q,x-.483,x+.483,.031,2.248,0xdfd7c6,M.METAL,.042,.132)
   q.box(x+.294,1.014,.196,.185,.056,.124,iron,M.METAL)
   q.box(x,2.661,.169,.119,.218,.237,iron,M.METAL)
   q.box(x,2.662,.316,.103,.137,.069,glow,M.GLOW)
  }
 }
 letters(q,19.081,9.59,.074,5.734,.641,anthro,black,'Serif',563,11,false)
 letters(q,cafePair,3.533,.156,3.082,.274,anthro,black,'Serif',557,7,false)
 if(l)letters(q,backDoor,3.672,.099,1.984,.434,'terrain',0x51493f,'Serif',454,4,false)
}
function eastSide(b,k,l){
 const q=east(b),T=q.len
 second(q,l,[[0,6.611,4,true,sea],[12.101,20.749,6,true]],shell)
 plaster(q,0,6.631,upperHi,top-.049,sea,l,2,.174,.037)
 // From the proposed Cedar & Sage portal towards Bloomingdale's.
 pane(q,0,2.85,.936,3.894,l,2,.167,true)
 timber(q,0,2.85,0,.928,l)
 rail(q,0,2.85,4.012,.239,.247,iron,-.019)
 plaster(q,0,2.85,4.118,lowerHi,sea,l)
 plaster(q,2.85,6.661,0,lowerHi,sea,l)
 plaster(q,6.661,18.978,0,lowerHi,shell,l,3)
 plaster(q,18.978,20.197,0,lowerHi,shell,l)
 shopfront(q,l,20.197,T,4.216,.891,5)
 letters(q,12.903,1.906,.048,4.537,.527,anthro,0x353632,'Serif',516,10,false,.021)
 if(l){
  for(let j=0;j<4;j++){
   const x=21.239+j*1.631
   q.box(x,4.632,.136,.097,.156,.213,iron,M.METAL)
  }
 }
}
function bend(b,k,l){
 const q=dd(b)
 for(let j=0;j<SE.length-1;j++){
  // Pairs of narrowly faceted panes set the scale of the return.
  const seg=along(q,SE[j+1],SE[j])
  let f=seg.sub(-seg.len*.5,0)
  f.len=seg.len
  const w=f.len
  pane(f,-.019,w+.016,.941,3.958,l,1,.081,true)
  timber(f,-.018,w+.013,0,.948,l,chestnut,.073)
  plaster(f,-.013,w+.014,3.993,upperLo,sea,l)
  rail(f,-.019,w+.015,4.062,.493,.157,iron,.016)
  pane(f,-.016,w+.013,upperLo,upperHi,l,1,.094,true)
  plaster(f,-.015,w+.014,upperHi,top,sea,l)
  rail(f,-.019,w+.02,top+.047,.417,.221,cream,-.019,M.METAL)
 }
}
function roof(b,k,l){
 const q=dd(b)
 slab(q,ddOutline,11.912,.326,0xbba98d,M.EGGSHELL,cream,cream)
 if(!l)return
 // Set-back cedar screens stop below the court canopy.
 const pts=[[-43.337,83.338],[-7.958,84.174],[-5.717,105.544],[-8.153,110.374],[-10.968,111.293],[-43.116,111.45]]
 const a=[[0,5],[1,0],[2,1],[3,2],[4,3],[5,4]]
 for(let [i,j]of a){
  let f=along(q,pts[i],pts[j],12.201)
  timber(f,-f.len*.5,f.len*.5,0,cap-12.201,l,0xb78564)
 }
 for(let [x,z]of [[-41,86.7],[-41,94.5],[-32.2,107.2],[-23.016,106.883],[-12.4,106.884],[-10.052,93.54],[-10.5,86.92]])vents(q.sub(x,z,0,12.241),0,0,2.173,3.132,l)
}
export function ddShell(plan){
 plan.envelope(ddOutline,'#d7b998')
 plan.surface(ddOutline,L0,M.LIMESTONE,0xdcccb1)
 plan.add(-25.73,79.98,23.18,northSide)
 plan.add(-47.68,97.44,19.271,westSide)
 plan.add(-28.117,115.47,20.836,southSide)
 plan.add(-3.59,94.9,14.93,eastSide)
 plan.add(-6.342,110.918,6.73,bend)
 plan.add(-24.398,97.992,30.794,roof)
 const Q=north(null),E=east(null),N=west(null),S=south(null)
 plan.nav.push(g=>{
  span(g,Q,0,laneDoor-1.094,-.084,.213)
  span(g,Q,laneDoor+1.094,Q.len,-.084,.213)
  span(g,N,0,N.len,-.079,.252)
  span(g,S,0,backDoor-1.081,-.113,.189)
  span(g,S,backDoor+1.091,cafePair-.979,-.089,.219)
  span(g,S,cafePair+.976,S.len,-.071,.216)
  span(g,E,0,E.len,-.089,.236)
  for(let i=1;i<SE.length;i++)g.wall(...point(dd(null),...SE[i-1]),...point(dd(null),...SE[i]),.172)
 })
}
