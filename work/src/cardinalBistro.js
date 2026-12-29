import {M,pi,TAU,cos,sin,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {shade} from './millwork.js'
import {glazing} from './display.js'
import {lathe} from './tableware.js'
import {cushion} from './upholstery.js'
import {bottle} from './laneDetails.js'
import {bistroService} from './cardinalBreakfast.js'
import {artwork} from './cardinalArt.js'
import {shell235,streetDoor} from './cardinalInteriors.js'
import {maxine548 as t,arches,passX,windowPair,noonTables,tableAxis,pinkLamp} from './cardinalRamonaPlan.js'
const ebony=0x38221b,honey=0xbb8046,gilt=0xc4a163,steel=0x948677,cane=0xad7c4d,umber=0x75442f
const pearl=0xf9ecd0,claret=0x812e25,cream=0xfff4df,wood=0x643923,red=0x923a40,night=0x202429,ink=0x292224

function tricolor(q,l){
 q.pipe([0,2.726,0],[0,1.931,1.432],.024,gilt,M.METAL,.017,7)
 q.ball(0,1.919,1.451,.041,gilt,M.GLAZE)
 for(let [w,c] of [0x364887,0xf7f4e9,0xb93836].entries())for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  let p=(x,y)=>q.p(.055*sin(x*13+y*2)+.14*y,2.574-x*.486-.769*y,.251+x*.899-.069*y)
  let x=(w*5+i)/15,y=j/5
  q.b.quad(p(x,y),p(x+1/15,y),p(x+1/15,y+.2),p(x,y+.2),c,M.FABRIC)
 }
}
function front(b,l){
 const f=t.frame(b)
 shade(f,0,3.262,t.width,.009,1.27,red,l,'','Sans',0,.304,.379)
 sign(f,-.248,2.683,1.294,2.703,.268,'BISTRO MAXINE',pearl,'Sans',667,3)
 streetDoor(t,l,b,'',umber,.201)
 for(let s of [-1,1]){
  const a=s*t.half,b=t.door+s*(t.opening*.5+.127),w=Math.abs(a-b)
  let q=f.sub((a+b)*.5,.011),color=0x342b26
  q.box(0,.168,0,w,.327,.136,night,M.STONE)
  glazing(q,0,w,.316,3.093,s>0?2:1,color,l,-.025,0,.06,.426)
  q.box(s*(w*.5-.041),1.547,.003,.161,3.114,.207,night,M.STONE)
  q.box(0,2.983,.012,w,.313,.212,color,M.METAL)
  q.box(0,.341,.034,w,.054,.101,0x463629,M.METAL)
  if(l){
   tricolor(f.sub(s*2.197,.077,-.374),l)
   for(let j=-4;j<=4;j++)q.box(j*w/9,2.728,.035,w/9-.015,.012,.043,steel,M.METAL)
  }
 }
 let board=f.sub(-2.104,.146,-.077)
 board.box(0,.701,0,.534,.863,.067,wood,M.PLANK)
 board.box(0,.657,.046,.477,.644,.024,night,M.MATTE)
 for(let s of [-1,1])board.beam([s*.219,.021,.141],[s*.219,1.119,-.03],.044,.046,honey,M.PLANK)
 const sheet=pic('maxine-coffee',156,195,(p,W,H)=>{
  p.fillStyle='#38231d';p.fillRect(0,0,W,H)
  textFit(p,'Coffee + Pastries',W*.5,21,W*.861,21,'Fraunces',520,'#ffe1a9',0)
  for(let [i,t]of ['Café au lait','Cappuccino','Croissant','Pain au chocolat'].entries()){
   const x=41+i%2*75,y=61+76*Math.floor(i/2)
   if(i<2){
    p.fillStyle='#fff3db'
    p.beginPath();p.ellipse(x,y+4,26,16,0,0,TAU);p.fill()
    p.fillStyle='#ab7646';p.beginPath();p.ellipse(x,y,19,12,0,0,TAU);p.fill()
    p.fillStyle='#efe3ce';p.beginPath();p.ellipse(x,y,12,7,.13,0,TAU);p.fill()
   }else for(let k=-2;k<=2;k++){
    p.fillStyle=k%2?'#c3823a':'#eaac5a'
    p.beginPath();p.ellipse(x+8*k,y+k*k*(i===2?2.912:.571),8,12.3,-k*.242,0,TAU);p.fill()
   }
   textFit(p,t,x,y+32,64,10,'Sans',461,'#ffecd0',0)
  }
 })
 board.front(0,.652,.063,.472,.612,pearl,M.SIGN,sheet)
 board.front(0,1.044,.073,.473,.137,cream,M.MATTE)
 sign(board,0,1.045,.079,.412,.097,'Crêpes',ebony,'Fraunces',577,1)
}
function rattan(q,l,out=false){
 let c=out?cane:wood
 q.pole(0,0,.409,.066,.224,c,M.PLANK,.224,12)
 for(let s of [-1,1]){
  q.pipe([s*.174,.011,-.202],[s*.181,.941,-.213],.019,c,M.PLANK,.019,7)
  q.pipe([s*.181,.019,.2],[s*.161,.439,.152],.019,c,M.PLANK,.024,7)
  q.pipe([s*.181,.235,.176],[s*.171,.244,-.21],.016,c,M.PLANK,.015,6)
 }
 if(!l)return
 for(let i=0;i<4;i++){
  let h=.577+.112*i
  q.box(0,h,-.221,.379,.036,.035,c,M.PLANK)
 }
 if(out){
  for(let j=-5;j<=5;j++)for(let i=0;i<7;i++)q.box(.029*j,.551+.05*i,-.204,.025,.047,.027,(i+j)%3?honey:ebony,M.FABRIC)
  for(let s of [-1,1])q.ring(s*.157,.919,-.207,.047,.053,.023,c,M.PLANK,7,0,pi)
 }else cushion(q,l,0,.46,-.012,.401,.042,.393,0x33231e,-1)
}
function table(f,l,r=.331,c=cream){
 lathe(f,[[.256,.004],[.262,.022],[.211,.038],[.067,.067],[.039,.123],[.038,.6],[.103,.655],[.153,.68]],ebony,M.METAL,l?12:7)
 f.pole(0,0,.662,.056,r,gilt,M.METAL,r,l?24:12)
 f.pole(0,0,.721,.014,r-.009,c,c===cream?M.TRAVERTINE:M.PLANK,r-.009,l?26:11)
}
function seating(f,l){
 for(let s of [-1,1]){
  const v=f.sub(3.971*s,-4.313,s*pi/2)
  v.box(0,.197,0,7.683,.365,.665,wood,M.PLANK)
  cushion(v,l,0,.414,.008,7.63,.152,.666,claret)
  for(let j=-3;j<=3;j++){
   let q=v.sub(j*1.087,0)
   cushion(q,l,0,.761,-.241,1.082,.778,.184,claret,-1,-.035)
   if(l)for(let i=-2;i<=2;i++)for(let k=0;k<3;k++)q.ball(i*.198+.041*(k%2),.631+.196*k,-.142,.014,0x6d251f,M.GLAZE,.014,.011,6)
  }
 }
 for(let [i,[s,d,k,j]]of noonTables.entries()){
  const q=f.sub(s*tableAxis,-d,s*pi/2)
  table(q,l,.361,s>0?umber:cream)
  bistroService(q.sub(0,0,0,.739),l,i,k||j||i===2)
  rattan(f.sub(s*(tableAxis-.624),-d,-s*pi/2),l)
 }
 // A narrow window bar looks toward the lane under the pair of flags.
 f.box(1.535,.602,-.413,1.726,.053,.442,wood,M.PLANK)
 for(let i of [-1,1])f.box(1.541+.778*i,.312,-.366,.059,.634,.231,wood,M.PLANK)
 for(let [x,d]of windowPair)rattan(f.sub(x,-d),l)
 for(let x of [-3.138,2.476]){
  const v=f.sub(x,.648)
  table(v,l,.328)
  for(let s of [-1,1])rattan(v.sub(.577*s,0,s*pi/2),l,true)
  if(l)bistroService(v.sub(0,0,0,.739),l,7,x>0)
 }
}
function portal(f,l){
 // A low-radius archway links the two seating areas. Its painted
 // border turns through both corners and continues down each jamb.
 const depth=(arches[0]+arches[1])*.5,w=arches[1]-arches[0],r=.404,h=2.605,U=w*.5
 const q=f.sub(passX,-depth,pi/2)
 q.box(-U-.361,1.725,0,.782,3.477,.237,ebony,M.PLANK)
 q.box(U+.136,1.742,0,.291,3.495,.242,ebony,M.PLANK)
 q.box(0,(3.553+h+r)*.5,0,w,3.553-h-r,.239,ebony,M.PLANK)
 for(let s of [-1,1]){
  let x=s*(U-r)
  for(let j=0;j<10;j++){
   const a=pi*.5*j/10,A=a+pi*.05
   const X=x+s*r*cos(a),Y=h+r*sin(a),u=x+s*r*cos(A),y=h+r*sin(A)
   for(let k of [-1,1]){
    let z=.121*k
    q.b.quad(q.p(X,Y,z),q.p(u,y,z),q.p(u,h+r+.01,z),q.p(X,h+r+.01,z),ebony,M.PLANK)
    if(l)q.pipe([X,Y,z],[u,y,z],.021,honey,M.PLANK,.021,5)
   }
   q.b.quad(q.p(X,Y,-.116),q.p(u,y,-.116),q.p(u,y,.116),q.p(X,Y,.116),wood,M.PLANK)
  }
 }
 if(!l)return
 for(let k of [-1,1]){
  const p=q.sub(0,0,k>0?0:pi)
  for(let s of [-1,1]){
   p.box(s*(U+.084),h*.5,.131,.114,h,.023,umber,M.PLANK)
   p.ring(s*(U-r),h,.166,r+.074,r+.074,.032,honey,M.PLANK,19,s>0?0:pi/2,s>0?pi/2:pi)
   for(let i=0;i<19;i++)p.ring(s*(U+.084),.072+i*.133,.162,.041,.052,.012,honey,M.PLANK,7,0,TAU)
  }
  p.box(0,h+r+.076,.146,w-r*2,.118,.041,wood,M.PLANK)
  for(let j=-12;j<=12;j++)p.ring(j*.114,h+r+.076,.168,.041,.052,.014,honey,M.PLANK,7,0,TAU)
  for(let s of [-1,1]){
   p.box(.062*s,3.331,.199,.074,.481,.11,wood,M.METAL)
   p.pole(.139*s,.354,3.094,.183,.093,0xffe8b1,M.GLOW,.091,10)
   p.box(0,3.34,.253,.481,.089,.363,ebony,M.METAL)
  }
 }
}

function register(q,l){
 // Metal cash drawer and upright white till with the screen tipped
 // toward the barista, just to the right of the opening.
 q.box(0,.082,0,.504,.159,.446,night,M.METAL)
 q.box(0,.174,0,.513,.025,.447,ink,M.METAL)
 q.box(0,.222,0,.218,.092,.139,pearl,M.GLAZE)
 q.beam([0,.254,-.118],[0,.464,.057],.357,.064,cream,M.GLAZE)
 q.beam([0,.272,-.151],[0,.479,.023],.314,.019,night,M.GLASS)
 if(!l)return
 for(let j=-9;j<=9;j++)q.box(j*.024,.081,.222,.007,.126,.014,0x463f3c,M.METAL)
 q.disk(0,.084,.233,.016,.016,gilt,M.CHROME,8)
 q.box(.383,.124,.058,.163,.247,.227,night,M.METAL)
 q.box(.383,.261,.112,.123,.031,.015,pearl,M.FABRIC)
 for(let j=0;j<5;j++)q.box(.382,.169+j*.013,.174,.103,.005,.01,steel,M.METAL)
}
function press(q,l){
 const chrome=M.CHROME,cobalt=0x2d4583
 q.box(0,.042,-.053,.814,.071,.551,steel,chrome)
 q.box(0,.267,-.193,.801,.403,.257,tint(steel,1.24),chrome)
 q.box(0,.394,-.032,.828,.168,.489,claret,M.GLAZE)
 q.box(0,.489,-.051,.818,.027,.525,steel,chrome)
 if(!l)return
 for(let j=-2;j<=2;j++)for(let k=0;k<2;k++){
  const x=j*.143,z=-.154+k*.201,c=(k+j)%2?cream:cobalt
  q.pole(x,z,.51,.093,.033,c,M.GLAZE,.049,10,false)
  q.ring(x+.049,.562,z,.019,.022,.008,c,M.GLAZE,7,-pi*.56,pi*.613)
 }
 for(let s of [-1,1]){
  let x=s*.139
  q.pole(x,.096,.258,.072,.062,steel,chrome,.06,9)
  q.pipe([x,.284,.107],[x+s*.041,.278,.319],.016,night,M.GLAZE,.022,6)
  q.disk(x,.389,.222,.048,.05,cream,M.GLAZE,12)
  q.pipe([x,.389,.228],[x+s*.018,.411,.228],.004,ink,M.METAL,.004,4)
  for(let k=0;k<3;k++)q.disk(s*.296+(k-1)*.04,.372,.217,.012,.012,k===0?gilt:night,M.METAL,8)
  q.pipe([s*.358,.351,.069],[s*.32,.12,.097],.009,steel,chrome,.009,6)
 }
 for(let j=-10;j<=10;j++)q.box(j*.034,.081,.07,.013,.01,.261,0x453e36,M.METAL)
 const v=q.sub(.632,0,-.28)
 lathe(v,[[.133,.006],[.126,.054],[.077,.097],[.083,.281],[.128,.331],[.121,.409],[.068,.438],[.057,.504],[.109,.558],[.123,.699],[.133,.735],[.047,.762]],ink,M.METAL,12)
 v.pole(0,0,.566,.112,.115,0x523421,M.MATTE,.129,12)
 v.pole(0,0,.545,.19,.114,0x29221b,78,.138,14,false)
 v.box(0,.311,.102,.082,.079,.149,steel,chrome)
}
function cabinets(q,l,w,n,h=1.042,d=.688){
 q.box(0,h*.5,0,w,h,d,wood,M.PLANK)
 q.box(0,h+.023,0,w+.065,.058,d+.062,umber,M.PLANK)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  q.box(x,h*.526,d*.5,w/n-.027,h*.747,.044,ebony,M.PLANK)
  if(!l)continue
  q.box(x,h*.526,d*.5+.026,w/n-.084,h*.669,.032,wood,M.PLANK)
  q.ball(x+w/n*.342,h*.733,d*.5+.052,.014,gilt,M.METAL,.015,.021,6)
 }
 q.box(0,.044,d*.5,w,.088,.063,ebony,M.PLANK)
 if(l){
  for(let y of [.148,.904])q.box(0,y,d*.5,w,.024,.068,umber,M.PLANK)
  for(let s of [-1,1])q.box(s*(w*.5-.047),h*.51,d*.5,.097,h,.106,wood,M.PLANK)
 }
}
function service(f,l){
 let head=f.sub(.054,-5.018)
 cabinets(head,l,1.791,3)
 register(head.sub(.057,.02,0,1.103),l)
 for(let s of [-1,1]){
  const p=f.sub(.71*s,-6.961,-s*pi/2)
  cabinets(p,l,3.211,6,1.042,.389)
  if(!l)continue
  p.pipe([-1.523,.283,.335],[1.514,.283,.335],.019,gilt,M.METAL,.019,8)
  for(let j of [-1.47,0,1.47])p.pipe([j,.283,.196],[j,.283,.335],.014,gilt,M.METAL,.014,6)
  if(s>0)press(p.sub(-.311,0,pi,1.109),l)
  else{
   for(let j=0;j<9;j++)bottle(p,l,.893+j*.073,1.101,-.055,j%3?0x292c1f:0x5f3f29,.034,.27+.038*(j%2))
   for(let j=0;j<4;j++)for(let k=0;k<5;k++){
    p.pole(-.961+j*.173,.012,1.097+.041*k,.068,.047,k%2?cream:0xbc8b57,M.GLAZE,.061,11)
   }
  }
 }
 const rear=f.sub(0,-8.77)
 rear.box(0,1.779,0,t.width-.096,3.544,.109,0xd8a55e,M.MATTE)
 for(let s of [-1,1]){
  let a=rear.sub(2.533*s,.053)
  a.box(0,1.196,0,1.289,2.395,.108,wood,M.PLANK)
  for(let j=0;j<4;j++)a.box(0,1.103,.058,.967-j*.036,2.198-j*.047,.024+j*.022,j%2?wood:umber,M.PLANK)
  for(let j of [0,1,2])a.box(0,.431+.677*j,.126,.811,.539,.028,umber,M.PLANK)
  a.ball(.44,1.106,.183,.046,gilt,M.CHROME)
 }
 let back=rear.sub(0,.285)
 cabinets(back,l,3.409,6,1,.511)
 if(l)for(let j of [0,1,2]){
  const h=1.134+.408*j
  back.box(0,h-.023,-.042,3.183,.044,.329,wood,M.PLANK)
  for(let i=0;i<18;i++){
   const x=(i-8.5)*.168
   if(j===2||i>9)bottle(back,l,x,h,.009,[0x443327,0x2c361c,0x685138,0x343d32][(i+j)%4],.046,.278+.036*sin(i*4.513))
   else{
    back.box(x,h+.123,0,.148,.246,.178,j?0x95543c:0xdec28c,M.FABRIC)
    back.box(x,h+.261,0,.149,.032,.073,tint(honey,.8),M.FABRIC)
    back.disk(x,h+.114,.092,.043,.054,cream,M.FABRIC,12)
    back.disk(x,h+.114,.096,.017,.026,wood,M.GLAZE,9)
   }
  }
 }
}
function gilding(f,l){
 for(let s of [-1,1]){
  let q=f.sub(s*(t.half-.057),0,s*pi/2)
  q.box(-4.419*s,1.235,.016,8.556,.068,.065,pearl,M.PLANK)
  q.box(-4.469*s,3.392,.019,8.608,.096,.081,pearl,M.PLANK)
  if(!l)continue
  for(let [i,d]of [2.228,4.391,6.507].entries()){
   let v=q.sub(-s*d,.044)
   if((s===1&&i===0)||(s===-1&&i===1)){
    v.box(0,2.133,0,1.589,1.505,.075,wood,M.PLANK)
    v.box(0,2.133,.044,1.496,1.412,.039,gilt,M.METAL)
    v.front(0,2.132,.068,1.459,1.369,0xc0af99,M.MIRROR)
   }else artwork(v,l,0,2.089,1.239,1.008,53+3*s+i)
   v.pipe([0,2.886,0],[0,2.889,.271],.022,gilt,M.METAL,.021,8)
   v.box(0,2.881,.232,.597,.101,.137,gilt,M.METAL)
   v.box(0,2.828,.252,.541,.017,.092,pearl,M.GLOW)
  }
  for(let d of pinkLamp){
   let p=q.sub(-d*s,.071)
   p.disk(0,2.071,0,.108,.153,gilt,M.METAL,15)
   p.pipe([0,2.07,0],[0,2.069,.326],.021,gilt,M.METAL,.022,8)
   p.pole(0,.321,2.064,.136,.016,gilt,M.CHROME,.02,8)
   p.pole(0,.321,2.19,.237,.14,0xffdda1,M.GLOW,.093,10,false)
   f.pole(2.279*s,-d,3.469,.071,.168,pearl,M.GLAZE,.189,13)
   f.pole(2.279*s,-d,3.467,.031,.132,cream,M.GLOW,.129,14)
  }
 }
}
export function bistro(b,l){
 const f=t.frame(b)
 shell235(f,t,l,0xd8a05f,0xfff9f0,M.FRENCH_TILE,cream,3.549)
 front(b,l)
 portal(f,l)
 gilding(f,l)
 service(f,l)
 seating(f,l)
}
