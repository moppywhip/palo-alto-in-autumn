// The tall waiting room, lower baggage wing and open arcade at 95
// University. Local x goes north along the tracks. Front faces east.
import {M,pi,cos,sin,abs,rng,tint,round} from './palette.js'
import {seatRow} from './benches.js'
import {Frame} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,glazing} from './display.js'
import {bench,bin} from './props.js'
import {bush,greens} from './garden.js'
import {platformY} from './stationPlan.js'
import {stationType} from './depotShelter.js'
const ochre=0xf0dcba,lip=0xffeed0,cream=0xf1dfbb,buff=0xe1cea5
const umber=0x584032,brown=0x7c5138,wood=0xab754b,terra=0x9f4c3c,rust=0x7b403a
const floor=0xbfb49c,brick=0x803e2c,metal=0x434642
const frame=0x626961,bronze=0x886846,brass=0xd8b970,alloy=0x9f9e92,tin=0xc6c3bc
const lit=0xffde9a,clear=0x587872,white=0xfff4de,black=0x201c1a
const hall=b=>new Frame(b,-234.314,-74.436,-pi/2,platformY)
const depth=9.938,lo=-10.443,hi=19.172,length=hi-lo
const shut=25.814,finish=44.851,end=-20.881
const height=7.881,belt=4.153,base=5.973,cap=1.515
const slats=[[-5.221,.82,3.344],[5.221,.82,3.344],[10.176,.82,2.771],[16.505,1.047,2.37],[-14.745,.009,3.546]]
const stands=[[-17.526,2.1],[-9.141,2.155],[-3.484,2.183],[4.821,2.205],[12.727,2.178],[23.216,2.187]]
const board=-3.486
const bins=[8.207,24.367,-8.216]
export function depotWalls(g){
 const f=hall(null)
 g.rect(f,(lo+hi)/2,-depth/2,length,depth,.071)
 g.rect(f,(lo+end)/2,-4.941,lo-end,7.926,.071)
 g.rect(f,(shut+finish)/2,-5.679,finish-shut,8.426,.066)
 for(const [x,z,w] of slats)g.rect(f,x,z,w,.624,.07)
 for(const [x,z,w] of slats)seatRow(g,f.sub(x,z),'Depot',Math.floor(w/.8),.811)
 for(const x of bins)g.post(f,x,x>20?-1.638:.668,.342)
 for(const [x,z]of stands)g.post(f,x,z,.117)
 // A passenger waiting for the kiosk can step out of the through line.
 g.rect(f,18.598,.624,1.081,1.123,.084)
 for(let z of [-2.369,-3.521])g.rect(f,19.635,z,.875,1.233,.102)
 g.post(f,board,3.984,.105)
 g.rect(f,15.007,.689,1.699,.86,.079)
 g.rect(f,10.775,2.634,.31,.271,.083)
 g.rect(f,-14.802,-9.447,9.882,1.024,.074)
}
function porthole(q,x,l){
 const y=5.971
 q.disk(x,y,.025,.852,.852,umber,M.METAL,30)
 q.disk(x,y,.036,.748,.748,0x3a4c51,M.GLASS,30)
 q.ring(x,y,.159,.794,.794,.057,bronze,M.METAL,32,0,2*pi)
 if(l)for(let j=0;j<32;j++){
  const a=j*pi/16,h=(j+1)*pi/16
  for(const r of [.851,.794]){
   const v=(t,o)=>q.p(x+r*cos(t),y+r*sin(t),o)
   q.b.quad(v(a,.158),v(h,.158),v(h,.024),v(a,.024),tint(brown,r<.8?.82:1),M.METAL)
  }
 }
 for(const j of [-1,0,1]){
  q.box(x,y+j*.762,.111,2.356,.063,.246,brown,M.METAL)
  q.box(x,y+j*.762,.204,2.289,.017,.061,terra,M.METAL)
 }
 if(l)for(let i=-3;i<=3;i++)q.box(x+.176*i,y,.068,.018,1.436-.137*abs(i),.036,frame,M.METAL)
}
function crown(f,l){
 // The rake and fascia turn vertically at the baggage end only.
 const h=height-cap,w=length-cap,a=hi-cap,n=l===2?24:12
 f.box((lo+hi)/2,(base+belt)/2,-depth/2,length,base-belt,depth,ochre,M.STUCCO)
 f.box(lo+w/2,(height+base)/2,-depth/2,w,height-base,depth,ochre,M.STUCCO)
 f.box(hi-cap/2,(base+h)/2,-depth/2,cap,h-base,depth,ochre,M.STUCCO)
 const p=(j,r,z)=>f.p(a+r*cos(j*pi/(2*n)),h+r*sin(j*pi/(2*n)),z)
 for(const [r,R,z,Z,c]of [[0,cap,0,-depth,ochre],[cap-.023,cap+.133,.084,-depth-.084,lip],[cap-.138,cap-.089,.011,-depth-.011,buff]]){
  for(let j=1;j<=n;j++){
   for(const plane of [z,Z]){
    const A=p(j-1,R,plane),B=p(j,R,plane),C=p(j,r,plane)
    if(r)f.b.quad(A,B,C,p(j-1,r,plane),c,M.STUCCO)
    else f.b.tri(A,B,C,c,M.STUCCO)
   }
   if(r<=0)continue
   f.b.quad(p(j-1,R,z),p(j-1,R,Z),p(j,R,Z),p(j,R,z),c,M.STUCCO)
  }
 }
 f.box(lo+w*.5,height+.055,-depth/2,w,.154,depth+.166,lip,M.STUCCO)
 f.box(hi+.054,(base+h)/2,-depth/2,.152,h-base,depth+.16,lip,M.STUCCO)
 for(const s of [1,-1]){
  const q=s===1?f:f.sub(0,-depth,pi)
  porthole(q,15.877*s,l)
  for(const [y,len,start,t]of [[height-.115,w,lo,.051],[6.791,26.802,lo,.072],[5.054,26.188,lo,.057]]){
   q.box((start+len*.5)*s,y,.013,len,t,.054,t>.066?brown:buff,M.STUCCO)
  }
  // Six narrow transom lights above the canopy and the painted fascia.
  for(let j=-3;j<=3;j++){
   const x=j*2.106,h=.91
   q.box(x,4.758,.033,2.076,h,.093,bronze,M.METAL)
   q.front(x,4.756,.084,1.994,h-.09,j%2?0x7a7768:0x60716f,M.GLASS)
   if(l)for(let i=-3;i<=3;i++){
    q.box(x+.267*i,4.749,.091,.016,h-.09,.021,0x989885,M.METAL)
    if(j%2)q.box(x,4.739+.097*i,.096,1.994,.014,.021,0x949383,M.METAL)
   }
   for(let k of [-1,1])q.pole(x+k*1.048,.077,4.296,.929,.102,lip,M.STUCCO,.1,9)
  }
 }
}
function blocks(q,x,w,y,Y,z,l){
 const h=Y-y,c=(y+Y)/2
 q.box(x,c,z-.06,w+.083,h+.111,.108,0x774f3a,M.METAL)
 q.front(x,c,z,w,h,0x83a19a,M.GLASS)
 if(l){
  const n=round(w/.239),m=round(h/.239),a=w/n,d=h/m
  for(let j=0;j<n;j++){
   const u=x+(j+.5)*a-w/2
   q.box(u-.5*a,c,z+.024,.018,h,.028,0xaea792,M.METAL)
   if(l===2)for(let k=0;k<m;k++){
    const b=y+(k+.5)*d
    q.front(u,b,z+.012,a-.022,d-.024,tint(0x728987,.846+.116*sin(j+7*k)),M.GLASS)
    q.front(u-.018,b+.378*d,z+.016,a*.602,.013,0xcfcdc1,M.METAL)
    q.front(u-.37*a,b-.016,z+.018,.014,d*.686,0xbab9a5,M.METAL)
   }
  }
  for(let j=0;j<=m;j++)q.box(x,y+j*d,z+.031,w,.018,.022,0xb6ae9a,M.METAL)
 }
 q.box(x,y-.066,z-.011,w+.241,.079,.205,lip,M.STONE)
}
function doors(f,l){
 // Three varnished leaves with small glazed panels and steel kick plates.
 for(let i=-1;i<=1;i++){
  const x=i*1.047,q=f.sub(x,-.01)
  q.box(0,.497,0,1.035,.982,.119,wood,M.PLANK)
  q.box(0,2.433,0,1.035,.207,.119,wood,M.PLANK)
  q.box(0,.156,.019,1.026,.296,.116,metal,M.METAL)
  for(const k of [-1,1])q.box(k*.436,1.65,0,.165,1.386,.121,wood,M.PLANK)
  if(l)glass(q,0,.732,.941,2.406,0,.372)
  if(!l)q.front(0,1.677,.012,.713,1.438,clear,M.GLASS)
  if(!l)continue
  q.box(.379,1.11,.081,.07,.274,.058,brass,M.METAL)
  q.pipe([.379,1.031,.108],[.379,1.21,.124],.019,brass,M.CHROME)
  q.box(0,2.417,.134,.289,.052,.081,frame,M.METAL)
 }
 if(l)glazing(f,0,3.164,2.528,3.916,3,frame,l,.062,2.931,.05,.431)
 else f.front(0,3.212,.048,3.132,1.41,clear,M.GLASS)
}
function windows(q,l){
 const w=7.461
 q.box(0,4.021,-.141,w*2,.267,.288,ochre,M.STUCCO)
 doors(q,l)
 for(let s of [-1,1]){
  const x=s*5.491
  q.box(4.546*s,.424,-.126,5.939,.858,.26,brick,M.BRICK)
  q.box(4.561*s,.83,.012,5.953,.065,.115,terra,M.STONE)
  q.box(2.537*s,2.372,-.158,1.969,3.113,.255,buff,M.STUCCO)
  blocks(q,s*2.532,1.846,.889,3.886,.033,l)
  if(l)glazing(q,x,3.87,.87,3.892,4,frame,l,.057,2.613,.037,.538)
  else q.front(x,2.38,.011,3.91,3.148,clear,M.GLASS)
  if(l)q.box(x,1.766,.095,3.861,.044,.068,alloy,M.METAL)
  for(const x of [1.641,3.489,7.426]){
   q.pole(x*s,.11,.858,3.05,.106,lip,M.STUCCO,.112,10)
   q.pole(x*s,.11,3.846,.077,.128,bronze,M.METAL,.128,11)
  }
 }
}

function ceilingLight(q,x,z,l){
 const f=q.sub(x,z,pi/6)
 f.pole(0,0,3.765,2.665,.039,metal,M.METAL)
 f.pole(0,0,3.067,.761,.401,lit,M.GLOW,.401,6)
 for(const [h,r]of [[3.023,.398],[3.229,.423],[3.763,.443],[3.824,.316],[3.877,.189],[4.66,.146],[4.859,.117]]){
  f.pole(0,0,h,.048,r,tin,M.METAL,r,h<4?6:9)
 }
 f.pole(0,0,2.958,.069,.21,tin,M.METAL,.303,6)
 if(l)for(let j=0;j<6;j++)f.pole(.379*cos(j*pi/3),.379*sin(j*pi/3),3.026,.74,.021,metal,M.METAL)
}
function room(f,l){
 if(!l)return
 f.box(0,6.14,-depth*.5,15.462,1.547,depth-.05,0xc1b69d,M.STUCCO)
 f.flat(0,.008,-depth*.5,15.772,depth-.223,0xab896b,M.TERRAZZO)
 for(const s of [-1,1]){
  const q=f.sub(s*7.425,-depth*.5,s*pi/2)
  q.box(0,2.923,-.211,depth-.433,5.83,.386,buff,M.STUCCO)
  q.box(0,.535,-.047,depth-.431,1.093,.148,wood,M.PLANK)
  q.box(0,1.093,.032,depth-.417,.051,.193,brown,M.STONE)
  for(const u of [-3.057,3.057]){
   q.box(u,3.99,.131,2.59,.898,.195,brown,M.METAL)
   for(let j=0;j<12;j++)q.box(u,3.604+j*.069,.242,2.428,.037,.083,0x504134,M.METAL)
  }
  for(const h of [5.164,5.271])q.box(0,h,.092,9.636,.041,.356,terra,M.STONE)
  if(s<0){
   q.box(0,.502,.956,8.755,1.002,.895,wood,M.PLANK)
   q.box(0,1.047,.945,8.878,.121,.964,umber,M.PLANK)
   for(let i=-3;i<=3;i++){
    q.box(i*1.126,.545,1.413,1.028,.724,.04,brown,M.PLANK)
    q.box(i*1.126,.545,1.433,.913,.613,.029,wood,M.PLANK)
   }
   q.disk(0,3.157,.125,.667,.667,bronze,M.METAL,36)
   q.disk(0,3.157,.134,.591,.591,white,M.MATTE,36)
   for(let i=0;i<12;i++){
    const v=r=>[r*cos(i*pi/6),3.157+r*sin(i*pi/6),.147]
    q.beam(v(.447),v(.563),.033,.032,brown)
   }
   q.beam([0,3.157,.162],[.322,3.295,.162],.063,.028,black)
   q.beam([0,3.157,.168],[-.38,3.399,.168],.046,.027,black)
   for(const h of [2.941,3.151,3.36])for(const u of [-1.16,1.16])q.box(u,h,.105,1.086,.031,.101,bronze,M.METAL)
  }else{
   for(let k of [-1,1])bench(q.sub(2.316*k,.838),3.923,l,wood,umber)
   q.box(0,2.134,.059,2.056,1.261,.102,0x604d39,M.PLANK)
   q.front(0,2.135,.116,1.926,1.145,cream,M.MATTE)
   for(let j=-3;j<=3;j++)q.box(0,2.13+j*.122,.133,1.675,.027,.018,bronze,M.PLANK)
  }
  for(let k of [-1,1]){
   bench(f.sub(3.987*k,-depth*.5+s*.327,s===1?0:pi),4.709,l,wood,metal)
   const q=f.sub(3.992*k,-depth*.5+s*3.122)
   q.flat(0,.011,0,5.79,.127,brown,M.TERRAZZO)
   for(let j=-8;j<=8;j++){
    q.beam([j*.315-.163,.013,s*.23],[j*.315,.013,s*.052],.008,.054,0x572c28,M.MATTE)
    q.beam([j*.315+.163,.013,s*.23],[j*.315,.013,s*.052],.008,.054,0xbf904a,M.MATTE)
   }
  }
 }
 for(const x of [-4.346,0,4.346])ceilingLight(f,x,-depth*.5,l)
}
function reveal(q,x,y,w,h,l){
 const s=q.sub(x,.005,0,y)
 s.box(0,0,.022,w+.131,h+.182,.096,buff,M.STONE)
 s.box(0,0,.071,w+.027,h+.08,.047,brown,M.PLANK)
 s.front(0,0,.104,w,h,0x47625e,M.GLASS)
 s.box(0,-h*.5-.081,.114,w+.289,.089,.238,lip,M.STONE)
 if(l){
  for(let j=-1;j<=1;j++)s.box(0,h*j/4,.122,w,.036,.042,alloy,M.METAL)
  s.box(0,0,.125,.039,h,.041,alloy,M.METAL)
 }
}
function walls(q,x,X,h,d,col){
 q.box((x+X)/2,h*.5,-d/2,X-x,h,d,col,M.STUCCO)
 q.box((x+X)/2,.431,-d/2,X-x+.032,.879,d+.057,brick,M.BRICK,15)
 q.box((x+X)/2,.874,-d/2,X-x+.062,.081,d+.129,rust,M.STONE)
}
function sides(f,l){
 for(const [u,v]of [[lo,-7.461],[7.461,hi]])walls(f,u,v,belt,depth,ochre)
 const rear=f.sub(0,-depth,pi)
 windows(f,l);windows(rear,l)
 for(const s of [-1,1]){
  const q=s===1?f:rear
  for(const u of [9.047,11.131])reveal(q,u*s,2.284,.927,1.842,l)
  if(s===-1)reveal(q,15.691*s,2.076,2.328,2.313,l)
  else{
   q.box(14.97,1.444,.073,2.509,2.91,.143,brown,M.PLANK)
   glazing(q,14.97,2.337,.201,2.842,2,bronze,l,.154,2.217,.072)
   for(let k of [14.399,15.561])q.front(k,1.415,.151,1.044,2.14,0x274442,M.GLASS)
  }
 }
 const tail=f.sub(0,-.983)
 walls(tail,end,lo,base-.139,7.938,ochre)
 tail.box((lo+end)/2,base-.073,-3.969,lo-end+.104,.183,8.055,lip,M.STUCCO)
 tail.box((lo+end)/2,base-.86,-3.969,lo-end+.075,.071,8.022,terra,M.STUCCO)
 blocks(tail,-16.641,5.514,.991,3.25,.092,l)
 const side=tail.sub(end,-3.971,pi/2)
 const back=tail.sub((lo+end)/2,-7.938,pi)
 for(const u of [-1.912,1.912]){
  reveal(side,u,2.246,1.879,2.574,l)
  reveal(back,u*1.27,2.127,2.148,2.269,l)
 }
 const baggage=f.sub(0,-1.465)
 walls(baggage,shut,finish,base-.086,8.421,ochre)
 baggage.box((shut+finish)*.5,base-.051,-4.208,finish-shut+.112,.131,8.536,lip,M.STUCCO)
 baggage.box((shut+finish)*.5,base-.861,-4.21,finish-shut+.078,.056,8.506,terra,M.STUCCO)
 blocks(baggage,29.611,5.443,.972,2.956,.091,l)
 const loading=baggage.sub((shut+finish)/2,-8.421,pi)
 for(const x of [-5.924,.711])reveal(loading,x,2.407,1.575,2.583,l)
 for(let u of [-1,1]){
  const q=loading.sub(5.671+u*.737,.069)
  q.box(0,1.728,.026,1.459,3.491,.079,0x846248,M.PLANK)
  q.front(0,2.436,.071,1.121,1.25,clear,M.GLASS)
  q.box(0,.176,.049,1.457,.345,.074,0x534745,M.METAL)
  q.box(-.483*u,1.255,.087,.092,.373,.092,bronze,M.METAL)
 }
 // Raised passage continues in a lower, flat plane between the two blocks.
 const mid=(hi+shut)/2
 f.box(mid,(base+3.762)*.5,-5.671,shut-hi+.01,base-3.762,8.461,cream,M.STUCCO)
 f.box(mid,base-.054,-5.673,shut-hi+.026,.147,8.519,lip,M.STUCCO)
 f.box(mid,base-.844,-5.679,shut-hi+.025,.064,8.502,terra,M.STUCCO)
}

function marquee(f,l){
 const front=3.472
 function hood(q,x,w,d,face,back){
  const z=face-d*.5
  q.box(x,3.856,z,w,.476,d,cream,M.STUCCO)
  q.box(x,4.117,z,w+.154,.056,d+.126,lip,M.STUCCO)
  for(let j=0;j<3;j++)q.box(x,3.708+.144*j,z,w+.113,.103,d+.073,terra,M.STUCCO,15)
  const rim=q.sub(0,face+.061)
  stationType(rim,3.837,0,.448,l)
  if(!l)return
  const gap=back?3.183:6.358
  for(let i=-1;i<2;i++){
   const u=i*gap
   q.pipe([u,4.196,face-.684],[u,5.966,.066],.021,0x555a51,M.METAL)
   q.ball(u,5.966,.057,.085,brown,M.METAL)
  }
 }
 hood(f,6.286,53.268,5.281,front,false)
 hood(f.sub(0,-depth,pi),0,10.127,3.442,3.218,true)
 for(const [u,z]of stands){
  f.pole(u,z,-.014,3.673,.112,cream,M.STUCCO,.11,12)
  f.pole(u,z,.003,.144,.124,brick,M.STONE,.119,12)
  f.pole(u,z,3.512,.103,.128,brown,M.METAL,.273,13)
 }
 if(l){
  for(let u of [-18.7,-11.664,0,11.693,24.177,30.194]){
   const q=f.sub(u,1.33)
   q.pole(0,0,3.471,.157,.074,bronze,M.METAL,.139,9)
   q.pole(0,0,3.344,.131,.117,lit,M.GLOW,.156,10)
   q.pole(0,0,3.331,.033,.119,frame,M.METAL,.126,10)
  }
  for(let z of [-3.307,-7.546]){
   f.box(22.452,3.691,z,1.661,.152,.249,metal,M.METAL)
   f.box(22.452,3.626,z,1.507,.061,.197,lit,M.GLOW)
  }
 }
}
function ephemera(q,l){
 const table=pic('depot-platform-a',172,271,(c,w,h)=>{
  c.fillStyle='#deddd5';c.fillRect(0,0,w,h)
  c.fillStyle='#5b6553';c.fillRect(0,0,w,47)
  textFit(c,'Palo Alto',w*.5,23,w*.85,26,'Sans',710)
  textFit(c,'STATION INFORMATION',w*.5,65,w*.853,17,'Narrow',660,'#2a2823')
  for(let k=0;k<14;k++){
   c.fillStyle=k%4===0?'#b54631':'#73726a'
   c.fillRect(13,86+k*12,13,6)
   for(let j=0;j<4;j++)c.fillRect(33+j*34,87+k*12,29-8*(j===2),4.65)
  }
 })
 q.box(17.527,2.281,.103,1.147,1.797,.116,metal,M.METAL)
 q.front(17.527,2.277,.167,1.067,1.714,white,M.SIGN,table)
 const a=q.sub(14.976,.734)
 a.box(0,.769,0,1.607,1.516,.773,frame,M.METAL)
 a.box(0,1.536,0,1.703,.067,.843,metal,M.METAL)
 for(const s of [-1,1]){
  const x=s*.396
  a.box(x,.777,.394,.744,1.436,.045,tin,M.METAL)
  a.front(x,1.285,.429,.635,.236,metal,M.METAL)
  a.pole(x,.47,1.346,.087,.04,bronze,M.METAL)
  a.front(x,.794,.425,.648,.59,s<0?0x59756f:0x6b8190,M.METAL)
  if(l)sign(a,x,.791,.432,.58,.129,s<0?'Paper':'Recycle',white,'Sans',641,0)
 }
 for(const [x,z,w]of slats)bench(q.sub(x,z),w,l,wood,metal)
 for(const u of bins)bin(q.sub(u,u>20?-1.638:.668),l)
 if(!l)return
 const clip=q.sub(10.775,2.634)
 clip.box(0,.766,0,.225,1.564,.145,metal,M.METAL)
 clip.box(0,1.267,.044,.301,.483,.177,0x214c76,M.METAL)
 clip.disk(0,1.245,.138,.113,.113,0x5ea391,M.METAL)
 clip.disk(0,1.245,.141,.074,.074,white,M.METAL)
 sign(clip,0,1.446,.139,.245,.072,'Clipper',white,'Sans',610,-1)
 clip.box(0,1.07,.131,.112,.029,.023,0x51d094,M.GLOW)
 const garden=q.sub(-14.804,-9.437)
 garden.box(0,.105,0,9.903,.289,1.021,0xa39379,M.STONE)
 garden.flat(0,.261,0,9.76,.905,0x554432,M.SOIL)
 const R=rng(1940)
 for(let j=0;j<13;j++)bush(garden,j*.746-4.551,.243,R.b(-.107,.134),R.b(.521,.742),R.b(.628,1.426),R.pick(greens),R,l)
}
function paving(b,l){
 const f=new Frame(b,0,0,0,platformY)
 const west=-247.657
 for(const [z,Z,east]of [[-121.971,-115.287,-235],[-115.287,-53.068,-236.154]]){
  f.box((west+east)/2,-.201,(z+Z)*.5,east-west,.402,Z-z,floor,M.CONCRETE)
  if(l)for(let x=west+.063;x<east;x+=2.15)f.flat(x,.003,(z+Z)/2,.018,Z-z,0xa29a87,M.CONCRETE)
 }
 if(!l)return
 for(let z=-119.14;z< -53.07;z+=2.23)f.flat(-241.906,.004,z,11.487,.014,0xa69d88,M.MATTE)
}
function nameplate(q,l){
 const a=q.sub(board,3.984),steel=0x777c78
 a.pole(0,0,-.012,4.84,.077,steel,M.METAL,.052,10)
 a.pole(0,0,0,.128,.142,alloy,M.METAL,.137,13)
 for(const s of [-1,1]){
  const f=a.sub(0,0,s>0?0:pi)
  f.box(0,2.317,.058,1.424,.419,.085,0x25302f,M.METAL)
  f.front(0,2.318,.103,1.373,.368,white,M.MATTE)
  sign(f,0,2.317,.112,1.225,.251,'Palo Alto',metal,'Sans',720,0,false,true)
  let p=[0,4.519,0]
  for(let j=1;j<=9;j++){
   const v=j*pi/9,next=[.342*(1-cos(v)),4.524+.376*sin(v),0]
   f.pipe(p,next,.025,steel,M.METAL,.025,6);p=next
  }
  if(!l)continue
  f.pole(.684,0,4.153,.373,.071,steel,M.METAL,.032,9)
  f.pole(.684,0,3.976,.228,.27,metal,M.METAL,.086,12)
  f.pole(.684,0,3.951,.066,.273,steel,M.METAL,.252,15)
  f.pole(.684,0,3.919,.057,.162,lit,M.GLOW,.21,12)
 }
}
export function depot(b,l){
 const q=hall(b)
 paving(b,l)
 sides(q,l)
 room(q,l)
 crown(q,l)
 marquee(q,l)
 ephemera(q,l)
 nameplate(q,l)
}
export function hallProps(world,insert,ticket){
 const q=hall(null)
 for(const [x,z,a]of [[18.592,.611,0],[19.655,-2.369,-pi/2],[19.655,-3.521,-pi/2]]){
  const [X,,Z]=q.p(x,0,z)
  insert(X,Z,(b,_,l)=>ticket(hall(b).sub(x,z,a),l),null,2.5)
 }
 for(const [x,z]of [[-5,-5],[0,-5],[5,-5],[22.4,-4],[17,1],[0,1]]){
  const p=q.sub(x,z);world.light.add(p.x,p.z,4.845,.631)
 }
}
export function depotGuests(dine){
 const q=hall(null)
 for(const [i,k,offset]of [[0,22,.804],[1,31,-.818],[2,27,.381],[3,35,.95],[3,28,-.194],[4,33,-.144]]){
  const [x,z]=slats[i]
  dine(q.sub(x+offset,z,.135*sin(i*4),.018),k)
 }
}
