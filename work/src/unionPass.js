// View into the kitchen from the dining room. The low elliptical
// opening sits between a wood-lined service aisle and the gray tiles.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {bronze,iron,silver,paper} from './millwork.js'
import {kitchen} from './unionTables.js'
import {marquee,painted,trough} from './unionCraft.js'

const bone=0xf3efe3,wood=0x5f412e,ash=0x9c7954,cream=0xffda93,soft=0x76716a
const apron=0x62635d,enameled=-114
function vent(f){
 f.box(0,0,.019,.489,.499,.119,bone,M.STUCCO)
 f.box(0,0,.083,.414,.413,.022,iron,M.METAL)
 for(let d of [-1,1]){
  f.box(.208*d,0,.123,.037,.44,.028,silver,M.METAL)
  f.box(0,.205*d,.125,.438,.038,.029,silver,M.METAL)
 }
 for(let j=-3;j<=3;j++){
  f.box(0,j*.056,.096,.397,.017,.028,soft,M.METAL)
  f.box(.056*j,0,.103,.012,.384,.029,soft,M.METAL)
 }
}
function sill(p,l){
 const w=.793,y=1.967,h=.201,top=2.682
 p.box(0,.528,0,2.255,1.056,.363,bone,enameled)
 p.box(0,1.047,.088,2.341,.07,.618,silver,M.METAL)
 p.box(0,1.089,.216,2.328,.025,.342,bronze,M.METAL)
 for(let s of [-1,1]){
  p.box(s*.962,(1.048+top)*.5,0,.337,top-1.048,.363,bone,enameled)
  p.box(s*.797,1.524,.183,.063,.937,.067,0xfffcf6,M.GLAZE)
 }
 // Turn the tiles around the reveal. Quads share their exact sill
 // coordinates with the straight jambs to keep daylight out of the joint.
 for(let j=0;j<24;j++){
  let a=pi*j/24,c=pi*(j+1)/24
  let x=w*cos(c),z=w*cos(a),b=y+h*sin(c),t=y+h*sin(a)
  let A=p.p(x,b,.1815),B=p.p(z,t,.1815)
  p.b.quad(A,B,p.p(z,top,.1815),p.p(x,top,.1815),bone,enameled)
  p.b.quad(p.p(x,b,-.18),p.p(z,t,-.18),B,A,soft,M.METAL)
  p.beam([x,b,.191],[z,t,.191],.066,.068,bone,M.GLAZE)
 }
 p.box(0,top,.042,2.317,.084,.447,paper,M.STUCCO)
 p.box(0,top+.043,.051,2.402,.029,.487,0xc7c1b6,M.LIMESTONE)
 p.box(0,1.891,-.196,1.683,.038,.094,iron,M.METAL)
 p.box(0,1.864,-.194,1.479,.018,.034,cream,M.GLOW)
 if(!l)return
 const R=rng(627)
 for(let j=0;j<3;j++){
  const t=p.sub((j-1)*.37,.19)
  t.pole(0,0,1.103,.011,.118,paper,M.GLAZE,.139,14)
  for(let i=0;i<6;i++){
   let b=i*2.3
   t.ball(cos(b)*.041,1.133+R.b(-.008,.009),sin(b)*.04,.036,R.pick([0x77361d,0xb56b26,0x749345,0xc57725]),M.MATTE,.024,.034,6)
  }
 }
 // Numbered tickets on the rail behind the warming strip.
 for(let j=-4;j<=3;j++){
  let x=.144*j,y=R.b(1.708,1.791)
  p.box(x,y,-.219,.089,.168,.009,paper,M.MATTE)
  if(l===2)for(let i=0;i<5;i++)p.front(x,y+.027-i*.016,-.212,.062,.004,iron,M.MATTE)
 }
}
function prep(f,l){
 f.box(0,1.449,-2.979,3.418,2.889,.152,soft,enameled)
 f.box(0,.473,-2.449,2.911,.926,.85,apron,M.METAL)
 f.box(0,.964,-2.423,2.944,.073,.917,silver,M.METAL)
 f.box(0,2.118,-2.294,2.961,.508,1.146,0x6b6967,M.METAL)
 f.box(0,1.874,-1.687,2.971,.046,.122,iron,M.METAL)
 f.box(0,1.845,-1.669,2.727,.014,.092,cream,M.GLOW)
 f.box(0,2.461,-2.651,2.391,.188,.534,silver,M.METAL)
 for(let j=-3;j<=3;j++){
  const t=f.sub(j*.38,-2.221)
  t.pole(0,0,1.016,.041,.134,iron,M.METAL)
  t.pole(0,0,1.062,.097,.125,silver,M.METAL,.174,12)
  t.pipe([.072,1.12,.083],[.172,1.192,.353],.016,iron,M.METAL)
  if(l===2)for(let k=0;k<10;k++)t.box(0,2.029,-.304+k*.088,.068,.173,.022,iron,M.METAL)
 }
 for(let s of [-1,1]){
  let t=f.sub(s*.742,-.286,0,1.082)
  for(let j=0;j<7;j++)t.pole(0,0,j*.026,.019,.114,paper,M.GLAZE,.149,14)
 }
}
function chalk(f){
 const uv=pic('271 pass board',131,270,(c,w,h)=>{
  c.fillStyle='#2c3533';c.fillRect(0,0,w,h)
  c.strokeStyle='#aeab89';c.lineWidth=2;c.strokeRect(6,5,w-12,h-10)
  textFit(c,'Local Union',65,32,108,21,'Serif',663,'#efd8ad',1,true)
  textFit(c,'K I T C H E N',65,57,94,11,'Narrow',680,'#d9e2d9',4)
  for(let [i,s]of ['Grass-fed','271 Burger','Gruyère','& Aioli','Brioche','French Toast'].entries())
   textFit(c,s,65,92+i*23+(i>3?17:0),103,18,'Serif',500,i===4||i===0?'#ebc28e':'#ebe9da',1,true)
 })
 f.box(0,0,0,.445,.924,.053,wood,M.MAPLE)
 f.front(0,0,.032,.412,.867,paper,M.SIGN,uv)
}
export function pass(q,l){
 const p=q.sub(0,-kitchen)
 p.box(0,4.226,-.526,7.35,3.083,.197,bone,M.STUCCO)
 p.box(0,2.573,-.371,7.358,.245,.421,bone,M.STUCCO)
 p.box(0,2.476,-.242,7.448,.074,.192,paper,M.STUCCO)
 p.box(0,1.438,-3.559,7.471,2.875,.247,soft,painted)
 p.box(0,2.813,-1.747,7.412,.176,3.472,soft,M.STUCCO)
 for(let d of [-1,1]){
  vent(p.sub(d*1.343,-.423,0,4.001))
  p.box(1.073*d,1.272,-1.462,.178,2.527,2.786,apron,M.METAL)
 }
 marquee(p.sub(-.024,-.363,0,3.925))
 sill(p,l)
 prep(p,l)
 // Dark timber corridor on the left of the pass, with light spilling
 // in from the half-glazed service door at the far end.
 p.box(-2.792,1.328,-1.782,.783,2.656,3.339,wood,M.PLANK)
 for(let j=0;j<4;j++){
  const t=p.sub(-1.748,-.18-j*.955)
  for(let d of [-1,1])t.box(d*.643,1.173,0,.087,2.346,.112,wood,M.MAPLE)
  t.box(0,2.296,0,1.352,.142,.127,j?wood:ash,M.MAPLE)
  if(j>0)t.box(0,2.241,-.324,.186,.035,.161,cream,M.GLOW)
 }
 const hall=p.sub(-1.753,-3.372)
 hall.box(0,1.119,0,1.27,2.257,.081,wood,M.MAPLE)
 hall.front(0,1.33,.048,.782,1.475,0xffe8c7,M.GLOW)
 hall.box(-.274,.941,.062,.39,.052,.073,silver,M.METAL)
 const rest=pic('271 round hall plaque',112,112,(c,w,h)=>{
  c.fillStyle='#1d3b60';c.beginPath();c.arc(w/2,h/2,54,0,TAU);c.fill()
  c.fillStyle='#fffefa'
  for(let x of [35,76]){
   c.beginPath();c.arc(x,27,8,0,TAU);c.fill()
   c.fillRect(x-8,38,16,30)
   for(let s of [-1,1]){
    c.fillRect(x-3+s*5,65,6,21)
    c.fillRect(x-2.5+s*12,39,5,21)
   }
   if(x>50){c.beginPath();c.moveTo(x,36);c.lineTo(x-17,69);c.lineTo(x+17,69);c.fill()}
  }
  c.fillRect(55,21,2,69)
 })
 p.front(-1.011,2.248,.224,.298,.298,paper,M.SIGN,rest)
 // Towel shelving turns the corner just before the corridor.
 const a=p.sub(-2.949,-.016)
 a.box(0,.476,-.191,1.056,.95,.615,wood,M.MAPLE)
 a.box(0,.965,-.135,1.108,.069,.727,apron,M.METAL)
 for(let d of [-1,1]){
  a.box(.253*d,.474,.126,.461,.703,.047,tint(wood,1.217),M.PLANK)
  a.box(.269*d,.764,.162,.226,.024,.052,silver,M.CHROME)
  if(l)for(let i=0;i<6;i++){
   const r=a.sub(.256*d,.004,.035*sin(i))
   r.box(0,1.017+i*.032,0,.312,.031,.245,i%3?bone:paper,M.FABRIC)
   r.box(.067*d,1.017+i*.032,.127,.008,.03,.014,apron,M.FABRIC)
  }
 }
 const g=p.sub(2.367,.043)
 g.box(0,1.487,0,2.46,2.962,.281,0x93918c,enameled)
 g.box(0,2.947,0,2.573,.073,.448,apron,M.METAL)
 g.box(.321,1.178,.151,1.219,2.356,.051,iron,M.METAL)
 for(let j=0;j<13;j++)g.box(-.23+j*.091,1.886,.173,.095,.896,.112,tint(apron,.419+j%4*.063),M.FABRIC)
 g.box(.314,.488,.169,1.199,.984,.069,0x39271b,M.PLANK)
 g.box(.329,1.012,.204,1.333,.063,.206,wood,M.MAPLE)
 const R=rng(471)
 if(l){
  for(let [x,y,w] of [[1.401,2.961,.7],[2.646,2.964,1.113],[-1.056,2.786,.4]])
   trough(p.sub(x,.002,0,y),w,l,R,5)
  for(let x of [-.549,.53]){
   const t=p.sub(x,-.551)
   t.pole(0,0,1.805,.523,.011,bronze,M.METAL)
   t.pole(0,0,1.596,.217,.126,bronze,M.CHROME,.04,16)
   t.pole(0,0,1.592,.012,.112,cream,M.GLOW,.112,12)
  }
 }
 chalk(g.sub(-.765,.216,0,1.431))
}
