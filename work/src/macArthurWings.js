// Paired gable ends. Mullions follow the left end in the 2011 NoeHill
// photograph. A flat-roofed set of service rooms wraps the rear corners.
import {M,pi,abs,min,max,round,tint,rng} from './palette.js'
import {post,cream,white,brown,batten,seam,iron,brass,glass,pendant,sash,field,cherry} from './macArthurMillwork.js'
import {macFloor,tip,wall,wing,hall,front,back} from './macArthurPlan.js'
import {sign} from './atlas.js'
const cap=0xc6b6a0,leftWing=-15.843,rightWing=-13.176
const near=4.382,half=(wall-hall)/2,mid=(wall+hall)/2
const panelBottom=.647,eaves=4.075,belt=3.481
function foot(f,w,l,grate=false){
 f.box(0,.336,-.093,w,.537,.194,0x84614f,M.PLANK)
 f.box(0,.62,-.037,w,.163,.247,post)
 if(l){
  f.box(0,.524,.023,w,.022,.087,0x674635)
  f.box(0,.683,.085,w,.033,.041,white)
  if(grate)for(let i=1;i<Math.ceil(w/4);i++){
   const x=(i/Math.ceil(w/4)-.5)*w
   f.box(x,.366,.022,.629,.158,.022,seam,M.METAL)
   for(let y of [.317,.349,.381,.413])f.box(x,y,.036,.591,.016,.014,iron)
  }
 }
 f.box(0,belt,-.022,w+.057,.182,.239,post)
 for(let d of [-1,1])f.box(d*(w/2-.047),2.276,.008,.161,3.371,.158,post)
}
function gable(f,l,rear=false){
 const windows=[[-2.38,.676,macFloor,3.256],[0,1.374,macFloor,3.256],[2.38,.676,macFloor,3.256]]
 field(f,-half,half,panelBottom,belt,windows,l)
 foot(f,half*2,l)
 for(let p of windows)sash(f,...p,l,p[0]===0?4:2,4,.621)
 for(let s of [-1,1])pendant(f,s*1.384,2.556,.041,l)
 const w=1.538,H=5.596,B=4.103,h=u=>H-abs(u)*.34
 field(f,-half,half,belt+.023,B,[],l,0x8a6458)
 // The square opening above the centre casement interrupts the attic.
 const a=w*.5,d=.036
 for(let s of [-1,1]){
  const p=[f.p(s*half,B,0),f.p(s*a,B,0),f.p(s*a,h(a),0)]
  if(s===1)p.reverse()
  f.b.tri(...p,0x8b6559,M.PLANK,[-f.v,0,f.u])
  f.b.quad(f.p(s*a,h(a),-.039),f.p(s*half,h(half),-.039),f.p(s*half,B,-.039),f.p(s*a,B,-.039),0x674638,M.PLANK,[f.v,0,-f.u])
  const count=round((half-a)/.291)
  for(let i=1;i<=count;i++){
   const x=a+(half-a)*i/count
   const y=h(x)-.018
   if(y>B)f.box(s*x,(y+B)*.5,.016,.036,y-B+.027,.038,batten,M.PLANK)
  }
  f.beam([0,H-.011,.123],[s*(half+.151),h(half+.151)-.011,.123],.119,.152,batten,M.PLANK)
 }
 f.box(0,4.204,-.057,w,.215,.118,brown,M.PLANK)
 f.box(0,5.224,-.062,w,.147,.124,brown,M.PLANK)
 f.b.tri(f.p(-a,5.281,.002),f.p(a,5.281,.002),f.p(0,H,.002),brown,M.PLANK)
 sash(f,0,w,4.274,5.173,l,4,2)
 f.front(0,4.721,-.142,w,.931,0x3f3430)
 if(l){
  for(let i=-5;i<=5;i++)f.box(.746*i,3.783,.014,.036,.379,.033,brown)
  for(let s of [-1,1])f.beam([.705*s,5.28,.06],[.705*s,5.28,.95],.118,.094,batten,M.PLANK)
 }
}
function side(f,w,l,prep){
 const n=prep?9:10,gap=(w-1.224)/n,windows=[]
 for(let i=0;i<n;i++){
  if(prep&&(i===1||i===2))continue
  windows.push([(i-(n-1)/2)*gap,1.238,1.964,3.212])
 }
 field(f,-w/2,w/2,panelBottom,eaves,windows,l)
 foot(f,w,l,true)
 for(let p of windows)sash(f,...p,l,4,3,0,0x84ff48)
 if(!l)return
 for(let s of [-1,1]){
  const q=f.sub(s*(w/2-.223),0)
  q.pipe([0,3.828,.766],[0,3.514,.147],.042,cream,M.METAL,.042,6)
  q.pole(0,.147,.239,3.289,.042,cream,M.METAL,.042,6)
  q.pipe([0,.257,.147],[0,.185,.382],.047,0xc9b795,M.METAL,.039,7)
  for(let y of [.471,1.899,3.115])q.box(0,y,.135,.103,.031,.141,iron)
  if(s<0){
   q.ball(.04,3.734,.163,.113,iron,M.METAL,.125,.118,7)
   q.ball(.04,3.731,.248,.092,0xffe09c,M.GLOW,.091,.046,7)
  }
 }
 f.pipe([-w/2,3.912,.792],[w/2,3.912,.792],.059,brown,M.METAL,.061,8)
 if(prep){
  for(let i=1;i<=2;i++)grille(f,(i-(n-1)/2)*gap,2.814,1.582,.749,l)
 }
}
function grille(f,x,y,w,h,l){
 f.box(x,y,.054,w,h,.08,seam,M.METAL)
 for(let d of [-1,1])f.box(x+w*.5*d,y,.093,.087,h+.068,.103,cream)
 for(let i=0;i<(l?14:5);i++)f.box(x,y+h*((i+.5)/(l?14:5)-.5),.116,w-.012,.023,.091,0xbca993,M.METAL)
}
function chambers(f,w,d,l,prep){
 // Private dining and prep areas are visible through the deep-set
 // lights. The side rooms have no public route from the main hall.
 f.box(0,.688,0,w-.272,.173,d-.264,0x805237,M.PLANK)
 f.box(0,3.63,0,w-.267,.071,d-.269,0xb6a58b,M.PLANK)
 if(!l)return
 const R=rng(prep?271:919)
 for(let j=-3;j<=3;j+=3){
  f.box(0,2.159,j+.17,w-.211,2.847,.108,0x91816b,M.PLANK)
 }
 for(let i=-3;i<=3;i++){
  const z=d*i/8
  f.pole(0,z,3.149,.442,.017,iron)
  f.ball(0,3.018,z,.156,0xffdc95,M.GLOW,.156,.156,7)
  for(let s of [-1,1]){
   const q=f.sub(s*2.311,z+.101)
   q.pole(0,0,.787,.661,.097,iron,M.METAL,.104,6)
   q.pole(0,0,1.432,.119,.814,post,M.FABRIC,.765,12)
   q.pole(0,0,1.575,.151,.068,brass,M.METAL,.076,7)
   for(let a of [0,pi*.6,pi,pi*1.6]){
    const g=q.sub(0,0,a+R.b(-.14,.142)).sub(0,.832)
    g.box(0,1.237,0,.448,.087,.426,cherry,M.PLANK)
    g.box(0,1.406,.177,.48,.552,.043,0x583323,M.PLANK)
   }
  }
 }
}
function leanTo(f,w,d,h,l,n){
 f.box(0,h/2,0,w,h,d,brown,M.PLANK)
 f.box(0,h+.03,0,w+.223,.14,d+.203,0xb1a592,M.GRAVEL)
 f.box(0,h+.089,0,w+.318,.104,d+.299,cap,M.METAL)
 for(let s of [-1,1])for(let [u,v,a,p]of [[s*w/2,0,-s*pi/2,d],[0,s*d/2,s>0?0:pi,w]]){
  const q=f.sub(u,v,a)
  q.box(0,h-.146,.048,p,.193,.126,cream)
  q.box(0,.574,.032,p,.096,.084,cream)
  if(l){
   const m=round(p/.308)
   for(let j=1;j<m;j++)q.box(p*(j/m-.5),h*.5,.021,.039,h-.266,.041,batten,M.PLANK)
   for(let d of [-1,1])q.box(d*(p*.5-.034),h*.5,.025,.13,h-.173,.116,cream)
  }
 }
 const doors=f.sub(0,-d*.5,pi)
 if(n===0){
  grille(doors,w*.23,2.76,2.149,1.033,l)
  for(let u of [-w*.206-.509,-w*.206+.509]){
   doors.box(u,1.329,.072,1.008,2.311,.123,0x6c5444,M.PLANK)
   doors.box(u-.341,1.353,.172,.043,.32,.052,iron,M.METAL)
   doors.box(u,2.017,.139,.534,.635,.028,0x415252,M.GLASS)
   doors.box(u,2.545,.116,1.024,.148,.186,cream)
  }
  if(l)sign(doors,-w*.206-.509,1.423,.142,.387,.103,'SERVICE',post,'Narrow',600,2)
 }else grille(doors,0,2.264,w*.641,1.143,l)
}
export function wings(q,l){
 for(let d of [-1,1]){
  const a=d<0?leftWing:rightWing,L=tip-a,C=(tip+a)/2
  gable(q.sub(d*mid,tip),l)
  if(d<0)gable(q.sub(d*mid,a,pi),l,true)
  else{
   const end=q.sub(d*mid,a,pi)
   field(end,-half,half,.352,4.086,[],l)
   foot(end,half*2,l)
   end.b.tri(end.p(-half,4.056,0),end.p(half,4.056,0),end.p(0,5.596,0),brown,M.PLANK)
   grille(end,0,4.714,1.317,.617,l)
  }
  side(q.sub(d*wall,C,-d*pi/2),L,l,d>0)
  const returns=q.sub(d*hall,C,d*pi/2),U=(tip+front)*.5
  const opening=[d*(U-C),.882,macFloor,3.228]
  const bays=[opening]
  if(d<0)for(let z of [-13.544,-10.091])bays.push([d*(z-C),1.614,macFloor,3.207])
  bays.sort((a,b)=>a[0]-b[0])
  field(returns,-L/2,L/2,panelBottom,4.198,bays,l,batten,0xe3d6bf)
  foot(returns,L,l)
  for(let p of bays)sash(returns,...p,l,p[1]>1?4:2,4,.622)
  chambers(q.sub(d*mid,C),2*half,L,l,d>0)
 }
 leanTo(q.sub(-18.281,-20.446),9.411,7.91,4.189,l,0)
 leanTo(q.sub(15.962,-14.837),9.401,3.402,3.681,l,1)
 leanTo(q.sub(14.382,-19.055),2.901,5.021,3.549,l,2)
 leanTo(q.sub(9.584,-16.661),4.712,9.495,3.311,l,2)
}

