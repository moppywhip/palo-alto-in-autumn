// Glass and bronze, shaded in the afternoon by mature trees. The
// two-storey MAC is at the end of the walk between the 100 and 200s.
import {Frame,segment} from './mesh.js'
import {schoolPoint,schoolPoly,campus,schoolRect} from './schoolFrame.js'
import {M,pi,TAU,cos,sin,round,max,min,abs,tint,rng} from './palette.js'
import {pitched,slope} from './clay.js'
import {hipTile} from './palyClass.js'
import {schoolPane} from './mission.js'
import {pic,sign,textFit} from './atlas.js'
import {greens,bush,tuft} from './garden.js'
import {bin,bench} from './props.js'
const shell=[-102.21,-116.28,-93.45,-116.46,-92.21,-119.211,-78.147,-119.018,-74.201,-122.059,-73.413,-126.317,-68.88,-126.014,-69.196,-156.593,-70.226,-161.83,-99.335,-161.92,-99.332,-148.56,-102.611,-148.471]
const tan=0xc9af89,paper=0xf1e0cc,bronze=0x5c4838,stucco=0xe6d4ba,clay=0xb05c3b,iron=0x2e302b,ivory=0xf5ead1
const squares=[[-88.727,-111.931,.018,6.84,2.33],[-70.776,-114.808,-.085,6.155,4.82],[-67.866,-126.394,.06,2.826,4.965],[-90.018,-113.131,.018,3.01,1.822]]
export function mediaWalls(g){
 g.poly(schoolPoly(shell),.147)
 schoolRect(g,-93.379,-119.828,-77.686,-116.279)
 for(let d of squares)g.rect(campus(null).sub(d[0],d[1],d[2]),0,0,d[3],d[4],.075)
}
function studioGlass(q,w,y,h,n,l,entry,inside=false){
 const d=w/n,c=inside?0x88ff00:0x354b5b,m=inside?78:M.GLASS
 q.box(0,y+h/2,-.116,w+.117,h+.194,.183,bronze,M.METAL,62)
 for(let j=0;j<=n;j++){
  let x=(j-n*.5)*d
  q.box(x,y+h*.5,.048,.066,h,.138,bronze,M.METAL)
  if(j===n)continue
  let t=q.sub(x+d/2,0,0,y)
  t.front(0,h*.5,.012,d-.046,h,c,m)
  if(l)for(let y=2.494;y<h;y+=1.817)t.box(0,y,.063,d,.053,.103,bronze,M.METAL)
  if(entry&&abs(x+d/2)<d){
   t.box(0,1.194,.107,d,2.395,.071,bronze,M.METAL,62)
   for(let y of [.082,1.124,2.337])t.box(0,y,.144,d,.128,.131,bronze,M.METAL)
   for(let side of [-1,1])t.box(side*(d*.5-.055),1.207,.136,.11,2.278,.09,bronze,M.METAL)
   t.box((x>-.01?-1:1)*d*.334,1.297,.221,.051,.631,.083,tan,M.METAL)
   t.box(0,.209,.154,d,.207,.094,bronze,M.METAL)
  }
 }
 q.box(0,h+y,.072,w,.113,.079,bronze,M.METAL)
}
function entrance(b,l){
 const s=campus(b),q=s.sub(-83.009,-116.064)
 let w=13.432
 q.box(0,4.259,-3.977,w,8.397,7.889,0x895c40,M.PLANK,62)
 // Interior glimpses between reflections, display of the school papers.
 if(l){
  q.flat(0,.161,-3.493,w,7.131,0xc1b4a1,M.TERRAZZO)
  q.box(0,4.032,-4.783,w,.377,5.788,0x846248,M.PLANK)
  for(let i=0;i<11;i++){
   let t=q.sub((i-5)*1.217,-1.957)
   if(i%3===0)t.box(0,3.735,0,1.1,.123,.183,0xffdb91,M.GLOW)
   if(i<3||i>7){
    t.box(0,.683,0,1.174,.984,.701,0x855938,M.PLANK)
    t.box(0,1.187,0,1.221,.091,.723,0xba8e50,M.PLANK)
    for(let j=0;j<3;j++){
     t.box(-.326+j*.352,1.267,-.013,.311,.114,.412,0xece8d3,M.FABRIC)
     t.box(-.326+j*.352,1.331,-.009,.272,.014,.357,bronze,M.FABRIC)
    }
   }
   let h=t.sub(0,-4.866)
   h.box(0,1.751,0,1.001,3.182,.158,0x472e25,M.PLANK)
   h.front(0,2.251,.087,.82,1.607,0x5a5253,M.GLASS)
   if(i%2)h.box(.211,1.262,.111,.29,.08,.066,0xbb955f,M.METAL)
   h.box(0,5.494,0,.914,1.535,.212,0x72422a,M.PLANK)
  }
 }
 studioGlass(q,w,.177,8.614,10,l,true,l)
 // Glazing wraps around the clipped corner to meet the east facade.
 let r=segment(b,...schoolPoint(-76.301,-116.064),...schoolPoint(-70.197,-122.113))
 studioGlass(r,r.len,.185,8.151,6,l,false)
 r.box(0,4.105,-.311,r.len-.045,8.187,.299,0x4e493c,M.PLANK)
 r.box(0,3.822,.018,r.len+.093,.939,.271,0x453834,M.METAL)
 r.box(0,8.74,.219,r.len+.644,.832,1.214,tan,M.STUCCO)
 q.box(0,4.157,.119,w+.261,1.214,.239,0x463931,M.METAL)
 q.box(0,3.561,.139,w+.32,.115,.276,bronze,M.METAL)
 sign(q,.65,4.449,.245,6.197,.48,'MEDIA  ARTS  CENTER',0xf0eee0,'Sans',520,7,false,true)
 q.box(0,3.359,1.008,w+.06,.123,2.197,bronze,M.PLANK)
 for(let d of [-1,1]){
  q.box(6.937*d,4.114,-1.525,.509,8.231,3.151,paper,M.STUCCO)
  q.box(d*6.937,.388,-.044,.587,.437,.258,tan,M.STUCCO)
  if(l)q.box(5.9*d,2.959,.48,.051,.091,1.37,iron,M.METAL)
 }
 if(l){
  for(let i=-4;i<=4;i++){
   let x=i*1.42
   q.box(x,3.258,.969,.092,.173,2.213,0x734831,M.PLANK)
   q.pipe([x,3.458,1.887],[x,4.101,.116],.017,bronze,M.METAL)
   q.box(x,3.558,2.012,1.384,.307,.09,0x763621,M.PLANK)
   q.box(x,3.73,2.034,1.413,.061,.093,0x9f6244,M.STONE)
  }
  q.box(-5.016,2.188,.07,1.116,.542,.141,tan,M.STONE)
  sign(q,-5.016,2.188,.144,.797,.397,'MAC',bronze,'Serif',500)
  for(let j=-4;j<5;j++)q.box(j*1.439,8.661,.873,.163,.178,2.979,0xc58f68,M.PLANK)
 }
 q.box(0,8.875,.281,w+.66,.438,3.454,paper,M.STUCCO)
 q.box(.073,9.119,.259,w+.897,.113,3.589,clay,M.TILE)
}
function mediaSide(f,l,n=4){
 let w=f.len
 f.box(0,4.019,-.074,w+.092,8.089,.195,stucco,M.STUCCO,31)
 f.box(0,.361,.062,w+.112,.497,.115,0xb9a185,M.STONE,31)
 f.box(0,8.167,.179,w+.393,.349,.78,tan,M.STONE)
 f.box(0,8.321,.067,w+.484,.097,1.198,0x884629,M.TILE)
 for(let j=0;j<n;j++){
  let t=f.sub(w*((j+.5)/n-.5),0)
  const count=max(2,round(w/n/1.411)-1),d=(w/n-.995)/count
  for(let i=0;i<count;i++)schoolPane(t,d*(i-(count-1)/2),6.153,d-.107,2.581,l,bronze,1,2)
  if(j%2===0&&w/n>=3.92){
   let q=t.sub(.381,0)
   q.box(0,1.413,.107,1.318,2.529,.177,bronze,M.METAL)
   q.front(0,1.386,.204,1.174,2.414,0x87735e,M.METAL)
   if(l){
    q.box(.336,1.194,.256,.341,.056,.099,0xb3a692,M.METAL)
    q.box(0,3.053,.384,.876,.144,.665,bronze,M.METAL)
    q.box(0,2.97,.413,.685,.064,.241,0xffeab1,M.GLOW)
   }
  }else if(n>=5)schoolPane(t,0,2.21,2.141,2.279,l,bronze)
  t.box(w/n*.5,4.018,.114,.438,8.096,.269,paper,M.STUCCO,31)
  if(l)t.pole(w/n*.5-.292,.119,.139,8.068,.053,0x826e57,M.METAL)
 }
}

export function mediaArts(b,l){
 const q=campus(b),f=q.sub(-85.38,-134.721)
 b.poly([schoolPoly(shell)],8.133,0xbbac98,M.GRAVEL)
 // Central skylit volume and two perpendicular lean-tos
 f.box(0,5.024,0,16.034,10.021,22.621,stucco,M.STUCCO,31)
 hipTile(f,15.849,23.041,10.078,2.466,7.854,l,clay)
 slope(q,-102.883,-148.721,-92.771,-148.721,8.516,11.073,32.593,-1,l,clay)
 slope(q.sub(-89.428,-151.156,-pi/2),-3.493,-9.981,7.16,-9.981,10.977,8.447,20.113,-1,l,clay)
 for(let t of [q.sub(-97.866,-116.356),q.sub(-98.01,-148.517)]){
  t.b.tri(t.p(-4.918,8.063,0),t.p(5.183,8.063,0),t.p(5.183,11.172,0),paper,M.STUCCO)
  t.b.tri(t.p(-4.918,8.063,0),t.p(-4.918,8.564,0),t.p(5.183,11.172,0),paper,M.STUCCO)
 }
 q.box(-92.928,9.614,-132.636,.363,2.95,32.467,paper,M.STUCCO,31)
 q.box(-85.608,10.183,-121.03,14.237,.179,5.684,0xbab8aa,M.GRAVEL)
 q.box(-85.479,9.177,-123.774,14.761,2.155,1.112,stucco,M.STUCCO,31)
 q.box(-86.01,9.416,-147.82,14.279,3.012,3.391,stucco,M.STUCCO)
 q.box(-85.113,9.693,-156.709,15.76,.256,.203,bronze,M.METAL)
 const out=(x,z,X,Z,n)=>mediaSide(segment(b,...schoolPoint(x,z),...schoolPoint(X,Z)),l,n)
 out(-102.72,-148.489,-102.229,-116.322,5)
 out(-102.235,-116.267,-89.864,-116.13,3)
 out(-99.235,-161.892,-99.235,-148.429,3)
 out(-70.349,-161.871,-99.235,-161.892,5)
 out(-68.781,-126.111,-69.284,-157.013,6)
 out(-69.284,-157.013,-70.349,-161.871,1)
 out(-70.258,-122.096,-68.788,-126.111,1)
 out(-99.145,-148.487,-102.824,-148.487,1)
 q.box(-95.664,4.097,-154.397,5.667,8.3,14.645,stucco,M.STUCCO)
 q.box(-72.86,8.632,-139.992,7.874,1.126,33.943,stucco,M.STUCCO)
 q.box(-72.867,9.191,-139.992,8.017,.119,34.07,0xab9a85,M.GRAVEL)
 if(l)for(let i=0;i<7;i++){
  let t=q.sub(-73.211,-128.239-i*3.741,0,9.247)
  t.box(0,.407,0,1.932,.778,2.186,0xa4a091,M.METAL)
  t.pole(0,0,.801,.09,.684,0x534a3f,M.METAL)
  t.box(-2.146,.529,0,.64,1.098,.81,0xcfcbbf,M.METAL)
 }
 entrance(b,l)
 let r=rng(6224)
 for(let [x,z,a,w,d] of squares){
  let t=q.sub(x,z,a)
  t.box(0,.349,0,w,.462,d,0xc1b59d,M.CONCRETE)
  t.flat(0,.586,0,w-.64,d-.638,0x7a5b3a,M.SOIL)
  if(l)for(let j=0;j<w-1.145;j++){
   bush(t,.61+j-w*.5,.588,-.11,.495,.558,greens[r()*7|0],r,l)
  }
 }
 bin(q.sub(-87.624,-114.653,0,.163),l)
}

