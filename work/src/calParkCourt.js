// Small office courts and the two separate buildings at the Mayfield lot.
// The masonry fins on 220 and 230 face each other across the arcade.
// The larger windows on 200 actually turn onto the market parking lot.
import {M,rng} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {spaStair,spaGrade} from './calParkStairs.js'
import {bush} from './garden.js'
import {site,deck,solid,glass,plant,plantBox,west,east,south,local,extent} from './calParkFrame.js'

const paper=0xeeeae1,sand=0xd5cdba,metal=0x525450
const silver=0xb3b4ac,shade=0x676d6e,bronze=0x51473f

function twins(f,l,g,left){
 const x=left?197.36:223.88,s=left?1:-1,U=t=>x+s*t
 const mass=(a,v,b,V,h,c=paper,m=M.STUCCO,base=.018,faces=31)=>
  solid(f,g,U(left?a:b),v,U(left?b:a),V,h,c,m,base,faces)
 const front=left?-14.238:-14.176,y=left?6.676:6.684
 mass(0,-50.20,11.88,-39.73,y)
 mass(.017,-39.75,9.31,-23.608,y-.015)
 mass(0,-23.609,11.88,-15.17,y)
 // End walls clasp the vertical glass openings. The stone-faced side
 // of the court projects another 60 cm past the painted piers.
 for(const [a,b] of [[0,.277],[1.74,3.19],[4.03,5.53],[6.42,7.65]]){
  mass(a===0?-.014:a,-15.25,b,front,y+.042)
 }
 mass(7.61,-15.21,10.85,front+.496,y+.15,0x9fae9d,M.PEBBLE)
 mass(10.827,-15.23,11.042,front+.513,y+.18)
 if(!left)courtyard(f,l,g)
 if(g)return
 const p=f.sub(0,front)
 f.flat(U(11.461),.15,-14.652, .838,1.066,sand,M.TERRAZZO)
 for(const [a,b] of [[.277,1.74],[3.19,4.03],[5.53,6.42]]){
  const u=U((a+b)/2),w=b-a-.025
  const q=f.sub(u,-15.158)
  glass(q,l,0,3.162,0,w,5.956,1,metal,0x829298,M.GLASS,.048,3.49)
  q.box(0,3.075,.071,w,.082,.125,silver,M.METAL,29)
  if(a===.277){
   door(q,0,.086,1.02,2.982,metal,l,'',false,M.GLASS)
   if(l)sign(q,0,1.58,.222,.48,.143,left?'230':'220',paper)
  }
  q.flat(0,.15,(front+15.158)/2,b-a,front+15.158,sand,M.TERRAZZO)
 }
 p.box(U(3.951),6.177,-.46,7.344,.741,1.105,sand,M.METAL)
 for(let j=0;j<=9;j++)p.front(U(.346+.806*j),6.18,.102,.029,.693,metal,M.METAL)
 p.box(U(4.005),6.577,-.39,7.575,.108,1.212,bronze,M.METAL)
 for(const u of [U(.133),U(7.592),U(10.94)])p.box(u,3.414,u===U(.133)?0:.497,.179,6.821,.261,paper,M.STUCCO)
 if(l===2){
  // Angular, pale green stones in flush mortar. The broad chips break up
  // the repeating aggregate at hand height without a separate texture.
  const r=rng(left?230:220)
  for(let i=0;i<221;i++){
   const u=U(r.b(7.797,10.688)),v=r.b(.275,6.637),w=r.b(.02,.087)
   const z=.506+r()*.008
   p.b.tri(p.p(u-w,v,z),p.p(u+w,v-.54*w,z),p.p(u+.61*w,v+1.23*w,z+.01),r.pick([0x8d9988,0xb5bfad,0xc4bfac,0x899889,0xc1cebd]),M.STONE)
  }
 }
 const angle=left?east:west
 for(const [x,z,w,n] of [[11.88,-19.36,7.57,4],[9.31,-31.633,15.32,9],[11.88,-44.96,9.704,5]]){
  const q=f.sub(U(x),z,angle)
  for(const h of [1.647,4.921]){
   glass(q,l,0,h,0,w,2.308,n,metal,0xa3aea9,M.BLINDS,.062,h+.385)
   q.box(0,h+1.235,.101,w+.17,.15,.284,paper,M.CONCRETE,29)
  }
  if(x===9.31||z===-19.36){
   door(q,z===-19.36?-.81:1.23,.103,1.091,2.813,metal,l,'',false,M.GLASS)
   if(l)sign(q,z===-19.36?-.81:1.23,1.685,.259,.67,.12,left?'230':'220',paper)
  }
 }
 const rear=f.sub(U(5.96),-50.20,south)
 for(let Y of [1.8,4.947])glass(rear,l,0,Y,0,10.91,1.8,7,silver,0x93a1a3,M.BLINDS)
 door(rear,3.592,.12,1.116,2.713,metal,l,left?'230':'220',false,M.GLASS)
 for(let i=0;i<3;i++)plant(f,l,U([5.77,3.89,4.621][i]),[-30.21,-34,-32.01][i],y-.02,1.53,1.95,[1.63,1.09,1.343][i])
}

function courtyard(f,l,g){
 const u=210.62
 const beds=[[208.42,-27.017,.905,3.718],[212.84,-30.59,.88,4.01],[208.44,-35.74,.91,4.31]]
 for(const [x,z,w,d] of beds)plantBox(f,g,l,x,z,w,d,.367,0xb6afa0)
 if(g)return
 const q=f.sub(u,-20.281)
 q.flat(0,deck,1.824,2.764,10.33,0xcbb89f,M.TERRAZZO)
 f.flat(u,deck+.0007,-31.667,7.958,16.21,0xc2b49e,M.TERRAZZO)
 f.flat(u,deck,-45.093,2.764,10.844,0xc7b89f,M.TERRAZZO)
 // A shallow curved canopy crosses the two shop entrances, with a clear
 // sightline through the central passage to the larger courtyard.
 const y=x=>3.536-.125*x*x
 for(let i=0;i<12;i++){
  const x=-1.56+i*.26,X=x+.26
  q.b.quad(q.p(x,y(x),.73),q.p(X,y(X),.73),q.p(X,y(X),-.73),q.p(x,y(x),-.73),0xa7b6aa,M.METAL)
  for(let s of [-1,1])q.beam([x,y(x),s*.732],[X,y(X),s*.732],.113,.064,0x69867d,M.METAL)
 }
 for(const s of [-1,1]){
  const p=f.sub(u+1.514*s,-16.28,-s*west)
  p.box(0,1.538,.059,.951,1.277,.116,bronze,M.METAL)
  p.front(0,1.538,.123,.862,1.181,0xd8d1c5)
  sign(p,0,1.925,.128,.572,.219,s<0?'230':'220',bronze)
  if(l){
   const lines=s<0?['COSMETIC COLLECTIVE','ADA LASH','SKIN & BODY']:['D. R. BETTLETON','CPA','SUITES   200 – 220']
   for(let j=0;j<3;j++)sign(p,0,1.625-.226*j,.129,.792,.077,lines[j],metal,'Sans',520)
  }
 }
 const r=rng(210)
 for(const [x,z,w,d] of beds){
  for(let j=0;j<5;j++)bush(f,x,.49,z+(j-2)*.71,w*.385,r.b(.56,1.14),j%2?0x728849:0x596643,r,l,0xf1dbb9)
 }
 if(l)for(let z=-14.266;z> -50;z-=1.754)f.flat(u,deck+.002,z,z< -23.6&&z> -39.71?7.755:2.816,.012,0x938878,M.CONCRETE)
}

function courtGrade(x,z){
 const [u,v]=local(x,z)
 if(v< -13.29&&v> -50.52&&Math.abs(u-210.62)<(v< -23.608&&v> -39.73?3.963:1.382))return deck
 if(u>=197.35&&u<=223.89&&v> -15.17&&v< -14.119)return .15
 return null
}

function clinic(f,l,g){
 const c=0xdbdbd5,pale=0xe9e8e1
 solid(f,g,223.9,-45.615,239.023,-16.456,6.23,c)
 solid(f,g,225.237,-16.467,239.006,-13.766,6.209,c)
 if(g)g.rect(f,224.63,-15.29,1.125,2.425,.07)
 plantBox(f,g,l,224.683,-13.907,1.52,.431,.283,0xb6aa94)
 solid(f,g,225.246,-13.87,227.508,-13.262,5.882,0xafb3b3,M.METAL)
 solid(f,g,238.681,-13.79,239.018,-13.273,5.94,c)
 if(g)return
 const q=f.sub(231.521,-13.28)
 q.box(0,5.881,-.472,15.092,.46,1.844,pale,M.STUCCO)
 q.box(-.017,6.541,-.795,13.922,.948,.298,pale,M.FLUTED_METAL)
 q.box(-.017,7.038,-.775,14.126,.09,.349,pale,M.METAL)
 const p=f.sub(226.38,-13.262)
 if(l){
  for(let i=0;i<3;i++)p.front((i-1)*.695,3.1,.013,.016,5.317,shade,M.METAL)
  for(let Y of [1.291,2.653,4.021,5.334])p.front(0,Y,.014,2.25,.013,shade,M.METAL)
 }
 sign(p,.035,3.787,.029,1.13,.514,'206',0x384541,'Sans',410,6)
 const m=f.sub(233.112,-13.758)
 glass(m,l,0,4.729,0,11.085,1.691,9,metal,0x8199a8,M.GLASS,.054)
 glass(m,l,0,1.633,0,11.083,2.846,9,silver,0xa0aba6,M.GLASS,.062,2.424)
 m.box(0,3.49,.119,11.124,.99,.506,pale,M.STUCCO,61)
 m.box(0,3.99,.334,11.155,.092,.133,0x8f918a,M.METAL)
 m.box(0,2.989,.34,11.16,.11,.115,0x656763,M.METAL)
 for(const x of [-2.47,2.456])door(m,x,.107,1.095,2.986,paper,l,'',false,M.GLASS)
 if(l){
  sign(m,-2.466,1.65,.244,.97,.111,'PALO ALTO',paper)
  sign(m,-2.466,1.493,.244,.976,.128,'MIND BODY',paper)
  // The small red and ochre board above the projecting corner slab.
  q.box(-5.175,6.967,-.532,2.274,1.105,.104,0xa04d36,M.METAL)
  sign(q,-5.193,7.174,-.475,1.955,.272,'FOR LEASE',paper,'Sans',700)
  q.front(-5.177,6.859,-.475,2.041,.055,0xedc88e)
  sign(q,-5.193,6.674,-.471,1.743,.159,'KIDDER  MATHEWS',paper)
 }
 const stair=f.sub(224.62,-14.12)
 for(let j=0;j<10;j++)stair.box(0,.229+j*.167,-.15-j*.228,1.11,.167,.228,0xb5b1a8,M.AGGREGATE,31)
 stair.pipe([.486,.879,-.22],[.486,2.561,-2.324],.028,metal,M.METAL)
 stair.front(0,2.766,-2.329,1.232,5.251,0x595754,M.METAL)
 const r=rng(206)
 for(let i=-2;i<=2;i++)bush(stair,i*.251,.412,.212,.273,r.b(.378,.506),0x657644,r,l)
 const rear=f.sub(231.465,-45.615,south)
 for(const y of [1.82,4.53])glass(rear,l,0,y,0,12.73,1.58,10,silver,0x9ba4a2,M.BLINDS)
 door(rear,3.416,.108,1.16,2.764,metal,l,'206',false,M.GLASS)
 for(const [u,v,w,d,h]of[[230.51,-37.17,2.053,4.551,.971],[229.751,-21.07,1.144,2.412,.89],[234.608,-19.153,2.264,1.44,.816]])plant(f,l,u,v,6.235,w,d,h)
 f.box(231.338,6.445,-30.852,.369,.374,16.152,0xb3b1a7,M.METAL)
 f.box(235.051,6.483,-32.247,.39,.425,12.161,0xbcbab1,M.METAL)
}

function danube(f,l,g){
 const c=0xe4d3b5,upper=0x948b79
 solid(f,g,239.044,-49.13,252.705,-17.991,6.037,0xbab2a2)
 solid(f,g,242.917,-18.011,252.703,-16.832,6.045,0xbab3a5)
 spaStair(f,l,g)
 solid(f,g,242.95,-16.9,251.49,-13.863,3.101,0xbbac92)
 solid(f,g,242.922,-16.86,252.689,-15.274,6.021,upper,M.STUCCO,3.133,63)
 const posts=[239.257,242.972,247.161,251.381,252.676]
 for(const u of posts)solid(f,g,u-.14,-15.716,u+.14,-13.193,6.092,c)
 if(g){
  for(const u of [244.472,247.538])g.rect(f,u,-12.436,.657,.639,.03)
  return
 }
 const q=f.sub(245.895,-13.262)
 f.flat(245.9515,.147,-15.588,13.843,4.808,0xbdac94,M.CONCRETE)
 q.box(1.856,3.543,-.888,10.05,1.327,2.014,c,M.STUCCO)
 q.box(-5.019,3.541,.005,3.738,1.329,.224,c,M.STUCCO)
 q.box(0,5.94,-1.072,13.786,.354,2.344,c,M.STUCCO)
 q.box(0,6.124,-1.093,13.842,.051,2.456,0x9f988c,M.METAL)
 for(let j=1;j<3;j++){
  const u=posts[j],U=posts[j+1]
  glass(f,l,(u+U)/2,4.887,-15.269,U-u-.257,1.734,3,bronze,0x748282,M.GLASS)
  f.box((u+U)/2,3.447,-14.657,U-u-.06,.153,1.711,0xb7ae9e,M.CONCRETE)
 }
 const bay=f.sub(247.192,-13.857)
 glass(bay,l,0,1.589,0,7.874,2.642,7,metal,0x8b9b96,M.BLINDS,.044)
 door(bay,-1.442,.103,1.862,2.753,0xb5b09f,l,'200 A',true,M.GLASS)
 door(bay,3.036,.099,1.014,2.751,metal,l,'',false,M.GLASS)
 bay.box(-1.879,2.764,.135,3.23,.481,.109,0xe0daca,M.STUCCO)
 sign(bay,-1.884,2.788,.198,2.792,.23,'BLUE DANUBE SPA',bronze,'Sans',600,4)
 if(l){
  bay.front(1.416,2.329,.112,.868,.41,0x281818)
  sign(bay,1.416,2.329,.123,.777,.317,'OPEN',0xf44537,'Sans',630,5,true)
  bay.front(1.147,1.618,.101,2.113,.738,0x718280,M.GLASS)
  sign(bay,1.152,1.654,.113,1.916,.178,'SERENITY',paper,'Serif')
  sign(bay,1.152,1.398,.113,1.735,.111,'WELLNESS  SPA',paper)
  for(const x of [-2.72,.346]){
   const a=bay.sub(x,1.421,x>0?-.151:.149)
   for(const side of [-1,1]){
    for(const s of [-1,1])a.beam([side*.314,.153,s*.322],[side*.314,1.062,s*.031],.055,.067,paper,M.PLANK)
   }
   a.box(0,.669,0,.572,.665,.056,x>0?0xc8ae9e:0x919f9e,M.PLANK)
   sign(a,0,.8,.049,.469,.115,'SPA',paper,'Serif')
   for(let j=0;j<3;j++)a.front(0,.651-.075*j,.045,.323-.033*j,.017,paper)
  }
 }
 const side=f.sub(252.705,-31.286,east)
 for(let j=0;j<8;j++){
  const u=(j-3.5)*4.185
  side.box(u-2.092,3.027,.095,.221,6.036,.294,0x726d61,M.METAL)
  for(const Y of [1.552,4.931])glass(side,l,u,Y,0,3.869,Y<2?2.121:1.637,2,metal,Y<2?0x939b93:0x78898d,M.GLASS)
  side.box(u,3.256,.061,3.951,1.395,.135,0xb8af98,M.STUCCO,29)
 }
 side.box(.041,5.989,.172,34.093,.156,.411,0xd0c8b5,M.STUCCO)
 const rear=f.sub(245.883,-49.131,south)
 for(let y of [1.676,4.675])glass(rear,l,0,y,0,11.923,1.573,8,bronze,0x8d9891,M.BLINDS)
 door(rear,-3.602,.127,1.177,2.724,bronze,l,'200',false,M.GLASS)
 for(const [x,z]of[[245.23,-17.52],[246.98,-22.17],[248.12,-33.42],[243.53,-39.15],[246.096,-44.22]])plant(f,l,x,z,6.041,1.499,1.948,.781)
}

export const courtSites=[
 site(59455,6.676,(f,l,g)=>twins(f,l,g,true)),
 site(59456,6.684,(f,l,g)=>twins(f,l,g,false),{grade:courtGrade,extent:extent(197.29,-51,224,-13)}),
 site(59454,6.23,clinic),site(59453,6.037,danube,{grade:spaGrade,extent:extent(239,-18,253,-13)})
]
