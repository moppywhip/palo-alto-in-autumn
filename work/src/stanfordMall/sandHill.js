// Sand Hill Walk, from the bakery service drive to Palantine Court.
// The roof of Arhaus projects to z -64.4. The line between it and
// Electioneer Court, the entrances to Kids and the J.Jill spur stay free.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {site,range,point,local} from './axis.js'
import {slab,glow,milk,brass,chrome,black} from './shopfront.js'
import {drifts,blades} from './flowers.js'
import {streetItem,border,slat,hedge} from './walk.js'
import {cube,bed,dish,paving,lined} from './pavers.js'
import {directory} from './directory.js'
import {box} from './retail.js'
import {tables,terrace,bench} from './table.js'
import {takeout} from './counter.js'
import {croissant} from './patisserie.js'
import {sign} from '../atlas.js'
const P=pi*.5,y=.146,wood=0xb3865c,metal=0x544a3e,iron=0x333132,straw=0xd5b089,clay=0xcd723a
const curb=0xb9a68c,rim=0xdccbb2,white=0xded5c6,stone=0x998779,amber=0xa85e31,paper=0xeae4d8
const pavingColor=0xb4a18c

function glades(b,[x,z,a,w,d,c,p],l){
 const f=site(b,y).sub(x,z,a),n=14
 const edge=(m,k=1)=>{
  let slope=p===1?1.021:1+.31*m
  return [w*.5*m*k,d*.501*slope*k]
 }
 const ring=K=>{
  let points=[]
  for(let i=0;i<n;i++){
   const a=i*TAU/n,c=cos(a),s=sin(a),u=Math.sign(c)*Math.abs(c)**.407,v=Math.sign(s)*Math.abs(s)**.369
   const [x,d]=edge(u,K)
   points.push([x,d*v])
  }
  return points
 }
 slab(f,ring(1),.001,.378,curb,M.AGGREGATE,stone)
 slab(f,ring(1.013),.371,.086,rim,M.LIMESTONE,curb)
 slab(f,ring(.91),.456,.022,0x63452d,M.SOIL,stone)
 if(!l)return
 const R=rng(x-z)
 for(let j=0;j<5;j++){
  let u=(j-2)/2.663,[x,v]=edge(u,.905)
  drifts(f,x,.487,0,w*.158,v*1.692,l,(c+j)%5,x+217,.367)
  for(let i=0;i<3;i++)blades(f,x+R.b(-.233,.233),.49,R.b(-.347,.347),.139,R.b(.569,.768),0x67753f,R,6)
 }
}
function garden(plan,x,z,a,w,d,c,k=1){
 plan.add(x,z,w*.58+.662,glades,[x,z,a,w,d,c,k])
 const f=site(null).sub(x,z,a)
 if(k===1)box(plan,f,0,0,w-.086,d-.143)
 else for(let j=0;j<6;j++){
  let m=(j+.5)/3-1
  box(plan,f,w*m*.499,0,w*.168,d*(1+m*.303)-.177)
 }
}
// Every seating ring has its own shallow bend. Pick a single wedge
// as a seat, avoiding a straight row of riders planted in a curved back.
function slatted(b,[x,z,a,w],l){
 const q=site(b,y).sub(x,z,a)
 for(let i=-4;i<=4;i++){
  const t=i/4
  let f=q.sub(t*w*.442,.187*t*t,.216*t)
  f.box(0,.237,-.093,w*.109,.419,.476,curb,M.LIMESTONE)
  f.box(0,.451,0,w*.11,.059,.513,tint(wood,1+.079*(i%3)),M.MAPLE)
  f.box(0,.656,-.221,w*.109,.371,.081,wood,M.MAPLE)
  if(l)for(let j=0;j<3;j++)f.box(0,.554+j*.099,-.174,w*.11,.071,.024,tint(wood,.861+j*.083),M.PLANK)
 }
}
function crescent(plan,x,z,a,w,k){
 const q=site(null,y).sub(x,z,a)
 plan.add(x,z,w*.5+.26,slatted,[x,z,a,w])
 for(let s of [-1,1])box(plan,q,s*w*.245,-.013,w*.505,.571)
 plan.bench(q,3,.769,.475)
 if(k)plan.seat(q,k)
}
function treat(p,l,k,guest,R){
 if(l!==2||!guest)return
 const t=p.sub(0,0,0,.777)
 t.pole(0,0,.003,.017,.115,milk,M.METAL,.138,11)
 croissant(t,l)
 takeout(t.sub(.164,.065),l,white,iron,.946,false)
}
const rows=[
 [-126.489,-59.752,-.151,.871,[24,20]],[-124.01,-58.377,P,.838,[28,31]],
 [-122.814,-60.777,-.331,.829,[21,34]],[-120.946,-58.933,P,.79,[33,30]],
 [-118.822,-60.902,P,.811,[]],[-116.611,-59.601,-.157,.806,[27,35]],
 [-113.135,-60.247,P,.855,[31,24]],[-111.836,-57.139,.21,.753,[35,39]],
 [-58.912,-60.56,.07,.854,[29,32]],[-56.903,-60.437,.013,.867,[27,33]],
 [-54.688,-60.682,.146,.819,[20,30]]
].map(t=>t.concat([0,terrace,true,treat]))
function umbrellas(b,k,l){
 const q=site(b,y)
 tables(q,l,null,rows,terrace)
 for(let i of [0,1,2,4,6,9]){
  const t=q.sub(...rows[i].slice(0,3))
  t.pole(0,0,.769,2.08,.026,iron,M.METAL,.022,7)
  for(let j=0;j<8;j++){
   const p=k=>[1.142*cos(k*TAU/8),2.427,1.142*sin(k*TAU/8)]
   const A=p(j),B=p(j+1),a=t.p(...A),v=t.p(...B),apex=t.p(0,2.816,0)
   t.b.tri(v,a,apex,paper,M.FABRIC)
   t.b.tri(a,v,t.p(0,2.805,0),tint(white,.919),M.FABRIC)
   if(l)t.pipe([0,2.777,0],A,.017,wood,M.METAL,.013,6)
  }
 }
}
function islands(plan){
 for(let t of [
  [-150.723,-57.344,pi+.115,8.248,2.755,3,0],[-150.147,-63.77,pi-.056,7.778,2.457,2,0],
  [-139.744,-57.563,-.169,7.613,2.738,1,0],[-117.874,-56.65,.031,4.577,1.827,2,1],
  [-91.183,-57.973,pi+.129,8.558,2.759,2,0],[-90.642,-65.397,.031,4.611,1.763,3,1],
  [-77.79,-58.233,-.087,6.511,2.452,2,0],[-78.388,-65.387,.146,7.615,2.551,1,1]
 ])garden(plan,...t)
 for(let args of [[-151.959,-55.834,.089,3.628,32],[-149.007,-62.519,-.083,3.398,21],[-139.9,-56.144,-.147,3.273,24],[-90.688,-56.529,.132,3.392,33],[-90.571,-64.197,-.018,3.39,27],[-78.131,-56.849,-.084,3.543,25]])crescent(plan,...args)
 for(let args of [[-127.838,-59.442,5.412,1.094,3,P],[-107.704,-58.618,5.267,1.081,2,P],[-100.323,-58.276,5.235,1.163,0,-P],[-83.253,-58.04,2.768,1.201,3,P]])bed(plan,...args,0,y)
 for(let row of [
  [-153.422,-57.523,15,12.264,3.227,.238],[-152.261,-63.744,10,9.132,3.164,.17],
  [-139.157,-57.756,10,6.634,2.453,.146],[-117.909,-56.617,14,5.33,2.225,.136],
  [-107.665,-58.986,15,10.737,3.974,.232],[-100.34,-58.234,14,7.775,3.128,.189],
  [-94.641,-57.945,10,7.329,2.93,.185],[-78.941,-58.437,0,10.521,3.636,.216],
  [-74.969,-58.911,14,6.442,2.677,.165],[-77.88,-65.569,15,12.541,4.087,.267]
 ])plan.tree(...row)
 tables(site(null,y),0,plan,rows,terrace)
 plan.add(-90.116,-59.053,38.13,umbrellas)
}


function ovals(f,l,water){
 const r=water?1.123:.717,n=l?23:12
 f.pole(0,0,.003,.305,r*.936,curb,M.LIMESTONE,r*.981,n)
 f.pole(0,0,.307,.116,r,rim,M.TRAVERTINE,r,n)
 if(water){
  f.pole(0,0,.424,.025,r*.879,0x4a757c,M.GLASS,r*.867,n)
  f.pole(0,0,.444,.34,.316,0x588588,M.TILE,.217,n)
  f.pole(0,0,.764,.121,.271,curb,M.STONE,.593,n)
  f.pole(0,0,.868,.047,.573,0x78a49e,M.GLASS,.555,n)
  if(!l)return
  for(let i=0;i<15;i++){
   let t=f.sub(0,0,i*TAU/15)
   t.pipe([0,.935,.424],[0,.843,.628],.022,0xa5c6be,M.GLASS,.021,5)
   t.pipe([0,.843,.628],[0,.449,.716],.019,0xb1d2cf,M.GLASS,.012,5)
   t.ball(.012,.456,.727,.049,0x96b8b2,M.GLASS,.014,.057,5)
  }
  return
 }
 // A small bronze group on a circular plinth. The 136B site key
 // identifies the art site but doesn't identify the sculpture.
 const bronze=0x6d6345,green=0x596354,gold=0x998555
 f.pole(0,0,.415,.097,.638,metal,M.METAL,.579,13)
 for(let s of [-1,1]){
  const p=f.sub(.298*s,0,.931*s,0)
  const h=s===-1?.97:.879
  for(let k of [-1,1]){
   p.ball(.132*k,.55,.067,.083,bronze,M.METAL,.067,.147,9)
   p.pipe([.134*k,.551,.035],[.076*k,h,0],.053,bronze,M.METAL,.077,9)
  }
  p.ball(0,h+.258,0,.167,green,M.METAL,.311,.12,11)
  p.pipe([0,h+.463,0],[0,h+.604,0],.076,gold,M.METAL,.063,9)
  p.ball(.051*s,h+.687,.049,.123,bronze,M.METAL,.136,.107,9)
  p.pole(.044*s,.04,h+.773,.067,.199,gold,M.METAL,.124,13)
  p.pole(.047*s,.036,h+.84,.103,.117,green,M.METAL,.098,9)
  for(let k of [-1,1]){
   let v=k===s
   p.pipe([.074*k,h+.432,0],[.244*k,h+.279,.057],.054,bronze,M.METAL,.038,8)
   p.pipe([.244*k,h+.279,.057],[.242*k,h+(v?.257:.405),.251],.037,bronze,M.METAL,.031,8)
   if(v){
    p.box(.243*k,h+.072,.264,.221,.207,.091,bronze,M.METAL)
    p.pipe([.209*k,h+.136,.266],[.239*k,h+.253,.261],.014,gold,M.METAL,.013,6)
   }
  }
 }
}
function northEnd(plan){
 const q=site(null,y)
 for(let [x,z,c]of [[-72.521,-57.031,0],[-51.888,-61.112,1],[-47.649,-10.681,0]]){
  plan.add(x,z,1.459,(b,k,l)=>ovals(site(b,y).sub(x,z,c?.112:-.218),l,c))
  plan.nav.push(g=>g.post(q,x,z,c?1.13:.723))
 }
 directory(plan,-71.336,-61.75,-.031,y)
 bed(plan,-53.229,-64.711,8.721,1.175,0,-.016,1,y)
 for(let [x,z,a]of [[-132.084,-56.961,0],[-132.256,-62.72,pi],[-68.508,-57.774,0],[-61.643,-59.424,P]]){
  streetItem(plan,x,z,a,'bench',2.362,y)
 }
 for(let [x,z,a,k]of [[-132.012,-56.968,0,27],[-68.491,-57.761,0,32],[-61.631,-59.412,P,21]])plan.seat(q.sub(x,z,a),k)
 for(let [x,z,k]of [[-156.324,-57.527,2],[-155.734,-64.019,1],[-133.423,-58.008,3],[-109.859,-61.005,0],[-97.678,-57.249,1],[-69.128,-61.547,0],[-62.93,-65.442,2],[-54.165,-57.541,3]])cube(plan,x,z,k,1.083,y,.062)
 for(let [x,z]of [[-157.281,-58.41],[-144.372,-56.677],[-134.321,-56.581],[-123.652,-56.855],[-112.627,-55.927],[-98.129,-56.182],[-85.482,-57.128],[-73.232,-58.781],[-61.857,-57.393],[-51.318,-58.72]])dish(plan,x,z,-.017,4.576,y)
 for(let [x,z,a]of [[-145.242,-57.121,.031],[-133.311,-62.913,.044],[-119.716,-56.88,-.021],[-110.011,-56.823,P],[-97.911,-58.393,-.018],[-86.398,-56.891,-.137],[-69.738,-57.281,P],[-62.731,-58.594,-P],[-52.739,-57.801,-.032]])streetItem(plan,x,z,a,'bin',0,y)
}
function pavements(plan){
 lined(plan,[-178.594,-63.045],[-178.453,-5.438],2.199,.147,1)
 for(let [x,z,X,Z,d]of [
  [-158.619,-54.22,-49.436,-54.797,3.768],[-157.034,-60.681,-130.371,-60.758,3.453],
  [-128.237,-62.597,-99.327,-62.841,1.741],[-99.288,-61.786,-74.391,-61.915,2.867],
  [-69.767,-61.827,-46.232,-61.938,2.873]
 ])lined(plan,[x,z],[X,Z],d,.148)
 for(let [x,z,X,Z]of [[-159.044,-52.961,-50.171,-53.88],[-158.313,-55.83,-50.141,-56.479],[-158.401,-60.773,-125.041,-60.833],[-102.074,-62.674,-44.616,-63.058]])slat(plan,[x,z],[X,Z],.171,.157,pavingColor,M.LIMESTONE)
 for(let x of [-157.294,-151.621,-145.118,-139.169,-133.247,-125.799,-117.932,-110.412,-104.078,-96.611,-90.938,-84.515,-78.431,-72.295,-67.326,-60.271,-53.171]){
  const z=x< -131?-67.949:x< -99?-64.353:x< -60?-67.97:-66.41
  slat(plan,[x+.122,-51.711],[x,z],.113,.159,pavingColor,M.CUT_STONE)
 }
}
export function sandHill(plan){
 islands(plan)
 northEnd(plan)
 pavements(plan)
 for(let [x,z,X,Z,d]of [
  [-178.65,-8.05,-179.047,-63.713,.178],[-157.134,-54.039,-51.102,-54.39,.211],
  [-51.643,-55.174,-157.961,-54.776,.211],[-155.329,-60.286,-130.303,-60.652,.377],
  [-131.022,-61.916,-156.067,-61.397,.312],[-127.298,-62.966,-99.715,-63.191,.17],
  [-105.784,-61.789,-101.872,-53.435,.189],[-101.96,-61.89,-74.482,-62.092,.235],
  [-97.633,-60.943,-83.543,-61.196,.251],[-68.701,-62.736,-46.381,-63.217,.221],
  [-66.734,-66.979,-66.092,-53.572,.341],[-130.854,-66.949,-130.378,-53.667,.316],
  [-136.23,-53.231,-135.347,-66.877,.273]
 ])plan.stroll(x,z,X,Z,d,14.632)
 for(let [x,z,a,k]of [
  [-178.505,-11.616,1.34,23],[-178.913,-21.337,1.114,25],[-178.867,-28.391,-2.067,30],[-179.168,-37.021,1.471,26],[-178.833,-52.632,2.47,27],[-178.728,-61.321,1.83,20],
  [-157.211,-61.153,-2.819,31],[-155.457,-55.286,-.339,24],[-145.349,-56.342,1.22,23],[-138.314,-55.29,.173,27],[-143.024,-62.389,-1.768,20],
  [-134.829,-57.617,2.471,32],[-135.026,-58.632,-.307,29],[-129.201,-59.83,-1.417,22],[-126.813,-55.468,.449,26],[-124.069,-56.073,.853,39],[-122.779,-56.792,1.728,31],
  [-114.995,-54.337,2.131,38],[-113.071,-55.638,2.416,31],[-111.427,-55.933,-1.029,24],[-109.07,-59.737,2.365,33],[-106.168,-60.844,1.318,28],
  [-101.697,-56.817,-2.362,24],[-96.259,-58.219,-1.177,38],[-95.557,-63.519,3.156,31],[-89.303,-55.173,.492,25],[-86.122,-58.182,-.421,32],
  [-83.756,-62.627,.231,35],[-80.262,-63.136,-.74,23],[-77.246,-55.348,2.432,21],[-72.91,-60.899,-2.341,29],[-71.577,-60.728,3.19,34],
  [-67.914,-56.286,3.298,27],[-68.997,-59.416,-.113,25],[-68.931,-60.371,2.988,35],[-63.642,-57.845,2.776,38],[-64.245,-62.964,-1.93,22],
  [-57.839,-58.151,.151,25],[-54.634,-55.064,2.567,32],[-50.64,-60.223,1.518,23],[-50.247,-58.968,-1.836,28]
 ])plan.stand(site(null,y).sub(x,z,a),k)
}
