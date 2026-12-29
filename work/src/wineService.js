// The Wine Room. A few of the cellar cards, the bottle rack facing
// the lounge, and the fig plate on the menu. Labels are original
// typesetting for the game rather than photographs of packaging.
import {M,sin,cos,TAU,tint,rng} from './palette.js'
import {lathe} from './tableware.js'
import {goblet,rocks} from './stemware.js'
import {pic,textFit} from './atlas.js'
const cards=[
 ['Aequorea','Pinot Noir','San Luis Obispo Coast',0x304034,0x1c2226,'#efe9d7','#435660'],
 ['Wairau River','Pinot Noir','Marlborough',0x324333,0x5a2c36,'#efe9dc','#70413d'],
 ['Domaine Cornin','Chardonnay','Mâcon-Chaintré',0x606033,0xc39952,'#efdfc1','#292321'],
 ['Borgogno',"Barbera d’Alba",'Piemonte',0x24352e,0x9d2930,'#fff4db','#972d28'],
 ['Longwood Estate','Cabernet Franc','Napa Valley',0x283429,0x4a3432,'#302725','#dbb669'],
 ['Relyea-Wood','Syrah','Chalone',0x282e2b,0x332322,'#bbb7a8','#3c3836']
]
const cream=0xe9dfcf,bronze=0xa48257
export const redWine=0x58142a,whiteWine=0xe9be78
function label(index){
 const [name,variety,origin,,,paper,ink]=cards[index]
 return pic('wine-label-'+name,184,222,(p,w,h)=>{
  p.fillStyle=paper;p.fillRect(0,0,w,h)
  p.lineWidth=3;p.strokeStyle=ink;p.strokeRect(7,7,w-14,h-14)
  p.lineWidth=1;p.strokeRect(12,12,w-24,h-24)
  textFit(p,name,92,51,146,29,'Fraunces',603,ink,1)
  textFit(p,variety.toUpperCase(),92,155,141,19,'Fraunces',526,ink,2)
  textFit(p,origin,92,184,143,14,'Fraunces',540,ink,1)
  const r=rng(index*191+950)
  p.lineWidth=1.7
  for(let j=0;j<7;j++){
   p.beginPath()
   for(let x=22;x<161;x++)p.lineTo(x,102+(j-1)*2.19+6.482*cos(.074*x+j*.304))
   p.stroke()
  }
  p.fillStyle=ink
  for(let j=0;j<4;j++){
   let x=r.b(52,130)
   p.beginPath();p.ellipse(x,91-r.b(0,8),3.441,13.014,.099,0,TAU);p.fill()
  }
 })
}
export function vintage(v,l,index){
 const [,,,glass,cap]=cards[index]
 if(!l)return
 const high=l===2
 const burgundy=index<3||index===5
 const n=high?12:7
 lathe(v,[[.035,.002],[.039,.008],[.039,.17],[burgundy?.037:.039,.186],[burgundy?.025:.036,.204],
  [.014,burgundy?.228:.217],[.013,.272]],glass,M.GLAZE,n)
 v.pole(0,0,.261,.043,.014,cap,M.METAL,.015,n)
 v.pole(0,0,.29,.009,.017,cap,M.METAL,.017,n)
 if(high){
  const uv=label(index),w=.979
  for(let j=0;j<5;j++){
   const a=j*.2,b=(j+1)*.2
   const p=(k,y)=>v.p(.0403*sin(w*(2*k-1)),y,.0403*cos(w*(2*k-1)))
   let u=uv[0]+a*(uv[2]-uv[0]),t=uv[0]+b*(uv[2]-uv[0])
   v.b.quad(p(a,.044),p(b,.044),p(b,.151),p(a,.151),0xfffdf8,M.SIGN,null,[u,uv[1],t,uv[1],t,uv[3],u,uv[3]])
  }
  v.pole(0,0,.265,.003,.0145,bronze,M.CHROME,.0145,10)
 }else v.pole(0,0,.044,.106,.041,index===4?0x352f2a:cream,M.MATTE,.041,n)
}
function wineList(){
 return pic('wine-room-by-glass',249,364,(p,w,h)=>{
  p.fillStyle='#faefcf';p.fillRect(0,0,w,h)
  textFit(p,'The Wine Room',124.5,39,188,26,'Fraunces',600,'#672831')
  p.fillStyle='#623d3a';p.fillRect(24,62,205,2)
  for(let [j,[name,variety,origin]]of cards.entries()){
   textFit(p,name+'  •  '+variety,124.5,89+44*j,201,15,'Fraunces',640,'#2c2421')
   textFit(p,origin,124.5,106+44*j,195,11,'Fraunces',550,'#672831',1)
  }
  p.fillRect(24,341,205,1)
 })
}
export function folio(v,l,open=false){
 v.box(0,.009,0,.212,.017,.291,0x8d382d,M.MATTE)
 if(l&&open){
  v.box(0,.011,0,.193,.014,.267,cream,M.MATTE)
  v.flat(0,.0194,0,.186,.256,0xfff9ed,M.SIGN,wineList())
 }else{
  v.box(0,.014,0,.194,.011,.273,0x953f2e,M.MATTE)
  if(l===2)v.flat(0,.021,0,.078,.021,bronze,M.METAL)
 }
}
export function readingLight(v,l){
 const c=0x5d3723
 v.pole(0,0,0,.031,.167,c,M.PLANK,.136,10)
 v.pole(0,0,.025,.513,.019,c,M.PLANK,.022,8)
 lathe(v,[[.177,.337],[.182,.342],[.113,.59],[.115,.599]],0xf4c47c,M.GLOW,l===2?16:8)
 for(let [h,R]of [[.348,.184],[.594,.117]])v.pole(0,0,h,.012,R,c,M.METAL,R,14)
 if(l)v.ball(0,.621,0,.021,bronze,M.CHROME,.036,.021,8)
}
function freshFig(v,l,r){
 const tint=r.pick([0x50243e,0x674238,0x744551,0x4a2640])
 lathe(v,[[.009,0],[.019,.007],[.022,.018],[.016,.031],[.007,.041],[.004,.051],[.002,.055]],tint,M.MATTE,10)
}
function cheese(v,l,seed){
 // Glazed platter, a pistachio crust, mission figs and the cut face
 // of another fig, with crackers fanned toward the edge.
 const r=rng(53550+seed)
 lathe(v,[[.02,.003],[.129,.003],[.165,.019],[.172,.026],[.157,.025],[.114,.012],[.001,.012]],cream,M.GLAZE,l===2?25:12)
 const cheese=v.sub(-.037,0,0,.013)
 cheese.ball(0,.017,0,.053,0xffefcf,M.MATTE,.045,.049,9)
 cheese.ball(0,.051,0,.049,0x962b20,M.GLAZE,.015,.043,8)
 for(let j=0;j<(l===2?46:11);j++){
  const t=2.37741*j
  if(j<31)cheese.ball(.051*sin(t),r.b(.006,.051),.05*cos(t),.006,r.pick([0xa8a64a,0x7f8332,0x6b6327,0xd6bd76]),M.MATTE,.006,.005,4)
  else cheese.ball(.03*sin(t),r.b(.064,.073),.03*cos(t),.008,0x722022,M.GLAZE,.008,.01,4)
 }
 for(let j=0;j<3;j++)freshFig(v.sub(-.079+.048*j,-.094-.003*j,0,.017),l,r)
 const edge=v.sub(-.102,.047,.299,.018)
 for(let [y,R,C]of [[0,.023,0x52243c],[.012,.021,0xf1d8a9],[.015,.018,0xae423b]]){
  edge.pole(0,0,y,.009,R,C,M.MATTE,R,11)
 }
 if(l===2)for(let j=0;j<17;j++)edge.ball(.012*sin(j),.026,.013*cos(j),.0019,0xe78361,M.MATTE,.0018,.0017,4)
 for(let i=0;i<8;i++){
  const a=i*.259-.851,t=v.sub(.095*cos(a),.106*sin(a),a,.022+.0047*i)
  t.box(0,0,0,.054,.005,.043,0xc48644,M.MATTE)
  t.box(0,.003,0,.051,.003,.041,0xefd392,M.MATTE)
  if(l===2)for(let k=0;k<5;k++)t.box(r.b(-.019,.019),.005,r.b(-.016,.016),.002,.001,.002,0x8c4e21,M.MATTE)
 }
}
export function plateForTwo(v,l,j){
 if(!l)return
 cheese(v,l,j)
 for(let s of [-1,1]){
  let p=v.sub(s*.201,.203*s,.141)
  p.flat(0,.001,0,.169,.153,cream,M.MATTE)
  goblet(p.sub(0,0,0,.002),l,s===1?redWine:j%2?redWine:whiteWine,s===1?.228:.209)
 }
 if(j===0){
  vintage(v.sub(-.32,-.468,.471),l,3)
  folio(v.sub(.206,-.524,-.261),l,true)
  rocks(v.sub(-.309,.313),l,.095,.036,.039,0x843c2c)
 }
}
export function cabinet520(v,l){
 // Cubbies below and full-height leaded glass cupboards above.
 const wood=0x432c20,black=0x291b18
 v.box(0,1.376,-.199,3.616,2.752,.392,black,M.PLANK)
 const r=rng(524902)
 for(let s of [-1,1]){
  let p=v.sub(s*.866,0)
  for(let k=0;k<5;k++){
   const x=(k-2)*.318
   p.box(x-.161,1.04,.076,.026,2.077,.193,wood,M.PLANK)
   if(!l)continue
   for(let j=0;j<4;j++){
    if(r()<.214)continue
    const y=.269+.184*j
    for(let i of [-1,0,1]){
     const u=x+i*.093,z=r.b(.097,.19)
     p.pipe([u,y,0],[u,y,z],.041,0x283833,M.GLAZE,.04,8)
     p.pipe([u,y,z],[u,y,z+.076],.037,0x262922,M.GLASS,.013,8)
     p.pipe([u,y,z+.055],[u,y,z+.101],.015,r.pick([0x7b3833,0xbd9654,0xe8e4c1,0x61342c]),M.METAL,.015,7)
    }
   }
   if(l===2)for(let j=0;j<3;j++)vintage(p.sub(x+.013,.102,r.b(-.629,.573),1.081+.429*j),l,(j+k)%6)
  }
  for(let j=0;j<5;j++)p.box(0,.207+j*.184,.076,1.633,.021,.188,wood,M.PLANK)
  for(let j=0;j<4;j++)p.box(0,1.043+j*.429,.092,1.641,.067,.211,wood,M.PLANK)
  glazing520(p,l)
 }
 v.box(0,.995,.172,3.678,.066,.384,0x986b42,M.PLANK)
 v.box(0,.972,.362,3.673,.028,.044,0xc08f5d,M.PLANK)
 v.box(0,2.687,.146,3.623,.129,.299,0x97633c,M.PLANK)
}
function glazing520(p,l){
 p.front(0,1.781,.219,1.616,1.387,0x280000,78)
 for(let i of [-1,0,1]){
  p.box(i*.81,1.803,.233,.056,1.517,.081,0x503421,M.PLANK)
  if(l&&i)p.pole(i*.078,.297,1.52,.219,.011,bronze,M.CHROME,.011,7)
 }
}
