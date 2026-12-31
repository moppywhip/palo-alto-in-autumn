// Detached garages and the smaller service buildings. Each GID has
// its own roof, door type and collision perimeter. Keep these separate
// from the adjacent home so culling still uses the original city key.
import {Frame} from './mesh.js'
import {M} from './palette.js'
import {E,W,rect,gableX,gableZ,hipX,profileZ,walls} from './bryantNeighborsRoof.js'
import {garage,lights,vent,drain,cream} from './bryantNeighborsTrim.js'

// Bounds, eave and crest, wall, trim and shingle colours, door width.
// The two door leaves at the end of the asphalt are independently framed.
const plans=[
 [48104,148.987,2478.725,156.648,2485.423,2.449,3.771,0xd1c7ac,0xb7a88f,0x71685c,5.227,'wood'],
 [48099,132.213,2495.922,137.993,2501.453,2.365,3.657,0x746a61,cream,0x5d5147,4.461],
 [48098,205.976,2505.05,211.337,2510.785,2.367,3.607,0xb8a282,cream,0x655346,4.824,'pair'],
 [48092,127.927,2512.103,132.961,2516.685,2.361,3.108,0xc9ad83,0xddcaa2,0x65584a,3.688],
 [48110,127.749,2529.23,134.718,2534.393,2.417,3.701,0xceccb8,0xebe5d1,0x635a51,4.353,'hip'],
 [48085,205.379,2511.18,211.273,2517.383,2.204,4.467,0xdbc599,cream,0x615446,4.906],
 [48016,129.4,2590.905,134.889,2595.478,2.363,2.734,0xa48f6e,0xc3aa86,0x827360,3.657,'shed'],
 [48127,206.543,2578.994,211.303,2583.864,2.509,4.924,0xaca989,0xe9dcbd,0x524d40,3.788],
 [48169,205.346,2597.018,211.188,2602.222,2.473,4.452,0xede2c7,cream,0x625952,4.378],
 [48126,204.311,2615.973,211.482,2620.206,2.395,3.356,0xd8caae,0x51453c,0x5b5147,3.46],
 [47982,133.124,2638.401,138.456,2641.594,2.625,4.115,0xe2d0ac,cream,0x7c6d5c,2.762]
]

function outbuilding([id,x,z,X,Z,h,top,color,trim,roof,w,kind]){
 const material=kind==='wood'?M.VERTICAL_SIDING:id===48098?M.SHAKE:M.STUCCO
 const inset=kind==='wood'?.442:.221
 const s={color,roof,trim,inset,material}
 const spring=h-.129,slope=2*(top-h)/(Z-z+inset*2)
 const plan=rect(x,z,X,Z),east=x>170
 const wing=id===48085?rect(208.223,Z,210.814,2520.742):null
 return {
  id,
  walls(g){g.poly(plan);if(wing)g.poly(wing)},
  draw(b,_,l){
   const f=new Frame(b),v=(z+Z)/2,q=f.sub(east?x:X,v,east?W:E)
   if(kind==='hip'){
    walls(f,plan,2.471,s)
    hipX(f,l,s,127.297,2528.774,135.171,2535.49,h,top,3.331,3.416)
   }else if(kind==='shed'){
    walls(f,plan,[2.281,2.29,2.598,2.29],s)
    profileZ(f,l,s,z-.221,Z+.221,z,Z,x,X,2.269,[[x-.227,h],[X+.23,top]])
   }else{
    walls(f,plan,spring+inset*slope,s)
    gableX(f,l,s,x-inset,z-inset,X+inset,Z+inset,h,top,x,X)
   }
   if(wing){
    walls(f,wing,2.436,s)
    gableZ(f,l,{...s,inset:.219,spring:2.357},208.004,Z-.792,211.033,2520.976,2.434,3.396,null,2520.742)
    lights(f.sub(209.519,2520.742),l,0,1.472,1.322,1.101,2,1,cream)
   }
   if(kind==='wood'){
    garage(q,l,w,2.118,0xb58b63,0xb6a283,-1,true)
    drain(q,l,-3.282,2.336,0x928d78)
    drain(q,l,3.282,2.336,0x928d78)
    if(l)for(const i of [-1,1]){
     q.box(i*2.871,1.678,.143,.129,.309,.125,0x4b463c,M.METAL)
     q.box(i*2.871,1.676,.182,.111,.207,.118,0xe4c183,M.GLOW)
    }
   }else if(kind==='pair'){
    for(const t of [-1,1])garage(q.sub(t*w*.267,0),l,w*.462,2.029,0xe4ddcd,trim,0,true)
   }else garage(q,l,w,2.01,kind==='shed'?0x78462d:color,trim,w>4?4:3)
   if(l&&kind!=='wood'&&kind!=='hip'&&kind!=='shed')vent(q,l,0,h+(top-h)*.294,.473,.245,trim)
   if(l===2&&!wing)lights(f.sub((x+X)/2,Z),l,0,1.637,1.117,.651,2,0,trim)
  }
 }
}
// The older rectangular outline here contains a three-point shade
// in the newer aerial. Its ground returns are open to the edges.
const corners=[[206.316,2.944,2605.953],[207.865,3.33,2602.923],[209.649,2.769,2605.973]]
const sail={
 id:48170,
 walls(g){for(const [x,,z]of corners)g.disc(x,z,.081)},
 draw(b,_,l){
  const f=new Frame(b)
  const center=[207.937,2.701,2605.004]
  f.flat(207.988,.116,2604.601,3.877,3.247,0xb09877,M.GRAVEL)
  const n=l===2?11:5
  for(let j=0;j<3;j++){
   const p=corners[j],q=corners[(j+1)%3]
   f.pole(p[0],p[2],.089,p[1]-.047,.051,0x74685a,M.METAL,.046,7)
   if(l)f.pole(p[0],p[2],p[1]-.091,.065,.065,0xb7b5a1,M.METAL,.065,7)
   const edge=t=>p.map((v,k)=>{
    const d=v+(q[k]-v)*t
    return d+4*t*(1-t)*(k===1?-.152:(center[k]-d)*.192)
   })
   for(let i=0;i<n;i++){
    const u=edge(i/n),v=edge((i+1)/n)
    b.tri(center,v,u,0xe4d6b5,M.FABRIC)
    const lower=([x,y,z])=>[x,y-.009,z]
    b.tri(lower(center),lower(u),lower(v),0xb8a68d,M.FABRIC)
    if(l)f.pipe(u,v,.012,0xbfaa8a,M.FABRIC,.012,4,false)
   }
  }
 }
}
export const garages=plans.map(outbuilding).concat(sail)
