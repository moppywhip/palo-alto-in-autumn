// The entrance canopy of 410 has two pairs of posts. The timber infill,
// fluted bases, open scrolls and gable are independent of the main hip.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const bronze=0x806340,edge=0xa7885e,light=0xbba078,groove=0x5f4b34
const mahogany=0x613823,wood=0x815132,dark=0x392b20,black=0x332c25
const peak=4.649
const eave=x=>peak-.359*Math.abs(x)
const center=4.278

export function lattice(q,l,x,w,y,Y,n=4,rows=3,depth=.067,c=0x486061){
 const h=Y-y,m=(y+Y)/2
 q.front(x,m,depth,w,h,black,M.METAL)
 q.front(x,m,depth+.009,w-.093,h-.088,c,M.WINDOW)
 if(l){
  for(let j=1;j<n;j++)q.box(x+w*(j/n-.5),m,depth+.034,.027,h-.058,.042,0x4c4235,M.METAL)
  for(let j=1;j<rows;j++)q.box(x,y+j*h/rows,depth+.046,w-.074,.029,.045,0x4d4336,M.METAL)
  for(let s of [-1,1])q.box(x+s*(w*.5-.029),m,depth+.036,.044,h-.011,.061,0x524737,M.METAL)
 }else{
  q.front(x,m,depth+.022,.04,h-.052,black,M.METAL)
  q.front(x,m,depth+.026,w-.054,.038,black,M.METAL)
 }
}

function post(p,l){
 p.box(0,1.471,0,.474,2.598,.476,edge,M.PLANK,31)
 p.box(0,.219,0,.526,.129,.524,bronze,M.PLANK)
 p.box(0,2.213,0,.508,.093,.509,light,M.PLANK)
 p.box(0,2.749,0,.553,.102,.55,light,M.PLANK)
 p.box(0,2.964,0,.744,.153,.741,edge,M.PLANK)
 p.box(0,2.843,0,.588,.126,.58,bronze,M.PLANK)
 if(!l)return
 for(let k=0;k<4;k++){
  const q=p.sub(0,0,k*pi/2)
  q.front(0,2.487,.24,.377,.358,0x8d704b,M.PLANK)
  q.front(0,2.488,.244,.314,.303,0xaa8c66,M.PLANK)
  for(let j=0;j<5;j++){
   const x=(j-2)*.084
   q.front(x,1.219,.241,.034,1.854,groove,M.PLANK)
   q.front(x+.017,1.22,.244,.009,1.854,light,M.PLANK)
   q.box(x*1.291,2.835,.303,.069,.108,.07,light,M.PLANK)
  }
 }
}

function scroll(q,s,z,l){
 const a=[[1.723,2.98],[1.674,3.301],[1.539,3.497],[1.233,3.633],[.875,3.689],[.643,3.846]]
 const n=l?a.length:3
 for(let i=1;i<n;i++){
  const at=k=>{
   const [x,y]=a[Math.round(k*(a.length-1)/(n-1))]
   return [s*x,y,z]
  }
  const [x,y]=at(i-1),[X,Y]=at(i)
  const point=(u,v,t,k)=>q.p(u+s*k*.061,v+k*.079,z+t*.079)
  for(let j of [-1,1]){
   q.b.quad(point(x,y,j,s*j),point(X,Y,j,s*j),point(X,Y,j,-s*j),point(x,y,j,-s*j),edge,M.PLANK)
   q.b.quad(point(x,y,-s*j,j),point(X,Y,-s*j,j),point(X,Y,s*j,j),point(x,y,s*j,j),bronze,M.PLANK)
  }
 }
 if(l){
  q.pipe([.766*s,3.756,z-.092],[.766*s,3.756,z+.091],.126,light,M.PLANK,.123,9)
  q.disk(.766*s,3.756,z+.096,.063,.065,groove,M.PLANK,10)
 }
}

function gable(q,l){
 for(let s of [-1,1]){
  const roof=[0,-.023,s*2.914,-.023,s*2.914,2.242,0,2.242]
  const h=x=>peak-s*.359*x
  facet(q,roof,h,0x74685a,M.SLATE,.147,groove)
  const edgePath=[s*2.914,-.017,s*2.914,2.242,0,2.242]
  for(let j=0;j<4;j+=2){
   const x=edgePath[j],z=edgePath[j+1],X=edgePath[j+2],Z=edgePath[j+3]
   q.b.quad(q.p(x,h(x)-.151,z),q.p(X,h(X)-.151,Z),q.p(X,h(X),Z),q.p(x,h(x),z),bronze,M.PLANK)
  }
  q.beam([s*.002,peak-.181,2.221],[s*2.962,eave(2.962)-.18,2.221],.163,.173,light,M.PLANK)
  q.beam([s*.001,peak-.337,2.078],[s*2.89,eave(2.89)-.337,2.078],.117,.126,edge,M.PLANK)
  q.box(s*1.741,3.144,1.05,.297,.269,2.147,bronze,M.PLANK)
  scroll(q,s,1.811,l)
  if(!l)continue
  scroll(q,s,1.487,l)
  for(let j=1;j<=14;j++){
   const x=s*(.045+.194*j)
   q.box(x,eave(x)-.277,1.131,.097,.151,2.194,edge,M.PLANK)
  }
 }
 q.box(0,4.314,1.071,.241,.252,2.192,edge,M.PLANK)
 q.pole(0,1.271,3.668,.472,.02,black,M.METAL,.019,5)
 q.pole(0,1.271,3.477,.216,.104,0xf4d4a7,M.GLOW,.129,7)
 q.pole(0,1.271,3.662,.052,.161,black,M.METAL,.079,7)
 q.pole(0,1.271,3.435,.052,.095,black,M.METAL,.128,7)
}

function paneled(q,l,x,y,w,h){
 q.front(x,y,.126,w,h,dark,M.PLANK)
 q.front(x,y,.132,w-.031,h-.024,wood,M.PLANK)
 if(l){
  q.front(x,y,.136,w-.06,h-.057,0x482d22,M.PLANK)
  q.front(x,y,.141,w-.089,h-.084,0x75422a,M.PLANK)
  q.front(x,y-h*.5+.049,.145,w-.097,.019,0x956142,M.PLANK)
 }
}

export function timberEntry(w,l,g){
 const q=w.sub(center,0)
 for(let s of [-1,1])for(let z of [.349,1.641]){
  if(g)g.rect(q,1.741*s,z,.512,.515,.033)
  else post(q.sub(1.741*s,z),l)
 }
 if(g)return g.rect(q,-2.348,1.032,.831,1.281,.034)
 q.front(0,1.533,.055,3.281,2.821,bronze,M.PLANK)
 q.front(.009,1.381,.082,2.698,2.427,dark,M.PLANK)
 lattice(q,l,-1.003,.604,.213,2.492,2,5,.104,0x344542)
 lattice(q,l,1.008,.618,.213,2.492,2,5,.104,0x2b3736)
 q.front(0,1.364,.105,1.447,2.32,mahogany,M.PLANK)
 for(let i=0;i<4;i++)for(let j=0;j<5;j++)paneled(q,l,(i-1.5)*.341,.462+j*.447,.282,.372)
 q.box(0,1.364,.164,.035,2.322,.05,dark,M.PLANK)
 if(l)for(let s of [-1,1]){
  q.box(s*.077,1.164,.152,.073,.248,.024,groove,M.METAL)
  q.pipe([s*.079,1.071,.209],[s*.076,1.272,.21],.014,0xc0a674,M.METAL,.016,7)
  for(let h of [1.085,1.262])q.pipe([s*.076,h,.152],[s*.077,h,.21],.013,light,M.METAL,.014,6)
 }
 q.box(0,2.682,.138,3.419,.184,.235,edge,M.PLANK)
 q.box(-2.37,.736,1.091,.817,1.181,1.293,bronze,M.PLANK,31)
 q.box(-2.37,1.338,1.091,.934,.123,1.352,light,M.PLANK)
 q.front(-2.37,.798,1.743,.731,.84,0x917953,M.STUCCO)
 sign(q,-2.37,.804,1.749,.572,.271,'410',0xffefd2,'Serif',550,1)
 q.box(-2.365,1.693,.358,.841,3.126,.62,edge,M.PLANK)
 if(l){
  for(let i=-3;i<=3;i++)q.front(-2.365+i*.106,2.252,.674,.042,1.647,groove,M.PLANK)
  q.box(-1.74,1.619,1.907,.132,.176,.063,0x41392f,M.METAL)
  q.front(-1.74,1.644,1.942,.073,.018,0xc4a46b,M.METAL)
 }
 gable(q,l)
}
