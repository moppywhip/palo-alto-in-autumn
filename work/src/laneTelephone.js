import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

const travertine=0xe3d3b9,faience=0xcdaf7a,sand=0xe6c98f,trim=0x8e9c9a,basalt=0x989899
// Shallow relief panels in buff clay over blue-green slips. The motif at
// the end piers faces up, the one below the nameplate is turned sideways.
function anthemion(f,x,y,z,w,h,l){
 f.box(x,y,z,w,h,.076,0x8b9993,M.STONE,29)
 if(!l)return
 let stamp=pic("Bryant-palmette",93,98,(g,w,h)=>{
  g.fillStyle="#e0c092";g.strokeStyle="#a78a63";g.lineWidth=1.1
  for(let s of [-1,1]){
   g.save()
   g.translate(46.5,83);g.scale(s,1)
   g.beginPath()
   g.moveTo(0,-1);g.bezierCurveTo(6,-7,19,-13,26,-2);g.bezierCurveTo(39,14,10,18,17,3);g.lineTo(10,2)
   g.bezierCurveTo(7,9,6,15,0,12);g.lineTo(0,-1);g.fill();g.stroke()
   for(let i=0;i<3;i++){
    g.beginPath()
    g.moveTo(3+i*8,-10);g.bezierCurveTo(15+i*8,-49,23+i*6,-32,35+i*3,-41)
    g.bezierCurveTo(51+i*2,-53,35+i*2,-79+i*8,22+i*6,-58+i*7)
    g.bezierCurveTo(12+i*8,-52,2+i*10,-21,3+i*8,-10);g.fill();g.stroke()
   }
   g.beginPath()
   g.moveTo(0,-16);g.bezierCurveTo(1,-60,21,-58,21,-71);g.quadraticCurveTo(16,-79,7,-76)
   g.quadraticCurveTo(6,-82,0,-82);g.closePath();g.fill();g.stroke()
   g.restore()
  }
 })
 sign(f,x,y,z+.041,w-.009,h-.009,stamp)
}
function motif(q,l,w,h){
 for(let j=0;j<3;j++)anthemion(q,(j-1)*w/3,h,.166,w/3-.009,.347,l)
 if(l===2)for(let s of [-1,1])q.box(0,h+.198*s,.178,w+.023,.051,.085,sand,M.STONE)
}
function rail(f,x,y,l){
 let q=f.sub(x,.012,0,y)
 const w=2.739,h=.937
 q.box(0,-.124,.349,w,.258,.693,travertine,M.STONE)
 q.box(0,-.249,.348,w-.068,.019,.619,0x839699,M.STONE)
 for(let j=0;j<4;j++){
  let u=(j-1.5)*.728
  q.box(u,-.33,.318,.203,.205,.596,sand,M.STONE)
  q.beam([u,-.562,.009],[u,-.337,.523],.226,.183,faience,M.STONE)
  if(l===2){
   anthemion(q,u,-.327,.622,.188,.166,l)
   q.box(u,-.304,.313,.249,.049,.683,travertine,M.STONE)
  }
 }
 for(let a of [q.sub(0,.69),q.sub(-w/2,.342,pi/2),q.sub(w/2,.342,-pi/2)]){
  let W=a.a===q.a?w:.691
  for(let Y of [.051,h])a.box(0,Y,0,W,.097,.074,iron,M.METAL)
  if(!l)continue
  let n=round(W/.118)
  for(let j=0;j<=n;j++)a.box(W*(j/n-.5),h/2,0,.032,h,.032,iron,M.METAL)
  if(l===2){
   a.box(0,.741,.016,W,.041,.038,iron,M.METAL)
   for(let u of W>1?[-1.128,0,1.128]:[0]){
    a.ring(u,.454,.031,.169,.184,.049,iron,M.METAL,12,0,TAU)
    a.disk(u,.454,.034,.058,.061,faience,M.STONE,9)
   }
  }
 }
}
function architrave(q,l,w,b,t,doorway){
 for(let [i,sw,depth] of [[0,.319,.083],[1,.141,.137],[2,.051,.179]]){
  let c=i===1?faience:travertine
  q.box(0,t+sw*.475,depth/2,w+sw*2,sw,depth,c,M.STONE)
  if(!doorway&&i!==1)continue
  for(let s of [-1,1])q.box((w+sw)*s*.5,(b+t)/2,depth/2,sw,t-b,depth,c,M.STONE)
 }
 if(!l)return
 if(doorway)for(let s of [-1,1]){
  let x=s*(w/2+.226)
  q.box(x,4.956,.084,.468,.096,.198,faience,M.STONE)
  q.box(x*.992,4.842,.082,.263,.268,.172,travertine,M.STONE)
  if(l===2)for(let j=0;j<21;j++){
   let y=.143+.197*j
   q.beam([x-.053,y,.153],[x+.047,y+.097,.153],.036,.026,sand,M.STONE)
   q.beam([x+.047,y+.097,.153],[x-.053,y+.196,.153],.036,.026,sand,M.STONE)
  }
 }
 for(let s of [-1,1])anthemion(q,s*(w/2+.15),t-.123,doorway?.172:.047,.226,.217,l)
 let n=round((w+.359)/.294)
 for(let j=0;j<n;j++)anthemion(q,(w+.359)*((j+.5)/n-.5),t+.165,.146,(w+.359)/n-.009,.202,l)
}
function telephone(b,r,l){
 const f=new Frame(b,182.186,55.765,pi/2),w=17.59,h=10.223
 // The 1929 office is much lower than the various rear additions. The
 // tiled pitch is 3.31 m from the eave to the high point in the LiDAR.
 f.box(0,6.749,-7.794,w,13.492,7.066,travertine,M.TRAVERTINE)
 f.box(0,4.994,-3.583,w,9.99,1.511,travertine,M.TRAVERTINE)
 f.box(0,13.497,-7.794,w+.021,.154,7.109,0xc8bdb1,M.STONE)
 f.box(0,9.938,-2.243,w,.288,4.598,travertine,M.STONE)
 for(let s of [-1,1]){
  let a=f.sub(w*s/2,-2.193,-s*pi/2)
  panel(a,-2.233,2.233,0,10.044,travertine,M.TRAVERTINE)
  a.b.tri(a.p(-2.233*s,9.984,0),a.p(2.233*s,9.984,0),a.p(2.233*s,13.576,0),travertine,M.TRAVERTINE)
  a.beam([2.314*s,13.771,.009],[-2.264*s,10.297,.009],.229,.373,paper,M.STONE)
  let v=f.sub(8.729*s,-4.27)
  v.box(0,11.746,0,.217,4.127,.322,travertine,M.STONE)
 }
 let spans=[[-6.217,1.821],[-2.59,1.998],[0,1.998],[2.59,1.998],[6.217,1.821]]
 for(let upper of [false,true]){
  let z=upper?5.266:0,t=upper?9.151:4.32
  let holes=spans.map(([x,W])=>[x,upper?1.367:W,upper?(abs(x)>5?5.89:6.067):(x<-5?.156:1.16),t])
  walls(f,-w/2,w/2,z,upper?10.082:5.266,holes,travertine,M.TRAVERTINE)
  for(let [x,W,y,T] of holes){
   let a=f.sub(x,0),isDoor=!upper&&x<-5,isEnd=abs(x)>5
   let q=reveal(a,0,W,y,T,isDoor?.718:.277,travertine,M.STONE)
   if(isDoor){
    door(q,0,0,W,4.303,iron,l,0,true,23,true,.592)
    q.front(0,3.645,.139,W-.087,1.323,0x272921,M.METAL)
    if(l)for(let j=-4;j<=4;j++)q.box(j*.19,3.61,.168,.046,1.354,.031,0x78644c,M.METAL)
    sign(q,0,3.338,.217,.798,.302,"529",paper,"Fraunces",570,8)
    lantern(q,0,3.911,.362,l,.095)
    for(let s of [-1,1]){
     a.box(s*1.451,1.696,.041,.226,.216,.074,0x433f35,M.METAL)
     if(l)sign(a,s*1.451,1.696,.082,.184,.062,'529',paper,'Sans',510)
    }
   }else{
    pane(q,0,W,y,T,upper?2:1,trim,23,l,0,upper?7.269:3.473,.069,0xb4bec0)
    if(l){
     q.box(0,T-.461,.061,W,.078,.107,trim,M.METAL)
     for(let j of [-1,1])q.box(W*j/6,T-.231,.059,.041,.468,.099,trim,M.METAL)
     if(!upper)for(let j of [-1,1])q.box(j*W/3,3.888,.055,.067,.849,.076,trim,M.METAL)
    }
    if(upper||!isEnd)a.box(0,y-.087,.064,W+.341,.15,.204,travertine,M.STONE)
   }
   architrave(a,l,W,y,T,!upper&&isEnd)
   if(isEnd){
    if(upper)rail(f,x,5.903,l)
    else motif(a,l,1.628,4.952)
   }
  }
 }
 panel(f,-4.961,w/2,0,1.117,basalt,M.STONE,.009)
 panel(f,-w/2,-7.399,0,1.117,basalt,M.STONE,.009)
 for(let s of [-1,1]){
  let x=7.967*s,q=f.sub(x,0)
  if(l)anthemion(q,0,1.417,.031,.638,.307,l)
  q.pole(0,.187,7.728,2.217,.077,0x696d69,M.METAL,.078,6)
  q.pipe([0,9.839,.179],[0,10.061,.696],.078,0x696d69,M.METAL)
  q.box(0,7.772,.19,.231,.436,.256,iron,M.METAL)
  q.box(0,8.009,.184,.308,.095,.334,0x625f59,M.METAL)
  q.pipe([0,7.813,.282],[0,7.663,.455],.098,iron,M.METAL,.062)
 }
 course(f,0,9.976,0,w,travertine,[[0,.153,.221],[.081,.094,.429],[.137,.092,.82,.842]])
 if(l)for(let i=0;i<26;i++){
  let x=w*((i+.5)/26-.5)
  f.box(x,9.781,.096,.221,.237,.223,faience,M.STONE)
  if(l===2)anthemion(f,x,9.776,.233,.189,.194,l)
 }
 tiles(f,0,h,-4.23,w+.212,5.035,3.357,0x9f563b,l)
 let g=new Frame(b)
 let steps=[[193.474,217.61,49.223,64.71,14.793],[217.61,248.967,46.95,64.282,16.194],[219.674,238.59,49.015,63.432,18.051]]
 for(let [x,X,z,Z,H] of steps){
  g.box((x+X)/2,H/2,(z+Z)/2,X-x,H,Z-z,0xd9cfb8,M.STUCCO)
  g.box((x+X)/2,H-.055,(z+Z)/2,X-x+.154,.147,Z-z+.164,0x969389,M.METAL)
  if(!l||x>219)continue
  let n=round((X-x)/2.585)
  for(let j=0;j<n;j++){
   let u=x+(j+.5)*(X-x)/n
   g.box(u,H-2.156,Z+.018,1.639,2.061,.126,0xa39b8b,M.STONE)
   if(l===2)for(let k=0;k<12;k++)g.front(u,H-2.964+k*.14,Z+.085,1.544,.091,0x655e54)
  }
 }
 if(l){
  f.sub(w/2,-8.428,-pi/2).box(0,8.454,.047,3.021,5.15,.095,tint(travertine,.92),M.STONE)
  for(let i=0;i<4;i++){
   let u=199.31+4.314*i
   g.box(u,15.291,55.233,3.692,1.135,5.022,0x918e85,M.METAL)
  }
 }
}
export const telephoneBlocks={64451:telephone}

