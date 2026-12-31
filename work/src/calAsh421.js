// UMe Tea occupies a small recessed bay behind a real brick barrel.
import {M,pi,TAU,cos,sin,tint} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {room,glazing,entry,counter,tablet} from './display.js'
import {tiles} from './millwork.js'
import {shell,service,downpipe,shutter,units,enamel,ink} from './calAshMasonry.js'
import {pendant,edgeLights} from './calAshShop.js'

const a=-46.409,b=-38.837,z=13.212,end=32.654
const cream=0xeedcbb,rose=0xd38492,brown=0x63372e,pink=0xf2acb4,navy=0x34313b,red=0xb6634a,
 clay=0xae6748,milk=0xa97148,yellow=0xf5bc63,mint=0x96bd9c,porcelain=0xf8f0dc
const R=2.217,h=1.767,rise=2.089,deep=1.104
function opening(q,l){
 const n=l===2?42:20
 const p=(i,t=0,z=0)=>q.p((R+t)*cos(i*pi/n),h+(rise+t)*sin(i*pi/n),z)
 const cap=i=>q.p((R+.241)*cos(i*pi/n),4.719,0)
 const wall=0x964b3d
 for(let i=0;i<n;i++){
  q.b.quad(p(i+1,.241),p(i,.241),cap(i),cap(i+1),wall,M.BRICK)
  q.b.quad(p(i,0,0),p(i,.241,0),p(i+1,.241,0),p(i+1,0,0),0xc9a18a,M.STONE)
  q.b.quad(p(i,0,-deep),p(i,0,0),p(i+1,0,0),p(i+1,0,-deep),tint(wall,.743),M.BRICK)
  if(l){
   const u=i+.064,v=i+.944
   q.b.quad(p(u,.003,.012),p(u,.239,.012),p(v,.239,.012),p(v,.003,.012),tint(red,.91+.12*cos(4.713*i)),M.MATTE)
  }
 }
 const W=q.len/2
 for(let s of [-1,1]){
  q.box(s*(R+.116),h*.5,-deep/2,.232,h,deep,wall,M.BRICK,13)
  q.box(s*(W+R+.232)/2,2.361,-deep/2,W-R-.232,4.712,deep,wall,M.BRICK,13)
  q.box(s*(W-.099),2.536,-1.587,.188,5.074,3.231,0x9c503f,M.BRICK,31)
  q.box(s*(W-.095),5.059,-1.591,.224,.083,3.255,0x7e4336,M.STONE,31)
  if(l){
   q.box(s*(R+.729),2.516,.061,.187,.464,.123,0x455541,M.METAL,31)
   q.box(s*(R+.729),2.527,.144,.112,.334,.13,0xf2d58f,M.GLOW,31)
  }
 }
 q.box(0,4.709,-1.539,q.len-.241,.137,3.234,brown,M.PLANK,61)
 tiles(q,0,4.749,-3.029,q.len-.376,3.262,1.231,clay,l===2?1:0)
 for(let s of [-1,1]){
  const x=s*(W-.113)
  q.beam([x,4.931,.051],[x,6.196,-3.116],.216,.297,0x8c4939,M.BRICK)
 }
 q.box(0,5.211,-3.111,q.len,1.653,.221,0x9e563d,M.BRICK,31)
}
function title(q,l){
 const x=-.621
 q.box(x,4.281,.073,.568,.422,.106,rose,M.METAL,31)
 q.box(.448,4.281,.086,1.531,.412,.107,0x514040,M.METAL,29)
 if(!l)return
 sign(q,x,4.281,.138,.493,.31,'UMe',enamel,'Script',540,-4)
 sign(q,.448,4.282,.152,1.496,.405,'优米茶铺',0xffefe0,'Heiti TC',800,4,false,true)
 // A separate raised tea cup in the place of the printed mascot.
 const f=q.sub(-1.154,.142)
 f.pole(0,0,4.071,.336,.118,porcelain,M.MATTE,.171,8,'end')
 f.pole(0,0,4.389,.037,.179,rose,M.MATTE,.171,8,'end')
 f.pipe([0,4.376,0],[.097,4.592,.037],.019,porcelain,M.MATTE,.019,5)
 f.disk(0,4.233,.154,.071,.068,rose,M.MATTE,9)
}
function cups(k){
 return pic('421 tea '+k,k?188:355,k?241:188,(g,w,h)=>{
  const paper=['#f1c4bc','#dea2b2','#adcfb7'],dark='#733543'
  g.fillStyle=paper[k];g.fillRect(0,0,w,h)
  g.fillStyle='#ffeee1';g.fillRect(0,h*.487,w,h*.513)
  textFit(g,['UMe TEA','Fruit Tea','Milk Tea'][k],w/2,h*.147,w*.79,h*.19,'Fraunces',660,dark,1)
  const m=k?3:6
  for(let i=0;i<m;i++){
   const x=w*(i+.5)/m,y=h*(.777+.071*sin(2*i))
   const d=17+4*cos(3*i)
   g.fillStyle=i%2?'#41454a':dark
   g.fillRect(x+6,y-h*.437,4,h*.223)
   g.fillStyle=['#bf7a61','#e78578','#699b75','#dfa549','#e29bad','#bc9653'][(i+2*k)%6]
   g.beginPath();g.moveTo(x-d,y-h*.29);g.lineTo(x+d,y-h*.29)
   g.lineTo(x+.71*d,y);g.lineTo(x-.71*d,y);g.fill()
   g.fillStyle='white';g.fillRect(x-d-3,y-h*.308,d*2+6,7)
   for(let v of [-1,0,1]){
    g.fillStyle='#6e493d';g.beginPath()
    g.arc(x+v*6,y-7-3*cos(i+v),2.7,0,TAU);g.fill()
   }
  }
  textFit(g,'PALO ALTO',w/2,h*.915,w*.619,h*.052,'Sans',570,dark,5)
 })
}
function teaRoom(q,l){
 const p=q.sub(0,-deep)
 p.box(0,3.514,-.073,4.614,2.079,.174,cream,M.STUCCO,29)
 p.arch(-.379,2.013,.024,1.494,1.137,0x3a2924,M.PLANK,18)
 if(!l)return p.front(0,1.284,0,4.457,2.483,0x48332c,M.GLASS)
 entry(p,-.379,.012,1.284,2.618,brown,l,'421',false,2.288)
 for(let [x,w,i]of [[-1.656,1.243,1],[1.266,1.947,2]]){
  p.box(x,.398,0,w,.732,.167,brown,M.PLANK,29)
  glazing(p,x,w,.731,2.552,i,navy,l,0,2.309,.043,.282)
  p.front(x,1.738,.116,.592,.774,enamel,M.SIGN,cups(i))
 }
 room(p,4.581,3.149,7.721,0xe8c6aa,0xc3926a,0xf2dfcf)
 const bar=p.sub(.184,-4.179)
 counter(bar,3.799,1.123,1.266,0xcb7e85,enamel)
 tablet(bar,1.122,.313,1.133,l)
 for(let i=-1;i<=1;i++){
  const x=1.173*i
  bar.box(x,2.342,-2.765,1.16,.799,.069,ivory,M.METAL,31)
  bar.front(x,2.343,-2.727,1.124,.713,enamel,M.SIGN,cups(0))
  pendant(bar,x,.351,3.113,2.017,0xeab184,.136)
 }
 for(let i=0;i<7;i++){
  const x=i*.217-1.393,c=[milk,pink,yellow,mint][i%4]
  bar.pole(x,.312,1.13,.168,.043,c,M.MATTE,.057,7,'end')
  if(l===2){
   bar.pole(x,.312,1.301,.018,.062,porcelain,M.MATTE,.062,6,'end')
   bar.pipe([x,1.302,.313],[x+.019,1.411,.336],.007,navy,M.MATTE,.007,4,false)
  }
 }
 edgeLights(p,l,-.031,-1.328,3.127,3.712,3)
}
function outside(f,l,g){
 const q=f.sub(-42.281,10.623,pi-.036,.139)
 if(g)return g.rect(q,0,0,2.081,.434,.026)
 if(!l)return
 for(let i of [-1,1]){
  q.box(.741*i,.609,0,.05,1.176,.053,ink,M.METAL,31)
  q.box(.741*i,.019,0,.179,.039,.476,ink,M.METAL,31)
 }
 q.box(0,.854,0,2.106,1.123,.059,rose,M.METAL,31)
 q.front(0,.849,.038,2.051,1.078,0xf4efea,M.SIGN,cups(0))
}
const ivory=0xe6d9c4
export function tea(f,l,g){
 outside(f,l,g)
 if(g)return
 const q=shell(f,a,b,z,end,4.556,0xc3a58f)
 opening(q,l)
 title(q,l)
 teaRoom(q,l)
 if(!l)return
 const rear=f.sub((a+b)/2,end),side=f.sub(a,0,pi/2)
 for(let x of [-3.461,3.41])downpipe(rear,l,x,4.546)
 service(rear,l,-.411,.041,0x654b38)
 shutter(side,l,24.227,2.194,.059,2.299,.736,0xb2a086)
 units(f,l,4.52,[[-44.76,18.123,1.083,1.047,.563],[-42.804,20.783,1.317,2.267,.524],[-44.97,23.772,1.388,1.678,.459],[-42.867,29.264,1.864,1.887,.741]])
}
