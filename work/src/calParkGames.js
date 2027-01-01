// The former Keeble & Shuchat building reaches almost to Mayfield Lane.
// The display windows and raised lettering wrap around the Birch corner.
// Two single-storey restaurants at the back leave an open delivery court.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {bistroFrame,bistroChairs,bistroTables} from './calParkSeats.js'
import {door,barnLamp} from './millwork.js'
import {site,solid,glass,plant,west,east,south,deck,local,extent} from './calParkFrame.js'

const ivory=0xebe6d6,bronze=0x4b4038,dark=0x343533,white=0xfdf8eb

function gameMark(q,l,x,y,z,r){
 q.disk(x,y,z,r,r,0x223e4a,M.METAL,16)
 q.disk(x,y,z+.006,r*.939,r*.939,0x266378,M.METAL,16)
 if(!l)return
 q.disk(x,y,z+.013,r*.699,r*.699,0x1d4151,M.GLASS,14)
 const p=(a,b,d)=>q.p(x+a*r,y+b*r,z+d)
 q.b.tri(p(-.73,-.287,.019),p(.415,-.287,.019),p(-.168,.443,.019),0x2eadac)
 q.b.tri(p(-.346,-.279,.021),p(.718,-.279,.021),p(.242,.277,.021),0x4ac6ce)
 q.disk(x+r*.319,y+r*.352,z+.025,r*.123,r*.123,0xc1ecdd,M.GLOW,10)
 for(let j=0;j<10;j++){
  const a=pi*(.148+j*.703/9)
  q.disk(x+r*.819*cos(a),y+r*.819*sin(a),z+.021,r*.026,r*.026,white,0,4)
 }
}

function gameName(q,l,x){
 gameMark(q,l,x-2.499,3.976,.57,.357)
 const a=['GAMELANDIA',white,'Sans',800,4]
 sign(q,x+.136,3.92,.543,4.74,.67,a[0],0x4a4843,a[2],a[3],a[4],false,true)
 sign(q,x+.106,3.981,.607,4.74,.67,...a,false,true)
}

// Actual shelf depth and the staggered leading edges of the boxes matter
// when looking back toward the corner from the recessed entrance.
function display(q,l,seed){
 const r=rng(290+seed),color=[0xd36539,0xc19e4b,0x518578,0x407595,0xac5749,0x85845a,0x763e54,0xd6bc8b]
 q.front(0,1.845,.019,3.64,2.268,0x5e7179,M.GLASS)
 q.box(0,.49,.232,3.636,.684,.463,ivory,M.STUCCO,29)
 q.box(0,.854,.231,3.653,.066,.488,0x9d8e78,M.STONE)
 if(!l)return
 q.front(0,1.44,.037,2.927,1.099,0x443832,M.PLANK)
 for(let j=0;j<3;j++){
  const y=.901+j*.348
  q.box(0,y,.219,2.953,.055,.327,0x97704e,M.PLANK,29)
  let u=-1.387
  while(u<1.227){
   const w=r.b(.099,.324),h=r.b(.157,.313),t=r.b(.258,.344),c=r.pick(color)
   q.box(u+w*.5,y+h*.5+.031,t*.5+.021,w,h,t,c,M.MATTE,29)
   if(l===2){
    q.front(u+w*.5,y+h*.665,t+.024,w*.816,h*.138,tint(c,1.42))
    q.front(u+w*.5,y+h*.329,t+.026,w*.579,h*.107,0xe2d1b1)
   }
   u+=w+.018
  }
 }
 for(let s of [-1,1]){
  q.box(1.739*s,1.911,.41,.07,2.216,.084,bronze,M.METAL,29)
  q.front(s*.89,2.796,.444,1.566,.033,0xc1b599,M.CHROME)
 }
 gameMark(q,l,0,1.971,.458,.566)
}

function judo(q,l){
 for(const [r,c,z] of [[.451,dark,.135],[.416,white,.142],[.294,dark,.147],[.267,ivory,.154]])q.disk(0,1.718,z,r,r,c,0,18)
 sign(q,0,1.732,.165,.398,.244,'柔道',dark,'Sans',760)
 sign(q,0,2.064,.165,.35,.086,'TAMAYO’S',0x992929,'Sans',760)
 sign(q,0,1.368,.165,.269,.084,'JUDO',0x992929,'Sans',760)
 if(l)sign(q,0,.991,.134,.721,.094,'SUITE  B',white)
}

function upperBay(q,l,w,j){
 const trim=0x403d36
 glass(q,l,0,5.877,.005,w,2.32,3,trim,j%3?0x747d82:0x848b8c,M.GLASS,.059,5.319)
 // The three roller shades stop at slightly different heights.
 for(let i=-1;i<=1;i++){
  const h=.34+.096*((j*3+i+1)%5)
  q.front(w*i/3,5.846-h*.5,.023,w/3-.085,h,0xcbb994,M.FABRIC)
 }
 q.box(0,4.692,.195,w+.066,.108,.381,0xc5bba3,M.STONE,29)
 q.box(0,7.105,.213,w+.052,.12,.416,0x817768,M.STUCCO,29)
}

function gaming(f,l,g){
 const q=f.sub(134.28,-13.705),step=4.172
 solid(f,g,121.756,-44.05,147.531,-13.71,7.612,ivory)
 // The west wall and the California Avenue window wall step back
 // independently. Both share the large rectangular eave above.
 for(let i=0;i<=6;i++){
  const x=(i-3)*step
  solid(q,g,x-.329,-.62,x+.329,.494,7.422,ivory)
 }
 for(let j=0;j<7;j++){
  const u=-43.746+j*4.265
  solid(f,g,121.305,u-.344,121.924,u+.344,7.397,ivory)
 }
 restaurants(f,l,g)
 if(g)return
 f.box(134.482,7.897,-13.058,26.779,1.299,1.336,ivory,M.STUCCO)
 f.box(134.482,8.197,-43.926,26.779,.639,.308,ivory,M.STUCCO)
 f.box(121.542,7.907,-28.749,.882,1.275,30.064,ivory,M.STUCCO)
 f.box(147.638,7.899,-28.749,.47,1.263,30.064,ivory,M.STUCCO)
 f.box(134.307,7.318,-28.189,26.58,.13,31.489,0xbeaf96,M.CONCRETE)
 f.box(134.474,7.237,-28.185,26.427,.072,31.348,0x635d55,M.METAL)
 serviceRoof(f,l)
 q.box(0,3.995,.237,25.478,1.341,.526,ivory,M.STUCCO,61)
 q.box(0,3.269,.243,25.38,.109,.504,0xbdb298,M.STONE,61)
 q.box(0,3.194,.173,25.369,.067,.465,0x837666,M.STUCCO,61)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*step,p=q.sub(x,.005)
  upperBay(p,l,3.577,i)
  if(i===0||i===5){
   glass(p,l,0,1.671,.009,3.566,2.938,4,bronze,0x66777a,M.GLASS,.071,2.413)
   door(p,0,.098,1.942,3.101,bronze,l,i?'290 B':'290 A',true,M.GLASS)
   p.flat(0,.15,.637,2.28,.765,0x5f5d51,M.FABRIC)
   if(i===5)judo(p.sub(-1.32,0),l)
  }else display(p,l,i)
 }
 gameName(q,l,-9.252)
 const birch=f.sub(121.756,-43.746,west)
 birch.box(12.965,3.991,.223,25.991,1.306,.526,ivory,M.STUCCO,61)
 birch.box(12.982,3.229,.243,25.978,.113,.514,0xb3a994,M.STONE,61)
 for(let j=0;j<6;j++){
  const b=birch.sub((j+.5)*4.265,.007)
  upperBay(b,l,3.611,6-j)
  if(j>=3)display(b,l,j+11)
  else if(!j){
   glass(b,l,0,1.711,.008,3.551,2.917,3,bronze,0x594f48,M.GLASS,.059,2.571)
   door(b,0,.168,2.148,2.786,bronze,l,'',true,M.GLASS)
   sign(b,0,2.925,.135,1.18,.105,'290 CALIFORNIA AVE.',white,'Sans',610)
   sign(b,0,2.811,.135,1.197,.118,'2nd FLOOR ACCESS',white,'Sans',620)
  }else{
   glass(b,l,0,1.796,.013,3.604,2.662,3,bronze,0x7e8a89,M.BLINDS,.07,2.418)
   b.box(0,.371,.158,3.571,.574,.329,ivory,M.STUCCO,29)
  }
 }
 gameName(birch,l,23.275)
 const corner=f.sub(121.756,-17.952,west)
 upperBay(corner.sub(1.845,0),l,3.386,3)
 display(corner.sub(1.845,0),l,44)
 f.box(121.574,3.985,-15.88,.464,1.297,4.501,ivory,M.STUCCO,61)
 const lane=f.sub(134.62,-44.057,south)
 for(let i=0;i<3;i++)lane.box((i-1)*10.144,6.727,.132,.147,.098,.299,bronze,M.METAL)
 door(lane,1.343,.02,1.906,2.698,bronze,l,'290',true,M.GLASS)
}

function serviceRoof(f,l){
 // The recessed gravel field drains toward the rear, with a raised
 // edge to the east and an independent flat strip over the lane door.
 const rise=z=>7.662+.0336*(z+39.026),u=137.612
 const p=(x,z)=>f.p(x,rise(z),z)
 f.b.quad(p(121.927,-13.692),p(u,-13.692),p(u,-39.026),p(121.927,-39.026),0xc2bcae,M.GRAVEL)
 f.box(142.545,7.752,-26.373,9.922,.335,25.365,0xc8c3b7,M.GRAVEL,31)
 f.box(134.514,7.684,-41.398,25.289,.233,4.778,0xb6b1a6,M.GRAVEL,31)
 f.box(u,8.063,-26.342,.214,.884,25.404,ivory,M.STUCCO,31)
 f.box(129.787,7.927,-39.032,15.507,.734,.241,ivory,M.STUCCO,31)
 for(const [x,z,w,d,y]of [[128.57,-31.096,1.437,1.627,9.264],[130.482,-28.673,1.171,2.058,9.176],
  [133.765,-28.685,1.53,2.172,9.166],[127.426,-21.351,1.971,1.462,9.362],[130.524,-21.13,1.372,1.921,9.376],
  [135.881,-21.099,1.768,1.992,9.51],[138.971,-31.583,1.79,1.237,8.946],[138.883,-20.85,1.417,2.069,8.987],
  [143.693,-18.681,1.199,1.996,8.951],[142.077,-15.995,1.673,1.16,8.897],[144.779,-40.121,1.552,1.216,8.722]]){
  const base=x<u?rise(z)-.052:z<-39?7.796:7.912
  plant(f,l,x,z,base,w,d,y-base-.066)
 }
 for(let [x,z,w,d,h] of [[131.31,-23.766,10.16,.695,9.304],[130.455,-25.867,.632,5.244,9.199],
  [135.327,-26.341,1.676,.638,8.997],[131.806,-24.759,1.103,.626,9.018],[139.926,-23.036,3.922,.569,8.863],
  [141.257,-22.024,.644,2.217,8.892],[145.317,-20.135,2.056,.616,8.816],[146.444,-17.993,.609,4.504,8.79],
  [144.821,-16.107,3.054,.603,8.814]]){
  const y=x<u?rise(z)-.045:7.914
  f.box(x,(y+h)/2,z,w,h-y,d,0xc5bba9,M.METAL,31)
 }
}

function table(f,l){
 const iron=0x303334
 f.pole(0,0,.019,.058,.241,iron,M.METAL,.212,7)
 f.pole(0,0,.058,.63,.045,iron,M.METAL,.045,6)
 f.box(0,.718,0,.734,.068,.687,0x917259,M.PLANK)
 f.box(0,.769,0,.753,.039,.701,0xf0e8d9,M.FABRIC)
 for(let s of [-1,1]){
  const q=f.sub(s*.58,0,s*west)
  q.box(0,.441,0,.395,.047,.418,0x855b39,M.PLANK)
  q.box(0,.733,-.184,.417,.227,.043,0x855b39,M.PLANK)
  for(let u of [-.181,.181]){
   q.box(u,.407,-.19,.032,.785,.035,iron,M.METAL)
   q.beam([u,.017,.205],[u,.452,.161],.034,.034,iron,M.METAL)
  }
  if(l){
   q.box(0,.857,-.179,.427,.036,.047,iron,M.METAL)
   for(let x of [-.137,-.052,.049,.14])q.front(x,.731,-.158,.017,.207,0x594331,M.PLANK)
   f.pole(s*.229,0,.792,.018,.114,white,M.GLAZE,.125,12)
   f.pole(s*.229,0,.814,.007,.082,0xd6cebf,M.GLAZE,.083,11)
   f.box(s*.216,.834,-.031,.069,.031,.155,ivory,M.FABRIC)
  }
  if(l===2){
   const u=s*.129,z=.223*s
   f.pole(u,z,.791,.009,.034,white,M.CHROME,.031,7)
   f.pole(u,z,.8,.072,.005,white,M.CHROME,.006,5)
   f.pole(u,z,.872,.046,.027,0xc0b3a2,M.GLASS,.048,8,'start')
   f.pole(u,z,.918,.064,.048,white,M.GLASS,.037,8)
   f.box(s*.064,.812,s*.021,.072,.057,.064,0xffd77d,M.GLOW)
  }
 }
}

function bistroDeck(f,l,g){
 const q=bistroFrame(f)
 const w=5.686,d=2.143
 if(g){
  g.rect(q,0,.996,w,.128,.045)
  bistroChairs(q,g)
  for(let x of [-1.81,1.81])g.post(q,x,-.833,.197)
  for(let s of [-1,1])g.rect(q,s*2.795,.052,.136,2.028,.041)
  return
 }
 const teak=0x915f3d,rail=0x74472d
 q.box(0,-.085,0,w,.166,d,teak,M.PLANK,31)
 // Metal bridge across the gutter links the plank floor to the walk.
 q.box(0,-.028,-1.252,w-.067,.057,.399,0x84817a,M.METAL,31)
 if(l)for(let j=0;j<5;j++)q.flat(0,.002,-1.097-.074*j,w-.115,.023,0xaaa49a,M.METAL)
 for(let x of bistroTables)table(q.sub(x,-.054),l)
 for(let i=0;i<3;i++){
  const t=i===0?q.sub(0,.999):q.sub(i===1?-2.784:2.784,-.079,i===1?west:east)
  const W=i===0?w:d-.139,n=i===0?4:2
  for(let j=i===2?1:0;j<=(i===1?n-1:n);j++)t.box(W*(j/n-.5),.438,0,.085,.886,.093,rail,M.PLANK)
  if(!l)t.front(0,.421,0,W,.764,teak,M.PLANK)
  else{
   const N=Math.round(W/.156)
   for(let j=0;j<N;j++)t.box(W*((j+.5)/N-.5),.462,.027,.121,.731,.067,tint(teak,1+(j%6)*.021),M.PLANK,29)
   t.box(0,.062,.021,W,.111,.097,rail,M.PLANK,29)
  }
  t.box(0,.86,.017,W+.018,.073,.146,teak,M.PLANK)
 }
 const r=rng(2363)
 for(let s of [-1,1]){
  q.box(s*2.714,.376,.482,.208,.727,.998,rail,M.PLANK)
  for(let k=0;k<3;k++)bush(q,s*2.714,.719,.173+.316*k,.184,.376,0x6c7c46,r,l,0xdba675)
 }
 if(!l)return
 for(let x of [-1.81,1.81]){
  const k=q.sub(x,-.833)
  k.pole(0,0,.007,.554,.217,0xb9b7b0,M.CHROME,.195,10)
  k.pole(0,0,.553,1.429,.046,0x817f77,M.METAL,.043,8)
  k.pole(0,0,1.886,.292,.136,0x615d57,M.METAL,.133,9)
  k.pole(0,0,2.176,.074,.119,0xbbb8ac,M.METAL,.117,9)
  k.pole(0,0,2.226,.117,.429,0xd4d0be,M.CHROME,.098,13)
  k.pole(0,0,2.204,.023,.434,0x9a968d,M.METAL,.434,13)
  for(let u of [-.173,.173])bush(k,u,.128,-.097,.226,.565,0x6d7f47,r,l)
 }
}

function restaurants(f,l,g){
 const gray=0x777566,green=0x495a50
 solid(f,g,121.91,-50.28,135.811,-44.067,2.967,0xddd5c2)
 solid(f,g,138.554,-51.541,146.563,-44.067,3.152,0xc4b59f)
 bistroDeck(f,l,g)
 gardenGate(f,l,g)
 if(g)return
 const q=f.sub(121.91,-47.174,west)
 // The Bistro roof drops about a metre from Birch to the service gap.
 const roof=[[121.79,4.061],[135.877,3.036]]
 const p=(i,z)=>f.p(roof[i][0],roof[i][1],z)
 f.b.quad(p(0,-43.997),p(1,-43.997),p(1,-50.383),p(0,-50.383),0xc0b9aa,M.TIN)
 for(const z of [-44.043,-50.296]){
  f.b.quad(f.p(121.91,2.919,z),f.p(135.811,2.919,z),p(1,z),p(0,z),0xe7dccb,M.STUCCO)
  f.beam([121.79,4.046,z],[135.875,3.028,z],.124,.126,gray,M.METAL)
 }
 q.box(0,3.461,.013,6.29,1.155,.181,0x49473f,M.STUCCO)
 q.box(0,3.906,.075,6.273,.241,.299,0x2f302e,M.PLANK)
 q.box(0,3.128,.547,6.381,.182,1.157,0x32312e,M.METAL)
 for(const x of [-.168,1.737]){
  q.box(x,2.529,.821,1.671,.036,.461,0x8f8c81,M.METAL)
  for(const s of [-1,1])q.pipe([x+s*.75,2.537,.809],[x+s*.829,3.088,.677],.015,bronze,M.METAL,.015,5)
 }
 for(let x of [-.891,2.454])q.box(x,.541,.481,.045,.91,.053,bronze,M.METAL)
 for(let y of [.345,.99])q.box(.783,y,.481,3.394,.042,.056,bronze,M.METAL)
 if(l)for(let i=0;i<22;i++)q.box(-.787+.151*i,.667,.481,.026,.657,.026,bronze,M.METAL)
 q.box(0,2.875,.095,6.339,.316,.352,green,M.PLANK)
 sign(q,0,3.545,.127,2.168,.241,'BISTRO  ELAN',0xc3b9a4,'Serif',560,6,false,true)
 glass(q,l,0,1.619,.006,5.716,2.112,6,green,0x6c7970,M.GLASS,.069,2.252)
 door(q,-1.66,.136,1.148,2.705,green,l,'2363',false,M.GLASS,true)
 for(let i of [-2.72,2.699])barnLamp(q,i,3.533,.154,l)
 const lane=f.sub(128.758,-50.281,south)
 lane.front(0,1.523,.013,13.631,2.953,0x534e43,M.STUCCO)
 glass(lane,l,1.046,2.244,.029,1.107,.797,2,bronze,0xc4b794,M.BLINDS)
 glass(lane,l,4.354,2.24,.029,1.107,.783,2,bronze,0xc4b794,M.BLINDS)
 for(const x of [-1.87,-3.022,-4.049]){
  lane.box(x,1.44,.134,.576,.778,.18,0x9c9b93,M.METAL)
  lane.disk(x+.073,1.667,.234,.089,.089,bronze,M.METAL,10)
  lane.disk(x+.073,1.667,.241,.067,.067,ivory,M.GLASS,10)
  for(const s of [-1,1])lane.pole(x+s*.163,.079,.035,1.033,.037,0xa5a69d,M.METAL,.037,7)
 }
 for(const [u,v,h] of [[126.471,-46.207,3.743],[133.853,-48.53,3.187]])plant(f,l,u,v,h,1.251,1.131,.816)
 const sushi=f.sub(138.544,-47.801,west)
 sushi.box(0,3.233,.043,8.057,.966,.316,0x665241,M.PLANK)
 sushi.box(0,3.772,.079,8.129,.149,.416,0x373630,M.METAL)
 sushi.box(0,2.783,.45,8.074,.158,1.107,0x3e3a32,M.METAL)
 glass(sushi,l,0,1.534,.012,7.382,2.103,7,bronze,0x7c7a71,M.GLASS,.054)
 sushi.box(0,.351,.112,7.926,.486,.264,0x675242,M.PLANK)
 door(sushi,1.548,.129,1.198,2.593,bronze,l,'2363 B',false,M.GLASS)
 sign(sushi,-.214,3.336,.21,2.371,.609,'DAIGO',ivory,'Serif',535,11)
 for(let j=0;j<5;j++)sushi.box(1.534+(j-2)*.261,2.281,.483,.248,.549,.024,0x343e4d,M.FABRIC)
 sign(sushi,1.523,2.268,.509,.732,.169,'DAIGO',ivory,'Serif',500,7)
 for(let x of [-2.809,-1.17,2.801]){
  sushi.pole(x,.29,2.196,.484,.099,0xe8ae6c,M.GLOW,.099,8)
  sushi.pole(x,.29,2.661,.103,.12,bronze,M.METAL,.12,8)
 }
 for(const [u,v,h] of [[139.039,-47.142,1.197],[143.876,-45.276,1.251],[145.401,-48.19,1.09]])plant(f,l,u,v,3.155,1.161,1.412,h)
}

function deckGrade(x,z){
 const [u,v]=local(x,z)
 return u>=117.398&&u<=119.921&&Math.abs(v+38.842)<=2.845?deck:null
}
export const games=[site(44757,8.553,gaming,{grade:deckGrade,extent:extent(117,-42,120,-35)})]

function gardenGate(f,l,g){
 const q=f.sub(142.564,-51.562,south)
 if(g){
  g.post(f,137.779,-51.813,.221)
  g.rect(f,138.196,-51.731,1.393,.083,.041)
  g.rect(f,135.07,-51.374,1.505,.071,.047)
  g.rect(q,-2.892,.158,.171,.171,.02)
  g.post(q,-.075,.117,.057)
  g.rect(f,121.429,-46.376,.096,3.411,.041)
  return
 }
 // Tree and iron return fence mark the small outdoor room. Daigo's
 // frontage faces in. Only a high blank wall backs directly onto the lane.
 q.box(0,3.577,.024,8.036,1.071,.198,0xd2c8b8,M.STUCCO)
 q.box(0,4.121,.071,8.096,.102,.238,0x514b45,M.METAL)
 q.box(-2.892,.638,.158,.171,1.301,.171,0xe0b346,M.METAL)
 q.pole(-.075,.117,.011,2.657,.03,0x717066,M.METAL,.03,7)
 q.box(-.075,2.14,.157,.381,.602,.018,ivory,M.METAL)
 sign(q,-.075,2.248,.173,.347,.126,'NO',0xbc443e,'Sans',700)
 sign(q,-.075,2.104,.173,.342,.105,'PARKING',0xbc443e,'Sans',700)
 const yard=f.sub(137.764,-51.814)
 yard.pipe([0,.117,0],[.054,1.01,.071],.179,0x70543b,M.BARK,.13,8)
 yard.pipe([.043,1.004,.078],[.571,1.728,.073],.141,0x70543b,M.BARK,.087,8)
 const r=rng(2363)
 for(const [u,v,y,d]of [[.572,.07,1.642,.728],[.319,.21,2.113,.683],[-.139,-.162,1.621,.684],[-.486,.018,1.854,.448],[.632,.064,2.37,.544]]){
  yard.pipe([.041,.949,.084],[u,y,v],.063,0x674d39,M.BARK,.019,6)
  bush(yard,u,y-.145,v,d,.637,r.pick([0x597143,0x43613a,0x626e39]),r,l)
 }
 for(const [x,z,w]of [[138.196,-51.731,1.393],[135.07,-51.374,1.505]]){
  const v=f.sub(x,z)
  v.box(0,.313,0,w,.031,.026,dark,M.METAL)
  if(l)for(let i=0;i<12;i++)v.box(w*(i/11-.5),.322,0,.017,.451,.02,dark,M.METAL)
 }
}
