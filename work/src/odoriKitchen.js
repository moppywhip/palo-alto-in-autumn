// Odori. Stanford Roll and five pieces of chef's-choice sushi beside
// a California roll. Each piece has its own cut face and grain direction.
import {pi,TAU,abs,sin,cos,mix,tint,blend,rng} from './palette.js'
import {lathe,surface,gloss,herb} from './tableware.js'
import {crag,rocket} from './garnish.js'
import {platter} from './odoriWare.js'

export const fish=-61,rice=-60
const ivory=0xf6f0dc,kelp=0x23322a,wasabi=0x99b64c
const salmon=0xf88048,maguro=0xc53442,white=0xffe8c9,hamachi=0xe9ac8d
const rounded=(t,n)=>Math.sign(t)*Math.pow(abs(t),n)
function grains(f,l,n,r,point){
 if(l!==2)return
 for(let i=0;i<n;i++){
  const a=TAU*(i*.61803399+r.b(-.02,.02)),[x,y,z,tilt]=point(a,r())
  const q=f.sub(x,z,tilt,y)
  q.ball(0,0,0,r.b(1.624,2.369),r.pick([0xfff8e8,0xeaddc7,ivory,0xfff6dc]),gloss,
   r.b(.781,1.031),r.b(.862,1.291),5)
 }
}
// The direction of the cut follows the rice, including where the fish
// falls over the ends. Retain those coordinates through the mesh bake.
function netta(f,l,c,w,length,top,drop,thickness,phase){
 const n=[12,24,40][l],h=[7,15,25][l],q=phase*.731
 const first=f.b.vi
 surface(f,n,h,(u,t,j)=>{
  const a=u*TAU,d=2*t-1,s=rounded(cos(a),.61),end=j===0||j===h
  const x=w*s*(1-.135*d*d+.052*sin(8*t+q))+.96*sin(9*t+phase)
  const z=d*length*.5+1.73*s-.793*s*s+.61*cos(s*5+q)
  const rise=rounded(sin(a),.514)
  const fold=drop*(.318*d*d+.682*d**4)
  const y=top-fold-2.611*s*s+(rise*(end?.055:1)-1)*thickness*.5+.731*sin(s*3+phase+7*t)
  const edge=c===hamachi?blend(c,0xb23d46,.717*Math.max(0,-s)**4):c
  return [x,y,z,tint(edge,.93+.073*rise+.043*sin(q+6*t+s)),.923+.077*rise]
 },fish,true,true)
 const {v,vi}=f.b
 for(let k=first;k<vi;k++){
  const j=k*5,x=v[j]-f.x,z=v[j+2]-f.z
  v[j+3]=.001*(x*f.u+z*f.v+phase*5)
  v[j+4]=.001*(z*f.u-x*f.v+phase*11+.337*(v[j+1]-f.y))
 }
}

// The exposed end of a roll. The strip of nori separates the avocado
// and crab from the rice. Use the same cut in either orientation.
function filling(f,l,california,side,offset){
 const cuts=california?[
  [-4.61,3.29,6.64,7.24,0xede0c8],[2.36,-4.62,7.62,5.47,0xbcd45c],
  [-5.53,-4.31,4.61,5.37,0x78a339],[5.91,3.71,3.35,6.64,0xf69665]
 ]:[
  [-3.85,-3.61,7.61,9.018,0xe3b598],[3.85,6.351,6.786,5.993,0x9db94b],
  [-5.32,5.413,5.94,5.04,0xd1d963],[5.46,-3.136,5.61,6.893,0xf2dabe]
 ]
 const base=california?(x,y,d)=>[x,offset+d,y]:(x,y,d)=>[side*(offset+d),20+y,x]
 const dot=(x,y,d,a,b,c)=>{
  const [X,Y,Z]=base(x,y,d)
  if(california)f.ball(X,Y,Z,a,c,gloss,1.262,b,l?9:6)
  else f.ball(X,Y,Z,1.014,c,gloss,b,a,l?9:6)
 }
 dot(0,0,-.368,california?12.51:14.1,california?11.961:13.49,kelp)
 dot(0,0,.1,california?11.28:12.722,california?10.97:12.48,0xedd4ae)
 for(const [x,y,a,b,c]of cuts)dot(x,y,.904,a,b,c)
 if(l){
  for(let i=0;i<4;i++)dot(-6.42+i*1.5,california?3.1:-3.1,1.926,.53,3.156,i%2?0xfff6db:0xe68869)
  if(california)dot(-6.8,-4.3,1.958,1.139,4.327,0x425827)
 }
}
function uramaki(f,l,k){
 const r=rng(7381+k)
 const rings=[[-11.25,.03],[-11.27,11],[-11.13,16.86],[-9.12,19.2],[-6.2,19.7],
  [1.52,19.81],[8.36,19.51],[10.579,18.12],[11.21,12.561],[11.22,.14]]
 surface(f,[10,18,28][l],rings.length-1,(u,t,j)=>{
  const [x,d]=rings[j],a=u*TAU,w=1+.022*cos(a*3+k)+.014*sin(a*6+t*8)
  return [x,20+w*d*rounded(cos(a),.878),w*d*sin(a)*1.05,tint(ivory,r.b(.916,1.054))]
 },rice,true,true)
 for(const side of [-1,1])filling(f,l,false,side,11.181)
 grains(f,l,62,r,(a,t)=>[t*19-9.5,20+19.29*cos(a),20.31*sin(a),a*.35+t])
 netta(f,l,[salmon,maguro,white,salmon,maguro,white,salmon,maguro][k],11.49,48.2,
  45.86,22.768,6.821,k+.68)
}
function california(f,l,k){
 const r=rng(3578+k)
 lathe(f,[[.1,.62],[14,.593],[17.1,1.14],[18.32,4.273],[18.85,14.1],[18.48,23.44],
  [17.62,25.17],[13.13,25.88],[.12,25.883]],ivory,rice,[10,18,30][l],
  (a,d,y,c)=>[d*cos(a),y+.586*sin(a*2+k),d*sin(a),tint(c,r.b(.9,1.043))])
 filling(f,l,true,1,25.836)
 grains(f,l,61,r,(a,t)=>[18.44*cos(a),t*21+3,18.44*sin(a),a+1.422])
 if(l)for(let j=0;j<(l===2?34:9);j++){
  const a=r()*TAU,d=r.b(13.067,17.565)
  f.sub(d*cos(a),d*sin(a),r()*pi).ball(0,26.284,0,1.436,j%5?0xd79e50:kelp,gloss,.561,.83,5)
 }
}
function prawn(f,l){
 const shell=0xed7643,body=0xffebc9
 for(let i=0;i<5;i++){
  const q=f.sub(0,22-i*10.13,.024*sin(i))
  const h=30.526-1.51*(i-1.51)**2
  q.ball(0,h-3.73,0,16.871-i*1.411,body,gloss,5.727,10.911,l?14:8)
  for(let d of [-1,1]){
   const p=q.sub((7.451-i*.527)*d,-3.682,d*-.394)
   p.ball(0,h-.511,0,8.081-i*.624,shell,gloss,2.96,3.212,l?10:6)
   if(l)p.ball(-2.08*d,h+1.437,3.713,4.44,0xe7a374,gloss,.811,1.246,7)
  }
 }
 for(let k=-1;k<=1;k++){
  const p=f.sub(k*4.928,-30,k*.367)
  p.ball(0,10.973,0,4.239,tint(shell,1+k*.084),gloss,3.783,11.017,l?12:7)
  if(l)for(let d of [-1,1])p.pipe([d*.53,14.347,1],[d*2,14.084,-8],.557,0xffbe7c,gloss,.221,5)
 }
}
function nigiri(f,l,k){
 const r=rng(9253+k)
 lathe(f,[[.1,.441],[9,.443],[13,3.161],[14.2,11.69],[13.33,18.471],[10.71,21.683],[.1,22.68]],
  ivory,rice,[10,18,28][l],(a,d,y,c)=>[d*rounded(cos(a),.79),y,1.934*d*rounded(sin(a),.67),tint(c,r.b(.918,1.034))])
 grains(f,l,55,r,(a,t)=>[13.727*rounded(cos(a),.772),t*14.4+4,26.51*rounded(sin(a),.679),a+pi*.5])
 if(k===4)prawn(f,l)
 else netta(f,l,[maguro,hamachi,salmon,white][k],16.59,68.1+r.b(-2.54,2.14),29.494,14.642,9.14,k+.284)
}

function garnish(f,l){
 const r=rng(62119)
 // Layers of pickled ginger curl back over the preceding slice.
 for(let j=0;j<6;j++){
  const q=f.sub(r.b(-4.83,4.83),r.b(-4.79,4.79),j*2.314,j*2.42+3)
  const c=tint(0xffc1a2,r.b(.942,1.036))
  surface(q,l?11:5,l?12:5,(u,t)=>{
   const a=(t-.5)*pi*1.34,x=(u-.5)*(18+7*sin(t*pi))
   return [x+2.34*sin(6*t),8.42*(1-cos(a))+.062*x*x+1.61*sin(8*u+3*t),
    13.7*sin(a)+3*cos(6*u),tint(c,.919+.131*t)]
  },gloss,false)
 }
 const q=f.sub(3.491,29.872,.022)
 crag(q,0,7.741,0,11.141,7.471,10.721,wasabi,l,herb,.082)
 crag(q,.878,13.416,-.621,8.643,6.232,7.841,0xa3bf54,l,herb,.111)
 crag(q,-1.201,18.271,.711,4.744,3.01,4.614,0xb5cc63,l,herb,.123)
}

export function stanfordRoll(f,l){
 const q=platter(f,l,true)
 if(l)for(let i=0;i<3;i++)rocket(q.sub(-72+56*i,-6,-1.06-.18*i,1.42),63,17.63,15.744,5.63,0x458144,l,5)
 for(let j=0;j<8;j++){
  const x=-91.221+j*23.692,z=10+12*sin(j*.811)
  uramaki(q.sub(x,z,.339*cos(j*.811)+.128),l,j)
 }
 garnish(q.sub(109.8,-19.983,.037),l)
}
export function sushiDinner(f,l){
 const q=platter(f,l,false)
 // Serrated shiso leaves lean back from the pickled ginger.
 for(let s of [-1,1])rocket(q.sub(103,-52,-pi*.5+s*.49,2.5),29.5,11.6,43.4,3.79,s<0?0x557f2b:0x396e38,l,6)
 for(let j=0;j<5;j++)nigiri(q.sub(-96+j*40.892,-34.427+1.54*sin(j*2.72),-.12+.073*sin(j)),l,j)
 garnish(q.sub(104.131,-51.668,-.04),l)
 for(let j=0;j<6;j++)california(q.sub(-100.535+40.641*j,39.463+1.913*cos(j),j*.413),l,j)
}
