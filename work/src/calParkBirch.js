// Three-storey white arcade at 299. Each of the five wide openings
// below the belt course divides into a pair of round-headed windows.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {bush,tuft} from './garden.js'
import {site,solid,glass,plant,west,south} from './calParkFrame.js'

const stucco=0xf4f2e9,shadow=0xd4c9b9,brown=0x685c51,bronze=0x433934
const blue=0x637680,light=0x81919a,wall=0xe9e1cd,iron=0x393b3b

function arches(f,l,step,count,side){
 // There is a dark anodized surround behind a pale masonry return.
 // The spandrel below the glass is an opaque bronze panel.
 const n=l===2?11:l===1?8:6,r=step*.373,d=.178
 for(let y of [3.873,7.069]){
  const h=y+2.727-r,t=y+2.94
  for(let i=0;i<count;i++){
   const q=f.sub(step*(i-(count-1)/2),0),w=step*.5
   q.arch(0,y,.006,2*r,2.727,bronze,M.METAL,n)
   q.arch(0,y+.43,.013,2*r-.125,2.216,(i+(y<5))%3?blue:light,M.WINDOW,n)
   q.front(0,y+.251,.019,r*2-.059,.496,brown,M.METAL)
   q.front(0,y+1.569,.031,.054,2.093,bronze,M.METAL)
   for(let s of [-1,1])q.box(s*(w+r)/2,(h+y)/2,.103,w-r,h-y,d,stucco,M.STUCCO,s===1?9:5)
   const at=(i,z)=>q.p(r*cos(pi*i/n),h+r*sin(pi*i/n),z)
   for(let j=0;j<n;j++){
    const p=r*cos(pi*j/n),P=r*cos(pi*(j+1)/n)
    q.b.quad(at(j+1,d+.014),at(j,d+.014),q.p(p,t,d+.014),q.p(P,t,d+.014),stucco,M.STUCCO)
    if(l)q.b.quad(at(j,d+.014),at(j+1,d+.014),at(j+1,.011),at(j,.011),shadow,M.STUCCO)
   }
   for(let s of [-1,1])q.front(s*(w+r)/2,(h+t)/2,d+.014,w-r,t-h,stucco,M.STUCCO)
   if(l){
    q.box(0,y+.531,.051,r*2-.071,.042,.089,bronze,M.METAL,29)
    q.box(0,y+1.59,.038,.047,2.091,.065,bronze,M.METAL,29)
   }
  }
  f.box(0,y-.171,.069,count*step,.342,.248,stucco,M.STUCCO)
  f.box(0,y-.039,.213,count*step+.053,.113,.106,0xece5db,M.STONE)
 }
 f.box(0,3.107,.085,count*step+.041,.851,.266,stucco,M.STUCCO)
 f.box(0,10.142,.073,count*step,.286,.324,stucco,M.STUCCO)
 // The long eave projects over the corner. Return the Birch end
 // into its fascia instead of overlapping the two roof slabs.
 const shift=side?.344:0,L=count*step-shift*2
 f.box(shift,10.333,.379,L+1.561,.231,.857,brown,M.PLANK)
 f.box(shift,10.568,.446,L+1.59,.253,.971,stucco,M.STUCCO)
 if(l===2)for(let j=0;j<8;j++)f.box(shift,10.206,j*.093+.085,L+1.54,.037,.066,0x7b6657,M.PLANK)
}

function pier(f,l,g,x,cap=0){
 // The ground-floor opening is a long shallow rectangle with a pair
 // of curved haunches. Its silhouette differs from the upper arches.
 const q=f.sub(x,0),w=.698
 solid(q,g,-w*.5,.012,w*.5,.493,2.881,stucco,M.STUCCO,.015,15)
 if(g)return
 const count=l===2?9:6
 for(let s of [-1,1]){
  if(cap===s)continue
  const t=2.829,r=.896
  const a=(i,z)=>q.p(s*(w*.5+r-r*cos(pi*i/(2*count))),t-r+r*sin(pi*i/(2*count)),z)
  for(let i=0;i<count;i++){
   const aa=a(i,.494),ab=a(i+1,.494)
   const X=s*(w*.5+r-r*cos(pi*i/(2*count))),U=s*(w*.5+r-r*cos(pi*(i+1)/(2*count)))
   const high=q.p(X,2.946,.494),end=q.p(U,2.946,.494)
   if(s===1){
    q.b.quad(aa,ab,end,high,stucco,M.STUCCO)
    q.b.quad(aa,a(i,.016),a(i+1,.016),ab,shadow,M.STUCCO)
   }else{
    q.b.quad(ab,aa,high,end,stucco,M.STUCCO)
    q.b.quad(ab,a(i+1,.016),a(i,.016),aa,shadow,M.STUCCO)
   }
  }
 }
 q.box(0,2.97,.193,.701,.193,.601,stucco,M.STUCCO,15)
 q.box(0,.191,.241,.744,.181,.546,shadow,M.STONE,15)
}

function arcade(f,l,g,w,count,side){
 const step=w/count
 for(let i=0;i<=count;i++)pier(f,l,g,(i-count/2)*step,i===0?-1:i===count?1:0)
 if(g)return
 arches(f,l,step/2,count*2,side)
 f.box(0,3.127,.327,w+.707,.607,.351,stucco,M.STUCCO)
 f.box(0,side?2.79:2.784,.269,w+.705,.121,.493,shadow,M.STONE)
 f.flat(0,side?.15:.148,.387,w+.721,.991,0x9b735b,M.BRICKWALK)
 for(let i=0;i<count;i++){
  const q=f.sub((i-(count-1)/2)*step,0),entry=side?(i===2):(i===2||i===1||i===3)
  glass(q,l,0,1.488,.009,step-.679,2.58,4,bronze,i%2?blue:light,M.GLASS,.05,2.486)
  q.box(0,.298,.094,step-.684,.351,.188,brown,M.METAL)
  if(entry){
   const label=side?'115':i===2?'299':i===3?'110':'100'
   door(q,0,.141,1.955,2.645,bronze,l,label,true,M.GLASS)
   q.flat(0,.157,.456,2.36,.829,0x494340,M.FABRIC)
   if(!side&&i===2){
    q.box(0,2.598,.304,2.061,.299,.057,bronze,M.METAL)
    sign(q,0,2.592,.337,1.728,.17,'299 CALIFORNIA',0xf0dfc4,'Sans',480,5,false,true)
    for(let s of [-1,1])q.box(s*1.121,1.478,.127,.123,2.632,.172,0xdbd1ba,M.STONE)
    if(l){
     q.box(-1.563,1.628,.135,.647,.893,.086,0xaf9765,M.METAL)
     q.front(-1.563,1.631,.183,.598,.842,brown,M.METAL)
     for(let j=0;j<11;j++)q.front(-1.58,1.931-.064*j,.188,j%3===1?.425:.271,.021,wall)
    }
   }else if(side){
    const logo=q.sub(.015,.516)
    sign(logo,-1.548,3.152,.014,2.487,.594,'coder',0x273546,'Sans',690,3,false,true)
    sign(logo,.478,3.151,.015,1.511,.576,'sch',iron,'Sans',560,2,false,true)
    sign(logo,2.158,3.152,.015,.831,.576,'ol',iron,'Sans',560,2,false,true)
    logo.disk(1.485,3.139,.017,.218,.215,0x84bd31,M.METAL,19)
    logo.disk(1.485,3.139,.028,.141,.14,stucco,M.METAL,16)
    logo.front(1.485,3.251,.042,.081,.284,0x84bd31)
    if(l)for(let j=0;j<3;j++)sign(logo,-2.914,3.296-.147*j,.021,.141,.147,'the'[j],0x263540,'Sans',670)
    sign(q,.018,2.552,.297,.657,.137,'SUITE 115',wall,'Sans',420,4)
    q.box(1.817,.434,.143,1.492,.696,.248,0x90654c,M.BRICK)
    q.front(-.598,1.668,.281,.658,.846,0x444944,M.FABRIC)
    sign(q,-.598,1.687,.287,.548,.097,'theCoderSchool',wall,'Sans',610,0)
   }else if(i===3){
    // The September 2025 bar occupies the old wine-bar suite.
    sign(q,.035,1.844,.303,1.479,.184,'BAR UNDERDOG',0xf1dbb2,'Sans',590,4,false,true)
    if(l){
     for(let s of [-1,1]){
      const lamp=q.sub(s*1.593,.067)
      lamp.pole(0,0,1.982,.769,.011,brown,M.METAL,.012,5)
      lamp.pole(0,0,1.813,.207,.189,0xf0ad66,M.GLOW,.117,9)
      lamp.front(0,.879,.02,1.03,.258,0x79543b,M.PLANK)
      lamp.front(0,1.021,.03,1.087,.063,0xa37952,M.PLANK)
     }
    }
   }
  }else if(l&&(!side||i===0)){
   const r=rng(278+i)
   for(let j=0;j<16;j++){
    const x=(j-7.5)*((step-.886)/16)
    q.front(x,1.181,.043,(step-.901)/16,.946,tint(i<2?0xc3beb1:0x6e5c50,r.b(.82,1.11)),M.FABRIC)
   }
  }
 }
}

function birch(f,l,g){
 // The overhanging roof measures almost a metre beyond the window line.
 solid(f,g,122.083,13.216,149.474,39.643,10.585,stucco)
 const north=f.sub(135.779,13.211,south)
 const side=f.sub(122.076,24.281,west)
 arcade(north,l,g,26.911,5,false)
 arcade(side,l,g,21.805,4,true)
 if(g)return
 for(let i=0;i<3;i++)side.flat(1.03+(i-1)*7.479,.154,1.691,6.738,2.401,0x915f47,M.BRICKWALK)
 f.box(135.386,10.666,26.034,28.475,.157,27.388,0xddd8ce,M.GRAVEL)
 f.box(121.687,10.405,25.974,1.024,.478,27.265,stucco,M.STUCCO)
 f.box(148.993,10.535,26.585,2.011,.422,26.333,stucco,M.STUCCO)
 f.box(135.938,10.556,38.667,27.975,.459,2.015,stucco,M.STUCCO)
 f.box(122.039,1.548,13.266,.756,2.895,.742,stucco,M.STUCCO)
 f.box(122.068,7.012,13.258,.492,6.966,.59,stucco,M.STUCCO)
 const back=f.sub(135.965,39.647)
 for(let i=0;i<8;i++)glass(back,l,(i-3.5)*3.209,8.979,.035,2.652,1.777,2,brown,light,M.WINDOW,.063)
 for(let i=0;i<3;i++){
  const q=f.sub(122.049,37.519,west)
  q.box(0,4.845+1.452*i,.047,3.681,.448,.187,brown,M.METAL)
 }
 // Four skylight panes over each side of the raised atrium.
 const lantern=f.sub(138.356,27.517)
 lantern.box(0,11.598,0,9.061,1.922,7.912,shadow,M.STUCCO)
 for(let z of [-1.551,1.574]){
  lantern.box(0,12.546,z,6.857,.162,1.876,brown,M.METAL)
  for(let i=0;i<4;i++)lantern.flat((i-1.5)*1.651,12.638,z,1.55,1.649,0x676d71,M.GLASS)
 }
 for(let [x,z,w,d,h] of [[126.8,18.023,1.411,3.392,1.09],[140.71,18.201,1.213,2.319,1.264],[133.72,20.07,1.668,2.342,1.054],[131.893,28.196,1.292,3.919,1.718],[134.236,37.163,1.813,1.319,1.103]])plant(f,l,x,z,10.75,w,d,h)
}

export const birchSites=[site(59734,10.717,birch),site(59735,7.502,cafe)]

// A separate two-storey restaurant and office building closes the arcade.
// The pergola, heater stands and half-height steel screen extend across
// the sidewalk from the dark sign band on the cream brick wall.
function cafe(f,l,g){
 const wood=0x8d5233,cream=0xe6d6b6,black=0x34332f
 solid(f,g,122.346,39.683,147.415,52.142,7.484,cream)
 const q=f.sub(122.336,45.866,west)
 if(g){
  g.rect(q,-.976,1.629,9.021,2.715,.053)
  g.rect(q,3.724,2.727,.626,.689,.052)
  g.rect(q,5.411,2.824,1.227,.557,.056)
  g.rect(q,6.678,.748,.694,.593,.036)
  return
 }
 for(let i=0;i<4;i++){
  const x=(i-1.5)*3.166
  glass(q,l,x,4.711,.004,1.666,1.607,2,0xa9abad,0x717c7e,M.BLINDS,.051,4.775)
 }
 sign(q,4.749,4.331,.126,1.553,.33,'Greenlight',0xb2c59d,'Sans',570,1,false,true)
 q.box(0,7.477,.041,12.597,.139,.199,wall,M.STONE)
 for(let x of [-5.999,6.009])q.box(x,3.756,.051,.472,7.459,.186,0xf2e7cd,M.BRICK)
 glass(q,l,-1.046,1.556,.021,9.417,2.541,7,brown,0x5f6866,M.GLASS,.087,2.322)
 door(q,3.767,.122,1.538,2.645,bronze,l,'2437',false,M.GLASS,true)
 door(q,-4.896,.122,1.134,2.583,bronze,l,'',false,M.GLASS)
 q.box(5.462,1.544,.102,1.469,2.778,.372,0xb3927a,M.BRICK)
 sign(q,5.169,2.594,.303,.608,.17,'2439',wall,'Sans',550,3)
 q.box(0,3.334,.161,13.021,1.031,.504,black,M.METAL)
 q.box(0,2.81,.178,13.061,.174,.673,0x242622,M.METAL)
 for(let i of [-1,1]){
  sign(q,3.638*i,3.242,.421,i===1?3.579:2.666,.461,i===1?'restaurant  &  bar':'eat   drink',0xf3f1eb,'Sans',520,1,false,true)
 }
 for(const [z,w,h,c]of [[.429,1.128,.643,0x722c24],[.443,1.063,.579,0xc35244],[.476,.991,.524,0xbd4439]])q.disk(0,3.476,z,w,h,c,M.METAL,22)
 sign(q,.011,3.644,.493,1.422,.564,'Café',0xf9eade,'Serif',540,2,false,true)
 q.front(.013,3.243,.496,1.158,.166,0xf1e2ce)
 sign(q,.013,3.243,.504,1.078,.163,'PRO BONO',0x623933,'Sans',650,7,false,true)

 // Cedar beams beneath corrugated roofing and scalloped shade cloth.
 for(let x of [-5.676,-2.587,.491,3.167])q.box(x,1.363,2.764,.112,2.604,.128,wood,M.PLANK)
 q.box(-1.24,2.509,2.656,9.145,.214,.267,wood,M.PLANK)
 for(let i=0;i<13;i++)q.box(-5.641+.749*i,2.658,1.551,.106,.163,3.167,wood,M.PLANK)
 q.flat(-1.242,2.756,1.652,9.121,3.09,0xadaca6,M.TIN)
 q.box(-1.241,2.741,3.141,9.071,.053,.122,0xc1c0b8,M.METAL)
 if(l===2)for(let j=0;j<53;j++)q.box(-5.682+j*.171,2.782,1.596,.066,.042,3.154,0xd0cabb,M.METAL,29)
 const shade=0xb48958
 for(let x of [-4.141,-1.021,1.866]){
  q.box(x,2.232,2.759,2.836,.493,.019,shade,M.FABRIC)
  q.box(x,1.147,1.293,1.649,.057,.868,stucco,M.FABRIC)
  q.box(x,.664,1.293,.092,.925,.077,bronze,M.METAL)
  for(let u of [-.876,.874]){
   q.box(x+u,.593,1.217,.366,.063,.472,wood,M.PLANK)
   q.box(x+u,1.007,1.431,.357,.543,.041,wood,M.PLANK)
   for(let v of [-.164,.162])q.box(x+u+v,.673,1.416,.046,1.123,.051,wood,M.PLANK)
  }
 }
 const r=rng(2437)
 q.box(-1.264,.541,2.771,9.133,.805,.093,0xafb2ac,M.METAL)
 if(l)for(let i=0;i<8;i++)q.box(-1.264,.209+i*.093,2.831,9.079,.042,.033,0xc4c5bd,M.METAL)
 for(let i=0;i<6;i++)q.box(-5.781+i*1.81,.545,2.84,.082,.899,.084,wood,M.PLANK)
 q.box(-1.262,.973,2.753,9.162,.089,.199,wood,M.PLANK)
 for(let i=0;i<=15;i+=l?1:2)bush(q,-5.664+i*.583,.889,2.624,.259,r.b(.28,.642),0x738245,r,l,i%3===1?0xc57057:0)
 for(let x of [-5.734,3.581]){
  q.box(x,.494,2.713,.588,.729,.641,0x948c7e,M.CONCRETE)
  for(let i=0;i<4;i++)tuft(q,x+r.b(-.144,.16),.811,2.687,.336,r.b(.541,1.102),r.pick([0x728354,0x9a9f46,0xa1a159]),r)
 }
 for(let x of [5.034,5.823]){
  q.pole(x,2.81,.123,.708,.213,0x74634f,M.METAL,.221,9)
  q.pole(x,2.81,.81,1.411,.059,bronze,M.METAL,.059,7)
  q.pole(x,2.81,2.091,.236,.155,black,M.METAL,.169,10)
  q.pole(x,2.81,2.326,.123,.398,0x9d907a,M.CHROME,.09,12)
 }
 // Wall menu cases and the clinic's narrow sidewalk panel.
 for(let x of [5.041,5.837]){
  q.box(x,1.86,.366,.648,.884,.159,bronze,M.METAL)
  q.front(x,1.86,.452,.566,.812,x>5.4?0xbdb9a5:0xe9dfce)
  if(l)for(let j=0;j<16;j++)q.front(x,2.16-j*.043,.46,j%3===1?.344:.453,.011,brown)
 }
 const signboard=q.sub(6.692,.713,-.137)
 signboard.box(0,.794,0,.733,1.346,.107,0x74413b,M.PLANK)
 signboard.box(0,.187,0,.867,.114,.581,brown,M.METAL)
 for(let [y,text]of[[1.26,'OCEAN'],[1.089,'ACUPUNCTURE'],[.913,'2nd Floor']])sign(signboard,0,y,.064,.652,.143,text,cream,'Sans',550)
 const side=f.sub(134.853,52.149)
 for(let i=0;i<6;i++)glass(side,l,(i-2.5)*3.788,4.945,0,2.313,1.546,2,0xa9adae,light,M.BLINDS,.059,5.19)
 for(let u of [-10.477,3.698,8.029])door(side,u,.028,1.019,2.471,bronze,l,'',false,M.GLASS)
 side.box(0,2.688,.165,24.837,.242,.631,0x948c7d,M.METAL)
 for(let [x,z,w,d,h]of[[136.335,44.507,1.081,2.139,1.201],[140.672,45.434,1.664,1.118,.631],[130.288,44.607,1.075,1.214,.83]])plant(f,l,x,z,7.497,w,d,h)
}
