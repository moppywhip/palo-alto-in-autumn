// Tasting bar fittings. Glasses hang inverted on paired runners over
// the rail. Wine regions and varietals change by rack and by shelf.
import {M,pi,TAU,sin,cos,rng} from './palette.js'
import {glassWall} from './stemware.js'
import {pic,sign,textFit} from './atlas.js'

const ivory=0xf4e6ce,brass=0xc28f45,bronze=0x946335,black=0x252322,slate=0x41383a
const silver=0xb5b4aa,claret=0x812226,olive=0x6f7828
const varietals=['Brunello','Barolo','Barbaresco','Chianti','Valpolicella','Nero d’Avola','Prosecco','Sangiovese','Soave','Pinot Grigio','Lambrusco','Dolcetto']
function wineLabel(i){
 const name=varietals[i%varietals.length]
 return pic('Venetia '+name,92,109,(g,w,h)=>{
  const paper=['#efdebe','#48212c','#c7a261','#dfc6a3','#976020','#243337','#8a3232','#f4dfcc','#715645','#cd8f55','#ded5c9','#e8d8ad'][i%12]
  const shade=[1,4,5,6,8].includes(i%12)?'#f3dfa6':'#52251b'
  g.fillStyle=paper;g.fillRect(0,0,w,h)
  g.strokeStyle=shade;g.lineWidth=2.5;g.strokeRect(5,4,w-10,h-8)
  if(i%2){
   for(let j=0;j<6;j++){
    const x=24+j*9
    g.fillStyle=shade;g.fillRect(x,26,5,19)
    g.beginPath();g.ellipse(x+2.5,27,2.5,6,0,0,TAU);g.fill()
   }
  }else{
   g.fillStyle=shade
   g.beginPath();g.moveTo(13,36);g.lineTo(42,17);g.lineTo(67,36);g.lineTo(78,26);g.lineTo(78,42);g.lineTo(13,42);g.fill()
  }
  textFit(g,name.toUpperCase(),46,59,79,11,'Fraunces',500,shade,4)
  textFit(g,'ITALIA',46,76,49,7,'Fraunces',500,shade,12)
  g.fillRect(30,89,32,2)
 })
}
export function stock(q,l,kind,h,r,level){
 const W=kind%3===0?.069:.074,H=.089+(kind%4)*.006
 if(l!==2||!level){
  q.front(0,.113,r+.002,W,H,kind%2?0xe6daa6:0x782d23,M.FABRIC)
  q.front(0,.122,r+.003,W*.68,.014,kind%2?claret:ivory,M.FABRIC)
  return
 }
 const uv=wineLabel(kind),p=q.p.bind(q)
 for(let j=0;j<3;j++){
  const a=(j/3-.5)*1.986,b=((j+1)/3-.5)*1.986
  const pt=(t,y)=>p((r+.004)*sin(t),.114+y*H,(r+.004)*cos(t))
  let [x,y,u,v]=uv
  q.b.quad(pt(a,-.5),pt(b,-.5),pt(b,.5),pt(a,.5),0xffffff,M.SIGN,null,[x+(u-x)*j/3,y,x+(u-x)*(j+1)/3,v])
 }
 if(kind%4===1){
  q.pole(0,0,h-.085,.072,.018,brass,M.METAL,.015,7,false)
  q.pole(0,0,h-.078,.017,.0185,claret,M.METAL,.0185,7,false)
 }
}
function snack(q,l,k){
 q.box(0,.013,0,.321,.023,.176,0xa66038,M.MAPLE)
 q.box(.176,.017,0,.072,.018,.059,0x945020,M.MAPLE)
 if(!l)return
 for(let i=0;i<6;i++){
  q.pole(-.114+i*.015,.031+.032*cos(i*.514),.027+i*.0018,.007,.034,i%2?0xc15148:0xb63e32,M.GLAZE,.034,8)
  q.box(.047+.016*i,.041+i*.001,0,.021,.021,.077,0xe1b971,M.STONE)
 }
 const R=rng(k)
 for(let i=0;i<12;i++){
  const x=R.b(-.097,.019),z=R.b(-.068,-.039)
  q.ball(x,.035+.008*sin(i),z,.013,i%3===0?0x654463:olive,M.GLAZE,.014,.012,5)
 }
 q.box(.121,.022,.046,.039,.009,.041,ivory,M.FABRIC)
}
function bucket(q,l){
 q.pole(0,0,0,.199,.079,silver,M.CHROME,.122,11)
 q.pole(0,0,.197,.014,.124,brass,M.METAL,.125,11)
 q.pole(0,0,.21,.003,.113,slate,M.METAL,.115,10)
 q.pipe([-.015,.17,0],[.021,.268,.039],.051,0x294329,M.CHROME,.021,8)
 q.pipe([.021,.268,.039],[.054,.349,.068],.021,0x997243,M.CHROME,.019,8)
 if(l===2)for(let j=0;j<8;j++)q.ball(.067*cos(j),.213,.067*sin(j),.028,ivory,M.GLASS,.023,.024,5)
}
function inverted(q,l){
 q.pole(0,0,-.009,.005,.036,silver,M.CHROME,.037,7)
 q.pole(0,0,-.099,.094,.004,silver,M.CHROME,.005,6)
 q.pole(0,0,-.137,.044,.043,glassWall(1.38),78,.008,9,false)
 q.pole(0,0,-.203,.067,.034,glassWall(1.26),78,.043,9,false)
 q.pole(0,0,-.206,.005,.035,ivory,M.CHROME,.034,8,false)
 if(l===2)q.pipe([.026,-.202,.024],[.021,-.134,.036],.0022,ivory,M.CHROME,.001,4,false)
}
function stemware(q,l){
 const N=9,W=1.321
 for(let x of [-.62,.62]){
  q.pipe([x,.074,0],[x,.381,0],.017,brass,M.METAL)
  q.pipe([x,.348,0],[x,.348,-.456],.016,brass,M.METAL)
 }
 q.box(0,.091,-.098,W,.069,.567,0x4b2e25,M.MAPLE)
 q.box(0,.059,.171,W+.025,.068,.028,brass,M.METAL)
 if(l===2)for(let i=0;i<N;i++){
  const x=(i-4)*.137
  for(let s of [-1,1])q.box(x+s*.033,-.016,-.103,.041,.012,.514,bronze,M.METAL)
  for(let j=0;j<(i===3?1:i===7?2:3);j++)
   inverted(q.sub(x,-.263+.156*j),l)
 }
}
export function tasting(f,l,q){
 // The wood fascia marks the start of the bottle section. Region
 // divisions provide useful variation from one run of shelving to the next.
 const nameplate=f.sub(-1.878,-6.139,-pi/2)
 nameplate.box(0,3.159,.119,4.044,.524,.096,0x573022,M.MAPLE)
 sign(nameplate,0,3.186,.175,3.684,.313,'ENOTECA  VENETIA',0xf8cb7d,'Fraunces',500,14)
 nameplate.box(0,2.918,.134,4.127,.036,.135,brass,M.METAL)
 const back=f.sub(0,-14.797,0,3.179)
 sign(back,0,0,0,2.77,.207,'VINI    D’ITALIA',ivory,'Fraunces',600,16)
 for(let [i,label]of ['PIEMONTE','TOSCANA','VENETO','SICILIA'].entries()){
  const s=back.sub((i-1.5)*.866,-.08,0,-1.085)
  s.box(0,0,0,.809,.089,.039,black,M.PLANK)
  sign(s,0,0,.021,.538,.05,label,ivory,'Sans',500,11)
 }
 for(let [j,x]of [-3.673,-1.474,1.881].entries()){
  const a=q.sub(x,-.279,-.231+.133*j,1.053)
  if(!j)bucket(a,l)
  else snack(a,l,j)
 }
 const p=q.sub(3.271,-.314,0,1.057)
 p.box(0,.134,0,.237,.221,.197,0x28252a,M.METAL)
 p.box(0,.273,-.053,.328,.211,.058,black,M.METAL)
 p.front(0,.267,-.019,.302,.177,0x385562,M.GLOW)
 for(let j=0;j<4;j++)p.front(-.042,.327-.031*j,-.013,.165,.012,0xb4c6ab,M.GLOW)
 stemware(f.sub(-1.659,-4.729,-pi/2,2.408),l)
 const end=f.sub(-.077,-13.372,.203,.743)
 snack(end.sub(0,-.064,.036),l,15)
 bucket(f.sub(-1.947,-7.614,0,.998),l)
 if(l===2)for(let i of [0,2,4]){
  const x=(i-2)*.277
  f.box(1.796,2.444,-12.436+x,.026,.087,.193,0xe3b35f,M.METAL)
  const a=f.sub(1.774,-12.436+x,pi/2)
  sign(a,0,2.446,0,.151,.043,'RISERVA',black,'Fraunces',500)
 }
}
