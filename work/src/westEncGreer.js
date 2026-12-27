import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {gardenTree,bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'

// The Greer house. The south porch occupies only the left part of the
// front, and the rear gable sits over a separate, shorter, shed-width bay.
// Align to the surviving house rather than the older skew of the barn.
const X=64.787,Z=-91.746,A=.00976,W=9.884,D=9.984,E=5.448,H=8.453
const natural=.166,walk=.176,step=.142,landing=walk+5*step
const siding=0xe2e0d5,bone=0xf4ecde,white=0xf8f3e8,creamTrim=0xe7dfd2
const windows=0xf2edde,casing=0xb6bfc6,slate=0x5f666d,drip=0x878887
const shingle=0x766b5e,weathered=0x968776,soffit=0xafa597,ironwork=0x3c4248
const brick=0x99533b,gravel=0x8f7e6e,cement=0xb5ae9e,plinth=0x948574,porchwood=0x958676
const oldWhite=0xb5ac9b,knot=0x6f604e,eave=0x82725f,board=0x91816d,tarp=0x4076b7
const gate=[72.83,-91.895,-pi/2]
const wallWest=[58.19,-84.56,58.379,-94.872,58.147,-107.551,58.017,-112.849,58.294,-119.877,65.942,-120.014]
const wallEast=[72.886,-94.931,72.759,-103.373,72.834,-113.071,72.947,-120.258,71.976,-120.203]
const trees=[[60.591,-85.187,1.04],[68.534,-86.724,1.7]]
const signPost=[60.324,-82.062]
const approach=surface([62.846,-91.396,64.481,-91.301,64.213,-83.39,62.861,-83.38],walk,0xbeb4a1)
const sidePath=surface([73.421,-83.043,73.507,-120.393,75.144,-120.421,75.028,-83.064],natural,0xbdb3a0)
const home=b=>village(b).sub(X,Z,A)
const west=-W/2
const stairX=-1.035,stairFront=3.024,stairWidth=1.251,porchEnd=1.83,run=(stairFront-porchEnd)/4
const stairs=home(null)
export function greerGrade(x,z){
 const dx=x-stairs.x,dz=z-stairs.z
 if(abs(dx)<6&&abs(dz)<6){
  const s=dx*stairs.u+dz*stairs.v,t=dz*stairs.u-dx*stairs.v
  if(t>=-.108&&t<=porchEnd&&s>=west&&s<=.136)return landing
  if(t>=porchEnd&&t<=stairFront&&abs(s-stairX)<stairWidth*.5+.113)return walk+step*(1+Math.floor((stairFront-t)/run))
 }
 return approach.at(x,z)??sidePath.at(x,z)
}
export function greerFoot(g,r){
 if(r[0]!==51601)return false
 const f=home(null),v=village(null)
 g.rect(f,0,-D/2,W,D,.093)
 g.rect(f,-2.447,-11.175,4.922,2.518,.087)
 g.rect(f,-.166,1.735,.421,.259)
 g.rect(f,-3.586,-13.094,1.737,1.245)
 g.rect(f,-3.291,1.731,3.323,.267)
 g.rect(f,-4.809,.934,.216,1.736)
 for(let s of [-1,1]){
  g.rect(f,stairX+s*(stairWidth/2+.079),2.401,.144,1.341)
  g.rect(f,stairX+s*(stairWidth/2+.075),1.668,.159,.359)
 }
 for(let p of [wallWest,wallEast])visit(v,p,(q,L)=>g.rect(q,0,0,L+.035,.082,.045),true)
 g.rect(v.sub(...gate),0,0,6.021,.132)
 g.post(v,...signPost,.048)
 g.post(v,trees[0][0],trees[0][1],.149)
 g.post(v,59.426,-100.421,.159)
 return true
}
// Wide, flat casing. Four lights in each sash and a pronounced projecting
// sill distinguish these windows from the later plate glass next door.
function sash(q,x,y,w,h,l,d=.048,c=casing,kind=0){
 const p=q.sub(x,d,0,y),h0=h*.5,n=kind===1?1:2
 p.box(0,h0,0,w+.259,h+.207,.056,c,M.PLANK,31)
 pane(p,0,w,.016,h-.024,n,white,kind===3?M.BLINDS:M.WINDOW,l,.068,kind===1?0:h0,.041,0xd3d7d5)
 p.box(0,-.058,.132,w+.343,.097,.311,white,M.PLANK)
 p.box(0,h+.081,.059,w+.303,.079,.189,tint(c,1.077),M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  p.box(s*(w/2+.071),h0,.071,.135,h+.061,.114,c,M.PLANK)
  if(kind!==1)p.box(s*w*.48,h0+.01,.108,.037,h-.034,.041,windows,M.PLANK)
 }
 if(kind!==1){
  for(let k=0;k<2;k++)p.box(0,h*(.237+k*.493),.119,w,.027,.036,windows,M.PLANK)
  p.box(0,h0,.129,w+.04,.077,.06,bone,M.PLANK)
 }
 if(l===2){
  p.box(0,h+.149,.071,w+.31,.024,.193,bone,M.PLANK)
  p.box(0,-.131,.044,w+.157,.082,.108,c,M.PLANK)
  p.front(0,h-.023,.134,w,.019,slate)
 }
}
function attic(q,w,h,r,c,l){
 q.b.tri(q.p(-w/2,h,.002),q.p(w/2,h,.002),q.p(0,r,.002),c,M.CLAP,null,[0,0,w/2.35,0,w/4.7,(r-h)/2.35])
 for(let s of [-1,1]){
  q.beam([s*(w/2+.361),h-.173,.021],[0,r+.075,.021],.206,.238,bone,M.PLANK)
  if(l)q.beam([s*(w/2+.329),h-.259,.094],[0,r-.012,.094],.063,.147,c,M.PLANK)
 }
}
function gabled(p,w,d,h,r,l,c,front,back){
 const D=d+front+back,center=(front-d-back)*.5
 let q=p.sub(0,center)
 for(let side of [-1,1]){
  const off=.409,H=h-(r-h)*off*2/w
  q.beam([side*(w*.5+off),H,0],[0,r,0],.178,D,c,M.SHAKE)
  q.box(side*(w*.5+off),H-.036,0,.139,.241,D+.044,creamTrim,M.PLANK)
  q.box(side*(w*.5+off+.09),H+.009,0,.107,.107,D+.109,drip,M.METAL)
  for(let t of [-1,1])q.beam([side*(w*.5+off+.087),H-.076,t*D/2],[0,r-.063,t*D/2],.204,.131,bone,M.PLANK)
  if(l)for(let j=0;j<round(D/.63);j++){
   let z=-D*.5+.139+j*.637
   q.beam([side*(w*.5-.164),h-.124,z],[side*(w*.5+.344),H-.121,z],.097,.057,soffit,M.PLANK)
  }
 }
 q.box(0,r+.092,0,.154,.091,D+.139,weathered,M.SHAKE)
}
function porch(f,l){
 const left=-4.971,right=.126,len=right-left,cx=(left+right)*.5
 const railZ=1.772,postXs=[-4.826,-2.588,-.244]
 f.box(cx,.469,.916,len,.809,1.812,plinth,M.CONCRETE)
 f.box(cx,landing-.036,.918,len+.086,.072,1.888,porchwood,M.PLANK)
 f.box(-3.378,1.113,railZ,3.211,.874,.18,siding,M.CLAP)
 f.box(-3.385,1.576,railZ,3.292,.093,.288,bone,M.PLANK)
 f.box(-.087,1.084,railZ,.481,.911,.181,siding,M.CLAP)
 f.box(-.099,1.561,railZ,.537,.097,.29,bone,M.PLANK)
 for(let s of [left+.089,right-.071]){
  f.box(s,1.082,.899,.183,.989,1.823,siding,M.CLAP)
  f.box(s,1.558,.902,.24,.119,1.91,bone,M.PLANK)
 }
 let p=f.sub(stairX,porchEnd)
 for(let i=0;i<4;i++){
  let y=walk+(4-i)*step,z=(i+.5)*run
  p.box(0,(y+.052)/2,z,stairWidth+.007,y-.052,run+.003,0xa59f96,M.CONCRETE)
  p.box(0,y-.022,z+.017,stairWidth+.019,.044,run+.026,0xc4b9a8,M.CONCRETE)
  if(l)p.box(0,y-.056,z+run/2+.006,stairWidth,.02,.019,plinth,M.CONCRETE)
 }
 for(let s of [-1,1]){
  const x=s*(stairWidth*.5+.074)
  p.box(x,.398,.589,.139,.463,1.319,cement,M.CONCRETE)
  p.beam([x,.926,-.061],[x,.561,1.193],.121,.161,cement,M.CONCRETE)
  if(l===2){
   p.box(x,.641,-.036,.154,.451,.142,cement,M.CONCRETE)
   p.front(x,.426,1.249,.113,.072,slate)
  }
 }
 for(let x of postXs){
  f.box(x,2.443,railZ,.194,1.572,.194,white,M.PLANK)
  for(let y of [1.694,3.206])f.box(x,y,railZ,.233,.109,.254,bone,M.PLANK)
  if(l===2)f.box(x,3.127,railZ,.221,.041,.227,creamTrim,M.PLANK)
 }
 f.box(cx,3.319,.902,len+.25,.199,2.089,tint(creamTrim,.934),M.PLANK)
 f.box(cx,3.227,1.818,len+.111,.142,.226,bone,M.PLANK)
 f.beam([cx,3.577,-.116],[cx,3.444,2.09],.127,len+.391,weathered,M.SHAKE)
 f.box(cx,3.421,2.093,len+.434,.151,.102,drip,M.METAL)
 f.box(cx,3.302,2.061,len+.304,.08,.173,bone,M.PLANK)
 if(l){
  for(let i=0;i<11;i++)f.box(cx,3.208,.169+i*.142,len-.139,.024,.069,creamTrim,M.PLANK)
  f.pole(stairX,.921,3.025,.195,.053,0x6c6859,M.METAL)
  f.pole(stairX,.921,2.926,.134,.105,0xf5cf98,M.GLOW,.087,9)
  p.box(0,.904,-.742,.783,.031,.35,0x644932,M.FABRIC)
  trace(f,[[-4.944,3.346,2.154],[-4.944,3.093,2.111],[-4.86,2.768,1.787],[-4.86,.315,1.787],[-5.134,.166,1.976]],.043,drip)
 }
 // Vertical wooden rails in the door and the deep blue upper sash trim
 // are visible in the frontal view even through the two trees.
 let d=f.sub(-1.031,.059,0,landing)
 d.box(0,.976,.014,1.133,1.97,.118,casing,M.PLANK)
 pane(d,0,.876,.01,1.889,2,white,M.WINDOW,l,.105,.786,.054,0xddd4c9)
 for(let s of [-1,1])d.box(s*.469,.936,.165,.076,1.896,.093,creamTrim,M.PLANK)
 if(l){
  d.box(.336,1.012,.189,.061,.172,.027,0x7b6946,M.METAL)
  d.ball(.338,1.033,.245,.037,0xa1865b,M.METAL)
  d.box(-.76,1.281,.161,.081,.142,.053,slate,M.METAL)
  sign(d,0,2.078,.169,.358,.129,'51',slate,'Sans',607,4)
 }
 sash(f,-3.187,1.597,.948,1.291,l,.041,casing,3)
 f.box(-4.389,1.987,.066,.376,.281,.138,slate,M.METAL)
 f.box(-4.389,2.123,.134,.406,.055,.161,tint(slate,1.219),M.METAL)
}


function eyebrow(f,l){
 // A small, rounded eyebrow on the west pitch. Profile interpolates
 // back into the shingled surface instead of squaring off the gable.
 let p=f.sub(-2.683,-6.144,pi/2),h=6.936,n=l?14:7
 const at=(i,t)=>{
  let s=(i/n-.5)*2
  return p.p(s*(.974+.256*t),h+t*.781+.607*(1-t)*cos(s*pi*.5)**2,-1.294*t)
 }
 for(let j=0;j<n;j++){
  const a=at(j,0),b=at(j+1,0)
  f.b.quad(a,b,at(j+1,1),at(j,1),shingle,M.SHAKE)
  f.b.quad(p.p((j/n-.5)*1.948,h-.139,0),p.p(((j+1)/n-.5)*1.948,h-.139,0),b,a,casing,M.PLANK)
  if(l)p.beam([(j/n-.5)*1.948,a[1],.023],[((j+1)/n-.5)*1.948,b[1],.023],.074,.107,bone,M.PLANK)
 }
 pane(p,0,.713,h+.053,h+.327,3,bone,M.GLASS,l,.027,0,.025)
 f.box(-3.269,7.124,-5.036,.84,1.981,.443,brick,M.BRICK)
 f.box(-3.269,8.091,-5.036,.918,.123,.517,tint(brick,.934),M.BRICK)
 f.box(-3.269,8.183,-5.036,1.049,.089,.558,cement,M.STONE)
 f.box(-3.269,8.258,-5.036,.547,.116,.319,0x725043,M.BRICK)
}
function mainRooms(f,l){
 f.box(0,E/2,-D/2,W,E,D,siding,M.CLAP)
 f.box(0,.369,-D/2,W+.072,.622,D+.044,plinth,M.STONE)
 f.box(0,.721,-D/2,W+.083,.133,D+.071,creamTrim,M.PLANK)
 for(let z of [-D,-.033])for(let x of [-W/2,W/2])f.box(x,3.142,z,.121,4.697,.138,bone,M.PLANK)
 const rear=f.sub(0,-D,pi)
 attic(f,W,E,H,siding,l)
 attic(rear,W,E,H,siding,l)
 gabled(f,W,D,E,H,l,shingle,.317,.352)
 eyebrow(f,l)
 // The two four-over-four sashes occupy the light-blue frames to
 // the right. The left window above the porch aligns with a column.
 for(let x of [1.602,2.512])sash(f,x,1.548,.829,1.582,l,.061,casing)
 for(let x of [-2.334,2.259])sash(f,x,4.069,.872,1.859,l,.056,casing)
 let p=f.sub(0,.097)
 p.box(0,7.178,0,.746,.469,.115,creamTrim,M.PLANK)
 if(l)for(let i=0;i<6;i++)p.box(0,7.021+i*.059,.072,.597,.035,.076,slate,M.METAL)
 for(let side of [-1,1]){
  let q=f.sub(side*W/2,-D/2,-side*pi/2)
  for(let [x,y,w,h,style]of side===1?[
   [-3.233,1.526,.974,1.667,0],[-.928,1.937,.79,1.208,3],[1.948,1.537,.912,1.621,0],[3.108,1.537,.916,1.62,0],
   [-2.691,3.67,.879,1.343,0],[2.816,3.968,.757,1.036,1]]:[
   [-3.071,1.579,.91,1.516,0],[-1.676,1.964,.848,1.093,3],[1.823,1.558,.901,1.606,0],[2.901,1.558,.893,1.606,0],
   [-2.321,3.744,.833,1.282,0],[2.549,3.676,.894,1.346,0]])sash(q,x,y,w,h,l,.052,casing,style)
  if(l)for(let x of [-3.467,2.147]){
   q.front(x,.473,.067,.453,.227,slate)
   for(let j=-1;j<=1;j++)q.box(x,.477+j*.049,.077,.453,.024,.027,drip,M.METAL)
  }
  if(l)trace(q,[[4.661,5.196,.524],[4.661,4.986,.477],[4.661,4.891,.082],[4.661,.477,.084],[4.661,.326,.293]],.044,drip)
 }
 sash(rear,-2.533,1.554,1.018,1.622,l)
 sash(rear,-2.629,4.021,.884,1.681,l)
 const bay=f.sub(-2.449,-12.441,pi)
 bay.box(0,2.74,-1.348,4.953,5.409,2.695,siding,M.CLAP)
 bay.box(0,.361,-1.364,5.014,.634,2.749,plinth,M.STONE)
 attic(bay,4.953,5.41,7.013,siding,l)
 gabled(bay,4.953,4.588,5.41,7.013,l,shingle,.344,.127)
 sash(bay,-1.142,1.617,.827,1.483,l)
 sash(bay,-.014,4.314,.712,1.179,l)
 let d=bay.sub(1.179,.038,0,.458)
 door(d,0,0,.874,2.298,bone,l,'',false,M.BLINDS)
 for(let i=0;i<3;i++)bay.box(1.137,.174+.064*i,1.028-i*.339,1.282,.237+.17*i,.367,cement,M.CONCRETE)
 bay.beam([1.16,3.043,.026],[1.16,2.822,1.173],.125,2.171,weathered,M.SHAKE)
 for(let s of [-1,1])bay.box(1.16+s*.85,1.521,1.074,.104,2.624,.106,oldWhite,M.PLANK)
 if(l){
  let u=f.sub(west-.053,-8.702,pi/2)
  u.box(0,1.446,.133,.527,.784,.207,drip,M.METAL)
  u.pipe([0,1.876,.111],[0,4.741,.121],.033,ironwork,M.METAL)
  u.pole(.361,.155,.226,.972,.047,drip,M.METAL)
  u.disk(.039,1.516,.257,.103,.103,ironwork,M.METAL)
 }
}
function fence(q,w,h,l,c,open){
 const count=ceil(w/.225),p=ceil(w/2.09)
 if(!open)q.box(0,h/2+.179,0,w,h,.081,c,M.PLANK)
 if(open||l)for(let j=0;j<count;j++){
  let x=w*((j+.5)/count-.5)
  q.box(x,h*.516+.161,.025,open?.116:.181,h,.071,tint(c,1+.073*sin(j*2.894)),M.PLANK)
 }
 for(let i=0;i<=p;i++)q.box(w*(i/p-.5),h*.5+.097,-.046,.121,h+.22,.119,tint(c,.883),M.PLANK)
 for(let y of [.282,h+.117])q.box(0,y,-.016,w+.044,.086,.094,tint(c,.815),M.PLANK)
}
function yard(v,l){
 approach.draw(v.b)
 sidePath.draw(v.b)
 const r=rng(23875)
 const t=trees[0]
 gardenTree(v,t[0],t[1],5.571,1.971,0xc68343,3341,l,0,true)
 for(let [x,z,rad]of trees){
  v.pole(x,z,.109,.023,rad*.749,0x79674e,M.SOIL,rad*.786,13)
  for(let j=0;j<12;j++){
   let a=r()*pi*2,dx=cos(a)*rad*.691,dz=sin(a)*rad*.691
   tuft(v,x+dx,.131,z+dz,.277,r.b(.107,.318),0x817640,r)
  }
 }
 if(l){
  for(let j=0;j<4;j++)v.flat(63.615,.184,-84.039-j*1.394,1.299,.022,plinth,M.CONCRETE)
  for(let j=0;j<20;j++)v.flat(74.213,.173,-83.537-j*1.847,1.462,.022,plinth,M.CONCRETE)
 }
 let p=v.sub(...signPost)
 p.pole(0,0,.137,2.273,.032,drip,M.METAL)
 p.box(0,2.141,.044,.362,.574,.023,bone,M.METAL)
 if(l){
  sign(p,0,2.312,.065,.323,.123,'NO',0xa53c35,'Sans',742)
  sign(p,0,2.206,.065,.331,.08,'PARKING',0xa53c35,'Sans',681)
  sign(p,0,2.079,.065,.329,.068,'THIS SIDE',0x9b4437,'Sans',561)
  p.front(0,1.963,.062,.297,.014,0xa33937)
 }
 for(let i=0;i<2;i++)visit(v,i?wallEast:wallWest,(q,w,j)=>fence(q,w,!i&&j===0?.854:1.893,l,i?0x785c47:j===0?0xbdad98:oldWhite,!i&&j===0),true)
 fence(v.sub(...gate),6.032,1.982,l,0x695348,false)
 for(let x of [59.276,60.162,62.593,66.927,67.854]){
  let z=x<62?-89.725:x<64?-89.638:-91.294
  bush(v,x,.135,z,.396,r.b(.287,.463),0x716e36,r,l)
 }
 // Narrow clipped privet at the end of the walk.
 for(let j=0;j<10;j++){
  let z=-85.09-j*.714
  bush(v,72.657,.118,z,.521,r.b(.734,.956),0x677536,r,l,j===6?0xe0cdbf:0)
 }
}
function barn(b,r,l){
 let p=village(b).sub(68.969,-112.904,.0411)
 p.box(0,1.736,-3.537,5.502,3.312,7.034,board,M.PLANK)
 p.box(0,.222,-3.531,5.607,.296,7.104,gravel,M.CONCRETE)
 attic(p,5.502,3.317,4.956,board,l)
 attic(p.sub(0,-7.044,pi),5.501,3.37,4.956,board,l)
 gabled(p,5.5,7.061,3.343,4.962,l,0x766958,.239,.183)
 let left=p.sub(-2.763,-3.513,pi/2)
 for(let x of [-1.775,1.873])sash(left,x,1.256,.825,.823,l,.037,oldWhite)
 sash(p.sub(0,-7.069,pi),.041,1.534,1.046,.899,l,.04,oldWhite)
 for(let s of [-1,1]){
  let d=p.sub(s*.884,.085)
  d.box(0,1.353,0,1.744,2.284,.118,oldWhite,M.PLANK)
  for(let x of [-.779,.75])d.box(x,1.377,.084,.136,2.231,.076,oldWhite,M.PLANK)
  d.beam([-s*.739,.366,.083],[s*.702,2.264,.083],.184,.051,weathered,M.PLANK)
  for(let y of [.366,2.377])d.box(0,y,.093,1.537,.122,.091,weathered,M.PLANK)
  if(l){
   for(let j=-4;j<=4;j++)d.front(j*.158,1.352,.068,.016,2.104,tint(knot,1.047))
   for(let t of [-1,1]){
    d.box(t*.593,2.483,.088,.057,.483,.096,knot,M.METAL)
    d.disk(t*.593,2.631,.161,.095,.094,ironwork,M.METAL)
    d.disk(t*.593,2.63,.166,.033,.036,drip,M.METAL)
   }
   d.pipe([-s*.68,.989,.148],[-s*.68,1.271,.148],.034,ironwork,M.METAL)
  }
  for(let k=0;k<9;k++)p.box(s*2.792,3.158,-.1-k*.878,.665,.089,.057,knot,M.PLANK)
 }
 p.box(0,2.658,.146,5.253,.064,.087,ironwork,M.METAL)
 p.box(.042,3.456,.076,1.419,1.185,.132,knot,M.PLANK)
 p.box(.042,3.454,.107,1.236,1.089,.105,oldWhite,M.PLANK)
 p.beam([-.539,2.956,.167],[.573,3.883,.167],.114,.047,weathered,M.PLANK)
 // The aerial shows a torn patch in the temporary blue wrapping. Make
 // irregular strips and expose the midsection of the old shingle roof.
 let rnd=rng(51588)
 for(let s of [-1,1]){
  for(let j=0;j<16;j++){
   let z=.197-j*.477
   const end=j<3||j>12?3.159:rnd.b(.117,.539)+abs(j-6)*.137
   let h=rnd.b(5.107,5.149),c=tint(tarp,rnd.b(.933,1.11))
   p.beam([0,h,z],[s*end,h-end*.588,z],.043,.482,c,M.FABRIC)
   if(end<3)p.beam([s*1.987,h-1.167,z],[s*3.181,h-1.87,z],.039,.495,c,M.FABRIC)
   p.box(s*3.171,2.948,z,.041,rnd.b(.464,1.071),.493,c,M.FABRIC)
  }
  if(l)for(let j=0;j<5;j++)p.pipe([s*3.163,2.781,-1.694*j],[s*2.801,.226,-1.713*j],.014,0xd9c3a2,M.PLANK)
 }
}
export const greerProperty={
 51601(b,r,l){
  const f=home(b)
  mainRooms(f,l)
  porch(f,l)
  yard(village(b),l)
 },
 51588:barn
}

