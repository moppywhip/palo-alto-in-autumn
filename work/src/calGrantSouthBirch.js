// Birch Plaza, 2650 Birch. The shared office roof is open to the sky on
// both sides of the link between the two residential wings.
import {M,rng,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {ring,perimeter,facet,span} from './willowApproachCraft.js'
import {site,ventilator,guard} from './calBirchJoinery.js'
import {plazaFrame,officePlan,officeFloor} from './calGrantSouthPlazaOffice.js'
import {plaza} from './calGrantSouthPlaza.js'
const upper=[
 9.649,1.046,5.526,1.046,5.526,1.712,-3.867,1.712,-3.867,.896,-9.418,.896,
 -9.418,30.756,-4.735,30.756,-4.735,32.567,-1.326,32.567,-1.326,23.367,
 2.104,23.367,2.104,40.739,-4.716,40.739,-4.716,41.481,-9.378,41.481,
 -9.378,47.881,9.278,47.881,9.278,43.927,8.531,43.927,8.531,36.182,
 9.511,36.182,9.511,31.895,8.627,31.895,8.627,29.633,9.517,29.633,
 9.517,25.415,8.696,25.415,8.696,19.419,3.554,19.419,3.554,19.973,
 -1.306,19.973,-1.306,9.822,8.719,9.822,8.719,5.528,9.649,5.528
]
const shell=0xe3c497,oak=0xb38b66,trim=0x534f46,metal=0xbab7ac,stone=0x9c7050
function shade(q,l,x,y,w,d){
 const p=q.sub(x,.026,0,y)
 const n=l===2?Math.ceil(w/.234):3
 p.box(0,.031,d-.018,w,.093,.102,trim,M.METAL)
 for(let i=0;i<=n;i++){
  const s=(w-.067)*(i/n-.5)
  p.box(s,0,.481*d,.051,.111,d,trim,M.METAL)
 }
 for(let s of [-1,1])p.beam([s*w*.328,-.236,-.052],[s*w*.328,-.012,d*.743],.037,.037,trim,M.METAL)
}
function window(q,l,x,y,w,h,n,dark=false){
 const c=dark?0x374141:0x606d74
 q.box(x,y,.016,w+.108,h+.117,.089,trim,M.METAL,61)
 for(let i=0;i<n;i++){
  const b=w/n,u=x+b*(i+.5-n/2)
  q.front(u,y,.07,b-.052,h-.047,tint(c,1-.049*i),M.WINDOW)
  if(l&&dark)q.front(u,y+.319*h,.078,b-.119,h*.277,0x786852,M.BLINDS)
 }
 q.box(x,y-h/2-.057,.036,w+.197,.08,.138,0xa57856,M.METAL,61)
}
function rail(f,l,x,z,X,Z,h=4.047){
 const q=span(f,x,z,X,Z),w=q.len,m=Math.ceil(w/.987)
 q.box(0,h+.041,0,w-.096,.187,.187,metal,M.METAL,61)
 q.box(0,h+1.082,.013,w,.061,.069,metal,M.METAL,61)
 q.box(0,h+.174,.013,w,.047,.056,metal,M.METAL,61)
 for(let j=0;j<=m;j++)q.box((w-.068)*(j/m-.5),h+.593,.008,.053,1.031,.067,metal,M.METAL,13)
 const n=l===2?7:l?5:3
 for(let j=1;j<n*m;j++)if(j%n){
  q.box((w-.068)*(j/(n*m)-.5),h+.624,.016,.021,.907,.024,metal,M.METAL,13)
 }
}
function grant(p,l,i){
 if(i===0){
  window(p,l,0,5.243,3.836,2.211,4,true)
  window(p,l,0,9.429,2.324,1.746,3)
  shade(p,l,0,10.475,3.067,.832)
 }else if(i===2){
  const q=p.sub(0,0)
  for(let [x,w] of [[-2.871,1.497],[-.151,1.339],[2.663,1.582]]){
   window(q,l,x,9.217,w,1.893,2)
   shade(q,l,x,10.35,w+.493,.777)
  }
  window(q,l,-3.312,5.388,1.748,2.31,2,true)
  window(q,l,-1.362,5.536,1.726,1.742,2,true)
  window(q,l,1.913,5.264,1.613,2.252,2,true)
  shade(q,l,2.275,6.562,3.516,1.157)
 }else{
  window(p,l,.63,9.07,1.886,1.765,2)
  shade(p,l,.63,10.183,2.083,.693)
  window(p,l,.51,5.703,2.273,1.581,2,true)
 }
}
function upperFloor(q,l){
 // The slight rise from the back to the parapet on Birch is measured.
 const top=x=>10.826+.0317*x
 facet(q,upper,top,0xbeb6a3,M.ROOF)
 perimeter(q,upper,(p,i)=>{
  const x=upper[i*2],X=upper[(i*2+2)%upper.length],h=Math.max(top(x),top(X))+.123
  const c=[0,4,21,25,35,15].includes(i)?0xeacfa6:[1,3,8,12,23].includes(i)?oak:shell
  p.front(0,(h+4.004)/2,0,p.len,h-4.004,c,M.STUCCO)
  p.box(0,h+.014,.005,p.len-.149,.127,.11,tint(c,.812),M.METAL,49)
  if(i===0||i===2||i===4)return grant(p,l,i)
  if(p.len<2.141)return
  if(i===35){
   window(p,l,0,5.352,3.639,2.249,4,true)
   window(p,l,1.389,9.301,1.021,1.633,1)
   shade(p,l,1.389,10.417,1.497,.521)
   return
  }
  const n=Math.max(1,Math.round(p.len/3.633)),r=rng(1821+i)
  for(let j=0;j<n;j++){
   const a=p.len*((j+.5)/n-.5)
   const w=Math.min(p.len/n-.551,r.pick([1.813,.929,1.396,1.074,1.421]))
   window(p,l,a,9.177,w,1.839,w<1.08?1:2,j%3===1)
   window(p,l,a,5.694,w,1.686,w<1.08?1:2,j%4===2)
   if(i>14&&i<36||i===5&&j%2===0)shade(p,l,a,10.326,w+.316,.677)
  }
 })
 // Corner slab, balcony returns and the screens framing the roof courts.
 q.box(7.478,3.951,.031,6.158,.274,.652,stone,M.STUCCO,61)
 q.box(10.226,3.96,3.591,.641,.273,7.235,stone,M.STUCCO,61)
 rail(q,l,4.583,-.152,10.417,-.152,4.089)
 rail(q,l,10.42,-.081,10.42,7.065,4.098)
 rail(q,l,10.332,7.091,8.725,7.116)
 rail(q,l,4.566,-.074,4.549,1.747)
 rail(q,l,-4.189,.17,-.541,.17)
 rail(q,l,-.524,.249,-.519,1.696)
 for(let [a,b] of [[7.27,20.415],[22.969,28.865],[34.146,48.528]])rail(q,l,9.854,a,9.854,b)
 rail(q,l,-9.949,48.599,9.809,48.599)
 rail(q,l,-9.936,1.092,-9.936,48.478)
 const shades=[[7.612,1.91,4.691,2.097],[6.131,21.878,4.559,3.738],[6.064,46.513,4.304,2.208]]
 for(let [x,z,w,d]of shades){
  q.box(x,top(x)+.632,z,w,1.338,d,tint(shell,1.034),M.STUCCO,31)
  q.box(x,top(x)+1.31,z,w+.081,.071,d+.108,0xb4a38b,M.STONE,31)
 }
 for(let [x,z,w,d,h]of [[-2.384,6.323,1.149,1.667,.764],[2.924,6.227,1.527,1.451,1.051],[-4.762,27.562,2.049,1.669,.936],[5.142,24.472,2.113,1.479,.745],[5.47,39.987,1.737,1.734,.712],[-1.114,45.113,1.879,1.426,.712]])ventilator(q,l,x,top(x)-.039,z,w,d,h)
}
function draw(b,r,l){
 const f=cal(b),q=plazaFrame(f)
 officeFloor(q,l)
 upperFloor(q,l)
 plaza.draw(f,l)
}
function block(g,f){
 const q=plazaFrame(f)
 g.poly(ring(q,officePlan))
 guard(g,q,10.096,20.394,10.096,22.845,.058)
 plaza.block(g,f)
}
export const birchPlaza=site(65720,draw,block,plaza.grade,plaza.extent)
