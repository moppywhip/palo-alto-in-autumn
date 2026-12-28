// Most tables have a small plate, with a folded napkin and the silver
// laid straight down the middle. Coordinates point towards the diner.
import {M,pi,TAU,sin,cos,tint,blend} from './palette.js'
import {atTable,cutlery} from './tableware.js'
import {pic} from './atlas.js'
import {glassWall} from './stemware.js'

const paper=0xf7edd8
// Lay out the fine gold chevrons and the long stems of the lettering at
// the actual aspect ratio. The two fields meet at the wordmark.
function cover(){
 return pic('wildseed • drinks',342,494,(g,w,h)=>{
  const ink='#f2d59b'
  g.fillStyle='#183958';g.fillRect(0,0,w,h)
  const line=(points,weight=1)=>{
   g.strokeStyle=ink;g.lineWidth=weight
   g.beginPath();g.moveTo(...points[0])
   for(let i=1;i<points.length;i++)g.lineTo(...points[i])
   g.stroke()
  }
  const field=(x,y,span,height)=>{
   g.save();g.beginPath();g.rect(x,y,span,height);g.clip()
   const cx=x+span/2,cy=y+height/2
   for(const s of [-1,1]){
    for(let k=0;k<21;k++){
     const t=6+k*15
     line([[cx-span/2,cy+s*(t+span/2)],[cx,cy+s*t],[cx+span/2,cy+s*(t+span/2)]],1.56)
     line([[cx+s*(t+height/2),y],[cx+s*t,cy],[cx+s*(t+height/2),y+height]],1.56)
    }
   }
   g.restore()
  }
  for(let s of [-1,1]){
   const x=w/2+s*(w/2-19)
   line([[x+14,0],[x+14,h]],1.4)
   line([[x-14,0],[x-14,h]],1.4)
   for(let y=0;y<h+19;y+=15)
    line([[x-10,y+10*s],[x,y],[x+10,y+10*s]],1.23)
  }
  field(41,-107,260,251)
  field(41,218,260,261)
  for(let y of [151,211]){
   line([[40,y],[302,y]],1.61)
   for(let i=0;i<61;i++)line([[42+i*4.239,y-2.2],[44+i*4.239,y+2.2]],1.06)
  }
  // A tiny single-line wordmark. Keep it readable without the machine's
  // font set and preserve the tall ascenders shown on the menus.
  g.strokeStyle=ink;g.lineWidth=2.18;g.lineCap='round';g.lineJoin='round'
  const round=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}
  const d=x=>{round(x,185,10.61);line([[x+10.61,163],[x+10.61,196]],2.18)}
  line([[52,175],[59,196],[66,176],[73,196],[81,175]],2.18)
  line([[93,175],[93,196]],2.18);round(93,166,1)
  line([[109,163],[109,196]],2.18);d(132)
  g.beginPath();g.moveTo(173,177);g.bezierCurveTo(158,166,149,184,164,184)
  g.bezierCurveTo(181,185,172,203,156,193);g.stroke()
  for(let x of [196,227]){
   g.beginPath();g.arc(x,185,10.56,.671,TAU, false);g.lineTo(x-10.57,185);g.stroke()
  }
  d(258)
 })
}
export function drinksBook(f){
 const q=f.sub(0,0,pi)
 q.box(0,.0012,0,.167,.0021,.239,0x183251,M.FABRIC,63)
 q.box(.001,.003,0,.163,.0022,.232,0xe7d9bf,0,15)
 q.box(0,.0049,0,.167,.0017,.239,0x244968,M.FABRIC,15)
 q.flat(0,.00575,0,.167,.239,0xfffdfa,M.SIGN,cover())
 q.box(-.0826,.0033,0,.0034,.0062,.238,0x344967,M.FABRIC,15)
}

function fold(x,z){
 const lip=Math.max(0,Math.hypot(x,z)-.057)
 return .0086+lip*.329
}
function knifeAndFork(f){
 // A straight knife bridges the shallow well of the china. Its ends
 // rest on the folds at the rim.
 atTable(f.sub(0,0,0,.0252),q=>{
  cutlery(q.sub(-20,1,.014),false,false,0)
  cutlery(q.sub(21,11,-.022),true,false,0)
 },.000895)
}
export function foldedNapkin(f){
 const q=f.sub(0,0,pi)
 const curve=x=>.0057+.0017*cos(74*x)+.0024*Math.sin(219*x)
 const vert=(x,z,dy)=>q.p(x,fold(x,z)+dy,z)
 const xs=[-.053,-.05,-.042,-.032,-.011,.021,.039,.048,.051]
 const zs=[-.092,-.066,-.033,.034,.069,.092]
 for(let i=1;i<xs.length;i++){
  const a=xs[i-1],b=xs[i]
  for(let j=1;j<zs.length;j++){
   const near=zs[j],far=zs[j-1]
   const A=vert(a,near,curve(a)),B=vert(b,near,curve(b)),C=vert(b,far,curve(b)),D=vert(a,far,curve(a))
   q.b.quad(A,B,C,D,tint(paper,i===3?.933:1),M.FABRIC)
   if(i===1)q.b.quad(vert(a,near,0),A,D,vert(a,far,0),paper,M.FABRIC)
   if(i===xs.length-1)q.b.quad(vert(b,near,0),vert(b,far,0),C,B,paper,M.FABRIC)
   if(j===1)q.b.quad(vert(b,far,0),vert(a,far,0),D,C,paper,M.FABRIC)
   if(j===zs.length-1)q.b.quad(vert(a,near,0),vert(b,near,0),B,A,paper,M.FABRIC)
  }
 }
 knifeAndFork(q)
}

// Citrus, scalloped cucumber, chipped ice and a sprig of mint. Drinks
// on the occupied tables use the colour and garnish of the bar menu.
function citrus(p,peel,pulp,n=12){
 const radius=.0271
 p.pole(0,0,0,.0047,radius,peel,M.GLAZE,radius,n,true)
 p.pole(0,0,.0046,.0009,radius-.0016,0xffe5ac,M.MATTE,radius-.002,n,true)
 for(let i=0;i<n;i++){
  const a=i*TAU/n,b=a+.89*TAU/n
  const q=t=>p.p(.0225*cos(t),.0058,.0225*sin(t))
  p.b.tri(p.p(.003*cos(a),.0061,.003*sin(a)),q(b),q(a),
          blend(pulp,0xffffff,.072*(i%3)),M.GLAZE)
 }
 p.pole(0,0,.0058,.0007,.003,0xe9d5a4,M.MATTE,.002,7)
}
function leaves(p){
 p.pipe([-.005,-.039,.002],[.002,.051,0],.0014,0x547829,M.MATTE,.0007,4)
 for(let i=0;i<6;i++){
  const a=p.sub(.001,0,i*2.61,.011+.0067*i)
  const span=.024+.008*sin(2.331*i),h=i<4?.015:.026
  const A=a.p(0,0,0),B=a.p(span*.38,.003,-.011),C=a.p(span,h,0),D=a.p(span*.39,.007,.009)
  a.b.tri(A,D,C,0x689925,M.MATTE)
  a.b.tri(A,C,B,0x397027,M.MATTE)
 }
}
export function gardenDrink(q,k){
 const tone=[0xeb8a2a,0x763c74,0x8d2b42,0x94ae49][k]
 const short=k===2,h=short?.094:.124,r=short?.039:.031,R=short?.043:.037
 q.pole(0,0,.002,.008,r,0x99b1a6,M.CHROME,r,10)
 q.pole(0,0,.004,.008,r+.001,glassWall(6),78,r+.001,12,false)
 q.pole(0,0,.012,h-.013,r+.001,glassWall(2.4),78,R,14,false)
 q.pole(0,0,h-.0014,.0014,R,0xcedcde,M.CHROME,R,14,false)
 q.pole(0,0,.011,(h-.028)*.593,r-.001,blend(tone,0x491612,.38),M.GLAZE,R-.006,13,false)
 q.pole(0,0,.011+(h-.028)*.593,(h-.028)*.407,R-.006,tone,M.GLAZE,R-.0028,13)
 q.pole(0,0,h-.0171,.0011,R-.0028,tint(tone,1.18),M.GLAZE,R-.003,13,false)
 if(!short){
  for(let i=0;i<4;i++){
   const a=1.571*i,y=h-.018+cos(i*8.339)*.006
   const ice=q.sub(.016*cos(a),.016*sin(a),a+.37,y)
   ice.box(0,0,0,.019,.018,.021,blend(tone,0xfffcf1,.47),M.GLAZE)
   ice.box(0,.003,0,.0198,.018,.0217,glassWall(8.8),78)
  }
  q.pipe([.006,.024,.002],[.034,h+.062,.013],.0024,0x292224,M.MATTE,.0023,6)
 }
 if(k===1){
  const f=q.sub(-.022,0,-.246,h-.057)
  for(let i=0;i<6;i++){
   const edge=t=>[.009*sin(4.2*t+.64),.098*t,-.011]
   const p=t=>f.p(...edge(t))
   const s=t=>f.p(.009*sin(4.2*t+.64),.098*t,.011)
   f.b.quad(p(i/6),p((i+1)/6),s((i+1)/6),s(i/6),i===4?0x99b34e:0xbbda81,M.GLAZE)
   f.pipe(edge(i/6),edge((i+1)/6),.0014,0x376323,M.MATTE,.0013,4)
  }
 }else if(short){
  citrus(q.sub(.002,.004,.172,h-.015),0xff953a,0xc44631)
 }else if(k===0){
  leaves(q.sub(-.016,-.014,-.42,h-.01))
  const f=q.sub(.003,-.008,0,h+.004)
  for(let i=0;i<9;i++){
   const p=f.sub(0,0,i*.698)
   p.b.tri(p.p(0,0,0),p.p(.015,.007,.007),p.p(.014,.006,-.006),0xf8b719,M.MATTE)
  }
  f.ball(0,.005,0,.007,0xed8221,M.GLAZE,.004,.007,5)
 }else{
  for(let z of [-.012,.006,.021])q.ball(-.009,h-.002,z,.0085,0xacc439,M.GLAZE,.008,.008,6)
 }
}
