import {Frame} from './mesh.js'
import {pi,cos,sin,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,pane,door,shade} from './millwork.js'
import {bush} from './garden.js'
import {gild,sash} from './laneDetails.js'

import {ribbon} from './laneGlass.js'

import {gable} from './lanePerry.js'
const chalk=0xefe7d8,charcoal=0x626259,burgundy=0x834d45,wood=0x8c7254,cacao=0x584434,drift=0x6c6864,brick=0x995943,bronzed=0x43392f
function sash426(q,l,w=1.528,y=1.124,blinds=false){
 q.box(0,y+.711,.057,w+.147,1.626,.092,chalk,M.PLANK)
 pane(q,0,w,y,y+1.473,2,chalk,23,l,.121,y+.754,.036)
 if(blinds)q.front(0,y+.774,.126,w-.052,1.397,0xc8c3bb,M.BLINDS)
 if(l)for(let j of [1,3])q.box(0,y+j*.362,.163,w-.022,.031,.043,chalk,M.PLANK)
 q.box(0,y-.063,.131,w+.215,.079,.216,chalk,M.PLANK)
}
function hipSmall(q,w,d,y,H,c){
 const a=w*.5,b=d*.5
 const u=q.p(-a,y,b),v=q.p(a,y,b),U=q.p(-a,y,-b),V=q.p(a,y,-b),p=q.p(0,H,0)
 q.b.tri(u,v,p,c,M.ROOF)
 q.b.tri(v,V,p,c,M.ROOF)
 q.b.tri(V,U,p,c,M.ROOF)
 q.b.tri(U,u,p,c,M.ROOF)
 q.box(0,y-.044,0,w,.174,d,chalk,M.PLANK)
}
function gate(q,l){
 q.box(0,.826,0,1.617,1.357,.104,0x827c75,M.PLANK)
 for(let i=-5;i<=5;i++)q.box(i*.144,.829,.062,.109,1.389,.081,chalk,M.PLANK)
 if(l)q.box(.561,1.214,.139,.176,.079,.069,cacao,M.METAL)
}
function grayFlats(b,r,l){
 let q=new Frame(b,329.663,-82.184,-pi/2)
 q.box(0,3.536,-6.804,9.975,6.966,13.561,charcoal,M.STUCCO)
 q.box(0,6.991,-6.791,10.117,.152,13.673,tint(charcoal,1.127),M.STONE)
 q.box(0,6.972,-6.826,9.776,.235,13.362,drift,M.GRAVEL)
 let v=q.sub(0,.008)
 for(let s of [-1,1]){
  sash426(v.sub(3.665*s,0),l,1.563,1.133,s===1)
  sash426(v.sub(3.687*s,0),l,1.535,4.305,s===1)
 }
 door(v,0,.097,1.623,2.54,iron,l,'',true,23,false,.522)
 v.box(0,2.736,.571,2.201,.394,1.176,tint(charcoal,.864),M.STUCCO)
 v.box(0,2.941,.562,2.242,.061,1.182,drift,M.METAL)
 sign(v,0,2.742,1.162,.529,.213,'426',chalk,'Sans',643,5)
 gate(v.sub(0,.521),l)
 v.flat(0,.15,1.438,1.87,2.569,0x817d74,M.CONCRETE)
 let g=q.sub(-5.998,-4.214)
 g.box(0,3.474,-3.686,3.785,6.807,7.777,burgundy,M.SHAKE)
 g.box(0,6.887,-3.677,3.914,.201,7.964,chalk,M.PLANK)
 for(let x of [-.712,.785])sash426(g.sub(x,.264),l,.912,4.393)
 for(let j=0;j<3;j++)sash426(g.sub(-1.881,-1.442-j*2.243,pi/2),l,1.214,4.259)
 let front=q.sub(-6.117,-2.04)
 front.box(0,1.423,-2.063,2.337,2.69,8.04,chalk,M.CLAP)
 hipSmall(front.sub(0,.018),2.916,4.465,2.772,3.453,drift)
 ribbon(front.sub(0,2.061),l,2.069,.882,2.594,3,chalk,0x9c9892,.295)
 ribbon(front.sub(-1.211,.044,pi/2),l,3.721,.884,2.501,4,chalk,0x9c9892,.29)
 let R=rng(426)
 front.box(0,.221,2.623,2.417,.164,.914,0x78503d,M.SOIL)
 for(let i=0;i<4;i++)bush(front,i*.636-.954,.21,2.643,.587,R.b(.812,1.119),0x43592d,R,l)
 for(let s of [-1,1]){
  let a=q.sub(s*5.018,-6.842,-s*pi/2)
  for(let j=0;j<4;j++)sash426(a.sub(j*3.077-4.624,.023),l,1.19,4.299,true)
 }
 let k=new Frame(b,311.491,-84.998)
 k.box(0,1.431,0,5.681,2.661,4.32,charcoal,M.STUCCO)
 hipSmall(k,5.998,4.496,2.748,3.315,drift)
 for(let s of [-1,1])sash426(k.sub(s*1.224,2.189),l,1.156,1.046,true)
 k.box(4.519,1.428,1.342,3.44,2.672,5.245,charcoal,M.STUCCO)
 k.box(4.531,2.796,1.328,3.556,.171,5.36,drift,M.ROOF)
 let p=q.sub(0,-13.644,pi)
 for(let i=-1;i<=1;i++){
  sash426(p.sub(i*2.692,0),l,1.541,4.249,true)
  sash426(p.sub(i*2.692,0),l,1.511,1.002,true)
 }
}
function shed(b,r,l){
 const q=new Frame(b,301.701,-81.369,-pi/2)
 q.box(0,1.307,0,5.512,2.409,5.726,tint(charcoal,1.1),M.STUCCO)
 gable(q.sub(0,3.044),l,5.928,6.189,2.548,.534,drift,charcoal,chalk)
 for(let t of [-1,1]){
  let a=q.sub(t*1.265,2.908)
  a.box(0,1.253,.029,2.362,2.189,.094,0xb8ac96,M.PLANK)
  if(l)for(let i=0;i<4;i++)a.box(0,.447+i*.497,.086,2.351,.032,.036,0x898371,M.PLANK)
 }
}
function blackCanopy(q,l,w,y,d){
 let h=.524
 let n=l?12:6
 for(let i=0;i<n;i++){
  let x=pi*i/n,X=pi*(i+1)/n
  const p=(a,z)=>q.p(cos(a)*w*.5,y+h*sin(a),z)
  q.b.quad(p(x,d),p(X,d),p(X,0),p(x,0),iron,M.FABRIC)
  q.b.tri(q.p(0,y,d),p(x,d),p(X,d),iron,M.FABRIC)
  if(l===2)q.pipe([cos(x)*w*.5,y+h*sin(x),.02],[cos(x)*w*.5,y+h*sin(x),d+.015],.015,cacao,M.METAL,.015,4)
 }
 q.box(0,y-.069,d-.019,w,.165,.069,iron,M.FABRIC)
}
function w436(b,r,l){
 let main=new Frame(b,320.771,-66.131,-pi/2)
 main.box(0,1.894,0,12.377,3.615,12.519,chalk,M.PEBBLE)
 gable(main.sub(-6.516,0,pi/2),l,13.532,13.044,3.682,3.356,drift,chalk,chalk,M.PEBBLE)
 let f=main.sub(-2.9,6.336)
 // Wide black dormer sash, rhythm repeated in the office below.
 f.box(0,4.056,-1.408,3.652,2.914,3.931,chalk,M.PEBBLE)
 f.box(0,5.586,-1.358,3.947,.169,4.264,drift,M.ROOF)
 pane(f,0,3.174,3.491,5.272,3,iron,23,l,.61,4.595,.073,0xa7947e)
 f.box(0,5.34,.62,3.398,.162,.163,iron,M.PLANK)
 pane(f,0,3.395,.98,2.73,3,iron,23,l,.106,2.413,.063,0x958d7c)
 shade(f,0,2.997,3.641,.097,.681,iron,l,'','Sans',0,.261,.167)
 let p=main.sub(2.737,8.612)
 p.box(0,1.961,-1.237,5.434,3.612,2.594,chalk,M.PEBBLE)
 gable(p.sub(0,.143),l,5.845,4.683,3.726,1.641,drift,chalk,chalk,M.PEBBLE)
 pane(p,0,3.477,1.024,2.771,3,iron,23,l,.135,2.501,.066)
 shade(p,0,3.058,3.722,.116,.762,iron,l,'','Sans',0,.286,.172)
 p.box(2.226,3.176,-1.613,.659,6.296,.717,brick,M.BRICK)
 p.box(2.226,6.331,-1.613,.743,.149,.867,0x81513d,M.BRICK)
 let q=main.sub(-.619,6.436)
 door(q.sub(0,.139,0,.388),0,.042,1.256,2.562,iron,l,'436',false,23,true,.602)
 blackCanopy(q,l,1.704,3.218,1.478)
 for(let j=0;j<3;j++)q.box(0,.209+.064*j,1.826-.327*j,1.895,.147+j*.118,.364,brick,M.BRICKWALK)
 q.box(0,.331,.629,1.904,.411,1.033,brick,M.BRICKWALK)
 for(let t of [-1,1]){
  let x=.898*t
  for(let z of [.591,1.893])q.pole(x,z,z>1?.241:.543,.896,.024,bronze,M.METAL,.024,7)
  q.pipe([x,1.416,.543],[x,1.141,1.95],.029,gild,M.METAL)
 }
 let R=rng(436)
 for(let [x,z,w] of [[2.648,9.365,4.786],[-3.671,7.088,4.651]]){
  let v=main.sub(x,z)
  v.box(0,.403,0,w,.553,.97,brick,M.BRICK)
  v.box(0,.692,0,w+.121,.112,1.039,0xc47e65,M.BRICKWALK)
  v.flat(0,.756,0,w-.151,.846,0x6a4634,M.SOIL)
  for(let j=-3;j<=3;j++)bush(v,j*.647,.747,0,.561,R.b(.384,.926),R.pick([0x3e572e,0x557236,0x738140]),R,l,j===1?0xffddaf:0)
 }
 for(let s of [-1,1]){
  let a=main.sub(s*6.215,0,-s*pi/2)
  for(let x of [-3.341,.142,3.611])pane(a,x,1.413,1.136,2.994,2,iron,23,l,.041,2.267)
  pane(a,0,2.699,4.188,5.736,3,iron,23,l,.34,5.243)
 }
 let w=main.sub(0,-6.344,pi)
 for(let x of [-4.254,3.925])pane(w,x,2.171,1.045,2.716,2,iron,23,l,.109,2.171)
 door(w,0,.038,1.008,2.442,bronzed,l)
}
export function oldWaverleyBarriers(g,r){
 if(r[0]===57577){
  g.poly(r[4]);g.rect(new Frame(null,330.217,-82.184),0,0,.943,1.633)
  g.rect(new Frame(null,330.163,-76.063),0,0,.982,2.48)
  return true
 }
 if(r[0]===57588){
  g.poly(r[4]);g.rect(new Frame(null,328.44,-65.485),0,0,1.986,1.929)
  g.rect(new Frame(null,330.134,-68.798),0,0,1.154,4.964)
  g.rect(new Frame(null,327.884,-62.463),0,0,1.176,4.724)
  return true
 }
}
export const oldWaverley={57577:grayFlats,51757:shed,57588:w436}

