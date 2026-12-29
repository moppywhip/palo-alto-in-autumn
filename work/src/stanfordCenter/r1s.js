// Fixed display cars. Wheelbase 121.1 inches, body length 200.8 inches.
// The rocker, wheel reveals and shoulder share one longitudinal section
// table. Only the lights, handles and brightwork are on top of the skin.
import {M,TAU,pi,cos,sin,max,sqrt} from '../palette.js'
import {skin,plate} from '../motors.js'
import {sign} from '../atlas.js'

const paint=58,glazing=59,black=0x17191b,iron=0x3a3b42,dark=0x111416
const silver=0xc2c8ca,lens=0x29383d,led=0xe1fbfb,red=0xab1514,yellow=0xeda51b
const P=pi/2,sides=[-1,1],R=.419,F=1.61,B=F-3.076
const lift=(x,a)=>sqrt(max(0,1-((x-a)/.547)**4))
const cut=x=>max(lift(x,B),lift(x,F))
function arch(q,l,c){
 const n=l>0?26:12
 const profile=[[-2.536,.739,.564,1.148],[-2.511,.842,.504,1.174],[-2.445,.923,.422,1.176],[-2.321,.976,.363,1.174]]
 for(let a of [B,F]){
  for(let i=0;i<=n;i++){
   const x=a-.547*cos(i*pi/n)
   profile.push([x,.996,.314+.683*cut(x),1.171-(x+1.45)*.017])
  }
  if(a===B)profile.push([-.727,.993,.304,1.16],[-.21,.994,.304,1.155],[.427,.992,.304,1.145],[.896,.993,.31,1.133])
 }
 profile.push([2.272,.986,.332,1.088],[2.405,.937,.399,1.075],[2.51,.834,.468,1.038],[2.544,.717,.498,1.012])
 const path=profile.map(([x,w,y,h])=>{
  const u=cut(x)
  return [[x,y+.013,w-.173],[x,y,w-.024],[x,y+.048,w+.013],[x,y+.171-.109*u,w+.012],
    [x,y+.204-.116*u,w+.008],[x,y+.211-.117*u,w-.023],
    [x,h*.822+(y+.126)*.178,w+.009],[x,h,w+.003],[x,h+.049,w-.011],
    [x,h+.082,w-.048],[x,h+.096,w-.138],[x,h+.114,0]]
 })
 for(let s of sides){
  const a=path.map(row=>row.map(([x,y,z])=>q.p(x,y,z*s)))
  for(let [i,j,k,m]of [[0,2,dark,M.MATTE],[1,5,black,M.MATTE],[4,6,iron,M.METAL],[5,10,c,paint],[9,12,c,paint]])
   skin(q.b,a.map(row=>row.slice(i,j)),s,m,k)
  const f=q.sub(.041,0,s<0?pi:0)
  f.box(0,.335,.942,1.937,.094,.132,black,M.METAL)
  if(l){
   f.front(0,.363,1.01,1.816,.016,0x696969,M.CHROME)
   sign(f,.734*s,.582,1.002,.338,.043,'RIVIAN',silver,'Avenir Next',700,7)
   for(let [x,y]of [[.242,1.057],[-.819,1.085]]){
    f.box((x-.041)*s,y,1,.181,.044,.016,black,M.METAL)
    f.box((x-.041)*s,y+.004,1.011,.153,.034,.009,c,paint)
   }
   for(let x of [-.96,.129,1.204]){
    let end=x<-.85||x>1?.977:.371
    q.beam([x,1.205,s*.972],[x,1.097,s*1.004],.009,.014,black,M.MATTE)
    q.beam([x,1.097,s*1.004],[x,end,s*1.005],.008,.006,iron,M.MATTE)
   }
  }
 }
 q.box(0,.394,0,4.287,.231,1.482,black,M.MATTE)
 q.box(0,.82,0,4.852,.557,1.418,dark,M.MATTE)
}
function wheels(q,l,x){
 const n=l===2?38:l===1?22:14
 for(let s of sides){
  let f=q.sub(x,.991*s,s<0?pi:0,R)
  f.pipe([0,0,-.263],[0,0,-.034],R,black,M.MATTE,R,n)
  f.pipe([0,0,-.034],[0,0,0],R,0x252729,M.MATTE,R-.039,n)
  f.disk(0,0,.003,.286,.286,black,M.METAL,n)
  f.ring(0,0,.007,.254,.254,.014,0x696d70,M.CHROME,n,0,TAU)
  if(!l)continue
  f.ring(0,0,.003,.359,.359,.012,0x282b2c,M.MATTE,n,0,TAU)
  f.disk(0,0,.006,.213,.213,0x5c6064,M.METAL,n)
  f.box(-.149*s,.002,.017,.088,.193,.031,yellow,M.METAL)
  for(let j=0;j<5;j++){
   let a=j*TAU/5+.107
   const p=(u,v,z)=>f.p(u*cos(a)-v*sin(a),v*cos(a)+u*sin(a),z)
   for(let b of [-1,1]){
    let part=[p(.048,b*.004,.041),p(.235,b*.069,.039),p(.212,b*.102,.04),p(.034,b*.036,.049)]
    f.b.quad(...(b>0?part:part.reverse()),0x1e2227,M.METAL)
    if(l===2)f.beam([.056*cos(a)-b*.027*sin(a),b*.027*cos(a)+.056*sin(a),.047],
      [.219*cos(a)-b*.096*sin(a),b*.096*cos(a)+.219*sin(a),.049],.009,.009,silver,M.CHROME)
   }
  }
  f.disk(0,0,.055,.071,.071,0x24282b,M.METAL,n)
  for(let k of sides)for(let i of sides)f.beam([0,.035*k,.059],[.023*i,0,.059],.008,.008,yellow,M.METAL)
 }
}

function cabin(q,l,c){
 // Swept screen with a low leading lip. Over the doors the glass
 // recedes 112 mm before turning up to the dark panoramic roof.
 const belt=[[-2.493,1.221,.85],[-2.313,1.224,.945],[-1.492,1.216,.95],[-.75,1.207,.95],[.006,1.185,.949],[.766,1.178,.917],[1.266,1.156,.84]]
 const top=[[-2.327,1.797,.721],[-2.192,1.84,.818],[-1.492,1.848,.837],[-.779,1.847,.838],[-.12,1.846,.839],[.413,1.828,.824],[.538,1.794,.768]]
 for(let s of sides){
  const map=([x,y,w])=>q.p(x,y,s*w)
  const panel=belt.map(([x,y,w],i)=>{
   let [X,Y,W]=top[i]
   return [[x,y-.104,w-.036],[x,y+.037,w],[X,Y-.079,W+.022],[X,Y-.017,W],
    [X,Y,W-.04],[X,Y+.006,W-.055],[X,Y+.033,W-.109],[X,Y+.053,0]].map(map)
  })
  for(let [i,j,col,m]of [[0,2,black,paint],[1,3,lens,glazing],[2,4,black,paint],[3,5,silver,M.CHROME],[4,8,dark,glazing]])
   skin(q.b,panel.map(path=>path.slice(i,j)),s,m,col)
  for(let [a,b,at,y,u,v]of [[-1.358,-1.347,.223,1.257,1.77,c],[.098,.065,.128,1.22,1.766,black],[-2.331,-2.17,.085,1.258,1.765,black],[1.223,.521,.081,1.185,1.765,black]]){
   let D=a>1?.048:0
   const pos=(x,h,w)=>q.p(x,h,s*(w-D))
   const p=[pos(a-at/2,y,.957),pos(a+at/2,y,.957),pos(b+at/2,u,.873),pos(b-at/2,u,.873)]
   q.b.quad(...(s>0?p:p.reverse()),v,paint)
  }
  if(l){
   q.pipe([1.092,1.202,s*.855],[.943,1.336,s*1.072],.035,dark,paint,.042,8)
   q.box(.907,1.367,s*1.073,.177,.114,.211,black,paint)
   q.box(.907,1.383,s*1.073,.182,.061,.213,c,paint)
   q.box(.813,1.364,s*1.074,.011,.089,.188,0x859093,M.CHROME)
   q.box(-.824,1.889,s*.729,2.73,.023,.053,black,M.METAL)
   q.box(-2.364,1.807,s*.415,.171,.067,.823,dark,paint)
  }
 }
 for(let [s,rows]of [[1,[[1.285,1.196,.832],[1.217,1.288,.873],[.559,1.753,.787],[.458,1.841,.721]]],
   [-1,[[-2.462,1.217,.886],[-2.481,1.339,.883],[-2.39,1.734,.812],[-2.308,1.842,.766]]]]){
  const panel=rows.map(([x,y,w])=>[-1,-.76,-.34,0,.34,.76,1].map(t=>q.p(x+.094*s*(1-t*t),y,w*t)))
  skin(q.b,panel,-s,glazing,lens)
 }
 q.box(-2.141,1.856,0,.329,.046,1.439,black,paint)
}
function bar(p,x,y,z,w,h,c,m=M.GLOW){
 p.front(x,y,z,w,h,c,m)
 for(let s of sides)p.disk(x,y+s*h/2,z,w*.5,w*.5,c,m,14)
}
function ends(q,l,c,road){
 const f=q.sub(2.522,0,-P),t=q.sub(-2.515,0,P)
 for(let [p,tail]of [[f,false],[t,true]]){
  // Continue the double curvature of the fender around to the lamp.
  const edge=tail?1.229:1.102
  const stations=[[-1.003,-.264],[-.968,-.124],[-.916,-.057],[-.817,-.004],[-.732,.023],
   [-.62,.03],[-.284,.043],[0,.049],[.284,.043],[.62,.03],[.732,.023],[.817,-.004],[.916,-.057],[.968,-.124],[1.003,-.264]]
  let face=stations.map(([x,z])=>{
   const t=x*x,g=.083*t
   return [
    p.p(x*.828,.293+g,-.241+z),p.p(x*.945,.348+g,-.056+z),
    p.p(x*.993,.39+g,-.01+z),p.p(x,.543+g,.012+z),
    p.p(x,.551+g,.002+z),p.p(x*.996,.729,.005+z),
    p.p(x*.993,.923,.011+z),p.p(x*.993,1.07,.006+z),
    p.p(x*.954,edge-.014,-.014+z),p.p(x*.855,edge+.033,-.078+z),
    p.p(x*.693,edge+.034,-.267+z)]
  })
  for(let [i,j,col,m] of [[0,4,black,M.MATTE],[3,5,iron,M.METAL],[4,11,c,paint]])
   skin(p.b,face.map(points=>points.slice(i,j)),1,m,col)
  const color=tail?red:led,center=tail?1.074:.963
  for(let i=1;i<stations.length;i++){
   const edge=(j,y,d)=>{let [x,z]=stations[j];return [x*1.007,y,z+d]}
   for(let [offset,h,col,m]of [[.019,tail?.121:.11,dark,glazing],[.024,tail?.057:.052,color,tail?paint:M.GLOW]]){
    let b=center-h/2,t=b+h
    p.b.quad(...[edge(i-1,b,offset),edge(i,b,offset),edge(i,t,offset),edge(i-1,t,offset)].map(t=>p.p(...t)),col,m)
   }
   if(i>3&&i<12)p.beam(edge(i-1,.45,.015),edge(i,.45,.015),.121,.046,dark,M.MATTE)
  }
  if(!tail)for(let s of sides){
   bar(p,s*.577,.933,.061,.227,.228,black,glazing)
   bar(p,s*.577,.933,.067,.195,.221,led)
   bar(p,s*.577,.933,.071,.159,.222,lens,glazing)
   for(let j of [-1,1])p.front(s*.577,.929+.061*j,.076,.128,.049,silver,M.CHROME)
   if(l)p.front(s*.577,1.037,.076,.122,.013,led,M.GLOW)
  }
  if(l){
   p.box(0,.663,.068,.341,.172,.026,black,M.MATTE)
   if(road)p.front(0,.663,.083,.307,.15,0xffffff,M.SIGN,plate(7))
   else sign(p,0,.663,.084,.23,.065,'R1S',0xe7e9e9,'Avenir Next',680,5)
   for(let j of sides){
    p.pipe([j*.497,.326,-.09],[j*.497,.36,-.017],.064,iron,M.METAL,.061,10)
    p.box(.813*j,.571,-.034,.138,.041,.097,tail?red:iron,M.METAL)
   }
  }
 }
 if(l){
  sign(t,0,.891,.067,.883,.052,'R I V I A N',silver,'Avenir Next',790,8)
  t.box(0,1.186,.053,.32,.036,.014,black,M.METAL)
  for(let i of sides)for(let s of sides)f.beam([0,1.142,-.135+.07*i],[s*.048,1.144,-.135],.01,.011,yellow,M.METAL)
 }
}
export function r1s(q,{paint:c,road=false},l){
 arch(q,l,c)
 cabin(q,l,c)
 ends(q,l,c,road)
 wheels(q,l,B)
 wheels(q,l,F)
}
