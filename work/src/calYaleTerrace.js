// Family café patio at the southern end of Mayfield Place. Two runs
// of café umbrellas straddle a clear aisle. The basket chair faces
// the approach from El Camino with its climbing plants on either side.
import {M,pi,sin,cos,rng} from './palette.js'
import {patio,bikeRack} from './calAshPatios.js'
import {seatRow} from './benches.js'
import {bed,hedge,lip} from './calYaleLots.js'
import {solids,bollard} from './calAshPlan.js'
import {tuft,bush} from './garden.js'
import {cushion} from './upholstery.js'

const base=.168,name='Fambrini’s Cafe',snow=0xeee9db,latte=0xe6dfce,iron=0x363939
const cedar=0x976837,honey=0xbb8c54,linen=0xf9ecdc,smoke=0x394346,earth=0x79553a
const egg=[-236.571,130.579]
export const fambrini={
 name,base,style:{table:0x3b3b3a,chairs:[iron,0x464644,iron],legs:iron,seat:'steel',steel:true,meal:0xbd6728,vase:0x45453b,canopy:2.748},
 rows:[
  [-228.96,128.673,.04,5,5,snow,1.427],
  [-228.786,132.146,-.014,5,0,snow,1.523],
  [-232.369,128.919,0,15,10,latte,1.472],
  [-232.469,132.156,-.012,10,0,snow,1.489],
  [-235.838,128.024,.037,10,2],
  [-239.973,128.788,-.028,10,0,snow,1.439],
  [-239.913,132.037,0,15,5,snow,1.546],
  [-243.24,128.857,0,15,0,latte,1.536],
  [-243.19,131.948,.065,10,10,snow,1.497],
  [-246.709,128.901,.033,10,2,snow,1.447],
  [-246.391,132.161,.007,5,0,snow,1.444]
 ],
 flowers:[
  [-217.117,125.411,.629,smoke,pi/2,1],[-217.09,131.185,.643,smoke,pi/2,1],
  [-218.431,132.177,.719,smoke,0,1],[-221.994,132.283,.739,smoke,0,1],
  [-225.862,132.226,.724,smoke,0,1],[-226.973,127.981,.659,smoke,pi/2,1],
  [-234.657,132.847,1.224,iron,0,0,0xf7ecc9],[-227.41,132.863,.773,iron,0,0],
  [-248.427,128.181,1.852,smoke,pi/2,0,0xffe89d],[-248.341,132.408,1.714,smoke,pi/2,0]
 ]
}
export function terracePave(p){
 p.slab(-261.244,-226.567,126.823,133.997,0xc8c0a9,M.CONCRETE,base)
 p.slab(-226.567,-216.47,131.56,133.994,0xcebfa3,M.CONCRETE,base)
 p.slab(-217.834,-215.978,110.415,132.829,0xbfb3a0,M.CONCRETE,.159)
 p.slab(-217.316,-215.686,123.142,132.394,0xc8bcaa,M.CONCRETE,.164)
 p.slab(-237.808,-235.975,129.492,131.628,0x8a8173,M.AGGREGATE,.174)
 bed(p,-259.274,-249.503,127.356,129.764)
 bed(p,-257.041,-249.436,131.663,133.966)
 bed(p,-259.527,-216.654,133.973,135.48)
 bed(p,-217.312,-216.393,110.715,120.169)
}
function wicker(q,l){
 const pad=0xf2e8d9
 cushion(q,l,0,.405,-.031,.916,.168,.763,linen,-1,.013,.003,.074,.002)
 cushion(q,l,-.007,.831,-.264,.741,.646,.184,pad,-1,-.184,.042,.083,.002)
 for(let s of [-1,1]){
  cushion(q,l,s*.409,.602,.059,.173,.239,.544,linen,-1,.108,-.281*s,.083,.002)
  for(let z of [-1,1])q.pipe([s*.396,.004,z*.297],[s*.304,.36,z*.203],.019,iron,M.METAL,.024,6,false)
 }
 const ray=(u,y)=>{
  const h=Math.max(.01,1-((y-.832)/.808)**2)**.415
  return [.586*sin(u)*h,y,.109-.659*cos(u)*h]
 }
 const light=(a,b,r,c)=>q.pipe(a,b,r,c,M.PLANK,r,l===2?5:4,false)
 const levels=[.319,.426,.559,.747,.916,1.073,1.201,1.324,1.448,1.539,1.603]
 const bands=l===2?levels:[.319,.559,.916,1.201,1.448,1.603]
 const m=l===2?14:8
 for(let i=1;i<bands.length;i++){
  const y=bands[i-1],h=bands[i]
  for(let j=0;j<=m;j++){
   const a=(j/m-.5)*pi,b=((j+1)/m-.5)*pi
   const p=ray(a,y),t=ray(a,h)
   if(j===0||j===m||j===m/2)light(p,t,.022,honey)
   if(j===m)continue
   const k=ray(b,y),r=ray(b,h)
   if(i===1||i===bands.length-1||y===1.201)light(p,k,.02,honey)
   light(p,r,.008,cedar)
   if(l===2)light(k,t,.008,honey)
  }
 }
 let p=ray(-pi/2,1.603)
 for(let i=1;i<=8;i++){
  const a=pi*i/8,v=ray(pi/2,1.603),t=[-v[0]*cos(a),1.603+.041*sin(a),.109]
  light(p,t,.023,honey);p=t
 }
 q.box(0,.31,.111,.864,.067,.328,honey,M.PLANK,31)
}
function pots(q,l,g){
 const r=rng(25518)
 for(let s of [-1,1]){
  const pot=q.sub(.806*s,-.112)
  if(g){g.rect(pot,0,0,.443,.44,.016);continue}
  for(let i=0;i<4;i++){
   const p=pot.sub(0,0,pi*i/2)
   q.b.quad(p.p(-.131,.003,.131),p.p(.131,.003,.131),p.p(.213,.716,.213),p.p(-.213,.716,.213),smoke,M.MATTE)
  }
  pot.box(0,.706,0,.441,.062,.441,iron,M.MATTE,31)
  pot.flat(0,.738,0,.389,.389,earth,M.SOIL)
  if(!l)continue
  bush(pot,0,.756,0,.343,s===1?.303:.209,s===1?0x8a9e46:0x557539,r,1)
  if(s===-1){
   for(let i=0;i<12;i++){
    const v=pot.sub(0,0,i*pi/6),y=.941+r.b(.018,.224)
    v.pipe([0,.772,0],[.025,y,.264],.012,0x4d642d,M.MATTE,.004,4,false)
    v.b.quad(v.p(-.022,.793,.025),v.p(.027,.812,.038),v.p(.056,y,.236),v.p(-.024,y+.031,.303),0x617b3b,M.MATTE)
   }
  }
 }
}
function basket(f,l,g){
 const q=f.sub(...egg,-pi/2,.174)
 pots(q,l,g)
 if(g){
  g.rect(q,0,-.088,.956,.674,.042)
  seatRow(g,q,name,1,.872,.496)
  return
 }
 wicker(q,l)
}
function screen(f,l,x,w){
 const q=f.sub(x,133.916)
 q.box(0,.686,0,w,1.151,.191,0xa49b88,M.CONCRETE,31)
 q.box(0,1.242,0,w+.043,.081,.263,0xcfc6b2,M.CONCRETE,31)
 if(!l)return
 const side=q.sub(0,0,pi)
 for(let j=0;j<4;j++){
  const y=.718+j*.117
  side.box(0,y,.121,w,.088,.036,0xb9b3a3,M.STONE,45)
 }
}
function slender(f,l,g,x,z){
 if(g)return bollard(g,f,x,z,.081)
 const q=f.sub(x,z)
 q.box(0,2.038,0,.071,3.812,.068,iron,M.METAL,31)
 q.box(0,3.921,.295,.077,.066,.726,iron,M.METAL,63)
 if(l)q.box(0,3.881,.378,.051,.022,.488,0xfff4c9,M.GLOW,47)
}
export function terrace(f,l,g){
 patio(fambrini,f,l,g)
 basket(f,l,g)
 for(let x of [-222.351,-234.114,-245.626])slender(f,l,g,x,133.672)
 hedge(f,g,l,-258.898,128.362,-250.086,128.672,1.37,.795)
 hedge(f,g,l,-256.369,132.724,-249.771,132.807,1.386,.881)
 hedge(f,g,l,-216.827,111.284,-216.73,119.653,.787,.591)
 hedge(f,g,l,-258.117,134.804,-218.341,134.761,1.056,.776)
 lip(f,g,l,-216.359,110.582,-216.378,120.221)
 if(g){
  solids(g,f,[[-259.351,-217.571,133.768,134.054],[-217.481,-216.789,125.353,128.906]])
  g.rect(f,-214.572,119.031,.289,.943,.028)
  return
 }
 bikeRack(f.sub(-214.572,119.031,pi/2,.14),l,0x815233)
 screen(f,l,-238.455,41.754)
 const planter=f.sub(-217.123,127.114,pi/2)
 planter.box(0,.333,0,3.475,.41,.641,0xc4baaa,M.CONCRETE,31)
 planter.flat(0,.543,0,3.285,.541,earth,M.SOIL)
 if(!l)return
 const R=rng(13274)
 for(let i=0;i<5;i++)bush(planter,-1.353+.668*i,.539,.038,.36,.413,0x9ea456,R,1)
 for(let i=0;i<9;i++)tuft(f,-216.817,.196,111.414+i*.987,.754,R.b(.403,.963),0x96a04f,R)
 // Paving joints lead past the side door and away from the glazed wall.
 for(let i=0;i<17;i++)f.flat(-248.143+i*1.821,.171,130.408,.014,6.875,0x837970,M.MATTE)
}
