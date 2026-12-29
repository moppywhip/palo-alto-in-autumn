// Building K. The two produce-side arcades and the three arches on the
// lawn are thin, projecting shells. Their shape is also visible underneath.
import {pi,cos,sin,hypot,ceil,min,max,sqrt,abs,rng,tint,M} from '../palette.js'
import {site,point,local,range,footprint} from '../stanfordMall/axis.js'
import {pic,sign,textFit} from '../atlas.js'
import {glass,glazing} from '../display.js'
import {ivy} from '../eastBank.js'
import {openPair,soffitLamp,vents,letters} from '../stanfordMall/shopfront.js'
import {form,handbag,shoe} from '../stanfordMall/merch.js'
import {bush,tuft} from '../garden.js'
import {blades,drifts} from '../stanfordMall/flowers.js'
import {streetItem,border,hedge} from '../stanfordMall/walk.js'
import {macys,K,macysWall,survey,macysOutline,westDoor,southDoor,northDoor,eastDoor} from './anchors.js'
import {install,block,slab,pavement,plinth,guard} from './structures.js'
const brick=0xc98365,old=0xbc7960,cream=0xe8dcc4,sand=0xb4a391,coal=0x363333
const ivory=0xf4ead7,brass=0xba9867,steel=0x817771,sill=0x725b46,rust=0x81563a
const cornice=12.741,facade=12.09,top=16.024,head=3.034,clear=6.217

function star(q,x,y,z,r,c){
 let poly=[]
 for(let i=0;i<10;i++){
  const t=i*pi*.2,R=i%2?r*.397:r
  poly.push(q.p(x-R*sin(t),y+R*cos(t),z))
 }
 for(let k=0;k<10;k++)q.b.tri(q.p(x,y,z),poly[k],poly[(k+1)%10],c,M.METAL)
}
// Letter rails and a seven-piece sign, sized against the design sheet.
// The small star over the y is separate from the red star on the left.
function name(q,[w,h],l){
 const d=.052
 const uv=pic('k-womens-lettering',672,209,(g,W,H)=>{
  g.clearRect(0,0,W,H)
  g.strokeStyle='#ffffff';g.lineWidth=13;g.lineCap='butt';g.lineJoin='round'
  g.beginPath()
  g.moveTo(14,159);g.lineTo(14,41);g.moveTo(14,79)
  g.bezierCurveTo(29,25,101,30,101,92);g.lineTo(101,159)
  g.moveTo(101,91);g.bezierCurveTo(112,26,190,25,190,91);g.lineTo(190,159)
  g.moveTo(333,100);g.arc(275,100,58,0,pi*2)
  g.moveTo(333,41);g.lineTo(333,159)
  g.moveTo(471,71);g.bezierCurveTo(438,16,358,44,361,104);g.bezierCurveTo(364,163,440,181,471,129)
  g.moveTo(487,42);g.lineTo(538,153)
  g.moveTo(583,42);g.lineTo(511,205)
  g.moveTo(655,72);g.bezierCurveTo(649,29,598,38,599,71);g.bezierCurveTo(599,101,656,93,655,130);g.bezierCurveTo(654,170,594,168,591,126)
  g.stroke()
 })
 if(l)for(let i=0;i<7;i++)q.box(w*(i/7-.45),0,.039,.042,.231,.131,steel,M.METAL)
 q.front(.098*w,-.018,d,w*.821,h,0x654333,M.SIGN,uv)
 q.front(.092*w,0,.135,w*.82,h,0x252527,M.SIGN,uv)
 star(q,-.418*w,.027*h,.135,w*.099,0xd8212f)
 star(q,.411*w,.404*h,.138,h*.095,0x222122)
}
function fluted(q,[w,n],l){
 const step=w/n,H=top-cornice,c=0xdacbb2
 q.box(0,cornice-.294,.093,w,.541,.735,0x574739,M.METAL)
 q.box(0,cornice-.507,.134,w,.058,.76,0x302a26,M.METAL)
 q.box(0,cornice-.461,.138,w,.034,.829,0xa38b70,M.METAL)
 q.box(0,cornice-.055,.293,w,.114,1.055,0x716353,M.CONCRETE)
 q.box(0,top+.047,.247,w,.114,1.289,0xb6a991,M.METAL)
 q.box(0,cornice+.5*H,.027,w,H,.704,c,M.CONCRETE)
 if(!l){
  for(let i=0;i<n;i++)q.front((i+.5)*step-w*.5,cornice+H*.51,.381,step*.512,H*.682,0xa49883,M.STUCCO)
  return
 }
 const z=.807,u=.243,v=H-.363
 q.box(0,cornice+.5*u,.546,w,u,.522,c,M.CONCRETE)
 q.box(0,top-.5*(H-v),.546,w,H-v,.522,c,M.CONCRETE)
 for(let i=0;i<n;i++){
  const f=q.sub(step*(i+.5)-w*.5,0,0,cornice)
  f.box(-step*.381,(u+v)/2,.546,.238*step,v-u,.522,c,M.CONCRETE)
  f.box(step*.371,(u+v)/2,.546,.258*step,v-u,.522,c,M.CONCRETE)
  const a=[-.262*step,.242*step],b=[-.195*step,.171*step]
  const points=(x,U,V,z)=>[f.p(x[0],U,z),f.p(x[1],U,z),f.p(x[1],V,z),f.p(x[0],V,z)]
  const outer=points(a,u,v,z),inner=points(b,u+.144,v-.103,.407)
  f.b.quad(...inner,0xbaa98f,M.CONCRETE)
  for(let j=0;j<4;j++)f.b.quad(outer[j],outer[(j+1)%4],inner[(j+1)%4],inner[j],j===2?0x958773:c,M.CONCRETE)
  if(i===0)f.front(-step*.5,H*.5,z+.008,.014,H,0x9b8972)
 }
}
function upper(plan,q,k){
 const n=k%2?81:68
 const step=q.len/n
 for(let i=0;i<n;i+=8){
  let count=min(n-i,8),w=step*count
  let lo=i===0?.77:0,hi=i+count===n?.77:0
  // Miter the frieze by letting the long sides carry the end caps.
  if(k%2===0)lo=hi=0
  const u=i*step+w/2+(hi-lo)/2
  install(plan,q.sub(u,0),fluted,[w+hi+lo,count],w*.57+1.6)
 }
 for(let i=1;i<q.len/9.861;i++){
  const u=i*9.861
  if((k===0&&abs(southDoor-u)<7.2)||(k===1&&abs(westDoor-u)<7.2)||(k===3&&abs(eastDoor-u)<6.1))continue
  install(plan,q.sub(u,.01),(f,_,l)=>{
   f.box(0,7.894,.02,.087,8.455,.103,0x694336,M.METAL)
   if(l)f.front(.016,7.896,.074,.029,8.427,0x986552)
  },null,.421)
 }
}
function brickwork(plan,frame,a,b,lower=0,high=facade,depth=.333,mat=brick){
 const count=ceil((b-a)/11.48)
 for(let j=0;j<count;j++){
  const w=(b-a)/count,u=a+(j+.5)*w
  const q=frame.sub(u,0)
  install(plan,q,(f,_,l)=>{
   f.box(0,(lower+high)*.5,-depth*.5,w,high-lower,depth,mat,M.BRICK)
   if(l&&lower<.13){
    f.box(0,.157,.028,w,.314,.08,0x987863,M.STONE)
    f.box(0,2.322,-depth-.025,w,4.471,.051,0xe8ded0,M.STUCCO)
    f.box(0,.093,-depth-.059,w,.17,.036,steel,M.METAL)
   }
  },null,w*.5+.639)
  if(lower<1.81)block(plan,q.sub(0,-depth*.5),w,depth)
 }
}
function vault(q,w,spring,d,thick,l,huge=false){
 const R=w/2,r=R-thick,n=huge?(l===2?48:26):(l?17:9)
 const v=(t,r,z)=>q.p(sin(t)*r,spring+cos(t)*r,z)
 const start=huge?1.072:-.016
 for(let k=0;k<n;k++){
  const a=pi*(k/n-.5),b=a+pi/n
  const shade=k%6===0?0xe6d5ba:cream
  q.b.quad(v(a,r,d),v(b,r,d),v(b,R,d),v(a,R,d),ivory,M.CONCRETE)
  q.b.quad(v(a,r,start),v(b,r,start),v(b,r,d),v(a,r,d),shade,M.CONCRETE)
  q.b.quad(v(a,R,d),v(b,R,d),v(b,R,start),v(a,R,start),cream,M.CONCRETE)
  if(huge){
   q.b.quad(v(a,R,start),v(b,R,start),v(b,r,start),v(a,r,start),sand,M.CONCRETE)
   q.b.quad(v(a,6.216,.033),v(b,6.216,.033),v(b,6.216,1.042),v(a,6.216,1.042),sand,M.CONCRETE)
   q.b.quad(v(a,6.216,1.043),v(b,6.216,1.043),v(b,6.374,1.043),v(a,6.374,1.043),cream,M.CONCRETE)
   if(k%4===0)q.pipe([6.227*sin(a),spring+6.227*cos(a),1.031],[r*sin(a),spring+r*cos(a),1.052],.128,old,M.BRICK,.114,6)
  }
  if(l&&k%4===0)q.pipe([sin(a)*R,spring+cos(a)*R,.062],[sin(a)*R,spring+cos(a)*R,d+.008],.012,sand,M.METAL,.009,5)
 }
 for(let s of [-1,1]){
  let x=s*(R-thick*.5)
  q.box(x,spring-.069,d*.5,thick+.053,.138,d+.038,cream,M.CONCRETE)
  q.box(x,spring*.5,d-.187,thick+.059,spring,.286,cream,M.CONCRETE)
  if(l){
   q.box(x,.136,d-.187,thick+.119,.252,.364,sand,M.STONE)
   q.box(x,spring-.182,d-.187,thick+.118,.093,.337,ivory,M.CONCRETE)
  }
 }
}
function archGlass(q,_,l){
 const n=l===2?42:28
 const R=clear,lintel=3.283,Y=3.131,F=(x,y,t)=>q.p(x,y,t)
 // Above the transom, each strip stops at the exact inner radius.
 const y=x=>Y+sqrt(max(0,R*R-x*x))
 for(let j=0;j<n;j++){
  const a=R*(2*j/n-1),b=R*(2*(j+1)/n-1)
  const u=y(a),v=y(b)
  const c=j%3?brick:0xc67e5f
  q.b.quad(F(a,u,0),F(b,v,0),F(b,facade,0),F(a,facade,0),c,M.BRICK)
  q.b.quad(F(a,facade,-.372),F(b,facade,-.372),F(b,v,-.372),F(a,u,-.372),0xd4bea6,M.STUCCO)
  q.b.quad(F(a,u,0),F(a,u,-.372),F(b,v,-.372),F(b,v,0),cream,M.CONCRETE)
  q.b.quad(F(a,Y,-.25),F(b,Y,-.25),F(b,v,-.25),F(a,u,-.25),0x600000,78,[-q.v,0,q.u],[0,0,1,1])
 }
 q.box(0,Y+.006,-.167,R*2,.213,.442,sand,M.STONE)
 q.box(0,lintel-.04,-.086,R*2,.12,.197,steel,M.METAL)
 q.box(0,3.032,.411,R*2,.134,1.196,steel,M.METAL)
 q.box(0,lintel+.639,-.243,R*1.956,.075,.115,steel,M.METAL)
 q.box(0,5.955,-.237,R*1.78,.209,.194,steel,M.METAL)
 for(let k=-13;k<=13;k++){
  const x=k*R/14,h=y(x)-Y
  q.box(x,Y+.5*h,-.18,k===0?.181:.047,h,.164,k%7===0?sill:steel,M.METAL)
  if(l)q.front(x,Y+.5*h,-.094,.024,h,0xd5b798)
 }
 q.box(0,6.077,-1.617,.676,5.831,.423,0xc5b18e,M.STONE)
 q.box(0,5.904,-1.366,11.2,.67,.843,0xbaaa94,M.CONCRETE)
 for(let s of [-1,1]){
  let side=q.sub(3.746*s,0)
  glazing(side,0,4.929,.022,3.01,4,sill,l,-.21,2.38,.076,.467)
  for(let i=-1;i<=1;i++){
   const p=side.sub(1.249*i,-.117)
   p.box(0,.121,0,1.155,.218,.065,sill,M.METAL)
   if(l){
    p.box(.437,1.113,.072,.036,.792,.062,brass,M.METAL)
    p.box(0,2.279,.029,.994,.058,.143,sill,M.METAL)
    p.front(.234,1.463,.04,.151,.194,0xefe5d3)
   }
  }
 }
 openPair(q,0,-.233,2.468,3.106,0x92352d,l,{split:2.423,brassKick:true,silver:brass})
 q.flat(0,.019,-2.113,3.56,3.125,0x443e3a,M.FABRIC)
 if(l)for(let i=-2;i<=2;i++)soffitLamp(q,2.439*i,2.971,.615,l,steel,.084)
 vault(q,14.313,3.002,3.095,.216,l,true)
}
function sideVault(q,[u,w,x,n],l){
 vault(q,w,3.086,3.081,.133,l)
 if(l)soffitLamp(q,0,3.086+w*.5-.15,1.396,l,sill,.091)
 if(u%3!==2){
  const y=(u%2===0?2.349:1.772)
  q.box(0,y*.5,.027,w*.626,y,.079,0xbc826c,M.METAL)
  q.front(0,y*.5,.071,.012,y,0x936152)
  if(l)q.front(.054,1.007,.079,.033,.166,0x876d55)
 }
 if(u===0||u===n-1)q.box((u===0?-1:1)*w*.462,1.107,2.772,.106,2.217,.132,cream,M.CONCRETE)
 ivy(q.sub(-w/2,.033),l,w,5.971+sin(x)*.382,s=>max(.211,2.753+2.11*sin(pi*s/w)+.176*cos(2.48*s)),x*47.371)
 ivy(q.sub(-w/2,2.989),l,w,5.773+.211*sin(x),s=>max(3.106,3.017+sqrt(max(0,w*w*.25-(s-w*.5)**2))+.093*cos(5*s)),x*97.371)
 if(u%3===2)ivy(q.sub(-w/2,.054),l,w,3.892,s=>.341+.123*sin(s*3.234),x*66.91)
}
// Assemble one vaulted front. The inset doors are the only gap in
// the wall collider. The two smaller walks alongside also stay open.
function arch(plan,q,center,a,b,L,R){
 const left=center-7.1565,right=center+7.1565
 brickwork(plan,q,a,center-clear)
 brickwork(plan,q,center+clear,b)
 const p=q.sub(center,0)
 install(plan,p,archGlass,null,8.156)
 for(let s of [-1,1]){
  block(plan,p.sub(s*3.739,-.167),4.961,.233)
  block(plan,p.sub(s*1.17,.359),.129,1.225)
  block(plan,p.sub(s*7.042,2.897),.289,.345)
 }
 for(let [first,v,n]of [[a,left,L],[right,b,R]]){
  const w=(v-first)/n
  for(let i=0;i<n;i++){
   const x=first+(i+.5)*w
   install(plan,q.sub(x,0),sideVault,[i,w,x+q.x*.1,n],w*.5+2.24)
   for(let s of [-1,1])block(plan,q.sub(x+s*(w*.5-.065),2.884),.204,.324)
  }
 }
}

function loading(plan){
 const q=macysWall(null,0)
 // The roll-ups and transformer enclosures on the southwest corner are
 // interleaved with the first small bay, before the tall hedge turns.
 brickwork(plan,q,0,16.996)
 for(let [x,w]of [[2.441,3.837],[6.598,2.114]]){
  const p=q.sub(x,.153)
  install(plan,p,(f,_,l)=>{
   f.box(0,1.886,-.099,w,3.772,.135,0x777171,M.METAL)
   f.box(0,3.752,-.051,w+.226,.195,.213,rust,M.METAL)
   if(l){
    for(let i=1;i<39;i++)f.front(0,.094*i,-.027,w-.103,.013,0x534e4b,M.METAL)
    for(let s of [-1,1]){
     f.box(s*w*.5,1.904,-.073,.079,3.809,.14,sill,M.METAL)
     f.box(s*w*.5,1.016,.029,.126,.323,.081,0xb29c83,M.METAL)
    }
    f.front(w*.273,1.442,-.022,.29,.372,0xe1d4b3)
    sign(f,w*.273,1.618,-.018,.261,.077,'NOTICE',0x792b24,'Sans',875)
   }
  },null,w*.5+.272)
 }
 const p=q.sub(12.613,1.422)
 install(plan,p,(f,_,l)=>{
  f.box(0,1.164,0,6.077,2.329,2.089,0xb2a18d,M.CONCRETE)
  f.box(0,2.334,0,6.168,.117,2.154,0xd2c4af,M.CONCRETE)
  f.box(.573,1.198,1.167,3.79,2.381,.218,0xc9c6b5,M.METAL)
  if(l){
   for(let k=0;k<2;k++){
    const g=f.sub(k*1.858-.351,1.274)
    g.box(0,1.174,0,1.835,2.317,.037,0xd2cfc0,M.METAL)
    for(let i=0;i<11;i++)g.box(0,.434+.058*i,.026,1.47,.037,.02,steel,M.METAL)
    g.box(.742,1.166,.042,.064,.288,.082,coal,M.METAL)
    g.front(-.238,1.539,.024,.233,.261,0xd9ba62)
   }
  }
 },null,3.62)
 block(plan,p,6.13,2.413)
 hedge(plan,survey(q,15.81,1.39),survey(q,17.16,1.39),2.057,2.463,.148)
 const g=q.sub(-.797,0)
 install(plan,g,(f,_,l)=>{
  f.box(0,1.652,0,1.682,3.307,.13,0x918477,M.METAL)
  if(l)for(let k=0;k<25;k++)f.box(k*.065-.787,1.692,.068,.039,3.146,.031,0xb1a59a,M.METAL)
 },null,1.05)
 block(plan,g,1.638,.134)
}
function outerStalls(plan){
 const q=macysWall(null,0)
 for(let [a,b]of [[17.398,23.19],[29.965,35.885],[64.183,72.731]]){
  const u=survey(q,a,.771),v=survey(q,b,.771)
  hedge(plan,u,v,1.034,.871,.152,0x405a2c)
  border(plan,survey(q,a,1.464),survey(q,b,1.464),.353,1,.151,.297)
  block(plan,q.sub((a+b)/2,.768),b-a,.869)
 }
 for(const x of [19.427,30.527,62.883,74.539]){
  const [u,v]=survey(q,x,2.379)
  plan.tree(u,v,x===62.883?0:1,9.217+cos(x)*1.82,3.125+.771*cos(x),.203)
 }
 for(const x of [17.263,32.346,49.16,68.605])streetItem(plan,...survey(q,x,2.993),0)
 streetItem(plan,...survey(q,southDoor+5.154,.873),0,'bin')
 for(let [x,w]of [[southDoor-6.08,1.826],[southDoor+6.283,1.986]])streetItem(plan,...survey(q,x,.769),K.a,'bench',w,.15)
 for(let i=0;i<4;i++){
  const p=q.sub(i*K.w*.25+K.w*.125,0)
  install(plan,p,(f,_,l)=>{
   f.box(0,-.033,3.61,K.w*.25,.028,.141,0xb85446,M.CONCRETE)
   if(l)for(let k=-3;k<=3;k++)f.flat(k*2.573,-.013,1.774,.02,3.569,0x948a78,M.STUCCO)
  },null,10.456)
 }
}
function showcase(q,[w,i],l){
 const h=3.372,R=rng(i*53.724)
 const schemes=[[0xda9b32,0xf5d68c,0x488270],[0x285155,0x9aac96,0xc4856b],[0x914c41,0xd4a871,0x382e31],[0x835476,0xeabab1,0xb7694d]]
 const [wall,bright,dark]=schemes[i%4]
 q.box(0,h/2,-1.772,w,h,.137,wall,M.STUCCO)
 q.box(0,.179,-.856,w,.359,1.72,cream,M.STONE)
 q.box(0,h-.076,-.841,w,.152,1.827,cream,M.METAL)
 for(let s of [-1,1]){
  q.box(w*.492*s,h/2,-.867,w*.017,h,1.813,sill,M.METAL)
  if(l)q.box((w*.5-.137)*s,h/2,-1.06,.051,h-.099,1.073,ivory,M.STUCCO)
 }
 if(!l)return
 q.disk(w*.183,1.525,-1.688,1.197,1.167,bright,M.STUCCO,22)
 q.disk(-w*.183,1.439,-1.648,1.039,1.063,dark,M.STUCCO,22)
 glazing(q,0,w,.339,h-.066,w>5?3:2,0x786c5c,l,.004,0,.048,.451)
 for(let j of [-1,0,1]){
  const x=j*w*.248
  const f=q.sub(x,-.759-.241*cos(3.813*j+i),j*.366, .359)
  if(j===0||j===(i%2?1:-1)){
   f.pole(0,0,0,.102,.366,ivory,M.STONE,.366,17)
   form(f.sub(0,0,R.b(-.242,.168),.102),l,R.pick([0x26352f,0xb54128,0x334674,0xf7d3ae]),j!==0,1.01,true)
  }else{
   f.box(0,.333,0,.791,.666,.556,ivory,M.STONE)
   f.box(.213,.81,-.268,.466,.298,.528,bright,M.METAL)
   shoe(f.sub(-.193,.078,.755,.666),0x5a422d,l,1.236)
   handbag(f.sub(.217,-.239,.177,.977),0x4b3328,l,1.07)
  }
  soffitLamp(q,x,h-.152,-.578,l,sill,.069)
 }
 q.front(-w*.316,.617,.033,.727,.279,ivory)
 sign(q,-w*.316,.613,.041,.63,.157,'macys',coal,'Sans',560)
}
function glassRow(plan,q,a,b,n,seed=0){
 const w=(b-a)/n
 brickwork(plan,q,a,b,3.372)
 for(let i=0;i<n;i++){
  const p=q.sub(a+(i+.5)*w,0)
  install(plan,p,showcase,[w,i+seed],w*.5+1.852)
  block(plan,p.sub(0,-.853),w,1.739)
 }
}
// Independent roof outlines from 3DEP. One corner is cut off along
// Tiffany's angled wall. Treat the skylights as holes all the way
// through the soffit so the sky, reflections and sun agree.
function canopy(q,east,l){
 const beam=0x745542,lo=east?8.834:8.623,hi=lo+.361
 const outline=east?[[-11.92,-3.661],[-1.366,-14.123],[11.894,-14.123],[11.894,14.319],[-11.92,14.319]]:range(-11.125,-7.377,11.206,7.362)
 const lights=east?[[3.919,-7.424],[-3.914,.552],[3.919,.552],[-3.914,8.392],[3.919,8.392]]:[[-5.822,.426],[0,.426],[5.822,.426]]
 const a=east?3.017:2.132,d=east?3.093:2.173,h=east?2.347:1.04
 const apertures=lights.map(([x,z])=>range(x-a,z-d,x+a,z+d))
 const b=q.b,rings=[outline,...apertures].map(t=>footprint(q,t))
 b.poly(rings,q.y+hi,0xd6d0be,M.STUCCO)
 const I=b.ii,V=b.vi
 b.poly(rings,q.y+lo,0xe6daca,M.STUCCO)
 for(let i=4*V;i<4*b.vi;i+=4)b.n[i+1]=-126
 for(let i=I;i<b.ii;i+=3){const v=b.i[i];b.i[i]=b.i[i+2];b.i[i+2]=v}
 const truss=(p,Q,y,c=beam,w=.244,t=.422)=>{
  const [x,z]=p,[X,Z]=Q,s=hypot(X-x,Z-z)
  const f=q.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x))
  f.box(0,y,0,s+.144,t,w,c,M.METAL)
  if(l)f.box(0,y-.5*t,0,s+.146,.062,w+.089,sill,M.METAL)
 }
 for(let j=0;j<outline.length;j++){
  const p=outline[j],t=outline[(j+1)%outline.length]
  truss(p,t,lo+.117,cream,.289,.703)
  truss(p,t,lo-.321,beam,.23,.205)
 }
 if(east){
  // The raised rim on the older five-lantern structure.
  const ring=[[-9.571,-2.59],[-.655,-11.434],[9.351,-11.434],[9.351,12.456],[-9.571,12.456]]
  for(let i=0;i<ring.length;i++){
   const u=ring[i],v=ring[(i+1)%ring.length]
   truss(u,v,hi+.879,0xe6decb,.241,1.821)
   truss(u,v,hi+1.81,steel,.353,.096)
  }
  for(let x of [-9.848,0,9.902])truss([x,x<0?-5.714:-14.058],[x,14.201],lo-.15)
  for(let z of [-3.457,4.495,12.416])truss([-11.89,z],[11.88,z],lo-.13)
 }else{
  for(let x of [-10.178,-2.933,2.933,10.156])truss([x,-7.277],[x,7.317],lo-.211)
  for(let z of [-6.517,-2.407,3.391,6.396])truss([-11.08,z],[11.11,z],lo-.164)
 }
 for(let [x,z]of lights){
  const t=q.sub(x,z,0,hi)
  const v=[[-a,-d],[a,-d],[a,d],[-a,d]]
  const top=t.p(0,h,0)
  for(let j=0;j<4;j++){
   const A=v[j],B=v[(j+1)%4]
   const e=t.p(A[0],.073,A[1]),f=t.p(B[0],.073,B[1])
   b.tri(e,top,f,0xa4c3cf,M.GLASS)
   b.tri(f,top,e,0xa4c3cf,M.GLASS)
   t.pipe([A[0],.063,A[1]],[0,h,0],.068,cream,M.METAL)
   if(l)for(let k of [1/3,2/3]){
    t.pipe([A[0]+(B[0]-A[0])*k,.079,A[1]+(B[1]-A[1])*k],[0,h,0],.025,sand,M.METAL)
   }
   truss([x+A[0],z+A[1]],[x+B[0],z+B[1]],lo+.011,cream,.199,.872)
  }
  if(l){
   t.pole(0,0,-1.844,h+1.846,.032,sill,M.METAL)
   t.pole(0,0,-1.997,.16,.268,sill,M.METAL,.098,13)
   t.pole(0,0,-2.066,.071,.226,0xfff0bd,M.GLOW,.25,13)
  }
 }
}
function columns(plan,p){
 for(const [x,z]of [[-10.151,-6.551],[10.164,-6.547],[-10.152,6.434],[10.165,6.431]]){
  const g=p.sub(x,z,0,.146)
  block(plan,g,.684,.684)
  install(plan,g,(f,_,l)=>{
   for(let a of [-.17,.17])for(let b of [-.17,.17]){
    f.pole(a,b,0,8.225,.138,0xbdbbae,M.METAL,.146,l?13:7)
    f.pole(a,b,0,.199,.149,steel,M.METAL,.159,9)
    f.pole(a,b,7.421,.784,.172,cream,M.METAL,.17,9)
   }
   f.box(0,8.162,0,.866,.306,.914,sill,M.METAL)
   if(l)for(let y of [1.107,6.885])f.box(0,y,0,.649,.082,.647,steel,M.METAL)
  },null,1.583)
 }
}
function north(plan){
 const q=macysWall(null,2),p=q.sub(northDoor,0)
 const w=12.189
 brickwork(plan,q,0,northDoor-w/2)
 brickwork(plan,q,northDoor-w/2,northDoor+w/2,3.036)
 brickwork(plan,q,northDoor+w/2,17.361)
 glassRow(plan,q,17.361,42.936,5)
 brickwork(plan,q,42.936,65.321)
 glassRow(plan,q,65.321,K.w,2,2)
 install(plan,p,(f,_,l)=>{
  const c=0x594637
  f.box(0,3.071,0,w+.191,.124,.319,steel,M.METAL)
  for(let s of [-1,1]){
   glazing(f,s*3.734,4.733,.039,3.007,4,c,l,-.146,2.37,.077,.488)
   f.box(s*3.421,1.578,-.053,.112,2.976,.122,c,M.METAL)
   for(let j=0;j<4;j++){
    const x=s*(1.976+1.19*j)
    f.box(x,.11,-.067,1.16,.222,.059,c,M.METAL)
    if(l){
     f.box(x,1.089,.004,.682,.041,.036,brass,M.METAL)
     f.box(x+.39,1.294,.004,.031,.544,.053,brass,M.METAL)
    }
   }
  }
  openPair(f,0,-.225,2.632,3.053,0x4e4035,l,{split:2.42,brassKick:true,silver:brass})
  f.flat(0,.017,-1.85,w-.142,2.651,0x4b4340,M.FABRIC)
 },null,6.793)
 for(let s of [-1,1]){
  block(plan,p.sub(s*3.747,-.127),4.698,.213)
  block(plan,p.sub(s*1.23,.298),.132,1.327)
 }
 install(plan,p.sub(.089,.028,0,4.376),name,[3.873,1.081],2.232)
 install(plan,q.sub(73.154,.028,0,4.315),name,[3.957,1.085],2.276)
 for(let j of [46.7,53.81,60.9])install(plan,q.sub(j,.063),(f,_,l)=>{
  ivy(f.sub(-3.445,0),l,6.891,4.089+xPhase(j),x=>.875+.356*sin(x),j)
 },null,3.524)
 function xPhase(j){return cos(j*1.256)*1.13}
 const west=site(null).sub(-254.752,18.468,-.00928)
 install(plan,site(null).sub(-188.81,10.041,-.00928),canopy,true,19.482)
 install(plan,west,canopy,false,13.872)
 columns(plan,west)
}
function east(plan){
 const q=macysWall(null,3)
 brickwork(plan,q,0,12.729)
 glassRow(plan,q,12.729,34.691,4,1)
 brickwork(plan,q,34.691,45.787,3.311)
 brickwork(plan,q,45.787,52.595)
 const portal=q.sub(eastDoor,0)
 install(plan,portal,(p,_,l)=>{
  for(let s of [-1,1]){
   const f=p.sub(3.372*s,-.211)
   glazing(f,0,4.22,.024,3.279,3,sill,l,0,2.414,.068,.4)
   for(let k of [-1,0,1]){
    const x=k*1.406
    f.box(x,.087,.043,1.346,.173,.039,steel,M.METAL)
    if(l)f.box(x,1.115,.115,.718,.063,.057,brass,M.METAL)
   }
  }
  openPair(p,0,-.215,2.483,3.291,sill,l,{split:2.433,brassKick:true,silver:brass})
  p.box(0,3.333,.662,11.312,.213,1.923,0x77685e,M.METAL)
  p.box(0,3.381,1.618,11.359,.176,.097,sill,M.METAL)
  for(let i=-2;i<=2;i++){
   soffitLamp(p,2.526*i,3.232,.808,l,steel)
   p.pipe([2.533*i,3.48,1.603],[2.533*i,4.982,.013],.026,steel,M.METAL)
  }
  p.flat(0,.017,-1.601,10.931,2.632,0x4b443e,M.FABRIC)
 },null,6.042)
 install(plan,portal.sub(0,.071,0,5.08),name,[4.073,1.133],2.277)
 for(let s of [-1,1]){
  block(plan,portal.sub(3.39*s,-.194),4.268,.207)
  block(plan,portal.sub(s*1.181,.431),.128,1.235)
 }
 glassRow(plan,q,52.595,66.113,3,2)
 brickwork(plan,q,66.113,80.158)
 glassRow(plan,q,80.158,q.len,2)
 install(plan,q.sub(87.795,.037,0,4.351),name,[3.886,1.074],2.113)
 for(let u of [16.522,22.691,29.527,55.36,61.728,85.531]){
  install(plan,q.sub(u,.077),(f,_,l)=>{
   f.box(0,3.611,.873,5.36,.135,1.978,0x68564a,M.METAL)
   f.box(0,3.698,1.812,5.511,.191,.166,0x504239,M.METAL)
   if(l)for(let x of [-2.326,2.326])
    f.pipe([x,3.675,1.692],[x,5.306,-.061],.036,sill,M.METAL)
  },null,3.478)
 }
}
function west(plan){
 const q=macysWall(null,1)
 glassRow(plan,q,0,4.186,1)
 arch(plan,q,westDoor,4.186,38.473,3,2)
 brickwork(plan,q,38.473,K.d)
 install(plan,q.sub(11.86,.045,0,10.208),name,[4.793,1.349],2.903)
 for(let i of [-1,1]){
  const x=westDoor+i*5.472
  streetItem(plan,...survey(q,x,1.38),K.a+pi/2,'bench',2.251,.151)
 }
 streetItem(plan,...survey(q,westDoor-3.939,.671),0,'bin')
 for(let x of [6.786,10.138,14.5,32.881,36.39]){
  hedge(plan,survey(q,x-1.197,1.46),survey(q,x+1.197,1.46),1.955,.663,.151)
 }
}
export function womensExterior(plan){
 // Grade flows across Clarion Court, down both side aisles and
 // onto the existing private sidewalk in front of the parking taps.
 pavement(plan,[[-270.21,10.88],[-180,10.88],[-180,120.66],[-261.964,120.66],[-262.251,116.673],[-263.761,61.147],[-269.875,60.921]],0xd8cdbb,.146,M.AGGREGATE)
 plan.envelope(macysOutline,'#cda788')
 slab(plan,macysOutline,15.358,.363,0xbbb3a1)
 for(let k=0;k<4;k++)upper(plan,macysWall(null,k),k)
 for(let [x,z,w,d]of [[43,47.423,6.743,7.433],[40.5,85.42,2.278,5.381],[43.42,85.422,2.275,5.347],[47.447,85.589,3.787,5.402]]){
  install(plan,macys(null,15.371).sub(x,z),(q,_,l)=>vents(q,0,0,w,d,l),null,hypot(w,d)*.55+.634)
 }
 loading(plan)
 arch(plan,macysWall(null,0),southDoor,16.996,K.w,7,4)
 outerStalls(plan)
 north(plan)
 west(plan)
 east(plan)
}
