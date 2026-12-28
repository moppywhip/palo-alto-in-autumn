// 1927 Lawson–Plymire storefront. Five recessed panels below a tall
// shield. Narrow fluted urns and oval cartouches alternate, with fitted
// blocks at each joint and a row of small openwork crests over the frieze.
import {M,pi,cos,sin,tint,TAU} from './palette.js'
import {course} from './millwork.js'

const terra=0xdab995,tip=0xf2d4aa,carve=0xc09f7e,shade=0x947157
const clay=M.LIMESTONE,stone=M.STONE
const step=1.284,midY=5.234
const pilasters=[-2.5,-1.5,-.5,.5,1.5,2.5]

// A folded raised ridge with two sloping sides. Use a continuous line
// along the scrolls so the return catches a highlight even from below.
function ribbon(q,points,c=terra){
 let last
 for(let [i,[x,y,z,r,h]]of points.entries()){
  const A=points[Math.max(0,i-1)],B=points[Math.min(points.length-1,i+1)]
  const d=Math.hypot(B[0]-A[0],B[1]-A[1])||1
  const u=(B[1]-A[1])*r/d,v=(A[0]-B[0])*r/d
  const row=[q.p(x-u,y-v,z),q.p(x,y,z+h),q.p(x+u,y+v,z)]
  if(last){
   q.b.quad(last[0],last[1],row[1],row[0],c,clay)
   q.b.quad(last[1],last[2],row[2],row[1],tint(c,.934),clay)
  }
  last=row
 }
}
function scroll(q,l,x,y,z,s,r,a,dir=1,c=terra){
 let n=l===2?18:8,P=[]
 for(let i=0;i<=n;i++){
  const t=i/n,b=a+t*dir*2.55*pi,R=r*(1.008-t*.872)
  P.push([x+s*R*cos(b),y+R*sin(b),z,r*(.186-.081*t),r*(.279-.095*t)])
 }
 ribbon(q,P,c)
 q.ball(x,y,z+.017,r*.185,c,clay,r*.193,r*.211,6)
}
function leaf(q,l,x,y,z,u,v,w,c=tip){
 const k=Math.hypot(u,v)||.01
 const p=[],n=l===2?6:3
 for(let i=0;i<=n;i++){
  const t=i/n,S=sin(pi*t),e=w*S*.472
  p.push([x+t*u+e*v/k,y+t*v-e*u/k,z+.017*S,w*(.086+S),w*(.156+.543*S)])
 }
 ribbon(q,p,c)
}

function turned(q,l,profile,c=terra){
 for(let i=0;i<profile.length-1;i++){
  const [y,r,k=1]=profile[i],[v,R]=profile[i+1]
  q.pole(0,0,y,v-y,r,tint(c,k),clay,R,l===2?11:7,i===0||i===profile.length-2)
 }
}
function bud(q,l,ball){
 if(ball){
  turned(q,l,[[.006,.098],[.085,.085],[.204,.142],[.337,.127],[.438,.042],[.502,.061],[.568,.022]])
  q.ball(0,.59,0,.061,tip,clay,.083,.058,7)
  return
 }
 turned(q,l,[[.001,.096],[.09,.041],[.213,.089],[.302,.031],[.396,.072],[.541,.009]])
 if(l===2){
  leaf(q,l,-.059,.122,.059,.099,.202,.042)
  leaf(q,l,.065,.318,.048,-.088,.128,.036)
  q.ball(.005,.227,.098,.025,tip,clay)
 }
}
function vase(q,l){
 // Carved amphora. The lobed foot, long flutes, small cap, and side
 // handles are all visible beneath the string of lamps and plane tree.
 turned(q,l,[[-.448,.029],[-.323,.113],[-.159,.143],[-.123,.21],[-.078,.229],
  [-.056,.101],[.167,.169],[.234,.137],[.263,.068],[.37,.047],[.431,.016]])
 for(let s of [-1,1]){
  leaf(q,l,s*.045,-.308,.074,s*.218,.192,.061)
  scroll(q,l,s*.191,.175,.063,s,.092,-pi*.6)
  if(l!==2)continue
  leaf(q,l,s*.199,.071,.066,s*.054,.173,.038)
  for(let j=1;j<=2;j++){
   let u=j*.044*s
   q.pipe([u,-.034,.091],[u*1.339,.168,.142],.012,tip,stone,.015,5)
   q.pipe([u*.428,-.383,.052],[u*1.429,-.119,.166],.006,tip,stone,.014,5)
  }
 }
 q.ball(0,.285,.077,.053,tip,clay,.066,.056,6)
}
function oval(q,l){
 q.ball(0,.008,.039,.234,terra,clay,.318,.081,l===2?15:8)
 q.ring(0,.008,.109,.202,.287,.019,tip,clay,l===2?21:10,0,TAU)
 for(let s of [-1,1]){
  leaf(q,l,s*.067,-.371,.069,s*.211,.307,.044)
  leaf(q,l,s*.044,.35,.078,s*.193,-.144,.069)
 }
 if(l===2){
  for(let k=-1;k<=1;k++)q.beam([-.079+.038*k,-.165-.019*k,.116],[.079+.038*k,.165-.019*k,.117],.014,.013,tip,clay)
  q.ball(0,-.342,.107,.034,tip,clay,.06,.046,6)
 }
}
function arms(q,l){
 const outline=[[-.214,.235],[-.143,.262],[0,.349],[.143,.262],[.214,.235],
  [.182,.157],[.225,.025],[.225,-.059],[.127,-.242],[0,-.356],
  [-.127,-.242],[-.225,-.059],[-.225,.025],[-.182,.157]]
 for(let [i,[x,y]]of outline.entries()){
  const [X,Y]=outline[(i+1)%outline.length]
  q.b.tri(q.p(0,.053,.241),q.p(X,Y,.185),q.p(x,y,.185),terra,clay)
  q.pipe([x,y,.192],[X,Y,.192],.016,tip,clay,.016,6)
  q.b.quad(q.p(x,y,.098),q.p(x,y,.189),q.p(X,Y,.189),q.p(X,Y,.098),carve,clay)
 }
 for(let s of [-1,1]){
  q.beam([s*.131,.127,.238],[-s*.131,-.14,.236],.012,.013,tip,clay)
  leaf(q,l,.046*s,.362,.074,.067*s,.227,.042)
 }
 q.pole(0,.242,-.19,.392,.011,tip,stone,.015,6)
 q.ball(0,.223,.324,.061,tip,clay,.075,.039,7)
}
function panel(q,l,kind){
 const tall=kind===2,H=tall?.712:.538
 q.box(0,0,.008,.998,H*2,.044,shade,clay,13)
 q.box(0,0,.032,.949,H*2-.035,.026,tint(carve,.947),clay,1)
 for(let s of [-1,1]){
  q.box(.479*s,0,.062,.033,H*2,.053,terra,clay,13)
  q.box(0,(H-.014)*s,.067,.962,.022,.041,terra,clay,49)
 }
 if(!l)return
 const p=q.sub(0,.049)
 for(let s of [-1,1]){
  const h=tall?.482:.311
  scroll(p,l,.294*s,-h,.004,s,.174,.312,-1)
  scroll(p,l,.294*s,h,.011,s,.154,-.387,1)
  leaf(p,l,.113*s,-H*.851,.023,.344*s,H*.635,.081)
  leaf(p,l,.431*s,-H*.303,.023,-.147*s,H*.704,.072)
  leaf(p,l,.112*s,H*.886,.017,.295*s,-H*.458,.058)
  if(l===2){
   scroll(p,l,.394*s,.049,.036,s,.088,1.033,-1,tip)
   for(let [k,t]of [-1,1].entries()){
    leaf(p,l,.357*s,t*H*.193,.034,.052*s,-.156*t,.048,k?tip:terra)
    p.ball(.183*s,t*(H-.104),.053,.038,tip,clay,.052,.034,6)
   }
   p.ball(.048*s,H-.077,.062,.047,terra,stone)
  }
 }
 const v=p.sub(0,.031)
 if(tall)arms(v,l)
 else if(kind)oval(v,l)
 else vase(v,l)
}
function openwork(q,l,tall=false){
 const H=tall?.398:.273
 for(let s of [-1,1]){
  scroll(q,l,.287*s,.079,.033,s,.112,.409)
  scroll(q,l,.102*s,.126,.037,s,.079,-.497)
  leaf(q,l,.391*s,.065,.041,-.318*s,H-.059,.037)
 }
 q.ball(0,H-.031,.081,.067,tip,clay,.103,.057,7)
 q.pole(0,.059,H-.021,.126,.042,terra,clay,.012,7)
}
function leg(q,l,tall){
 const h=tall?1.589:1.337
 q.box(0,h*.5,.119,.267,h,.237,terra,clay,13)
 course(q,0,h,.143,.374,terra,[[-.104,.048,.141],[0,.114,.166],[.087,.057,.183,1.081]],clay)
 if(!tall){
  course(q,0,0,.129,.338,terra,[[.126,.046,.145],[.024,.076,.169],[-.041,.018,.154]])
  q.pole(0,.244,-.206,.134,.037,carve,clay,.125,8)
 }
 if(!l)return
 for(let s of [-1,1])q.box(.095*s,h*.492,.245,.012,h-.296,.021,tip,clay)
 q.front(0,h*.496,.241,.169,h-.344,tint(terra,.948),clay)
 for(let j=1;j<(tall?4:3);j++)q.front(0,h*j/(tall?4:3),.259,.266,.006,carve,clay)
}
export function carvedFront(f,l){
 const p=f.sub(0,.028),base=4.592,top=base+1.337
 course(p,0,base,0,6.743,terra,[[-.217,.056,.132,.811],[-.144,.107,.197],
  [-.068,.063,.226,1.053],[.043,.124,.157],[.691,1.227,.069,.92],
  [1.275,.045,.156],[1.339,.093,.217],[1.412,.047,.243,1.055]],clay)
 for(let [i,v]of pilasters.entries()){
  leg(p.sub(v*step,0,0,base),l,false)
  if(i===2||i===3)continue
  bud(p.sub(v*step,.193,0,top+.123),l,false)
 }
 for(let j=-2;j<=2;j++){
  panel(p.sub(j*step,.078,0,midY),l,Math.abs(j)%2)
  if(j&&l)openwork(p.sub(j*step,.124,0,top+.108),l)
 }
 const h=top+.103,U=h+1.589
 p.box(0,h+.798,.036,1.431,1.611,.064,carve,clay)
 panel(p.sub(0,.073,0,h+.813),l,2)
 course(p,0,U,.017,1.585,terra,[[-.082,.037,.125],[-.014,.102,.194],[.067,.053,.223]],clay)
 for(let s of [-1,1]){
  leg(p.sub(step*.5*s,.018,0,h),l,true)
  bud(p.sub(step*.5*s,.194,0,U+.115),l,true)
  if(!l)continue
  const v=p.sub(.82*s,.128,0,h)
  scroll(v,l,.108*s,.164,0,s,.139,1.278)
  leaf(v,l,.162*s,.216,0,-.213*s,.592,.048)
  leaf(v,l,-.057*s,.728,.029,.082*s,.241,.041)
  v.ball(.019*s,.933,.041,.053,tip,clay,.061,.073,6)
 }
 if(l)openwork(p.sub(0,.152,0,U+.101),l,true)
}
