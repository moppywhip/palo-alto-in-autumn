// The Village wraps around the redwood here. Tile, copper liners,
// rafters and the weatherboard soffit all stop at the same well.
import {M,pi,sin,cos,tint,rng,round,max,ceil} from './palette.js'
import {down} from './mesh.js'
import {village,arcadeGrade,redwoodWell} from './villagePlan.js'
import {sign,pic,textFit} from './atlas.js'
import {entry,gotts,face} from './villageRoadsidePlan.js'

const shell=0xeee7d7,milk=0xf9f7ec,ash=0xd9cdb8,clay=0xb86b4d,oak=0x705345,
      umber=0x574436,oxide=0x483e34,iron=0x35312d,trim=0xb92319,steel=0xb1b1a7
const line=86.486,eave=line+.296,high=76.655,low=69.306
const postX=[60.453,63.658,67.856,71.701,75.598,79.44,81.798,86.356,89.758]
export const arcadePosts=[...postX.map(x=>[x,line,.151]),[54.064,73.177,.134],[55.747,76.801,.134],[57.437,80.503,.134],[59.126,84.176,.134]]
const [tx,tz]=redwoodWell,L=tx-1.457,R=tx+1.319,A=tz-1.338,B=tz+1.459
const height=z=>3.104+(eave-z)*.1093
const edgeAt=z=>53.307+(z-72.249)*26.06/56.54
const glyphs={
 G:['011110','110011','110000','110111','110011','110011','011110'],
 O:['011110','110011','110011','110011','110011','110011','011110'],
 T:['111111','111111','001100','001100','001100','001100','001100'],
 S:['011111','110000','110000','011110','000011','000011','111110'],
 R:['111110','110011','110011','111110','110110','110011','110011'],
 A:['011110','110011','110011','110011','111111','110011','110011'],
 D:['111110','110011','110011','110011','110011','110011','111110'],
 I:['1111','0110','0110','0110','0110','0110','1111'],
 E:['111111','110000','110000','111110','110000','110000','111111']
}
function roadsideWord(){
 return pic('roadside-65',1042,149,(c,w,h)=>{
  c.fillStyle='#fffae5';c.fillRect(0,0,w,h)
  c.strokeStyle='#bc2e23';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10)
  // Square bowls with rounded outside corners, a narrow middle I
  // and a small raised apostrophe set close to the second T.
  c.fillStyle='#292422'
  const text='GOTT’S ROADSIDE',cw=a=>a===' '?3.1:a==='’'?2.5:glyphs[a][0].length+1.46
  const F=(w-46)/[...text].reduce((p,a)=>p+cw(a),0)
  c.save();c.translate(27,23);c.scale(F,14.89)
  for(const a of text){
   if(a==='’'){
    c.beginPath();c.moveTo(-.76,0);c.lineTo(1.35,0);c.lineTo(1.35,1.44)
    c.lineTo(-.19,2.73);c.lineTo(-.74,2.47);c.lineTo(-.26,1.47);c.lineTo(-.76,1.47);c.fill()
   }else if(a!==' '){
    for(const [j,row]of glyphs[a].entries()){
     const last=glyphs[a][j-1]||'',next=glyphs[a][j+1]||''
     const p=i=>row[i]==='1'
     for(let i=0;i<row.length;i++)if(p(i)){
      c.fillRect(i-.04,j-.028,1.078,1.056)
     }
     for(let i=0;i<row.length;i++)if(!p(i)&&((p(i+1)&&i===0)||(p(i-1)&&i===row.length-1))){
      let top=next[i]==='1'
      if(!top&&last[i]!=='1')continue
      c.beginPath();c.moveTo(i===0?1:i,top?0+j:1+j)
      c.lineTo(i===0?1:i,top?1+j:j)
      c.lineTo(i===0?0:i+1,top?1+j:j)
      c.quadraticCurveTo(i===0?0:i+1,top?j:j+1,i===0?1:i,top?j:j+1);c.fill()
     }
    }
   }
   c.translate(cw(a),0)
  }
  c.restore()
 })
}
export function litWord(f,x,y,z,w,l){
 const H=w*.143
 f.box(x,y,z,w+.073,H+.071,.151,oxide,M.METAL)
 f.box(x,y,z+.064,w+.028,H+.023,.068,trim,M.METAL)
 f.front(x,y,z+.102,w,H,0xffeed7,M.LIT,roadsideWord())
 if(!l)return
 for(const k of [-1,1]){
  f.box(x+k*w*.314,y+.063,z-.137,.059,H+.086,.212,iron,M.METAL)
  if(l===2)for(const q of [-1,1])f.disk(x+k*(w*.5+.015),y+q*(H*.5-.027),z+.1,.009,.009,steel,M.METAL,6)
 }
}
function cover(f,x,X,z,Z,l,r){
 const lo=height(Z),hi=height(z),n=round((X-x)/.198)
 f.b.quad(f.p(x,lo,Z),f.p(X,lo,Z),f.p(X,hi,z),f.p(x,hi,z),clay,M.TILE)
 f.b.quad(f.p(x,lo-.151,Z),f.p(x,hi-.151,z),f.p(X,hi-.151,z),f.p(X,lo-.151,Z),milk,M.PLANK,down)
 if(!l)return
 for(let i=0;i<n;i++){
  const t=x+(X-x)*(i+.5)/n,c=tint(clay,r.b(.773,1.168))
  f.pipe([t,lo+.004,Z+.008],[t,hi+.006,z],.084,c,M.TILE,.071,l===2?8:5,false)
  if(Z===eave){
   f.pipe([t,lo+.004,Z+.008],[t,lo+.004,Z+.023],.081,c,M.TILE,.081,7)
   f.pipe([t,lo+.003,Z+.025],[t,lo+.003,Z+.027],.062,umber,M.STUCCO,.062,7)
  }
 }
 if(l===2){
  for(let s=z+.311;s<Z;s+=.353)f.box((x+X)*.5,height(s)+.009,s,X-x,.046,.039,tint(clay,.83),M.TILE)
  for(let j=1;j<=ceil((Z-z)/.163);j++){
   const u=(Z-z)/ceil((Z-z)/.163),p=z+(j-.5)*u
   f.box((x+X)*.5,height(p)-.166,p,X-x,.018,u-.007,tint(shell,r.b(.905,1.075)),M.PLANK,47)
  }
 }
}
function diagonal(f,l){
 // The rake at the angle of Valley Way is cut on the bias.
 const x=edgeAt(eave),z0=72.249,run=eave
 const p=[[53.307,z0],[x,run],[x,high],[61.89,high],[61.89,low],[59.695,low]]
 const q=(v,low)=>f.p(v[0],height(v[1])+low,v[1])
 const tri=(i,j,k)=>{f.b.tri(q(p[i],0),q(p[j],0),q(p[k],0),clay,M.TILE);f.b.tri(q(p[i],-.156),q(p[k],-.156),q(p[j],-.156),shell,M.PLANK)}
 tri(0,1,2);tri(0,2,5);tri(5,2,3);tri(3,4,5)
 const t=(Z,d)=>[edgeAt(Z)+.044,height(Z)+d,Z]
 f.beam(t(z0,-.114),t(eave,-.114),.241,.187,ash,M.PLANK)
 f.beam(t(z0,-.292),t(eave,-.292),.245,.199,milk,M.PLANK)
 if(!l)return
 for(let z=z0+.18;z<eave;z+=.363){
  const u=z<high?61.89:x
  f.beam(t(z,-.196),[u,height(z)-.19,z],.122,.079,milk,M.PLANK)
  f.pipe(t(z,.017),[u,height(z)+.025,z],.071,clay,M.TILE,.061,5)
 }
}
function upper(f,l,r){
 const x=61.89,X=gotts.hi,w=X-x,m=(x+X)*.5
 f.box(m,4.668,high-.022,w,1.394,.151,oak,M.PLANK)
 f.box(m,4.231,low+.064,w,1.827,.117,umber,M.PLANK)
 for(const a of [x,X]){
  f.box(a,4.27,(high+low)*.5,.122,1.86,high-low,oak,M.PLANK)
 }
 f.box(m,5.292,high+.029,w+.146,.176,.223,oxide,M.PLANK)
 f.b.quad(f.p(x,5.361,high+.117),f.p(X,5.361,high+.117),f.p(X,5.637,low-.121),f.p(x,5.637,low-.121),clay,M.TILE)
 f.box(m,5.537,low-.043,w,.189,.174,umber,M.PLANK)
 if(l){
  for(let j=x+.138;j<X;j+=.219){
   f.pipe([j,5.366,high+.161],[j,5.655,low-.084],.089,tint(clay,r.b(.811,1.143)),M.TILE,.079,l===2?8:5)
   f.box(j,4.751,high+.071,.047,1.178,.047,tint(oak,r.b(.788,1.157)),M.PLANK)
  }
  for(let j of [65.181,84.756]){
   f.box(j,4.725,high+.092,1.68,.759,.086,oxide,M.METAL)
   // Fold the louvres down over one another. Flat, spaced bars expose
   // the back panel and turn into moving stripes from El Camino.
   for(const s of [-1,1])f.box(j+s*.781,4.722,high+.168,.036,.686,.105,umber,M.METAL)
   for(let k=0;k<12;k++){
    const y=4.403+.053*k,t=high+.15,z=high+.218
    f.b.quad(f.p(j-.767,y,z),f.p(j+.767,y,z),f.p(j+.767,y+.062,t),f.p(j-.767,y+.062,t),
      0x968a76,M.METAL)
    if(l===2)f.front(j,y+.002,z,1.534,.005,0x726956,M.METAL)
   }
   f.box(j,4.722,high+.224,.022,.678,.016,oxide,M.METAL)
  }
 }
}

function timber(f,x,z,r,l,j){
 const y=height(z)-.301,T=y-.072-arcadeGrade
 const q=f.sub(x,z,j<postX.length?0:1.139),post=r*1.443
 q.box(0,arcadeGrade+T*.5,0,post,T,post,shell,M.PLANK,31)
 q.box(0,.372,0,post+.022,.188,post+.017,ash,M.STONE)
 q.box(0,y-.193,0,post+.095,.169,post+.059,milk,M.PLANK)
 if(!l)return
 q.box(0,.47,0,post+.029,.035,post+.023,oxide,M.METAL)
 for(let h of [.526,y-.311])for(let u of [-1,1])q.disk(u*.049,h,post*.5+.004,.012,.012,oxide,M.METAL,6)
 if(j<postX.length){
  q.box(0,y-.296,0,post+.138,.042,post+.119,ash,M.PLANK)
  q.beam([0,y-.563,-.012],[0,y+.031,-.714],.117,.138,shell,M.PLANK)
 }
}
function wire(f,x,X,z,Z,h,H){
 const n=round(Math.hypot(X-x,Z-z)/.421)
 const at=t=>[x+(X-x)*t,h+(H-h)*t-.121*4*t*(1-t),z+(Z-z)*t]
 let last=at(0)
 for(let j=1;j<=n;j++){
  const p=at(j/n)
  f.pipe(last,p,.008,iron,M.METAL,.008,4,false)
  last=p
  const [u,y,v]=p
  f.pole(u,v,y-.077,.083,.023,iron,M.METAL,.019,5)
  f.ball(u,y-.104,v,.033,0xffdf94,M.GLOW,.055,.033,5)
 }
}
export function roadsideCover(b,id,l){
 const f=village(b),x=edgeAt(eave),X=gotts.hi,r=rng(196765)
 upper(f,l,r);diagonal(f,l)
 cover(f,x,L,high,eave,l,r)
 cover(f,L,R,high,A,l,r)
 cover(f,L,R,B,eave,l,r)
 cover(f,R,X,high,eave,l,r)
 const at=(x,z,d=0)=>[x,height(z)+d,z]
 for(let u of [L,R]){
  f.beam(at(u,A,-.124),at(u,B,-.124),.344,.168,ash,M.PLANK)
  f.beam(at(u,A,.064),at(u,B,.064),.05,.196,oxide,M.METAL)
 }
 for(let z of [A,B]){
  f.box((L+R)*.5,height(z)-.146,z,R-L,.37,.139,shell,M.PLANK)
  f.box((L+R)*.5,height(z)+.048,z,R-L+.118,.059,.183,oxide,M.METAL)
 }
 const m=(x+X)*.5,w=X-x
 f.box(m,2.792,line,w,.273,.249,shell,M.PLANK)
 f.box(m,2.936,line+.061,w,.083,.323,milk,M.PLANK)
 f.box(m,3.025,eave-.062,w,.138,.111,umber,M.PLANK)
 f.box(m,3.063,eave-.001,w,.047,.041,oxide,M.METAL)
 for(const [i,[x,z,w]]of arcadePosts.entries())timber(f,x,z,w,l,i)
 for(let t=x+.214;t<X;t+=1.122){
  const split=t>L&&t<R
  f.beam(at(t,split?B:face,-.233),at(t,eave+.031,-.233),.17,.098,shell,M.PLANK)
  if(l)f.box(t,2.866,eave+.043,.109,.115,.042,ash,M.PLANK)
 }
 // Through-lit nameboard over the doors. The smaller number hangs
 // off the same beam, a bay over against the trunk.
 litWord(f,entry,2.762,line+.236,3.572,l)
 f.box(63.532,2.765,line+.145,.503,.413,.064,umber,M.PLANK)
 if(l){
  sign(f,63.529,2.774,line+.182,.346,.259,'65',milk,'Fraunces',735,1,true)
  for(let v of [-1,1])f.disk(63.532+v*.204,2.75,line+.178,.011,.011,steel,M.METAL,6)
  for(const [a,b]of [[x,63.498],[67.733,71.701],[71.701,75.598],[75.598,79.44],[79.44,81.798],[86.356,89.758]])
   wire(f,a,b,eave+.126,eave+.126,2.958,2.958)
  for(let i=0;i<4;i++){
   let z=72.4+(eave-72.4)*i/4,Z=72.4+(eave-72.4)*(i+1)/4
   wire(f,edgeAt(z)-.111,edgeAt(Z)-.111,z,Z,height(z)-.169,height(Z)-.169)
  }
  for(let X of [61.111,68.658,76.669,79.95,87.66]){
   let mark=f.sub(X,84.367,pi/2)
   mark.box(0,3.069,0,1.127,.074,.112,shell,M.METAL)
   mark.box(0,3.029,0,1.057,.021,.077,0xffedc3,M.GLOW)
  }
 }
}
