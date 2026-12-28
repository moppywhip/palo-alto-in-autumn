// The mirror sits between three runs of bottle shelves. The narrow
// front edge, speed rail and worktop step down behind the marble slab.
import {M,pi,cos,sin,tint,rng,round} from './palette.js'
import {vessel} from './ceramic.js'
import {rocks,glassWall} from './stemware.js'
import {glass} from './display.js'
import {at473,clear,barCenter,barRear,barStart,rear} from './university473Plan.js'
const brass=0xb7874f,steel=0xbbc5be,rim=0x777365,wall=0xc4c8b2,marble=0xf5ead9
const mint=0x91ab99,edge=0x587469,p=pi/2,coal=0x3f2f24
const decanter=[[.85,0,.719],[1,.044],[.958,.649],[.891,.718],[.31,.81],[.274,.99]]
function bottle(q,l,x,y,z,R,i){
 const c=R.pick([0x73522d,0x872c1d,0x183d2c,0x3b4826,0xf2b356,0x8e9118,0xaed9df,0x273139,0xe5d5bc,0x86230d,0x3a544c])
 const h=R.b(.221,.333),r=R.b(.035,.051)
 if(l<2){q.pole(x,z,y,h*.87,r,c,M.GLAZE,r*.882,5);return}
 const label=R.pick([0xf4ddb8,0x591d1c,0x332528,0xc48352,0xd99640,0x2a2d2f,0xece2d3])
 vessel(q,x,y,z,r*2,h,r*2,c,M.GLAZE,decanter,7,i%4?.97:.512)
 q.pole(x,z,y+.973*h,.035,.015,i%3?coal:brass,M.METAL,.016,6)
 let q1=q.sub(x,z,R.b(-.39,.39))
 q1.front(0,y+h*.396,r*1.007,r*1.724,h*.346,label,M.MATTE)
 q1.front(0,y+h*.403,r*1.013+.001,r*1.183,.014,i%3?brass:0x40231c)
 q1.disk(0,y+h*.488,r*1.017+.003,.013,.013,i%2?brass:0xf2dfbd,M.METAL,6)
}
export function bar473(b,l){
 const f=at473(b).sub(-clear,-barCenter,-p),w=barRear-barStart
 const r=1.287
 f.box(0,.436,.269,w,.87,.568,edge,M.MAPLE)
 f.box(0,.913,.31,w+.05,.089,.628,marble,M.TERRAZZO)
 f.box(0,.906,1.646,w,.341,.472,0x653825,M.MAPLE)
 f.box(0,.405,1.656,w,.744,.516,0x38584d,M.MAPLE,31)
 f.box(0,.752,1.539,w,.103,.616,steel,M.METAL)
 f.box(0,1.042,1.821,w,.095,.527,marble,M.TERRAZZO)
 f.box(0,.998,2.073,w,.016,.031,brass,M.METAL)
 f.arch(0,1.166,.042,2*r+.165,2.999,edge,M.MAPLE,24)
 f.arch(0,1.192,.051,2*r,2.891,0x849486,M.CHROME,24)
 f.ring(0,2.796,.063,r-.015,r-.015,.025,0xfffff0,M.GLOW,28)
 for(let s of [-1,1]){
  f.box(s*w*.5,.452,1.182,.152,.905,1.609,mint,M.MAPLE)
  f.box(s*(r+.028),1.984,.074,.082,1.625,.127,mint,M.MAPLE)
  f.box(s*1.317,1.989,.139,.012,1.622,.013,0xffe6bf,M.GLOW)
  f.box(s*(w/2-.045),2.003,.181,.216,4.027,.291,mint,M.PLANK)
 }
 if(!l)return
 const R=rng(64647)
 for(let j=0;j<17;j++){
  let x=w*((j+.5)/17-.5),W=w/17
  f.box(x,.52,1.921,W-.012,.832,.048,tint(mint,.735+(j%2)*.035),M.MAPLE)
  if(l===2){
   for(let s of [-1,1]){
    f.front(x+s*W*.394,.509,1.947,.011,.695,edge,M.MAPLE)
    f.front(x,.509+s*.344,1.949,W*.797,.014,edge,M.MAPLE)
   }
   f.box(x,.473,.565,W-.011,.776,.043,0x345045,M.MAPLE)
   f.box(x,.731,.613,.166,.022,.058,brass,M.METAL)
  }
 }
 f.pipe([-w*.5,.244,2.103],[w*.5,.244,2.103],.019,brass,M.METAL,.019,7)
 for(let j=0;j<7;j++)f.pipe([w*(j/6-.5),.243,2.098],[w*(j/6-.5),.208,1.919],.018,brass,M.METAL)
 for(let [i,y]of [1.259,1.684,2.112,2.559,2.965].entries()){
  const W=i===4?2.33:i===3?5.983:6.953
  f.box(0,y,.207,W,.054,.374,rim,M.METAL)
  f.box(0,y-.023,.382,W-.034,.024,.047,steel,M.CHROME)
  if(i===0||l===2)f.box(0,y-.058,.178,W-.123,.026,.097,i?0xffdeb0:0xcfefff,M.GLOW)
  const count=round(W/(l===2?.133:.197))
  for(let j=0;j<count;j++){
   let x=W*((j+.5)/count-.5)
   if(i===0&&Math.abs(x)<1.21||R()<(i<3?.078:.255))continue
   if(i===0&&x<0&&l===2){
    const v=f.sub(x,.243,0,y+.03)
    v.pole(0,0,0,.096,.004,steel,M.CHROME,.006,5)
    v.pole(0,0,.096,.063,.032,glassWall(1.4),78,.046,8,false)
    v.pole(0,0,.002,.008,.038,steel,M.CHROME,.038,7)
   }else bottle(f,l,x,y+.027,R.b(.177,.259),R,j)
  }
 }
 // Taps, sunk wells, frosted shaker cans and folded towels.
 for(let x of [-2.67,-.589,1.795]){
  f.box(x,.961,.351,.587,.011,.342,steel,M.CHROME)
  f.box(x,.969,.35,.504,.013,.291,0x46514f,M.METAL)
  f.pole(x,.217,.964,.281,.02,steel,M.CHROME,.018,9)
  f.pipe([x,1.242,.217],[x,1.261,.411],.018,steel,M.CHROME)
  f.pole(x,.413,1.213,.057,.017,steel,M.CHROME)
  f.box(x+.298,.989,.379,.131,.058,.243,marble,M.FABRIC)
 }
 for(let j=0;j<7;j++){
  let x=w*((j+.5)/7-.5)
  f.box(x,.915,1.34,.248,.241,.144,0x584432,M.METAL)
  if(l===2)for(let i=0;i<3;i++)bottle(f,l,x+(i-1)*.109,.862,1.343,R,i)
  if(j%3){
   f.pole(x+.198,1.68,1.088,.169,.029,steel,M.CHROME,.047,8)
   f.pole(x+.271,1.691,1.088,.144,.024,brass,M.METAL,.041,8)
  }
 }
 for(let x of [-3.172,2.662]){
  f.box(x,1.1,1.824,.494,.022,.319,0x35271c,M.MAPLE)
  for(let j=0;j<4;j++)rocks(f.sub(x+(j-1.5)*.103,1.871,0,1.112),l,.129,.039,.043)
 }
}

// The fire, coal bed and hanging ingredients are visible through the
// pass from the communal table. Back of house stays behind the glass.
export function grill473(b,l){
 const q=at473(b).sub(2.784,-rear)
 q.box(0,.472,-.14,5.402,.937,.41,mint,M.MAPLE)
 q.box(0,.93,.012,5.363,.105,.46,marble,M.STONE)
 q.box(0,3.578,-.109,5.423,1.942,.296,mint,M.MAPLE)
 glass(q,0,5.323,.982,2.683,.021,.196)
 for(let j=0;j<=3;j++)q.box((j-1.5)*1.769,1.781,.051,.067,1.718,.082,coal,M.METAL)
 q.front(0,1.647,-2.238,5.446,3.292,0xc2824f,M.BRICK)
 q.box(0,.499,-1.887,5.375,.985,.665,0x543933,M.METAL)
 q.box(0,2.516,-1.449,5.417,.536,1.62,0x747873,M.METAL)
 q.box(0,2.223,-1.652,5.227,.059,.283,0xffcd84,M.GLOW)
 if(l){
  q.box(0,2.676,.133,5.342,.127,.318,edge,M.MAPLE)
  q.box(0,2.772,.15,5.332,.048,.353,brass,M.METAL)
  for(let i=0;i<6;i++){
   let x=(i-2.5)*.851
   q.box(x,3.439,.021,.761,1.013,.091,edge,M.MAPLE)
   q.box(x,3.439,.072,.718,.972,.04,mint,M.MAPLE)
   q.box(x,3.439,.098,.582,.829,.033,wall,M.MAPLE)
   q.box(x,3.439,.121,.558,.797,.026,mint,M.MAPLE)
   if(l===2&&i%2===0)q.sub(x,.174).disk(0,3.421,0,.029,.029,brass,M.METAL,9)
  }
 }
 q.box(-.165,1.026,-1.753,4.978,.107,.532,0xb74110,M.GLOW)
 q.box(1.327,.831,-.262,2.594,.257,.669,steel,M.METAL)
 if(!l)return
 for(let j=0;j<36;j++)q.box((j-17.5)*.141-.165,1.101,-1.753,.028,.021,.615,0x332629,M.METAL)
 for(let j=0;j<=5;j++)q.box(0,1.102+j*.186,-2.206,5.421,.016,.037,0x74533c,M.MATTE)
 const R=rng(44732)
 for(let i=0;i<44;i++){
  const x=R.b(-2.581,2.304),z=R.b(-1.896,-1.573),h=R.b(.083,.373)
  q.pipe([x,1.072,z],[x+.094*sin(i),1.083+h,z-.044],.078,R.pick([0xf98716,0xe65b12,0xffd757]),M.GLOW,.005,5)
  if(l===2)q.ball(x,1.11,z+.089,.056,0x471d10,M.MATTE,.033,.048,5)
 }
 q.pipe([-2.467,2.125,-1.494],[2.44,2.125,-1.494],.018,steel,M.METAL)
 for(let i=0;i<13;i++){
  let x=(i-6)*.336,h=R.b(1.507,1.814)
  let veg=i%4===1
  q.pole(x,-1.495,h,2.137-h,.006,steel,M.METAL,.006,4)
  q.ball(x,h,-1.495,veg?.096:.061,veg?0xc77823:i%2?0x642641:0x6c9b3d,M.GLAZE,.142,.073,8)
  if(veg&&l===2)for(let j=0;j<9;j++){
   q.pipe([x,h+.098,-1.49],[x+.095*cos(j*2.4),h+R.b(.216,.332),-1.491+.095*sin(j*2.4)],.027,0x61733b,M.MATTE,.005,4)
  }
  if(i<6)q.pole(x+2.341,-.268,.967,.116,.087,0xf0e5d5,M.GLAZE,.118,10)
 }
}
