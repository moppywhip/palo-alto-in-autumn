// 469 Grant. The street galleries run straight past the stair slot.
// Both landing lights and the rail at the far side show through it.
import {pi,M,rng,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {guard,site} from './calBirchJoinery.js'
import {hips,slider} from './calWestGrantHouses.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {sign} from './atlas.js'
import {yard} from './calGrantSouthPaving.js'
import {globe} from './calBirchAshCorners.js'
import {fleet} from './calWestGrantParking.js'
import {span,square,skirt,facet} from './willowApproachCraft.js'

const tan=0xd2b586,shade=0xae8e66,gutter=0x8e6947,stone=0xb6a58b
const rail=0x342f28,white=0xeadfc8,asphalt=.135
const front=f=>f.sub(-123.332,225.784,pi+.008623)
const floors=[.184,2.828,5.481]
function railing(q,l,x,z,X,Z,y){
 const p=span(q,x,z,X,Z),n=Math.ceil(p.len/2.187)
 p.box(0,y+1.033,0,p.len,.051,.073,rail,M.METAL)
 p.box(0,y+.113,0,p.len,.043,.037,rail,M.METAL)
 for(let j=0;j<=n;j++){
  const u=p.len*(j/n-.5)
  p.box(u,y+.511,0,.044,1.036,.054,rail,M.METAL,15)
 }
 const count=Math.round(p.len/(l?.137:.248))
 for(let j=1;j<count;j++){
  const u=p.len*(j/count-.5)
  if(Math.abs(j*n/count-Math.round(j*n/count))*p.len/n<.058)continue
  p.box(u,y+.562,0,l?.019:.025,.911,.025,rail,M.METAL,15)
 }
}

function leaf(p,l,j){
 const glaze=[0x405152,0x4b5b5e,0x626352,0x49544d]
 const dark=[0x774736,0x57382d,0x62432e,0x613c27]
 p.front(0,1.076,.018,1.104,2.193,white,M.PLANK)
 p.front(0,1.046,.033,1.008,2.114,dark[j%4],M.PLANK)
 if(l){
  p.front(.187,1.653,.04,.353,.316,glaze[j%4],M.WINDOW)
  p.front(.187,1.504,.046,.359,.039,0xb79461,M.CHROME)
  p.box(-.391,1.007,.063,.048,.177,.06,0xc4ad7c,M.CHROME,61)
  p.ball(-.39,.993,.113,.043,0xbe9d61,M.CHROME,.041,.05,6)
  p.box(.661,1.941,.093,.132,.194,.201,white,M.METAL,61)
  p.front(.661,1.932,.198,.114,.139,0xffdea2,M.GLOW)
  if(l===2)p.flat(.103,.012,.296,.793,.417,[0x7e623b,0x6e4430,0x815b35][j%3],M.FABRIC)
 }
}
function entrance(p,l){
 const glass=0x2b3634
 p.box(0,1.36,-.19,2.417,2.72,.341,glass,M.WINDOW,15)
 p.front(0,1.171,.036,1.254,2.334,white,M.METAL)
 p.front(0,1.168,.044,1.107,2.232,glass,M.WINDOW)
 p.front(0,.114,.068,1.157,.181,white,M.METAL)
 for(let s of [-1,1]){
  p.box(s*1.182,1.218,.034,.059,2.457,.193,white,M.METAL,15)
  p.box(s*.593,1.138,.061,.068,2.276,.086,white,M.METAL,13)
  p.front(s*.89,.695,.041,.496,.046,white,M.METAL)
  p.box(s*.902,.061,.032,.574,.13,.143,white,M.METAL,31)
 }
 p.box(0,2.323,.038,2.382,.076,.159,white,M.METAL,63)
 p.front(0,2.122,.062,.527,.167,0x4c3024,M.PLANK)
 sign(p,0,2.121,.076,.408,.128,'469',0xf1eacc,'Sans',640,2)
 if(l){
  p.box(-.461,1.154,.124,.037,.455,.05,white,M.METAL,63)
  p.box(-1.492,1.409,.237,.354,.654,.148,0x4f4838,M.METAL,61)
  for(let i=0;i<5;i++)p.front(-1.49,1.461-i*.073,.316,.291,.031,0xa9a08d,M.METAL)
  p.front(-1.495,1.602,.319,.266,.126,0x293231,M.WINDOW)
  p.flat(0,.013,.563,1.156,.72,0x544336,M.FABRIC)
 }
}
function stair(q,l){
 const width=2.396,z=6.201
 entrance(q.sub(0,z,0,floors[0]),l)
 // Return walls show the depth of the slice through the middle of the
 // cream block. In the upper slots the rear rail is visible against sky.
 for(let i=0;i<3;i++){
  const y=floors[i],h=(floors[i+1]||8.099)-y
  if(i){
   q.box(0,y-.1,3.811,width,.2,4.964,tint(stone,.733),M.CONCRETE,63)
   q.box(0,y-.1,-4.669,width,.2,3.48,tint(stone,.747),M.CONCRETE,63)
  }
  q.box(0,y+h-.171,4.368,.447,.096,.128,0xfde7b1,M.GLOW)
  if(i)railing(q,l,-1.189,-6.024,1.19,-6.024,y)
  if(i===2)break
  for(let sign of [-1,1]){
   const s=sign
   const base=y+h*(sign===-1?0:.5),a=h*.5/8
   for(let n=0;n<8;n++){
    const z=1.292*(sign===1?-1:1)+n*.37*sign
    q.box(s*.54,base+(n+.572)*a,z,1.031,a-.001,.37,stone,M.CONCRETE,63)
   }
   q.beam([.055*s,base+.81,-1.426*sign],[.055*s,base+h*.5+.81,1.423*sign],.061,.047,rail,M.METAL)
   if(l)for(let k=0;k<5;k++)q.box(.053*s,base+.429+h*k*.125,(.714*k-1.419)*sign,.037,.871,.047,rail,M.METAL,15)
  }
  q.box(0,y+h*.5-.101,-2.198,2.312,.194,1.464,stone,M.CONCRETE,63)
 }
}
function gallery(q,l,i){
 const y=floors[i],front=6.37
 q.box(0,y-.104,7.59,40.439,.208,2.591,stone,M.CONCRETE,63)
 q.box(0,y-.088,8.868,40.463,.201,.172,gutter,M.PLANK,63)
 railing(q,l,-20.078,8.797,20.078,8.797,y)
 for(let s of [-1,1])railing(q,l,s*20.091,6.292,s*20.091,8.754,y)
 for(let j=0;j<14;j++){
  const x=(j-6.5)*2.983
  q.box(x,y-.194,7.529,.113,.238,2.557,shade,M.PLANK)
 }
 for(let s of [-1,1]){
  // Door and adjacent sidelight form one unit every other bay. A single
  // fixed light breaks up each long stretch between those assemblies.
  const p=q.sub(0,front,0,y)
  for(let j=0;j<3;j++){
   const x=(3.252+j*5.981)*s,k=j+(i-1)*3+(s>0?6:0)
   leaf(p.sub(x,0),l,k)
   slider(p,l,x+1.282*s,.336,1.144,1.78,k,white)
   slider(p,l,x+3.348*s,1.014,1.377,1.104,k+1,white)
  }
  for(let j=0;j<3;j++)q.box(s*(2.688+j*7.231),y-.232,7.723,.576,.081,.095,0xffe1b4,M.GLOW)
 }
}
function apartments(f,l,g){
 const q=front(f)
 if(g){
  for(let s of [-1,1])g.rect(q,s*10.344,.031,18.319,12.818)
  g.rect(q,0,-.163,2.42,12.829)
  return
 }
 const roof=hips(q.sub(0,0,pi/2),l,8.846,20.875,8.152,9.487,0x956f4f,0x9c6e48,12.042,.144)
 for(let s of [-1,1]){
  q.box(s*10.354,4.032,0,18.302,7.95,12.74,tan,M.STUCCO,15)
  const p=q.sub(0,6.37)
  for(let j=0;j<5;j++)slider(p,l,s*(2.683+j*3.962),1.204,1.717,.969,j+1)
  p.front(s*10.369,.33,.011,18.239,.416,shade,M.STUCCO)
  p.box(s*19.303,4.047,.143,.091,7.811,.099,gutter,M.METAL,15)
  const end=q.sub(s*19.505,0,-s*pi/2)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   const small=j===1
   slider(end,l,3.95*(j-1),floors[i]+(small?1.587:1.047),small?.649:1.558,small?.574:1.129,i+j+2)
  }
  const rear=q.sub(0,-6.37,pi)
  for(let i=0;i<3;i++){
   for(let j=0;j<5;j++){
    const x=s*(3.112+j*3.853)
    const service=j===1||j===3
    slider(rear,l,x,floors[i]+(service?1.392:.947),service?1.097:1.768,service?.722:1.14,i*3+j+(s===-1?3:0))
    if(l&&service)rear.front(x+1.417*s,floors[i]+1.791,.026,.249,.141,0x706048,M.FLUTED_METAL)
   }
   rear.front(s*10.359,floors[i]+.026,.012,18.247,.13,shade,M.STUCCO)
  }
  for(let u of [5.314,18.92]){
   rear.pole(u*s,.117,.133,7.742,.062,gutter,M.METAL,.061,7)
   rear.pipe([u*s,7.81,.119],[u*s,7.898,2.459],.068,gutter,M.METAL,.074,7)
   rear.pipe([u*s,.236,.118],[u*s,.189,.369],.059,shade,M.METAL,.063,7)
   if(l)for(let y of [.443,2.543,4.461,6.248])rear.box(u*s,y,.086,.165,.027,.202,0x6f5a41,M.METAL,61)
  }
  rear.box(10.566*s,1.458,.114,.637,.842,.252,0x9f957d,M.METAL,61)
  rear.front(10.546*s,1.461,.245,.58,.784,0x87806e,M.METAL)
  if(l){
   for(let i=-1;i<=1;i++){
    const x=10.539*s+.178*i
    rear.pole(x,.084,.132,1.01,.021,0x725b46,M.METAL,.018,6)
    rear.ball(x,1.576,.264,.057,0xb6c4bc,M.CHROME,.057,.033,8)
   }
   rear.front(10.59*s,1.271,.247,.165,.067,0xead883)
  }
  for(let i=0;i<8;i++){
   const x=s*(2.625+2.133*i),z=(i%3-1)*4.264-.632
   const h=roof(z,-x)
   q.pole(x,z,h-.095,.436,i%2?.058:.082,0xbab3a4,M.METAL,.071,7)
   if(l)q.pole(x,z,h+.277,.071,.113,0x837566,M.METAL,.144,7)
  }
 }
 for(let i of [1,2])gallery(q,l,i)
 stair(q,l)
}


const entry=[
 [[-145.074,209.252,-99.019,209.318,-99.019,251.439,-104.314,251.439,-104.314,232.095,-145.097,232.045],.142,0x816144,M.SOIL],
 [[-143.088,209.413,-103.527,209.439,-103.527,218.563,-143.126,218.443],.15,0x738339,M.GRASS],
 [[-124.178,209.135,-122.552,209.139,-122.552,216.521,-124.163,216.526],.158,0xb5a186,M.CONCRETE],
 [[-125.373,216.303,-121.482,216.333,-121.512,219.965,-125.396,219.961],.183,0xc8b398,M.STONE],
 [[-145.382,232.251,-104.284,232.395,-104.284,238.413,-111.626,238.413,-111.664,246.869,-145.383,246.877],asphalt,0x766b60,M.ROAD]
]
function hedge(f,l,g,r,x,z,X,Z,h,radius=.49){
 if(g)return guard(g,f,x,z,X,Z,radius*.817)
 const q=span(f,x,z,X,Z)
 const n=Math.ceil(q.len/(radius*1.414))
 for(let i=0;i<n;i++){
  const u=q.len*((i+.5)/n-.5)
  bush(q,u,.138,r.b(-.072,.064),radius*r.b(.937,1.169),h*r.b(.879,1.109),r.pick([0x585d36,0x455532,0x566129]),r,l?1:0)
  if(l&&i%3===0)tuft(q,u+.151,.149,-.268,.183,.126,0x757c47,r)
 }
}
function garden(f,l,g){
 const r=rng(43208)
 for(let s of [-1,1]){
  const x=-123.347+s*1.462,X=-123.349+s*18.378
  hedge(f,l,g,r,x,215.611,X,215.623,1.365,.661)
  hedge(f,l,g,r,x,215.013,x,212.287,1.041,.426)
  hedge(f,l,g,r,X,215.613,X,218.988,1.337,.572)
 }
 hedge(f,l,g,r,-144.758,231.233,-144.766,212.767,1.744,.562)
 hedge(f,l,g,r,-100.115,213.396,-100.113,247.118,1.526,.621)
 hedge(f,l,g,r,-105.686,239.188,-105.734,249.072,1.771,.891)
 if(g){
  g.post(f,-102.975,208.224,.229)
  g.post(f,-104.416,207.695,.057)
  guard(g,f,-112.338,214.816,-112.312,211.718,.263)
  guard(g,f,-137.509,212.052,-136.845,212.067,.105)
  return
 }
 for(let i=0;i<18;i++){
  const x=i<8?-142.422+i*2.04:-121.354+(i-8)*2.116
  const z=r.b(217.829,218.988)
  flax(f.sub(0,0,0,.145),l,r,x,z,r.b(.528,.973),i%5===2)
 }
 for(let i=0;i<6;i++){
  const z=211.896+i*.492
  bush(f,-112.335,.152,z,.415,r.b(.994,1.575),r.pick([0x435429,0x575d2a,0x5e6327]),r,l?1:0)
 }
 if(l)for(let i=0;i<4;i++)f.flat(-123.36,.163,210.977+1.315*i,1.472,.013,0x826f58,M.CONCRETE)
 // The leasing placard is visible under the mature street trees. Omit
 // contact details and avoid committing to a vacancy or an asking price.
 const p=f.sub(-137.154,212.063,pi-.073)
 p.box(0,.891,0,1.1,.691,.049,white,M.METAL)
 for(let s of [-1,1])p.box(.413*s,.646,-.046,.053,1.046,.064,shade,M.PLANK,61)
 p.front(0,1.061,.032,1.06,.293,0x1e3937,M.METAL)
 sign(p,0,1.058,.046,.912,.146,'APARTMENTS',white,'Sans',720,2)
 sign(p,0,.763,.041,.872,.144,'469 GRANT',0x344743,'Sans',710,2)
 globe(f.sub(-102.975,208.224),l)
 const q=f.sub(-104.416,207.695,pi+.119)
 q.pole(0,0,.131,2.841,.039,0x918a7d,M.METAL,.036,7)
 q.box(0,2.664,.043,.346,.487,.031,white,M.METAL)
 q.front(0,2.837,.065,.325,.111,0x397455,M.METAL)
 sign(q,0,2.837,.071,.28,.074,'2 HR',white,'Sans',690,2)
 sign(q,0,2.685,.068,.274,.066,'PARKING',0x38705a,'Sans',660,2)
 sign(q,0,2.567,.072,.264,.052,'8 AM – 6 PM',0x38705a,'Sans',670,2)
}
const grounds=yard(entry,garden)
export const flats=site(43208,(b,r,l)=>{
 const f=cal(b)
 grounds.draw(f,l)
 apartments(f,l,null)
},(g,f)=>{
 apartments(f,0,g)
 grounds.block(g,f)
},grounds.grade,grounds.extent)

const x0=-141.98,spacing=2.885
const spots=[]
for(let i of [0,1,3,5,6,7,9])spots.push([
 x0+spacing*(i+.5),243.413,pi*.5,[4,1,7,8,0,2,9,7,2,0][i],
 [0x3e4449,0x979795,0x718491,0xd9d1be,0x8e4739][i%5],asphalt
])
const cars=fleet(spots)
function back(f,l,g){
 const beam=0x514335
 if(g){
  cars.occupy(g)
  g.rect(f,-136.375,247.294,3.125,2.43)
  g.rect(f,-127.684,246.231,28.373,.081)
 }else{
  const roof=[-142.27,240.15,-142.26,246.53,-137.99,246.53,-137.99,248.58,-134.76,248.58,
   -134.76,246.64,-113.1,246.63,-113.11,243.92,-112.18,243.92,-112.18,240.13]
  const y=(x,z)=>2.719+(x+121)*.0043-(z-242)*.021
  facet(f,roof,y,0xb9b29c,M.TIN,.089,0x907e5f)
  skirt(f,roof,y,.177,0x7e654c,M.PLANK)
  f.box(-136.375,1.257,247.294,3.124,2.364,2.426,0x866f4f,M.PLANK,15)
  f.box(-127.684,1.135,246.231,28.378,2.169,.081,0x99724e,M.VERTICAL_SIDING,15)
  for(let z of [240.477,245.997]){
   const a=x=>[x,y(x,z)-.184,z]
   f.beam(a(x0-.093),a(x0+10*spacing+.247),.156,.206,beam,M.PLANK)
  }
 }
 for(let i=0;i<=10;i++){
  const x=x0+i*spacing
  if(!g){
   f.flat(x,.143,242.753,.074,5.52,0xd2cebe,M.ROAD)
   f.beam([x,2.438,240.203],[x,2.314,246.443],.093,.147,beam,M.PLANK)
  }
  if(i%2)continue
  for(let z of [240.504,246.018]){
   if(g){g.post(f,x,z,.105);continue}
   f.box(x,1.273,z,.131,2.428,.137,beam,M.PLANK,15)
   f.box(x,.273,z,.204,.326,.199,0x938579,M.CONCRETE,31)
   if(l)for(let s of [-1,1])if(i+s>=0&&i+s<=10)f.beam([x+s*.051,2.063,z],[x+s*.453,2.431,z],.099,.099,beam,M.PLANK)
  }
 }
}
export const port=site(43209,(b,r,l)=>back(cal(b),l,null),(g,f)=>back(f,0,g))
port.extra=cars.park
