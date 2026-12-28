// Cedar shingles wrap the ends of the porch half-wall, with the second
// turquoise door at right angles to the first. Follow the charcoal block
// strip in the middle of the driveway back to the other residence.
import {Frame,unit} from './mesh.js'
import {M,rng,tint,pi} from './palette.js'
import {sign} from './atlas.js'
import {profile} from './carpentry.js'
import {hipped,sconce} from './woodwork.js'
import {skin,pair,cart,border} from './eastHomeParts.js'
import {parkKip} from './eastHomeKipling.js'
import {stairWell} from './eastHomeTriplex.js'
import {slats} from './eastHomeContemporary.js'
import {slider,rail} from './eastHomeModern.js'
import {tuft,pots,bush} from './garden.js'
import {highSash} from './eastHomeEmma.js'
const h=pi/2,cedar=0x785037,shade=0x482f20,bronze=0x855747,umber=0x5f3928,shingle=0x75482e
const steel=0x282421,sky=0xa7bfd8,glass=0x686f70,slate=0x565046,drain=0x924f35
const spruce=0x21695c,teal=0x139d9f,mint=0x36b1a5,white=0xf6f2e8,ivory=0xeadfce
const oak=0xc68756,railColor=0xb57047,glassBlue=0x55777b,steelBlue=0x467082,iron=0x363633
const soil=0x775033,willow=0x536735,fern=0x7b8c40,aloe=0x658358,gold=0xc6ab59
const copper=0xa75e3b,brick=0x9c4d36,straw=0xbeb19c,porcelain=0xeae3d5,pine=0x3e5c34
const plume=0x8f5197,lemon=0xb4872f,boxwood=0x536830,apricot=0xc2603b,metal=0x56584f

export const cedarCars=[[556.359,656.944,.013,4,0x44646d,.142]]
export function install939(data){
 const j=data.t.findIndex(t=>t[0]===522.5&&t[1]===658)
 if(j>=0)data.t.splice(j,1)
 let row=data.b.find(r=>r[0]===50755)
 if(row){
  // The hatched area in the roof footprint has only posts below the
  // upper landing. Leave the two car spaces and drive open.
  row[4]=[560.94,650.24,547.43,649.88,547.28,655.33,560.779,655.623]
 }
}
// Different shingle exposures on the gable, posts and fence. Each has
// an irregular butt line and a slightly tilted face above the next row.
export function shakes(f,l,x,z,w,b,t,seed,c=cedar,peak=0){
 if(l<2)return
 const R=rng(seed),N=Math.ceil((t+peak-b)/.167)
 for(let j=0;j<N;j++){
  const y=b+j*.167,top=Math.min(t+peak,y+.168)
  const r=w*.5*(peak&&y>t?Math.max(.002,1-(y-t+.068)/peak):1)
  if(r<.042)continue
  let u=-r
  while(u<r-.044){
   let d=R.b(.168,.339)
   if(r-u<d+.087)d=r-u
   let a=x+u+.006,e=x+u+d-.005
   let v=z+R.b(.023,.04),Y=y+R.b(-.011,.012)
   let color=tint(c,R.b(.683,1.348))
   f.b.quad(f.p(a,Y,v),f.p(e,Y,v),f.p(e,top,z+.012),f.p(a,top,z+.012),color,M.PLANK)
   if(w<.761)f.b.quad(f.p(a,Y,z),f.p(a,Y,v),f.p(e,Y,v),f.p(e,Y,z),shade,M.PLANK)
   u+=d
  }
 }
}
function shutter(f,l,x,y,w=1.118,t=1.842,c=white){
 for(let s of pair){
  const p=f.sub(x+s*(w*.5+.229),.134,0,y)
  p.box(0,0,0,.396,t,.081,tint(c,.84),M.PLANK)
  if(l){
   for(let j of [-1,0,1])p.box(j*.128,0,.04,.109,t,.049,c,M.PLANK)
   for(let y of [-.677,0,.689])p.box(0,y,.082,.404,.063,.039,c,M.PLANK)
  }
 }
}
function turquoise(f,l,glazed){
 f.box(0,1.884,.027,1.151,2.282,.153,ivory,M.PLANK)
 f.box(0,1.837,.116,.988,2.137,.082,teal,M.PLANK)
 f.box(0,.835,.161,1.173,.052,.313,sky,M.PLANK)
 if(glazed){
  f.box(0,2.212,.157,.787,1.102,.052,mint,M.PLANK)
  f.front(0,2.202,.194,.669,.981,glassBlue,M.GLASS)
  f.front(0,1.295,.187,.799,.643,tint(teal,.923),M.PLANK)
  f.front(0,1.295,.193,.724,.589,tint(teal,1.12),M.PLANK)
 }
 if(l){
  f.box(.378,1.764,.193,.077,.256,.053,metal,M.METAL)
  f.ball(.379,1.782,.247,.042,iron,M.METAL)
  f.box(.382,1.879,.234,.044,.056,.039,0xe7c78a,M.METAL)
 }
}
function cedarStack(f,l){
 skin(f,0,0,.581,.714,.253,5.431,shingle,M.SHAKE)
 f.box(0,5.471,0,.674,.129,.826,cedar,M.SHAKE)
 f.box(0,5.606,0,.523,.169,.52,steel,M.METAL)
 f.pole(0,0,5.68,.069,.331,iron,M.METAL,.337,10)
 for(let s of pair){
  shakes(f.sub(0,.345*s,s<0?pi:0),l,0,.024,.591,3.341,5.496,93942+s,0xd1956c)
  shakes(f.sub(.278*s,0,-h*s),l,0,.022,.711,.107,5.506,93967+s,0xc68a66)
 }
}
function frontWindows(q,l){
 const p=q.sub(-3.277,-.108)
 highSash(p,l,0,2.118,1.334,1.789,1,white,0x707572,.168,.21)
 shutter(p,l,0,2.116,1.434,1.819)
 const f=q.sub(3.156,-1.639)
 f.box(0,2.073,.072,1.633,1.918,.156,white,M.PLANK)
 f.box(0,2.114,.144,1.496,1.784,.084,mint,M.PLANK)
 f.front(0,2.107,.201,1.381,1.677,0x786f68,M.GLASS)
 f.box(0,2.625,.224,1.426,.084,.065,mint,M.PLANK)
 shutter(f,l,0,2.109,1.609,1.888)
}
function steps(f,l){
 // Light blue treads lined by narrow redwood pickets.
 for(let i=0;i<4;i++){
  const y=.823-i*.17,z=.291*i
  f.box(0,.5*y,z,1.812,y,.331,sky,M.PLANK)
  f.box(0,y-.028,z+.035,1.864,.054,.324,sky,M.PLANK)
  if(l)f.front(0,y-.059,z+.172,1.79,.009,tint(sky,.667))
 }
 for(let s of pair){
  const x=s*.886
  f.box(x,.675,1.038,.099,1.087,.1,railColor,M.PLANK)
  f.box(x,1.249,-.101,.094,1.049,.097,oak,M.PLANK)
  f.beam([x,1.749,-.196],[x,1.113,1.126],.077,.109,oak,M.PLANK)
  if(l){
   for(let i=0;i<7;i++)f.box(x,1.228-.073*i,.018+i*.151,.048,.928,.048,railColor,M.PLANK)
   f.beam([x,.849,-.168],[x,.277,1.038],.071,.081,railColor,M.PLANK)
  }
 }
}
function porch939(q,l){
 // Two porch openings with a half-wall across the right one.
 const p=q.sub(1.686,.068)
 for(let [i,x]of [-2.963,.092,2.873].entries()){
  p.box(x,1.658,-.209,.396,3.159,.446,shingle,M.SHAKE)
  shakes(p,l,x,.021,.397,.122,3.184,906+i)
  if(l>1)for(let s of pair)shakes(p.sub(x+.191*s,-.21,-s*h),l,0,.019,.427,.092,3.152,836+i+s)
 }
 // Keep the gable face clear of the slope of the low main hip.
 const g=p.sub(0,.081)
 profile(g,[[-3.337,3.312],[0,4.984],[3.379,3.297]],4.824,slate,cedar,white,l,M.SHAKE,M.ROOF,.463)
 shakes(g,l,0,.008,6.396,3.291,3.378,93971,shingle,1.413)
 g.box(0,3.213,-.177,6.152,.316,.39,cedar,M.SHAKE)
 g.box(0,3.046,-.86,5.989,.082,1.691,white,M.PLANK)
 g.box(0,3.023,-.253,6.026,.081,.461,white,M.PLANK)
 g.box(0,3.174,.016,6.268,.226,.083,shingle,M.SHAKE)
 shakes(g,l,0,.059,6.194,3.082,3.318,6941,cedar)
 g.box(.054,4.036,.084,1.047,.552,.123,white,M.PLANK)
 g.front(.054,4.043,.158,.851,.374,0x485056,M.WINDOW,[0,0,1,1])
 for(let i of [-1.5,-.5,.5,1.5])g.box(.054+i*.172,4.044,.173,.026,.391,.024,white,M.PLANK)
 g.box(.054,4.061,.174,.883,.027,.021,white,M.PLANK)
 g.box(.054,3.741,.103,1.165,.049,.211,white,M.PLANK)
 p.box(1.431,.613,-.139,2.783,1.099,.302,cedar,M.SHAKE)
 p.box(1.488,1.186,-.143,2.581,.076,.382,white,M.PLANK)
 p.box(2.881,.651,-.929,.266,1.106,1.526,shingle,M.SHAKE)
 p.box(2.916,1.202,-.939,.366,.076,1.441,ivory,M.PLANK)
 shakes(p,l,1.433,.021,2.414,.082,1.177,9231)
 p.box(-.013,.407,-.944,5.823,.718,1.722,shingle,M.SHAKE)
 p.box(0,.791,-.874,5.834,.083,1.811,sky,M.PLANK)
 const west=q.sub(-1.115,-.927,-h)
 turquoise(west,l,true)
 turquoise(q.sub(.984,-1.649),l,false)
 steps(q.sub(-.461,.172),l)
 if(l){
  for(let x of [-2.144,1.221]){
   p.pole(x,-.978,2.932,.071,.114,iron,M.METAL,.121,8)
   p.pole(x,-.978,2.902,.028,.102,0xebb76d,M.GLOW,.102,8)
  }
  let v=p.sub(3.114,-.14)
  v.pipe([0,.169,0],[0,2.772,0],.051,drain,M.METAL,.049,8)
  v.pipe([0,2.751,0],[.347,3.107,.359],.049,drain,M.METAL,.056,8)
  v.pipe([.347,3.115,.359],[.36,3.133,-4.479],.079,drain,M.METAL,.074,8)
 }
}
function building939(q,l){
 skin(q,-3.032,-4.181,3.656,8.136,.071,3.281,cedar,M.SHAKE)
 skin(q,-.211,-8.241,9.153,13.181,.071,3.368,shingle,M.SHAKE)
 skin(q,2.396,-15.901,4.458,3.591,.071,3.177,cedar,M.SHAKE)
 skin(q,4.386,-5.801,.687,8.312,.071,3.342,shingle,M.SHAKE)
 q.box(0,.209,-8.101,9.353,.287,12.579,0x90836a,M.STONE)
 hipped(q.sub(-.051,-7.793),10.229,16.11,3.284,5.919,slate,umber,l,.166)
 hipped(q.sub(2.232,-15.997),5.281,4.477,3.171,4.469,slate,shingle,l,.137)
 shakes(q,l,-3.043,-.099,3.631,.153,3.216,9794)
 shakes(q,l,1.444,-1.64,5.367,.786,3.061,6321)
 const side=q.sub(4.751,-5.832,-h)
 highSash(side,l,-3.043,2.116,.924,1.796,1,white,0x6e777c,-.046,.619)
 highSash(side,l,.618,2.073,1.712,1.367,2,white,0x706d65,.073,.513)
 // The upper trunk is shingled to match the wall.
 cedarStack(side.sub(-1.201,.106),l)
 const lower=q.sub(4.381,-11.767,-h)
 for(let x of [-1.09,1.287])highSash(lower,l,x,2.079,1.394,1.469,2,white,0x737977,.049,.379)
 for(let x of [-6.275,-3.284,.034,3.683,5.737])highSash(q.sub(-4.869,-7.284,h),l,x,2.099,1.37,1.429,2,white)
 const rear=q.sub(2.392,-17.738,pi)
 highSash(rear,l,-1.102,1.899,1.361,1.513,2,white)
 turquoise(rear.sub(1.133,0),l,true)
 steps(rear.sub(1.167,.351),l)
 porch939(q,l)
 frontWindows(q,l)
}


function drive(q,l){
 const f=q.sub(6.566,-25.786,.009),R=rng(939)
 const d=33.362
 f.flat(0,.141,.5*d,3.346,d,shade,M.STONE)
 for(let s of pair){
  const z=[0,4.417,7.167,10.733,15.638,19.134,23.171,25.236,27.347,28.464,31.564,d]
  for(let i=1;i<z.length;i++){
   const y=(z[i]+z[i-1])/2
   f.flat(s*1.015,.146,y,1.295,z[i]-z[i-1]-.027,tint(straw,R.b(.956,1.136)),M.CONCRETE)
  }
 }
 if(l){
  for(let j=0;j<4;j++){
   for(let i=0;i<105;i++){
    const z=(i+.247+.5*(j%2))*.319
    if(z>d-.15)continue
    f.flat((j-1.492)*.18,.152,z,.172,.309,tint(0x8b837b,R.b(.836,1.156)),M.STONE)
   }
  }
 }else f.flat(0,.148,d*.5,.75,d,0x908a7a,M.STONE)
 for(let z of [27.345,28.627]){
  for(let s of pair)f.flat(s*1.026,.157,z,1.287,.146,copper,M.BRICK)
 }
 // Brick soldiers mark the patio edge and continue across the concrete
 // on both sides of the grey stone runner.
 const p=q.sub(.153,1.73)
 p.flat(-2.099,.142,.329,5.823,2.903,brick,M.BRICK)
 p.flat(.349,.149,.521,9.097,1.364,straw,M.CONCRETE)
 p.flat(.941,.158,-.244,7.916,.143,brick,M.BRICK)
 p.flat(.649,.159,1.206,8.625,.132,copper,M.BRICK)
 p.flat(4.011,.15,3.521,2.431,4.487,straw,M.CONCRETE)
 p.flat(2.788,.154,3.482,.143,4.587,copper,M.BRICK)
 p.flat(4.114,.153,4.326,2.547,.019,shade,M.STONE)
 if(l){
  for(let u of [.363,2.627,4.686])p.flat(u,.156,.499,.022,1.294,shade,M.STONE)
  for(let i=0;i<3;i++)cart(q.sub(5.027,-8.667-i*.738,-h),l,[0x3c554f,0x424342,0x444d5b][i])
 }
}
function fence(q,l){
 const f=q.sub(-3.867,3.08)
 f.box(-.07,.757,0,4.667,1.222,.142,shingle,M.SHAKE)
 f.box(-.059,1.388,0,4.756,.083,.229,oak,M.PLANK)
 shakes(f,l,-.067,.069,4.629,.166,1.347,9310,0x92593a)
 if(l){
  for(let u of [.069,.641]){
   f.box(u,1.024,.172,.537,.277,.118,tint(iron,.794),M.METAL)
   f.box(u,1.169,.181,.565,.072,.143,0x2c2c27,M.METAL)
  }
  sign(f,.069,1.016,.242,.317,.161,'939',white,'Sans',650,1)
  sign(f,.641,1.016,.242,.317,.161,'945',white,'Sans',650,1)
  for(let j=0;j<7;j++){
   const x=1.741+j*.133
   f.box(x,.686,.176,.082,1.136,.084,0x8b735e,M.PLANK)
  }
  for(let y of [.348,1.178])f.box(2.139,y,.128,1.067,.093,.088,0x94775d,M.PLANK)
  f.box(2.686,.75,.141,.125,1.21,.124,oak,M.PLANK)
  f.box(2.683,1.367,.143,.191,.058,.166,railColor,M.PLANK)
 }
}
function lupine(q,x,z,R){
 const H=R.b(1.23,1.892),u=R.b(-.159,.093),A=R.b(-.22,.171)
 q.pipe([x,.321,z],[x+u,H,z+A],.017,0x728447,M.PLANK,.008,5)
 q.pole(x+u,z+A,H-.27,.376,.069,plume,M.FABRIC,.022,6)
 for(let i=0;i<8;i++){
  const a=i*2.399
  q.ball(x+u+.054*Math.cos(a),H-.256+.044*i,z+A+.052*Math.sin(a),.029,tint(plume,R.b(.799,1.253)),M.FABRIC,.044,.027,4)
 }
}
// A smaller tree stands in the front garden, separate from the big
// linden on the street. Keep the open crotch and its two broad spreads
// above the mailboxes, with sparse yellow leaves at the branch ends.
function winterTree(q,l){
 const seed=93926,A=rng(seed),S=rng(seed+3),T=rng(seed+7)
 function branch(a,b,r,R){
  q.pipe(a,b,r,0x635248,M.BARK,R,l?6:5,false)
 }
 branch([0,.116,0],[.08,1.276,-.061],.136,.112)
 branch([.08,1.232,-.06],[.017,1.847,.021],.114,.087)
 for(let i=0;i<7;i++){
  const a=i*2.396+.757,r=A.b(1.307,2.407),t=3.377+i*.268+A.b(-.25,.34)
  const pos=(d,y,da=0)=>[.031+r*d*Math.cos(a+da),y,.033+r*.832*d*Math.sin(a+da)]
  const elbow=pos(.372,t*.521),shaft=pos(.667,t*.644,-.128),tip=pos(.806,t*.796,-.044)
  branch(i<2?[.074,1.249,-.052]:[.022,1.782,.022],elbow,.074,.048)
  branch(elbow,shaft,.051,.038)
  branch(shaft,tip,.038,.027)
  for(let s of [-1,1]){
   const v=A.b(.273,.589)*s,P=pos(.932,t*.879,v*.642),Q=pos(A.b(.932,1.189),t,v)
   branch(s<0?shaft:tip,P,.026,.019)
   branch(P,Q,.019,.006)
   for(let j=0;j<4;j++){
    const e=pos(S.b(.777,1.26),t*S.b(.89,1.057),v+S.b(-.238,.238))
    if(l)branch(j<2?P:Q,e,.011,.004)
    const m=l>1?6:l?4:3
    for(let k=0;k<m;k++){
     const angle=T.b(-pi,pi),x=Math.cos(angle),z=Math.sin(angle)
     const n=unit(x,T.b(.137,.859),z)
     const color=tint(T.pick([0xb2a23f,0x9f7b28,0xb7752e,0xb5672b,0x939234]),T.b(.795,1.184))
     q.b.spray(q.p(e[0]+x*.122,e[1]+T.b(-.096,.119),e[2]+z*.119),angle,T.b(-1.176,.125),T.b(.294,.607),T.b(.343,.584),T.b(-.861,.69),color,M.ORANGE,n,.83+.16*n[1],k%2)
    }
   }
  }
 }
}
function entryGarden(q,l){
 q.flat(-.609,.128,3.761,10.798,7.461,soil,M.SOIL)
 q.flat(8.734,.127,-9.078,1.284,32.957,soil,M.SOIL)
 border(q.sub(2.9,.861),l,3.706,1.144,.809,moss,0,9391)
 border(q.sub(5.036,-3.774,h),l,7.396,.849,.877,willow,0,9393)
 const wall=q.sub(9.284,-7.63,h)
 slats(wall,l,29.636,.781,0x907560,.149)
 fence(q,l)
 winterTree(q.sub(1.198,5.403),l)
 if(!l)return
 const R=rng(93971)
 for(let j=0;j<26;j++)tuft(q,8.637,.141,6.983-j*.738,.347,R.b(.148,.413),R.pick([fern,boxwood,aloe]),R)
 for(let [x,z,t,r,c]of [[-4.963,5.327,.649,.766,pine],[-3.91,5.327,.819,.839,willow],[-2.627,5.846,.669,.637,fern],[2.988,.634,1.229,.607,aloe],[3.834,.719,.923,.492,willow],[4.387,.798,1.048,.539,0x805e36],[5.026,-2.646,1.718,.522,fern]]){
  bush(q,x,.128,z,r,t,c,R,l)
 }
 for(let j=0;j<6;j++)lupine(q,2.839+j*.172,.711+R.b(-.114,.318),R)
 for(let j=0;j<28;j++){
  const x=R.b(-1.932,4.637),v=R.b(4.017,7.051)
  tuft(q,x,.135,v,.244,R.b(.172,.352),R.pick([lemon,0x473336,0x665138,pine,fern]),R)
 }
 for(let j=0;j<15;j++)tuft(q,R.b(.659,4.723),.129,R.b(.91,1.467),.316,R.b(.229,.611),R.pick([fern,pine,aloe]),R)
}
const moss=0x67753d
function cedarFront(b,r,l,nav){
 const q=new Frame(b,528.131,654.45,h+.016)
 if(nav){
  nav.rect(q,-.467,.598,1.909,1.352,.03)
  nav.post(q,1.198,5.403,.126)
  nav.rect(q,-3.871,3.124,4.878,.161,.048)
  nav.rect(q,9.286,-7.624,.155,29.717,.039)
  return
 }
 building939(q,l)
 drive(q,l)
 entryGarden(q,l)
}
function cedarBack(b,r,l,nav){
 const q=new Frame(b,553.551,658.576,h+.023)
 if(nav){
  parkKip(nav,cedarCars[0])
  for(let x of [-3.042,-.064,2.927])nav.post(q,x,-.069,.123)
  nav.rect(q,-5.636,7.152,5.871,1.342,.054)
  return
 }
 // The lower roof is also a deck off the upper level of the second
 // house. Its soffit has to be high enough for the cars below it.
 const a=q.sub(-5.788,6.123)
 skin(a,0,-6.738,5.463,13.441,.099,4.527,shingle,M.SHAKE)
 profile(a,[[-3.226,4.509],[0,5.413],[3.014,4.507]],13.61,shingles,cedar,ivory,l,M.SHAKE,M.ROOF,.371)
 highSash(a,l,-1.43,1.366,1.434,1.362,2,white,0x748274,0,.251)
 highSash(a,l,-1.268,3.476,1.56,1.145,2,white,0x7c877a,.016,.455)
 const p=a.sub(2.723,-6.731,-h)
 for(let x of [-5.239,-2.766,.19,3.217,5.211]){
  highSash(p,l,x,1.458,1.433,1.111,2,ivory)
  if(x>1)continue
  highSash(p,l,x,3.614,1.517,1.327,2,paper)
 }
 slider(p,l,4.037,3.484,.066,3.079,1.991,3,white,.333)
 turquoise(a.sub(.915,.046,0,-.614),l,true)
 q.box(0,2.352,-2.937,6.544,.136,6.092,stone,M.PLANK)
 q.box(0,2.269,-.103,6.584,.166,.187,umber,M.PLANK)
 for(let x of [-3.042,-.064,2.927]){
  q.box(x,1.192,-.061,.159,2.162,.159,shade,M.PLANK)
  q.box(x,.313,-.061,.254,.441,.252,stone,M.CONCRETE)
 }
 q.flat(.568,.143,-2.988,8.396,6.156,straw,M.CONCRETE)
 for(let s of pair){
  const p=q.sub(0,-2.982+s*2.942,s<0?pi:0)
  rail(p,l,6.141,2.392,.885,shade)
 }
 rail(q.sub(3.124,-2.959,-h),l,5.918,2.381,.89,shade)
 stairWell(q.sub(-3.579,7.186,h),l,4.438,14,2.456,1.188,bronze,shade)
 q.box(-3.525,2.397,7.066,1.141,.161,1.937,bronze,M.PLANK)
 for(let z of [6.417,7.512])q.box(-3.056,1.202,z,.114,2.289,.12,shade,M.PLANK)
 if(l){
  const R=rng(94501)
  for(let x of [-1.763,1.941])pots(q,x,-1.007,R,l,.828,apricot,2.42)
  for(let j=-3;j<=3;j++)q.box(j*.926,2.238,-2.992,.105,.097,5.871,shade,M.PLANK)
  sign(a,.078,1.992,.073,.377,.152,'945',white,'Sans',691,1)
  sconce(a,1.743,1.927,.081,l)
 }
}
const stone=0x9f9382,paper=0xece8dc,shingles=0x52514c
export const cedarResidences={50756:cedarFront,50755:cedarBack}
