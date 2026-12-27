// Cowper and Tasso sides of 525 University. Four- and six-bay returns,
// half bays at the outside corners, covered walks beneath both bridges.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {paper,iron,silver,pane,door} from './millwork.js'
import {sign} from './atlas.js'
import {sides,letters} from './eastMasonry.js'
import {bush,tuft} from './garden.js'

const db=2.738,d=db*15,rim=0xeee6d8,granite=0x56534f,stone=0xd8cfc1
const bronze=0x483e35,glass=0x8c8982,chairSeat=.45,ground=.152
const wings=[[530.832,6],[582.91,4]]
const south=-20.96,center=south-d*.5

function precast(f,x,l){
 f.box(x,3.717,.228,.273,7.462,.768,stone,M.AGGREGATE,29)
 f.front(x,3.735,.632,.193,7.412,rim,M.CONCRETE)
 // Each fin curls forward even above the cornice.
 const p=[[7.43,.623],[7.738,.654],[7.994,.691],[8.166,.847],[8.319,.934],[8.62,.941]]
 for(let j=0;j+1<p.length;j++){
  const [y,z]=p[j],[Y,Z]=p[j+1]
  f.b.quad(f.p(x-.142,y,z),f.p(x+.142,y,z),f.p(x+.142,Y,Z),f.p(x-.142,Y,Z),rim,M.AGGREGATE)
  if(l)for(let s of sides){
   let u=x+s*.142
   f.b.quad(f.p(u,y,z),f.p(u,y,-.27),f.p(u,Y,-.27),f.p(u,Y,Z),stone,M.AGGREGATE,[s*f.u,0,s*f.v])
  }
 }
}
function panels(f,x,w,c,l,b=.714,t=5.211){
 f.front(x,(b+t)/2,.014,w,t-b,c,M.AGGREGATE)
 if(l){
  f.front(x,3.619,.035,w,.027,0x2d2924)
  for(let s of sides)f.box(x+s*w*.49,(b+t)/2,.049,.047,t-b,.103,bronze,M.METAL)
 }
}

function stanfordFCU(f,x,u){
 f.box(x,4.372,.103,u,1.514,.161,paper,M.AGGREGATE)
 const p=(dx,dy,z=.197)=>f.p(x-.872+dx,4.538+dy,z)
 f.b.quad(p(-.271,0),p(0,-.271),p(.271,0),p(0,.271),0x753349,M.METAL)
 f.b.quad(p(-.141,-.141,.202),p(0,-.271,.202),p(.271,0,.202),p(.146,.128,.202),0x60304a,M.METAL)
 sign(f,x+.279,4.47,.214,1.591,.316,'Stanford',0x352e36,'Fraunces',552,1)
 sign(f,x+.149,4.137,.218,1.987,.144,'FEDERAL CREDIT UNION',0x403540,'Sans',615,2)
}
function facade(f,n,face,east,l){
 let w=(n+1)*db,h=w/2
 const R=rng(f.x+f.z)
 const westEntry=face===0&&!east
 const inner=east?face===3:face===1
 const outer=east?face===1:face===3
 // Shadowed cornice return, curved base and white parapet rail.
 f.box(h,7.687,.294,w+1.098,.326,.654,stone,M.AGGREGATE)
 f.box(h,7.944,.254,w+1.274,.161,.979,rim,M.AGGREGATE)
 f.box(h,8.137,.033,w+.289,.272,.233,0x879195,M.METAL)
 f.box(h,8.343,.112,w+.384,.241,.218,stone,M.CONCRETE)
 f.box(h,8.638,.513,w+.956,.187,.211,rim,M.CONCRETE)
 for(let i=0;i<=n;i++)precast(f,(i+.5)*db,l)
 for(let i=0;i<=n+1;i++){
  const corner=i===0||i===n+1,x=i===0?db*.25:i===n+1?w-db*.25:i*db
  const u=corner?db*.5-.061:db-.111
  const doors=westEntry&&(i===3||i===4)
  const blind=east&&face===0&&!corner
  const blocked=inner&&[11,12].includes(i)
  const sideEntry=inner&&(east?[1,10,13]:[10,13]).includes(i)
  const closed=doors||blocked||inner&&i===10
  if(!doors&&!sideEntry){
   f.box(x,.391,.126,u+.118,.721,.243,stone,M.AGGREGATE)
   f.box(x,.178,.269,u+.134,.227,.205,rim,M.CONCRETE)
  }
  if(doors){
   door(f,x,-.084,u-.086,2.935,bronze,l,'',true,23,false,.136)
   f.box(x,4.055,.143,u,2.331,.314,0x867769,M.METAL)
   if(l)for(let k=-12;k<=12;k++)f.box(x+k*.093,4.049,.325,.031,2.281,.057,0xa39686,M.METAL,13)
   sign(f,x,1.635,.014,1.382,.178,'525 UNIVERSITY',paper,'Sans',658,3)
  }else if(westEntry||blocked){
   panels(f,x,u,granite,l)
   if(westEntry&&i===1){
    f.box(x,4.293,.177,u,1.881,.337,0x3c3b36,M.AGGREGATE)
    letters(f,x-.189,4.29,.373,1.932,.522,'denodo',paper,'Sans',733,0)
    for(let k=0;k<7;k++)f.disk(x+.936+.147*cos(k*pi/3),4.466+.147*sin(k*pi/3),.408,.045,.045,paper,M.METAL,7)
   }
   if(westEntry&&i===6){
    f.box(x,4.299,.177,u,1.881,.337,0x3c3b36,M.AGGREGATE)
    for(let k=-2;k<=2;k++)f.front(x-.852+k*.077,4.285,.387,.055,.437-.089*Math.abs(k),paper,M.METAL)
    for(let [t,y] of [['CUSHMAN &',4.406],['WAKEFIELD',4.182]])letters(f,x+.182,y,.369,1.389,.196,t,paper,'Sans',681,3)
   }
  }else{
   if(sideEntry){
    door(f,x,-.069,u,3.578,bronze,l,'',true,23,false,.14)
   }else{
    const z=outer&&!east&&i>=10?.819:.715
    pane(f,x,u,z,3.527,corner?1:2,bronze,23,l,0,0,.044,glass)
    if(blind&&l)for(let s of sides){
     let b=i===1||i===4?1.01:s===1?.974:1.57
     f.front(x+s*u/4,(b+3.483)/2,.049,u*.458,3.483-b,tint(0xcab893,R.b(.96,1.067)),M.FABRIC)
     f.front(x+s*u/4,b,.057,u*.466,.043,0xb5a693,M.METAL)
    }
   }
   panels(f,x,u,granite,l,3.537,5.199)
  }
  if(east&&(face===1&&i===1||face===0&&i===4))stanfordFCU(f,x,u)
  if(closed&&!doors)panels(f,x,u,granite,l,5.211,7.677)
  else pane(f,x,u,5.237,7.66,corner?1:2,bronze,23,l,0,0,.041,tint(0x948d7f,R.b(.802,1.098)))
  if(corner)f.box(i?w:0,4.172,0,.136,6.995,.136,bronze,M.METAL)
 }
}

function link(f,w,l){
 // One enclosed crossing between each wing and the office tower.
 f.box(w/2,4.236,0,w,.335,3.844,stone,M.STUCCO)
 f.box(w/2,7.959,0,w,.304,4.054,rim,M.AGGREGATE)
 for(let s of sides){
  const q=f.sub(w/2,s*1.922,s>0?0:pi)
  q.box(0,4.783,-.066,w,1.134,.125,granite,M.AGGREGATE)
  pane(q,0,w,5.366,7.843,3,bronze,23,l,0,0,.064,0x908b83)
  q.box(0,8.39,0,w,.117,.156,stone,M.CONCRETE)
  if(l)for(let x of [-w/3,0,w/3])q.box(x,8.217,0,.053,.464,.072,bronze,M.METAL)
 }
 if(l)for(let x of [w*.225,w*.498,w*.75]){
  for(let z of [-.839,.831]){
   f.pole(x,z,4.039,.05,.132,bronze,M.CHROME,.13,9)
   f.pole(x,z,4.031,.016,.084,0xffddb1,M.GLOW,.085,9)
  }
 }
}

function wing(b,l,g,index){
 const [x,n]=wings[index],w=(n+1)*db,r=new Frame(b,x,center)
 if(g){
  g.rect(r,0,0,w+.582,d+.593,.132)
  for(let j=0;j<4;j++){
   const q=r.sub(0,0,-j*pi/2).sub(0,j%2?w/2:d/2)
   for(let i=0;i<=(j%2?14:n);i++)g.rect(q,(i-(j%2?14:n)/2)*db,.418,.278,.418,.029)
  }
  return
 }
 r.box(0,7.846,0,w,d*.018,d,0xbeb6a9,M.GRAVEL)
 r.box(0,.081,0,w-.338,.148,d-.31,0xaba49e,M.AGGREGATE)
 for(let j=0;j<4;j++){
  const count=j%2?14:n
  const q=r.sub(0,0,-j*pi/2).sub(-db*(count+1)/2,j%2?w/2:d/2)
  facade(q,count,j,index===1,l)
 }
}


const terraces=[
 // Front walk planting boxes with built-in redwood planks.
 [524.461,-16.571,5.66,.976,0,1],
 [536.498,-16.571,4.79,.978,0,2],
 [579.712,-16.793,3.811,1.091,0,3],
 [587.947,-15.791,3.519,1.156,-pi/2,0],
 [585.27,-18.973,3.316,.968,0,0],
 [521.735,-13.962,3.425,1.224,pi/2,0],
 [590.892,-23.574,2.518,.593,-pi/2,0],
 [590.892,-26.338,2.518,.593,-pi/2,0],
 [576.765,-36.445,4.652,.893,pi/2,0],
 [539.766,-34.385,5.662,.933,-pi/2,0]
]
function planters(b,l,g,dine){
 const R=rng(521)
 for(let [x,z,w,d,a,seat] of terraces){
  const f=new Frame(b,x,z,a,ground)
  if(dine){
   if(seat===2||seat===3){
    dine(f.sub(.312,d/2+.203),seat===2?25:30)
    if(seat===3)dine(f.sub(-.549,d/2+.195),22)
   }
   continue
  }
  if(g){
   g.rect(f,0,seat?.242:0,w,d+(seat?.484:0),.071)
   continue
  }
  f.box(0,.298,0,w,.587,d,0xc5bbaa,M.AGGREGATE)
  f.box(0,.076,0,w+.021,.063,d+.022,0x897a65,M.AGGREGATE)
  f.flat(0,.598,0,w-.182,d-.142,0x4a3f2f,M.SOIL)
  if(seat){
   f.box(0,.205,d/2+.222,w-.423,.408,.455,0xa49d8b,M.CONCRETE)
   for(let j=0;j<4;j++)f.box(0,chairSeat,d/2+.066+j*.124,w-.276,.069,.11,tint(0x9c5c3d,.904+.034*j),M.PLANK)
  }
  if(!l)continue
  if(x>590){
   for(let j=-1;j<=1;j++){
    let k=j*.716
    f.pole(k,0,.579,.574,.019,0x735343,M.BARK,.016,7)
    bush(f,k,.965,0,.207,.488,0x697837,R,l)
    bush(f,k,.563,.071,.408,.283,0x607632,R,l)
   }
   continue
  }
  for(let j=0;j<Math.floor(w/.46);j++){
   let t=-w/2+.331+.46*j,a=R.b(-.154,.154),c=R.pick([0x596e3b,0x879449,0x798b5c,0x85935f,0x5e8057])
   bush(f,t,.572,a,.35,R.b(.229,.53),c,R,l,j%4===3?0xe7e2bf:0)
   if(l===2)tuft(f,t,.588,-a-.116,.262,R.b(.336,.651),tint(c,1.103),R)
  }
 }
}
const bicycleRacks=[532.656,533.41,534.164,534.918,535.672]
function racks(b,l,g){
 for(let x of bicycleRacks){
  const f=new Frame(b,x,-19.066,pi/2)
  if(g){g.rect(f,0,0,1.151,.117,.035);continue}
  for(let s of sides){
   f.pole(s*.483,0,ground,.709,.027,iron,M.METAL,.027,l?7:5)
   if(l)f.pole(s*.483,0,ground,.027,.089,iron,M.METAL,.086,7)
  }
  for(let j=0;j<7;j++)f.pipe([.483*cos(j*pi/7),.842+.175*sin(j*pi/7),0],[.483*cos((j+1)*pi/7),.842+.175*sin((j+1)*pi/7),0],.027,iron,M.METAL,.027,6,false)
 }
}
function paving(b,l){
 const f=new Frame(b,555.786,-37.202)
 f.box(0,.113,0,69.97,.066,51.341,0xbab0a4,M.CONCRETE)
 if(l){
  for(let i=-15;i<=15;i++)f.flat(i*2.226,.148,0,.019,51.214,0x736e68,M.AGGREGATE)
  for(let j=-11;j<=11;j++)f.flat(0,.151,j*2.227,69.933,.018,0x8c8178,M.AGGREGATE)
 }
}
export function wings525(b,r,l){
 wing(b,l,null,0)
 wing(b,l,null,1)
 link(new Frame(b,540.368,-28.208),5.911,l)
 link(new Frame(b,570.438,-28.208),5.975,l)
 paving(b,l)
 planters(b,l)
 racks(b,l)
}
export function courtWalls(g){
 wing(null,0,g,0)
 wing(null,0,g,1)
 planters(null,0,g)
 racks(null,0,g)
}
export function courtLife(dine,stand){
 planters(null,0,null,dine)
 stand(new Frame(null,551.346,-14.247,.266),30)
 stand(new Frame(null,552.276,-13.969,-2.966),23)
 stand(new Frame(null,571.933,-12.438,-.271),28)
 stand(new Frame(null,572.966,-12.607,3.041),20)
}
export function courtStrolls(add){
 add(523.226,-12.489,550.261,-12.353,1.078,15.8,'downtown')
 add(573.462,-15.92,573.627,-43.523,.683,16.04,'downtown')
 add(542.428,-40.719,542.562,-13.638,.671,20.11,'downtown')
}

