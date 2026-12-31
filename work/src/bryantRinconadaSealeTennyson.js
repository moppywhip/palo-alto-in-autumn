// Southeast of Tennyson. Behind the trellised garage four paired
// casements sit high in the west wall. The two long hips frame a
// membrane roof below the stacks. The front gable returns to that well.
import {M,pi,sin,cos} from './palette.js'
import {N,W,E,S,both,rect,walls,gableZ,hipX,hipZ,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,fan,porchLight,drain,vent} from './bryantNeighborsTrim.js'
import {strip,slab,stoop,row} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {finish,trim,pale} from './bryantRinconadaSealeTriple.js'

const plan=[
 193.087,1851.978,193.087,1866.154,198.287,1866.154,198.287,1863.127,
 205.929,1863.127,205.929,1865.81,211.82,1865.81,211.82,1852.126,
 206.473,1852.126,206.473,1849.515,198.117,1849.515,198.117,1851.978]
const eave=6.958,roof={...finish,trim:0xe8e0cc,roof:0x77716b}
const passage=rect(191.206,1848.927,192.956,1851.716)
const annex=rect(185.33,1860.593,190.786,1868.293)
const pavilion=rect(196.836,1888.357,207.197,1893.94)
const wood=0x553d2f,dark=0x675548,stone=0xd7c3a6
const westBay=[193.522,1866.131,193.522,1867.32,194.631,1868.116,
 196.676,1868.116,197.784,1867.321,197.784,1866.131]
const eastBay=[206.982,1865.79,206.982,1867.012,208.229,1867.947,
 208.942,1867.947,210.457,1866.862,210.457,1865.79]
const gallery=rect(198.266,1863.109,205.942,1866.515)
const pool=rect(185.457,1868.998,190.714,1893.463)
function ridge(f,l){
 hipZ(f,l,roof,192.599,1851.484,199.126,1866.507,6.937,8.324,3.238,3.323)
 hipZ(f,l,roof,205.622,1851.562,212.291,1866.391,6.924,8.302,3.143,3.288)
 hipX(f,l,roof,192.636,1851.496,212.303,1858.471,6.966,8.352,3.169,3.291)
 gableZ(f,l,{...roof,inset:.466,spring:6.932},197.639,1849.061,206.948,1857.718,
  7.035,8.862,1849.515,1857.66)
 f.box(202.482,7.215,1859.653,10.812,.752,5.873,0xb5afa4,M.ROOF,31)
 shed(f.sub(202.139,1863.507),l,roof,8.332,1.678,7.005,7.731)
 for(const [x,z,w,d,h]of [[198.592,1861.647,1.054,1.372,9.786],[205.932,1862.431,1.189,1.078,9.658],
  [208.126,1857.407,.88,1.036,9.521],[203.47,1857.968,.746,.701,8.477]])
  chimney(f,l,x,z,w,d,h,pale,M.STUCCO,7.14)
 if(l){
  for(const x of [199.358,204.828]){
   f.box(x,7.657,1859.997,1.063,.19,1.18,0x918b85,M.METAL)
   f.box(x,7.836,1859.997,.984,.172,1.062,0x9caeb1,M.GLASS)
  }
  for(const p of [[198.667,1858.936],[202.332,1858.273],[206.423,1859.593],[207.342,1865.354]])
   f.pole(p[0],p[1],7.577,.489,.081,0x665d4e,M.METAL,.088,7,true)
 }
 // Short copper flashing at the wall above the south gallery.
 shed(f.sub(202.379,1864.237),l,{...roof,roof:0x615a4f},3.011,1.277,6.237,6.481)
 hipX(f,l,roof,197.983,1862.96,206.231,1867.454,3.869,4.374,1.469,1.694)
 hipX(f,l,roof,193.118,1865.922,198.294,1868.443,3.429,4.277,1.852,1.736)
 hipX(f,l,roof,206.508,1865.513,210.915,1868.594,3.508,4.201,1.463,1.349)
}

function cornice(q,l,w){
 q.box(0,6.45,.055,w,.157,.203,0xd8cdb3,M.STUCCO,29)
 q.box(0,6.557,.121,w+.061,.058,.271,pale,M.STUCCO,29)
 q.box(0,6.827,.213,w+.311,.092,.438,0xe6dac5,M.PLANK)
 if(!l)return
 const n=Math.round(w/.271)
 for(let i=0;i<n;i++)q.box(w*((i+.5)/n-.5),6.693,.141,.098,.22,.272,trim,M.PLANK,45)
}
function elevations(f,l){
 const west=f.sub(193.084,1859.066,W),east=f.sub(211.824,1858.968,E)
 for(const [e,w]of [[west,14.176],[east,13.684]]){
  cornice(e,l,w)
  for(const u of [-5.538,-1.971,1.627,5.122]){
   lights(e,l,u,5.341,.963,1.397,2,3,0xf6ecda)
   e.box(u,4.598,.095,1.269,.081,.251,trim,M.STONE)
   if(e===east||u>1)lights(e,l,u,2.213,1.112,1.764,2,3,trim)
  }
  for(const s of both)drain(e,l,s*(w*.5-.271),6.491,dark)
 }
 const q=f.sub(202.295,1849.511,N)
 cornice(q,l,8.356)
 q.box(0,6.972,.251,9.068,.122,.529,pale,M.PLANK)
 q.box(0,7.114,.29,8.726,.139,.412,0xdccbae,M.STUCCO)
 vent(q,l,0,7.769,1.218,.48,trim)
 entry(q,l,.471,wood,trim,1.416,2.588,3)
 fan(q,l,0,3.167,1.532,.59,trim,5)
 for(const s of both){
  q.box(s*1.242,2.111,.127,.288,3.681,.291,pale,M.STUCCO,29)
  q.box(s*1.242,3.894,.138,.388,.158,.404,trim,M.STUCCO,29)
  porchLight(q,l,s*1.757,2.187,dark)
  for(const y of [2.109,5.244])lights(q,l,s*2.922,y,1.108,1.522,2,3,trim)
 }
 q.box(0,3.998,.217,3.188,.149,.624,trim,M.STONE)
 lights(q,l,0,5.385,1.42,1.516,2,3,trim)
 for(const [x,z,w]of [[195.602,1851.974,5.026],[209.147,1852.122,5.32]]){
  const n=f.sub(x,z,N)
  cornice(n,l,w)
  for(const u of both)for(const y of [2.182,5.361])lights(n,l,u*1.137,y,1.106,1.549,2,3,trim)
 }
 const s=f.sub(202.108,1863.131)
 for(const u of [-2.382,0,2.382])lights(s,l,u,5.475,1.049,1.46,2,3,trim)
 for(const [x,z]of [[195.696,1866.157],[208.871,1865.813]])
  lights(f.sub(x,z),l,0,5.337,2.067,1.693,3,3,trim)
 for(const p of [westBay,eastBay,gallery])walls(f,p,p===gallery?3.983:3.801,finish)
 for(const [x,z,w]of [[195.644,1868.121,1.712],[208.57,1867.953,.534]])
  lights(f.sub(x,z),l,0,1.868,w,2.313,w>1?3:1,3,trim)
 lights(f.sub(202.108,1866.519),l,0,1.916,5.817,2.846,6,4,trim)
}

// Two small hipped roofs and one near-level connector are absent
// in the city outlines but visible in both the scan and the aerial.
function secondary(f,l){
 walls(f,annex,2.647,finish)
 hipZ(f,l,finish,184.683,1859.798,191.121,1868.655,2.501,3.493,3.554,2.819)
 lights(f.sub(190.792,1864.443,E),l,0,1.617,2.243,1.331,3,2,trim)
 walls(f,pavilion,2.695,finish)
 hipX(f,l,finish,196.378,1887.846,207.614,1894.398,2.609,3.751,3.531,3.447)
 const p=f.sub(202.019,1888.353,N)
 for(const u of [-3.213,0,3.213])lights(p,l,u,1.36,2.46,1.846,3,3,trim)
 walls(f,passage,[[3.001,3.078],[3.078,2.453],[2.453,2.432],[2.432,3.001]],finish)
 shed(f.sub(193.092,1850.351,E),l,finish,3.522,2.331,2.442,3.31)
 shed(f.sub(188.197,1860.041),l,finish,7.739,2.131,2.924,3.318)
 f.box(192.126,3.095,1855.542,2.363,.179,6.853,0x8c8475,M.ROOF)
 for(const z of [1852.329,1858.36])f.box(191.904,1.567,z,.18,3.01,.189,trim,M.PLANK,15)
}

const round=(x,z,r)=>Array.from({length:24},(_,j)=>[x+r*cos(j*pi/12),z+r*sin(j*pi/12)]).flat()
const grounds=[
 strip(200.897,1835.731,203.638,1849.526,stone,M.TRAVERTINE,.15),
 ...stoop(202.295,1849.526,N,3.483,1.588,.471,2.717,.317,stone,M.TRAVERTINE,.15),
 strip(185.107,1858.211,218.793,1866.516,stone,M.TRAVERTINE,.137),
 strip(185.132,1866.516,215.002,1894.287,0x709046,M.GRASS,.124),
 strip(190.909,1858.213,192.016,1893.958,stone,M.TRAVERTINE,.146),
 slab(pool,0x558686,M.CREEK_WATER,.147),
 strip(193.542,1871.317,215.694,1872.667,stone,M.TRAVERTINE,.142),
 strip(201.531,1866.451,203.003,1888.521,stone,M.TRAVERTINE,.143),
 strip(198.286,1866.443,205.912,1868.918,stone,M.TRAVERTINE,.145),
 slab(round(202.275,1871.842,2.832),0xe1cfb2,M.STONE,.148)
]
export const tennyson310=property({
 id:50352,plan,top:eave,siding:finish,
 extent:[183.13,1835.641,222.374,1895.119],grounds,
 posts:[[191.904,1852.329,.13],[191.904,1858.36,.13],[202.275,1871.842,.913]],
 fences:[
  [184.673,1858.216,191.314,1858.216,2.317,M.STUCCO,pale,.138],
  [221.887,1834.773,221.887,1895.015,1.938,'hedge',0x43572c,.721],
  [181.431,1894.879,221.88,1894.879,1.737,'cedar',0x92755a,.144]
 ],
 beds:[
  ...row(193.111,1869.674,198.525,1869.674,6,.631,1.046,0x667335,0xffd2af),
  ...row(205.879,1869.766,211.385,1869.766,6,.633,1.061,0x607438,0xdab275),
  ...row(192.92,1874.538,199.321,1874.538,7,.639,.97,0x455d25),
  ...row(205.116,1874.538,211.383,1874.538,6,.639,.964,0x495e31),
  ...row(201.441,1871.878,203.087,1871.857,3,.554,1.114,0x6e7b39,0xdfc085)
 ],
 barriers(g){
  for(const p of [westBay,eastBay,gallery,passage,annex,pavilion,pool])g.poly(p)
 },
 build(f,l){
  ridge(f,l)
  elevations(f,l)
  secondary(f,l)
  f.b.poly([rect(185.231,1868.795,190.933,1893.684),pool],.174,0xceb899,M.STONE)
  f.b.poly([round(202.275,1871.842,1.103),round(202.275,1871.842,.922)],.201,stone,M.STONE)
 }
})
