// 446 Forest, shingle and lap siding with a gambrel behind the gable.
// The paired front posts, arched light and tower follow the city's
// 2023 reconnaissance. The visible wall and ridge breaks are in 3DEP.
import {Frame} from './mesh.js'
import {M,pi,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,lathe,profile} from './carpentry.js'
import {hipped,downspout,course,transomDoor} from './woodwork.js'
import {pair,skin,border,landing} from './eastHomeParts.js'
import {bush,tuft} from './garden.js'

const h=pi/2,body=0x83928c,lap=0x8e9d95,shingle=0x93a29e
const white=0xf2efe4,roof=0x665d54,cap=0x636b65,edge=0x4d5957
const stone=0x999e98,foundation=0x78837c,olive=0x4a663f,ash=0x67746d
const step=.927,eave=4.704
const gambrel=[[-6.112,4.612],[-3.066,7.209],[.046,8.362],[3.083,7.233],[5.934,4.612]]
function roofForms(f,l){
 const main=f.sub(440.238,308.943,-h)
 profile(main,gambrel,12.416,roof,body,cap,l,M.SHAKE,M.ROOF,.314)
 const g=f.sub(436.67,302.593,pi)
 profile(g,[[-3.718,4.722],[0,8.125],[3.729,4.722]],5.193,roof,shingle,edge,l,M.SHAKE,M.ROOF,.292)
 g.box(0,4.553,-2.12,7.396,.168,5.188,edge,M.PLANK)
 g.box(0,4.656,-2.12,7.452,.093,5.18,cap,M.PLANK)
 g.box(-.031,4.282,-.133,6.967,.668,.388,body,M.SHAKE)
 g.box(.087,4.026,.047,6.856,.089,.106,cap,M.PLANK)
 sash(g,0,5.734,.016,2.542,1.076,2,white,l,0,0x969c94,false)
 if(l){
  g.front(0,5.733,.069,2.412,.99,0x9a9a8e,M.BLINDS)
  g.box(0,5.743,.115,.082,1.024,.061,white,M.PLANK)
  for(let s of pair){
   let x=s*1.219
   g.box(x,5.734,.091,.071,.999,.043,white,M.PLANK)
  }
  g.box(0,5.141,.059,2.731,.046,.187,white,M.PLANK)
 }
 // A nearly flush attic eyebrow above the single double-hung window.
 const a=f.sub(431.69,303.785,pi),w=1.809
 a.box(0,5.674,-.524,w,.759,1.112,body,M.SHAKE)
 a.box(0,6.089,-.651,w+.083,.112,1.448,cap,M.PLANK)
 a.box(0,6.139,-.652,w+.109,.051,1.533,roof,M.ROOF)
 a.arch(0,5.408,.059,w-.094,.524,white,M.PLANK,16)
 a.arch(0,5.439,.072,w-.222,.425,0x525853,M.WINDOW,14)
 a.box(0,5.371,.086,w+.023,.107,.147,white,M.PLANK)
 if(l){
  a.ring(0,5.417,.101,w*.479,.529,.069,white,M.PLANK,19)
  for(let s of pair)a.box((w*.5-.016)*s,5.549,.081,.065,.364,.106,white,M.PLANK)
 }
 // The lower rear addition fits under the extended break of the roof.
 const q=f.sub(436.348,322.117)
 q.box(0,7.046,-5.118,9.217,.236,10.632,cap,M.PLANK)
 q.flat(0,7.181,-5.118,9.291,10.663,roof,M.ROOF)
 q.box(0,3.779,1.211,9.302,.171,3.414,cap,M.PLANK)
 q.flat(0,3.881,1.202,9.424,3.538,roof,M.ROOF)
 if(l)for(let [x,z,t] of [[436.299,308.122,8.673],[430.474,310.166,8.77],[432.417,307.361,8.349],[434.576,317.943,7.56]]){
  f.pole(x,z,t-.996,.993,.091,0x928979,M.METAL)
  f.pole(x,z,t-.041,.067,.12,0x9c948a,M.METAL)
 }
}
function flared(q,l,w,base,top,c){
 const count=l===2?5:2
 for(let i=0;i<count;i++){
  const dz=.134*(1-i/count)**1.42
  q.box(0,base+(i+.5)*(top-base)/count,dz/2,w+2*dz,(top-base)/count+.006,.026+dz,tint(c,.975+i*.033),M.CLAP,31)
 }
 q.box(0,base,.061,w+.235,.042,.179,cap,M.PLANK,31)
}
function tower(f,l,z,theta){
 const q=f.sub(428.897,z,theta)
 skin(q,0,-1.395,2.363,2.711,.054,6.386,shingle,M.SHAKE)
 q.box(0,.394,-.393,2.402,.749,.994,foundation,M.CLAP,31)
 q.box(0,2.512,-.209,2.367,3.381,.658,body,M.CLAP)
 flared(q.sub(0,.145),l,2.352,.787,1.355,lap)
 course(q,0,.128,2.319,1.348,4.114,body,l,.119)
 q.box(0,3.971,-.019,2.422,.884,.355,shingle,M.SHAKE,31)
 q.box(0,4.396,-.183,2.603,.183,.938,cap,M.PLANK)
 q.box(0,4.451,-.249,2.711,.102,1.226,roof,M.ROOF)
 q.box(0,5.394,-.121,2.25,1.811,.342,ash,M.PLANK)
 sash(q,0,5.367,.052,1.879,1.333,1,white,l,0,0x787e78,false)
 q.front(0,5.631,.101,1.81,.811,0x898c85,M.BLINDS)
 q.front(0,5.013,.102,1.804,.359,0x788079,M.BLINDS)
 q.box(0,5.197,.121,1.876,.063,.081,edge,M.PLANK)
 q.box(0,4.593,.142,2.592,.071,.474,cap,M.PLANK)
 if(l)for(let s of pair){
  q.box(s*1.012,5.383,.132,.146,1.535,.071,white,M.PLANK)
  q.box(s*1.007,6.011,.139,.264,.269,.123,white,M.PLANK)
 }
 // Delicate looped tracery over the three long lower lights.
 q.front(0,2.349,.161,1.895,1.817,0xbcb9aa,M.WINDOW,[0,0,1,1])
 q.front(0,2.118,.174,1.804,1.111,0xb7b6ab,M.BLINDS)
 for(let s of pair){
  q.box(s*.916,2.369,.193,.091,1.794,.133,white,M.PLANK)
  q.box(s*.329,2.095,.196,.034,1.174,.046,white,M.PLANK)
  q.box(s*1.058,2.339,.208,.152,1.783,.181,edge,M.PLANK)
  q.box(s*1.059,1.479,.206,.204,.155,.221,cap,M.PLANK)
 }
 for(let y of [1.477,2.689,3.261])q.box(0,y,.197,1.861,.069,.137,white,M.PLANK)
 for(let y of [1.403,3.348])q.box(0,y,.196,2.483,.119,.293,white,M.PLANK)
 if(l)for(let i=-2;i<3;i++){
  const x=i*.336
  for(let s of pair){
   function pt(j){
    const t=j/7
    return [x+s*.195*sin(t*pi)**.79,2.706+.548*t,.253]
   }
   for(let j=0;j<7;j++)q.beam(pt(j),pt(j+1),.017,.019,white,M.PLANK)
  }
 }
 hipped(q.sub(0,-1.442),3.364,3.384,6.373,7.821,roof,edge,l,.361)
}
function porch(f,l){
 const g=f.sub(435.198,302.759,pi)
 // Deep pocket below the wide shingle band.
 skin(g,0,-2.534,4.235,.295,.223,4.347,0x738682)
 skin(g,0,-1.157,4.189,2.882,.026,step,foundation)
 g.box(0,step+.03,-1.122,4.321,.093,2.871,ash,M.PLANK)
 g.box(0,3.995,-1.228,4.263,.135,2.794,edge,M.PLANK)
 g.box(.979,1.147,.055,2.196,.833,.333,body,M.CLAP,31)
 g.box(1.912,1.082,-.897,.306,.968,2.429,body,M.CLAP,31)
 g.box(.989,1.587,.112,2.271,.092,.435,edge,M.PLANK)
 g.box(1.921,1.594,-.859,.377,.087,2.448,edge,M.PLANK)
 flared(g.sub(.964,.217),l,2.188,.781,1.054,lap)
 g.box(.991,.464,.182,2.234,.729,.307,foundation,M.CLAP,31)
 for(let [x,z] of [[.01,.149],[.279,.149],[1.732,.147],[1.968,.147],[1.969,-.137]]){
  lathe(g,x,z,1.638,2.309,.072,cap,l)
  if(l===2)for(let y of [1.669,3.856])g.box(x,y,z,.179,.124,.178,edge,M.PLANK)
 }
 if(l)sign(g,.058,1.448,.236,.196,.069,'446',white,'Sans',626,3,false,true)
 transomDoor(g.sub(-.419,0),-2.364,step+.051,0x233739,ash,l,0)
 g.box(-.428,3.328,-2.292,1.287,.411,.089,ash,M.PLANK)
 g.front(-.428,3.324,-2.242,1.124,.286,0x7b8b83,M.WINDOW)
 sash(g,1.216,2.324,-2.396,1.059,1.813,1,white,l,1,0xa4a99d)
 g.box(-.416,1.816,-2.125,.411,.064,.056,0x93866b,M.METAL)
 if(l){
  g.box(-.341,3.814,-1.157,.213,.26,.213,trimBrass,M.METAL)
  g.box(-.341,3.826,-1.158,.18,.172,.223,0xf7d6a1,M.GLOW)
  g.box(-.341,3.671,-1.157,.23,.026,.229,trimBrass,M.METAL)
  for(let i=0;i<6;i++){
   const q=g.sub(-2.102,-(.677+i%3*.293),-h,i<3?1.944:2.311)
   q.box(0,0,.073,.278,.313,.138,edge,M.METAL)
   q.front(0,.061,.149,.229,.033,0x242728)
   q.front(0,-.053,.149,.081,.033,lightBrass)
  }
  g.flat(-.369,step+.088,-1.838,1.182,.686,0x474539,M.FABRIC)
 }
 landing(g.sub(-1.092,.335),l,1.992,1.364,step+.076,5,stone)
}
const trimBrass=0x6d5f49,lightBrass=0xc9b690


function walks(f,l){
 const concrete=0xb2aa96
 // The path bends west the last few metres before the sidewalk.
 const center=t=>436.274-2.398*(1-3*t*t+2*t*t*t)
 for(let i=0;i<12;i++){
  function v(t,w){
   return f.p(center(t)+w*(.646+.296*t*t*t),.147,292.314+t*8.862)
  }
  f.b.quad(v((i+.995)/12,-1),v((i+.995)/12,1),v(i/12,1),v(i/12,-1),tint(concrete,.978+.016*((i*7)%3)),M.CONCRETE)
 }
 f.flat(439.261,.142,295.317,3.764,12.189,0x756e61,M.CONCRETE)
 for(let i=0;i<7;i++)f.flat(439.268,.149,290.108+1.729*i,3.752,1.716,tint(concrete,.975+(i%3)*.022),M.CONCRETE)
 f.flat(439.267,.135,301.972,3.679,1.254,0x716653,M.SOIL)
 f.flat(426.953,.143,308.598,1.136,32.544,0xaa9c8c,M.CONCRETE)
 if(l===2)for(let j=0;j<27;j++)f.flat(426.94,.146,292.849+1.133*j,1.126,.023,0x796e61)
 const q=f.sub(426.164,309.589,-h),n=16
 q.box(0,.831,0,n*2.011,1.422,.109,0x806453,M.PLANK,31)
 q.box(0,1.823,0,n*2.011,.121,.168,0x7f6b54,M.PLANK,31)
 q.box(0,1.336,0,n*2.011,.118,.154,0x8e735c,M.PLANK)
 if(l)for(let i=0;i<=n;i++){
  const x=2.011*(i-n/2)
  q.box(x,.998,0,.127,1.831,.127,0x665440,M.PLANK,31)
  q.box(x,1.923,0,.17,.061,.166,0x806750,M.PLANK,31)
  if(i!==n)for(let j=0;j<5;j++)for(let s of pair){
   const a=x+.21+.394*j
   q.beam([a-.191*s,1.366,.041],[a+.188*s,1.801,.041],.039,.034,0x9d7d62,M.PLANK)
  }
 }
 // The 2023 survey shows one tightly pruned round shrub on several
 // slender branches and two smaller shrubs below the clapboard wall.
 const R=rng(446.517)
 f.flat(431.224,.132,302.136,7.813,1.303,0x735645,M.SOIL)
 f.flat(431.409,.129,302.982,1.121,1.265,0x735645,M.SOIL)
 for(let s of pair){
  f.pipe([437.985,.145,300.958],[438.024+s*.238,1.266,301.044],.041,0x624e38,M.BARK,.018,7)
  f.pipe([437.993,.464,300.981],[437.914+s*.488,1.456,300.896],.025,0x73634c,M.BARK,.021,7)
 }
 if(l){
  bush(f,438.032,1.104,300.937,1.326,1.041,0x4e6031,R,l)
  bush(f,438.113,1.337,300.832,.833,.798,0x5a6b39,R,l)
  bush(f,440.438,.13,301.751,.744,1.516,olive,R,l)
  bush(f,435.026,.131,301.59,.459,.746,0x83923e,R,l)
  bush(f,431.296,.229,302.716,.501,.723,0x435233,R,l)
  for(let i=0;i<9;i++)tuft(f,427.891+i*.469,.14,301.749,.518,.201,0x657541,R)
  for(let t of [0,.173]){
   f.pole(431.478+t,302.87,.141,.35,.027,ash,M.METAL,.027,6)
   f.box(431.485+t,.435,302.875,.104,.184,.103,cap,M.METAL)
  }
 }
 border(f.sub(439.518,325.762),l,3.141,1.115,1.551,olive,0,92,true)
}
export function forest446(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,436.275,301.671,2.087,1.569,.065)
  nav.rect(f,428.897,302.894,2.531,.967,.07)
  nav.rect(f,426.169,309.586,.144,32.316,.046)
  nav.disc(438.027,300.959,.309)
  return
 }
 const n=(x,z)=>f.sub(x,z,pi)
 skin(f,434.117,310.357,12.31,9.961,.041,eave,lap)
 skin(f,430.579,304.413,5.538,2.082,.038,4.642,lap)
 skin(f,438.759,304.093,2.94,2.698,.037,4.605,lap)
 skin(f,428.966,306.171,2.453,4.276,.049,6.131,shingle,M.SHAKE)
 skin(f,436.112,318.514,8.483,7.331,.054,7.123,body)
 skin(f,436.506,323.271,8.314,3.72,.035,3.781,lap)
 skin(f,434.132,309.091,12.585,11.323,.063,.717,foundation)
 skin(f,438.828,303.68,3.057,2.081,.057,.778,foundation)
 skin(f,431.705,303.97,2.903,1.347,.069,.758,foundation)
 // The entrance is a recess beneath the left-hand gable.
 roofForms(f,l)
 tower(f,l,302.959,pi)
 tower(f,l,314.98,0)
 porch(f,l)
 const mid=n(431.732,303.379)
 sash(mid,0,2.481,.006,.924,2.061,1,white,l,1,0x90958a,false)
 course(mid,0,.005,2.669,.778,4.604,lap,l,.115)
 course(mid,0,.087,2.647,.118,.726,foundation,l,.178)
 mid.box(.551,.469,.119,.547,.215,.102,0x393e37,M.METAL)
 if(l)for(let i=0;i<3;i++)mid.box(.55,.371+i*.074,.178,.534,.027,.057,edge,M.METAL)
 const left=n(438.819,302.742)
 sash(left,.063,2.911,.014,1.548,.911,1,white,l,0,0x8a8c80,false)
 if(l)left.front(.073,2.919,.043,1.445,.819,0x817970,M.BLINDS)
 course(left,0,.003,2.861,.761,4.531,lap,l,.114)
 downspout(mid,-1.157,0,4.619,cap,l,.365)
 for(let s of pair){
  const side=f.sub(s>0?440.281:427.946,309.059,-s*h)
  if(s>0)for(let x of [-4.881,-1.975,.718,3.782])sash(side,x,2.433,.023,1.286,2.084,1,white,l,1)
  else for(let x of [-1.771,1.746])sash(side,x,2.378,.071,1.437,2.101,1,white,l,1)
  sash(side,0,6.559,s>0?-.034:.134,2.164,1.359,2,white,l,0)
  if(s<0)for(let z of [304.596,313.312]){
   const flank=f.sub(427.697,z,h)
   sash(flank,0,2.467,0,1.216,1.763,1,white,l,1)
   sash(flank,0,5.279,0,1.411,1.142,1,white,l,0)
  }
  const rear=f.sub(s>0?440.358:431.856,318.451,-s*h)
  for(let x of [-1.753,1.722])for(let i of [0,1])sash(rear,x,2.191+i*3.164,0,1.084,1.688,1,white,l,1)
 }
 for(let x of [434.143,437.833])sash(f,x,5.458,322.184,2.198,1.384,2,white,l)
 sash(f,436.467,2.196,325.141,2.369,1.594,2,white,l)
 transomDoor(f.sub(433.657,325.136),0,.204,edge,white,l,2)
 walks(f,l)
}

