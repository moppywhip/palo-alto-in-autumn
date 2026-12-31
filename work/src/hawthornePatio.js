// Aerial outline of the central patio at 275. The long swim lane
// and small square spa sit on opposite sides of a narrow coping path.
import {Frame} from './mesh.js'
import {pi,rng,M} from './palette.js'
import {bush,pots} from './garden.js'
import {clippedBed} from './understory.js'
import {treeFern} from './sitePlants.js'
import {chair} from './props.js'
import {lounge,swimLane} from './swimLane.js'
import {pine,paint,sage,trim,iron,siding,pane} from './hawthorneWings.js'
import {pavementWord} from './macArthurPaving.js'

const deck=.182,tile=0x2e747a,stone=0xbaad99,slate=0x73685f
const water=b=>new Frame(b,125.498,-485.105,pi/2)
const length=11.912,width=5.681
const rails=[[-1,-1],[1,1]]
const seats=[
 [117.081,-489.581,-1.769],[117.559,-487.914,-1.516],[117.806,-483.992,-1.361],
 [133.934,-494.03,2.764],[134.189,-492.325,2.012],[134.734,-490.613,1.893]]
const table=[117.65,-475.67]
const rect=(x,z,w,d)=>[x-w/2,z-d/2,x+w/2,z-d/2,x+w/2,z+d/2,x-w/2,z+d/2]
const spaX=132.341,spaZ=-475.736
const corner=[113.703,-498.872,120.43,-498.872,120.43,-496.457,
 123.126,-496.457,123.126,-498.872,136.08,-498.872,136.08,-471.139,113.703,-471.139]

function shed(q,w,d,eave,ridge,l,high){
 const h=eave-.136
 q.box(0,h*.5,0,w,h,d,paint,siding,15)
 for(let s of [-1,1]){
  const a=q.sub(0,d*s*.5,s<0?pi:0)
  const p=(x,y,z)=>a.p(x,y,z)
  q.b.tri(p(-w/2,h,0),p(w/2,h,0),p(0,ridge-.087,0),sage,siding,[-a.v,0,a.u])
  const door=high
  if(door){
   a.box(0,1.295,.046,2.669,2.332,.107,trim,M.METAL)
   for(const k of [-.52,.52]){
    a.front(k,1.282,.109,.95,2.067,0x665b42,M.WINDOW)
    if(l)a.box(k*.257,1.113,.161,.052,.426,.063,0xa59970,M.METAL)
   }
   if(l){
    a.front(0,2.947,.054,w-.882,.834,pine,M.METAL)
    for(const i of [-1,0,1])a.front((w-.862)/3*i,2.942,.065,(w-.872)/3-.066,.739,0x697168,M.WINDOW)
   }
  }else{
   const r=rng(s*136+8549)
   pane(a.sub(-.395,.006,0,.767),3.998,2.067,l,r)
  }
  const top=q.sub(0,0,s<0?pi:0)
  const u=w/2+.348,v=d/2+.33
  q.b.quad(top.p(0,ridge,v),top.p(u,eave,v),top.p(u,eave,-v),top.p(0,ridge,-v),slate,M.ROOF)
  q.b.quad(top.p(0,ridge-.135,-v),top.p(u,eave-.135,-v),top.p(u,eave-.135,v),top.p(0,ridge-.135,v),sage,M.PLANK)
  top.box(u,eave-.094,0,.096,.194,d+.68,trim,M.PLANK)
  for(let i of [-1,1])top.beam([0,ridge-.081,i*v],[u,eave-.102,i*v],.176,.113,trim,M.PLANK)
 }
 if(l){
  q.box(0,ridge+.027,0,.164,.123,d+.721,slate,M.METAL)
  if(high)for(let s of [-1,1])q.box(s*(w*.5-.042),1.764,d/2+.165,.129,3.429,.176,pine,M.PLANK)
 }
}

export function clubDraw(b,_,l){
 const q=new Frame(b)
 shed(q.sub(125.653,-465.259),3.809,10.915,3.321,4.047,l,true)
 for(const s of [-1,1]){
  const x=125.735+5.502*s
  shed(q.sub(x,-465.448),7.177,7.058,3.833,s<0?5.82:5.51,l,false)
  const p=q.sub(x+3.59*s,-465.48,-s*pi/2)
  const r=rng(17888+s)
  pane(p.sub(-1.39,0,0,.926),2.581,1.68,l,r)
  pane(p.sub(1.463,0,0,.926),2.688,1.68,l,r)
  if(l===2)for(const v of [-2.939,2.939]){
   p.pole(v,.124,.133,3.568,.054,trim,M.METAL)
   p.pipe([v,.218,.124],[v,.132,.312],.061,trim,M.METAL)
  }
 }
 q.box(125.724,.144,-465.519,18.734,.187,7.351,stone,M.AGGREGATE,31)
}
export function clubWalls(g){
 const f=new Frame(null)
 g.rect(f,125.654,-465.202,3.9,10.995,.043)
 g.rect(f,125.741,-465.51,18.316,7.213,.039)
}
function spa(f,l){
 f.flat(0,.177,0,2.843,2.843,0x38bcbc,M.MILLPOND)
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,pi*i/2)
  q.box(.14,.197,1.446,2.888,.185,.296,0xdeceb5,M.TRAVERTINE,31)
  q.box(.124,.192,1.304,2.863,.068,.031,tile,M.GLAZE,31)
  if(l){
   for(let j=-6;j<6;j++)q.box(j*.207,.18,1.282,.185,.051,.026,0x5ba2a6,M.GLAZE,15)
  }
 }
 f.pole(1.304,-.853,.189,1.052,.038,0xb6bdad,M.CHROME)
 f.pole(.24,-.853,.161,.345,.038,0xb6bdad,M.CHROME)
 f.pipe([1.312,1.224,-.855],[.249,.45,-.855],.039,0xb6bdad,M.CHROME)
}

function poolDraw(b,l){
 const q=water(b),f=new Frame(b)
 swimLane(q,l,length,width,rails,1.562)
 spa(f.sub(spaX,spaZ),l)
 for(const [x,z,a]of seats)lounge(f.sub(x,z,a,deck),l,0xe2dac4,pine)
 const n=f.sub(...table,0,deck)
 n.pole(0,0,.013,.067,.338,iron,M.METAL,.243,9)
 n.pole(0,0,0,.721,.069,iron,M.METAL,.057,7)
 n.box(0,.753,0,2.395,.084,1.154,0xd3c7ac,M.PLANK)
 if(l){
  for(const s of [-1,1]){
   for(const t of [-1,1])chair(n.sub(.632*s,1.057*t,t===1?pi:0),l,0xc9bc94,pine)
   const k=q.sub(4.52*s,-width/2-.303,pi)
   k.flat(0,.188,0,.523,.23,0xe7e6d7,M.TILE)
   pavementWord(k,s>0?'3 FT':'8 FT',.377,.145,.193,0x393c39)
  }
  const ring=f.sub(114.232,-480.601,-pi/2,deck)
  ring.pole(0,0,0,1.23,.041,pine,M.METAL)
  for(let j=0;j<20;j++){
   const p=i=>[Math.cos(i*pi/10)*.334,1.032+Math.sin(i*pi/10)*.334,.119]
   ring.pipe(p(j),p(j+1),.072,j%5?0xca6635:0xe6dec7,M.FABRIC,.072,7)
  }
 }
}

const gates=[
 [113.715,-493.662,9.952],[113.715,-480.164,12.447],[136.151,-491.882,11.887],
 [136.151,-478.426,8.174]]
export function patioDraw(b,_,l){
 b.poly([corner,rect(125.498,-485.105,width,length),rect(spaX,spaZ,2.844,2.844)],deck,stone,M.AGGREGATE)
 poolDraw(b,l)
 const f=new Frame(b)
 for(const [x,z,d]of gates){
  const q=f.sub(x,z,pi/2)
  q.box(0,1.148,0,d,.061,.062,trim,M.METAL)
  q.box(0,.309,0,d,.049,.054,pine,M.METAL)
  clippedBed(q,0,x<120?.557:-.618,d,.928,0x41552d,l,.674,2723)
  const n=Math.ceil(d/2.443)
  for(let i=0;i<=n;i++)q.box((i/n-.5)*d,.711,0,.096,1.148,.098,pine,M.METAL,31)
  if(l)for(let i=0;i<d/.132;i++)q.box(i*.132-d/2,.733,0,.022,.817,.026,iron,M.IRON,13)
 }
 for(let [x,z]of [[114.369,-473.841],[120.851,-496.942],[136.961,-473.444]]){
  treeFern(f.sub(x,z,0,deck),l,x*721)
 }
 for(let [x,z,w]of [[117.921,-470.04,5.411],[130.881,-470.097,5.799],[118.712,-460.926,6.316],[131.997,-460.573,5.628]]){
  const r=rng(x*189)
  const p=f.sub(x,z)
  p.box(0,.218,0,w,.231,1.126,tile,M.METAL,31)
  p.flat(0,.337,0,w-.084,1.017,0x513929,M.SOIL)
  const n=Math.ceil(w/.65)
  for(let i=0;i<n;i++)bush(p,((i+.5)/n-.5)*w,.533,0,.438,r.b(.442,.874),0x657c32,r,l,i%2?0:0xedc683)
 }
 if(l===2)for(let [x,z]of [[123.284,-471.759],[128.045,-471.871],[128.225,-459.555],[123.339,-459.572]]){
  pots(f,x,z,rng(z*42),l,1.241,0xc03234,deck)
 }
}

export function patioWalls(g){
 const q=new Frame(null)
 g.rect(q,125.498,-485.105,width+.29,length+.29,.051)
 for(const [a,b]of rails)g.rect(water(null),a*(length*.5-.97),b*(width*.5+.419),.692,.137,.058)
 g.rect(q,spaX,spaZ,3.19,3.19,.044)
 g.rect(q,...table,2.64,2.677,.045)
 for(let [x,z,a]of seats)g.rect(new Frame(null,x,z,a),0,0,.714,2.036,.047)
 for(const [x,z,d]of gates)g.rect(q,x,z,.157,d,.062)
 for(const [x,z]of [[118.138,-470.048],[130.897,-470.091],[118.776,-460.878],[131.791,-460.592]]){
  g.rect(q,x,z,5.815,1.119,.063)
 }
 g.post(q,114.244,-480.598,.223)
}
