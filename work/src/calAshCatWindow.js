// The pale wooden exercise wheel stands in the street window. A strip
// of dark felt runs along the inside of the drum between two ply rims.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {kitten} from './calAshKittens.js'

const maple=0xe4bd88,pale=0xf5d39d,lacquer=0xcea36f,carpet=0x656465
const ivory=0xf4e8d4,wheat=0xc9aa7c
const ground=.558,drum=.611,sill=.124,axle=sill+drum
function wheel(q,l){
 const n=l===2?40:18,h=.191
 const p=(j,r,d)=>q.p(r*cos(TAU*j/n),axle+r*sin(TAU*j/n),d)
 for(let i=0;i<n;i++){
  const a=drum,b=drum+.057
  q.b.quad(p(i,a,-h),p(i,a,h),p(i+1,a,h),p(i+1,a,-h),carpet,M.FABRIC)
  q.b.quad(p(i,b,h),p(i,b,-h),p(i+1,b,-h),p(i+1,b,h),tint(maple,i%2?.993:1.052),M.MAPLE)
  for(let s of [-1,1]){
   const k=h*s,r=b+.017,i0=i+(s<0),i1=i+(s>0)
   q.b.quad(p(i0,a,k),p(i0,r,k),p(i1,r,k),p(i1,a,k),pale,M.MAPLE)
  }
 }
 q.box(0,.047,0,1.245,.095,.459,lacquer,M.MAPLE,31)
 for(let s of [-1,1]){
  const x=s*.397
  q.box(x,.107,0,.135,.143,.452,maple,M.MAPLE,31)
  for(let d of [-.213,.213]){
   const point=(a,y)=>q.p(a*s,y,d)
   q.b.quad(point(.017,.015),point(.643,.02),point(.554,.321),point(.407,.328),maple,M.MAPLE)
   q.disk(x,.181,d*1.042,.023,.023,0x957951,M.METAL,7)
  }
 }
 q.box(0,.049,-.205,1.183,.096,.038,maple,M.MAPLE,31)
}
export function basket(p,l,w=.212,h=.114,c=wheat){
 const n=l===2?14:8
 p.pole(0,0,0,h,w*.747,c,M.FABRIC,w,n,'start')
 p.pole(0,0,h*.39,h*.613,w*.736,0xe4cdad,M.FABRIC,w*.927,n,false)
 p.pole(0,0,h*.608,h*.112,w*.921,ivory,M.FABRIC,w*.929,n,'end')
 if(l===2)for(let i=0;i<4;i++){
  const t=i/3
  p.pole(0,0,.014+h*.269*i,.014,w*(.827+t*.193),tint(c,1.139),M.FABRIC,w*(.84+t*.197),n,false)
 }
}
export function sisal(f,l,x,z,y,h,r=.067){
 f.pole(x,z,y,h,r,wheat,M.FABRIC,r,l===2?9:6,false)
 if(l===2)for(let j=.033;j<h-.016;j+=.052)
  f.pole(x,z,y+j,.009,r+.0021,lacquer,M.FABRIC,r+.0026,7,false)
}
function perch(f,l){
 f.box(0,.033,0,.698,.066,.698,ivory,M.FABRIC,31)
 sisal(f,l,.036,.014,.067,1.054)
 f.pole(.036,.014,1.113,.069,.303,maple,M.MAPLE,.326,12,'end')
 f.pole(.036,.014,1.181,.033,.313,ivory,M.FABRIC,.312,12,'end')
 f.pipe([.013,.465,.009],[.176,.583,-.237],.035,maple,M.MAPLE,.035,7,false)
 basket(f.sub(.236,-.311,0,.549),l,.239,.193)
 if(l===2){
  f.pole(-.19,.116,.783,.372,.005,maple,M.FABRIC,.004,4,false)
  f.ball(-.19,.728,.116,.058,0xedbe8f,M.FUR,.062,.061,6)
 }
}
export function catWindow(f,l){
 const q=f.sub(0,0,0,ground)
 wheel(q.sub(-2.323,-1.143),l)
 perch(q.sub(-.683,-1.139),l)
 kitten(q.sub(-2.349,-1.183,-pi/2,sill+.007),l,{id:0,coat:'blue',pose:'walk',yaw:.426,pitch:.178,scale:1.039})
 kitten(q.sub(-2.111,-.632,-1.332),l,{id:1,coat:'ginger',pose:'loaf',yaw:.632,pitch:.476,scale:1.096})
 kitten(q.sub(-3.104,-1.826,pi-.764),l,{id:2,coat:'domino',pose:'stand',yaw:.317,pitch:.264,roll:.085,scale:.936})
 kitten(q.sub(-1.452,-2.647,pi-.151),l,{id:3,coat:'snow',pose:'reach',pitch:.299,yaw:.066,scale:1.049})
 kitten(q.sub(-.679,-1.137,-.362,1.215),l,{id:4,coat:'apricot',pose:'sit',pitch:.21,yaw:.179,roll:-.127,scale:1.012})
 kitten(q.sub(-.138,-2.107,-2.197),l,{id:5,coat:'ginger',pose:'stretch',pitch:.147,yaw:.463,scale:.917})
}
