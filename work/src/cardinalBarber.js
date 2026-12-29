// 552 Ramona. The central walk runs past the footplates of the old
// red chairs. Their cream pedestals can be seen from the street.
import {pi,TAU,M,cos,sin,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shade} from './millwork.js'
import {glazing} from './display.js'
import {cushion} from './upholstery.js'
import {lathe} from './tableware.js'
import {creek,artwork} from './cardinalArt.js'
import {oldClock} from './barberPrint.js'
import {barber552 as t,chairRow} from './cardinalRamonaPlan.js'
import {streetDoor,shell235} from './cardinalInteriors.js'

const dark=0x383130,cream=0xffedca,ivory=0xf5e7d4,white=0xfff8ec,steel=0xaeafab,copper=0xae8149
const oak=0x794329,wood=0x4c2c20,hide=0x8e2f25,ruby=0xab3830,blue=0x325582,glass=0x84a699
function stripedPost(f,l){
 const q=f.sub(t.door,.561)
 q.pipe([0,3.119,-.535],[0,3.119,0],.037,dark,M.METAL)
 q.pole(0,0,2.987,.152,.032,steel,M.CHROME)
 q.pole(0,0,2.147,.089,.125,steel,M.CHROME,.136,15)
 q.pole(0,0,2.247,.538,.103,ivory,M.GLAZE,.103,12)
 for(let [y,r,R]of [[2.105,.046,.12],[2.201,.134,.114],[2.778,.117,.164],[2.833,.144,.112]])q.pole(0,0,y,.059,r,steel,M.CHROME,R,13)
 q.ball(0,2.928,0,.096,ivory,M.GLOW,.106,.096,10)
 if(!l)return
 const n=34
 for(let i=0;i<3;i++){
  const p=(j,s)=>{
   const a=TAU*j/n*2+i*TAU/3+s*.907
   return q.p(.109*cos(a),2.241+j*.543/n,.109*sin(a))
  }
  for(let j=0;j<n;j++)for(let h=0;h<6;h++){
   let a=h/6,b=(h+1)/6
   q.b.quad(p(j,a),p(j,b),p(j+1,b),p(j+1,a),i===1?blue:ruby,M.GLAZE)
  }
 }
}
function lettering(){
 return pic('cardinal-arch',214,104,(g,W,H)=>{
  for(let k=0;k<8;k++){
   g.save();g.translate(W/2,251);g.rotate((k-3.5)*.109)
   textFit(g,'CARDINAL'[k],0,-219,22,28,'Narrow',690,'#e6a147',0)
   g.restore()
  }
  textFit(g,'BARBER SHOP',107,78,207,24,'Narrow',610,'#c6dcad',6)
 })
}
function front(b,l){
 let f=t.frame(b)
 shade(f,0,3.258,t.width,.025,1.274,0x893c43,l,'CARDINAL BARBER SHOP','Sans',0,.304,.381)
 streetDoor(t,l,b,'',dark,.265)
 for(let s of [-1,1]){
  const e=t.door+s*(t.opening*.5+.114),w=Math.abs(s*t.half-e),q=f.sub((e+s*t.half)*.5,0)
  q.box(0,.266,-.016,w,.563,.127,0x423b39,M.MATTE)
  q.box(0,.534,-.131,w,.075,.372,0x574434,M.PLANK)
  glazing(q,0,w,.556,3.077,1,dark,l,-.036,2.484,.056,.343)
  q.box(0,2.704,-.12,w-.044,.723,.017,0xcebe98,M.FABRIC)
  q.box(0,2.358,-.109,w-.044,.033,.036,copper,M.METAL)
  q.box(s*(w*.5-.041),1.56,.003,.106,3.101,.181,dark,M.METAL)
  if(!l)continue
  if(s<0){
   sign(q,-.082,1.887,.014,w*.813,.646,lettering(),0xffffff,'Sans',510,1,true)
   const v=q.sub(.353,-.072)
   v.box(0,1.217,0,.682,.462,.01,white,M.FABRIC)
   sign(v,0,1.321,.013,.477,.089,"WE'RE",dark,'Narrow',731,3)
   sign(v,0,1.156,.015,.562,.202,'OPEN',ruby,'Sans',813,4)
   v.box(-.828,.742,-.081,.683,.32,.164,0xe5ab27,M.PLANK)
  }else{
   q.box(.124,1.424,-.072,.629,.351,.013,0xebebdd,M.FABRIC)
   sign(q,-.038,1.443,-.052,.154,.121,'NO',hide,'Sans',645,1)
   q.ring(.211,1.441,-.044,.094,.095,.012,ruby,M.METAL,18,0,TAU)
   q.beam([.148,1.509,-.041],[.277,1.392,-.041],.016,.013,ruby,M.METAL)
   q.box(.221,1.427,-.046,.121,.018,.009,dark,M.METAL)
  }
 }
 stripedPost(f,l)
 const spare=f.sub(-1.867,.534,-.179)
 spare.pole(0,0,.451,.064,.219,0xcca96f,M.PLANK,.211,13)
 for(let x of [-.161,.161])for(let z of [-.133,.133])spare.pipe([x,.015,z],[x*.806,.46,z*.914],.017,white,M.PLANK,.022,6)
 for(let i=-3;i<=3;i++)spare.pipe([i*.043,.451,-.122],[i*.056,.991-.017*i*i,-.176],.012,white,M.PLANK)
 spare.ring(0,.842,-.171,.188,.14,.023,white,M.PLANK,14,0,pi)
}
function porcelainChair(q,l){
 const n=l===2?24:12
 lathe(q,[[.037,.01],[.327,.011],[.346,.021],[.348,.057],[.322,.079],[.235,.107],
  [.168,.227],[.161,.294],[.182,.314],[.182,.348],[.145,.364],[.071,.367]],cream,M.GLAZE,n)
 q.pole(0,0,.313,.175,.068,steel,M.CHROME,.076,10)
 q.pole(0,0,.421,.054,.156,dark,M.METAL,.231,n)
 q.pole(0,0,.462,.047,.264,steel,M.CHROME,.299,n)
 cushion(q,l,0,.532,0,.639,.138,.627,hide,-1,-.048,0,.057,.011,M.GLAZE)
 cushion(q,l,0,.862,-.291,.598,.503,.148,ruby,-1,-.085,0,.047,.008,M.GLAZE)
 cushion(q,l,0,1.249,-.332,.291,.157,.143,hide,-1,-.047,0,.044,.007,M.GLAZE)
 q.box(0,1.156,-.378,.098,.231,.037,steel,M.CHROME)
 q.box(0,.872,-.388,.462,.197,.03,dark,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*.324,.684,.041,.099,.196,.508,0x8d3527,M.GLAZE)
  cushion(q,l,s*.332,.798,.012,.126,.073,.612,cream,-1,-.044,0,.033,.004,M.GLAZE)
  for(let k of [-1,1])q.pipe([s*.285,.453,k*.21],[s*.366,.782,k*.259],.021,steel,M.CHROME,.026,7)
  q.pipe([s*.267,.481,-.244],[s*.263,1.094,-.39],.023,steel,M.CHROME,.019,6)
  q.pipe([s*.216,.516,.263],[s*.219,.171,.701],.028,steel,M.CHROME,.024,6)
  if(l)q.pipe([s*.277,.665,.209],[s*.302,.835,-.35],.016,steel,M.CHROME,.014,8)
 }
 q.box(0,.165,.695,.511,.055,.238,steel,M.CHROME)
 q.box(0,.195,.692,.471,.012,.207,0x272322,M.FABRIC)
 q.box(0,.357,.423,.456,.188,.177,0x703129,M.GLAZE)
 if(!l)return
 for(let i=-6;i<=6;i++)q.box(i*.033,.206,.699,.006,.011,.188,ironGrey,M.METAL)
 q.box(0,.373,.522,.216,.076,.013,cream,M.METAL)
 q.ball(0,1.129,-.413,.031,oak,M.PLANK)
 for(let s of [-1,1]){
  q.pole(0,0,s*.019+.04,.017,.353,steel,M.CHROME,.351,n)
  q.pipe([.298*s,.427,.096],[.437*s,.669,.043],.015,steel,M.CHROME,.011,7)
  q.ball(.436*s,.686,.043,.034,dark,M.FABRIC,.066,.033,7)
  if(l===2)for(let k=0;k<8;k++)q.ball(.225*s,.712+k*.034,-.384,.008,copper,M.METAL,.007,.006,5)
 }
}
const ironGrey=0x494641
function station(q,l,k){
 q.box(0,.489,.263,2.13,.941,.531,oak,M.PLANK)
 q.box(0,.961,.336,2.143,.073,.671,0xe9dacf,M.TRAVERTINE)
 q.box(0,1.866,.052,2.143,1.795,.11,wood,M.PLANK)
 q.front(0,1.827,.111,1.851,1.493,0xb5b8b8,M.CHROME)
 q.box(0,2.622,.148,1.716,.076,.15,ivory,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*.965,1.841,.124,.088,1.609,.059,oak,M.PLANK)
  q.pipe([s*.85,2.603,.238],[s*.018,2.603,.238],.024,0xffffef,M.GLOW,.024,7)
  q.box(.707*s,.43,.537,.604,.789,.041,tint(oak,1.206),M.PLANK)
  q.ball(.688*s,.655,.576,.021,copper,M.METAL)
 }
 // Narrow pull-out drawers, clippers and a sanitising jar.
 for(let j=0;j<4;j++){
  q.box(0,.13+j*.22,.527,.764,.184,.062,wood,M.PLANK)
  q.box(0,.147+j*.22,.571,.169,.024,.051,steel,M.CHROME)
 }
 let r=rng(k+16)
 for(let j=0;j<10;j++){
  const p=q.sub(j*.172-.763,.243+r()*.154,0,.995),h=.104+r()*.174
  let c=r.pick([dark,cream,glass,blue,ruby])
  p.pole(0,0,.004,h,.042,c,M.GLAZE,.043,8)
  p.pole(0,0,h,.032,.033,white,M.GLAZE,.018,7)
  p.pole(0,0,h+.026,.028,.023,ironGrey,M.PLANK,.027,6)
  p.pole(0,0,h*.339,h*.415,.044,0xe9dfd0,M.MATTE,.044,8)
  if(j%3===0)p.box(0,h+.057,.033,.013,.017,.078,0x331c11,M.METAL)
 }
 let jar=q.sub(.838,.501,0,1.002)
 jar.pole(0,0,0,.191,.066,0x2e666d,M.GLAZE,.063,13)
 jar.pole(0,0,.19,.025,.068,steel,M.CHROME,.062,13)
 jar.pole(0,0,.214,.014,.016,steel,M.METAL)
 const cl=q.sub(-.214,.521,1.282,1.026)
 cl.ball(0,0,0,.038,dark,M.GLAZE,.022,.072)
 cl.box(0,.003,.069,.066,.02,.049,steel,M.CHROME)
 for(let j=-5;j<=5;j++)cl.box(.006*j,.008,.102,.003,.009,.026,steel,M.CHROME)
 let p=cl.p(0,0,-.068)
 for(let j=1;j<=14;j++){
  const t=j/14,v=q.p(-.157+.542*t,1.023-.621*sin(pi*t),.688+.016*sin(t*12))
  q.b.tube(p,v,.005,.005,dark,M.FABRIC,4);p=v
 }
}


function cuttingChart(q,l){
 if(!l)return
 let art=pic('cuts-on-ramona',205,242,(g,w,h)=>{
  g.fillStyle='#ede5d1';g.fillRect(0,0,w,h)
  textFit(g,'CARDINAL',w*.5,21,w*.78,19,'Fraunces',635,'#423a33',3)
  for(let j=0;j<9;j++){
   let x=39+63*(j%3),y=69+63*Math.floor(j/3)
   g.fillStyle='#dec6a2';g.fillRect(x-26,y-28,52,58)
   g.fillStyle=j%3?'#85593f':'#62453a';g.fillRect(x-6,y,13,21)
   g.beginPath();g.ellipse(x,y-3,13,18,0,0,TAU);g.fill()
   g.fillStyle=j%2?'#382927':'#533121'
   for(let k=0;k<11;k++){
    let a=(k*.327)+pi,b=13+.13*j
    g.beginPath();g.ellipse(x+b*cos(a),y-6+(j%4+11)*sin(a),3.7,j%2?3.5+1.16*j:5.2,-.32,0,TAU);g.fill()
   }
   g.fillStyle='#f5efe1';g.fillRect(x-16,y+16,32,12)
   g.fillStyle='#604e45';g.fillRect(x-9,y+21,18,1.7)
  }
 })
 q.box(0,1.761,.056,.731,.848,.048,wood,M.PLANK)
 q.front(0,1.76,.082,.66,.781,white,M.SIGN,art)
}
export function barberRoom(b,l){
 const f=t.frame(b)
 shell235(f,t,l,0xe9d8bd,0xd6c1a1,M.TILE,wood,3.351)
 front(b,l)
 for(let [i,[d,turn]]of chairRow.entries()){
  const q=f.sub(1.109,-d,pi/2+turn)
  q.flat(0,.008,.128,1.004,1.374,0x484239,M.FABRIC)
  porcelainChair(q,l)
  station(f.sub(t.half-.062,-d,pi/2),l,i)
  let s=f.sub(0,-d)
  s.box(0,3.202,0,2.317,.087,.301,0x9f9385,M.METAL)
  for(let z of [-.046,.046])s.pipe([-1.057,3.125,z],[1.057,3.125,z],.022,0xfffbde,M.GLOW,.024,7)
 }
 const left=f.sub(.027-t.half,0,-pi/2)
 for(let d of [1.222,2.073,4.147,5.007,6.517]){
  let p=f.sub(-2.227,-d,-pi/2)
  cushion(p,l,0,.421,0,.67,.134,.602,0x622c26)
  cushion(p,l,0,.683,-.258,.658,.506,.106,0x7e3122,-1,-.098)
  for(let k of [-1,1]){
   p.box(.325*k,.339,0,.046,.551,.539,wood,M.PLANK)
   p.box(.322*k,.611,0,.069,.051,.567,oak,M.PLANK)
  }
 }
 for(let d of [3.089,5.782]){
  let q=left.sub(d,.192)
  q.box(0,.268,.156,.567,.536,.461,wood,M.PLANK)
  q.box(0,.541,.153,.602,.054,.504,wood,M.PLANK)
  if(l)for(let j=0;j<4;j++){
   const r=q.sub(-.034,.121,j*.126,.576+j*.022)
   r.box(0,0,0,.237,.027,.291,0xecdbc3,M.FABRIC)
   r.box(0,.015,0,.239,.003,.299,tint([blue,ruby,glass,dark][j],1.21),M.MATTE)
  }
 }
 cuttingChart(left.sub(2.924,.01),l)
 if(l){
  let v=left.sub(5.632,.01)
  v.box(0,1.798,.044,1.53,1.139,.086,oak,M.PLANK)
  v.front(0,1.796,.089,1.445,1.042,0xb68f6b,M.STUCCO)
  for(let j=0;j<12;j++){
   const q=v.sub((j%4-1.5)*.343,.091)
   let y=1.461+Math.floor(j/4)*.339
   q.box(0,y,0,.284,.255,.013,cream,M.MATTE)
   q.front(0,y+.02,.008,.253,.166,white,M.SIGN,creek(554+j,96,64))
   q.ball(.009,y+.113,.026,.014,hide,M.METAL,.014,.014,5)
  }
 }
 const rear=f.sub(0,-8.688)
 rear.box(0,1.686,0,5.471,3.438,.167,wood,M.PLANK)
 for(let j=-10;j<=10;j++)rear.box(.26*j,1.676,.099,.241,3.356,.057,j%2?oak:0x754231,M.PLANK)
 rear.box(-.441,1.139,.155,1.199,2.285,.116,wood,M.PLANK)
 for(let j=0;j<22;j++){
  let x=-1.023+j*.056
  rear.box(x,1.067,.25,.069,2.101,.051+(j%2)*.055,tint(hide,1-.22*(j%3)),M.FABRIC)
 }
 rear.box(1.217,.507,.338,1.713,1.013,.828,oak,M.PLANK)
 rear.box(1.23,1.031,.372,1.791,.068,.85,cream,M.STONE)
 if(l){
  rear.disk(-.456,2.67,.147,.248,.248,steel,M.CHROME,24)
  rear.front(-.456,2.67,.153,.487,.487,white,M.SIGN,oldClock())
  for(let k=0;k<6;k++)cushion(rear,l,1.59,1.113+.073*k,.391,.426,.075,.342,k===3?0xd7c29b:white)
  artwork(rear.sub(0,.136),l,-1.72,1.794,1.102,.827,553)
 }
}
