// Forest at Emerson. The public path from the sidewalk into Delfina's courtyard
// follows the gap between the surveyed walls at 643 and 651.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

const goldLight=0xffdd9e,slate=0x393e3b,linen=0xeaddc7
function bracket(f,x,y,l,dir=1){
 const pipe=0x4a4744
 f.pipe([x,y,0],[x,y+.165,.267],.019,pipe,M.METAL)
 f.pipe([x,y+.165,.267],[x,y+.042,.539],.021,pipe,M.METAL)
 f.pole(x,.539,y-.072,.123,.113,pipe,M.METAL,.046,9)
 if(l)f.ball(x,y-.091,.539,.054,dir>0?goldLight:paper,M.GLOW,.038,.054)
}
function pavers(f,w,d){
 f.box(0,.101,0,w,.109,d,0xc2b098,M.BRICKWALK)
}
function ivy(f,x,z,w,b,t,l){
 // The flat evergreen Boston ivy is clipped to the window head at Buca,
 // and spills over the garden wall toward the raised Delfina parapet.
 const R=rng(f.z+w),h=t-b
 f.box(x,(b+t)/2,z-.041,w,h,.092,0x557032,M.MOSS)
 if(!l)return
 const n=round(w/.397),r=ceil(h/.468)
 for(let i=0;i<n;i++)for(let j=0;j<r;j++){
  let X=x+w*((i+R.b(.25,.711))/n-.5),Y=b+h*(j+R.b(.281,.741))/r
  f.b.spray(f.p(X,Y,z+R.b(.029,.142)),f.a,R.b(-.38,.463),.72,.81,R.b(-.87,.803),R.pick([0x617738,0x627d3f,0x789046,0x516f37,0x536431]),M.SHRUB,[-sin(f.a),.217,cos(f.a)],1,i%2)
 }
}
export function office644(b,r,l){
 const q=segment(b,-9.741,241.152,-9.903,227.585)
 const w=q.len,stone=0xcac0ae,sand=0xcaba9e,brown=0x685043,bronze=0x766354
 let record=r.slice()
 record[2]=7.043
 shell(b,record,l,stone,M.STUCCO,'E')
 q.box(0,6.966,-2.201,w,.478,4.514,stone,M.LIMESTONE)
 q.box(0,7.247,-.122,w+.152,.15,.389,0xb5aa9b,M.STONE)
 q.box(0,6.721,-1.986,w,.253,4.181,stone,M.STONE)
 q.box(0,3.392,-4.799,w,6.857,.245,stone,M.STUCCO)
 // The recess spans a glazed double-height stairwell and two entrances.
 if(l)ivy(q.sub(-w/2,-12.418,pi/2),0,.128,18.918,.253,6.453,l)
 const d=4.511
 q.flat(0,.152,-2.237,w,d,0xaba08c,M.TRAVERTINE)
 for(let side of [-1,1]){
  let v=q.sub(side*(w/2-1.934),0)
  v.box(0,3.212,-2.355,3.866,6.476,4.565,stone,M.STUCCO)
  for(let s of [-1,1]){
   v.box(s*1.567,3.388,-.037,.685,6.587,.341,sand,M.LIMESTONE)
   v.box(s*1.567,.552,.083,.706,1.051,.192,0x9a8c79,M.STONE)
   v.front(s*1.557,3.598,.143,.025,5.216,bronze,M.METAL)
   if(l)for(let y of [1.701,5.751])for(let i=-2;i<=2;i++)v.front(s*1.566,y+.078*i,.152,.105,.055,brown,M.METAL)
  }
  for(let [bt,tp]of [[.977,3.335],[4.786,6.431]]){
   pane(v,0,2.423,bt,tp,1,brown,23,l,-.046,0,.033,0x9da3a3)
   v.box(0,bt-.046,.054,2.484,.105,.254,stone,M.STONE)
   v.box(0,tp+.036,.051,2.51,.107,.228,stone,M.STONE)
  }
  v.box(0,4.069,.038,2.443,1.184,.215,stone,M.STUCCO)
  for(let t of [-1,1]){
   v.box(t*.48,4.186,.264,.315,.199,.242,bronze,M.METAL)
   v.box(t*.48,4.085,.261,.266,.027,.204,0xffe8b1,M.GLOW)
  }
 }
 const wing=w/2-3.89
 for(let s of [-1,1]){
  let v=q.sub(s*wing,-d*.5,s*pi/2)
  v.box(0,3.994,.072,d,.266,.211,sand,M.STONE)
  pane(v,0,2.865,4.713,6.121,2,bronze,23,l,.047)
  door(v,.761,.018,1.327,2.891,brown,l,'',false,23)
  sign(v,.761,2.594,.172,.587,.198,s>0?'644':'648',paper,'Sans',545,9)
  v.box(-1.219,1.644,.13,1.412,1.332,.137,brown,M.METAL)
  v.front(-1.219,1.644,.205,1.319,1.214,0xc8b9a5,M.METAL)
  if(l)for(let j=0;j<7;j++)v.front(-1.342,2.071-j*.131,.21,j%3?.911:.743,.029,0x5e5547)
 }
 const back=q.sub(0,-4.621)
 back.box(0,3.405,.043,5.983,6.786,.179,0x544a41,M.STUCCO)
 pane(back,0,5.207,4.329,6.338,3,bronze,23,l,.164)
 for(let i=0;i<16;i++){
  let y=.156+i*.181,z=3.727-i*.208
  back.box(-.977,y*.5,z,2.387,y,.249,0x897a68,M.STONE)
  if(l)back.box(-.977,y,z,2.477,.051,.278,0xc6bca2,M.STONE)
 }
 for(let s of [-1,1]){
  let x=-.974+1.181*s
  back.pipe([x,1.131,3.729],[x,3.902,.597],.033,brown,M.CHROME)
  if(l)for(let j=0;j<5;j++)back.pole(x,3.71-j*.781,.198+j*.678,.959,.021,brown,M.METAL)
 }
 door(back,1.519,.185,1.173,2.64,bronze,l)
 if(l)for(let j=0;j<2;j++)pots(q,.937+j*1.102,-.49,rng(644+j),l,1.333)
}
const patio=b=>new Frame(b,9.237,247.249,pi/2)
function cypress(f,x,z,l){
 const red=0xac3929
 f.pole(x,z,.152,.756,.196,red,M.STUCCO,.283,13)
 f.pole(x,z,.862,.086,.296,red,M.STUCCO,.293,13)
 f.pole(x,z,.942,.022,.255,0x554831,M.SOIL,.261,12)
 if(!l)return
 const R=rng(x+459)
 for(let i=0;i<3;i++){
  let a=[-.134,.162,.039][i],h=[.393,.549,.788][i]
  f.pipe([x,.921,z],[x+a,.911+h,z+.093],.026,bronze,M.BARK,.017,5)
  bush(f,x+a,.768+h,z,.331,.51,0x718d4b,R,1)
 }
}
function hostMenu(f,x,z,l){
 const q=f.sub(x,z,.213)
 q.box(0,.777,0,.694,1.011,.052,0x34594c,M.PLANK)
 q.front(0,.783,.033,.61,.912,paper,M.MATTE)
 for(let s of [-1,1])q.beam([s*.311,.164,-.336],[s*.311,1.26,-.049],.051,.052,0x36534b,M.PLANK)
 sign(q,0,1.116,.044,.506,.117,'BUCA',0xa44031,'Script',550,1)
 sign(q,0,.998,.044,.543,.086,'di BEPPO',0x36664d,'Narrow',636,6)
 if(l)for(let i=0;i<7;i++)q.front(0,.892-i*.067,.044,i%2?.269:.426,.018,i%3?0x695241:0x9a4036)
}
function buca(b,l){
 const f=new Frame(b,9.293,236.879,pi/2)
 const w=11.933,rosso=0x81372a,ivory=0xe9dbbe,black=0x2b3032
 f.box(0,2.851,-15.488,w,5.701,30.908,0x8f8169,M.STUCCO)
 f.box(0,2.815,-.227,w,5.56,.527,rosso,M.STUCCO)
 for(let s of [-1,1])f.box(s*(w/2-.178),2.793,.054,.394,5.351,.254,s===-1?0xbd8e43:0x596e36,M.STUCCO)
 if(!l)f.box(0,4.571,.087,w,2.079,.145,0x586337,M.MOSS)
 else{
  ivy(f,.157,.148,11.529,3.511,5.623,l)
  ivy(f,5.753,.193,.38,.206,4.326,l)
 }
 const doorX=-1.498
 for(let [a,v] of [[-5.511,doorX-.597],[doorX+.597,5.447]]){
  const x=(a+v)/2,u=v-a,n=round(u/1.035)
  f.box(x,.469,.204,u,.765,.287,a>0?0xb38f6d:black,a>0?M.BRICK:M.METAL)
  pane(f,x,u,.859,2.973,n,black,53,l,.169,2.504,.079)
  if(l)for(let i=0;i<n;i++){
   const g=f.sub(x+u*((i+.5)/n-.5),.211)
   g.front(0,1.642,0,u/n-.106,1.47,ivory,M.BLINDS)
   g.front(0,1.642,.024,u/n-.114,1.461,0x460000,78)
   if((i===1||i===n-2)&&n>4)sign(g,0,1.708,.043,.843,.326,i===1?'BUCA':'ITALIAN',0xeb543b,'Narrow',750,4,true)
  }
 }
 door(f,doorX,.184,1.24,2.983,black,l,'',false,53)
 sign(f,doorX,2.779,.327,.576,.181,'643',cream,'Sans',533,8)
 const deck=f.sub(0,.191)
 deck.box(0,3.531,.821,w-.293,.193,1.872,0x8b462e,M.METAL)
 deck.box(0,3.621,1.752,w-.268,.388,.111,0x974e32,M.METAL)
 if(l)for(let j=-19;j<=19;j++){
  deck.ball(j*.286,3.388,1.713,.023,goldLight,M.GLOW,.038,.023,5)
  if(j%5===0)deck.pole(j*.281,.967,3.404,.057,.093,litColor,M.GLOW,.087,9)
 }
 // Two pieces of lettering. Larger script on the ivy, smaller blade under the marquee.
 sign(f,-3.761,5.091,.406,2.298,.87,'Buca',0xff3e22,'Script',640,1,true,true)
 sign(f,-3.566,4.637,.407,1.409,.281,'di BEPPO',0xbdde73,'Narrow',663,4,true)
 let p=f.sub(doorX,1.108,pi/2)
 p.box(0,2.956,0,1.02,.636,.178,0x80452b,M.METAL)
 for(let s of [-1,1]){
  let q=p.sub(0,.092*s,s===1?0:pi)
  for(let y of [2.693,3.186])q.box(0,y,.022,.958,.031,.032,0xffb657,M.GLOW)
  sign(q,0,2.983,.051,.924,.372,'Buca',0xff5734,'Script',519,0,true)
 }
 if(l){
  f.box(2.687,.696,.517,5.596,.947,.562,0xb08b68,M.BRICK)
  f.box(2.687,1.149,.517,5.681,.068,.579,0xe2cba6,M.STONE)
  for(let i=0;i<10;i++)bush(f,.118+i*.546,1.152,.523,.317,.219,0x5b763c,rng(61+i),1,i%2?0xba4a56:0xffe0a1)
  hostMenu(f,-.548,.911,l)
 }
}
const litColor=0xffe4b7
function diningTable(f,l){
 f.box(0,.913,0,1.472,.069,.808,0x9c5f3a,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*.543,.541,0,.087,.711,.513,0x57565a,M.METAL)
  if(!l)continue
  for(let x of [-.389,.389]){
   let q=f.sub(x,s*.568,s===1?0:pi)
   q.box(0,.637,0,.378,.042,.384,0xb9c5c6,M.METAL)
   q.box(0,.926,.169,.388,.268,.039,0xc4cecf,M.METAL)
   for(let a of [-1,1])for(let c of [-1,1])q.box(a*.161,c>0?.661:.399,c*.162,.022,c>0?.979:.446,.023,0x9da6a7,M.METAL)
   if(l===2){
    q.pole(0,-.328,.951,.019,.099,paper,M.STONE,.121,8)
    q.pole(.178,-.496,.949,.117,.041,0x929fa2,M.CHROME,.046,7)
    q.box(-.153,.966,-.328,.052,.034,.173,cream,M.FABRIC)
   }
  }
 }
 if(!l)return
 f.pole(0,0,.946,.229,.047,0x4a6651,M.METAL,.044,9)
 f.pole(0,0,1.17,.082,.027,0x3f5e45,M.GLASS,.02,8)
 f.pole(.11,0,.949,.131,.041,0xdec7a4,M.STONE,.049,7)
 for(let j=-2;j<=2;j++)f.pipe([.108,1.017,0],[.11+j*.029,1.284,.011],.008,0xc79d65,M.PLANK)
}
function patioArea(b,l){
 const q=patio(b),metal=0x585d58
 pavers(q.sub(0,-7.057),8.613,14.29)
 q.box(0,2.278,-14.054,8.654,4.482,.181,0x666157,M.STUCCO)
 pane(q,0,6.674,.28,3.68,6,cream,53,l,-13.931,2.818,.057)
 for(let s of [-1,1]){
  let wall=q.sub(4.207*s,-7.081,s*pi/2)
  wall.box(0,2.127,-.106,14.294,4.238,.229,0x6d8050,M.STUCCO)
  if(s===-1)ivy(wall,0,.155,14.211,.274,4.128,l)
  else{
   pane(wall,0,13.488,.463,3.541,12,paper,53,l,.094,2.819,.048)
   ivy(wall,0,.153,14.224,3.621,4.339,l)
  }
  q.box(2.992*s,.537,-.201,2.257,.803,.629,metal,M.METAL)
  if(l)for(let i=-1;i<=1;i++)bush(q,2.994*s+.603*i,.911,-.166,.472,.732,0x667d46,rng(554+i),1,i===1?0xf0e6cb:0)
  for(let j=0;j<6;j++){
   let z=-1.976-j*2.123
   diningTable(q.sub(s*2.418,z),l)
  }
  q.box(3.383*s,3.454,-7.249,.13,.173,13.483,metal,M.METAL)
  for(let j=0;j<4;j++)q.box(3.41*s,1.773,-.867-j*4.216,.115,3.339,.119,metal,M.METAL)
 }
 for(let j=0;j<6;j++){
  let z=-1.051-j*2.353
  q.box(0,3.577,z,8.436,.126,.134,metal,M.METAL)
  if(l)for(let i=-3;i<=3;i++){
   let y=2.867+i*i*.031
   q.pole(i,z,y,3.539-y,.008,slate,M.METAL,.008,4)
   q.ball(i,y,z,.047,goldLight,M.GLOW,.077,.047,6)
  }
 }
 // A clear raised cover leaves the hanging lights and side vines visible.
 if(l)for(let s of [-1,1])b.quad(q.p(0,4.179,-.824),q.p(s*4.186,3.619,-.824),q.p(s*4.186,3.619,-13.797),q.p(0,4.179,-13.797),0x410000,78)
}
function delfina(b,l){
 const f=new Frame(b,9.118,254.974,pi/2),w=6.698,g=0x635f54,lead=0x474741
 f.box(0,2.431,-14.84,w,4.86,29.136,0x6e695e,M.STUCCO)
 f.box(0,4.361,-.171,w,1.298,.535,g,M.STUCCO)
 f.box(0,3.632,.059,w,.238,.453,lead,M.STUCCO)
 course(f,0,3.383,.11,w,g,[[-.078,.13,.222],[.076,.108,.254],[.182,.057,.294]])
 course(f,0,4.916,.057,w,lead,[[0,.143,.116],[.135,.158,.235],[.228,.051,.281]])
 for(let s of [-1,1]){
  const q=f.sub(s*2.537,0)
  q.box(0,1.852,-.113,1.534,3.68,.39,g,M.STUCCO)
  pane(q,0,1.097,1.138,2.592,1,lead,53,l,.119)
  pane(q,0,1.166,2.743,3.239,1,lead,53,l,.108)
  q.box(0,.668,.138,1.257,.817,.091,lead,M.STUCCO)
  for(let x of [1.567,3.174]){
   let tower=f.sub(x*s,.168),h=x>3?5.262:3.314
   tower.box(0,h/2,0,.31,h,.257,lead,M.STONE)
   if(l)for(let k=-2;k<=2;k++)tower.box(k*.059,h/2,.149,.034,h-.179,.055,0x787468,M.STONE)
   tower.box(0,h-.111,.065,.465,.203,.341,g,M.STONE)
  }
  cypress(f,s*1.353,.483,l)
 }
 f.box(0,1.852,-.134,3.112,3.39,.358,lead,M.METAL)
 for(let s of [-1,1]){
  let x=s*.468
  f.box(x,1.434,.102,.908,2.528,.164,0xe7bd26,M.PLANK)
  pane(f,x,.634,1.321,2.527,1,0xcfa31c,53,l,.195,0,.046)
  f.box(x,.804,.197,.681,.744,.062,0xd8ad25,M.PLANK)
  f.box(s*.111,1.178,.279,.039,.378,.067,bronze,M.CHROME)
 }
 for(let s of [-1,1])pane(f,s*1.182,.411,.597,2.71,1,lead,53,l,.117)
 sign(f,0,3.009,.137,.79,.211,'651',cream,'Sans',525,13)
 if(l){
  for(let j=-13;j<=13;j++)f.box(j*.221,3.314,.315,.093,.099,.122,0xaca18c,M.STONE)
  for(let j=-2;j<=2;j++)bracket(f,j*1.002,4.926,l)
  f.box(2.586,.554,.624,1.217,.064,.441,0x765441,M.PLANK)
  f.box(2.586,.899,.391,1.217,.147,.079,0x765441,M.PLANK)
  for(let x of [2.111,3.081])f.box(x,.579,.465,.063,.793,.086,bronze,M.METAL)
 }
 sign(f,0,4.244,.198,5.35,.789,'PIZZERIA DELFINA',0x453a22,'Narrow',766,5,false,true)
 sign(f,0,4.285,.234,5.35,.789,'PIZZERIA DELFINA',0xf5cd52,'Narrow',766,5,true,true)
}


// 203 is a low, notched, white corner building. The projecting roof and
// perforated screen panels belong to the former drive-up canopy.
function corner203(b,l){
 const chalk=0xf2f1e8,blue=0x435772,glassGrey=0x969b99
 const p=[9.317,251.594,9.378,258.147,9.996,266.31,17.796,268.662,20.935,272.981,37.693,273.016,37.739,258.331,39.698,258.288,39.714,250.261,38.848,250.202,38.866,242.826,33.56,242.842,33.536,250.23,27.491,250.206,27.473,248.869,23.249,248.851,23.247,251.611]
 b.poly([p],4.986,glassGrey,M.GRAVEL)
 // The top of the boundary along Delfina stops at its parapet.
 for(let i=1;i<p.length/2;i++){
  let e=edge(p,i),f=new Frame(b,e.cx,e.cz,e.a)
  f.front(0,2.49,0,e.w+.006,4.98,chalk,M.STUCCO)
  f.box(0,4.992,-.031,e.w+.034,.075,.182,0xe6e6df,M.METAL,61)
  if(i>4)continue
  if(l){
   // Stacked square module, with narrow joints. Separate from the blue fascia.
   for(let j=0;j<7;j++)f.front(0,3.341+j*.243,.005,e.w,.011,0xacaea6,M.STONE)
   for(let j=0;j<e.w/.447;j++)f.front(j*.447-e.w/2,4.139,.006,.011,1.669,0xbfc1ba,M.STONE)
  }
  if(i===1)pane(f,-.7,1.662,1.24,2.665,1,glassGrey,23,l,.053)
  if(i===2){
   pane(f,0,6.228,.472,3.031,3,0xe5e2d6,23,l,.042,2.276,.084)
   door(f,2.334,.087,1.542,3.03,0xe7e7e3,l)
   sign(f,2.334,2.673,.261,.676,.206,'203',iron,'Sans',568,9)
  }
  if(i===3)pane(f,.317,4.305,.493,2.957,2,0xe1e0d9,23,l,.058,2.41,.067)
  if(i===4){
   pane(f,-6.219,3.473,.364,2.773,2,paper,23,l,.046,2.326,.076)
   f.box(0,1.246,.031,e.w,.095,.098,0xd0d4cd,M.STUCCO,29)
   if(l)for(let j=0;j<10;j++)bush(f,-3.49+j*1.02,.161,.259,.344,.393,0x78884e,rng(397+j),1)
  }
 }
 const hood=segment(b,9.114,266.673,20.635,272.864)
 hood.box(0,3.191,-1.728,13.31,.206,8.024,chalk,M.STONE)
 hood.box(0,3.248,2.311,13.369,.299,.105,blue,M.METAL)
 hood.box(0,3.185,.977,10.991,.185,2.449,blue,M.METAL)
 for(let s of [-1,1]){
  let x=s*6.621
  hood.box(x,3.244,-1.714,.112,.299,8.134,blue,M.METAL)
 }
 const fin=segment(b,9.358,267.495,12.549,272.039)
 for(let j=-1;j<2;j++){
  let x=j*.837
  fin.box(x,1.669,0,.241,2.985,.281,blue,M.METAL)
  if(!l||j===1)continue
  for(let k=0;k<15;k++)fin.box(x+.423,.354+k*.172,0,.646,.061,.228,chalk,M.STONE)
  for(let k=0;k<4;k++)fin.box(x+.151+k*.177,1.533,0,.055,2.416,.229,chalk,M.STONE)
 }
 const left=segment(b,9.301,258.321,9.989,266.611)
 left.box(0,3.184,.329,left.len,.253,1.438,chalk,M.STONE)
 left.box(0,3.243,1.061,left.len,.302,.089,blue,M.METAL)
 const front=segment(b,20.391,272.994,37.696,273.018)
 front.box(0,3.212,.468,front.len,.184,1.796,chalk,M.STONE)
 front.box(0,3.242,1.376,front.len,.309,.111,blue,M.METAL)
}
const planter221=b=>new Frame(b,48.581,273.219,0)
function forest221(b,l){
 const f=planter221(b),w=17.762,c=0x4c5b62
 f.box(0,3.71,-11.496,w,7.413,23.005,c,M.STUCCO)
 f.box(0,7.415,-.229,w+.116,.081,.637,0x9d9f96,M.METAL)
 if(l){
  const step=w/55
  for(let i=1;i<55;i++)f.front(i*step-w*.5,3.705,.019,.014,7.412,0x87908d,M.STONE)
  for(let i=1;i<23;i++)f.front(0,i*step,.021,w,.012,0x85908b,M.STONE)
 }
 for(let i=-2;i<=2;i++){
  let x=i*3.434
  pane(f,x,2.923,4.482,6.484,2,0xc8c9bc,23,l,.064,0,.037,0x8c9797)
  if(l){
   let h=[.641,.328,.68,.143,1.059][i+2]
   f.front(x,6.435-h/2,.089,2.845,h,0xb6afa1,M.BLINDS)
   f.box(x,6.477-h,.107,2.872,.049,.033,silver,M.METAL)
  }
  if(i===-2||i===1){
   pane(f,x-.959,1.09,.216,3.344,1,silver,23,l,.068,2.436)
   door(f,x+.3,.059,1.381,3.346,silver,l)
   sign(f,x+.3,2.862,.197,.722,.222,i===-2?'221':'225',paper,'Sans',573,9)
   pane(f,x+1.271,.609,.238,3.344,1,silver,23,l,.072,2.436)
  }else pane(f,x,3.17,.538,3.343,2,silver,23,l,.053,2.45,.047)
 }
 f.box(-.303,3.633,.638,16.998,.277,1.544,0x939791,M.METAL)
 f.box(-.303,3.766,1.407,17.063,.049,.076,silver,M.METAL)
 f.box(-1.857,.46,.502,7.991,.586,.701,0x895b3b,M.PLANK)
 for(let i=0;i<3;i++)f.box(-1.857,.279+i*.19,.845,8.021,.163,.039,tint(0x976741,1.04-i*.061),M.PLANK)
 if(l){
  for(let j=-7;j<=7;j++)bush(f,-1.851+j*.51,.716,.495,.348,.384,0x67854c,rng(221+j),1,j%3?0xce3e54:0xef968a)
  const side=f.sub(-9.949,-1.419)
  for(let j=0;j<15;j++)side.box(-.924+j*.133,1.483,0,.032,2.696,.042,iron,M.METAL)
  side.box(0,2.78,0,1.986,.046,.049,iron,M.METAL)
 }
}
export function delfinaCorner(b,r,l){
 buca(b,l)
 patioArea(b,l)
 delfina(b,l)
 corner203(b,l)
 forest221(b,l)
}
export function delfinaWalls(g){
 const q=patio(null)
 for(let s of [-1,1]){
  g.rect(q,s*2.504,-7.169,1.913,13.096)
  g.rect(q,2.992*s,-.201,2.257,.629)
  g.post(new Frame(null,9.118,254.974,pi/2),s*1.353,.483,.281)
 }
 g.rect(q,0,-14.054,8.654,.181)
 const f=new Frame(null,9.293,236.879,pi/2)
 g.rect(f,2.687,.517,5.596,.562)
 g.post(f,-.548,.911,.289)
 g.rect(planter221(null),-1.857,.502,7.991,.701)
}


export function courtSeats(dine,stand){
 const q=patio(null),R=rng(651)
 for(let side of [-1,1])for(let j=0;j<6;j++){
  if(side===1?j===1||j===5:j===2||j===4)continue
  let table=q.sub(side*2.418,-1.976-j*2.123)
  for(let d of [-1,1]){
   let x=R()>.5?.389:-.389
   dine(table.sub(x,d*.566,d>0?pi:0,.158))
   if(R()>.662)dine(table.sub(-x,d*.566,d>0?pi:0,.158))
  }
 }
 stand(q.sub(-.821,-7.011,.913))
 stand(q.sub(-1.261,-7.93,-2.513))
}

