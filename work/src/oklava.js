// Pistachio baklava, lokum, small black coffees with sparkling water
// and tulip-shaped glasses of tea on the tables at 205 University.
import {M,sin,cos,tint,TAU,pi,rng} from './palette.js'
import {vessel} from './ceramic.js'

const gold=0xc49442,teal=0x186061,cobalt=0x253a60,red=0x8f261e
const glaze=M.GLAZE,porcelain=0xf9f4ec,chrome=0xbec1bd
const saucer=[[.361,0,.616],[.486,.071,.745],[.811,.422],[1,.874],[.973,.984],
 [.896,.843],[.669,.357],[.367,.167,.834]]
const coffee=[[.583,0,.671],[.724,.046],[.881,.212],[.948,.536],[1,.969],
 [.986,1,1,gold,M.METAL],[.925,.982],[.899,.876,.823],[.893,.839,.925,0xbd844d],[.807,.837,.838,0x421f0b]]
const cay=[[.648,0,.771],[.808,.041],[.879,.107],[.94,.236,1,red],[.869,.394,.931,0x81210a],
 [.77,.546,.868,0x9a3407],[.861,.767,.977,0xc74c0c],[.961,.871,1,0xe89c51],
 [1,.977],[.964,.995],[.907,.936],[.889,.846,.941,0xcb6f1b],[.83,.824,.842,0x8d3207]]
// Clear tumbler in the transmissive glass pass. A thin denser band
// round the waterline gives the meniscus a second highlight.
const seltzer=[[.836,0],[.909,.043],[.979,.757],[.988,.842],[1,.986],
 [.923,.986],[.904,.796],[.845,.753]]
const cream=0xffebce
function plate(q,r,i){
 const c=i?red:teal
 vessel(q,0,0,0,2*r,.022,2*r,porcelain,glaze,saucer,21)
 q.pole(0,0,.0194,.0007,.965*r,c,glaze,.981*r,24,false)
 for(let j=0;j<12;j++){
  const a=j*pi/6,p=q.sub(0,0,a)
  p.pipe([.717*r,.011,0],[.886*r,.018,0],.002,c,glaze,.003,4)
  p.pipe([.756*r,.012,.008],[.756*r,.0127,.011],.002,gold,M.METAL,.002,4)
 }
}
function spoon(q){
 q.ball(0,.008,0,.014,chrome,M.CHROME,.004,.022,8)
 q.pipe([0,.006,.01],[0,.015,.087],.0021,chrome,M.CHROME,.0041,5)
 q.ball(0,.015,.092,.006,chrome,M.CHROME,.002,.012,6)
}
function pistachio(f,r,k){
 // Each pastry has a loosely curved top compressed over one or two
 // pistachio layers. Fine scattered green crumbs pick up the syrup.
 const nut=k%2?0x6f7729:0xa36d35
 const layers=[.007,.012,.022,.025,.029,.033,.036,.039]
 const tinting=[0x9b581b,0xc78940,nut,0xdda14e,0xb57126,0xe3ae64,0xb9752b,0xe9a64b]
 let y=0
 for(let j=0;j<layers.length;j++){
  f.box(r.b(-.0007,.0007),(y+layers[j])/2,0,.061-j*.0006,layers[j]-y,.064,tint(tinting[j],r.b(.912,1.021)),M.MATTE,15)
  y=layers[j]
 }
 const top=(x,z)=>.039+.014*(1-x*x)*(1-z*z)
 const p=(x,z)=>f.p(x*.028,top(x,z),z*.032)
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const a=i/3-1,b=j/3-1
  f.b.quad(p(a,b+1/3),p(a+1/3,b+1/3),p(a+1/3,b),p(a,b),tint(0xcf8826,r.b(.883,1.227)),glaze)
 }
 for(let i=0;i<24;i++){
  const a=r.b(-.485,.485),d=r.b(-.534,.564)
  f.box(a*.028,top(a,d)+.001,d*.032,r.b(.002,.006),r.b(.0018,.0049),.003,tint(nut,r.b(.877,1.569)))
 }
 for(let i=0;i<18;i++){
  const a=r()*TAU,x=sin(a)*r.b(.041,.058),z=cos(a)*r.b(.044,.054)
  f.ball(x,.0047,z,.0018,tint(nut,r.b(.788,1.504)),M.MATTE,.002,.0017,4)
 }
}
function glassWater(q){
 vessel(q,0,0,0,.052,.093,.052,0xaaff00,78,seltzer,20)
 for(const [y,r] of [[.006,.0237],[.07,.0248],[.092,.026]])
  q.pole(0,0,y,.0012,r,0xd5e5e5,glaze,r,20,false)
 q.pole(0,0,.004,.002,.023,0x92a2a3,glaze,.0234,16)
 for(let i=0;i<9;i++){
  const a=i*2.42
  q.ball(.022*cos(a),.023+.0049*i,.022*sin(a),.0008,porcelain,glaze,.0008,.0008,4)
 }
}
// Origin on the tabletop, z pointing across it. Square marble inside,
// smaller round white tables outside. Keep pieces off the shared edge.
export function service205(t,l,k,inside=false){
 const tea=k%3===1
 const cup=t.sub(inside?.072:.096,inside?.027:-.015,.14)
 const cake=t.sub(inside?-.13:-.102,.039,.192)
 if(l===1){
  cup.pole(0,0,0,.016,.069,porcelain,glaze,.082,10)
  cup.pole(0,0,.016,.074,.028,tea?red:teal,glaze,.039,9)
  cake.pole(0,0,0,.014,.072,porcelain,glaze,.081,10)
  return
 }
 plate(cup,.081,tea)
 if(tea){
  vessel(cup,0,.004,0,.079,.112,.079,0xf1e7cd,glaze,cay,26)
 }else{
  const c=k%2?cobalt:teal
  vessel(cup,0,.004,0,.076,.073,.076,c,glaze,coffee,22)
  for(let j=0;j<14;j++){
   const angle=j*TAU/14
   cup.pipe([.03*sin(angle),.018,.03*cos(angle)],[.036*sin(angle),.062,.036*cos(angle)],.0011,gold,M.METAL,.001,4,false)
  }
  const pt=a=>[.032+.024*cos(a),.043+.019*sin(a),0]
  for(let j=-5;j<5;j++)cup.pipe(pt(j*pi/10),pt((j+1)*pi/10),.0036,gold,M.METAL,.0036,6)
  glassWater(t.sub(inside?.173:.189,inside?.051:.054))
  const sweet=cup.sub(-.045,-.025,.31)
  sweet.box(0,.024,0,.023,.021,.024,0xc05a51)
  sweet.box(0,.034,0,.024,.003,.025,cream,M.MATTE)
 }
 plate(cake,.091,false)
 pistachio(cake.sub(0,0,.263,.004),rng(582+k),k)
 const napkin=t.sub(-.071,-.087,-.083)
 napkin.box(0,.0026,0,.141,.005,.054,0xfff4dd,M.FABRIC)
 napkin.box(.017,.0059,.003,.107,.0019,.054,cream,M.FABRIC)
 spoon(napkin.sub(-.047,0,-pi/2,.004))
}


// The display case is several metres long. Use a cheaper profile in
// the trays, reserving the detailed hand-cut layers for the plated pieces.
export function tray205(f,l,type,r){
 const nut=[0x965225,0x849029,0x636f1c,0x873a1c,0x5b6e1d,0x884124,0x9a3032][type]
 const dough=r.pick([0xd7882c,0xe8a84d,0xe59434,0xcc8127,0xc47622])
 const crumbs=(x,y,z,n)=>{
  for(let j=0;j<n;j++){
   let a=r.b(-.013,.013),b=r.b(-.016,.016),v=r.b(.002,.0045)
   f.box(x+a,y+v,z+b,.006,2*v,.008,tint(nut,r.b(.893,1.488)),M.MATTE,31)
  }
 }
 if(type===6){
  // Rose and pistachio lokum, in small icing-sugar dusted cubes.
  const rose=r()>.47
  f.box(0,.019,0,.037,.038,.037,rose?0xc16860:0xd5c1a0)
  f.box(0,.037,0,.038,.004,.038,rose?0xe6b3ad:0xf1dfbc,M.MATTE)
  if(l===2)crumbs(0,.039,0,2)
 }else if(type===1||type===2){
  // Rolled pistachio wraps with a visible cut at each end.
  const c=type===1?dough:tint(0x87902d,r.b(.877,1.113))
  f.pipe([0,.023,.031],[0,.023,-.031],.023,c,glaze,.022,9)
  f.pipe([0,.023,.032],[0,.023,-.032],.014,nut,M.MATTE,.014,8)
  if(l===2)crumbs(0,.044,0,4)
 }else if(type===4||type===5){
  // Fine golden nests with a slightly hollow centre.
  f.pole(0,0,0,.031,.028,dough,M.MATTE,.036,10)
  f.pole(0,0,.031,.004,.026,nut,M.MATTE,.024,10)
  if(l===2){
   for(let j=0;j<7;j++){
    const p=f.sub(0,0,TAU*j/7)
    p.pipe([-.018,.029,.025],[.018,.035,.028],.0035,tint(dough,1.18),M.MATTE,.0045,4)
   }
   crumbs(0,.034,0,5)
  }
 }else{
  const color=type===3?0xf1b756:dough
  f.box(0,.011,0,.064,.022,.061,tint(color,.853),M.MATTE,15)
  f.box(0,.026,0,.063,.008,.062,nut,M.MATTE,15)
  f.box(0,.035,0,.064,.01,.062,color,M.MATTE,15)
  const p=(x,z)=>f.p(.032*x,.04+.008*((1-x*x)*(1-z*z)),.031*z)
  for(let i=-1;i<1;i++)for(let j=-1;j<1;j++)
   f.b.quad(p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j),tint(color,r.b(.88,1.128)),glaze)
  if(l===2)crumbs(0,.047,0,type===3?2:5)
 }
}
