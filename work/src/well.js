// 201 Alma at Hawthorne. +Z on the tower points to the tracks, +X
// to the old bike shop. Dimensions here are metres above street datum.
import {Frame,unit,inside} from './mesh.js'
import {M,pi,TAU,abs,cos,sin,hypot,mix,rng,tint,blend} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {bench} from './props.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'

const X=-134.993,Z=-402.294,mid=pi/2
const concrete=0xc6c3bb,lip=0xa3998b,patina=0x675241,iron=0x3d423e,dark=0x292927
const pair=[-1,1],stone=M.CONCRETE
const cap=23.08
function radius(h){
 return h<3.06?6.096:h<15.13?6.048-(h-3.06)*.099:4.852
}
const rp=(a,y,r=radius(y))=>[r*sin(a),y,r*cos(a)]

// Refit the collision polygon at ground level. The mapped polygon is
// closer to the cornice silhouette and loses over a metre at the foot.
function outline(){
 const p=[]
 for(let j=0;j<=40;j++){
  let a=.406+(TAU-.812)*j/40
  p.push(X-6.108*cos(a),Z+6.108*sin(a))
 }
 p.push(X-9.916,Z-2.411,X-9.916,Z+2.411)
 return p
}
// Use continuous cylindrical UVs and normals through each form lift.
// The amount of mineral staining changes between lifts but the streaks
// below the tank follow the same vertical lines down the concrete.
function drum(q,l){
 const b=q.b,N=l===2?112:l?56:48,step=TAU/N
 const tones=[.88,.937,.961,.933,.971,.942,.9,.962,.912,.907,.858,.842,.886,.857,.854]
 const lifts=[.055,1.456,3.06,4.54,6.046,7.612,9.098,10.627,12.14,13.605,15.13,16.619,18.149,19.658,21.16,22.68]
 const R=rng(191001),salt=Array.from({length:N},(_,j)=>{
  let v=R()
  return v>.79?R.b(.05,.16):v<.24?-R.b(.03,.081):R.b(-.025,.045)
 })
 const cut=l?TAU/112:0
 const notch=j=>l&&j%(N/4)<(l===2?2:1)
 const point=(u,y,r)=>q.p(...rp(u,y,r))
 function between(hi,lo,r,R,c,fade=0,stains=0,omit=false){
  let slope=(r-R)/(hi-lo)
  for(let j=0;j<N;j++){
   if(omit&&notch(j))continue
   const a=j*step-cut,d=a+step
   const base=b.vi,i=(j+1)%N
   const ao=(t,s)=>t+(salt[s]*stains)
   const add=(u,r,y,t)=>{
    const n=unit(-cos(u),slope,sin(u))
    b.vert(point(u,y,r),n,c,stone,6.28*u/5.87-4096,y/5.54,t)
   }
   b.space(4,6)
   add(a,r,lo,ao(1-fade,j));add(d,r,lo,ao(1-fade,i))
   add(d,R,hi,ao(1,i));add(a,R,hi,ao(1,j))
   b.idx(base,base+1,base+2);b.idx(base,base+2,base+3)
  }
 }
 if(!l){
  between(3.07,.055,6.1,6.1,0xbfb29e,.2)
  between(15.133,3.07,6.1,4.85,concrete,.073)
  between(22.723,15.133,4.85,4.85,0xa9a092)
 }else{
  for(let j=0;j<lifts.length-1;j++){
   let y=lifts[j],Y=lifts[j+1],r=radius(y),R=radius(Y)
   if(!j)r=6.16
   let pale=j<10?concrete:0xbdbab3
   // Form ties, shallow offsets at the casting joints and an inset row
   // of boarded lights. All surfaces share edges, including the returns.
   const c=tint(pale,tones[j]),h=y+.037,m=Math.min(Y-.2,y+.338)
   let starts=r+.017,rr=mix(r,R,(m-y)/(Y-y)),s=j>=4&&j<=10?1.46:.623
   const open=j===4||j===5
   between(h,y,r,starts,tint(c,.807),.09,.34,open)
   between(m,h,starts,rr,tint(c,.976),.039,s,open)
   between(Y,m,rr,R,c,j?0:.083,s,open)
  }
  for(let j=0;j<4;j++){
   const f=q.sub(0,0,j*mid)
   const produce=(a,h,i)=>f.p(...rp(a,h,radius(h)-i))
   const y=lifts[4],Y=lifts[6],k=.214
   for(let s of pair){
    const a=cut*s
    for(let [h,H] of [[y,7.612],[7.612,Y]])b.quad(produce(a,h,0),produce(a,h,k),produce(a,H,k),produce(a,H,0),0x897766,stone)
   }
   for(let h of [y,Y])b.quad(produce(-cut,h,0),produce(cut,h,0),produce(cut,h,k),produce(-cut,h,k),lip,stone)
   const pane=(u,v,h,H,i,c,m=M.PLANK)=>{
    const p=(t,z)=>produce((2*t-1)*cut,z,i)
    b.quad(p(u,h),p(v,h),p(v,H),p(u,H),c,m)
   }
   pane(0,1,y,Y,k-.007,dark,M.MATTE)
   for(let h of [y+.085,Y-.69])pane(.011,.989,h,h+.591,.096,lip,stone)
   for(let i=0;i<5;i++)pane(.03+.19*i,.215+.19*i,y+.68,Y-.684,.17,tint(0x684634,1-.084*cos(3*i)))
   for(let h of [y+.77,Y-.78])pane(.023,.98,h,h+.064,.151,patina,M.IRON)
   // Projecting fixture above the slot in the Alma elevation.
   if(j===0){
    const y=10.491,z=radius(y)
    f.pole(.004,z+.036,8.83,1.68,.028,0x706655,M.METAL,.024,6)
    f.box(0,y,z+.038,.207,.16,.257,0x4b4740,M.METAL)
    f.pipe([0,y,z+.07],[0,y+.146,z+.493],.036,patina,M.METAL)
    f.pole(0,z+.47,y+.083,.134,.189,0x483c2c,M.METAL,.085,12)
    f.ball(0,y+.099,z+.47,.097,0xdbb475,M.GLASS,.069)
   }
  }
 }
 // Integral rim, undercut shadow and low domed top.
 const edge=[[22.68,4.852],[22.735,4.916],[22.824,4.993],[22.848,5.099],[23.068,5.097],[cap,4.951]]
 for(let j=1;j<edge.length;j++){
  let [y,r]=edge[j-1],[Y,R]=edge[j]
  between(Y,y,r,R,[0,0x81725f,lip,0x665a4e,0x7c6d5e,0x8e806d][j],.104)
 }
 for(let i=0;i<6;i++){
  let h=t=>cap+.928*(1-(1-t/6)**1.68),r=t=>4.951*(1-t/6)
  if(i<5)between(h(i+1),h(i),r(i),r(i+1),0xab9e8c)
  else for(let j=0;j<N;j++)b.tri(point(j*step-cut,h(i),r(i)),point((j+1)*step-cut,h(i),r(i)),q.p(0,h(6),0),0xbaab90,stone)
 }
 if(!l)return
 // Dark remnants of iron ties at the first upper band.
 for(let j=0;j<24;j++){
  let f=q.sub(0,0,TAU*j/24)
  f.disk(0,15.314,4.882,.047,.048,0x827567,M.IRON,7)
 }
}

function entrance(q,l){
 // A squat rusticated equipment house enters the shaft. Board-and-batten
 // doors close the rectangular opening under a single projecting stone.
 const f=q.sub(0,9.914)
 const w=4.774,dp=4.98
 if(!l){
  f.box(0,2.027,-dp/2,w,4.08,dp,concrete,stone)
  f.front(0,1.226,.012,1.66,2.23,0x523f32,M.PLANK)
 }else{
  const c=0xb5a794,oak=0x79604d,r=rng(2034)
  f.box(0,2.044,-2.61,w-.103,4.036,4.956,0x7e7060,stone)
  const band=[.058,.329,.834,1.36,1.891,2.415,2.936,3.47,3.984]
  for(let i=1;i<band.length;i++){
   const y=band[i-1],Y=band[i]-.022,k=i===1?.113:0
   const gap=i<7?1:0,span=w*.5+k-gap
   for(let s of pair){
    f.box(s*(span*.5+gap),(Y+y)/2,-dp/2+k/2,span,Y-y,dp+k,tint(concrete,r.b(.958,1.03)),M.LIMESTONE,31)
   }
  }
  f.box(0,1.298,-.092,1.942,2.448,.15,0x3e3329,M.PLANK)
  for(let s of pair){
   f.box(s*.984,1.408,.108,.241,2.654,.34,concrete,M.LIMESTONE)
   f.box(s*.869,1.4,.075,.07,2.53,.25,0x84735e,stone)
   f.box(s*1.092,1.419,.103,.066,2.67,.119,c,stone)
   f.box(s*.425,1.298,.021,.828,2.31,.047,0x5b4438,M.PLANK)
   if(l<2)continue
   for(let i=0;i<7;i++){
    f.box(s*(.078+i*.115),1.279,.051,.108,2.271,.024,tint(oak,r.b(.73,1.15)),M.PLANK,13)
   }
   for(let h of [.312,2.243]){
    f.box(s*.424,h,.082,.83,.13,.057,tint(oak,.86),M.PLANK)
    f.box(s*.715,h,.127,.286,.066,.04,iron,M.IRON)
    f.pipe([s*.856,h-.057,.14],[s*.856,h+.057,.14],.026,patina,M.IRON)
    for(let u of [.589,.765])f.disk(s*u,h,.149,.011,.011,0x82746a,M.METAL,6)
   }
   f.beam([s*.775,.387,.078],[s*.074,2.17,.078],.117,.044,0x6d5241,M.PLANK)
   f.box(s*.048,1.274,.104,.074,2.223,.039,0x4c3b2d,M.PLANK)
   f.box(s*.093,1.21,.137,.182,.058,.022,0x3c3830,M.IRON)
  }
  f.box(0,2.563,.104,2.185,.203,.324,0x9b8c77,M.LIMESTONE)
  f.box(0,2.711,.123,2.337,.113,.427,0xd4c7ae,stone)
  f.box(0,2.936,.144,.323,.301,.303,0x817764,M.IRON)
  f.box(0,2.965,.286,.331,.129,.146,0x3d382e,M.METAL)
  f.box(0,2.876,.328,.302,.042,.112,0xe0d5aa,M.GLASS)
  if(l===2){
   f.box(.012,1.135,.166,.083,.109,.045,0x9e8255,M.METAL)
   f.box(0,.142,.146,2.041,.058,.845,0xaa9880,M.LIMESTONE)
   for(let s of pair)f.box(s*2.375,.479,-3.136,.108,.201,.357,0x584a39,M.IRON)
  }
 }
 f.box(0,4.014,-dp/2+.062,w+.264,.122,dp+.124,lip,stone)
 f.box(0,4.137,-dp/2+.108,w+.439,.147,dp+.216,0x72644f,M.METAL)
 f.box(0,4.22,-dp/2+.132,w+.538,.059,dp+.264,0x90794e,M.METAL)
 f.flat(0,4.256,-dp/2+.026,w+.124,dp+.041,0x9f957f,M.GRAVEL)
}
export function well(b,rec,l){
 const f=new Frame(b,X,Z,mid)
 drum(f,l)
 entrance(f,l)
}

const valve=[-152.749,-404.173,1.653],seats=[
 [-155.049,-403.506,-1.684],
 [-152.01,-409.472,.485]
]
// The display is an industrial gate valve with an exposed rising stem,
// two capped flanges, a hand wheel and a small side tap.
function pump(f,l){
 const wear=0x786550,alloy=0x604e3e,inlay=0x887c60,c=0x4d5753
 const n=l===2?18:9
 f.box(0,.042,0,1.684,.094,1.01,0x9d9383,stone)
 f.box(0,.085,0,.811,.044,.579,0x695d4f,M.IRON)
 f.pole(0,0,.083,.065,.251,alloy,M.METAL,.233,n)
 f.pole(0,0,.119,.296,.189,c,M.METAL,.132,n)
 f.ball(0,.491,0,.243,c,M.IRON,.296,.198,n)
 f.pole(0,0,.65,.183,.211,0x4a514d,M.IRON,.129,n)
 f.pole(0,0,.759,.059,.181,alloy,M.METAL,.204,n)
 f.pole(0,0,.825,.059,.188,c,M.METAL,.161,n)
 f.pole(0,0,.857,.326,.036,inlay,M.METAL,.027,10)
 f.pole(0,0,.941,.076,.063,alloy,M.IRON,.048,8)
 for(let s of pair){
  const span=(a,b,h,R,r,col)=>f.pipe([s*a,h,0],[s*b,h,0],R,col,M.METAL,r,n)
  span(.142,.39,.46,.164,.14,c)
  span(.316,.356,.46,.232,.231,wear)
  span(.362,.41,.46,.226,.227,0x464e4b)
  span(.386,.445,.46,.142,.129,alloy)
  span(.431,.476,.46,.136,.112,0x585848)
  if(l===2){
   for(let i=0;i<8;i++){
    const t=i*pi/4,z=.188*cos(t),y=.46+.188*sin(t)
    f.pipe([s*.305,y,z],[s*.45,y,z],.016,patina,M.IRON,.016,7)
    f.pipe([s*.412,y,z],[s*.437,y,z],.027,tint(0x9f8358,.7+sin(i)*.18),M.METAL,.024,6)
   }
   f.pipe([s*.179,.711,0],[s*.119,.911,0],.026,c,M.METAL)
   for(let z of [.19,-.19])f.pole(s*.266,z,.104,.041,.028,alloy,M.METAL,.03,6)
  }
 }
 // Horizontal ring around the spindle with six spokes.
 let pt=t=>[.273*cos(t),.983,.273*sin(t)]
 for(let i=0;i<2*n;i++){
  let t=i*pi/n
  f.pipe(pt(t),pt(t+pi/n),.022,c,M.METAL,.022,6,false)
  if(i%(n/3)===0)f.pipe([0,.949,0],pt(t),.027,iron,M.IRON,.014,6)
 }
 if(l===2){
  f.pipe([-.327,.626,0],[-.385,.739,0],.032,c,M.CHROME)
  f.pipe([-.385,.739,0],[-.385,.739,.223],.023,alloy,M.METAL)
  f.pipe([-.385,.739,.213],[-.385,.656,.232],.024,wear,M.METAL)
  f.pole(-.381,.063,.742,.047,.019,0x7c694a,M.METAL)
  f.pipe([-.483,.786,.064],[-.294,.786,.064],.015,0x544d39,M.IRON)
  f.box(0,.602,.186,.153,.084,.014,alloy,M.METAL)
  sign(f,0,.604,.196,.123,.047,'P. A.',0xcbac83,'Serif',710,1)
 }
}

// Original field notes for the six reading stands. The exhibits use an
// illustration and a very short label so they can be read at eye level.
const displays=[
 [-158.864,-407.665,-1.084,'On the corner','201 ALMA STREET',['Hawthorne meets Alma','along the railroad. The','tower stood here long','before the little park.']],
 [-153.494,-411.136,.31,'Storing water','150,000 GALLONS',['A tank high above the','street held a reserve for','the city. Gravity kept the','water under pressure.']],
 [-149.816,-410.566,.881,'The old well','BELOW GROUND',['Palo Alto once drew its','water from local wells.','Pumps lifted groundwater','into the city system.']],
 [-146.982,-405.771,1.174,'Cast in place','DECEMBER 1910',['Concrete reinforced with','steel forms the tapering','tower. Find the horizontal','lines between pours.']],
 [-149.764,-399.612,2.412,'Changing supply','1962',['Hetch Hetchy water took','the place of the local','supply. The city kept the','well as a reserve.']],
 [-155.758,-400.729,3.592,'A small park','TOWER WELL',['Native plants frame a','public path on the old','utility site. Look for the','iron hand wheel nearby.']]
]
function graphic(ctx,n,x,y){
 const green='#375248',sun='#cc793e',blue='#6a9c9c',pale='#fcf4de'
 const path=(c,...p)=>{
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(p[0],p[1])
  for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1])
  ctx.closePath();ctx.fill()
 }
 const circle=(x,y,r,c,w=0)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,TAU)
  if(w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  else{ctx.fillStyle=c;ctx.fill()}
 }
 const bar=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 ctx.save();ctx.translate(x,y)
 bar(0,0,210,211,'#d8dbc2')
 if(n===0){
  for(let x of [24,42,59,134,197])bar(x,0,5,211,x<40?green:pale)
  for(let y of [32,104,181])bar(42,y,168,8,pale)
  for(let y=4;y<208;y+=9)bar(18,y,17,3,green)
  bar(64,111,49,30,sun);circle(101,126,11,green)
  ctx.translate(117,20);path(green,0,0,-5,15,0,12,5,15)
 }else if(n===1||n===3){
  circle(55,49,32,sun)
  path(green,53,194,65,87,65,34,56,34,56,25,106,13,154,25,154,34,145,34,145,87,158,194)
  bar(0,194,210,17,green)
  if(n===1){
   bar(72,50,67,35,blue);bar(102,85,6,117,blue);bar(108,196,102,6,blue)
   for(let x of [74,100,126])circle(x,44,3,pale)
  }else{
   for(let j=0;j<=8;j++)bar(71-j*.95,45+j*15,68+j*1.96,1.5,'#ccbea1')
   bar(101,113,9,21,sun);bar(84,153,44,42,'#b3976a');bar(95,165,22,30,green)
  }
 }else if(n===2){
  bar(0,85,210,126,'#bbaa7c');bar(0,164,210,47,blue)
  bar(93,53,25,138,green);bar(101,47,9,146,pale);bar(0,78,210,9,green)
  bar(68,45,75,26,green);bar(102,21,6,24,green);bar(82,22,47,4,sun)
  for(let j=0;j<3;j++){let y=162-27*j;path(blue,87,y,105,y-14,123,y,105,y-6)}
 }else if(n===4){
  path(green,0,53,50,19,124,98,161,44,210,73,210,211,0,211)
  path(pale,23,39,50,19,85,56,51,42,42,55)
  path(blue,0,128,210,128,210,211,0,211)
  for(let i=0;i<4;i++)bar(24+i*19,147+i*13,158-i*39,4,pale)
 }else{
  circle(105,106,72,green,14);circle(105,106,17,sun)
  ctx.translate(105,106)
  for(let j=0;j<6;j++){ctx.rotate(TAU/6);bar(-4,14,8,55,green)}
 }
 ctx.restore()
}
function fieldCard(q,n,l){
 const pick=displays[n],w=.777,d=.449,t=.857
 const pt=(x,v,k=0)=>q.p(x,t+.532*v+.847*k,-.847*v+.532*k)
 for(let x of [-.315,.315]){
  q.box(x,.407,0,.046,.844,.055,iron,M.METAL)
  q.box(x,.027,0,.178,.057,.168,0xb1a085,stone)
  q.beam([x,t-.134,.161],[x,t+.074,-.159],.052,.057,iron,M.METAL)
 }
 const panel=(h,r,k)=>[pt(-h,-r,k),pt(h,-r,k),pt(h,r,k),pt(-h,r,k)]
 q.b.quad(...panel(w/2,d/2,-.034).reverse(),iron,M.METAL)
 const top=panel(w/2,d/2,.007),bottom=panel(w/2,d/2,-.034)
 for(let i=0;i<4;i++)q.b.quad(bottom[i],bottom[(i+1)%4],top[(i+1)%4],top[i],iron,M.METAL)
 q.b.quad(...top,iron,M.METAL)
 if(l<2){q.b.quad(...panel(.372,.205,.012),0xccbf9e,M.MATTE);return}
 const uv=pic('Eyerly / panel '+n,666,366,(ctx,w,h)=>{
  ctx.fillStyle='#f5ebd3';ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#244138';ctx.fillRect(0,0,w,45)
  textFit(ctx,'PALO ALTO    /    TOWER WELL',194,24,336,21,'Sans',620,'#f4eaca',2)
  textFit(ctx,'0'+(n+1),614,24,45,21,'Sans',580,'#ecbe73')
  graphic(ctx,n,24,87)
  textFit(ctx,pick[4],129,324,202,17,'Sans',700,'#764126',1)
  textFit(ctx,pick[3],448,101,355,44,'Serif',740,'#234535')
  pick[5].forEach((v,i)=>textFit(ctx,v,448,172+39*i,359,27,'Sans',500,'#373a2f',0))
 })
 q.b.quad(...panel(.37,.204,.012),0xfffaf0,M.SIGN,undefined,uv)
}

// A short curving walk from Alma meets the service path off Hawthorne.
// The wider apron around the hand wheel leaves two ways past the plinth.
const paths=[
 [-163.65,-407.236],[-160.07,-407.32],[-157.77,-407.01],[-155.91,-407.24],
 [-154.07,-408.67],[-151.51,-410.683],[-149.72,-411.229],[-149.27,-414.52],
 [-146.747,-414.52],[-147.521,-410.28],[-148.627,-409.495],[-149.28,-407.581],
 [-148.12,-405.188],[-144.102,-404.21],[-144.102,-400.847],[-146.752,-400.571],
 [-149.507,-399.426],[-151.7,-399.361],[-154.316,-400.46],[-156.021,-402.123],
 [-157.239,-404.063],[-158.837,-405.222],[-161.11,-405.544],[-163.65,-405.356]
]
function trail(){
 const p=[],N=paths.length
 for(let i=0;i<N;i++){
  let a=paths[(i+N-1)%N],b=paths[i],c=paths[(i+1)%N]
  let corner=i===0||i===7||i===8||i===13||i===14||i===N-1
  for(let j=0;j<(corner?1:7);j++){
   let t=j/6
   for(let k=0;k<2;k++)p.push(corner?b[k]:b[k]+.438*((a[k]-b[k])*(1-t)**2+(c[k]-b[k])*t*t))
  }
 }
 return p
}
const walk=trail()
const nameplate=[-160.616,-410.327,2.067]
const box=[-135.441,-411.786,pi]
const field=(b,p)=>new Frame(b,...p,.126)
export function wellSite(data){
 const tower=data.b.find(t=>t[0]===51555)
 if(!tower||data.towerWell)return
 data.towerWell=true
 tower[4]=outline()
 tower[2]=24.008
 const a=data.shrub
 if(!a)return
 let n=0
 for(let i=0;i<a.length;i+=3){
  let x=a[i]/8,z=a[i+1]/8
  if(x> -162.96&&x< -126.271&&z> -414.36&&z< -390.874)continue
  a[n++]=a[i];a[n++]=a[i+1];a[n++]=a[i+2]
 }
 a.length=n
}
function plots(b,l){
 b.poly([walk],.123,0xcab794,M.GRAVEL,1,1.446)
 // Disturbed dry edges, mixed drifts of grass, sage and late bloom.
 if(!l)return
 const f=new Frame(b),R=rng(2003112)
 const reserved=[...seats.map(([x,z,a])=>[x,z,1.11]),[...box.slice(0,2),1.86],[-160.61,-410.32,1.54],...displays.map(([x,z])=>[x,z,.59])]
 let close=(x,z,r)=>reserved.some(([u,v,d])=>hypot(u-x,v-z)<d+r)
 for(let j=0;j<walk.length;j+=2){
  let t=(j+2)%walk.length
  const x=walk[j],z=walk[j+1],X=walk[t],Z=walk[t+1]
  if(x===X&&x<-162||z===Z&&z<-414)continue
  const d=hypot(x-X,z-Z),n=Math.ceil(d*2.54)
  for(let k=0;k<n;k++){
   const p=R.b(.054,.34),s=k/n,u=mix(x,X,s)+(Z-z)*p/d,v=mix(z,Z,s)-(X-x)*p/d
   if(u< -162.865||v< -414.147||u> -145.121&&v> -405.108&&v< -399.4||close(u,v,.16))continue
   let c=R.pick([0xb59b59,0xc9ad66,0xa38949,0x80833c])
   tuft(f,u,.112,v,R.b(.28,.51),R.b(.176,.396),c,R)
  }
 }
 for(let [cx,cz,r,d,v] of [
  [-161.7,-412,1.74,2.46,2],[-157.601,-411.85,2.91,1.99,1],
  [-154.092,-413.432,2.11,1.47,0],[-159.405,-409.091,3.26,1.326,2],
  [-162.13,-402.976,1.66,2.833,1],[-159.381,-401.866,3.075,2.141,0],
  [-158.169,-398.42,3.932,1.92,2],[-152.126,-395.16,5.835,3.951,0],
  [-145.721,-394.883,3.394,4.664,1],[-147.151,-399.236,2.739,1.694,2],
  [-144.218,-411.962,2.991,2.542,1],[-145.368,-407.481,2.165,1.926,0],
  [-137.04,-413.383,4.618,1.084,2],[-132.349,-409.264,3.326,1.142,1],
  [-140.163,-396.507,1.611,1.858,0]
 ]){
  const hues=[0x6e8262,0x68764e,0x777338,0x959446,0x677358,0x61714c]
  for(let j=0;j<r*d*4.144;j++){
   const k=R()*TAU,a=Math.sqrt(R()),x=cx+r*cos(k)*a,z=cz+d*sin(k)*a
   if(x< -162.82||z< -413.981||z> -391.622||x> -126.739||inside(x,z,walk)||close(x,z,.128)||hypot(x-X,z-Z)<6.362)continue
   if(x>-145.423&&abs(z-Z)<2.998)continue
   const light=R.b(.855,1.143)
   let dry=R.b(.226,.65)
   if(v===2||R()<.292){
    const c=tint(R.pick([0xba9c53,0x999047,0xbfab6a,0x899253,0xa17e39]),light)
    tuft(f,x,.096,z,R.b(.453,.874),dry*1.25,c,R)
    if(l===2){
     for(let j=0;j<5;j++){
      let k=R()*TAU,h=dry*R.b(.634,1.354),reach=R.b(.038,.268)
      let end=[x+reach*sin(k),.12+h,z+reach*cos(k)]
      f.pipe([x,.117,z],end,.0063,c,M.MATTE,.0036,3,false)
      f.pipe(end,[end[0]+reach*.321,end[1]+.107,end[2]+reach*.321],.014,0xd4b66a,M.MATTE,.0061,4,false)
     }
    }
   }else{
    let sage=v===0?0x72836c:0x706f38
    let blooms=R()<.36?R.pick([0xa18aac,0xac8faa,0xe2cca8,0xc17151]):0
    bush(f,x,.086,z,dry,dry*R.b(.847,1.961),tint(blend(sage,R.pick(hues),.532),light),R,l,blooms)
   }
  }
 }
}
// The full-height base, brick-red fasteners and matte green paint
// distinguish the existing utility cabinet from the park furniture.
function switchgear(q,l){
 q.box(0,.054,0,3.358,.144,1.111,0xa69c89,stone)
 for(let x of [-.937,.597]){
  const w=x<0?1.134:1.794,h=x<0?.849:1.287
  q.box(x,h/2+.106,0,w,h,.85,0x485541,M.MATTE)
  q.box(x,h+.104,0,w+.041,.079,.882,0x586750,M.METAL)
  if(l===2){
   for(let s of pair){
    q.box(x+s*w*.244,h/2+.103,.432,w*.481,h-.109,.035,0x556248,M.METAL,29)
    for(let i=0;i<6;i++)q.box(x+s*w*.244,h-.026-i*.041,.459,w*.303,.018,.027,iron,M.METAL)
    q.box(x+s*.051,h*.45+.11,.474,.053,.119,.045,patina,M.METAL)
   }
  }
 }
}
function monument(f,l){
 const c=0x3e4734
 for(let s of pair){
  f.box(s*1.284,.629,0,.221,1.24,.212,0x958262,M.STONE)
  f.box(s*1.284,1.264,0,.267,.082,.263,0xb89970,M.STONE)
 }
 f.box(0,.777,0,2.476,.854,.124,c,M.MATTE)
 if(!l)return
 f.front(0,1.165,.07,2.227,.014,0xd9be8b)
 f.front(0,.391,.07,2.227,.014,0xd9be8b)
 sign(f,0,1.004,.074,1.269,.124,'FRED EYERLY',0xf1d99d,'Sans',580,6)
 sign(f,0,.774,.073,2.028,.232,'Tower Well Park',0xfff5d7,'Fraunces',560,1,false,true)
 sign(f,0,.51,.074,1.207,.08,'CITY OF PALO ALTO',0xe6c595,'Sans',580,8)
}
export function wellGarden(b,rec,l){
 plots(b,l)
 monument(field(b,nameplate),l)
 switchgear(field(b,box),l)
 if(!l)return
 pump(field(b,valve),l)
 for(let v of seats)bench(field(b,v),1.911,l,0x9d6237,0x403831)
 for(let i=0;i<displays.length;i++)fieldCard(field(b,displays[i].slice(0,3)),i,l)
}
export function towerPark(world,insert){
 if(!world.data.towerWell)return
 const g=world.nav
 insert(-146,-403,wellGarden,null,23)
 g.rect(field(null,nameplate),0,0,2.773,.236)
 g.rect(field(null,box),0,0,3.09,.889)
 g.rect(field(null,valve),0,0,.919,.448)
 for(let panel of displays)g.rect(field(null,panel.slice(0,3)),0,0,.745,.369,.048)
 for(let p of seats){
  let f=field(null,p)
  g.rect(f,0,0,1.891,.598)
  seatRow(g,f,'Fred Eyerly Tower Well Park')
 }
}
