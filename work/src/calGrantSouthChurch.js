// Jerusalem Baptist Church. The dark upper pyramid and short, steeply
// pitched skirt share eight hips. The lantern is visible above the trees
// from the far sidewalk and the fluted screen looks west down Ash Street.
import {M,pi,tint} from './palette.js'
import {ring,perimeter,facet,skirt} from './willowApproachCraft.js'
import {serviceDoor,site,ventilator} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {sanctuary,link,hall} from './calGrantSouthPlan.js'
import {grounds} from './calGrantSouthLawn.js'

const shell=0xf2e5d1,chalk=0xfff9e9,shadow=0xa9987e
const cx=19.282,cz=233.537
const inset=k=>sanctuary.map((n,i)=>k*n+(i%2?cz:cx)*(1-k))
const walls=inset(.935),bodyH=3.058
function band(f,k,K,y,Y,c,m){
 const a=inset(k),b=inset(K)
 for(let i=0,j=14;i<16;j=i,i+=2){
  const x=a[i],z=a[i+1],u=a[j+1]-z,v=x-a[j]
  const s=(Y-y)/((b[i]-x)*u+(b[i+1]-z)*v)
  facet(f,[x,z,a[j],a[j+1],b[j],b[j+1],b[i],b[i+1]],(X,Z)=>y+s*((X-x)*u+(Z-z)*v),c,m)
 }
}
function roof(f,l){
 const r=.925
 band(f,.932,1,bodyH,3.023,0xa28d78,M.PLANK)
 skirt(f,sanctuary,()=>3.167,.144,chalk,M.METAL)
 band(f,1,r,3.167,6.108,0x847160,M.SHAKE)
 skirt(f,inset(r+.002),()=>6.096,.133,shell,M.METAL)
 band(f,r+.002,r-.003,6.096,6.124,chalk,M.METAL)
 band(f,r-.003,.098,6.124,9.979,0x6e6156,M.ROOF)
 if(l)for(let i=0;i<16;i+=2){
  const end=(k,y)=>[inset(k)[i],y,inset(k)[i+1]]
  f.pipe(end(1,3.159),end(r,6.097),.031,0x92806e,M.METAL,.03,5)
  f.pipe(end(r-.003,6.118),end(.098,9.991),.024,0x736354,M.METAL,.022,5)
 }
 perimeter(f,inset(.098),(q)=>{
  q.sub(0,0,pi).front(0,10.011,0,q.len,.361,0x42382e,M.FLUTED_METAL)
 })
 f.b.poly([ring(f,inset(.105))],10.349,0xbeb49c,M.METAL)
 skirt(f,inset(.105),()=>10.349,.169,chalk,M.METAL)
 const p=f.sub(cx,cz)
 p.box(0,11.579,0,.081,2.488,.072,0xd9cab3,M.METAL,31)
 p.box(0,12.221,0,.071,.085,1.291,0xf2dfc6,M.METAL)
 if(l){
  p.box(0,10.389,0,.261,.111,.258,shadow,M.METAL,31)
  p.front(0,11.541,.037,.032,2.345,chalk,M.METAL)
 }
}
function lights(q,l,n,w,high){
 const h=high-.272
 q.box(0,.26+h/2,.076,w+.198,h+.096,.198,shell,M.STUCCO,29)
 q.front(0,.26+h/2,.179,w,h,0x413939,M.WINDOW)
 const step=w/n
 for(let j=0;j<n;j++){
  const x=step*(j+.5)-w*.5
  q.front(x,.669,.182,step,.801,0xcbbdab,M.METAL)
  if(l){
   q.front(x,2.106,.195,step-.041,1.988,j%3?0x534944:0x605349,M.WINDOW)
   for(let k=0;k<9;k++)q.front(x,.322+k*.085,.203,step-.043,.048,shell,M.METAL)
  }
 }
 for(let j=0;j<=n;j++){
  const x=step*j-w*.5
  q.box(x,.249+h/2,.343,.15,h+.022,.393,chalk,M.STUCCO,13)
  if(l===2)q.front(x,.252+h/2,.542,.096,h-.038,0xe9dbc5,M.STUCCO)
 }
 q.box(0,.199,.336,w+.282,.104,.632,0xd4c6ae,M.STONE,29)
 q.box(0,high+.012,.702,w+.247,.174,1.496,0xe0ccb0,M.PLANK,61)
 q.front(0,high+.021,1.454,w+.247,.168,chalk,M.METAL)
}
function octagon(f,l){
 perimeter(f,walls,(p,j)=>{
  const q=p.sub(0,0,pi),w=p.len
  q.front(0,(bodyH+.082)/2,0,w,bodyH-.082,shell,M.STUCCO)
  q.box(0,2.931,.048,w-.073,.114,.147,tint(shell,.909),M.STUCCO,45)
  if(j===6){
   lights(q,l,11,7.719,3.473)
   serviceDoor(q,l,-4.727,.156,.91,2.237,0xf4ebdc)
  }else if(j===2){
   lights(q,l,9,6.839,3.389)
  }else if(j===5||j===7){
   const side=j===7?-1:1
   if(l)q.box(side*(w/2-.137),1.541,.05,.071,2.789,.086,shadow,M.METAL,29)
  }
 })
 roof(f,l)
}

// The lower roofs step around an open planted court. A covered walk
// returns to the classroom wing below the high gable on Sheridan.
const wing=[14.642,245.395,14.646,248.487,16.946,251.901,27.061,251.901,27.061,260.778,
 33.693,260.778,33.693,244.59,28.382,244.59,26.327,241.666,24.913,245.395]
function connecting(f,l){
 const roof=link.slice(2,12).concat(28.677,261.047,link.slice(22,-2),[24.947,246.366,14.269,246.439])
 const low=[16.72,264.86,22.75,264.86,26.42,259.9,28.65,261.15,24.24,267.1,16.72,267.07]
 f.b.poly([ring(f,roof)],3.219,0xbeb3a4,M.ROOF)
 skirt(f,roof,()=>3.219,.246,shell,M.STUCCO)
 f.b.poly([ring(f,low)],2.788,0xc4baa4,M.ROOF)
 skirt(f,low,()=>2.788,.272,chalk,M.STUCCO)
 for(let [x,z]of [[26.817,261.025],[23.552,265.532],[17.194,265.971]]){
  f.box(x,1.409,z,.232,2.632,.218,shell,M.STUCCO,15)
 }
 perimeter(f,wing,(p,j)=>{
  p.front(0,1.561,0,p.len,3.036,shell,M.STUCCO)
  if(j===2||j===3||j===5){
   const n=j===5?6:4
   for(let i=0;i<n;i++){
    const x=p.len*((i+.5)/n-.5)
    if(i===1&&j!==5)serviceDoor(p,l,x,.147,1,2.19,0x80654f,true)
    else{
     p.box(x,1.579,.023,1.029,1.577,.078,shadow,M.METAL,29)
     p.front(x,1.588,.067,.923,1.486,0x4a514d,M.WINDOW)
     if(l)p.front(x,1.59,.072,.051,1.485,shell,M.METAL)
    }
   }
  }
 })
 ventilator(f,l,31.842,3.225,251.97,1.335,1.461,.856)
 ventilator(f,l,31.194,3.225,256.299,1.684,2.542,.897)
}
const classrooms=[8.703,267.524,8.703,291.989,20.113,291.989,20.113,291.468,23.97,291.468,23.97,267.524]
function glazing(q,l,x,w,high){
 const y=high?2.375:1.593,h=high?1.914:1.307
 q.box(x,y,.038,w,h,.091,shadow,M.METAL,29)
 q.front(x,y,.087,w-.086,h-.1,high?0x9b8563:0x54514a,high?M.STAINED:M.WINDOW)
 if(!l)return
 for(let i=1;i<4;i++)q.front(x,y+h*(i/4-.5),.093,w-.072,.031,shell,M.METAL)
 if(w>1)q.front(x,y,.097,.037,h-.047,shell,M.METAL)
 q.box(x,y-h/2,.073,w+.093,.059,.138,0xd1bfa8,M.STONE,29)
}
function gable(f,l){
 perimeter(f,classrooms,(p,j)=>{
  const y=j===3||j===4?2.718:3.787
  p.front(0,(y+.07)/2,0,p.len,y-.07,shell,M.STUCCO)
  if(j===0){
   for(let [x,w,h]of [[-10.467,1.233],[-5.781,.927,1],[.438,.95,1],[5.434,.942,1],[10.684,.811]])glazing(p,l,x,w,h)
   if(l)for(let x of [-11.946,-6.187,3.931,11.861])p.box(x,1.952,.066,.116,3.598,.132,0xdbcab3,M.STUCCO,13)
  }
  if(j===1){
   serviceDoor(p,l,-.088,.161,1.898,2.412,0x684d38,true)
   for(let s of [-1,1])glazing(p,l,s*3.725,1.512,false)
  }
  if(j===4)for(let i=0;i<6;i++)glazing(p,l,(i-2.5)*3.837,1.241,false)
 })
 const x=14.247,Z=hall[3],z=hall[1],y=7.131
 for(let s of [-1,1]){
  const X=s<0?hall[0]:hall[4],h=3.687
  const p=[x,z,X,z,X,Z,x,Z],H=u=>y+(u-x)*(h-y)/(X-x)
  facet(f,p,H,0x7b6a59,M.SHAKE,.132,shell)
  for(let b of [z,Z]){
   f.b.quad(f.p(x,y-.173,b),f.p(X,h-.173,b),f.p(X,h,b),f.p(x,y,b),chalk,M.METAL)
  }
  f.box(X,h-.129,(z+Z)/2,.124,.245,Z-z+.098,shell,M.STUCCO,61)
 }
 for(let v of [267.524,291.989]){
  const pts=[[8.703,3.787],[20.113,3.787],[x,y-.026]].map(([u,Y])=>f.p(u,Y,v))
  f.b.tri(...(v<280?pts.reverse():pts),shell,M.STUCCO)
 }
 f.box(22.067,2.748,279.438,4.33,.21,24.598,0xcdbaa1,M.ROOF,63)
}
function draw(b,r,l){
 const f=cal(b)
 octagon(f,l)
 connecting(f,l)
 gable(f,l)
 grounds.draw(f,l)
}
function block(g,f){
 g.poly(ring(f,walls))
 g.poly(ring(f,classrooms))
 g.poly(ring(f,wing))
 for(let [x,z]of [[26.817,261.025],[23.552,265.532],[17.194,265.971]])g.post(f,x,z,.139)
 grounds.block(g,f)
}
export const jerusalem=site(43222,draw,block,grounds.grade,grounds.extent)
