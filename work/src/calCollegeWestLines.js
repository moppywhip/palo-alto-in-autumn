// The old timber line runs from Yale to the first campus end of
// Staunton Court. Each transformer pot hangs to one side of the mast.
import {M,pi,sin,cos} from './palette.js'
import {bollard} from './calAshPlan.js'
const arms=0x795840,wire=0x29282a,silver=0xa4a69a,dark=0x53504c
const masts=[
 [-308.578,-208.177,12.491,true],
 [-279.066,-208.41,12.873,false],
 [-264.136,-208.208,12.912,true],
 [-239.04,-207.942,11.932,false]
]
const drop=[-270.677,-189.716,8.973]
export function span(f,l,x,z,y,X,Z,Y,r,sag){
 const pt=t=>[x+(X-x)*t,y+(Y-y)*t-4*sag*t*(1-t),z+(Z-z)*t]
 const n=l?9:3
 for(let i=0;i<n;i++)f.pipe(pt(i/n),pt((i+1)/n),r,wire,M.MATTE,r,4,false)
}
export function light(q,l,h){
 const p=q.sub(0,0,-.08,h)
 p.pipe([0,-1.251,.183],[0,.451,2.017],.032,silver,M.METAL,.037,6)
 const arm=t=>[0,.632*sin(1.53*t),.101+3.766*t]
 for(let i=0;i<5;i++)p.pipe(arm(i/5),arm((i+1)/5),.05,silver,M.METAL,.041,l?8:5,false)
 p.ball(0,.607,4.032,.204,dark,M.METAL,.126,.433,l?10:7)
 p.ball(0,.509,4.071,.181,0xfff1cd,M.GLOW,.066,.352,l?10:7)
}
function wood(q,l,h,lamp){
 q.pole(0,0,.102,h-.063,.158,0x623d2c,M.BARK,.113,l?10:6)
 for(let y of [.631,.824,1.103,1.21])q.pole(0,0,y,.056,.161,0xd0a652,M.METAL,.16,l?9:6,false)
 q.box(0,h-.329,0,.179,.154,1.642,arms,M.PLANK)
 if(lamp)light(q,l,9.672)
 if(!l)return
 for(let j=-1;j<2;j++){
  const z=j*.632
  q.pole(0,z,h-.253,.286,.047,0xbfc1b6,M.GLAZE,.079,7)
  if(j)q.pipe([0,h-1.422,.064],[0,h-.372,z],.024,silver,M.METAL,.025,5)
 }
 q.pole(.131,.094,.166,6.502,.034,silver,M.METAL,.034,6)
 q.pole(-.07,.144,.167,7.172,.041,wire,M.MATTE,.041,7)
 for(let y of [2.359,3.716,5.188,6.748,7.13,9.608])q.pole(0,0,y,.051,.174,dark,M.METAL,.173,9,false)
 q.box(.131,2.067,.15,.197,.433,.112,0x9a917d,M.METAL)
 q.box(.034,6.578,.141,.334,.665,.218,0x85847d,M.METAL)
 q.box(-.064,7.138,.081,.59,.122,.147,arms,M.PLANK)
 if(!lamp)return
 q.box(-.286,10.88,-.031,.751,.136,.443,arms,M.PLANK)
 q.pole(-.413,.012,10.927,.883,.291,silver,M.METAL,.293,11)
 for(let y of [11.13,11.724])q.pole(-.413,.011,y,.047,.305,0xb6b5ad,M.METAL,.303,11,false)
 q.pole(-.493,-.019,11.806,.242,.068,dark,M.GLAZE,.039,7)
 q.pipe([-.493,12.061,-.011],[-.037,h-.028,.656],.018,wire,M.METAL,.017,5)
 if(l===2){
  const loop=t=>[-.445+.253*cos(t),7.101+.254*sin(t),.041]
  for(let j=0;j<13;j++)q.pipe(loop(j*2*pi/13),loop((j+1)*2*pi/13),.044,wire,M.MATTE,.044,6,false)
 }
}
export function lines(f,l,g){
 for(let [i,[x,z,h,lamp]]of masts.entries()){
  if(g){bollard(g,f,x,z,.181);continue}
  wood(f.sub(x,z),l,h,lamp)
  if(!i)continue
  const [u,v,y]=masts[i-1]
  span(f,l,x,z,7.186,u,v,7.153,.029,.497)
  span(f,l,x,z+.098,7.682,u,v+.072,7.763,.022,.319)
  if(!l)continue
  for(let j=-1;j<2;j++)span(f,l,x,z+j*.632,h,u,v+j*.632,y,.014,.371)
  span(f,l,x,z-.141,6.316,u,v-.067,6.395,.023,.237)
  if(i===1||i===2)span(f,l,x,z,6.345,x-.814,-211.841,i===1?4.373:3.811,.015,.252)
 }
 if(g){bollard(g,f,...drop.slice(0,2),.161);return}
 const [x,z,h]=drop
 const p=f.sub(x,z,.1)
 p.pole(0,0,.053,h,.154,arms,M.BARK,.094,l?9:6)
 p.box(.015,7.726,0,.947,.099,.179,arms,M.PLANK)
 for(let r of [-1,1])span(f,l,...masts[2].slice(0,2),7.76+.357*r,x+r*.208,z,7.981,.02,.375)
 span(f,l,x,z,7.732,-282.678,-173.433,5.784,.019,.535)
}
