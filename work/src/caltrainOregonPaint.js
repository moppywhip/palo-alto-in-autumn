// Short exit lines and approach studs at the two ends of Oregon Avenue.
// The long lane stripes on Alma come from the regular street survey.
import {Frame,segment,up} from './mesh.js'
import {M,ceil,hypot,mix,pi,round} from './palette.js'
import {oregonProfile} from './caltrainOregonPlan.js'

const white=0xece8d7,silver=0xaeaea8,joint=0x777d7e
const lamps=[[-173.692,2567.16,-.086],[-149.733,2632.48,pi-.071]]
function light(b,[x,z,a],l){
 const f=new Frame(b,x,z,a,.123),n=l===2?10:7
 f.pole(0,0,-.083,.151,.215,0xafaa9c,M.CONCRETE,.213,n,'end')
 f.pole(0,0,.059,.259,.153,joint,M.METAL,.114,n,'end')
 f.pole(0,0,.248,8.418,.109,silver,M.METAL,.061,n,'end')
 const curve=[[0,8.393],[.592,8.809],[1.26,9.078],[1.975,9.208],[2.663,9.244],[3.392,9.208]]
 for(let j=1;j<curve.length;j++)f.pipe([...curve[j-1],0],[...curve[j],0],.041,silver,M.METAL,.041,n,false)
 f.pipe([0,8.002,0],[1.194,9.043,0],.028,joint,M.METAL,.027,6,false)
 f.ball(3.562,9.173,0,.403,silver,M.METAL,.083,.174,n)
 f.box(3.631,9.114,0,.469,.046,.252,0xffe9b9,M.GLOW)
 if(l){
  f.box(.102,1.055,0,.015,.218,.086,joint,M.METAL)
  f.pole(0,0,8.661,.061,.07,joint,M.METAL,.061,n,'end')
  for(let j=0;j<4;j++)f.sub(0,0,pi*j/2).pole(.151,0,.06,.039,.021,joint,M.METAL,.021,6)
  for(const y of [8.062,8.396])f.pole(0,0,y,.086,.078,joint,M.METAL,.079,n)
 }
}
function stripe(b,x,z,X,Z,w=.122,y=.014){
 const f=segment(b,x,z,X,Z)
 f.flat(0,y,0,f.len,w,white,M.WHITELINE)
}
function turnArrow(f,d){
 const outline=[[-1.691,-.126],[-.308,-.126],[.009,-.055],[.282,.129],[.486,.391],
  [.642,.726],[.977,.511],[.792,1.531],[-.129,1.063],[.337,.908],[.211,.533],
  [.049,.319],[-.139,.194],[-.392,.126],[-1.691,.126]]
 const p=outline.flatMap(([u,v])=>{const [x,,z]=f.p(u,0,v*d);return [x,z]})
 f.b.poly([p],.015,white,M.WHITELINE)
}
function studs(b,x,z,X,Z,l,pairs=1){
 const f=segment(b,x,z,X,Z),n=round(f.len/.955)
 for(let j=0;j<n;j++){
  const u=f.len*(j/n-.5)
  for(let k=0;k<pairs;k++){
   const v=.226*(k-(pairs-1)*.5)
   if(l===2)f.box(u,.009,v,.096,.017,.091,white,M.WHITELINE,31)
   else f.flat(u,.014,v,.099,.097,white,M.WHITELINE)
  }
 }
}
function split(b,_,l){
 // Paired reflector buttons run up to the nose of the island.
 studs(b,-175.176,2550.74,-174.756,2566.25,l,2)
 studs(b,-174.48,2551.64,-173.096,2566.24,l)
 stripe(b,-175.103,2566.01,-174.742,2575.83)
 stripe(b,-173.112,2566.38,-172.302,2576.6)
}
function north(b,_,l){
 // Two turn-only lanes face the stop. Keep the existing paired lines
 // at the mouth clear. Only the westbound side of this road is marked.
 turnArrow(new Frame(b,-144.053,2603.155,pi-.047),1)
 turnArrow(new Frame(b,-144.009,2606.017,pi-.047),-1)
 stripe(b,-149.192,2600.88,-148.992,2607.84,.229)
 stripe(b,-149.038,2604.652,-140.844,2604.228,.104)
 // Slip from northbound Alma. White hatching ends at the line of
 // sight between the level roadway and the top of the depressed lane.
 stripe(b,-154.225,2619.652,-152.802,2634.122)
 stripe(b,-153.01,2620.623,-152.643,2621.753)
 stripe(b,-152.643,2621.753,-149.936,2619.264)
 stripe(b,-149.873,2625.05,-151.776,2629.307)
 stripe(b,-151.776,2629.307,-152.754,2634.149)
 studs(b,-152.92,2620.67,-150.973,2627.418,l)
 if(l)for(let j=0;j<4;j++)stripe(b,-153.978+j*.154,2622.87+j*1.552,-152.436+j*.18,2621.81+j*1.552,.098)
 turnArrow(new Frame(b,-152.811,2640.962,-pi*.5+.062),1)
}
function south(b){
 stripe(b,-148.928,2708.32,-147.923,2728.985)
 stripe(b,-147.923,2728.985,-145.42,2733.42)
 stripe(b,-146.231,2715.498,-145.19,2728.18)
 for(let j=0;j<8;j++)stripe(b,-148.761+j*.098,2712.67+j*2.1,
   -146.669+j*.13,2714.47+j*2.1,.143)
 // Crossing from the island to the through lane on the eastern lip.
 stripe(b,-148.28,2732.37,-145.732,2730.55,.2)
 stripe(b,-147.07,2734.142,-144.932,2732.757,.194)
}
function edgeLine(b,p){
 for(let j=1;j<p.length;j+=2){
  if(j<3)continue
  b.quad(p[j-3],p[j-1],p[j],p[j-2],0xe2ddce,M.WHITELINE,up)
 }
}
function graded(insert,surface){
 // Clip each line to the ramp it belongs to. Use the actual surface
 // triangles including where the connector blends into Oregon itself.
 for(const side of ['north','west','south','east']){
  const run=oregonProfile[side]
  for(let j=1;j<run.length;j++){
   const a=run[j-1],c=run[j]
   const distance=hypot(a[0]-c[0],a[1]-c[1]),n=ceil(distance/1.4)
   for(const t of [.127,.873]){
    const p=[]
    for(let k=0;k<=n;k++){
     const row=i=>mix(a[i],c[i],j===1&&k===0?.001:k/n)
     const w=.053/hypot(row(0)-row(2),row(1)-row(3))
     for(const u of [t-w,t+w]){
      const x=mix(row(0),row(2),u),z=mix(row(1),row(3),u)
      const h=surface(x,z)
      if(h==null)break
      p.push([x,h+.013,z])
     }
     if(p.length!==2*(k+1))break
    }
    if(p.length%2)p.pop()
    if(p.length<4)continue
    const [x,,z]=p[0],[X,,Z]=p.at(-1)
    insert((x+X)*.5,(z+Z)*.5,edgeLine,p,hypot(X-x,Z-z)*.5+1)
   }
  }
 }
}
export function islandWalls(g){
 for(const [x,z]of lamps)g.disc(x,z,.182,0,true)
}
export function oregonPaint(insert,world,surface){
 for(const p of lamps){
  const [x,z,a]=p
  insert(x,z,light,p,4.32)
  const tip=new Frame(null,x,z,a).sub(3.631,0)
  world.light?.add(tip.x,tip.z,9.237,.714)
 }
 insert(-174.25,2564.16,split,null,15)
 insert(-148.906,2621.58,north,null,24)
 insert(-147.924,2721.45,south,null,16)
 graded(insert,surface)
}
