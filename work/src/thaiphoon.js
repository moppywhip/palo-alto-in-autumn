// 543 Emerson. The photograph faces Emerson along the row of tables
// opposite the banquette. References in references/emerson541.md.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint,rng,TAU} from './palette.js'
import {glazing} from './display.js'
import {pic,sign} from './atlas.js'
import {backbar,highSeat,singleHinge} from './sovereign.js'
import {pots} from './garden.js'
const X=9.179,Z=95.206,F=.162,A=-3.8,B=7.512,D=-13.671,Y=3.794
const frame=b=>new Frame(b,X,Z,pi/2,F)
export const inThai=(x,z)=>x>X+.39&&x<X-D&&z>Z+A&&z<Z+B
const jade=0x505f56,pear=0xc9cc97,teak=0x673722,dark=0x371d14,leather=0x4d2c21,
 old=0xcd9044,brass=0xd6ab60,pale=0xeeeece,straw=0xb59c60,wall=0xc7be96,
 pearl=0xfffbef,steel=0xb3b2a2,poppy=0xba3029,ochre=0x9c6232,
 ink=0x29272b,shade=0xffd085,leaf=0x386336,entry=4.398
function tables(f,add){
 let n=0
 for(let [d,w,z]of [[3.211,4,-4.111],[2.492,3,-7.52],[1.582,2,-10.469]])add(f.sub(3.237,z),d,w,false,n++)
 for(let [d,w,z]of [[2.421,3,-2.656],[1.633,2,-5.383],[1.651,2,-7.716],[2.408,3,-10.524]])add(f.sub(6.342,z),d,w,true,n++)
 for(let z of [-2.311,-5.418,-8.47,-11.27])add(f.sub(.487,z,-pi*.5),1.377,2,false,n++)
}
function row(f,d,n,wall,action){
 for(let i=0;i<n;i++)for(let s of [-1,1])action(f.sub(s*.707,((i+.5)/n-.5)*d,s>0?pi:0),i,s,wall&&s>0)
}
function stools(f,set){
 for(let i=0;i<8;i++)set(f.sub(-1.356,-2.495-i*1.202,pi),i)
}
function plants(f,set){
 set(f.sub(6.84,-.733));set(f.sub(-3.036,-.738));set(f.sub(1.14,-.869))
}
function screen(f,add){
 for(let s of [-1,1])add(f.sub(entry+1.084*s,-1.581),s)
}
export function thaiSeats(dine,stand){
 const f=frame(null),R=rng(4831)
 let dress=[50,26,32,51,48,29,30,25,21,49,27,32,48,26,51,29,21,49,25,48,50,27,30],next=0
 tables(f,(q,d,n,by,idx)=>row(q,d,n,by,(p,i,s,bench)=>{
  if(idx===0||idx===3||idx===9||idx===6||idx===1&&i===2)return
  if(R()<(idx===8?.86:.785))dine(p.sub(bench?-.019:0,0,R.b(-.208,.222)),dress[(next++)%dress.length],false)
 }))
 stools(f,(p,i)=>{if([0,1,6].includes(i))dine(p.sub(.017,0,.035*i,.306),[48,51,29,30,49,27,25,30][i],true)})
 stand(f.sub(-2.93,-4.655,.066),44)
 stand(f.sub(-2.967,-9.45,.129),45)
}
export function thaiWalls(g){
 const f=frame(null)
 g.rect(f,A,D*.5,.191,-D,.033)
 g.rect(f,B,D*.5,.207,-D,.033)
 g.rect(f,(A+B)*.5,-15.757,B-A,4.283,.033)
 for(let [x,w]of [[(A+entry-.572)*.5,entry-.572-A],[(entry+.572+B)*.5,B-entry-.572]])g.rect(f,x,-.097,w,.413,.033)
 for(let s of [-1,1])g.rect(f,entry+s*.541,-.811,.175,1.346,.043)
 screen(f,(q,s)=>g.rect(q,.049*s,-.107,.383,1.218,.031))
 g.rect(f,6.071,-.527,1.608,.732,.037)
 g.rect(f,7.078,-6.485,.826,10.689,.051)
 g.rect(f,-2.719,-6.475,2.215,9.948,.035)
 g.rect(f,-.301,-13.045,5.387,1.271,.043)
 for(let z of [-3.831,-7.026])g.rect(f,1.164,z,.343,.346,.026)
 tables(f,(q,d,n,by)=>g.rect(q,0,0,1.907,d+Math.max(0,(by?1.021:.817)-d/n),.036))
 stools(f,(p,i)=>g.post(p,0,0,.286))
 plants(f,p=>g.post(p,0,0,.281))
}
function shopWindow(f,l){
 for(let [x,w] of [[-1.291,4.441],[2.618,2.366],[6.117,2.277]]){
  let v=f.sub(x,-.153)
  v.box(0,.202,0,w,.472,.233,teak,12)
  v.box(0,.446,-.013,w+.021,.066,.31,dark,12)
  v.box(0,.416,.097,w,.091,.147,0xbc9f73,14)
  if(l)for(let j=0;j<10;j++)v.box((j/10-.462)*w,.215,-.13,.013,.352,.019,tint(teak,.61),12)
  glazing(v,0,w,.463,3.014,w>3?2:1,ink,l,0,2.918,.039,.354)
 }
 let d=f.sub(entry,-.162),h=2.323,w=1.185
 d.box(0,.006,0,1.317,.028,.552,steel,17)
 f.box((A+B)*.5,3.406,-.168,B-A,.858,.307,wall,M.STUCCO)
 glazing(d,0,w,h,3.036,1,ink,l,0,0,.05,.414)
 for(let s of [-1,1]){
  let v=d.sub(.277*s,-.013)
  const start=d.b.vi
  glazing(v,0,.547,.058,h-.057,1,ink,l,0,0,.046,.37)
  v.box(0,.132,0,.536,.211,.102,teak,12)
  for(let j of [-1,1]){
   v.pole(-s*.187,j*.109,.799,.532,.014,brass,17)
   for(let y of [.841,1.246])v.pipe([-s*.187,y,j*.05],[-s*.187,y,j*.109],.014,brass,17)
  }
  singleHinge(v,start,s*.268)
 }
 sign(d,0,2.446,.052,.48,.159,'543',pearl,'Sans',544,5)
 let v=d.sub(0,0,pi)
 v.box(0,3.322,.167,.377,.232,.067,pale)
 sign(v,0,3.327,.205,.321,.149,'EXIT',0x934232,'Sans',786,2)
 let h1=d.sub(-.864,-.104)
 h1.box(0,2.568,0,.824,.335,.041,0x1e2935,17)
 sign(h1,0,2.572,.024,.573,.223,'OPEN',0xff4943,'Sans',530,10,true)
 for(let s of [-1,1]){
  h1.pole(s*.315,0,2.671,.321,.006,ink,17)
  h1.box(0,2.561+.132*s,.026,.758,.012,.017,0x7381f8,M.GLOW)
  h1.box(.377*s,2.561,.026,.012,.269,.017,0x7381f8,M.GLOW)
 }
 for(let x of [A,1.174,B-.153])f.box(x,1.588,-.206,.392,3.293,.179,wall,1)
}
function blades(q,l){
 const y=2.854
 q.pole(0,0,y+.021,Y-y,.019,ink,17)
 q.pole(0,0,Y-.117,.121,.043,steel,19,.092)
 q.pole(0,0,y-.048,.118,.112,steel,17,.134,12)
 q.pole(0,0,y-.094,.047,.061,ink,17,.113)
 if(!l)return
 for(let i=0;i<5;i++){
  let v=q.sub(0,0,i*TAU/5),start=q.b.vi
  v.box(.374,y,0,.402,.019,.11,0x827d6c,17)
  v.box(.136,y,0,.144,.026,.061,steel,19)
  v.pole(.556,0,y-.01,.021,.058,0x827d6c,17)
  for(let j=start;j<q.b.vi;j++){
   q.b.v[j*5+3]=8192+q.x
   q.b.v[j*5+4]=8192+q.z
  }
 }
}
function ceiling(f,l){
 const z=-4.312,m=(A+B)*.5,w=B-A
 for(let [s,t] of [[D,z-.82],[z+.82,0]])f.box(m,Y+.091,(s+t)*.5,w,.183,t-s,wall,M.STUCCO)
 for(let [x,X] of [[A,-1.12],[.966,3.252],[5.439,B]])f.box((x+X)*.5,Y+.091,z,X-x,.183,1.65,wall,1)
 for(let x of [-.078,4.344]){
  f.box(x,Y+.534,z,2.268,.07,1.902,0xe8f2fa,M.GLOW)
  for(let s of [-1,1]){
   f.box(x,Y+.267,z+.87*s,2.237,.549,.107,0xe5e2c7,1)
   f.box(x+s*1.117,Y+.267,z,.148,.549,1.756,0xdbd9be,1)
  }
  f.box(x,Y+.46,z,.041,.11,1.747,steel,17)
 }
 if(!l)return
 for(let x of [3.112,5.831,-1.088])for(let z of [-1.579,-6.357,-10.62])blades(f.sub(x,z),l)
 for(let x of [6.442,3.25,-2.729,.565])for(let i=0;i<6;i++){
  let d=-1.55-i*2.082
  f.pole(x,d,Y-.023,.024,.082,brass,17,.081,10)
  f.pole(x,d,Y-.028,.016,.064,0xffe9c9,M.GLOW,.064,10)
 }
}
function restaurantArt(style){
 if(style<0)return landscape(-style-1)
 return pic('chao-phraya-'+style,style?127:313,194,(p,w,h)=>{
  const R=rng(893+style*902)
  const stroke=(c,l,...pts)=>{
   p.strokeStyle=c;p.lineWidth=l;p.beginPath()
   for(let [x,y] of pts)p.lineTo(x,y)
   p.stroke()
  }
  const fill=(c,...pts)=>{
   p.beginPath();for(let [x,y]of pts)p.lineTo(x,y)
   p.fillStyle=c;p.fill()
  }
  const rect=(c,x,y,W,H)=>{p.fillStyle=c;p.fillRect(x,y,W,H)}
  const colors=['#f1c977','#863921','#987244','#458895','#e9d994']
  if(style){
   rect('#dccba0',0,0,w,h)
   for(let j=0;j<17;j++){
    let a=10+j*10
    for(let i=0;i<11;i++){
     const x=12+i*10+(j%2)*5
     fill('#c9b58f',[x,a-4],[x+4,a],[x,a+4],[x-4,a])
    }
   }
   p.save()
   if(style===2){p.translate(w,0);p.scale(-1,1)}
   for(let j=0;j<3;j++){
    p.strokeStyle=['#715234','#b98e4b','#f0d99b'][j]
    p.lineWidth=13-j*4
    p.beginPath();p.moveTo(50,192);p.bezierCurveTo(129,135,74,120,45,98)
    p.bezierCurveTo(12,75,49,47,61,57);p.bezierCurveTo(74,64,63,89,47,74);p.stroke()
   }
   for(let k=0;k<7;k++){
    let x=56+4*k,y=104+11*k
    p.save();p.translate(x,y);p.rotate(.87-k*.312)
    fill(k%2?'#988053':'#79684d',[0,0],[8,-28],[3,-37],[13,-54],[-4,-41],[-6,-19])
    stroke('#f5da8b',1.5,[0,0],[4,-22],[4,-37],[12,-54]);p.restore()
   }
   fill('#8b6b46',[28,69],[30,28],[50,5],[42,37],[45,51])
   stroke('#e2bc66',2,[36,59],[36,31],[49,7]);p.restore()
  }else{
   let g=p.createLinearGradient(0,0,0,h)
   g.addColorStop(0,'#2d7998');g.addColorStop(.532,'#f5db9a');g.addColorStop(.86,'#c28a48');g.addColorStop(1,'#326067')
   p.fillStyle=g;p.fillRect(0,0,w,h)
   for(let i=0;i<280;i++)rect('rgba(250,240,216,.12)',R()*w,R()*89,3+R()*29,.3+R()*3.6)
   for(let i=0;i<24;i++){
    let x=R()*w,b=R.b(89,132),a=R.b(24,69),l=R.b(12,37)
    fill('#857555',[x-l,b],[x+1,a],[x+l,b])
    rect('#b19b6e',x-l,b,l*2,140-b)
    stroke('#e7d69c',1.4,[x-l,b],[x+1,a],[x+l,b])
   }
   for(let [x,y,u]of [[44,123,32],[88,122,19],[119,126,13],[155,113,37],[206,125,13],[218,124,17],[261,129,26]]){
    rect('#693527',x-u,y-18,2*u,38)
    for(let j=-u;j<=u;j+=7){rect('#f2c372',x+j,y-16,2.5,35);rect('#fff2d9',x+j,y-2,1,14)}
    for(let j=0;j<4;j++){
     let b=y-j*9-18,a=u*(1-j*.158)+7
     fill(colors[(j%2)*2+1],[x-a,b],[x-a-1,b-7],[x,b-25],[x+a+1,b-7],[x+a,b])
     stroke('#ffd97c',2,[x-a-4,b-14],[x-a,b],[x,b-25],[x+a,b],[x+a+4,b-14])
     stroke('#e1a844',1,[x-a,b+2],[x+a,b+2])
    }
    for(let j=0;j<12;j++)rect(j%2?'#ffdb70':'#977046',x-7+j*.5,y-71-1.88*j,14-j,2)
    stroke('#f3c771',1,[x,y-94],[x,y-106])
   }
   rect('#eed195',0,141,w,7);rect('#4d8081',0,148,w,46)
   for(let j=0;j<840;j++)rect(R.pick([...colors,'#2d7773','#d0d6b7']),R()*w,R.b(149,194),R.b(.4,18),R.b(.16,1.123))
   fill('#432412',[37,161],[45,166],[108,166],[128,156],[109,161])
   stroke('#e26f39',1,[42,163],[108,164],[124,159])
  }
  for(let i=0;i<1188;i++)rect(R()>.5?'rgba(0,0,20,.08)':'rgba(245,225,160,.18)',R()*w,R()*h,1,1)
 })
}
function painting(f,x,y,w,h,style,l){
 let d=f.sub(x,.027)
 d.box(0,y,0,w+.092,h+.097,.064,style>0?0x594529:ochre,12)
 d.front(0,y,.035,w,h,pale,21,restaurantArt(style))
 for(let s of [-1,1]){
  if(style<=0||l===2)d.box(0,y+s*h*.5,.049,w+.093,.039,.048,old,17)
  if(style>0)continue
  d.box(w*.5*s,y,.042,.051,h+.073,.052,brass,17)
  d.box(0,y+s*(h*.5+.035),.041,w+.11,.017,.061,brass,17)
  if(l===2)for(let j=0;j<23;j++)d.ball(w*.5*s,y+(j-11)*h*.043,.072,.007,straw,17,.011,.008,4)
 }
}
function napery(f,l){
 // A porcelain lip. Two open edges of the tent fold sit proud of
 // the napkin's inside pleat, casting a fine shadow on the plate.
 const y=.786
 f.pole(0,0,y,.021,.081,pale,18,.135,11)
 f.pole(0,0,y+.02,.009,.141,pearl,18,.143,12)
 const pt=(x,Y,z)=>f.p(x,y+.031+Y,z)
 for(let s of [-1,1]){
  let a=pt(-.101,0,s*.081),b=pt(.113,0,s*.073),c=pt(.051,.111,0),d=pt(-.049,.113,0)
  f.b.quad(a,b,c,d,s>0?poppy:0x9e2427,M.FABRIC)
  let side=pt(s>0?.113:-.101,0,-s*(s>0?.073:.081))
  f.b.tri(s<0?a:b,side,s>0?c:d,0x871a20,M.FABRIC)
  if(l===2){
   f.beam([-.101,y+.033,.08*s],[.113,y+.033,.073*s],.01,.008,0xc0362a,M.FABRIC)
   f.box(0,y+.005,s*.17,.196,.011,.01,steel,19)
   f.ball(.088,y+.006,s*.17,.031,steel,19,.006,.014,6)
  }
 }
}
function menu(f){
 f.box(0,.895,0,.125,.191,.014,straw,12)
 f.box(0,.798,0,.156,.021,.071,old,17)
 for(let i=0;i<2;i++){
  let q=f.sub(0,0,i*pi)
  let red=0x8d2b22
  q.front(0,.895,.008,.106,.166,pale)
  q.front(0,.952,.009,.107,.011,red)
  for(let j=0;j<7;j++)q.front(0,.933-j*.011,.009,.066-.026*sin(j*2),.002,ochre)
  q.front(-.029,.829,.009,.043,.03,poppy)
  q.front(.026,.829,.009,.044,.03,leaf)
 }
 for(let s of [-1,1]){
  f.pole(.101,s*.039,.784,.082,.028,s>0?leather:pearl,18,.027)
  f.pole(.101,s*.039,.865,.021,.028,steel,19,.019)
 }
}
function chair(q,l){
 const y=.463
 q.box(-.021,y,0,.439,.071,.433,leather,M.MATTE)
 q.box(-.023,y-.059,0,.413,.063,.412,dark,12)
 q.beam([-.216,.381,0],[-.272,.919,0],.041,.42,dark,12)
 q.beam([-.202,.552,0],[-.231,.894,0],.045,.358,leather,M.MATTE)
 q.box(-.275,.922,0,.068,.048,.438,teak,12)
 if(!l)return
 for(let s of [-1,1]){
  q.beam([-.238,0,.181*s],[-.216,.451,.187*s],.041,.043,dark,12)
  q.beam([.173,0,.181*s],[.152,.444,.186*s],.037,.043,dark,12)
  q.box(-.244,.891,s*.191,.062,.05,.032,brass,17)
 }
}
function diningTable(q,d,n,by,idx,l){
 q.box(0,.744,0,.862,.071,d,teak,12)
 q.box(0,.775,0,.85,.018,d-.009,dark,12)
 if(!l)return
 for(let s of [-1,1]){
  q.pole(0,s*d*.296,.031,.698,.048,ink,17)
  q.box(0,.026,s*d*.296,.596,.046,.575,ink,17)
  if(n>2)q.box(0,.785,s*d*.249,.842,.005,.008,0x201a19,12)
 }
 if(l>1)menu(q.sub(0,.111,.024*idx))
 row(q,d,n,by,(p,i,s,bench)=>{
  if(!bench)chair(p,l)
  napery(p.sub(.463,0,pi*.5+.117*cos(i*idx+s)),l)
 })
}
function host(p,s,l){
 p.box(0,.511,-.086,.163,1.015,1.047,pear,1)
 p.box(0,1.032,-.084,.226,.068,1.096,pale,12)
 for(let j of [-1,1]){
  let v=p.sub(0,-.083+.458*j)
  v.box(0,.558,0,.266,1.117,.239,straw,12)
  v.box(0,1.121,0,.276,.073,.272,old,17)
  for(let i=0;i<4;i++)v.box(0,.214+.268*i,0,.268,.164,.244,0x65432c,12)
  if(j<0){
   if(l)v.ball(0,1.321,0,.1,brass,17,.157,.111)
   continue
  }
  let y=1.14
  for(let [h,r,R]of [[.079,.091,.142],[.182,.132,.184],[.166,.184,.166],[.108,.166,.074],[.047,.088,.119]]){
   v.pole(0,0,y,h,r,0x8d4930,18,R,l?13:7);y+=h-.003
  }
  if(l){
   for(let j=0;j<3;j++)v.pole(0,0,y-.279+j*.044,.019,.187-.003*j,old,17,.184,12)
   let R=rng(s+23)
   for(let j=0;j<18;j++){
    const k=R.b(-.43,.39),d=R.b(-.2,.17),h=R.b(.413,1.073)
    v.pipe([k*.141,y-.115,d*.182],[k,y+h,d],.014,R.pick([old,poppy,straw,leather,ochre]),15,.009,5)
    if(j%3===0)v.pipe([k*.684,y+h*.688,d*.674],[k*1.048,y+h+.034,d*1.018],.023,0xc9a563,15,.007,4)
   }
  }
 }
}

function longWall(f,l){
 const q=f.sub(B-.093,-6.476,pi*.5),w=10.698
 q.box(0,.218,.349,w,.417,.677,dark,12)
 q.box(0,.447,.351,w,.122,.683,jade,18)
 q.box(0,.725,.073,w,.595,.142,jade,18)
 q.box(0,1.058,.057,w,.096,.143,dark,12)
 q.box(0,1.145,.043,13.47,.069,.087,old,17)
 q.box(0,1.189,.045,13.479,.071,.125,teak,12)
 q.box(0,1.283,.042,13.482,.039,.106,teak,12)
 if(l)for(let j=0;j<13;j++){
  let x=(j-6)*w/13
  q.box(x,.449,.687,.82,.039,.025,tint(jade,1.143),18)
  q.beam([x,.505,.142],[x,1.006,.067],.132,.822,tint(jade,1+.055*sin(j)),18)
  q.pipe([x-.41,1.009,.133],[x+.416,1.009,.133],.044,tint(jade,1.114),18)
 }
 if(l)for(let [x,a] of [[-3.463,1],[-1.685,0],[.168,2],[2.864,-1],[5.199,1]])painting(q,x,2.306,a>0?.738:2.149,a>0?1.783:1.307,a,l)
 for(let x of [-5.191,.996,4.329]){
  let v=q.sub(x,.024)
  v.box(0,1.913,0,.118,.206,.067,old,17)
  v.pole(0,.079,1.766,.204,.046,0xffaa51,M.GLOW,.171,12)
  v.pole(0,.079,1.961,.019,.171,brass,17,.179,12)
 }
}
function bar(f,l){
 const v=f.sub(A+.142,-6.471,-pi*.5)
 v.box(0,.496,1.89,9.812,.994,.493,teak,12)
 v.box(0,1.027,1.876,9.951,.085,.692,dark,12)
 v.box(0,1.083,1.872,10.002,.035,.715,straw,17)
 for(let s of [-1,1])v.box(4.853*s,.523,1.211,.223,1.04,1.854,teak,12)
 v.box(0,.432,.241,9.707,.886,.45,dark,12)
 v.box(0,.935,.237,9.725,.141,.472,old,17)
 v.box(0,2.142,.01,9.734,2.417,.088,jade,1)
 if(l){
  for(let i=-1;i<=1;i++){
   let p=v.sub(i*3.135,.052)
   p.box(0,1.964,0,2.894,1.942,.093,0x958963,17)
   backbar(p.sub(0,.097),2.365,1.146,4,l,487+i)
   p.box(0,2.808,.129,2.474,.111,.247,teak,12)
   for(let s of [-1,1])p.box(s*1.214,1.936,.149,.092,1.81,.237,teak,12)
  }
  for(let i=0;i<13;i++){
   let p=v.sub((i-6)*.751,2.131)
   p.box(0,.555,.013,.652,.761,.027,ochre,12)
   p.box(0,.555,.027,.583,.666,.034,teak,12)
   p.pole(0,0,.165,.772,.017,brass,17)
  }
  for(let i=-3;i<=3;i++){
   let x=i*1.386
   v.pole(x,1.824,2.458,1.355,.012,ink,17)
   v.pole(x,1.824,2.222,.269,.16,shade,20,.062)
   v.pole(x,1.824,2.201,.026,.159,old,17)
  }
 }
 stools(f,q=>highSeat(q.sub(0,0,-pi*.5),l))
}
export function thaiphoon(b,l){
 const f=frame(b),m=(A+B)*.5,w=B-A
 f.box(m,-F*.5,D*.5,w,F,-D,teak,12)
 for(let x of [A,B])f.box(x,Y*.5,D*.5,.18,Y+.268,-D,x===A?wall:pear,1)
 f.box(m,Y*.5,D,w,Y+.277,.19,wall,1)
 f.box(-.307,.51,-13.119,5.218,1.047,1.088,dark,12)
 f.box(-.307,1.071,-13.11,5.282,.1,1.137,old,17)
 shopWindow(f,l)
 ceiling(f,l)
 for(let z of [-3.831,-7.026]){
  let q=f.sub(1.164,z)
  q.box(0,Y*.5,0,.319,Y,.319,wall,1)
  for(let y of [.163,1.141,3.643])q.box(0,y,0,.369,.116,.369,teak,12)
 }
 if(!l)return
 for(let x of [-1.6,4.376])painting(f.sub(x,D+.103),0,2.192,2.76,1.433,x<0?-2:-3,l)
 for(let x of [-1.625,3.903]){
  let v=f.sub(x,0)
  for(let i=-10;i<=10;i++){
   v.flat(i*.259,.002,D*.5,.258,-D,tint(0x8b5131,1+.125*cos(i*4)),12)
  }
 }
 longWall(f,l)
 bar(f,l)
 tables(f,(q,d,n,by,k)=>diningTable(q,d,n,by,k,l))
 screen(f,(p,s)=>host(p,s,l))
 plants(f,p=>pots(p,0,0,rng(32+p.z),l,.861,p.z<97?pearl:0,0))
}

// Smaller canvases farther from the street. Use distinct horizons,
// lettering-free silhouettes and the same gilded moulding.
function landscape(k){
 return pic('mae-nam'+k,352,224,(g,w,h)=>{
  const R=rng(5437+k)
  let sky=g.createLinearGradient(0,0,0,h)
  let inks=[['#314673','#de7654','#f6c870','#795a68','#301b36'],['#687b85','#ecbe92','#fdeecb','#5b7a79','#182f38'],['#7f8477','#d4a453','#f6d493','#aa7843','#472420']][k]
  for(let j=0;j<=4;j++)sky.addColorStop([0,.412,.555,.687,1][j],inks[j])
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  const sx=[116,231,192][k]
  g.fillStyle='#fff4c5';g.beginPath();g.arc(sx,82+.035*sx,22,0,TAU);g.fill()
  for(let i=0;i<288;i++){
   g.fillStyle=R.pick(['rgba(25,19,11,.048)','rgba(223,222,169,.134)'])
   g.fillRect(R.b(-43,w),R.b(1,118),R.b(7,48),R.b(.5,2.9))
  }
  for(let j=0;j<3;j++){
   g.fillStyle=[inks[0],inks[3],inks[4]][j];g.globalAlpha=.669+j*.071
   g.beginPath()
   let v=j===0?28:7
   g.moveTo(0,123)
   for(let i=0;i<=w;i++)g.lineTo(i,99+j*10-.54*v+v*(.433*sin(i*.011*j+.08*k)+.264*sin(i*.031+4*k+j*1.72)+.166*cos(i*.091+.469*k))+R.b(-2,2))
   g.lineTo(w,123);g.fill()
  }
  g.globalAlpha=1
  for(let j=0;j<1049;j++){
   const x=R.b(-9,w),y=R.b(124,h),v=R.b(.311,19)
   g.fillStyle=Math.abs(x-sx)<R.b(9,43)?'#ffcf80':R.pick(inks)
   g.fillRect(x,y,v,R.b(.1,1.25))
  }
  for(let j=0;j<5;j++){
   const x=R.b(35,318),y=R.b(137,188)
   g.strokeStyle=inks[4];g.lineCap='round';g.lineWidth=3
   g.beginPath();g.moveTo(x-11,y-3);g.quadraticCurveTo(x,y+2,x+19,y-2);g.lineTo(x+24,y-7);g.stroke()
   g.fillStyle=inks[4];g.fillRect(x-6,y-6,9,6);g.fillRect(x-9,y-8,15,2)
  }
  for(let j=0;j<4;j++){
   g.save();g.translate(j%2?w:0,201-j*7);if(j%2)g.scale(-1,1)
   g.strokeStyle=inks[4];g.fillStyle=inks[4];g.lineWidth=4
   let x=R.b(2,71),y=R.b(-68,-173)
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(0,y,x,y);g.stroke()
   g.translate(x,y)
   for(let i=0;i<9;i++){
    g.rotate(.714)
    let m=R.b(18,47)
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(m*.557,-16,m,0);g.quadraticCurveTo(m*.562,-9,0,0);g.fill()
    g.lineWidth=1
    for(let j=1;j<17;j++){
     let t=j/17,u=m*t,b=-24*t*(1-t)
     g.beginPath();g.moveTo(u,b);g.lineTo(u+6,b+R.b(3,8));g.stroke()
    }
   }
   g.restore()
  }
 })
}
