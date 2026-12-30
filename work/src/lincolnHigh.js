// The three approaches to High on Lincoln. The open trellis is cut
// through the flat roof so its shadow lands on the tiled terrace.
import {M,pi,round,tint} from './palette.js'
import {Frame} from './mesh.js'
import {dividedLight as light,doorLight,facing,wood} from './porchFrame.js'
import {downspout,sconce,course} from './woodwork.js'
import {sash} from './carpentry.js'
import {bush,pots,tuft} from './garden.js'
import {chair} from './recess.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'

const putty=0xece5cd,lace=0xf2f0e9,night=0x393737,elm=0x41592c
const fired=0x8b4937,pine=0x496461,green=0x56746f,clay=0xad6e50
export const lincolnHigh={
 50436:{color:0xf1dca9,side:M.STUCCO,trim:lace,shingles:0x655d51,
  base:.496,ceiling:2.967,step:[.174,2.172,2,.274],inset:[-1.071,1.417,.326],
  walk:0xaba298,treads:0xa69d8d,deck:0x97775f,panes:3,noVents:true,skirt:0xe6d4b3,detail:yellow},
 50420:{color:putty,side:M.STUCCO,trim:green,casing:pine,shingles:0x978c78,
  base:.592,ceiling:4.118,openSky:true,inset:[-7.534,-1.021,2.137],
  step:[-3.001,1.725,3,.312],walk:0xaa9b83,treads:0x937d6e,skirt:0xdbcdb0,panes:3,
  streetDrive:false,deck:clay,sideLights:{7:[0,1.775,1.192,1.723,1,3,pine]},fit:cutRoof,detail:arbor},
 50445:{color:0xd2d9da,trim:0xe3e5e3,side:M.CLAP,shingles:0x655d58,lap:.181,
  base:.532,ceiling:3.069,step:[4.538,1.316,3,.281],inset:[3.816,5.262,1.104],
  walk:0x94735f,treads:fired,stepMaterial:M.BRICK,walkMaterial:M.BRICKWALK,foundation:0xa25d4a,
  plinth:M.BRICK,deck:fired,sideLights:{1:false},detail:apartments}
}

function yellow({f,rear},o,l,nav,r){
 const h=o.base,trim=o.trim
 if(nav)return
 doorLight(rear,.174,h,night,trim,l,3)
 for(let s of [-1,1]){
  sash(rear,.174+s*.884,h+1.097,.029,.444,1.948,1,trim,l,2)
  if(l===2)for(let i=-1;i<=1;i++)wood(rear,.174+s*.884,h+1.095+i*.433,.133,.47,.031,.044,trim)
 }
 light(f,-2.725,1.641,1.943,1.987,2,3,trim,l)
 light(f,3.289,1.647,2.006,1.983,2,3,trim,l)
 if(l){
  f.pole(.147,.241,3.428,.752,.014,night,M.METAL)
  f.pole(.147,.241,3.34,.094,.166,night,M.METAL,.044,8)
  f.ball(.147,3.312,.241,.077,0xffd497,M.GLASS)
 }
 // Each eave bracket consists of a wall cleat, a lookout and a diagonal.
 for(let [x,y] of [[-5.043,3.229],[-2.009,3.737],[.052,4.026],[2.148,3.715],[5.144,3.661]]){
  wood(f,x,y-.286,.064,.112,.727,.159,trim)
  wood(f,x,y,.246,.136,.147,.676,trim)
  if(l)f.beam([x,y-.547,.143],[x,y-.046,.492],.086,.103,trim,M.PLANK)
 }
 const q=f.sub(-7.739,-1.852,.736)
 q.box(0,1.521,.198,1.356,3.028,.481,o.color,M.STUCCO)
 q.box(0,3.626,.141,.813,2.072,.456,o.color,M.STUCCO)
 q.box(0,4.706,.141,.918,.093,.587,trim,M.STONE)
 q.box(0,2.782,.178,1.433,.092,.652,trim,M.PLANK)
 if(l){
  for(let s of [-1,1]){
   light(q,s*1.651,2.184,.916,.754,1,3,trim,l)
   q.beam([s*.613,2.813,.341],[s*.358,3.282,.304],.292,.221,o.color,M.STUCCO)
  }
  ivy(f,-3.567,.373,4.025,l,r,0x3c5535)
  ivy(f,3.783,.382,4.119,l,r)
  pots(f,-1.402,.307,r,l,.601,0xf0bfa9)
  downspout(f,-5.459,.045,3.165,trim,l)
 }
}

function cutRoof(row){
 const [x,z,p,,heights]=row[10]
 const f=facing(null,row),q=new Frame(null,x,z,row[9][0]),v=p.slice(0,27)
 // Trim the overhang around the bay before returning along the cut.
 for(let [a,b] of [[-7.154,-1.795],[-1.296,-1.795],[-1.296,.317]]){
  const [X,,Z]=f.p(a,0,b)
  v.push(round(((X-x)*q.u+(Z-z)*q.v)*1000),round(((Z-z)*q.u-(X-x)*q.v)*1000),4118)
 }
 v.push(...p.slice(30))
 const rim=Array.from({length:v.length/3},(_,i)=>i)
 return [x,z,v,[[0,0,rim]],heights,rim]
}

function arbor({f,rear},o,l,nav,r){
 const B=o.base
 clipped(f,l,nav,[[7.625,2.471,13.773,2.502,1.583,.701,0x475832]])
 if(nav){
  nav.rect(f,-5.833,.028,3.512,.332)
  nav.rect(f,-1.477,.028,.911,.332)
  return
 }
 doorLight(rear,-3.001,B,0x474b40,pine,l,3)
 for(let s of [-1,1])sash(rear,-3.001+s*.893,1.681,.03,.518,1.888,1,pine,l,3)
 light(rear,-5.849,1.766,2.021,1.844,2,3,pine,l)
 for(let x of [.163,2.114,4.056,6.37])
  light(f,x,1.796,1.269,1.689,1,3,green,l)
 wood(f,3.26,3.496,.145,8.681,.247,.483,green)
 wood(f,3.26,3.607,.238,8.917,.065,.572,0x80a097)
 wood(f,-4.249,3.007,.052,6.877,.209,.226,pine)
 wood(rear,-4.249,3.037,.036,6.774,.225,.172,green)
 for(let i=0;i<10;i++){
  const x=-7.219+i*.672
  wood(f,x,3.174,-.766,.089,.171,2.965,green)
  if(l)wood(f,x,3.187,.693,.11,.124,.183,tint(green,1.107))
 }
 if(l)for(let i=0;i<18;i++)
  wood(f,-4.251,3.292,-1.973+i*.141,6.612,.064,.06,tint(green,r.b(.838,1.076)))
 for(let [a,b] of [[-7.526,-3.958],[-2.049,-1.016]]){
  const x=(a+b)*.5
  f.box(x,.613,.029,b-a,1.14,.293,putty,M.STUCCO)
  f.box(x,1.196,.032,b-a+.039,.086,.342,fired,M.BRICK)
  for(let u of b-a<1.177?[(a+b)/2]:[a+.207,b-.207]){
   f.box(u,.674,.047,.488,1.312,.503,putty,M.STUCCO)
   f.box(u,1.354,.047,.559,.121,.579,fired,M.BRICK)
   f.pole(u,.037,1.371,1.614,.094,green,M.PLANK,.081,l?12:6)
   if(l)for(let y of [1.428,2.861])wood(f,u,y,.037,.197,.081,.197,pine)
  }
 }
 if(!l)return
 // Terracotta laid inside a blue-green timber frame.
 f.flat(-4.258,B+.022,-1.08,6.455,2.126,0xaf6246,M.BRICKWALK)
 sconce(rear,-1.469,2.494,.069,l)
 downspout(f,7.351,.049,3.708,green,l)
 for(let x of [-3.892,-2.124]){
  f.pipe([x,1.234,.144],[x,1.005,.949],.023,night,M.METAL)
  f.pole(x,.914,.181,.832,.022,night,M.METAL)
  for(let i=0;i<4;i++)f.pole(x,.276+.161*i,.403,.776-.046*i,.011,night,M.METAL)
  f.pipe([x,.473,.152],[x,.392,.93],.016,night,M.METAL)
 }
 chair(f.sub(-6.454,-.633,-.508,B+.037),0x98694b,l,r)
 pots(f,-5.206,-.437,r,l,.891,0xd25f41,B+.044)
 ivy(f,3.368,.677,8.811,l,r)
 ivy(f,-7.443,.799,6.627,l,r)
 if(l===2){
  for(let i=0;i<9;i++)wood(f,.253+i*.807,3.305,.161,.103,.178,.697,green)
  bush(f,-.238,.131,.619,.673,1.976,0x394d37,r,l,0xf2dba3)
 }
}

function apartments({f,rear,w},o,l,nav,r){
 const B=o.base,c=o.color,metal=0x979b9a,stain=0x684333
 if(nav){
  nav.rect(f,10.605,-3.196,1.328,6.913)
  nav.rect(f,1.693,2.353,2.671,1.073)
  return
 }
 doorLight(rear,4.538,B,0x69432b,0xd6cea7,l,2)
 course(f,0,.003,w,3.081,5.904,c,l,.179)
 for(let x of [-8.158,-4.998,-1.907,1.521,4.831,8.372]){
  // Sliding aluminium lights, a deep centre stile and a narrow reveal.
  for(let y of [1.792,4.986]){
   if(y<2&&x===4.831)continue
   const m=y>2,h=m?1.174:1.315,a=m?1.169:x===1.521?1.884:1.722
   sash(f,x,y,.024,a,h,2,metal,l,0,m?0x64767d:0x748185,false)
   if(l)wood(f,x,y,.116,.043,h,.067,0xa6acab)
  }
 }
 if(l){
  downspout(f,-.665,.041,5.916,metal,l)
  downspout(f,-9.731,.046,5.909,metal,l)
  sconce(f,5.564,2.271,.033,l)
  for(let x of [-7.221,1.16]){
   f.box(x,6.344,-2.973,.559,2.931,.699,fired,M.BRICK)
   f.box(x,7.764,-2.973,.658,.132,.794,0xb8876a,M.BRICK)
  }
 }
 // Exterior stair up the west wall. A gate across its upper landing.
 const q=f.sub(10.623,.247)
 const n=18,d=.276,rise=(3.196-.144)/n
 for(let j=0;j<n;j++){
  const y=.144+rise*(j+1)
  wood(q,0,y-.029,-d*(j+.5),1.174,.067,d+.024,stain)
  if(l)wood(q,0,y-rise*.5,-d*j,1.134,rise,.044,tint(stain,.837))
 }
 wood(q,0,3.128,-5.782,1.261,.134,1.683,stain)
 const side=f.sub(9.946,-5.548,-pi/2)
 doorLight(side,0,3.196,stain,c,l,0)
 for(let s of [-1,1]){
  const x=s*.568
  q.beam([x,.064,.031],[x,3.114,-4.981],.226,.123,stain,M.PLANK)
  q.beam([x,1.241,.129],[x,4.229,-4.985],.108,.097,stain,M.PLANK)
  wood(q,x,4.229,-5.735,.092,.103,1.688,stain)
  for(let z of [-4.966,-6.518])wood(q,x,2.138,z,.112,4.231,.112,stain)
  if(l)for(let j=0;j<n;j++){
   const z=d*j
   wood(q,x,.664+z*.6,-z,.048,1.087,.048,stain)
  }
 }
 if(!l)return
 ivy(f,-5.671,.816,8.019,l,r,0x44512d)
 ivy(f,8.011,.79,4.236,l,r,0x455435)
 // A small kitchen garden. Set low, uneven borders and a fan of stakes
 // into the soil and turn the white lattice diagonally against the wall.
 f.box(1.696,.219,2.357,2.69,.284,1.108,fired,M.BRICK)
 f.flat(1.694,.37,2.357,2.547,1.004,0x584433,M.SOIL)
 if(l===2){
  const rail=0xcfc7aa
  for(let s of [-1,1]){
   wood(f,s*.93,1.227,.465,.048,1.992,.051,rail)
   wood(f,0,1.227+s*.924,.465,1.906,.053,.061,rail)
  }
  for(let i=-6;i<=6;i++){
   const a=i*.138,h=.925-Math.abs(a)
   for(let s of [-1,1]){
    const y=1.227+s*a
    f.beam([a-h,y+s*h,.453],[a+h,y-s*h,.453],.027,.034,rail,M.PLANK)
   }
  }
  bush(f,-.517,.143,.768,.503,1.597,elm,r,l,0xc71f39)
 }
 for(let i=0;i<10;i++){
  const x=.512+i*.251,z=2.359+r.b(-.344,.33),h=r.b(.294,.646)
  bush(f,x,.378,z,r.b(.167,.267),h,tint(elm,r.b(.853,1.332)),r,l,i%3?0:0xed9146)
  if(l===2&&i%2){
   for(let s of [-1,1])f.beam([x+s*.188,.353,z+s*.156],[x-s*.054,1.338,z-s*.052],.025,.028,0xb19360,M.PLANK)
   tuft(f,x,.355,z,.417,h,r.pick([0xa39342,0x6b7e2a]),r)
  }
 }
 pots(f,5.758,.595,r,l,.714,0xe8b866)
}
