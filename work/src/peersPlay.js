// Play plan L3.0, with the two structures fitted to the aerial and
// their heights checked against the laser returns. +z runs down a chute.
import {M,pi,TAU,cos,sin,rng} from './palette.js'
import {fixture} from './fixture.js'
import wave from '../geo/fixtures/peersWave.json' with {type:'json'}
import curve from '../geo/fixtures/peersCurve.json' with {type:'json'}
import slide from '../geo/fixtures/peersSlide.json' with {type:'json'}
import {rocker} from './scottPlay.js'

const green=0x105442,teal=0x1b6551,khaki=0xc9a87e,bed=0x51453b
const red=0xab4131,chrome=0x97998b,deep=0x223630,half=pi/2
function chute(q,l,g,model){
 const low=model===wave,width=low?.702:.402,h=low?1.236:1.993
 if(g){
  if(model===curve){
   for(let i=0;i<7;i++){
    const t=i/6
    g.post(q,.411*sin(t*TAU)*sin(t*pi),t*3.86,.472)
   }
  }else g.rect(q,0,low?1.49:1.93,2*width,low?2.99:3.87,.024)
  return
 }
 fixture(q,l,model)
 for(const s of [-1,1]){
  q.box(s*(width-.018),h+.406,-.036,.151,.893,.161,khaki,M.PLA)
  q.pipe([s*width,h+.821,-.038],[s*width*.691,h+1.083,-.038],.079,khaki,M.PLA,.081,l?8:4)
 }
 q.box(0,h+1.084,-.038,1.44*width,.142,.159,khaki,M.PLA)
}
function platform(f,l,g,h,top){
 if(g){g.rect(f,0,0,1.35,1.35,.039);return}
 f.box(0,h-.082,0,1.349,.141,1.339,bed,M.METAL)
 for(const x of [-.644,.644])for(const z of [-.644,.644]){
  f.pole(x,z,-.052,top+.052,.064,green,M.METAL,.064,l?10:6)
  f.pole(x,z,top,.041,.069,teal,M.METAL)
  if(l>1)for(const y of [h-.091,h+.185,h+.936]){
   f.pole(x,z,y,.069,.078,teal,M.METAL)
   f.box(x+.075*Math.sign(x),y+.031,z,.017,.024,.028,chrome,M.METAL)
  }
 }
}
function rail(q,l,w,h,solid=false){
 q.box(0,h-.068,0,w+.024,.133,1.161,bed,M.METAL)
 for(const s of [-1,1]){
  const z=.555*s
  for(const y of [.173,.973])q.pipe([-w/2,h+y,z],[w/2,h+y,z],.034,teal,M.METAL)
  if(l){
   const n=Math.ceil(w/(solid?.169:.129))
   for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5)
    if(solid)q.box(x,h+.555,z,w/n-.011,.824,.066,khaki,M.PLA)
    else q.pipe([x,h+.16,z],[x,h+.965,z],.016,green,M.METAL,.016,5,false)
   }
  }else q.box(0,h+.558,z,w,.765,.047,solid?khaki:teal,M.METAL)
 }
}
function climbingNet(f,l,g){
 if(g){g.rect(f,0,.629,1.147,1.272);return}
 const cord=(u,t)=>[.51*u+.056*sin(t*pi)*cos(u*2),2.043*(1-t),1.197*t-.077*sin(pi*t)]
 const paint=0xa83425
 for(let i=0;i<=4;i++)for(let j=0;j<=7;j++){
  const u=(i-2)/2,t=j/7,p=cord(u,t)
  if(i)f.pipe(p,cord(u-.5,t),.021,paint,M.FABRIC,.021,l?6:3,false)
  if(j)f.pipe(p,cord(u,t-1/7),.021,paint,M.FABRIC,.021,l?6:3,false)
  if(l>1)f.ball(...p,.047,0x663534,M.PLA,.04,.04,6)
 }
}
function stairs(q,l,g,h,size){
 if(g){g.rect(q,0,size*.5,1.071,size,.042);return}
 const n=Math.round(h/.18)
 for(const s of [-1,1]){
  q.beam([s*.531,.031,size],[s*.531,h-.112,0],.124,.074,bed,M.METAL)
  q.pipe([s*.531,.713,size],[s*.531,h+.774,0],.031,teal,M.METAL)
  for(let j=0;j<=n;j++){
   const y=h*(1-j/n),z=j*size/n
   q.pole(s*.531,z,y-.085,.855,.018,green,M.METAL)
  }
 }
 for(let j=0;j<n;j++)q.box(0,h*(1-(j+1)/n)+.038,(j+.5)*size/n,1.064,.078,size/n+.013,bed,M.METAL)
}
function canopy(f,l,g,hip){
 if(g)return
 const peak=3.972,y=3.232
 if(hip){
  for(let i=0;i<4;i++){
   const q=f.sub(0,0,i*half)
   q.b.tri(q.p(-.89,y,.89),q.p(.89,y,.89),q.p(0,peak,0),khaki,M.PLA)
   q.box(0,y,.891,1.815,.104,.052,green,M.METAL)
   q.pipe([-.89,y,.89],[0,peak,0],.044,teal,M.METAL)
   if(l)for(let j=1;j<=6;j++){
    const t=j/7,r=.89*(1-t)
    q.pipe([-r,y+(peak-y)*t,r],[r,y+(peak-y)*t,r],.009,0xb59268,M.PLA,.01,4,false)
   }
  }
  f.ball(0,peak,0,.089,teal,M.PLA)
 }else{
  for(const a of [0,pi]){
   const q=f.sub(0,0,a)
   q.beam([-.86,y,0],[0,peak,0],.118,1.759,0x665043,M.PLANK)
   q.b.tri(q.p(-.864,y,.851),q.p(.864,y,.851),q.p(0,peak,.851),khaki,M.PLANK)
   if(l)for(let j=1;j<7;j++)q.box(0,y+j*.099,.862,1.685-j*.219,.013,.035,0x997a59,M.PLANK)
  }
 }
}
function bridge(f,l,g,w,h){
 if(g)g.rect(f,0,0,w,1.118)
 else rail(f,l,w,h,true)
}
function school(f,l,g){
 const h=1.993
 // Two rows of towers and the long bridge with alternating tan slats.
 for(const v of [-18.24,-12.55])platform(f.sub(28.997,v),l,g,h,3.36)
 for(const v of [-17.453,-12.55])platform(f.sub(35.052,v),l,g,h,3.393)
 for(const [u,v,w] of [[28.997,-15.395,4.39],[35.052,-15.0,3.61]])
  bridge(f.sub(u,v,half),l,g,w,h)
 bridge(f.sub(32.025,-17.837,.129),l,g,4.801,h)
 const edge=f.sub(28.997,-12.55)
 if(!g){
  for(const s of [-1,1]){
   edge.pipe([s*.65,3.31,.64],[0,3.994,.64],.066,teal,M.METAL)
   edge.pipe([s*.65,3.31,-.64],[0,3.994,-.64],.066,teal,M.METAL)
  }
  edge.pipe([0,3.994,-.64],[0,3.994,.64],.062,teal,M.METAL)
 }
 chute(edge.sub(0,.68),l,g,curve)
 chute(f.sub(28.362,-18.37,half+.328),l,g,slide)
 chute(f.sub(28.362,-16.678,half+.294),l,g,curve)
 climbingNet(edge.sub(-.67,0,half),l,g)
 stairs(f.sub(35.052,-18.104,pi),l,g,h,2.96)
 const rock=f.sub(35.052,-11.821)
 if(g)g.rect(rock,0,.442,1.225,.981)
 else{
  rock.beam([0,.062,.944],[0,h,0],.229,1.22,0x85796b,M.STONE)
  if(l){
   const r=rng(19054)
   for(let i=0;i<16;i++){
    const t=(i+.29)/16
    rock.ball(r.b(-.458,.458),.133+1.84*t,1.063-.925*t,r.b(.074,.136),
     r.pick([0x5e524b,0xae8a5e,0x817764]),M.STONE,.073,.104,7)
   }
  }
 }
}
function tot(f,l,g){
 for(const [v,hip] of [[-14.373,true],[-17.305,false]]){
  const q=f.sub(7.213,v)
  platform(q,l,g,1.236,3.258)
  canopy(q,l,g,hip)
 }
 const tunnel=f.sub(7.213,-15.839)
 if(g)g.rect(tunnel,0,0,1.089,1.661)
 else{
  const N=l?16:9
  for(let j=0;j<N;j++){
   const p=(i,z)=>tunnel.p(.521*cos(TAU*i/N),1.721+.521*sin(TAU*i/N),z)
   tunnel.b.quad(p(j,-.838),p(j+1,-.838),p(j+1,.838),p(j,.838),khaki,M.PLA)
  }
  for(const t of [-.838,.838])for(let i=0;i<N;i++){
   const a=j=>[.524*cos(TAU*j/N),1.721+.524*sin(TAU*j/N),t]
   tunnel.pipe(a(i),a(i+1),.045,teal,M.METAL,.044,6)
  }
 }
 const small=f.sub(10.729,-14.373)
 platform(small,l,g,1.236,2.638)
 bridge(f.sub(8.972,-14.373),l,g,2.255,1.236)
 chute(small.sub(.674,0,-half),l,g,wave)
 stairs(f.sub(7.213,-13.702),l,g,1.236,1.874)
 chute(f.sub(7.213,-17.982,pi),l,g,wave)
 // Low counting spinners and outward-facing play window.
 if(g)return
 const abacus=small.sub(0,.628)
 for(let j=0;j<3;j++){
  const y=1.526+j*.255
  abacus.pipe([-.481,y,0],[.481,y,0],.027,green,M.METAL)
  for(let i=-1;i<=1;i++){
   const x=.269*i
   abacus.pipe([x-.122,y,0],[x+.122,y,0],.119,khaki,M.PLA,.119,l?9:5)
   if(l>1)abacus.disk(x,y,.123,.051,.058,(i+j)%2?green:red,M.MATTE,10)
  }
 }
 for(const s of [-1,1])abacus.box(s*.504,1.808,0,.167,1.12,.105,teal,M.PLA)
 abacus.box(0,2.323,0,.93,.111,.117,green,M.PLA)
}
function swings(f,l,g,count,h){
 const gap=1.771,halfSpan=(count*gap+.598)*.5
 const iron=0x367366
 for(const s of [-1,1]){
  if(g)g.post(f,halfSpan*s,0,.084)
  else{
   f.pole(halfSpan*s,0,0,h,.066,iron,M.METAL)
   f.ball(halfSpan*s,h,0,.077,teal,M.METAL)
  }
 }
 if(!g)f.pipe([-halfSpan,h,0],[halfSpan,h,0],.062,iron,M.METAL)
 for(let i=0;i<count;i++){
  const q=f.sub((i-(count-1)/2)*gap,0)
  if(g){g.rect(q,0,0,.609,.233,.06);continue}
  const baby=h<2.5,y=baby?.631:.455
  for(const s of [-1,1]){
   q.pipe([s*.374,h,0],[s*.227,y+.082,0],.013,chrome,M.METAL,.012,6)
   for(let j=0;j<4;j++){
    const a=t=>[s*.234*t,y+.079*t*t,0]
    q.beam(a(j*.25),a((j+1)*.25),.031,.21,deep,M.PLA)
   }
   if(baby)q.box(s*.213,y+.172,0,.046,.218,.251,deep,M.PLA)
  }
  if(baby)for(const s of [-1,1])q.box(0,y+.245,s*.111,.423,.098,.038,deep,M.PLA)
  if(l>1)q.flat(0,-.009,0,.893,1.746,0x5e5a48,M.PLAY_MAT)
 }
}
export function playArea(f,l,g){
 const p=f.sub(0,0,0,.151)
 school(p,l,g)
 tot(p,l,g)
 swings(p.sub(20.924,-30.606),l,g,4,2.845)
 swings(p.sub(6.599,-31.885),l,g,4,2.209)
 for(const [u,v,a] of [[19.191,-5.601,.922],[23.72,-4.667,-.728],[6.23,-11.232,.617]]){
  const q=p.sub(u,v,a)
  if(g)g.rect(q,0,0,1.01,.49)
  else rocker(q,l)
 }
}
