// Three linked masses on Birch and Grant. The long court is two stories
// high. At the street corner it steps up to four stories with deep open
// balconies, and along Birch it comes back down to three over parking.
import {M,pi,rng,tint} from './palette.js'
import {bounds,inside} from './mesh.js'
import {ring,span,perimeter} from './willowApproachCraft.js'
import {site,guard} from './calBirchJoinery.js'
import {wallis} from './calBirchWallis.js'
import {cal} from './calBirchPlan.js'
import {low,deck,rail,shell,extent,grade,promenade} from './calBirchGrantWalk.js'
import {northApproach,grantDrive,opening} from './calBirchGrantEntrances.js'
import {grantWalkGardens} from './calBirchGrantFlowers.js'

const putty=0xc4ad8c,sand=0xb4926d,linen=0xe3d4b9,metal=0x8b8c80
const glass=[0x415555,0x506467,0x6b7a70,0x5d695e,0x77796f]
const court=[35.748,155.321,35.748,157.596,37.049,157.596,37.049,166.187,38.377,167.111,
 38.377,176.147,37.459,176.147,37.459,187.523,49.018,187.523,49.018,186.657,
 58.231,186.657,58.231,187.559,62.397,187.559,70.169,179.793,58.532,179.793,
 58.532,179.048,57.238,177.719,50.408,177.719,48.938,179.263,48.938,179.726,
 47.513,179.726,45.472,177.666,45.472,176.115,47.203,174.838,47.203,167.798,
 45.401,166.449,45.401,165.04,47.571,162.913,48.953,162.913,48.953,163.81,
 50.049,164.903,57.389,164.903,58.536,163.753,58.536,163.132,73.72,163.132,
 73.72,163.653,75.124,165.021,82.118,165.021,83.339,163.81,83.339,163.261,
 86.714,163.261,94.627,155.311,83.192,155.311,83.192,156.159,73.915,156.159,
 73.915,155.269,58.473,155.269,58.473,156.172,49.097,156.172,49.097,155.162,37.215,155.162]
const tall=[103.195,156.286,103.195,168.627,102.416,168.627,102.416,178.122,
 103.297,178.122,103.297,188.537,92.679,188.537,92.679,187.481,83.403,187.481,
 83.403,188.427,71.574,188.427,85.197,174.612,88.611,178.127,88.722,179.811,
 95.438,179.811,95.438,173.444,90.996,169.531]
const front=[102.934,119.114,102.934,129.646,101.951,129.646,101.951,139.047,102.792,139.047,102.792,149.567,
 92.186,149.567,92.186,148.641,87.547,148.641,87.547,142.877,84.28,142.877,
 84.28,139.991,89.737,139.991,89.737,141.476,93.481,141.476,94.753,140.399,
 94.753,128.163,93.699,127.392,89.837,127.392,89.837,128.686,84.257,128.686,
 84.257,119.999,92.194,119.999,92.194,119.114]
const westWall=[78.937,115.555,103.673,115.666,104.838,117.556,104.414,150.484,78.937,150.514]
const birchBase=ring(cal(null),westWall)
const reverse=p=>{const out=[];for(let i=p.length-2;i>=0;i-=2)out.push(p[i],p[i+1]);return out}
const facades=[court,reverse(tall),reverse(front)]
const heights=[6.922,12.146,9.054],pitch=[2.798,2.76,2.831]
const frames=[0x8d877a,0xb4ab96,0xb6ae9f]
function window(q,l,k,u,y,w,h,door=false,s=0){
 const c=frames[k],v=y+h*.5
 q.front(u,v,.026,w+.148,h+.135,0x655843,M.STUCCO)
 q.front(u,v,.033,w+.078,h+.09,c,M.METAL)
 q.front(u,v,.041,w,h,glass[s%glass.length],M.WINDOW)
 const opening=door||w>1.292
 if(opening)q.front(u,v,.046,.047,h,c,M.METAL)
 if(!door&&s%3!==2)q.front(u,y+h*.34,.052,w,.041,c,M.METAL)
 if(l){
  q.box(u,y-.039,.068,w+.149,.064,.139,0xbbac98,M.STONE,61)
  if(s%4!==3){
   const b=h*(s%2?.307:.541)
   q.front(u,y+h-.5*b,.044,w-.072,b,0xa6a498,M.BLINDS)
  }
  if(l===2){
   for(let a of [-1,1])q.box(u+a*(w*.5+.044),v,.038,.038,h+.07,.065,c,M.METAL,13)
   q.box(u,y+h+.042,.027,w+.074,.079,.138,0xd9c8ab,M.STUCCO,61)
  }
 }
 if(door){
  q.front(u-.256*w,v,.058,.263*w,.117,c,M.METAL)
  if(l)q.pole(u+.215*w,.111,v-.176,.278,.019,0x746652,M.CHROME,.019,7)
 }
}
function grille(q,l,w,y){
 const n=Math.max(1,Math.ceil(w/1.817))
 for(let j=0;j<=n;j++)q.box((j/n-.5)*w,y+.543,0,.056,1.023,.057,rail,M.METAL,15)
 for(let h of l?[.164,.37,.578,.786,1.023]:[.252,.683,1.023]){
  q.box(0,y+h,.01,w+.077,h>1?.077:.038,.076,rail,M.METAL,63)
 }
}
function balcony(q,l,n,y,s,w,d,corner=false){
 // The front pane is behind the rail and the deep flank turns the
 // corner. Varying solid side lengths follow the different facades.
 const b=corner?.83:1.098,t=corner?w*.266:w*.385
 const c=corner?0xbc9670:0xc8b396
 q.box(b*(w-.695)/2,y+s*n*.5,d*.507,.491,n*s+.079,d+.024,c,M.STUCCO,13)
 for(let j=0;j<n;j++){
  const h=y+s*j
  q.box(0,h-.109,d*.519,w,.267,d+.089,linen,M.STUCCO,63)
  q.box(t*.5-w*.5+.017,h+.513,d,t-.034,.948,.162,c,M.STUCCO,31)
  grille(q.sub(t*.5,d+.029),l,w-t-.124,h+.012)
  if(corner)grille(q.sub(w*.5-.055,d*.47,-pi/2),l,d*.913,h+.016)
  const x=-.557
  window(q,l,2,x,h+.052,Math.min(w*.506,2.371),2.194,true,j+1)
  if(l)q.pole(x,d*.614,h+s-.299,.093,.189,0xe4d7b5,M.GLOW,.177,7)
 }
 q.box(0,y+s*n-.106,d*.516,w+.065,.261,d+.186,0xe5d9c3,M.STUCCO,63)
}
function architecture(f,l,k){
 const loop=facades[k],h=heights[k],s=pitch[k]
 const floors=[2,4,3][k],ground=k===2?.441:deck
 f.b.poly([ring(f,loop)],h,shell,M.TIN)
 perimeter(f,loop,(q,j)=>{
  const w=q.len
  const v=loop[2*j+1],u=loop[2*j],i=j+1===loop.length/2?0:j+1,U=loop[i*2],V=loop[i*2+1]
  const street=k===2?Math.max(v,V)<120.12||Math.max(u,U)>101:k===1?Math.max(u,U)>102.175||Math.max(v,V)>186.667:Math.max(u,U)<38.47||Math.max(v,V)>186.529
  const doorSide=k===0&&!street&&Math.max(v,V)>162.36&&Math.min(v,V)<179.912||k===1&&Math.abs(v-V)>8&&Math.abs(u-U)>8
  const side=Math.abs(v-V)>Math.abs(u-U)
  const outside=k===2&&Math.min(u,U)>101||k===1&&Math.min(u,U)>102
  const lower=k===0&&j>=13&&j<=39
  const tower=k===1&&doorSide
  const material=k===0&&doorSide||tower?putty:street?linen:shell
  const cut=opening(k,u,v,U,V),base=cut||(lower?deck-.117:.054)
  q.front(0,(base+h)/2,0,w,h-base,material,M.STUCCO)
  q.front(0,h-.083,.013,w,.169,0xe1d5bd,M.STUCCO)
  if(l&&w>.369)q.box(0,h-.013,.029,w-.171,.058,.087,0xf0e2cb,M.METAL,17)
  if(w<2.26)return
  if(k===0&&j===5){
   for(let j=0;j<2;j++){
    window(q,l,k,1.697,deck+.664+j*s,1.119,1.506,false,j)
    window(q,l,k,-1.527,deck+.253+j*s,1.842,1.951,false,j+2)
   }
   return
  }
  const porch=k===1&&(Math.min(v,V)>188.4||outside&&w>11.78)||k===2&&outside&&w>10
  if(porch){
   const left=k===2?Math.min(v,V)>129.179:false
   const x=(left?-1:1)*(w*.5-2.741)
   const raised=!!cut,start=raised?ground+s:ground
   balcony(q.sub(x,0),l,k===2?2:raised?3:4,start,s,5.242,k===2?.976:.998,true)
   for(let a=0;a<floors;a++){
    if(cut&&!a)continue
    window(q,l,k,-x*.699,ground+a*s+.749,1.121,1.387,false,a+2)
    if(w>11.099)window(q,l,k,-x*1.39,ground+a*s+.753,.95,1.411,false,2+a)
   }
   return
  }
  if(k===0&&Math.min(u,U)<37.46&&w>10.1){
   balcony(q.sub(.611,0),l,2,deck,s,5.473,1.309,true)
   return
  }
  const n=Math.max(1,Math.round(w/(doorSide?4.078:3.368))),dw=w/n
  for(let a=0;a<floors;a++){
   if(!a&&cut)continue
   for(let i=0;i<n;i++){
    const u=(i+.5)*dw-w/2,salt=11*a+j+3*i
    const door=doorSide&&!a&&i%3===0
    const wd=door?1.028:(salt%4===0||!street&&salt%3===0)?1.776:1.089
    const y=ground+s*a
    const entry=!a&&k===1&&Math.abs(v-187.481)<.002&&w>8.991&&i===n-1
    if(entry){
     window(q,l,k,u,y+.019,1.376,2.172,true,4)
     q.box(u,3.527,.409,2.133,.189,.941,putty,M.STUCCO,61)
     if(l)q.box(u+1.028,2.817,.115,.166,.321,.21,0xc8b497,M.GLOW,61)
    }else window(q,l,k,u,y+(door?.014:.756),Math.min(wd,dw-.581),door?2.19:1.452,door,salt)
    if(door&&l){
     q.box(u,y+2.403,.251,1.522,.093,.609,0xad926c,M.STUCCO,61)
     q.box(u+.701,y+1.696,.093,.131,.28,.204,0x856b48,M.METAL,61)
     q.box(u+.701,y+1.695,.202,.105,.191,.04,0xe4c48f,M.GLOW,29)
     q.flat(u,y+.006,.361,.936,.54,0x866548,M.MATTE)
    }
   }
  }
 })
 if(k===1){
  // The square headhouse is on the 45-degree line. Its front continues
  // down to the landing, closing the gap between the two long wings.
  const outer=f.sub(87.953,172.037,-pi*.25)
  outer.box(0,7.65,2.019,8.014,13.333,4.564,0xbea47f,M.STUCCO,31)
  outer.box(.017,14.317,2.039,8.123,.174,4.703,linen,M.STONE,31)
  const q=outer.sub(.016,-.265,pi)
  const windows=q.sub(0,.127)
  q.box(0,6.657,.003,3.695,11.079,.243,putty,M.STUCCO,13)
  for(let a=0;a<4;a++){
   const y=deck+a*s
   window(windows,l,k,-.503,y+(a?.495:.039),a?1.095:1.368,a?1.79:2.23,!a,a+1)
   window(windows,l,k,.998,y+.485,.928,1.729,false,a+3)
   if(a===0)q.box(-.214,3.629,.462,3.512,.147,1.082,rail,M.METAL,61)
  }
  q.box(0,12.344,.016,3.913,.15,.316,shell,M.STUCCO,61)
  if(l)for(let j=0;j<5;j++)q.box(0,13.017+j*.107,.063,2.196,.077,.134,0x887355,M.METAL,61)
 }
}
function drawCourt(b,r,l){
 const f=cal(b)
 wallis(f,l)
 promenade(f,l)
 architecture(f,l,0)
 grantWalkGardens(f,l)
}
function courtWalls(g,f){
 g.poly(ring(f,court))
 wallis(f,0,g)
 promenade(f,0,g)
 grantWalkGardens(f,0,g)
}
function high(b,r,l){
 const f=cal(b)
 architecture(f,l,1)
 grantDrive(f,l)
}
function highWalls(g,f){
 g.poly(ring(f,tall))
 g.rect(f.sub(87.953,172.037,-pi*.25),0,1.95,7.94,4.632)
 grantDrive(f,0,g)
}
function birch(b,r,l){
 const f=cal(b)
 b.poly([birchBase],low,0xb6a897,M.CONCRETE)
 architecture(f,l,2)
 northApproach(f,l)
}
function birchWalls(g,f){g.poly(ring(f,front));northApproach(f,0,g)}
export const lowerGrant=site(43240,drawCourt,courtWalls,grade,extent)
export const upperGrant=site(43241,high,highWalls)
export const birchFlats=site(43234,birch,birchWalls,(x,z)=>inside(x,z,birchBase)?low:null,bounds(birchBase))
