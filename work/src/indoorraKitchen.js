// The oak shaker display faces University. The pale slab has a waterfall
// return on either end and bridges over three wire stools. The walnut
// galley deeper into the showroom has two columns of full-height vitrines.
import {M,pi,TAU,tint,rng,cos,sin} from './palette.js'
import {glass} from './display.js'
import {pic,textFit} from './atlas.js'
import {dish,plateStack} from './cookware.js'
import {vessel} from './ceramic.js'
import {bar,island,modern,shaker,wIsland,dIsland,wBar,dBar} from './university432Plan.js'

const metal=M.METAL,wood=M.MAPLE,paint=M.MATTE,chrome=M.CHROME,glaze=M.GLAZE
const steel=0xacafb0,bronze=0x725133,oak=0xdab788,dark=0x422f29,walnut=0x805131
const milk=0xfaf6f1,eggshell=0xf4efe6,graphite=0x25282a,black=0x171614
const slab=0xe5ded0,bone=0xd5b18a,stone=M.LIMESTONE
const sides=[-1,1]

// The backsplash and worktop share a warm white quartzite. Branching
// veins vary in opacity and slope, with fine inclusions near the faults.
export function quartz(){
 return pic('432 quartzite',690,342,(g,w,h)=>{
  const r=rng(432401)
  g.fillStyle='#f3efe9';g.fillRect(0,0,w,h)
  function crack(x,y,dy,n,scale,branch){
   for(let i=0;i<n;i++){
    const v=x+r.b(2,11),u=y+dy*(v-x)+r.b(-2.6,2.6)*scale
    if(x>w+11||u>h+20||u< -40)break
    for(let q=0;q<3;q++){
     g.lineWidth=[9*scale,3.8*scale,r.b(.62,2.11)*scale][q]
     g.strokeStyle=q===0?'#b69478':q===1?'#725f4e':'#655e57'
     g.globalAlpha=(q===0?.051:q===1?.055:r.b(.076,.31))*scale
     g.beginPath();g.moveTo(x,y);g.lineTo(v,u);g.stroke()
    }
    if(branch&&r()<.071)crack(v,u,dy+r.b(.21,1.293),r.b(3,21),scale*.65,false)
    x=v;y=u;dy+=r.b(-.114,.146)
   }
  }
  for(let i=0;i<86;i++)crack(r.b(-167,w),r.b(-29,h*1.41),r.b(-1.09,-.261),r.b(7,48),r.b(.171,.889),true)
  for(let i=0;i<16532;i++){
   g.globalAlpha=r.b(.017,.103)
   g.fillStyle=r()<.47?'#987455':'#fff'
   g.fillRect(r()*w,r()*h,r.b(.8,2.3),r.b(.45,2))
  }
  g.globalAlpha=1
 })
}
function controls(coffee){
 return pic(coffee?'432 coffee':'432 combi',264,81,(g,w,h)=>{
  g.fillStyle='#161616';g.fillRect(0,0,w,h)
  textFit(g,coffee?'ESPRESSO':'350°',w*.5,29,101,25,'Sans',400,'#ffe2af',8)
  textFit(g,coffee?'SINGLE':'CONVECTION',w*.5,56,77,11,'Sans',500,'#eee6da',4)
  for(let x of [15,26,48,214,238]){
   g.strokeStyle='#cacbc7';g.lineWidth=1
   g.beginPath();g.arc(x,44,x===48||x===214?6:4,0,TAU);g.stroke()
  }
 })
}
function cooktop(){
 return pic('432 induction',325,207,(g,w,h)=>{
  g.fillStyle='#242528';g.fillRect(0,0,w,h)
  g.strokeStyle='#8a8681';g.lineWidth=.8
  for(let [x,y,r]of [[72,55,36],[68,143,43],[167,84,57],[261,63,46],[266,149,31]]){
   for(let j=0;j<4;j++){
    g.beginPath();g.arc(x,y,r,j*pi*.5+.08,(j+1)*pi*.5-.08);g.stroke()
   }
   g.beginPath();g.moveTo(x-8,y);g.lineTo(x+8,y);g.moveTo(x,y-8);g.lineTo(x,y+8);g.stroke()
  }
  for(let i=0;i<7;i++){
   g.fillStyle=i>4?'#f77d39':'#a9a7a2';g.fillRect(129+i*11,185,6,2)
  }
 })
}
const bottle=[[.416,0,.721],[.734,.021,.758],[.918,.173,.873],[1,.386],[.948,.591],[.689,.698],
 [.394,.746],[.334,.822],[.366,.967],[.445,1],[.339,1,.921],[.293,.885,.456],[.208,.883,.242]]
export function vase(q,l,x,y,z,w,h,c=eggshell){
 vessel(q,x,y,z,w,h,w,c,glaze,bottle,l===2?17:10)
}
export function sprigs(q,l,x,y,z,scale,seed=1486){
 const r=rng(seed),spray=q.sub(x,z,0,y)
 for(let i=0;i<(l===2?4:2);i++){
  const a=TAU*(i+.112)/4
  let pos=[0,-.02,0]
  const br=spray.sub(0,0,a),n=4+Math.floor(r()*4)
  for(let j=1;j<=n;j++){
   const p=[scale*j*.039,scale*(j*.096+j*j*.0038),scale*(j*.032+sin(j*1.31)*.04)]
   br.pipe(pos,p,.0039*scale,dark,wood,.0028*scale,4,false)
   pos=p
   if(j<=1)continue
   const leaf=br.sub(p[0],p[2],j*2.415,p[1])
   const U=scale*r.b(.119,.246),V=scale*r.b(.022,.091)
   leaf.pipe([0,0,0],[U,V,0],.0016*scale,bronze,wood,.001,4,false)
   const c=r.pick([0x304328,0x698250,0x496238,0x9b864e,0x3f5126])
   for(let k=0;k<4;k++){
    const a=k/4,s=k%2?1:-1,v=V*a
    const b=leaf.sub(U*a,0,-s*(.696+.481*r()),v)
    const wide=scale*r.b(.016,.023),len=scale*r.b(.067,.108),lift=scale*r.b(.012,.052)
    let m=b.p(0,0,0),L=m,R=m
    for(let t of [.29,.62,.86,1]){
     const w=wide*sin(pi*t),y=t*lift+.014*sin(pi*t)
     const p=b.p(len*t,y,0),u=b.p(len*t,y-.351*w,-w),h=b.p(len*t,y-.225*w,w)
     const col=tint(c,.652+.425*t)
     const left=[.18,.956,.228],right=[-.151,.941,-.297],shade=tint(col,1.16)
     if(t===.29){
      b.b.tri(m,p,u,col,paint,left)
      b.b.tri(h,p,m,shade,paint,right)
     }else if(t===1){
      b.b.tri(m,p,L,col,paint,left)
      b.b.tri(R,p,m,shade,paint,right)
     }else{
      b.b.quad(m,p,u,L,col,paint,left)
      b.b.quad(R,h,p,m,shade,paint,right)
     }
     m=p;L=u;R=h
    }
   }
  }
 }
}
// Tall, clear glasses on thin stems. A broken highlight on the inside
// edge is also visible when looking through a second layer of glass.
function stem(q,l,x,y,z){
 const c=0xd6d7cd
 q.pole(x,z,y,.007,.038,c,chrome,.031,9)
 q.pole(x,z,y+.006,.093,.0042,steel,chrome,.006,6)
 vessel(q,x,y+.092,z,.092,.105,.092,0x420000,78,[[.13,0],[.82,.223],[1,.45],[.901,.736],[.737,1],[.704,.994],[.924,.456],[.584,.146]],l===2?13:8)
 if(l===2)q.pipe([x+.031,y+.124,z+.029],[x+.023,y+.171,z+.031],.0013,milk,chrome,.001,4)
}
function mugSet(q,l,x,z,y,w){
 if(!l)return
 for(let i=0;i<3;i++)dish(q,l,x+(i-1)*.263*w,z,y,.092,i===1?0xd2b893:milk,true)
}
function oven(q,l,coffee=false){
 // Plane z=0 is the front face of a 60 cm unit inside the cabinet.
 const h=.75
 q.box(0,h/2,-.053,.584,h,.106,black,paint)
 if(!l)return
 q.box(0,.348,.006,.565,.68,.013,coffee?steel:graphite,coffee?metal:glaze,29)
 if(coffee){
  q.box(0,.288,.019,.364,.382,.033,0x424040,metal)
  q.front(0,.296,.038,.261,.298,0x2e2c2c,M.GLASS)
  q.box(0,.464,.089,.111,.057,.118,black,metal)
  for(let s of sides)q.pole(.021*s,.134,.384,.07,.012,steel,chrome,.012,7)
  q.box(0,.429,.128,.095,.015,.079,0xffe9bf,M.GLOW)
  q.box(0,.099,.102,.381,.042,.203,steel,metal)
  dish(q,l,-.013,.149,.121,.071,milk,true)
  if(l===2)for(let j=-7;j<=7;j++)q.flat(j*.021,.121,.114,.006,.139,0x584d42)
 }else{
  q.front(0,.253,.018,.491,.353,0x4c3728,M.GLASS)
  for(let i=0;i<4;i++)q.box(0,.116+.071*i,.024,.411,.007,.012,0x857973,metal)
  for(let s of sides)q.disk(s*.221,.659,.028,.029,.029,0x374043,chrome,12)
  q.box(0,.522,.064,.519,.035,.059,0x676461,chrome)
  for(let s of sides)q.box(s*.227,.522,.036,.031,.033,.065,steel,metal)
  q.front(0,.406,.031,.272,.006,0xf8a255,M.GLOW)
  if(l===2)for(let i=-10;i<=10;i++)q.front(i*.022,.044,.028,.016,.003,0x888480,metal)
 }
 q.front(0,.653,.03,.339,.105,milk,M.LIT,controls(coffee))
}
// Shaker rails project a few millimetres in front of the floating panel.
function door(q,l,x,b,w,h,c,style=0){
 const y=b+h/2
 q.box(x,y,.016,w-.006,h-.006,.032,c,wood,29)
 if(!l)return
 if(style===0){
  const a=Math.min(.059,h*.142)
  q.front(x,y,.033,w-2*a+.001,h-2*a+.001,tint(c,.762),wood)
  q.front(x,y-.002,.035,w-2*a-.016,h-2*a-.018,tint(c,.887),wood)
  for(let s of sides){
   q.box(x+s*(w-a-.006)*.5,y,.041,a,h-.006,.018,tint(c,.994),wood,29)
   q.box(x,y+s*(h-a-.006)*.5,.043,w-2*a-.006,a,.019,tint(c,1.051),wood,29)
  }
 }else if(style===2)for(let i=-2;i<=2;i++)q.box(x+w*i*.187,y,.033,.009,h-.008,.006,0x4f3522,wood,29)
}
function drawers(q,l,x,w,c){
 const H=.258
 for(let i=0;i<3;i++){
  const y=.101+H*i
  door(q,l,x,y,w,H,c,1)
  if(l){
   q.box(x,y+H-.031,.045,w-.052,.018,.024,bronze,metal,29)
   q.front(x,y+H-.028,.058,w-.054,.002,steel,chrome)
  }
 }
}
function spout(q,l,x,y,z,c){
 const n=l===2?15:7
 const k=q.sub(x,z,pi/2,y)
 k.pole(0,0,0,.027,.039,c,chrome,.036,10)
 k.pole(0,0,.019,.297,.017,c,chrome,.017,10)
 k.pole(0,0,.041,.073,.026,c,metal,.024,9)
 k.pipe([0,.093,0],[.043,.169,.032],.007,c,chrome,.007,7)
 let p=[0,.316,0]
 for(let j=1;j<=n;j++){
  const a=j*pi/n,N=[.128*(1-cos(a)),.316+.128*sin(a),0]
  k.pipe(p,N,.013,c,chrome,.013,8,false)
  p=N
 }
 k.pole(.256,0,.234,.083,.015,c,chrome,.015,8)
}
function sink(q,l,w,x,z,c){
 // Open through the worktop. The rolled basin has a real lowered
 // bottom, a recessed strainer, dark cut edges, and a raised faucet.
 const t=q.sub(x,z),H=.914
 const left=w/2+x-.346,right=w/2-x-.346
 for(let [X,Z,W,D]of [[-.346-left/2,0,left,.672],[.346+right/2,0,right,.672],[0,-.26,.692,.152],[0,.262,.692,.148]]){
  t.box(X,H-.023,Z,W,.046,D,slab,stone,51)
  if(l)t.flat(X,H+.001,Z,W,D,milk,M.SIGN,quartz())
 }
 vessel(t,0,H-.204,0,.739,.21,.411,steel,chrome,[[.763,0,.559],[.824,.032,.651],[.904,.21,.737],[1,.971],[.994,1],[.934,.978],[.9,.459],[.871,.146,.728],[.746,.061,.662]],l===2?28:14,.237)
 if(l){
  t.pole(0,-.019,H-.191,.005,.034,0x3c3e3f,metal,.044,14)
  spout(t,l,-.023,H+.004,-.255,c)
 }
}

function oakWall(p,l){
 const w=7.084,h=3.102,wc=3.924,t=.593
 p.box(0,1.576,-.063,w,3.154,.184,0xc1a283,wood,31)
 p.box(0,.063,.31,w-.08,.126,.486,0x805d3f,wood,29)
 p.box(0,.465,.048,wc,.806,.034,dark,wood,1)
 p.box(0,.477,.579,wc,.789,.036,dark,wood,13)
 p.front(0,1.308,.057,wc,.853,milk,M.SIGN,quartz())
 const q=p.sub(0,t)
 for(let i=0;i<6;i++)door(q,l,(i-2.5)*.654,.107,.654,.753,tint(oak,i%2?.979:1))
 sink(p,l,wc,0,.34,0x5e5851)
 // Scalloped edges of the fluted translucent cupboards reveal
 // silhouettes of the plates on their lit shelves.
 for(let i=0;i<7;i++)door(p.sub(0,.608),l,.562*(i-3),2.553,.562,.545,tint(oak,1-.009*(i%3)))
 p.box(0,2.817,.314,wc,.538,.577,0x957454,wood,13)
 for(let y of [1.629,1.929,2.228,2.527])p.box(0,y,.264,wc-.009,.024,.423,oak,wood,61)
 for(let s of sides)p.box(s*1.332,2.081,.262,.027,.896,.441,oak,wood,29)
 if(l){
  for(let y of [1.608,2.496])p.box(0,y,.398,3.779,.011,.049,0xffe4ba,M.GLOW)
  for(let s of sides){
   const x=s*1.645
   mugSet(p,l,x,.352,1.643,.592)
   plateStack(p,l,x,.279,1.943,.265,eggshell,4)
   dish(p,l,x+.094*s,.311,1.943,.142,0xa8987e,true)
   for(let dx of [-.144,0,.144])stem(p,l,x+dx,2.24,.307)
  }
 }
 for(let k=0;k<4;k++){
  const x=(k-1.5)*.66
  for(let s of sides){
   p.box(x+s*.313,2.083,.48,.031,.893,.033,oak,wood,29)
   p.box(x,2.078+s*.435,.481,.592,.033,.037,oak,wood,29)
  }
  if(l===2){
   const X=x+.07*sin(k*3)
   if(k%2)plateStack(p,l,X,.23,1.642,.271,eggshell,6-k)
   else mugSet(p,1,X,.286,1.642,.699)
   for(let j=-17;j<=17;j++){
    const a=x+j*.0168
    p.front(a,2.079,.484,.007,.838,0xbc0000,78)
    // Bright edge on each reed makes the glazing legible behind
    // the clear glass of the street facade.
    p.front(a-.004,2.079,.486,.0029,.838,0xd6cfc3,chrome)
    p.front(a+.005,2.079,.488,.0023,.838,0xaea89d,metal)
   }
  }
  glass(p,x,.591,1.66,2.496,.479,.684)
 }
 // Ovens flank the sink. Tall pantry doors and deep open end
 // shelves continue the grain direction on each side.
 for(let s of sides){
  const a=p.sub(2.752*s,0),b=a.sub(0,.593)
  a.box(0,1.583,.295,1.577,2.958,.561,0x826749,wood,29)
  const u=-s*.489
  oven(a.sub(u,.633,0,.924),l)
  drawers(b,l,u,t,oak)
  b.box(u,.898,.021,t,.043,.056,slab,stone,29)
  door(b,l,u,1.695,t,1.396,oak)
  door(b,l,s*.14,.102,.647,2.992,tint(oak,.969))
  for(let [i,y]of [.114,.786,1.412,1.984,2.553,3.072].entries()){
   const x=s*.624
   b.box(x,y,.019,.321,.039,.068,bone,wood,29)
   if(l&&i<5&&i%2===1)plateStack(b,l,x,.006,y+.021,.201,eggshell,i+1)
  }
  b.box(s*.775,1.641,.027,.024,2.985,.046,oak,wood,29)
  a.box(s*.794,1.541,.242,.024,3.073,.734,tint(oak,.969),wood,31)
 }
 if(!l)return
 for(let i=0;i<3;i++){
  const b=p.sub(1.014+.142*i,.116+.059*i,-.215+i*.117)
  b.disk(0,1.116,.029,.213,.205,tint(0xb0703c,1-.079*i),wood,19)
  b.disk(0,1.111,.037,.204,.193,tint(0xcb9153,1-.071*i),wood,19)
  if(i===0){
   b.box(0,1.326,.024,.049,.174,.031,0xb98952,wood)
   b.disk(0,1.386,.042,.013,.013,0x785633,wood,7)
  }
 }
 vase(p,l,.711,.916,.168,.117,.289)
 vase(p,l,.549,.916,.163,.137,.326,eggBrown)
 const tray=p.sub(-1.257,.271,.281)
 tray.pole(0,0,.916,.027,.185,walnut,wood,.197,16)
 for(let s of sides){
  const h=s<0?.116:.224
  tray.pole(.068*s,0,.943,h,.043,s<0?0xc9b089:0x34332d,glaze,.042,10)
  tray.pole(.068*s,0,.943+h,.032,.047,oak,wood,.044,10)
 }
}
const eggBrown=0xc0a48c
function waterfall(q,l,w,d,h=.938){
 const t=.049
 q.box(0,h-t*.5,0,w,t,d,slab,stone,63)
 if(l)q.flat(0,h+.001,0,w,d,0xffffff,M.SIGN,quartz())
 for(let s of sides){
  q.box(s*(w-t)*.5,.441,0,t,.88,d-.004,slab,stone,63)
  if(l){
   const v=q.sub(s*(w*.5+.001),0,-s*pi/2)
   v.front(0,.456,0,d-.004,.904,eggshell,M.SIGN,quartz())
  }
 }
}
function oakIsland(q,l){
 const w=wIsland,d=dIsland
 waterfall(q,l,w,d)
 q.box(0,.086,-.309,w-.114,.172,.493,walnut,wood,29)
 q.box(0,.489,-.308,w-.112,.783,.607,bone,wood,63)
 q.box(0,.229,-.237,w-.388,.101,.612,0x875a3c,wood,13)
 const a=q.sub(-1.378,.249)
 a.box(0,.497,.017,2.294,.772,.545,dark,wood,12)
 a.front(0,.497,.018,2.26,.777,0xba8e5d,wood)
 for(let i of [-1.5,-.5,.5,1.5])a.box(i*.749,.5,.204,.024,.772,.387,oak,wood,29)
 for(let y of [.111,.492,.868])a.box(0,y,.204,2.238,.03,.418,bone,wood,63)
 a.box(.022,.071,.171,2.251,.112,.419,oak,wood,29)
 if(l){
  for(let j=0;j<5;j++){
   const v=a.sub(.546+j*.03,.144,-.04)
   v.beam([0,.144,0],[j===4?.074:.022,.451,0],.026,.222,j%2?0xe3d2bf:0x9c918b,paint)
  }
  for(let i=0;i<4;i++)a.box(-.805+.013*i,.15+.027*i,.164,.285,.021,.196,i%2?graphite:eggshell,paint)
 }
 const back=q.sub(0,-.617,pi)
 for(let i=-2;i<=2;i++)drawers(back,l,i*.988,.988,tint(oak,.947+.016*i))
 if(!l)return
 // Dark stoneware and two wood canisters on a tray.
 const tray=q.sub(-.937,-.013,.186,.944)
 tray.box(0,.016,0,.651,.025,.356,walnut,wood)
 for(let j=0;j<2;j++){
  let h=.133+j*.057
  tray.pole(.154*j,.012,.03,h,.064,tint(walnut,.811+j*.228),wood,.063,12)
  tray.pole(.154*j,.012,.032+h,.017,.066,dark,wood,.066,14)
 }
 dish(tray,l,-.149,-.024,.028,.192,0x14191a)
 dish(q,l,-1.813,.022,.941,.357,0xe1d4bc)
 for(let j=0;j<6;j++){
  const a=j*2.4,n=.037+.009*j
  q.ball(-1.811+n*cos(a),1.039+j*.013,.009+n*sin(a),.05,j%3?0x7f8f2f:0xe5b94e,paint,.053,.05,9)
 }
 const b=q.sub(1.816,-.009,.29,.94)
 b.box(0,.018,0,.311,.036,.213,0x937957,wood)
 b.box(.01,.04,0,.299,.009,.214,eggshell,paint)
 b.box(.043,.051,.046,.264,.012,.192,0x68615b,paint)
}

function walnutWall(p,l){
 const w=6.372,t=.601,m=3.174
 p.box(0,.075,.28,w-.147,.116,.391,dark,wood,29)
 p.box(0,1.578,.05,w,3.104,.069,0x725133,wood,31)
 p.box(0,3.086,.31,w-.021,.137,.519,walnut,wood,31)
 for(let s of sides){
  const x=2.746*s,u=1.594*s
  // The tall, narrow glass doors have strip lights behind the stiles.
  p.box(u,1.535,.316,.038,2.934,.506,dark,wood)
  p.box(s*3.176,1.515,.318,.022,3.028,.536,walnut,wood)
  for(let a of [-1,0,1]){
   const v=x+a*.415
   p.box(v,1.568,.58,.032,2.914,.043,graphite,metal,29)
   if(a&&l)p.box(v-a*.036,1.584,.241,.011,2.765,.015,0xffdf9d,M.GLOW,13)
  }
  for(let j=0;j<=6;j++){
   const y=.136+j*.478
   p.box(x,y,.32,.826,.029,.474,dark,wood,61)
   if(!l||j===6)continue
   if(j%3===1)for(let i=-2;i<=2;i++)stem(p,l,x+i*.134,y+.016,.326)
   else if(j===2){
    mugSet(p,l,x,.398,y+.016,.866)
    if(l===2)mugSet(p,1,x,.207,y+.016,.741)
   }else if(j===5&&s<0){
    vase(p,l,x+.157,y+.016,.295,.184,.386,0xb38f72)
    vase(p,l,x-.121,y+.016,.313,.212,.247,0xe1dbca)
   }else for(let i of sides)plateStack(p,l,x+i*.147,.309,y+.016,.239,milk,4+((6+i*j)%5))
  }
  glass(p,x,.813,.143,3.003,.589,.243)
 }
 const q=p.sub(0,t)
 for(let s of sides){
  p.box(s*1.974,1.563,.319,.719,2.916,.553,dark,wood,29)
  let v=s*1.963
  if(s>0){
   door(q,l,v,.113,.713,.807,walnut,2)
   oven(q.sub(v,.038,0,.933),l,true)
   door(q,l,v,1.687,.713,1.313,walnut,2)
  }else{
   for(let i of sides)door(q,l,v+i*.177,.114,.351,2.894,walnut,2)
   if(l)for(let i of sides)q.pole(v+i*.066,.076,.923,.56,.007,graphite,metal,.007,6)
  }
 }
 p.box(0,.488,.563,m,.771,.073,0x412e21,wood,13)
 sink(p,l,m,0,.351,0x57504b)
 for(let i=-2;i<=2;i++)door(q,l,i*.628,.112,.626,.748,tint(0x837669,1+.027*i),1)
 const backsplash=p.sub(0,.096)
 for(let i=-3;i<=3;i++){
  const x=i*.446
  backsplash.front(x,1.248,.011,.446,.685,0xded7cb,M.SIGN,quartz())
  if(l){
   backsplash.box(x,1.564,.129,.436,.017,.272,bronze,metal,61)
   if(i){
    backsplash.box(x,1.258,.113,.427,.019,.241,0x4c3526,wood,61)
    if(i%2)for(let j=-1;j<=1;j++)stem(backsplash,l,x+j*.129,1.267,.137)
    else mugSet(backsplash,l,x,.153,1.273,.417)
   }
   if(i!==3)backsplash.box(x+.223,1.242,.111,.018,.658,.237,dark,wood,13)
  }
 }
 p.box(0,1.646,.419,3.096,.153,.381,walnut,wood)
 p.box(0,2.334,.316,2.144,1.22,.409,slab,stone)
 p.front(0,2.334,.527,2.134,1.213,milk,M.SIGN,quartz())
 for(let s of sides){
  const x=1.322*s
  for(let [i,y]of [1.725,2.193,2.634].entries()){
   p.box(x,y,.29,.471,.028,.376,0x533622,wood,61)
   if(l){
    p.box(x,y-.019,.379,.311,.007,.042,0xffdaa8,M.GLOW,29)
    if(i===0)plateStack(p,l,x,.271,y+.016,.212,bone,5)
    else for(let dx of [-.073,.073])stem(p,l,x+dx,y+.016,.288)
   }
  }
  if(l){
   p.box(s*.518,2.334,.53,.006,1.216,.008,0xc4b8a5,stone)
   p.box(s*.763,1.555,.286,1.514,.013,.037,0xffdfaa,M.GLOW)
  }
 }
}
function walnutIsland(q,l){
 const w=wBar,d=dBar
 waterfall(q,l,w,d)
 q.box(0,.501,-.183,w-.116,.769,.687,dark,wood)
 q.box(0,.086,-.197,w-.192,.119,.604,graphite,metal,29)
 for(let i=-13;i<=13;i++){
  let x=i*.133
  q.box(x,.498,.193,.128,.78,.074,tint(walnut,.889+.062*cos(i*1.9)),wood,29)
 }
 const back=q.sub(0,-.536,pi)
 for(let i=-1;i<=1;i++)drawers(back,l,i*1.179,1.169,walnut)
 q.box(-.459,.944,-.104,.924,.009,.541,0x272829,glaze)
 if(!l)return
 q.flat(-.459,.952,-.104,.923,.54,milk,M.SIGN,cooktop())
 const pan=q.sub(-.698,-.137,.337,.954)
 vessel(pan,0,0,0,.284,.077,.284,0x757573,chrome,[[.705,0],[.882,.336],[1,.946],[.981,1],[.934,.956],[.809,.44],[.659,.217]],17)
 pan.beam([-.123,.041,0],[-.394,.117,0],.017,.032,steel,metal)
 pan.beam([-.232,.071,0],[-.405,.119,0],.022,.036,graphite,metal)
 const tray=q.sub(.989,.007,.332,.941)
 tray.box(0,.023,0,.439,.043,.384,bone,wood)
 vase(tray,l,.065,.046,.022,.204,.489,0x416145)
 sprigs(tray,l,.059,.521,.019,.932)
 dish(q,l,1.432,-.053,.942,.272,graphite)
 for(let j=0;j<4;j++)q.ball(1.442+.068*cos(j*2),1.029+j*.008,-.032+.064*sin(j*2),.049,0x8c9c44,paint,.048,.049,8)
}
export function displayKitchens(f,l){
 oakWall(shaker(f),l)
 oakIsland(island(f),l)
 walnutWall(modern(f),l)
 walnutIsland(bar(f),l)
}
