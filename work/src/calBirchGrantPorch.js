// The drop-off follows the bowed canopy. The separate, taller slab runs
// from the canopy back to the front steps. Neither canopy is a solid wall.
import {M,mix} from './palette.js'
import {guard} from './calBirchJoinery.js'
import {facet,span,perimeter} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {base,threshold,flights,platforms,firstRise} from './calBirchGrantPlan.js'
const limestone=0xd7c5aa,ivory=0xe2d8c1,steel=0xb4bcb7,iron=0x71644e,bronze=0x443727
const d=threshold-base
function rail(f,l,g,a,b,clinic,join=false){
 const [x,y,z]=a,[X,Y,Z]=b
 if(g)return guard(g,f,x,z,X,Z,.033)
 const color=clinic?0xb9cecb:steel
 const n=Math.ceil(Math.hypot(x-X,z-Z)/1.585),m=clinic?7:2
 for(let j=0;j<m;j++){
  if(!l&&j!==m-1)continue
  const h=.334+.659*j/(m-1),t=j===m-1?.031:clinic?.014:.022
  f.pipe([x,y+h,z],[X,Y+h,Z],t,color,M.CHROME,t,7,false)
 }
 for(let j=join?1:0;j<=n-(join===2?1:0);j++){
  const a=j/n,u=mix(x,X,a),v=mix(z,Z,a),h=mix(y,Y,a)
  f.pole(u,v,h-.091,1.114,.031,color,M.CHROME,.031,7)
  if(l)f.pole(u,v,h-.041,.095,.054,iron,M.METAL,.046,7)
 }
}
function approaches(f,l,g){
 if(!g)for(let [p,h]of platforms){
  facet(f,p,h,0xc4b8a6,M.CONCRETE)
  for(let j=0,k=p.length-2;j<p.length;k=j,j+=2){
   const x=p[k],z=p[k+1],X=p[j],Z=p[j+1]
   const y=h(x,z),Y=h(X,Z)
   // Skip the common ends of the sloping slabs and both step joints.
   if((Z===z&&(z===.164||z===4.632||z===28.731||z===-1.659&&x>5.6&&X>5.6))||
    (x===X&&(x===5.688||x===-.463&&Z<.168&&z<.168)))continue
   f.b.quad(f.p(X,.064,Z),f.p(x,.064,z),f.p(x,y,z),f.p(X,Y,Z),0x99856d,M.CONCRETE)
  }
 }
 for(let [x,X,t,end]of flights){
  const dz=(t-end)/6
  if(!g)for(let i=0;i<6;i++){
   const y=base+d*(i+1)/6,z=end+dz*i
   f.box((x+X)/2,(y+.061)/2,z+dz/2,X-x,y-.061,Math.abs(dz),0xb19f87,M.STONE,dz>0?30:29)
   if(l)f.flat((x+X)/2,y+.004,z+dz*.134,X-x-.037,.028,0xe8ddc3,M.MATTE)
  }
  for(let u of [x+.105,X-.112])rail(f,l,g,[u,base,end],[u,threshold,t],false)
  rail(f,l,g,[X-.112,threshold,t],[X-.112,threshold,t<0?-.147:25.977],false,true)
  if(t>0)rail(f,l,g,[x+.105,threshold,t],[x+.105,threshold,25.961],false,true)
 }
 const k=firstRise(0,.164),r=(a,b,c=true)=>rail(f,l,g,a,b,true,c)
 r([-2.027,base,4.603],[-2.027,k,.164],false)
 r([-2.027,k,.164],[-2.027,k,-1.582])
 r([-2.027,k,-1.582],[-.463,k,-1.582])
 r([-.463,k,-1.582],[5.793,threshold,-1.659],2)
 r([-.508,k,.217],[-.508,base,4.6],false)
 r([-.503,k,.068],[-.006,k,.068],false)
}
const porch=[23.585,28.952,23.593,33.844,26.947,33.961,30.265,34.584,33.432,35.702,
 36.364,37.351,39.015,39.437,41.18,35.872,38.74,34.134,35.111,32.045,31.761,30.623,
 30.382,30.249,30.382,25.738,26.142,25.738,26.142,28.952]
const tall=[35.166,32.068,38.714,34.138,41.458,35.337,42.357,32.367,42.699,29.278,42.699,25.746,
 38.294,25.746,37.625,29.069,36.59,30.817]
function awning(q,p,y,h,c){
 facet(q,p,()=>y,c,M.TIN,h,0xbfac92)
 perimeter(q,p,t=>{
  t.front(0,y-h*.5,0,t.len,h,0xe1d0b5,M.STONE)
  t.front(0,y-h+.043,.009,t.len-.009,.057,0x907e69,M.METAL)
 })
}
const shafts=[[25.256,31.805,.028],[32.34,33.253,.276],[39.08,36.821,.512]]
function pillar(p,l){
 for(let s of [-1,1]){
  const u=s*.324
  p.box(u,1.389,0,.576,2.598,.756,ivory,M.LIMESTONE,31)
  p.box(u,2.943,0,.399,.583,.452,bronze,M.METAL,15)
  p.box(u,.261,0,.585,.227,.767,0x765442,M.BRICK,13)
  if(l)for(let k=0;k<4;k++)p.front(u,.567+k*.492,.384,.565,.024,0xb49874,M.STONE)
 }
}
function soffitLamp(p){
 p.pole(0,0,3.053,.095,.163,0x847867,M.METAL,.154,9)
 p.pole(0,0,3.041,.031,.12,0xffe9bf,M.GLOW,.113,9)
}
export function grantPorch(f,l,g){
 approaches(f,l,g)
 for(let [u,v,a]of shafts){
  const p=f.sub(u,v,a)
  if(g)g.rect(p,0,0,1.224,.756,.016)
  else pillar(p,l)
 }
 if(g)return
 awning(f,porch,3.604,.496,limestone)
 awning(f,tall,5.182,.49,0xd7ccb7)
 for(let [x,z,X,Z,s]of [[26.947,33.961,30.265,34.584,'270 GRANT AVENUE'],
  [33.432,35.702,36.364,37.351,'PALO ALTO'],[36.364,37.351,39.015,39.437,'COURTHOUSE']]){
  const q=span(f,x,z,X,Z)
  sign(q,0,3.356,.044,q.len*.887,.175,s,bronze,'Sans',695,4)
 }
 if(l)for(let [u,v]of [[28.268,32.42],[30.826,32.753],[35.656,34.627],[28.392,28.476]])soffitLamp(f.sub(u,v))
}
