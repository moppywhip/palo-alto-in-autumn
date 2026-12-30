import {pi,M,cos,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {casement,entryPair} from '../stanfordMall/lease.js'
import {bench} from '../stanfordMall/table.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {width as W,depth as D,north,portal,wbDoor,wbNorth,high,wilkes} from './wilkesPlan.js'
import {pane,sides,shell} from './promenade.js'
import {install,block} from './structures.js'
import {boxwood,pot} from './rhGrove.js'

const P=pi/2,portland=0xcebbaa,chalk=0xe4dcd0,clay=0xd2bfa9,sand=0xc4b099
const warm=0xb6784c,slate=0x69574a,crown=0xb6b2a8,black=0x382f2c,metal=0x7b6959
const H=7.421,T=9.99,low=6.244,glass=3.428
function wordmark(f,x,y,z,w){
 for(const [v,s,t]of [[.063,'WILKES',.724],[-.086,'BASHFORD',1]]){
  sign(f,x+.017,y+v*w-.012,z,w*t,w*.136,s,0x99816b,'Bodoni 72',546,14)
  sign(f,x,y+v*w,z+.037,w*t,w*.136,s,black,'Bodoni 72',539,14)
 }
}
function awning(f,x,w,y,d,l){
 f.box(x,y+.051,d*.38,w,.225,d*1.26,crown,M.METAL)
 f.box(x,y-.059,d*.469,w-.16,.063,d*1.029,metal,M.METAL)
 f.box(x,y+.029,d,w+.027,.274,.064,crown,M.METAL)
 f.box(x,y+.174,d-.026,w+.093,.039,.138,slate,M.METAL)
 if(l){
  const n=Math.ceil(w/1.42)
  for(let i=1;i<n;i++)f.box(x+w*(i/n-.5),y+.031,d+.033,.008,.271,.017,slate,M.METAL)
  for(let i=0;i<n;i++)soffitLamp(f,x+w*((i+.5)/n-.5),y-.096,d*.746,l,slate,.058)
 }
}
function bar(q,x,y,z,c=slate){
 q.box(x,y,z,.077,1.079,.128,c,M.METAL)
 for(let s of sides)q.box(x,y+.528*s,z+.004,.066,.05,.12,0xffe2bc,M.GLOW)
}
function wall(p,a,b,y,c=sand,z=.073,m=M.STUCCO){
 if(b<=a)return
 pane(p,a,b,y,c,z,0,.405,m)
 p.box((a+b)*.5,.151,z+.019,b-a,.288,.054,chalk,M.LIMESTONE)
 if(m===M.STUCCO)for(let h of [2.43,4.486,6.523])if(h<y)
  p.box((a+b)*.5,h,z+.008,b-a,.014,.022,0x887669,M.STONE)
}
function windowPane(f,l,x,X,y,h=glass,head=portland,m=M.LIMESTONE,z=.051){
 const n=Math.max(2,Math.round((X-x)/1.403))
 pane(f,x,X,h+.013,black,z-.062,h-.117,.267,M.METAL)
 pane(f,x,X,y,head,z,h,.341,m)
 casement(f,l,x,X,.044,h-.09,n,metal,-.122,.098,0,.43,.043)
 f.box((x+X)*.5,.082,z-.041,X-x,.141,.154,crown,M.METAL)
}
function prehung(p,x,w,y,l){
 casement(p,l,x-w/2,x-1.114,.034,y,1,metal,-.119,.126,2.591,.428,.042)
 casement(p,l,x+1.114,x+w/2,.034,y,1,metal,-.119,.126,2.591,.44,.042)
 entryPair(p,l,{entry:x,width:2.226},y,slate,-.121,crown,true,2.591)
 sign(p,x,2.908,-.017,1.936,.143,'WILKES BASHFORD',chalk,'Bodoni 72',571,7)
}
function west(p,_,l){
 const A=portal-4.686,B=portal+4.686
 for(let [a,b]of [[0,A],[B,D]])p.box((a+b)*.5,H-.101,.493,b-a+.116,.464,1.769,crown,M.METAL)
 windowPane(p,l,0,5.26,H,3.617,portland,M.BRICK,.179)
 wall(p,5.26,7.011,H,clay,.179,M.BRICK)
 wall(p,7.011,A,H)
 wall(p,B,D-7.062,H)
 wall(p,D-7.062,D-5.274,H,clay,.179,M.BRICK)
 windowPane(p,l,D-5.274,D,H,3.617,portland,M.BRICK,.179)
 for(let x of [7.012,D-7.062]){
  p.box(x,6.127,-.233,.227,2.271,.628,sand,M.STUCCO)
  p.box(x*.5+(x>16?D/2:0),6.143,.227,7.088,2.285,.419,sand,M.STUCCO)
 }
 const r=1.888
 for(let s of sides){
  wall(p,portal+s*(s===1?r:4.686),portal+s*(s===1?4.686:r),8.035,clay,.369,M.BRICK)
  bar(p,portal+s*3.111,2.158,.428)
  bar(p,portal+s*5.828,2.277,.119)
 }
 pane(p,portal-r,portal+r,8.035,clay,.369,3.427,.503,M.BRICK)
 p.box(portal,8.015,.161,9.462,.095,.596,crown,M.METAL)
 awning(p,portal,6.341,3.931,2.036,l)
 prehung(p,portal,r*2,3.466,l)
 wordmark(p,portal,6.385,.419,4.235)
}
function trellis(q,a,b,h,d,l,n){
 const f=q.sub((a+b)/2,0),w=b-a,porcelain=0xe5dfd5
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  f.box(x,h*.5,d,.163,h,.171,porcelain,M.METAL)
  f.box(x,h-.065,d*.5,.162,.232,d+.131,porcelain,M.METAL)
  f.box(x,.108,d,.223,.216,.227,crown,M.METAL)
  if(l)f.box(x,h-.207,d-.196,.121,.028,.223,black,M.METAL)
 }
 f.box(0,h-.078,d,w+.205,.236,.196,porcelain,M.METAL)
 f.box(0,h-.078,.125,w+.205,.236,.201,porcelain,M.METAL)
 const m=l?Math.ceil(d/.128):17
 for(let j=0;j<m;j++)f.box(0,h-.114,(j+.5)*d/m,w,.123,.68*d/m,warm,M.MAPLE)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  f.box(x,h-.056,d*.5,.077,.127,d,metal,M.METAL)
  if(l)for(let z of [.336,.696])f.box(x,h-.181,z*d,.072,.061,.084,0xffe7cb,M.GLOW)
 }
}
const posts=[28.978,56.742,4.213,6]
function eastCorner(p,l){
 windowPane(p,l,0,7.247,T,5.914,chalk,M.LIMESTONE,.168)
 p.box(3.623,4.597,-.171,7.236,2.281,.033,0x2c6c6d,M.GLASS)
 wall(p,7.247,12.841,T,chalk,.177,M.LIMESTONE)
 const f=p.sub(9.638,.203)
 f.box(0,1.263,0,2.187,2.49,.166,crown,M.METAL)
 for(const s of sides){
  f.box(.504*s,1.232,.103,.99,2.407,.11,slate,M.METAL)
  f.box(.129*s,1.143,.212,.046,.418,.109,crown,M.METAL)
 }
 f.box(0,3.489,.212,.564,.137,.431,slate,M.METAL)
 f.box(0,3.411,.221,.546,.013,.398,0xffe4ba,M.GLOW)
 wall(p,12.841,16.648,T,sand)
 pane(p,16.648,20.878,T,sand,.002,6.231,.276,M.STUCCO)
 p.box(10.34,T,.107,21.487,.473,2.014,crown,M.METAL)
}
function northFace(p,_,l){
 const x=W-north
 eastCorner(p,l)
 wall(p,16.648,19.39,low,clay,.181,M.BRICK)
 for(let i=0;i<3;i++){
  const a=19.39+i*2.783
  windowPane(p,l,a,a+2.083,low,3.514,clay,M.BRICK,.181)
  wall(p,a+2.083,a+2.783,low,clay,.191,M.BRICK)
 }
 bar(p,18.727,2.643,.193)
 wall(p,27.739,29.593,low,clay,.185,M.BRICK)
 awning(p,23.203,8.944,3.786,1.241,l)
 const mid=34.979
 casement(p,l,29.593,x-1.113,.042,3.892,1,metal,-.126,.118,2.591,.448)
 casement(p,l,x+1.113,mid,.042,3.892,1,metal,-.126,.118,2.591,.448)
 entryPair(p,l,{entry:x,width:2.226},3.907,black,-.119,crown,true,2.591)
 sign(p,x,3.113,-.062,2.813,.191,'WILKES BASHFORD',chalk,'Bodoni 72',566,9)
 casement(p,l,29.593,mid,3.907,7.943,3,slate,-.128,.117,6.151,.481,.073)
 pane(p,29.593,mid,9.038,metal,.117,7.911,.342,M.METAL)
 awning(p,34.561,10.111,8.731,2.934,l)
 wall(p,mid,40.269,7.523,warm,.448,M.MAPLE)
 p.box(37.625,7.583,.197,5.428,.121,.721,metal,M.METAL)
 wordmark(p,37.618,5.988,.491,3.864)
 wall(p,40.269,42.116,low,sand)
 let n=42.116
 for(let i=0;i<3;i++){
  windowPane(p,l,n,n+2.437,low,3.28,sand,M.STUCCO)
  wall(p,n+2.437,n+3.216,low)
  n+=3.216
 }
 wall(p,n,W-9.748,low)
 for(const a of [40.966,n+.653])bar(p,a,2.33,.157)
 wall(p,W-9.748,W-5.474,H,clay,.225,M.BRICK)
 windowPane(p,l,W-5.474,W,H,3.617,clay,M.BRICK,.166)
 p.box(W-4.856,H-.127,.339,10.421,.449,1.642,crown,M.METAL)
 p.box(W-4.861,6.213,-.131,9.847,1.981,.723,sand,M.STUCCO)
 trellis(p,posts[0],posts[1],4.334,posts[2],l,posts[3])
}
function windowType(p,x){
 sign(p,x-.536,1.087,.069,1.934,.156,'STYLE HAPPENS',chalk,'Avenir Next',655,3)
 sign(p,x+1.047,1.181,.069,1.32,.481,'at Wilkes',chalk,'Snell Roundhand',519,1)
}
const frontPosts=[10.006,30.959,3.552,5]
function south(p,_,l){
 windowPane(p,l,0,5.319,H,3.617,clay,M.BRICK,.157)
 wall(p,5.319,9.894,H,clay,.174,M.BRICK)
 p.box(4.971,6.314,-.079,10.061,1.936,.607,sand,M.STUCCO)
 p.box(5.122,H,.346,10.607,.401,1.637,crown,M.METAL)
 windowType(p,2.829)
 wall(p,9.894,20.357,low)
 windowPane(p,l,20.357,25.963,low,3.489,sand,M.STUCCO)
 wall(p,25.963,29.649,low)
 for(let x of [14.11,17.271,19.607,27.033])bar(p,x,2.378,.138,black)
 trellis(p,...frontPosts.slice(0,2),4.127,frontPosts[2],l,frontPosts[3])
 wall(p,29.649,39.601,7.691,warm,.417,M.MAPLE)
 p.box(34.627,7.722,.021,10.043,.091,.913,metal,M.METAL)
 wall(p,39.601,47.136,low,clay,.046,M.BRICK)
 for(let i=0;i<3;i++){
  const x=47.136+i*3.024
  wall(p,x,x+3.024,.643,sand,.078,M.TRAVERTINE)
  casement(p,l,x,x+2.448,.649,3.459,2,metal,-.057,.108,0,.407,.041)
  pane(p,x,x+2.448,low,clay,.063,3.451,.26,M.BRICK)
  pane(p,x+2.448,x+3.024,low,clay,.059,.637,.271,M.BRICK)
 }
 for(let x of [40.777,45.983,56.639])bar(p,x,2.307,.169)
 awning(p,51.036,9.347,3.72,1.129,l)
 wall(p,56.208,57.218,low,clay,.066,M.BRICK)
 wall(p,57.218,60.736,8.013,chalk,.126,M.LIMESTONE)
 windowPane(p,l,60.736,W,8.013,5.452,chalk,M.LIMESTONE,.173)
 p.box((W+60.736)*.5,4.567,-.211,W-60.736,1.596,.049,0x497b77,M.GLASS)
 wordmark(p,64.564,6.828,.226,6.055)
 windowType(p,64.023)
 pane(p,47.873,57.218,T,sand,.021,low-.041,.311,M.STUCCO)
 pane(p,57.218,W,T,sand,.008,7.979,.321,M.STUCCO)
 p.box(58.291,T,.226,21.973,.473,2.171,crown,M.METAL)
}
function shade(plan,q,[a,b,d,n],bays){
 for(let j=0;j<=n;j++){
  const x=a+(b-a)*j/n
  block(plan,q.sub(x,d),.22,.219)
  if(!bays.includes(j))continue
  const f=q.sub(x+(b-a)*.5/n,d-.306)
  block(plan,f,2.922,.661)
  install(plan,f,(p,_,l)=>{
   p.box(0,.307,0,2.911,.622,.682,chalk,M.LIMESTONE)
   p.box(0,.621,0,2.832,.034,.604,0x574335,M.SOIL)
   for(let k of [-1,0,1]){
    const t=k?.259:.431,x=.962*k
    p.pole(x,0,.641,.234,.028,0x724d31,M.BARK,.019,5)
    p.ball(x,.611+t,0,t,k?0x476136:0x4d642f,M.MOSS,t*1.076,t,l?11:6)
    if(l===2)for(let i=0;i<16;i++){
     const a=i*2.4
     p.sub(x+t*.897*sin(a),t*.886*cos(a),-a).front(0,t+.528+.182*sin(5*a),0,.341,.382,i%2?0x476825:0x546827,M.SHRUB,[0,0,1,1])
    }
   }
  },null,1.766)
 }
}
function outdoorBench(plan,q){
 block(plan,q,1.98,.566)
 plan.bench(q,2,.848)
 install(plan,q,(f,_,l)=>bench(f,1.979,l,chalk,crown),null,1.186)
}
function edgeFurniture(plan){
 const q=wilkes.q,n=wbNorth(q),w=wbDoor(q)
 shade(plan,q,frontPosts,[1,2,3,4])
 shade(plan,n,posts,[])
 for(let x of [6.055,17.289,53.577])outdoorBench(plan,n.sub(x,.944))
 outdoorBench(plan,w.sub(9.192,.838))
 outdoorBench(plan,w.sub(22.6,.899))
 outdoorBench(plan,q.sub(16.514,1.031))
 outdoorBench(plan,q.sub(27.001,1.189))
 for(let s of sides){
  const t=n.sub(W-north+s*1.857,1.359)
  install(plan,t,pot,null,.891)
  block(plan,t,.68,.681)
  const e=w.sub(portal+s*2.314,.761)
  boxwood(plan,e,1.397,.773,.763)
  install(plan,e,(p,_,l)=>{
   p.box(0,.329,0,1.478,.678,.863,chalk,M.LIMESTONE)
   for(let j of sides)p.ball(.373*j,.906,0,.294,0x495b34,M.MOSS,.287,.298,l?11:7)
  },null,1.312)
 }
 for(let x of [60.84,62.077,63.312]){
  const f=q.sub(x,3.251,P)
  block(plan,f,.786,.066)
  install(plan,f,(p,_,l)=>{
   const pt=i=>[.373*cos(i*pi/10),.513+.367*sin(i*pi/10),0]
   for(let s of sides)p.pipe([s*.373,0,0],[s*.373,.521,0],.026,black,M.METAL,.026,7)
   for(let j=0;j<10;j++)p.pipe(pt(j),pt(j+1),.027,black,M.METAL,.027,7,false)
  },null,.584)
 }
}
function camino(p,_,l){
 // Glazed end between the existing oaks. Freestanding vines are
 // interrupted by both tall corner showcases.
 windowPane(p,l,0,4.473,8.021,5.437,chalk,M.LIMESTONE,.159)
 windowPane(p,l,D-4.867,D,8.021,5.914,chalk,M.LIMESTONE,.162)
 for(let s of sides){
  const a=s>0?D-4.867:4.473,b=D*.5+5.383*s
  wall(p,Math.min(a,b),Math.max(a,b),8.021,chalk,.112,M.LIMESTONE)
  const f=p.sub((a+b)*.5,.334)
  const w=Math.abs(b-a)-.483
  f.box(0,3.407,-.084,w,6.717,.23,0x46512d,M.MOSS)
  if(l)for(let j=0;j<56;j++){
   const u=(j%7-3)*w*.142,v=(j/7|0)*.822+.42
   f.front(u,v,.049+.022*sin(3.53*j),w*.309,1.76,j%3?0x53653a:0x35441c,M.SHRUB,[0,0,1,1])
  }
  f.box(0,3.381,.092,w+.098,.083,.096,metal,M.METAL)
  for(let j=-2;j<=2;j++)f.box(j*w*.243,3.377,.094,.037,6.662,.041,crown,M.METAL)
 }
 windowPane(p,l,D*.5-5.383,D*.5+5.383,8.021,5.592,chalk,M.LIMESTONE,.153)
 pane(p,0,D,T,sand,.028,8.002,.417,M.STUCCO)
 p.box(D*.5,T,.22,D+.861,.473,2.367,crown,M.METAL)
 wordmark(p,D*.5,6.721,.199,6.353)
 windowType(p,D*.5)
}
export const L=29.669,R=39.297,center=(L+R)/2,clerestory=7.946
const cove=6.02
function overhead(p,_,l){
 const w=R-L
 for(let [a,b,h]of [[.081,9.231,H],[9.231,L,low],[L,R,8.811],[R,48.02,low],[48.02,W,T]]){
  const x=(a+b)*.5
  if(a===L)continue
  p.box(x,h-.637,-D*.5,b-a,.283,D-.377,crown,M.ROOF)
  p.box(x,high+.222,-D*.5,b-a,.444,D-.12,chalk,M.MATTE)
  for(let z of [-.14,.041-D])p.box(x,h+.046,z,b-a,.133,.416,slate,M.METAL)
 }
 for(const s of sides){
  const x=center+s*w*.5
  const f=p.sub(x,-D*.5,s*P)
  f.box(0,(high+cove)*.5,0,D,cove-high,.393,chalk,M.MATTE)
  for(let x of [-11.781,-4.121,4.121,11.781])f.box(x,4.873,.203,4.331,.027,.019,slate,M.METAL)
  f.box(0,cove-.076,0,D,.135,.456,portland,M.METAL)
  f.box(0,8.294,0,D,.699,.297,portland,M.METAL)
  f.box(0,8.691,0,D+.928,.281,1.009,crown,M.METAL)
  const step=(D-2.654)/6
  for(let i=0;i<6;i++){
   const a=i*step-D*.5+.833
   casement(f,l,a+.238,a+step,cove,clerestory,2,crown,-.046,.129,0,.337,.046)
   f.box(a+.116,7,0,.234,1.966,.371,chalk,M.STUCCO)

  }
  for(let [a,b]of [[-D/2,-D/2+.833],[D/2-1.821,D/2]])f.box((a+b)/2,7,0,b-a,1.989,.404,portland,M.STUCCO)
 }
 for(let [z,a]of [[-2.667,0],[.219-D,pi]]){
  const f=p.sub(center,z,a)
  if(z> -3){
   f.box(0,high+.073,1.126,w,.171,3.099,chalk,M.MATTE)
   f.box(0,high-.119,-.121,w,.253,.676,portland,M.METAL)
   for(let i=-5;i<=5;i++)soffitLamp(f,i*.894,high-.246,-.127,l,slate,.041)
   f.box(0,(cove+clerestory)/2,.246,w,clerestory-cove,.064,0xd3e2ef,M.GLAZE)
   casement(f,l,-w/2,w/2,cove,clerestory,6,crown,-.063,.126,0,.357,.064)
   for(let i=-3;i<=3;i++)f.box(i*w/6,(cove+clerestory)/2,-.139,.056,clerestory-cove,.059,slate,M.METAL)
   f.box(0,8.281,0,w,.69,.281,crown,M.METAL)
   f.box(0,(high+cove)*.5,0,w,cove-high,.412,chalk,M.MATTE)
  }else{
   f.box((w-5.386)*.5,4.044,0,5.386,.182,.204,metal,M.METAL)
   f.box(-2.709,6.122,-.048,w-5.386,4.277,.336,portland,M.STUCCO)
  }
 }
 p.box(center,8.393,-D*.5,w,.248,D-.12,chalk,M.MATTE)
 p.box(center,8.567,-D*.5,w,.094,D-.118,crown,M.ROOF)
 for(let i=0;i<8;i++){
  const f=p.sub(center,-3.945-i*3.306)
  f.box(0,8.22,0,w,.092,.129,crown,M.METAL)
  if(l)for(let j=-2;j<=2;j++)soffitLamp(f,j*1.498,8.157,0,l,metal,.058)
 }
}
export function wilkesEnvelope(plan){
 const q=wilkes.q
 plan.envelope(wilkes.path,'#ceb79a')
 shell(plan,wilkes,{height:0,front:4,door:-.121,more:{2:[W-north,2.226,-.121]},
  paving:M.PARQUET,finish:0xd3b992,scale:1.653})
 install(plan,wbDoor(q),west,null,D+.83)
 install(plan,wbNorth(q),northFace,null,W+1.494)
 install(plan,q,south,null,W+1.214)
 install(plan,q.sub(W,0,-P),camino,null,D+1.074)
 install(plan,q,overhead,null,W+8.316)
 edgeFurniture(plan)
}
