import {Frame} from './mesh.js'
import {pi,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane,door} from './millwork.js'
import {bush} from './garden.js'

import {suspended,ribbon} from './laneGlass.js'

import {segment} from './mesh.js'
// Two offices share one continuous survey footprint. 361 has a full-height
// row of cylindrical columns. Its neighbour steps back at each corner.
// The blue-gray boards follow the newer finish of the 379 renovation.
const cloud=0xd7d9db,mist=0x9da7b2,slate=0x6a747d,coal=0x393c3d,ash=0x8d8e8c
const redwood=0xa76542,cedar=0x8b5539,metal=0x605647,stone=0xe4d4b8,cream=0xe5dac3,trim=0xa69b84
function colonnade(q,l,n,w,front=false){
 let d=w/n
 for(let j=0;j<n;j++){
  let v=q.sub((j+.5-n/2)*d,-1.264)
  ribbon(v,l,d,.774,2.993,3,metal,0xa4a295,.23)
  ribbon(v,l,d,3.92,6.229,3,metal,0x958a76,.23)
  if(front&&j===1){
   door(v,0,.082,1.98,2.935,metal,l,'361',true,23,true)
   suspended(v,l,3.439,3.038,1.648,metal,3,.083,.308)
  }else{
   v.box(0,.359,.022,d,.713,.122,stone,M.STONE)
   let R=rng(163+j*36+v.z)
   if(l)for(let i=-2;i<=2;i++)bush(v,i*.797,.147,.564,.547,R.b(.47,.823),R.pick([0x556b38,0x53733d,0x717a40]),R,l)
  }
  v.box(0,3.459,.123,d,.877,.277,0xc19f7b,M.STONE)
  v.box(0,3.196,.431,d,.189,.855,trim,M.TRAVERTINE)
  v.box(0,3.246,.818,d,.157,.144,0xc3b9a4,M.METAL)
  if(l)v.pole(0,.974,6.306,.063,.1,0xffefce,M.GLOW,.1,8)
 }
 q.box(0,6.608,-.53,w+.632,.573,2.112,cream,M.LIMESTONE)
 q.box(0,6.863,.445,w+.641,.106,.195,trim,M.METAL)
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5)
  q.pole(x,0,.131,5.942,.253,stone,M.TRAVERTINE,.231,l?12:7,true)
  q.pole(x,0,6.058,.326,.126,metal,M.METAL,.129,9,true)
  if(l)for(let y of [.178,3.175,5.938])q.pole(x,0,y,.049,.267,trim,M.METAL,.264,12,true)
 }
}
function office(b,l){
 let q=new Frame(b,278.98,-153.617)
 q.box(0,3.366,-16.871,11.322,6.574,30.855,stone,M.STUCCO)
 colonnade(q,l,3,14.109,true)
 for(let s of [-1,1])colonnade(q.sub(s*7.054,-16.24,-s*pi/2),l,7,32.483)
 colonnade(q.sub(0,-32.473,pi),l,3,14.112)
 q.box(0,6.615,-16.251,14.635,.54,33.087,stone,M.STONE)
 q.box(0,6.891,-16.249,14.106,.068,32.347,cloud,M.GRAVEL)
 q.box(2.754,7.167,-21.724,3.338,.527,5.687,ash,M.METAL)
 q.box(0,.113,-.723,14.663,.061,2.377,0xab9b88,M.CONCRETE)
 sign(q,0,3.536,-.935,1.492,.278,'361 LYTTON',ebony,'Narrow',557,3)
}
const ebony=0x3a322c
function grayBand(q,l,w,y,h,c){
 q.box(0,y,-.065,w,h,.282,c,M.CLAP)
 q.box(0,y-h/2,.01,w+.022,.083,.177,tint(c,.711),M.METAL)
 q.box(0,y+h/2,-.032,w+.044,.083,.269,tint(c,1.133),M.METAL)
 if(l===2&&h>=1.01){
  let N=round(h/.222)
  for(let i=1;i<N;i++)q.box(0,y+h*(i/N-.5),.084,w,.013,.018,tint(c,.84),M.PLANK,17)
 }
}
const walk=[
 [287.134,-186.725],[287.134,-178.312],[289.741,-178.312],[289.741,-174.302],
 [292.813,-174.302],[292.813,-169.14],[302.146,-169.14],[302.146,-163.274],
 [309.245,-163.274],[309.245,-160.061],[312.713,-160.061],[312.713,-157.426],
 [315.809,-157.426],[315.809,-154.144],[332.441,-154.144],[332.441,-166.818],
 [329.381,-166.818],[329.381,-185.607],[326.441,-185.607],[326.441,-188.594],
 [323.554,-188.594],[323.554,-191.765],[320.396,-191.765],[320.396,-194.503],
 [308.082,-194.503],[308.082,-191.902],[304.482,-191.902],[304.482,-189.041],
 [301.894,-189.041],[301.894,-184.768],[293.226,-184.768],[293.226,-186.725],
 [287.134,-186.725]
]
function ringForLevel(y){
 let p=walk.slice(0,-1)
 if(y>=2){
  p=p.slice(0,15).concat([[329.376,-166.842],[326.475,-166.842],[326.475,-185.515],[323.552,-185.515],[323.552,-188.603],[304.478,-188.603],[304.478,-184.777],[293.226,-184.777],[293.226,-186.726]])
 }
 if(y>=3){
  p=p.slice(0,7).concat([[302.146,-166.764],[307.672,-166.764],[307.672,-163.435],[310.52,-163.435],[310.52,-160.151],[314.218,-160.151],[314.218,-157.264],[329.284,-157.264],[329.284,-166.843],[326.472,-166.843],[326.472,-181.944],[323.554,-181.944],[323.554,-185.553],[304.432,-185.553],[304.432,-184.771],[293.225,-184.771],[293.225,-186.727]])
 }
 return p.concat([p[0]])
}
function setbacks(b,l,j){
 const p=ringForLevel(j),base=j===2?3.233:6.865,c=j===2?mist:cloud
 b.poly([p.slice(0,-1).flat()],base+3.678,c,M.GRAVEL)
 b.poly([p.slice(0,-1).flat()],base,ash,M.CONCRETE,.625)
 for(let k=1;k<p.length;k++){
  let q=segment(b,...p[k-1],...p[k]),w=q.len
  q.box(0,base+.762,-.934,w+.007,1.526,1.886,c,M.CLAP)
  grayBand(q,l,w+.026,base+.821,1.578,c)
  grayBand(q,l,w+.019,base+3.491,.294,tint(c,.933))
  ribbon(q.sub(0,-.238),l,w,base+1.528,base+3.458,ceil(w/2.57),coal,0x637077,.296)
  for(let t of [-1,1])q.box(t*(w-.082)*.5,base+2.501,-.088,.112,1.93,.403,slate,M.METAL)
  if(l&&w>5){
   q.box(0,base+3.044,-.191,w,.062,.066,0xa5a288,M.METAL)
   if(k%5===0)q.front(0,base+2.036,-.172,w-.131,.823,0x7f8280,M.BLINDS)
  }
 }
}
function rail(q,l,w,y){
 for(let i=0;i<5;i++)q.box(0,y+.163+i*.195,0,w,.029,.038,metal,M.METAL)
 q.box(0,y+1.019,0,w,.073,.071,redwood,M.PLANK)
 let n=ceil(w/1.146)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),y+.514,0,.056,1.026,.056,metal,M.METAL)
}
function garageEntry(b,l){
 let q=new Frame(b,305.662,-163.215)
 q.box(0,.094,2.574,7.323,.114,17.102,0x6d6e6d,M.ROAD)
 q.box(0,3.187,-2.623,7.33,.193,6.143,0xaeaaa4,M.CONCRETE)
 q.box(0,3.147,-.257,7.495,.375,.468,0x898c8c,M.CONCRETE)
 q.box(0,1.542,-5.967,7.168,3.054,.241,0x323438,M.METAL)
 for(let i=-1;i<=1;i++){
  let u=q.sub(i*2.066,-5.811)
  u.box(0,1.446,.068,2.073,2.701,.13,0x434544,M.METAL)
  if(l)for(let j=0;j<14;j++)u.box(0,.29+j*.182,.139,2.134,.044,.044,0x5d6462,M.METAL)
 }
 for(let t of [-1,1]){
  q.box(3.498*t,1.734,-2.639,.273,3.411,6.615,0xc9c5be,M.STUCCO)
  q.box(3.491*t,.341,5.026,.226,.587,9.416,0xada89d,M.CONCRETE)
  q.box(3.532*t,.656,5.035,.312,.069,9.456,stone,M.STONE)
  q.box(2.361*t,3.063,-2.465,.132,.047,2.073,0xfff2d3,M.GLOW)
  let p=q.sub(2.055*t,6.498)
  p.flat(0,.155,0,2.382,7.194,0x686869,M.ROAD)
  p.flat(0,.16,.214,.127,1.521,0xd7cbab,M.WHITELINE)
  for(let m of [-1,1])p.beam([m*.553,.172,t>0?.107:-.617],[0,.172,t>0?-.677:.168],.109,.021,paper,M.WHITELINE)
 }
 q.box(0,2.979,-.151,2.356,.341,.234,0x666566,M.METAL)
 sign(q,0,2.975,-.027,1.995,.188,'PRIVATE PARKING',cream,'Sans',642,2)
}
function entry379(b,l){
 let front=new Frame(b,324.199,-154.241)
 // The new wood bays and circulation ramp are below the staggered cladding.
 front.box(0,1.719,-6.978,16.386,3.179,13.141,ash,M.STUCCO)
 front.box(0,1.784,-.766,16.488,3.053,.619,ash,M.STUCCO)
 let q=front.sub(0,-.319)
 ribbon(q.sub(.844,.047),l,10.443,.387,3.08,6,coal,0x687076,.346)
 q.box(6.981,1.537,.082,2.19,2.984,.217,redwood,M.CLAP)
 q.box(-6.303,1.543,.088,3.741,3.02,.21,redwood,M.CLAP)
 door(q,-3.143,.082,2.079,2.942,coal,l,'379',true,23)
 sign(q,-6.264,2.146,.207,1.283,.428,'379',porcelain,'Sans',613,4)
 front.box(0,.219,.434,16.493,.174,1.719,0xbfbab1,M.CONCRETE)
 for(let i=0;i<4;i++)front.box(-2.115+i*2.274,3.141,.957,1.466,.06,.076,0xffecc7,M.GLOW)
 let s=front.sub(-10.96,-4.625)
 s.box(0,1.664,-1.044,6.521,3.147,5.916,ash,M.STUCCO)
 s.box(-3.603,1.714,-3.224,1.737,3.253,4.392,ash,M.STUCCO)
 s.box(-.939,1.685,1.928,3.284,3.23,.191,cedar,M.CLAP)
 pane(s,1.634,2.637,.529,3.126,2,coal,23,l,2.03,2.712)
 let e=segment(b,309.393,-157.834,315.898,-152.784)
 e.box(0,.284,-.452,e.len,.403,.977,0xadaaa4,M.CONCRETE)
 rail(e,l,e.len,.524)
 rail(e.sub(0,-.989),l,e.len,.487)
 let R=rng(379)
 for(let j=-2;j<=2;j++)bush(e,j*1.511,.168,.451,.546,R.b(.391,.831),0x506633,R,l)
 let t=front.sub(8.266,-6.28,-pi/2)
 ribbon(t.sub(0,.017),l,12.266,.292,3.066,6,coal,0x798189,.263)
 for(let x of [-5.368,.171,5.468])t.box(x,1.594,.107,1.224,3.027,.229,redwood,M.CLAP)
 t.box(0,.245,.274,12.594,.222,1.441,0xaba9a3,M.STONE)
}
const porcelain=0xf6edda
function northLobby(b,r,l){
 office(b,l)
 setbacks(b,l,2)
 setbacks(b,l,3)
 let q=new Frame(b,314.472,-172.212)
 q.box(0,11.933,0,13.508,2.763,9.249,0xa9a49a,M.METAL)
 q.box(0,13.362,0,13.695,.148,9.345,0xc8c5bc,M.STONE)
 for(let k=0;k<=4;k++)q.box((k-2)*2.404,13.497,0,2.029,.238,2.538,slate,M.METAL)
 // The one-storey service structure between the offices was captured at
 // a separate 3.1 m eave, well below the first 379 terrace.
 let p=new Frame(b,294.742,-154.12)
 p.box(0,1.64,-7.911,13.758,3.073,15.827,0xad9d8b,M.STUCCO)
 p.box(0,3.185,-7.922,13.886,.154,15.938,ash,M.GRAVEL)
 p.box(4.151,1.434,.039,5.401,2.574,.153,0x797264,M.METAL)
 p.box(4.151,1.414,.114,5.113,2.428,.153,0x746959,M.PLANK)
 if(l)for(let i=0;i<11;i++)p.box(4.151,.371+i*.205,.21,5.061,.039,.037,0x927a62,M.PLANK)
 let R=rng(1379)
 for(let k=-5;k<=5;k++)bush(p,k*.643-2.912,.158,.436,.62,R.b(.627,1.177),0x425c2b,R,l)
 let a=new Frame(b,309.493,-179.367)
 a.box(0,1.662,0,38.294,3.226,11.088,ash,M.STONE)
 for(let j=1;j<walk.length;j++){
  if(j>=6&&j<=15)continue
  let q=segment(b,...walk[j-1],...walk[j]),w=q.len
  q.box(0,1.662,-.498,w,3.247,.786,ash,M.STONE)
  if(w>3.408)ribbon(q.sub(0,.054),l,w-.585,.544,3.078,ceil(w/1.546),coal,0x555e61,.681)
  q.box(w/2-.368,1.744,.011,.699,3.346,.138,j%5?slate:redwood,M.CLAP)
 }
 entry379(b,l)
 garageEntry(b,l)
}
export const northCorner={57605:northLobby}
export function northCornerBlocks(g,r){
 if(r[0]!==57605)return
 let q=new Frame(null,0,0)
 g.poly(r[4])
 g.rect(q,294.742,-162.042,13.916,15.94)
 g.rect(q,294.153,-181.132,12.832,8.016)
 g.rect(q,313.416,-159.374,5.226,5.327)
 g.rect(q,324.161,-154.008,16.588,.653)
 g.rect(q,288.462,-181.031,2.729,7.84)
 g.rect(q,307.114,-166.05,4.971,5.877)
 for(let t of [-1,1])g.rect(q,305.662+3.491*t,-158.189,.317,9.529)
 g.wall(309.393,-157.834,315.898,-152.784,.376)
 g.wall(309.904,-158.539,316.463,-153.511,.202)
 return true
}

