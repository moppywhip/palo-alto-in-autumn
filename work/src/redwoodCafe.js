// Avenidas' cafe overlooks Cogswell Plaza. The low return on Bryant
// has a single street door beside a round decal. The pass and glass
// guard sit under four adjoining menu monitors opposite that window.
import {pi,rng,sin,cos,M,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,paper,silver} from './millwork.js'
import {glazing,glass,tablet} from './display.js'
import {cups,bottle,lantern} from './laneDetails.js'
import {pots,tuft} from './garden.js'
import {plateStack,spoonPot,espresso} from './cookware.js'
import {croissant} from './manresaPastry.js'
import {chair} from './props.js'
import {stacking} from './avenidasLobby.js'
import {redwood,tableXs,tableDs,pendants,terrace} from './avenidasPlan.js'
const tile=0xb76b40,plaster=0xefe6d4,oak=0x7a4227,coffee=0x30211b,ink=0x25211f,teal=0x24554b,brass=0xc69a52,
 porcelain=0xf6f2e9,onyx=0x373534,moss=0x4c682f
function redwoodLogo(){
 return pic('redwood-seal',238,238,(g,w,h)=>{
  g.beginPath();g.arc(119,119,116,0,2*pi);g.fillStyle='#f7eee1';g.fill()
  g.strokeStyle='#315249';g.lineWidth=4
  g.beginPath();g.arc(119,119,106,0,2*pi);g.stroke()
  for(let j=0;j<4;j++){
   const d=5*j,y=28+13*j
   g.beginPath();g.moveTo(119,y-6);g.lineTo(104-d,y+16);g.lineTo(134+d,y+16);g.closePath()
   g.fillStyle='#48634c';g.fill()
  }
  textFit(g,'THE',119,100,50,11,'Sans',611,'#43322a',3)
  textFit(g,'Redwood',119,129,192,35,'Fraunces',606,'#323d33')
  textFit(g,'by Chef Julien',119,164,137,17,'Sans',622,'#5f442d')
  textFit(g,'PALO ALTO',119,189,95,10,'Sans',632,'#33493b',2)
 })
}
const cards=[
 ['BREAKFAST',['Breakfast sandwich','13.95','Eggs, cheddar, avocado'],['French toast','15.95','Berries, maple syrup']],
 ['SALADS',['Crispy rice & salmon','19.75','Kale, edamame, mango'],['Market salad','15.45','Greens, peas, feta']],
 ['SANDWICHES',['Roast beef','14.45','Havarti, romaine, shallot'],['Fried chicken','14.95','Guacamole, slaw, chipotle']],
 ['CAFÉ',['Organic açaí bowl','12.50','Banana, granola, honey'],['Espresso','3.95','The Redwood']]]
function prices(i){
 const [title,...data]=cards[i]
 return pic('redwood-menu-'+i,377,212,(g,w,h)=>{
  const fill=g.createLinearGradient(0,0,w,h)
  fill.addColorStop(0,'#223254');fill.addColorStop(.8,'#1d2639');fill.addColorStop(1,'#292742')
  g.fillStyle=fill;g.fillRect(0,0,w,h)
  textFit(g,title,188,28,289,19,'Sans',651,'#f9e9c8',3)
  g.fillStyle='#8596b4';g.fillRect(17,48,341,1)
  for(let j=0;j<2;j++){
   let [name,value,sub]=data[j],y=78+73*j
   textFit(g,name,136,y,244,21,'Sans',623)
   textFit(g,value,314,y,83,20,'Sans',541,'#f6e2c1')
   textFit(g,sub,141,y+25,233,14,'Sans',461,'#b2bfdb')
  }
 })
}
function street(q,l){
 const t=redwood
 for(let [a,b] of [[-4.748,-3.594],[-.425,.697],[3.293,4.748]]){
  q.box((a+b)*.5,1.866,-.056,b-a,3.747,.188,plaster,M.STUCCO)
  lantern(q,(a+b)*.5,2.681,.237,l)
 }
 q.box(0,3.323,-.058,9.502,.909,.196,plaster,M.STUCCO)
 t.entrance(q.b,l,null)
 glazing(q,t.door,t.opening,2.354,2.891,1,ink,l,-.094)
 const left=-1.443
 for(let [x,w] of [[left,2.036],[1.995,2.596]]){
  glazing(q,x,w,.141,2.888,2,ink,l,-.072,2.318,.057,.344)
  q.box(x,.076,-.072,w,.159,.152,0x574d40,M.METAL)
 }
 q.box(0,2.876,-.071,7.594,.061,.122,ink,M.METAL)
 q.flat(-3.022,.01,-.956,1.412,1.633,0x443d35,M.FABRIC)
 const logo=redwoodLogo()
 sign(q,left,1.794,.008,.971,.971,logo)
 sign(q,2.027,1.736,-.019,2.082,.437,'Redwood',0x34ec59,'Script',445,1,true)
 sign(q,2.398,1.455,-.018,.884,.332,'Café',0x4afa77,'Script',411,1,true)
 if(l){
  for(let x of [-.148,3.695])pots(q,x,.549,rng(x*67),l,1.192,0,0)
  for(let i=0;i<4;i++)q.box(1.995,1.283+i*.212,-.037,1.953,.006,.006,ink,M.METAL)
  for(let x of [1.294,2.71])q.box(x,1.582,-.034,.008,1.214,.008,silver,M.METAL)
  const grass=rng(15132)
  for(let i=0;i<5;i++)tuft(q,4.167+grass.b(-.31,.351),0,grass.b(.243,.578),.662,.784,moss,grass)
 }
 for(let x of terrace){
  const v=q.sub(x,2.682,pi/2)
  v.pole(0,0,0,.722,.061,coffee,M.METAL)
  v.pole(0,0,0,.027,.259,coffee,M.METAL,.203,14)
  v.pole(0,0,.693,.051,.381,0xb36d44,M.PLANK,.381,16)
  for(let s of [-1,1])chair(v.sub(s*.548,0,s*pi/2),l,0xb86a36,oak)
  cups(v,l,.135,.744,-.081)
 }
}
function park(q,l){
 // Five openings follow the low roof. Wide white muntins carry
 // through to the two windows in the food preparation space.
 const p=q.sub(4.748,-9.047,-pi/2)
 p.box(0,3.24,.018,18.092,1.063,.177,plaster,M.STUCCO)
 p.box(0,.316,.018,18.092,.658,.177,plaster,M.STUCCO)
 for(let j=0;j<5;j++){
  const x=7.136-j*3.568,w=2.703
  glazing(p,x,w,.673,2.762,4,porcelain,l,.018,2.142,.046,.287)
  p.box(x,.652,.005,2.858,.061,.305,0xc4b197,M.TRAVERTINE)
  for(let y of [1.176,1.66])p.box(x,y,.015,w,.035,.074,porcelain,M.METAL)
  if(j<4)p.box(x-1.784,1.673,.015,.866,2.17,.174,plaster,M.STUCCO)
 }
 for(let s of [-1,1])p.box(8.768*s,1.662,.016,.567,2.158,.176,plaster,M.STUCCO)
 if(l){
  for(let i=0;i<5;i++){
   const t=p.sub(7.136-i*3.568,-.117)
   t.box(0,2.748,0,2.699,.131,.144,porcelain,M.METAL)
   t.box(1.221,1.922,0,.008,1.548,.008,0x9b8971)
  }
 }
}
function frontCabinets(q,w,l,n=8){
 q.box(0,.442,0,w,.838,.73,oak,M.MAPLE)
 q.box(0,.892,0,w+.021,.063,.811,porcelain,M.STONE)
 q.box(0,.064,.365,w,.12,.03,coffee,M.PLANK)
 if(!l)return
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,.483,.384,w/n-.012,.732,.031,tint(oak,.926+.069*(i%3)),M.MAPLE)
  q.box(x+(i%2?-1:1)*(w/n*.5-.071),.676,.426,.013,.206,.046,silver,M.CHROME)
 }
}
function kitchen(q,l){
 const p=q.sub(0,-10.267)
 p.box(0,1.781,-7.735,9.431,3.651,.196,0xede5d0,M.STUCCO)
 p.box(0,.516,0,9.431,1.007,.19,plaster,M.STUCCO)
 p.box(0,2.753,0,9.431,1.914,.19,plaster,M.STUCCO)
 p.box(-3.521,1.399,0,2.468,.828,.187,plaster,M.STUCCO)
 p.box(3.036,1.399,0,3.373,.828,.187,plaster,M.STUCCO)
 p.box(0,.917,.269,9.311,.066,.717,porcelain,M.STONE)
 p.box(0,.509,.256,9.318,.849,.573,0x999387,M.METAL)
 p.box(0,1.615,-7.005,6.22,1.973,.726,silver,M.METAL)
 p.box(-2.916,.536,-3.914,1.674,1.076,6.148,0xb1aca1,M.METAL)
 for(let i=-1;i<2;i++){
  p.box(i*1.583,2.607,-3.678,1.546,.453,2.679,0xbdbab3,M.METAL)
  p.box(i*1.583,.52,-3.912,1.569,.998,2.465,0x888883,M.METAL)
 }
 if(!l)return
 for(let i=0;i<4;i++){
  const x=-2.814+1.242*i
  p.box(x,2.471,.163,1.231,.693,.121,iron,M.METAL)
  sign(p,x,2.471,.232,1.204,.668,prices(i),0xf4f1e9,'Sans',670,0,true)
 }
 p.box(-.474,1.776,.051,3.747,.058,.446,silver,M.METAL)
 for(let y of [1.496,2.214])p.box(0,y,-6.478,5.844,.06,.41,silver,M.METAL)
 for(let i=-3;i<=3;i++){
  plateStack(p,l,i*.508,-.112,.954,.239,porcelain,3+i*i%5)
  p.box(i*.69,1.456,-6.844,.046,1.661,.039,iron,M.METAL)
  if(l===2)bottle(p,l,i*.471,1.543,-6.434,i%2?moss:0x77412b)
 }
 for(let x of [-3.214,-.161,2.894])p.box(x,3.329,-3.813,1.151,.048,.416,0xfff3d9,M.GLOW)
 const art=p.sub(3.199,.16)
 art.box(0,1.513,0,.061,1.181,.062,0x96662f,M.MAPLE)
 for(let j=0;j<28;j++){
  let u=j/28,r=.443*(1-u)*(.793+.243*cos(j*4.741))
  for(let s of [-1,1])art.beam([s*.015,1.584+u*1.39,.013],[s*r,1.507+u*1.421,.008],.05,.069,brass,M.PLANK)
 }
 sign(p,-4.121,2.645,.127,.821,.311,'Sweet',0x564431,'Script',481)
 sign(p,-4.121,2.357,.127,.621,.163,'LOVE',0x564431,'Fraunces',546,3)
}

function serve(f,l){
 const q=f.sub(0,-8.948)
 frontCabinets(q.sub(.137,0),6.927,l,12)
 frontCabinets(q.sub(-3.731,-.233),.977,l,2)
 for(let x of [-.964,.611,2.208]){
  // Etched guard sits between the polished stanchions. Expose a clear
  // strip at both edges so the cabinet face catches the courtyard light.
  q.box(x,1.284,.351,1.537,.573,.019,0xbac5be,M.MATTE)
  glass(q,x,1.544,.946,1.651,.373,.329)
  q.box(x,1.305,.39,1.569,.073,.023,0xd3aa6f,M.MAPLE)
  q.box(x,1.658,.362,1.596,.057,.067,0xc8c6bc,M.METAL)
  q.box(x-.784,1.294,.362,.048,.751,.069,silver,M.METAL)
 }
 q.box(2.988,1.294,.351,.051,.752,.064,silver,M.METAL)
 q.disk(.633,1.305,.416,.292,.292,0x94633f,M.MAPLE,24)
 sign(q,.633,1.305,.422,.478,.478,redwoodLogo())
 // Pass-through and cold pastry case at the register.
 const a=q.sub(-3.702,.157)
 a.box(0,.423,.044,1.066,.843,.744,ink,M.METAL)
 a.box(0,1.236,-.231,1.062,.922,.197,0x625649,M.METAL)
 for(let i=0;i<4;i++)a.box(0,.803+.292*i,.071,1.047,.06,.686,onyx,M.METAL)
 for(let x of [-.514,.514]){
  a.box(x,1.262,.354,.032,.934,.052,iron,M.METAL)
  glass(a.sub(x,.086,x>0?-pi/2:pi/2),0,.604,.85,1.683,0,.216)
 }
 glass(a,0,.994,.821,1.657,.363,.213)
 if(!l)return
 for(let j=0;j<3;j++){
  const y=.85+j*.292
  a.box(0,y+.244,.238,.871,.019,.036,0xffe3ba,M.GLOW)
  a.box(0,y,.096,.946,.017,.49,porcelain,M.STONE)
  const r=rng(5193+j)
  for(let i=-2;i<=2;i++)for(let k=0;k<(l===2?2:1);k++)
   croissant(a.sub(.189*i,.149-.188*k,r.b(-.26,.26),y+.008),l===2&&!k?2:1,r,j===1)
 }
 tablet(q,-2.369,.178,.924,l)
 q.box(-2.815,.977,.067,.297,.107,.236,onyx,M.METAL)
 espresso(q,l,-.137,.941,-.786,0xd5cebf,false)
 spoonPot(q,l,-1.767,.923,-.017,0xf3e6d8)
 frontCabinets(f.sub(4.274,-7.477,pi/2),2.541,l,5)
 const v=f.sub(4.274,-7.477,pi/2)
 v.box(0,2.291,-.297,2.538,2.38,.093,oak,M.MAPLE)
 v.box(0,1.367,-.219,2.54,.512,.064,porcelain,M.STONE)
 for(let x of [-.971,-.316,.316,.971]){
  v.box(x,2.431,-.137,.611,1.456,.138,tint(oak,.983+.043*cos(x*57)),M.MAPLE)
  v.box(x-.216,1.926,-.045,.024,.198,.069,silver,M.CHROME)
 }
 for(let x of [-.83,-.515]){
  v.box(x,1.037,.041,.216,.236,.266,iron,M.METAL)
  v.pole(x,.012,1.188,.188,.092,coffee,M.METAL,.103,10)
  v.pole(x,.012,1.377,.033,.113,onyx,M.METAL,.101,10)
 }
 for(let j=0;j<4;j++){
  bottle(v,l,.636+.129*j,.924,.025,j%2?moss:0x985b24)
  const x=j*.111+.011
  v.pole(x,.077,.921,.191,.043,porcelain,M.MATTE,.052,10)
  if(l===2)for(let h=0;h<8;h++)v.pole(x,.077,1.031+h*.011,.005,.056,paper,M.MATTE,.056,8)
 }
}
function furniture(f,l){
 const q=f.sub(-4.306,-6.311,-pi/2)
 frontCabinets(q,4.697,l,9)
 for(let x of [-1.742,-.079,1.709]){
  const t=q.sub(x,-.293)
  t.box(0,2.019,.019,1.289,1.408,.074,oak,M.MAPLE)
  t.front(0,2.019,.06,1.201,1.348,0xf6efd9,M.EGGSHELL)
  // Three botanical studies, drawn directly on the mat.
  if(l){
   const print=pic('ac-sequoia-'+x,172,211,(g,w,h)=>{
    const R=rng(567+x*67)
    g.fillStyle='#efddca';g.fillRect(0,0,w,h)
    for(let j=0;j<9;j++){
     const y=R.b(48,174),u=R.b(19,164)
     g.strokeStyle='#64422e';g.lineWidth=1.85
     g.beginPath();g.moveTo(86,201);g.lineTo(u,y);g.stroke()
     g.fillStyle=R.pick(['#6a5531','#984b21','#bc7937','#433c2e'])
     for(let i=0;i<13;i++){
      const a=2*pi*i/13
      g.beginPath();g.ellipse(u+14*cos(a),y+14*sin(a),11,2.94,a,0,2*pi);g.fill()
     }
    }
   })
   sign(t,0,2.019,.069,.97,1.117,print)
  }
 }
 if(l){
  plateStack(q,l,-1.658,.12,.928,.231,porcelain,8)
  plateStack(q,l,-1.251,.12,.928,.316,porcelain,7)
  pots(q,1.871,.071,rng(693),l,.878,0,.927)
  pots(f,4.221,-2.033,rng(483),l,1.471,0,.024)
  for(let i=-1;i<=1;i++){
   const x=.609+i*.288
   q.pole(x,.116,.929,.561,.117,silver,M.METAL,.117,10)
   for(let Y of [1.012,1.51])q.pole(x,.116,Y,.048,.131,ink,M.METAL,.113,9)
   q.box(x,1.074,.241,.033,.092,.053,ink,M.METAL)
  }
 }
 const r=rng(204631)
 for(let u of tableXs)for(let D of tableDs){
  const t=f.sub(u,-D)
  t.box(0,.724,0,1.016,.057,.887,0xefeada,M.MATTE)
  for(let s of [-1,1]){
   t.box(.442*s,.667,0,.053,.076,.814,onyx,M.METAL)
   for(let p of [-1,1])t.box(.437*s,.347,p*.373,.061,.694,.062,onyx,M.METAL)
   stacking(t.sub(.826*s,r.b(-.037,.037),s*pi/2+r.b(-.073,.073)),l,0x76716a,0x42423f)
   if(!l)continue
   const visitor=u>0&&(D===tableDs[0]||D===tableDs[2]&&s<0)||u<0&&D===tableDs[1]&&s>0
   if(visitor){
    const v=t.sub(s*.263,0,s*pi/2)
    cups(v,l,.221,.753,.113)
    v.pole(0,0,.754,.018,.107,porcelain,M.MATTE,.132,14)
    v.pole(0,0,.768,.01,.132,porcelain,M.MATTE,.131,14)
    croissant(v.sub(-.007,-.015,.207,.778),l,r,s<0)
    v.box(-.193,.758,0,.071,.005,.226,0xf2ebdc,M.FABRIC)
    v.box(-.193,.767,-.021,.012,.009,.159,silver,M.CHROME)
   }
  }
 }
}
export function cafe450(b,l){
 const f=redwood.frame(b)
 f.box(0,-.055,-9.052,9.481,.111,18.099,0xdca443,M.VINYL)
 f.box(-4.712,1.841,-9.051,.119,3.688,18.09,plaster,M.STUCCO)
 f.box(0,3.591,-9.051,9.486,.131,18.109,0xfcf2e1,M.STUCCO)
 f.box(0,3.742,-9.061,9.477,.193,18.091,plaster,M.STUCCO)
 f.box(0,3.313,-4.917,9.48,.429,.322,porcelain,M.STUCCO)
 for(let s of [-1,1])f.box(s*4.622,.064,-8.99,.142,.132,17.998,coffee,M.MAPLE)
 street(f,l)
 park(f,l)
 kitchen(f,l)
 serve(f,l)
 furniture(f,l)
 if(l)for(let x of pendants)for(let d of [1.651,4.596,7.806]){
  const q=f.sub(x,-d)
  if(d<7){
   q.pole(0,0,2.971,.581,.017,0x41413f,M.METAL)
   q.pole(0,0,2.842,.191,.139,0xd59830,M.METAL,.061,13)
   q.pole(0,0,2.832,.017,.123,0xffeabb,M.GLOW,.123,13)
  }else{
   q.box(0,3.504,0,1.461,.035,.596,silver,M.METAL)
   q.box(0,3.474,0,1.419,.026,.542,0xfff4de,M.GLOW)
  }
 }
}
