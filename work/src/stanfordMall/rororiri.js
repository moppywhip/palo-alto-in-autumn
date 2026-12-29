import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {glass,glazing} from '../display.js'
import {sign,pic,textFit} from '../atlas.js'
import {canopy,openPair,letters,wall,rail,milk,black,glow,brass} from './shopfront.js'
import {fasciaY} from './gardenShell.js'
import {rack,desk,runway,partitions,rounded,casework} from './retail.js'
import {leafPot,ring} from './salon.js'
import {jacket,handbag,stack} from './merch.js'

// Pet sweaters, leashes, bow ties and bandanas. The window models
// are tailored shop forms with smooth beech feet and oak tails.
const vanilla=0xf6ebdb,paper=0xf4ecdf,umber=0x694630,honey=0xd3af8b,cocoa=0x653529
const coats=[0x854454,0xa8583f,0xd9a9a0,0xd5b08a,0x86957b,0xaa886d,0xc46645,0x446988]
const collars=[0xe4c69a,0xd5bb91,0xf4dcd5,0x92413c,0x647354]
function form(q,l,k,c,scarf){
 const b=0xc9a875
 for(let i of [-1,1])for(let j of [-1,1]){
  const x=.091*k*i,z=.196*k*j
  q.pole(x,z,.014*k,.236*k,.037*k,b,M.MAPLE,.05*k,7)
  q.ball(x,.031*k,z+.021*k,.039*k,b,M.MAPLE,.029*k,.069*k,6)
 }
 q.ball(0,.274*k,0,.17*k,c,M.FABRIC,.136*k,.321*k,9)
 q.pipe([0,.274*k,.187*k],[0,.493*k,.268*k],.111*k,c,M.FABRIC,.086*k,9)
 q.ball(0,.51*k,.264*k,.142*k,vanilla,M.FABRIC,.144*k,.147*k,9)
 q.ball(0,.476*k,.391*k,.08*k,vanilla,M.FABRIC,.074*k,.079*k,7)
 q.ball(0,.507*k,.453*k,.041*k,umber,M.MATTE,.029*k,.026*k,6)
 for(let s of [-1,1]){
  q.ball(.125*k*s,.548*k,.241*k,.063*k,0xcdb592,M.FABRIC,.104*k,.084*k,7)
  q.ball(.064*k*s,.541*k,.384*k,.015*k,0x3d2c24,M.CHROME,.017*k,.017*k,5)
 }
 q.pole(0,.254*k,.368*k,.045*k,.114*k,scarf,M.FABRIC,.112*k,9)
 q.b.tri(q.p(-.084*k,.413*k,.348*k),q.p(0,.251*k,.31*k),q.p(.081*k,.414*k,.348*k),scarf,M.FABRIC)
 q.pipe([0,.277*k,-.236*k],[0,.382*k,-.361*k],.036*k,b,M.MAPLE,.029*k,7)
 q.pipe([0,.382*k,-.361*k],[.016*k,.469*k,-.337*k],.031*k,b,M.MAPLE,.024*k,6)
 if(l===2){
  for(let j=0;j<3;j++)q.ball(0,.408*k,(j-1)*.074*k,.014*k,scarf,M.FABRIC,.012*k,.014*k,5)
  for(let s of [-1,1])q.box(s*.134*k,.267*k,.037*k,.014*k,.126*k,.129*k,scarf,M.FABRIC)
 }
}
function poster(){
 return pic('ssc.pair',204,318,(g,w,h)=>{
  const oval=(x,y,u,v,c,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,u,v,a,0,TAU);g.fill()}
  g.fillStyle='#efd5b4';g.fillRect(0,0,w,h)
  g.fillStyle='#d4ab83';g.fillRect(0,226,w,92)
  let dark='#443025',red='#984944'
  for(let i of [-1,1]){
   g.save();g.translate(98+i*49,i<0?169:195);g.scale(i<0?1.03:.818,i<0?1.1:.845)
   const C=i<0?'#ffefde':'#b6774e'
   oval(0,17,34,61,i<0?red:'#547077')
   for(let j of [-1,1]){
    oval(j*17,61,10,29,C)
    oval(j*17,89,14,7,C)
    oval(j*28,-38,15,27,dark,-.216*j)
   }
   oval(0,-43,34,31,C)
   oval(0,-34,15,12,'#ffe2c0')
   oval(0,-39,7,6,dark)
   for(let j of [-1,1]){
    oval(j*11,-49,3.5,3.8,dark)
    oval(j*11,-11,12,8,'#e4b98b',j*.358)
    oval(j*11,21,7,4,'#d5816d',j*.773)
   }
   g.restore()
  }
  textFit(g,'rororiri',100,43,159,32,'Serif',535,dark,6)
  textFit(g,'P A L O   A L T O',100,288,111,12,'Sans',604,dark)
 })
}
function front(q,l,{w,door}){
 const h=3.493,a=door-1.017,b=door+1.017
 for(let [x,X]of [[0,.479],[w-.515,w]])wall(q,x,X,0,h,0xdfd8c8,M.STUCCO,.243,.044)
 wall(q,0,w,h,fasciaY-h,paper,M.STUCCO,.263,.071)
 for(let [x,X]of [[.479,a],[b,w-.515]]){
  const W=X-x
  glazing(q,(x+X)*.5,W,.263,h,2,umber,l,-.043,0,.041,.383)
  wall(q,x,X,0,.272,honey,M.MAPLE,.291,.077)
  rail(q,x,X,.278,.321,.072,honey,-.019,M.MAPLE)
 }
 openPair(q,door,-.142,2.022,h,umber,l,{silver:brass,split:2.683})
 canopy(q,.191,2.847,.958,3.067,cocoa,honey,l,{n:3,h:.164,roof:vanilla})
 letters(q,door,4.314,.119,2.856,.741,'rororiri',0x39281f,'Serif',524,1,false)
 if(!l)return
 const blade=q.sub(w-.288,.069,-pi/2)
 blade.box(.396,2.976,0,.84,.387,.083,vanilla,M.METAL)
 for(let side of [0,pi])sign(blade.sub(.396,0,side),0,2.992,.047,.731,.221,'rororiri',umber,'Serif',529)
 for(let [x,h,w]of [[1.72,.433,2.147],[6.972,.479,1.984]]){
  let f=q.sub(x,-.937)
  rounded(f,.007,h,w,.969,.253,honey,M.MAPLE)
  if(x<3){
   form(f.sub(-.392,0,-.436,h+.011),l,1.447,coats[1],vanilla)
   form(f.sub(.411,.124,.241,h+.011),l,1.019,coats[7],0xe2c28b)
  }else{
   form(f.sub(.297,.031,.353,h+.016),l,1.211,coats[4],0x934738)
   handbag(f.sub(-.394,.154,.208,h+.013),coats[1],l,1.454,2)
  }
 }
 let D=q.sub(7.844,-1.773)
 D.box(0,1.629,0,1.118,1.803,.061,honey,M.MAPLE)
 D.front(0,1.629,.037,1.063,1.747,0xffffff,M.POSTER,poster())
}
function bow(q,c){
 q.ball(-.044,.006,0,.061,c,M.FABRIC,.039,.022,4)
 q.ball(.044,.006,0,.061,c,M.FABRIC,.039,.022,4)
 q.box(0,0,.019,.035,.038,.026,tint(c,.784),M.FABRIC)
}
function wallwear(f,l){
 const n=15,R=rng(f.z)
 casework(f.sub(0,.401),4.938,.398,.58,honey,M.MAPLE,honey)
 for(let j=0;j<3;j++){
  let z=.268,y=1.02+j*.477
  f.box(0,y,.209,4.836,.027,.041,brass,M.METAL)
  if(l===2)for(let i=0;i<n;i++){
   let x=.303*(i-7),C=R.pick(j%2?collars:coats),q=f.sub(x,.259,0,y-.034)
   q.box(0,.018,.003,.019,.077,.011,brass,M.METAL)
   if(j===0){
    q.box(0,-.072,0,.241,.147,.055,vanilla,M.MATTE)
    bow(q.sub(0,.041,0,-.064),C)
   }else if(j===1){
    q.box(0,-.036,0,.237,.066,.032,C,M.FABRIC)
    q.b.tri(q.p(-.118,-.065,.009),q.p(.015,-.239,.051),q.p(.118,-.065,.009),C,M.FABRIC)
    q.box(.024,-.11,.046,.029,.059,.009,vanilla,M.FABRIC)
   }else{
    q.box(0,-.192,0,.044,.367,.033,C,M.FABRIC)
    ring(q,0,-.332,.012,.061,brass,M.CHROME,.006,8)
   }
  }
 }
 f.box(0,2.397,.341,4.961,.059,.434,honey,M.MAPLE)
 f.box(0,2.358,.499,4.83,.021,.041,glow,M.GLOW)
}
export const rororiri={
 width:2.028,floor:0xdebf99,tile:M.STRIP_OAK,
 fixtures:[
  [1.72,-.936,2.159,.974],[6.972,-.936,1.993,.968],[7.841,-1.776,1.118,.119],
  [.649,-5.187,.838,5.936],[8.412,-4.857,.855,5.116],
  [3.102,-5.511,1.641,2.736],[6.115,-5.128,1.522,2.139],
  [4.626,-9.853,2.796,.827],[.913,-9.807,1.237,1.054],[8.07,-9.075,1.118,1.906]
 ],
 guests:[[1.8,-4.704,pi*.882,35,0xe2a269],[6.709,-7.484,-1.679,30,0x967361],[4.01,-10.993,1.763,21,0x3a312b]],
 bulbs:[[4.479,-2.889,3.794,1.076],[1.754,-6.473,3.266,.958],[6.868,-6.332,3.313,.881],[4.37,-9.719,4.534,1.032]],
 draw(q,l,s){
  const {w,d}=s
  partitions(q,w,d,4.236,paper)
  front(q,l,s)
  if(!l)return
  for(let x of [1.46,4.553,7.511])runway(q,l,x,-1.112,x,-10.941,4.17,7,umber)
  rack(q.sub(.648,-5.187,-pi/2),5.978,l,coats,1,brass,1.727)
  wallwear(q.sub(w-.183,-4.857,pi/2),l)
  let r=q.sub(3.102,-5.511,-pi/2)
  rounded(r,.023,.638,2.735,1.641,.629,0xc28e69,M.MAPLE)
  rounded(r,.662,.076,2.746,1.654,.629,honey,M.MAPLE)
  let P=rng(1736)
  for(let i=-2;i<=2;i++){
   let x=i*.453
   stack(r.sub(x,.313,0,.741),P.pick(coats),l,P,i%2?2:3)
   if(i%2===0)handbag(r.sub(x,-.297,-.058,.741),coats[i+3],l,.926)
  }
  let t=q.sub(6.115,-5.128)
  rounded(t,.012,.338,1.517,2.136,.428,0xe1c7a9,M.MAPLE)
  form(t.sub(-.047,.397,.407,.353),l,1.232,coats[1],coats[2])
  form(t.sub(.141,-.444,1.91,.354),l,1.345,coats[3],coats[7])
  leafPot(q.sub(.913,-9.807),l,1.271,0xd2ae83)
  leafPot(q.sub(8.066,-9.071),l,1.571,0x876341)
  desk(q.sub(4.626,-9.853),l,2.796,.827,honey,M.MAPLE,vanilla,'rororiri',cocoa)
  const back=q.sub(4.626,.167-d)
  letters(back,0,2.328,.056,2.674,.614,'rororiri',umber,'Serif',545,7,false)
  for(let v of [-1,1]){
   back.box(v*2.367,1.893,.048,1.065,1.471,.086,honey,M.MAPLE)
   back.front(v*2.367,1.891,.098,.989,1.386,0xffffff,M.POSTER,poster())
  }
 }
}
