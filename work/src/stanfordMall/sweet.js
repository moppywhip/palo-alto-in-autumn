import {M,pi,sin,cos,TAU,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet,glass} from '../display.js'
import {fitOut,casement,roomShell} from './lease.js'
import {wetzels,laderach,H0} from './ladyPlan.js'
import {portal,blade,rowLamps,litShop} from './boutique.js'
import {takeout,menu,mixer,cold} from './counter.js'
import {spots,placard} from './fittings.js'
import {milk,chrome,glow,black,brass,letters,rail,boards} from './shopfront.js'
import {leafPot,ring} from './salon.js'
import {runway,desk,casework,rounded,globe} from './retail.js'
const cocoa=0x35231c,milkChoc=0x9b562d,cream=0xf4e2bc,white=0xf1eadc,hazelnut=0xbc8556,oak=0xba7b54
const colors=[0x874936,0xe8c99b,0x512714,0xb96932,0xdba77f,0xefdbbb,0x533428],wraps=[0x723322,0xc49c6c,0x687850,0x9c5547,0x774632,0xf3e4b9]
const butter=0xf7c525,navy=0x193555,sea=0x178294,toast=0xd9862e,P=pi*.5

// A pretzel on a warmer hook or a large projecting twist next to the
// script on the fascia. The two crossings have separate heights.
export function knot(q,l,c,k=1,salt=true){
 const path=[[.108,-.046],[.019,.01],[-.063,.063],[-.104,.066],[-.132,.024],[-.122,-.015],[-.074,-.055],[-.011,-.07],[.061,-.062],[.106,-.035],[.132,.006],[.121,.043],[.09,.066],[.05,.059],[-.026,-.006],[-.101,-.043]]
 const r=.015*k
 for(let j=1;j<path.length;j++){
  let [x,y]=path[j-1],[u,v]=path[j]
  q.pipe([x*k,y*k,j<4?r*.89:0],[u*k,v*k,j<3?r*.89:0],r,j%3?c:tint(c,.852),M.MATTE,r,l===2?6:4)
  if(l===2&&salt&&j%2)q.box((x+u)*k*.5,(y+v)*k*.5,j<4?r*1.91:r*.889,.009*k,.006*k,.005*k,cream,M.MATTE)
 }
}
const twistFixtures=[
 [1.219,-3.042,1.831,.801,0,'oven'],[3.128,-3.04,1.997,.811,0,'counter'],
 [.543,-5.448,3.988,.706,-P,'roll'],[3.658,-6.085,4.624,.86,P,'ovenR'],
 [.593,-9.206,.772,2.991,0,'back'],[3.571,-10.126,.924,1.992,0,'back'],
 [2.226,-11.077,2.441,.744,0,'cold'],[3.847,-.82,.613,.723,0,'display']
]
function twist(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,navy,M.METAL,navy,2.826,.178,1,.678,0,-.17,false,1.486)
 litShop(q,l,u,3.472,white,M.TILE,navy,2)
 for(let v of [3.011,4.18])rail(q,.019,w-.013,v,.113,.062,butter,.153)
 letters(q,2.576,3.748,.119,2.831,.552,'WETZEL’S',butter,'Narrow',897,0)
 letters(q,2.57,3.283,.128,2.21,.342,'PRETZELS',milk,'Narrow',788,3)
 knot(q.sub(.647,.134,.016,3.516),l,butter,3.392,false)
 blade(q,l,w-.256,2.933,.445,butter,'WETZEL’S',navy)
 if(!l)return
 spots(q,l,twistFixtures,(p,w,d,k)=>{
  if(k==='display'){
   p.box(0,.885,0,.456,1.766,.347,navy,M.METAL)
   for(let y of [1.051,1.397])knot(p.sub(0,.208,0,y),l,butter,1.31)
   return
  }
  if(k==='cold')return cold(p,l,w,2.36,navy)
  if(k==='ovenR'){
   p.box(0,1.017,0,w,2.027,d,chrome,M.METAL)
   for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    let x=w*((i+.5)/3-.5),y=.46+j*.421
    p.box(x,y,.429,w*.318,.371,.053,0x706560,M.METAL)
    p.box(x,y,.452,w*.24,.24,.047,j===1?toast:black,j===1?M.GLOW:M.METAL)
    p.box(x,y+.131,.546,w*.266,.021,.049,black,M.METAL)
   }
   return
  }
  casework(p,w,.956,d,k==='back'?chrome:sea,M.METAL,cream)
  if(k==='oven'){
   for(let j=0;j<3;j++){
    let y=.973+j*.212
    p.box(0,y,0,w,.027,.613,chrome,M.METAL)
    for(let n=0;n<5;n++)knot(p.sub(.327*(n-2),.057,.041,y+.102),l,tint(toast,.933+j*.081),1.113)
   }
   p.box(0,1.649,0,w,.082,.677,butter,M.METAL)
   p.box(0,1.603,.043,w-.071,.014,.457,glow,M.GLOW)
   for(let s of [-1,1])p.box(s*(w*.5-.025),1.278,.279,.044,.661,.041,chrome,M.CHROME)
   glass(p,0,w-.048,.957,1.612,.331,.347)
  }else if(k==='counter'){
   tablet(p,-.252,0,.955,l)
   for(let i=0;i<5;i++)takeout(p.sub(.57,0,0,.956+.042*i),l,butter,navy,.822,false)
  }else if(k==='roll'){
   for(let i=0;i<5;i++){
    p.pipe([i*.741-1.797,.986,.064],[i*.741-1.372,.982,.063],.022,cream,M.PLA,.025,7)
   }
  }
 })
 menu(q.sub(2.132,-4.462,0,2.384),l,3.632,1.039,navy,white,['PRETZELS','BITZ','LEMONADE'])
 for(let x of [.482,3.721])q.pole(x,-4.461,2.84,.671,.019,navy,M.METAL)
 for(let i=0;i<3;i++)globe(q,.775+i*1.426,2.689,-2.741,.124,navy,3.474,l)
}
// Thick shelves of FrischSchoggi. Vary the broken edges and scatter
// individual almonds, dried fruits, crisps and pistachios on the slabs.
function tabletTray(q,l,w,d,c,R,style){
 q.box(0,.029,0,w,.058,d,c,M.MATTE)
 if(l===2){
  for(let j=0;j<19;j++){
   const x=R.b(-w*.481,w*.481),z=R.b(-d*.422,d*.422)
   q.box(x,.058,z,.024+.01*(j%2),.024,.039,R.pick([cream,style%2?0x8ba04a:0x75372c,hazelnut,cocoa]),M.MATTE,31)
  }
  q.box(-w*.263,.073,.004,.103,.017,d+.016,tint(c,.922),M.MATTE)
 }
}
function bark(p,l,w,d){
 casework(p,w,.778,d,cocoa,M.PLANK,hazelnut)
 const R=rng(103*p.x-p.z),n=Math.ceil(w/.525),t=w/n
 for(let i=0;i<n;i++)for(let j=0;j<2;j++){
  const x=t*(i+.5-n*.5),z=d*(j?-.226:.217),h=.784+(j?.251:0)
  p.box(x,h-.057,z,t-.015,.113,d*.467,oak,M.MAPLE)
  for(let a=0;a<3;a++)tabletTray(p.sub(x,z,a*.033,h+.069*a),l,t-.039,d*.413,colors[(i+j*n)%colors.length],R,i+j)
  if(!j)p.box(x,.849,z+d*.243,.144,.093,.017,cream,M.MATTE,31)
 }
 for(let s of [-1,1])p.box(s*(w*.5-.034),1.124,.202,.059,.776,.062,brass,M.CHROME)
 p.box(0,1.549,.112,w,.073,.267,brass,M.METAL)
 p.box(0,1.491,.009,w-.054,.043,.174,glow,M.GLOW)
 glass(p,0,w-.011,.776,1.515,d*.527,.173)
}
export function ribbons(p,l,w,d,c=oak,m=4){
 const R=rng(78*p.x+p.z),n=Math.round(w/.269)
 casework(p,w,.601,d,c,M.MAPLE,white)
 p.box(0,1.286,-d*.5+.056,w,1.994,.112,tint(c,.721),M.MAPLE)
 for(let j=0;j<m;j++){
  let y=.624+j*.438
  p.box(0,y,0,w,.057,d,c,M.MAPLE)
  p.box(0,y+.027,.151,w-.026,.017,.096,glow,M.GLOW)
  for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*(w-.101)/n
   let h=R.b(.191,.302),W=(w-.125)/n-.034
   p.box(x,y+h*.5+.032,.054,W,h,.174,wraps[(j*4+(i>>1))%wraps.length],M.MATTE,31)
   if(l===2){
    p.box(x-W*.227,y+h*.5+.032,.141,.031,h+.004,.009,brass,M.METAL,1)
    p.box(x,y+h*.678,.148,W+.001,.011,.006,cream,M.MATTE,1)
   }
  }
 }
}
const chocs=[
 [1.091,-.987,1.577,.752,0,'window'],[5.946,-1.064,1.291,.762,0,'window'],
 [.516,-4.012,4.159,.549,-P,'boxes'],[6.357,-3.865,3.572,.561,P,'boxes'],
 [3.17,-4.287,1.187,1.145,0,'table'],[2.344,-7.846,3.988,.963,0,'bark'],
 [5.026,-7.844,1.463,.95,0,'desk'],[.667,-9.716,.722,2.926,0,'back'],
 [2.841,-12.834,5.068,.681,0,'boxes'],[6.312,-10.738,3.803,.624,P,'boxes'],
 [3.587,-11.086,3.147,.864,0,'praline']
]
function swiss(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,cocoa,M.PLANK,brass,3.388,.23,1,.213,0,-.086,false,1.286)
 litShop(q,l,u,3.96,cream,M.STUCCO,cocoa,3)
 q.box(w*.5,4.048,.069,w-.269,1.24,.131,cocoa,M.METAL)
 letters(q,w*.5,4.198,.165,3.983,.542,'Läderach',white,'Serif',761,2)
 sign(q,w*.5,3.731,.178,2.379,.113,'CHOCOLATIER SUISSE',cream,'Sans',666,4,true)
 blade(q,l,.404,3.227,.459,cocoa,'Läderach',cream,.764)
 if(!l)return
 spots(q,l,chocs,(p,w,d,k)=>{
  if(k==='bark')return bark(p,l,w,d)
  if(k==='boxes')return ribbons(p,l,w,d)
  if(k==='desk')return desk(p,l,w,d,cocoa,M.MAPLE,hazelnut)
  if(k==='table'){
   rounded(p,.053,.893,w,d,.214,cream,M.LIMESTONE)
   for(let j=0;j<4;j++)p.pole(0,0,.947+j*.151,.15,.471-j*.074,wraps[(j+4)%6],M.MATTE,.47-j*.074,13)
   for(let j=0;j<4;j++)p.pole(0,0,1.055+j*.151,.021,.474-j*.074,brass,M.CHROME,.476-j*.074,13)
  }
  if(k==='window'){
   casework(p,w,.707,d,cocoa,M.PLANK,cream)
   for(let j=0;j<3;j++){
    const r=p.sub((j-1)*w*.277,0,.359*j,.713)
    for(let i=0;i<4-j;i++)r.box(0,.058+.126*i,.013,.337,.117,.331,wraps[i+j],M.MATTE)
    r.box(-.045,.061*(4-j),.183,.022,.131*(4-j),.034,brass,M.CHROME)
   }
  }
  if(k==='back'||k==='praline'){
   casework(p,w,.839,d,hazelnut,M.MAPLE)
   if(k==='praline')for(let i=0;i<12;i++)for(let j=0;j<4;j++)p.pole((i-5.5)*.229,(j-1.5)*.178,.841,.09,.079,colors[(i+j)%7],M.MATTE,.053,6)
  }
 })
 for(let i=0;i<4;i++)globe(q,1.001+i*1.226,2.551,-7.63,.148,brass,3.966,l)
 const h=q.sub(w*.5,-d+.277)
 h.box(0,2.934,0,w-.512,.97,.16,cocoa,M.PLANK)
 letters(h,0,2.931,.094,3.122,.508,'Läderach',cream,'Serif',743,4,true)
}
export function sweet(plan){
 fitOut(plan,wetzels,twist,twistFixtures,[[2.609,-4.193,-.073,23,navy],[2.084,-5.766,1.887,26,navy],[2.944,-1.948,pi,35]],rowLamps(wetzels,[2.17]),M.CUT_STONE,0xbfb3a1)
 fitOut(plan,laderach,swiss,chocs,[[4.951,-8.958,.144,22,cocoa],[4.311,-6.868,pi+.067,28],[1.597,-6.674,3.071,32],[1.538,-3.919,1.699,30],[5.556,-2.947,-1.879,20]],rowLamps(laderach,[1.858,4.953]),M.TERRAZZO,0xdeccb4)
}
