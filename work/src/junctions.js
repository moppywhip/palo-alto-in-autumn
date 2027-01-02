// Public street furniture. All dimensions in metres; signal timing also drives
// the simulated queues in traffic.js. Local +Z points toward approaching cars.
import {collegeAtBirch,birchControls,birchPosts} from './calCollegeBirch.js'
import {sideStreetAt,sideStreetPaint,sideStreetPosts} from './calSideStreets.js'
import {atLowell,lowellPost} from './lowellJunction.js'
import {standards} from './stanfordCenter/paving.js'
import {site} from './stanfordMall/axis.js'
import {Frame,up,segment,projectToSegment,unit} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,hypot,max,min,rng,round,floor,cream,gold,mix} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {places,scenicStops} from './places.js'
import {avenueSignal,emersonFoot} from './avenueSignals.js'
import {inOldPaloAlto,inSeneca} from './oldPaloAltoBounds.js'
import {terraceCorner} from './collegeTerracePlan.js'
import {limitBar,crescentCorner} from './senecaStops.js'
import {passageAt} from './under.js'
const black=0x1e2422,pole=0x899087,dark=0x21362f,alum=0xbcbcb2,tape=0xf1ebd6,green=0x205345
export function protectedSite(x,z,r=.1){
 return places.some(p=>abs(p.x-x)<r+1.26&&abs(p.z-z)<r+1.26)||scenicStops.some(([X,Z])=>abs(X-x)<r+.55&&abs(Z-z)<r+.55)
}
export function blade(q,name,y,off=0,big=false){
 const tokens=name.split(' '),type=tokens.pop(),base=tokens.join(' ')||name
 const suffix={Real:'REAL',Circle:'CIR',Avenue:'AVE',Street:'ST',Place:'PL',Road:'RD',Lane:'LN',Court:'CT',Drive:'DR',Boulevard:'BLVD',Expressway:'EXPY'}[type]||''
 const w=(big?1.52:1.036)+max(2,base.length-3)*(big?.115:.077),h=big?.435:.259
 const label=pic('blade/'+name,round(57*w/h),57,(c,W,H)=>{
  c.fillStyle='#134d3f';c.fillRect(0,0,W,H)
  c.lineWidth=2.7;c.strokeStyle='#eae9d8';c.strokeRect(2.5,2.5,W-5,H-5)
  let right=suffix?W-51:W-11
  textFit(c,base,(right+13)/2,29,right-14,37,'Sans',660,'#fff',1)
  if(suffix)textFit(c,suffix,W-29,24,34,20,'Narrow',610,'#fff',2)
 })
 q.box(off,y,0,w+.017,h+.014,.042,alum,M.METAL)
 q.front(off,y,.023,w,h,0xffffff,M.SIGN,label)
 q.sub(off,0,pi).front(0,y,.024,w,h,0xffffff,M.SIGN,label)
}
function octagon(q,y,r,z,c){
 const v=i=>q.p(r*cos(pi*(i+.5)/4),y+r*sin(pi*(i+.5)/4),z)
 let u=q.p(0,y,z)
 for(let i=0;i<8;i++)q.b.tri(u,v(i),v(i+1),c)
}
export function stopPost(f,info,lv){
 const {name,cross,all,stop}=info
 const top=info.bare?3.365:stop?3.62:3.024
 f.box(0,(top-.612)/2,0,.061,top-.612,.053,0x8f9388,M.METAL)
 if(lv>0){
  if(lv===2){
   f.box(0,.353,.032,.052,.634,.006,alum,M.METAL)
   for(let j=0;j<19;j++)f.front(0,.249+j*.079,.037,.015,.019,0x4c504b)
  }
  if(stop){
   octagon(f,2.382,.428,.061,alum)
   octagon(f,2.382,.423,.063,0xc22323)
   octagon(f,2.382,.407,.066,0xfff9ed)
   octagon(f,2.382,.381,.069,0xc51d1c)
   sign(f,0,2.382,.074,.655,.267,'STOP',0xfffce9,'Narrow',630,4)
   if(all){
    f.box(0,1.862,.042,.499,.163,.042,tape)
    f.front(0,1.862,.068,.481,.144,0xb81e1e)
    sign(f,0,1.862,.072,.426,.119,'ALL WAY',0xfffafa,'Narrow',540)
   }
  }
  if(info.bare)return
  f.box(0,top-.58,0,.082,.197,.058,pole,M.METAL)
  f.box(0,top-.301,0,.091,.085,.053,pole,M.METAL)
  blade(f,cross,top-.147)
  blade(f.sub(0,0,pi/2),name,top-.456)
 }else if(stop)octagon(f,2.382,.424,.063,0xbb3027)
}
export function head(q,lv,axis){
 const b=q.b
 q.box(0,0,.135,.453,1.16,.198,black,M.METAL)
 q.box(0,0,.033,.544,1.211,.045,0x353833,M.METAL)
 for(let j=0;j<3;j++){
  const y=(1-j)*.358,m=(axis?63:66)+j
  const tone=[0xf73625,0xffbc29,0x24e5ad][j]
  if(!lv){q.front(0,y,.27,.226,.229,tone,m);continue}
  q.disk(0,y,.239,.16,.16,0x161918,0,13)
  q.disk(0,y,.244,.133,.133,tone,m,lv===2?18:10)
  // Three-quarter visors cast a shadow over the lens.
  const pt=(i,t)=>q.p(.151*cos(i),y+.151*sin(i),.239+(.182+.113*sin(i))*t)
  let n=lv===2?12:5
  for(let k=0;k<n;k++){
   const a=-.334+(pi+.668)*k/n,b0=a+(pi+.668)/n
   b.quad(pt(a,0),pt(a,1),pt(b0,1),pt(b0,0),black,M.METAL)
  }
  if(lv===2){
   q.ring(0,y,.248,.131,.131,.014,0x45443a,M.METAL,18,0,TAU)
   for(let dx of [-.182,.182])q.disk(dx,y,.239,.011,.011,alum,0,5)
  }
 }
}
export function led(walk){
 return pic('cross-'+walk,80,90,(c,w,h)=>{
  c.fillStyle=c.strokeStyle='#fff';c.lineCap=c.lineJoin='round'
  const trace=(thick,...pts)=>{
   c.beginPath();c.lineWidth=thick
   c.moveTo(...pts.shift());for(let p of pts)c.lineTo(...p)
   c.stroke()
  }
  if(walk){
   c.beginPath();c.arc(38,13,9,0,TAU);c.fill()
   trace(15,[42,29],[36,49])
   trace(8,[18,46],[23,34],[39,28],[51,41],[67,39])
   trace(11,[23,79],[38,49],[50,61],[59,79])
  }else{
   c.fillRect(19,31,43,28)
   for(let i=0;i<4;i++)trace(10,[24+i*11.1,39],[24+i*11.1,[19,11,9,19][i]])
   trace(10,[61,49],[73,37])
   c.beginPath();c.arc(41,53,22,0,TAU);c.fill()
   c.fillRect(28,62,26,19)
  }
 })
}
export function pedestrian(q,lv,axis){
 if(!lv)return
 q.box(0,2.656,.231,.494,.516,.271,black,M.METAL)
 q.box(0,2.93,.287,.516,.038,.433,black,M.METAL)
 for(let s of [-1,1])q.box(.238*s,2.651,.343,.021,.521,.288,black,M.METAL)
 q.front(0,2.66,.37,.421,.419,0x111413)
 q.front(0,2.66,.375,.324,.356,0xff6926,axis?69:71,led(false))
 q.front(0,2.66,.377,.328,.356,0xfffeef,axis?70:72,led(true))
 if(lv===2){
  q.box(0,1.115,.152,.178,.236,.105,0xe8b033,M.METAL)
  q.disk(0,1.093,.209,.067,.067,black,M.METAL,10)
  q.disk(0,1.093,.213,.044,.044,alum,M.METAL,10)
  q.box(0,1.421,.129,.199,.314,.035,tape)
  sign(q,0,1.453,.15,.177,.184,pic('btn',81,95,(c,w,h)=>{
   for(let [i,line] of ['PUSH','BUTTON','FOR','WALK'].entries())textFit(c,line,40,11+i*23,w-4,18,'Narrow',640,'#212528')
  }))
  q.front(0,1.316,.15,.031,.015,black)
 }
}
function semaphore(f,info,lv){
 if(info.ornate)return avenueSignal(f,info,lv,head,pedestrian)
 let {name,cross,axis,mast,hw,city}=info
 const tint=city?0x37443d:pole,top=mast?6.53:4.54
 f.pole(0,0,0,top,.139,tint,M.METAL,.084,lv===2?13:7)
 if(lv){
  f.pole(0,0,0,.232,.23,tint,M.METAL,.197,10)
  for(let y of [.246,1.65,2.426,3.22,4.447,top-.176])f.pole(0,0,y,.049,.153-y*.007,alum,M.METAL,.15-y*.007,8)
  f.ball(0,top,0,.102,tint,M.METAL,.07,.103,7)
 }
 head(f.sub(0,.074,0,3.845),lv,axis)
 pedestrian(f,lv,axis)
 pedestrian(f.sub(0,0,pi*.5),lv,!axis)
 if(mast){
  let len=hw+.642
  f.pipe([0,5.719,0],[-1.824,6.138,0],.098,tint,M.METAL,.094)
  f.pipe([-1.824,6.138,0],[-len,6.284,0],.094,tint,M.METAL,.047)
  head(f.sub(-len+.535,.027,0,6.034),lv,axis)
  if(hw>7.1)head(f.sub(-len+3.96,.031,0,5.927),lv,axis)
  if(lv){
   blade(f.sub(0,.15),cross,6.089,-1.74,true)
   f.pipe([0,6.478,0],[-len+.663,6.28,0],.013,pole,M.METAL,.013,4,false)
  }
 }else if(lv){
  blade(f,cross,4.774,-.052,true)
 }
}
function utility(q,lv){
 q.pole(0,0,.023,.008,.392,0x3d3934,M.METAL,.386,19)
 if(lv===2){
  q.pole(0,0,.031,.008,.35,0x686052,M.METAL,.343,20)
  for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++){
   const x=i*.043,z=(j+(i%2)*.49)*.057
   if(x*x+z*z<.089)q.flat(x,.042,z,.029,.045,0x413d36,M.METAL)
  }
  for(let s of [-1,1])q.flat(s*.284,.045,0,.023,.067,black)
 }
}
function grate(q,lv){
 q.flat(0,.021,0,.726,.352,0x353c39,M.METAL)
 if(lv===2){
  for(let i=-6;i<=6;i++)q.flat(.054*i,.024,0,.022,.33,0x6e685f,M.METAL)
  for(let z of [-.163,0,.163])q.flat(0,.027,z,.718,.023,0x736d5e,M.METAL)
 }
}
function pads(q,l){
 if(!l)return
 q.flat(0,.004,0,1.368,.597,0xd3a334,M.CONCRETE)
 if(l===2){
  for(let i=-10;i<=10;i++)for(let j=-4;j<=4;j++){
   q.flat(i*.061,.008,j*.061,.028,.028,0xedc153)
   q.flat(i*.061+.006,.007,j*.061+.005,.031,.033,0xbc8b2e)
  }
 }
}
export function stopWord(){
 return pic('stopline',206,122,(c,w,h)=>textFit(c,'STOP',w/2,h/2,w-9,h-10,'Narrow',600,'#fffcf5',4))
}
function paintLine(q,l){
 if(l)q.flat(0,.036,0,2.721,2.338,0xebe7db,M.SIGN,stopWord())
}
function chevrons(){
 return pic('cyclist',115,206,(c,w,h)=>{
  c.lineWidth=6;c.lineJoin='round';c.strokeStyle='#eae8de';c.lineCap='round'
  for(let y of [12,41]){
   c.lineWidth=11;c.beginPath();c.moveTo(8,y+22);c.lineTo(58,y);c.lineTo(107,y+22);c.stroke()
  }
  c.lineWidth=4
  for(let x of [26,89]){c.beginPath();c.arc(x,162,22,0,TAU);c.stroke()}
  c.beginPath()
  for(let [x,y] of [[26,162],[47,128],[73,128],[50,162],[26,162],[50,162],[41,112],[30,112],[50,112],[41,112],[50,162],[73,128],[89,162],[69,112],[86,112],[91,119],[83,125]])c.lineTo(x,y)
  c.stroke()
 })
}
export function bikeMark(f,l){if(l)f.flat(0,.029,0,1.317,2.896,0xf1f0ed,M.SIGN,chevrons())}
// Paired crossing signals west of the station. Local +x on the
// dividing island spans the two westbound lanes. They use the same
// cycle as the queues on Palm and University.
export function campusMast(q,info,l){
 const {arm,cross,main}=info
 const tall=arm!==0,y=tall?9.847:4.692
 q.pole(0,0,0,y,.147,pole,M.METAL,tall?.068:.09,11)
 q.pole(0,0,0,.303,.237,alum,M.METAL,.192,11)
 if(tall){
  let lamp=Math.sign(arm)
  const a=arm
  q.pipe([0,5.517,0],[a,6.071,0],.071,pole,M.METAL,.046)
  q.pipe([0,4.416,0],[a,6.071,0],.051,pole,M.METAL,.032)
  for(let r of [.233,.544])q.pipe([a*r,mix(4.416,6.071,r),0],[a*r,mix(5.517,6.071,r),0],.031,pole,M.METAL)
  head(q.sub(a,0,0,6.07),l,main)
  blade(q.sub(0,.173),cross,6.782,0,false)
  q.pipe([0,y-.226,0],[lamp*2.277,y+.69,0],.046,pole,M.METAL,.043)
  q.pipe([lamp*2.277,y+.69,0],[lamp*3.452,y+.746,0],.043,pole,M.METAL,.037)
  q.box(lamp*3.283,y+.731,0,.76,.112,.268,alum,M.METAL)
  q.box(lamp*3.358,y+.66,0,.545,.058,.217,0xffe9ad,M.GLOW)
  if(l)for(let h of [1.01,1.77,4.091,5.548,6.439,7.151,9.459])q.pole(0,0,h,.063,.163-h*.0078,alum,M.METAL)
  if(l&&cross==='Palm Drive'){
   const p=q.sub(0,.166)
   p.box(0,3.644,0,.667,.827,.057,0xf7f4e9,M.METAL)
   p.front(0,3.644,.031,.65,.797,0xffffff,M.SIGN,pic('camino-no-u',168,206,(c,w,h)=>{
    c.fillStyle='#f8f6ed';c.fillRect(0,0,w,h)
    c.lineWidth=13;c.beginPath();c.moveTo(112,149);c.lineTo(112,85);c.arc(84,85,28,0,-Math.PI,true);c.lineTo(56,117);c.stroke()
    c.beginPath();c.moveTo(29,103);c.lineTo(56,145);c.lineTo(83,103);c.fillStyle='#19222b';c.fill()
    c.strokeStyle='#be201e';c.beginPath();c.arc(84,101,68,0,Math.PI*2);c.stroke()
    c.beginPath();c.moveTo(35,52);c.lineTo(132,149);c.stroke()
   }))
  }
 }else head(q.sub(0,.076,0,3.953),l,main)
 if(!tall||!main)pedestrian(q,l,main)
}
export function junctions(world,insert){
 const {data,nav}=world
 function draw(fn,q,extra,rad=.1){
  insert(q.x,q.z,(b,v,lv)=>{let t=new Frame(b,q.x,q.z,q.a,q.y);extra?fn(t,extra,lv):fn(t,lv)},null,rad)
 }
 for(let [x,z,a,arm,main,cross]of standards){
  const q=site(null).sub(x,z,a)
  const y=nav.height(q.x,q.z)
  draw(campusMast,new Frame(null,q.x,q.z,q.a,y),{arm,main,cross},Math.abs(arm)+.75)
  nav.disc(q.x,q.z,.203,1)
  world.light.add(q.x+q.u*arm*.54,q.z+q.v*arm*.54,11.863,.677)
 }
 if(data.bikeway)for(let [x,z,a,arm,main,cross] of [
  [-423.937,27.184,-1.947,6.661,true,'Palm Drive'],
  [-426.537,15.444,-1.973,0,true],
  [-407.779,33.189,1.371,-7.408,true,'El Camino Real'],
  [-412.342,10.181,.211,0,false],
  [-420.7,39.023,3.194,0,false],
  [-316.482,-14.351,1.434,8.237,true,'University Circle'],
  [-317.477,13.762,1.447,0,true],
  [-344.301,-7.487,-1.717,-7.22,true,'University Circle'],
  [-342.802,14.429,-1.714,0,true],
  [-334.08,-11.71,.204,0,false],
  [-355.03,19.592,.155,0,false]
 ]){
  draw(campusMast,new Frame(null,x,z,a,nav.height(x,z)),{arm,main,cross},11)
  nav.disc(x,z,.205,1)
  if(arm)world.light.add(x,z,12.211,.614)
 }
 for(let [x,z,arms,signal,stops] of data.i){
  if(z>1518){
   if(!data.oldPaloAlto||!inOldPaloAlto(x,z)||abs(x-170.5)<1.7&&z>1530&&z<2534)continue
   const birch=collegeAtBirch(arms)
   if(birch){
    birchPosts(nav,birch)
    insert(x,z,birchControls,birch,birch<0?23:15)
    continue
   }
   const plan=sideStreetAt(arms)
   if(plan){
    insert(x,z,(b,p,l)=>sideStreetPaint(b,p,l,stopWord),plan,29.5)
    sideStreetPosts(nav,plan,draw,stopPost)
    continue
   }
  }else if(x<-618||z<-412||x>969&&!(data.seneca&&inSeneca(x,z)))continue
  if(passageAt(x,z))continue
  const r=rng(x*.721+z*.235)
  let city=arms.some(x=>x[3]===2),arterial=arms.some(x=>x[3]===3),all=stops.length===arms.length
  let utilityX=r.b(-2.15,2.15),utilityZ=r.b(-2.05,2.04)
  if(nav.skin(x+utilityX,z+utilityZ)===1)draw(utility,new Frame(null,x+utilityX,z+utilityZ,1.7))
  for(let [j,[name,a,w,k]] of arms.entries()){
   let side=arms.find(A=>A[0]!==name)
   if(!side)continue
   const [cross,c,h]=side
   const f=new Frame(null,x,z,a),axis=abs(cos(a))>.72,stop=stops.includes(j)
   const simple=abs(sin(a-c))>.95
   const bar=stop&&!arms[j][4]&&limitBar(x,z,name,a,w)
   if(signal||stop||!stops.length&&j===0){
    const across=signal?-1:1
    const ornate=signal&&!arterial&&abs(z)<1.135&&x>=-86&&x<622&&simple
    const main=ornate&&x===0
    let spot
    if(bar){
     // Follow the real ends of the lines at the skewed junctions.
     for(const edge of [.93,1.28,1.61,2.04,2.44,2.86,3.36]){
      const t=bar.pose.sub(bar.width/2+edge,0)
      const {x:X,z:Z}=t,H=nav.height(X,Z)
      if(H<.094||nav.acrossLanding(X,Z,.209)||nav.occupied(X,Z,.316)||nav.skin(X,Z)===2)continue
      t.y=H;spot=t;break
     }
    }
    if(atLowell(x,z)){
     const [u,v]=lowellPost
     spot=new Frame(null,u,v,a-pi*.5,nav.height(u,v))
    }
    if(main){
     let [u,v]=emersonFoot(axis,a)
     spot=new Frame(null,u,v,a-pi*.5,nav.height(u,v))
    }
    if(!spot)for(let [dx,dz] of [[1.35,.88],[1.26,1.36],[1.88,.779],[2.276,.793],[3.019,.895],[4.217,.552],[.91,2.05],[5.241,.819],[2.036,1.872],[6.61,1.151]]){
     let t=f.sub(across*(h+dx),-w-dz,-pi/2)
     let X=t.x,Z=t.z,H=nav.height(X,Z)
     if(H<.094||nav.acrossLanding(X,Z,.211)||protectedSite(X,Z,.239)||nav.occupied(X,Z,.387)||passageAt(X,Z))continue
     t.y=H;spot=t;break
    }
    if(spot){
     nav.disc(spot.x,spot.z,ornate?.269:signal?.18:.084)
     draw(signal?semaphore:stopPost,spot,{cross,name,city,hw:w,axis,mast:arterial,all,stop,ornate,main},13)
     if(ornate){
      const [u,y,v]=spot.sub(0,0,pi/4).p(0,8.42,1.706)
      world.light.add(u,v,y,.786)
     }
     if(signal)world.light.add(spot.x,spot.z,3.444,.064)
    }
   }
   if(bar){
    draw(paintLine,bar.pose.sub(0,3.158),null,2)
    continue
   }
   if(!simple)continue
   if(stop)draw(paintLine,f.sub(h+5.588,-w*.42,-pi/2))
   if(atLowell(x,z)||crescentCorner(x,z)||terraceCorner(x,z))continue
   if(city||arterial||all){
    for(let d of [-1,1]){
     if((arms[j][5]||0)&(d<0?1:2))continue
     let wrist=f.sub(h+1.829,d*(w+1.762))
     if(nav.acrossLanding(wrist.x,wrist.z,.976))continue
     // Rotate the warning pad onto the rounded part of the actual curb.
     let t=f.sub(h+2.631,d*(w+.48))
     let edges=nav.city.k,best=1.92,q
     for(let p of edges)for(let k=0;k<p.length-2;k+=2){
      if(t.x<min(p[k],p[k+2])-2||t.x>max(p[k],p[k+2])+2||
         t.z<min(p[k+1],p[k+3])-2||t.z>max(p[k+1],p[k+3])+2)continue
      let [u,v]=projectToSegment(t.x,t.z,p[k],p[k+1],p[k+2],p[k+3]),e=hypot(t.x-u,t.z-v)
      if(e>=best)continue
      const a=Math.atan2(p[k+3]-p[k+1],p[k+2]-p[k])
      let frame=new Frame(null,u,v,a)
      let sign=nav.skin(...frame.p(0,0,.48).filter((_,i)=>i!==1))===1?-1:1
      q=frame.sub(0,.519*sign)
      best=e
     }
     if(!q)continue
     q.y=nav.height(q.x,q.z)
     if(q.y<.129||nav.occupied(q.x,q.z,.54))continue
     let clear=true
     for(let u of [-.66,.66])for(let v of [-.29,.29]){
      let [X,,Z]=q.p(u,0,v)
      if(abs(q.y-nav.height(X,Z))>.005)clear=false
     }
     if(clear)draw(pads,q)
    }
   }
   if(name==='Bryant Street'||name==='University Avenue'&&x<688){
    const mark=arms[j][4]
    draw(bikeMark,f.sub(mark?(mark[3]||mark[2])+2.57:h+7.76,w*.327,pi/2))
   }
   if(city||r()<.61)draw(grate,f.sub(arms[j][4]?arms[j][4][2]+1.534:h+4.388,-w+.27))
  }
 }
}
