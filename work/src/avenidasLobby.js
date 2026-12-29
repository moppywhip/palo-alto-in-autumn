import {pi,sin,cos,M,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {glazing,entry} from './display.js'
import {cups} from './laneDetails.js'
import {pots} from './garden.js'
import {foyer,center,beams,pylons} from './avenidasPlan.js'

const plaster=0xefe8d9,blush=0xd6b697,linoleum=0x635f54,oak=0xbd8a59,walnut=0x774427,
 metal=0x352e27,bronze=0xad835a,paint=0xf6efe1,plum=0x53296c,pale=0xe6dfd4,lime=0x556837

// The curved stroke is the walking figure on the fascia of the desk.
function insignia(){
 return pic('avenidas-reception',375,86,g=>{
  g.fillStyle='#fff'
  g.beginPath();g.arc(48,14,9,0,2*pi);g.fill()
  g.beginPath();g.moveTo(2,51);g.bezierCurveTo(23,18,46,21,80,39)
  g.bezierCurveTo(43,31,40,51,58,79);g.lineTo(32,59);g.lineTo(11,77)
  g.quadraticCurveTo(48,27,2,51);g.fill()
  textFit(g,'Avenidas',220,46,281,53,'Sans',610,'#fff',1)
 })
}
export function standards(f,l){
 if(!l)return
 // The two purple feather flags stand on the street side of the piers.
 const flag=pic('avenidas-vertical',82,301,(g,w,h)=>{
  g.fillStyle='#49265d';g.fillRect(0,0,w,h)
  g.translate(w*.5,h*.5);g.rotate(-pi/2)
  textFit(g,'Avenidas',-12,1,226,38,'Sans',613,'#fff',1)
 })
 for(let s of [-1,1]){
  const q=f.sub(7.933+s*1.985,.093,.562*s)
  q.pole(0,0,.158,.065,.217,metal,M.METAL,.169,10)
  q.pole(0,0,.205,2.519,.014,metal,M.METAL)
  q.pipe([0,2.717,0],[.158,2.974,0],.014,metal,M.METAL)
  q.pipe([.158,2.974,0],[.424,3.112,0],.014,metal,M.METAL)
  q.front(.22,1.746,0,.431,1.966,paper,M.SIGN,flag)
  q.b.tri(q.p(0,2.712,0),q.p(.424,2.712,0),q.p(.424,3.118,0),plum,M.FABRIC)
  q.b.tri(q.p(0,2.712,0),q.p(.424,3.118,0),q.p(.151,2.972,0),plum,M.FABRIC)
  q.b.tri(q.p(0,.778,0),q.p(.424,.778,0),q.p(.012,.612,0),plum,M.FABRIC)
 }
}
function portico(f,l){
 const W=center.opening*.5,d=center.offset
 f.box(-.485,3.311,-.051,13.694,.779,.151,plaster,M.STUCCO)
 for(let [a,b] of [[-7.332,-5.535],[-2.427,-1.544],[1.544,2.399],[5.51,6.362]]){
  f.box((a+b)/2,1.466,-.026,b-a,2.957,.162,plaster,M.STUCCO)
  f.box((a+b)/2,.053,-.08,b-a,.106,.092,metal,M.PLANK)
 }
 const w=3.112
 for(let x of [-3.981,3.954]){
  const q=f.sub(x,0)
  q.box(0,.438,-.036,w,.911,.184,0x955735,M.BRICK)
  q.box(0,.897,-.029,w+.057,.072,.259,0xac7955,M.TILE)
  glazing(q,0,w,.928,2.925,3,metal,l,-.066,2.156,.059,.382)
  q.box(0,.488,-.177,w,.867,.122,oak,M.MAPLE)
  if(l)for(let i=-3;i<=3;i++)q.box(i*.427,.506,-.231,.017,.839,.024,walnut,M.MAPLE)
 }
 for(let s of [-1,1]){
  glazing(f,s*(1.544+W)*.5,1.544-W,.083,2.925,1,metal,l,-.081,2.404,.055,.4)
  const q=f.sub(s*W,-(d+.068)/2,s*pi/2)
  glazing(q,0,d-.068,.077,2.423,1,metal,l,0,0,.048,.37)
  f.box(s*1.278,.087,-.077,1.544-W,.153,.117,metal,M.METAL)
  if(l)f.box(s*1.279,1.275,-.025,.559,.063,.039,silver,M.METAL)
 }
 const header=f.sub(0,-d)
 glazing(header,0,2*W,2.425,2.925,1,metal,l)
 f.box(0,2.911,-.241,1.988,.113,.481,metal,M.METAL)
 for(let s of [-1,1])f.box(s*W,2.708,-.255,.073,.401,.458,metal,M.METAL)
 center.entrance(f.b,l,null)
 f.flat(0,.007,-.173,2.116,.753,0xb09573,M.TILE)
 f.flat(0,.011,-1.343,2.536,1.493,0x464342,M.FABRIC)
 if(!l)return
 sign(header,0,2.676,.068,.491,.192,'450',paper,'Sans',611,9)
 sign(f,1.255,1.601,-.021,.438,.124,insignia())
 for(let s of [-1,1]){
  const u=s*1.944
  f.box(u,1.223,.031,.217,.317,.111,metal,M.METAL)
  f.disk(u,1.258,.091,.061,.061,0x567b9d,M.METAL,12)
  f.disk(u,1.258,.098,.036,.036,paper,M.METAL,10)
  f.box(u,1.135,.102,.129,.016,.011,silver,M.CHROME)
 }
 f.box(0,2.594,-.584,.352,.111,.134,metal,M.METAL)
 sign(f.sub(0,-.689,pi),0,2.594,.025,.324,.086,'EXIT',0x60ed81,'Sans',678,3,true)
}

// Moulded stacking chairs are graphite in the cafe and white under
// the community table. The back flexes forward at both ends.
export function stacking(q,l,color=0x555453,legs=0x393738){
 q.box(0,.447,0,.448,.052,.429,color,M.MATTE)
 if(l<1){q.box(0,.229,0,.363,.422,.321,legs,M.METAL);return}
 for(let s of [-1,1]){
  q.pipe([s*.213,0,.206],[s*.19,.429,.165],.014,legs,M.METAL)
  q.pipe([s*.217,0,-.231],[s*.189,.627,-.191],.015,legs,M.METAL)
  q.pipe([s*.194,.402,-.201],[s*.188,.405,.175],.017,legs,M.METAL)
 }
 let n=l===2?9:4
 const p=(i,top)=>{
  const u=2*i/n-1
  return q.p(u*(top?.222:.194),top?.841-.062*u**6:.535+.043*u*u,-.187-(top?.073:.017)+.068*u*u)
 }
 for(let i=0;i<n;i++){
  q.b.quad(p(i,false),p(i+1,false),p(i+1,true),p(i,true),color,M.MATTE)
  if(l===2)q.pipe([-.222+.444*i/n,.841-.062*(2*i/n-1)**6,-.26+.068*(2*i/n-1)**2],
   [-.222+.444*(i+1)/n,.841-.062*(2*(i+1)/n-1)**6,-.26+.068*(2*(i+1)/n-1)**2],.008,color,M.MATTE,.008,4)
 }
}
function reader(f,l){
 // Two low tub chairs and a tapered padded rail.
 f.pole(0,0,.183,.277,.307,0x91887f,M.FABRIC,.369,14)
 for(let u of [-.225,.225])for(let z of [-.216,.216])
  f.pipe([u,0,z],[u*.798,.23,z*.767],.021,oak,M.MAPLE,.033,6)
 if(!l)return
 f.pole(0,0,.406,.068,.319,0xada491,M.FABRIC,.334,13)
 const n=l===2?17:9
 const rim=(i,up,r)=>f.p(r*sin(i),up?.786+cos(i)*.061:.343,-r*cos(i))
 for(let j=0;j<n;j++){
  const a=(j/n-.5)*3.728,b=((j+1)/n-.5)*3.728
  f.b.quad(rim(a,0,.342),rim(b,0,.342),rim(b,1,.411),rim(a,1,.411),0x9f938a,M.FABRIC)
  f.b.quad(rim(a,1,.411),rim(b,1,.411),rim(b,1,.337),rim(a,1,.337),0xb9aa9a,M.FABRIC)
  f.b.quad(rim(a,1,.337),rim(b,1,.337),rim(b,0,.306),rim(a,0,.306),0xa39587,M.FABRIC)
 }
}
function roundTable(q,l,h=.696,r=.473){
 q.pole(0,0,0,.033,.305,metal,M.METAL,.263,12)
 q.pole(0,0,.023,h-.069,.045,iron,M.METAL)
 q.pole(0,0,h-.052,.052,r,oak,M.MAPLE,r,l===2?26:10)
}
function wait(f,l){
 reader(f.sub(-4.112,-1.86,-pi/2),l)
 reader(f.sub(-2.903,-1.868,pi/2),l)
 roundTable(f.sub(-3.551,-2.529),l,.471,.361)
 for(let s of [-1,1])reader(f.sub(3.746+s*.812,-2.534,s*1.995),l)
 roundTable(f.sub(3.742,-2.013),l,.528,.471)
 pots(f,5.794,-3.559,rng(41471),l,1.524,0,0)
 if(!l)return
 cups(f,l,-3.421,.477,-2.608)
 cups(f,l,3.646,.531,-2.074)
 f.box(5.986,.541,-5.359,.571,1.068,1.79,walnut,M.MAPLE)
 f.box(5.96,1.099,-5.36,.633,.056,1.871,pale,M.STONE)
 const p=f.sub(6.219,-5.243,pi/2)
 p.box(0,1.982,0,1.954,1.161,.087,metal,M.METAL)
 const board=pic('Avenidas programs',429,235,(g,w,h)=>{
  g.fillStyle='#506345';g.fillRect(0,0,w,h)
  g.fillStyle='#c6de89';g.beginPath();g.arc(398,-34,206,0,2*pi);g.fill()
  textFit(g,'Avenidas',337,43,136,32,'Sans',591,'#383638')
  textFit(g,'Welcome',146,124,219,47,'Serif',525)
  textFit(g,'450 BRYANT STREET',148,173,233,13,'Sans',577,'#fff',3)
 })
 sign(p,0,1.982,.051,1.89,1.089,board,paper,'Sans',640,1,true)
}

function reception(f,l){
 const q=f.sub(-2.098,-5.818)
 // Round ends on the walnut credenza, with a lower accessible section.
 const half=1.387,r=.732
 q.box(0,.515,0,2*half,.982,r*2,0x756651,M.MAPLE)
 q.box(0,.08,0,2*half,.16,r*2,0x362217,M.PLANK)
 q.box(0,.878,0,2*half,.049,r*2+.071,oak,M.MAPLE)
 for(let s of [-1,1]){
  const X=s*half
  q.pole(X,0,.044,.833,r,walnut,M.MAPLE,r,l===2?30:15)
  q.pole(X,0,.842,.064,r+.034,0xb87541,M.MAPLE,r+.034,25)
  q.pole(X,0,.018,.077,r+.009,metal,M.METAL,r+.009,15)
 }
 q.box(0,1.005,.54,3.015,.211,.46,0x848378,M.METAL)
 q.box(0,1.136,.559,3.124,.06,.528,walnut,M.MAPLE)
 q.box(0,.537,.736,3.026,.814,.069,0x8e877d,M.METAL)
 for(let y of [.358,.847])q.box(0,y,.778,3.047,.03,.018,0xb68b58,M.MAPLE)
 q.box(0,.749,-.176,3.784,.058,.735,0x824e2f,M.MAPLE)
 if(!l)return
 sign(q,-.892,.692,.785,.913,.214,insignia())
 for(let i of [-1,1]){
  let m=q.sub(i*.845,.147,i*.134)
  m.box(0,.915,.016,.046,.318,.045,metal,M.METAL)
  m.box(0,1.164,.021,.537,.324,.063,iron,M.METAL)
  m.box(0,1.163,.065,.32,.214,.071,metal,M.METAL)
  const monitor=m.sub(0,-.016,pi)
  monitor.front(0,1.168,.002,.501,.287,0x244554,M.MATTE)
  monitor.front(-.056,1.169,.003,.359,.212,0x83959c,M.MATTE)
  if(l===2)for(let j=0;j<11;j++){
   monitor.front(-.063,1.089+j*.016,.004,.301-(j%3)*.017,.009,0x344e55,M.MATTE)
  }
  q.box(i*1.681,.929,.439,.371,.054,.251,paper,M.MATTE)
  for(let j=0;j<4;j++)q.box(i*1.671,.956,.381+j*.03,.211,.003,.01,0x634a39,M.MATTE)
 }
 // The clock and translucent office panels behind the welcome desk.
 const back=f.sub(-2.449,-7.922)
 back.box(0,1.858,-.082,5.484,3.756,.163,blush,M.EGGSHELL)
 back.box(0,.515,.046,5.441,1.042,.114,0x9b6a44,M.MAPLE)
 for(let x of [-1.449,.126,1.697]){
  const t=back.sub(x,.114)
  t.box(0,1.873,0,1.513,1.711,.085,metal,M.PLANK)
  for(let s of [-1,1]){
   t.box(s*.358,1.879,.046,.662,1.551,.04,s<0?0xa79d85:0xb4b0a2,M.FABRIC)
   t.box(s*.358,1.256,.074,.644,.022,.033,0x888274,M.METAL)
  }
  if(l===2){
   t.box(0,.904,.208,1.511,.078,.423,0x9f6c3d,M.MAPLE)
   for(let s of [-1,1])t.box(.37*s,.409,.174,.715,.753,.181,0x8f532e,M.MAPLE)
  }
 }
 back.disk(.13,2.417,.242,.216,.216,metal,M.METAL,23)
 back.disk(.13,2.417,.251,.191,.191,0xeeeadc,M.EGGSHELL,23)
 for(let j=0;j<12;j++)back.disk(.13+.167*cos(pi*j/6),2.417+.167*sin(pi*j/6),.265,.009,.009,metal,M.METAL,6)
 back.beam([.13,2.417,.275],[.181,2.319,.275],.008,.012,metal,M.METAL)
 back.beam([.13,2.417,.278],[.263,2.493,.278],.008,.012,metal,M.METAL)
 stacking(f.sub(-2.702,-6.881,.061),l,iron)
}

function commons(f,l){
 // The long table and pendant tubes beyond the reception area.
 const t=f.sub(4.088,-8.994)
 t.box(0,.723,0,4.596,.067,1.048,0xddb27d,M.MAPLE)
 for(let s of [-1,1])for(let x of [-1.992,0,1.992])t.box(x,.341,s*.377,.076,.682,.076,walnut,M.MAPLE)
 for(let i=0;i<6;i++){
  const u=(i-2.5)*.666
  for(let s of [-1,1])stacking(t.sub(u,.753*s,s>0?pi:0),l,pale,0x48443c)
  if(!l)continue
  const q=t.sub(u,.05,.021*i)
  q.box(0,.766,0,.286,.02,.366,0xdccca9,M.FABRIC)
  q.box(0,.779,0,.277,.01,.363,0xf5f1e3,M.FABRIC)
  q.box(.016,.786,-.115,.196,.003,.053,i%2?0x633a6d:lime,M.FABRIC)
  if(l===2)for(let j=0;j<8;j++)q.box(.013,.787,-.053+.024*j,.2,.004,.005,0x535052,M.MATTE)
 }
 if(!l)return
 t.box(-.54,3.338,0,5.313,.127,5.449,0x593521,M.PLANK)
 const n=l===2?74:18
 for(let i=0;i<n;i++)t.box(-.537,3.258,5.369*((i+.5)/n-.5),5.296,.053,4.367/n,0x805237,M.MAPLE)
 for(let x of [-1.64,0,1.64]){
  t.pole(x,0,2.683,.581,.012,bronze,M.METAL)
  t.pole(x,0,2.308,.411,.096,0xffecbb,M.GLOW,.096,13)
  t.pole(x,0,2.297,.026,.101,bronze,M.METAL,.101,13)
 }
 // Wall of notices on a pinboard to the right of the reading table.
 t.box(0,1.642,-2.622,3.71,1.652,.137,walnut,M.MAPLE)
 t.front(0,1.642,-2.544,3.521,1.493,0x8d6349,M.FABRIC)
 const notices=['Art','Avenidas','Wellness','Dance','450 Bryant','Classes']
 const R=rng(42718)
 for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
  if(R()<.269)continue
  const x=i*.369+R.b(-.04,.04),y=1.179+.444*j+R.b(-.058,.058)
  t.box(x,y,-2.537,.291,.389,.012,R.pick([0xece4dc,0xe4d68e,0xc1d2d8,0xdfbeb3]),M.FABRIC)
  t.disk(x,y+.175,-2.522,.011,.011,metal,M.METAL,5)
  if(l===2){
   sign(t,x,y+.098,-2.525,.219,.038,R.pick(notices),metal,'Sans',657,1)
   for(let k=0;k<6;k++)t.box(x,y+.033-.028*k,-2.528,R.b(.163,.237),.007,.005,metal,M.PLANK)
  }
 }
}
function steps(f,l){
 const q=f.sub(-6.228,-1.303)
 q.box(-.876,1.823,-4.389,.147,3.661,11.473,plaster,M.STUCCO)
 q.box(0,1.835,-7.184,2.301,3.721,5.894,plaster,M.STUCCO)
 for(let i=0;i<14;i++){
  const d=-i*.291,y=.17*(i+1)
  q.box(0,y*.5,d,1.707,y,.296,0xb39975,M.TRAVERTINE)
  if(l)q.box(0,y+.009,d+.119,1.694,.018,.069,0x70563b,M.METAL)
 }
 const t=q.sub(.926,0)
 t.box(0,.397,.217,.201,.794,1.027,plaster,M.STUCCO)
 t.box(0,1.885,-7.61,.196,3.791,6.937,plaster,M.STUCCO)
 t.b.quad(t.p(.098,0,.241),t.p(.098,0,-4.161),t.p(.098,3.397,-4.161),t.p(.098,.812,.241),plaster,M.STUCCO)
 t.beam([0,.824,.219],[0,3.406,-4.19],.196,.087,0xffedcf,M.EGGSHELL)
 t.pipe([-.159,.94,.152],[-.159,3.464,-4.19],.028,bronze,M.METAL)
 t.box(0,.41,.943,.196,.826,.462,plaster,M.STUCCO)
 if(l)t.box(.107,.062,-3.496,.041,.126,9.155,metal,M.PLANK)
}

export function lobby(b,l){
 const f=foyer(b)
 f.box(-.485,-.058,-5.889,13.694,.117,11.797,linoleum,M.FABRIC)
 f.box(-.485,3.684,-5.889,13.694,.154,11.819,paint,M.STUCCO)
 f.box(-.485,1.805,-11.738,13.694,3.62,.139,plaster,M.STUCCO)
 for(let x of [-7.294,6.289]){
  f.box(x,1.817,-5.891,.124,3.649,11.782,blush,M.EGGSHELL)
  f.box(x,.061,-5.887,.196,.122,11.78,metal,M.PLANK)
 }
 portico(f,l)
 // Beams pass from the arcade into the reception room.
 for(let u of pylons){
  f.box(u,1.744,-5.194,.387,3.567,.392,blush,M.EGGSHELL)
  f.box(u,3.269,-5.194,.396,.656,.398,paint,M.EGGSHELL)
  f.box(u,.069,-5.194,.419,.138,.425,metal,M.PLANK)
  f.box(u,3.418,-5.849,.396,.371,11.681,paint,M.EGGSHELL)
 }
 for(let D of [5.194,7.752])f.box(-.471,3.427,-D,13.599,.359,.38,paint,M.EGGSHELL)
 steps(f,l)
 reception(f,l)
 wait(f,l)
 commons(f,l)
 const rear=f.sub(.935,-11.597)
 entry(rear,0,.004,1.441,2.683,metal,l,'',false,2.275,0)
 rear.front(0,1.37,-.062,1.412,2.588,0x594737,M.PLANK)
 if(l)for(let D of beams.slice(0,2))for(let u of [-2.02,2.147,5.395]){
  const q=f.sub(u,-D)
  q.pole(0,0,3.556,.053,.16,metal,M.METAL,.16,11)
  q.pole(0,0,3.079,.488,.009,bronze,M.METAL)
  q.pole(0,0,2.936,.172,.181,0xffedbd,M.GLOW,.427,23)
  q.pole(0,0,3.108,.026,.437,silver,M.METAL,.437,23)
  q.pole(0,0,2.895,.053,.044,bronze,M.METAL,.043,9)
 }
}
