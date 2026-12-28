// The west corners at Ramona Street. Profiles are in geo/lincoln.py.
// The paired houses both have deep string courses below the upper sashes.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,atan2,rng,tint,blend} from './palette.js'
import {lathe,sash,spindles} from './carpentry.js'
import {transomDoor,sconce,stairRun,downspout,course} from './woodwork.js'
import {shell,barge,clipped,cedarFence} from './lincolnDetails.js'
import {strapLeaves} from './straps.js'
import {bush,tuft,pots,greens} from './garden.js'
const linen=0xeee9db,putty=0xaea895,pearl=0xdcdcd3,lime=0xc3bfac,bronze=0x675a46,storm=0x555b55,rye=0xb69770,iron=0x3e413b,tea=0x795238
import {northRamona,lincoln251} from './lincoln251.js'
import {tuscanHomes,garden1057} from './lincoln1057.js'
import {copeland,copelandGarden} from './lincoln1103.js'
import {gablePair,gableGardens} from './ramonaGables.js'
import {gambrelHomes,gambrelYard} from './ramonaGambrel.js'
import {craftsmanHomes,craftsmanYards} from './ramonaCraftsman.js'
export const ramonaHomes={...gablePair,...gambrelHomes,...craftsmanHomes,50660:copeland,50617:ramona,...northRamona,...tuscanHomes}
export function lincolnRamona(data){
 gableGardens(data)
 gambrelYard(data)
 craftsmanYards(data)
 lincoln251(data)
 garden1057(data)
 copelandGarden(data)
 // Separating the conifers from the much smaller street crowns matters
 // here. In the survey the branches are joined high above the sidewalks.
 for(let t of data.t){
  // The uppermost returns next to 1103 come from the crossarm,
  // four metres above the ginkgo. Separate the two profiles.
  if(t[0]===90.3&&t[1]===865)t.splice(3,2,11.526,4.356)
  if(t[0]===80.4&&t[1]===853.9)t.splice(2,7,2,10.226,3.123,.243,1,0,[8,43,-34,77,-17,6,-31])
  if(t[0]===80.4&&t[1]===864)t.splice(2,7,2,13.671,4.24,.47,1,0,[8,28,62,33,-59,43,87])
  if(t[1]===849.7){
   if(t[0]===59.7)t.splice(2,7,5,7.823,2.884,.233,1,0,[5,-69,-46,51,-69,36,-87])
   if(t[0]===72.2)t.splice(2,7,5,8.522,3.508,.296,1,0,[5,73,-93,154,-187,-48,59])
   if(t[0]===50.2)t.splice(0,10,51.207,849.693,5,8.625,3.474,.327,1,0,[5,26,-101,137,-86,-63,88],'Magnolia grandiflora')
  }
 }
 data.t.push([62.744,853.634,4,28.215,3.768,.921,0,0,[4,39,31,25,-7,23,-86]],
  [75.625,855.327,4,34.877,6.846,1.349,0,0,[4,-37,94,23,61,-47,-54]],
  [73.253,854.319,4,30.217,4.869,.855,0,0,[4,47,-186,85,44,51,93]],
  [55.621,853.617,6,5.641,2.077,.135,0,0,[6,22,-61,59,-51,-23,36]])
 if(!data.shrub)return
 const out=[]
 for(let j=0;j<data.shrub.length;j+=3){
  const x=data.shrub[j]/8,z=data.shrub[j+1]/8
  if(x>=43.674&&x<77.748&&z>848.999&&z<866.548)continue
  out.push(data.shrub[j],data.shrub[j+1],data.shrub[j+2])
 }
 data.shrub=out
}
function base(f,w,wall,trim,l,top=3.428){
 // The vents are flush with the painted skirt, just below the drip rail.
 f.box(0,.31,.012,w+.048,.384,.097,wall,M.PLANK)
 if(!l)return
 f.box(0,.513,.062,w+.173,.078,.159,trim,M.PLANK)
 f.box(0,.478,.067,w+.11,.029,.138,tint(trim,.68),M.PLANK)
 for(let s of [-1,1]){
  const x=s*(w*.5-.389)
  f.front(x,.309,.069,.313,.176,iron,M.IRON)
  if(l===2)for(let i=0;i<4;i++)f.box(x,.238+.043*i,.074,.305,.011,.017,0x676456,M.METAL)
  f.box(s*(w/2-.039),.536+top*.5,.024,.099,top,.061,trim,M.PLANK)
 }
}
function stringCourse(f,w,trim,y,l){
 f.box(0,y,.038,w+.124,.163,.102,trim,M.PLANK)
 if(!l)return
 f.box(0,y+.092,.071,w+.202,.057,.154,tint(trim,1.074),M.PLANK)
 f.box(0,y-.103,.051,w+.163,.033,.115,tint(trim,.821),M.PLANK)
}
// Three narrow lights above a clear sash, without a horizontal muntin
// across the top panel. The top and bottom sash sit on different tracks.
function lights(f,x,y,w,h,l,n=1,trim=linen,glass=0x789099){
 const a=f.sub(x,0,0,y),pitch=w/n
 sash(a,0,0,.021,w,h,n,trim,l,1,glass)
 if(!l)return
 for(let i=0;i<n;i++){
  let q=a.sub((i-(n-1)*.5)*pitch,.111)
  q.box(0,.039,.009,pitch,.042,.044,trim,M.PLANK)
  if(l<2)continue
  for(let s of [-1,1]){
   q.box((pitch-.088)*s/6,.25*h+.016,-.019,.027,.5*h-.067,.023,trim,M.PLANK)
   q.box((pitch-.086)*s*.5,.25*h+.012,-.018,.034,.5*h-.071,.025,trim,M.PLANK)
  }
  q.box(.019,.068,.017,.07,.018,.023,bronze,M.METAL)
 }
 a.box(0,h*.5+.122,.082,w+.29,.091,.196,trim,M.PLANK)
 a.box(0,h*.5+.173,.078,w+.362,.041,.256,trim,M.PLANK)
}


// The two dormer roofs have markedly different pitches and nearly the
// same width. Keep the sides vertical until they disappear into the hip.
function shed(q,w,front,sill,pitch,length,l){
 const half=w*.5,drop=.099,far=front+pitch*length,roof=0x685e55
 const end=q.sub(0,-.142)
 q.b.quad(q.p(-half,front,0),q.p(half,front,0),q.p(half,far,-length),q.p(-half,far,-length),roof,M.ROOF,unit(-q.v*pitch,1,q.u*pitch),[0,0,w*.33,length*.36])
 q.box(0,front-.056,-.044,w,.127,.124,linen,M.PLANK)
 end.box(0,(front+sill)*.5,0,w-.277,front-sill,.1,putty,M.SHAKE)
 for(let s of [-1,1]){
  let x=(half-.139)*s
  q.b.quad(q.p(x,sill,-.15),q.p(x,front-.019,-.15),q.p(x,far,-length),q.p(x,sill,-length),putty,M.SHAKE,[q.u*s,0,q.v*s])
  q.beam([(half-.048)*s,front-.047,0],[(half-.048)*s,far-.047,-length],.127,.118,pearl,M.PLANK)
 }
 lights(end,0,(front+sill)*.5-.061,w-.643,front-sill-.378,l,2,linen,0x788581)
}
function stack(f,w,d,h,top,l,c){
 f.box(0,h-top*.5,0,w,top,d,c,M.BRICK)
 f.box(0,h-.268,0,w+.066,.138,d+.065,tint(c,.951),M.BRICK)
 f.box(0,h-.167,0,w+.131,.067,d+.126,0xb2a28f,M.STONE)
 if(!l)return
 for(let s of [-1,1]){
  let u=w*.199*s
  f.box(u,h-.065,0,w*.32,.116,d*.671,storm,M.IRON)
  f.box(u,h-.018,0,w*.373,.044,d*.726,iron,M.METAL)
 }
}
function ramona(b,row,l,nav){
 const f=new Frame(b),entry=f.sub(67.999,859.847,-pi*.5)
 ramonaGarden(f,l,nav)
 if(nav){
  for(let key of ['1102wing','1102corner'])nav.poly(lincolnRoofs[key][0],.132)
  nav.rect(entry,0,1.093,2.114,2.31,.04)
  return
 }
 const brown=0x755d48,paint=0xb5b0a0
 const [west,back,r,n]=shell(b,50617,l,putty,pearl,0x796251,.513,M.SHAKE,M.ROOF,pearl)
 const [wing,wingS,,wingN]=shell(b,'1102wing',l,lime,pearl,0x7c6655,.448,M.CLAP,M.ROOF,pearl)
 const [, , ,south,east,north]=shell(b,'1102corner',l,paint,linen,brown,.525,M.SHAKE,M.ROOF,pearl)
 // The center of the gabled projection is above the entrance step.
 for(let [a,w] of [[west,9.66],[r,9.66],[n,10.03],[back,10.03]]){
  base(a,w,pearl,linen,l,5.513)
  stringCourse(a,w,pearl,4.244,l)
  stringCourse(a,w,linen,5.976,l)
  if(l){
   a.box(0,6.173,.271,w+1.05,.08,.608,tint(linen,.968),M.PLANK)
   a.box(0,6.231,.532,w+1.083,.127,.089,pearl,M.METAL)
   downspout(a,-w*.5+.146,.027,6.26,pearl,l,.503)
  }
 }
 for(let [q,w] of [[south,2.497],[east,5.022],[north,5.665],[wing,9.117],[wingN,4.157],[wingS,4.157]]){
  base(q,w,pearl,linen,l,q===wingS?2.462:2.791)
  if(q!==wingS&&q!==wing)stringCourse(q,w,linen,3.19,l)
 }
 // The broad nooks at the return face the sidewalk in two directions.
 lights(north,.28,1.948,1.032,1.364,l)
 lights(east,-1.343,1.929,.966,1.349,l)
 lights(east,1.117,1.929,.979,1.349,l)
 lights(n,1.432,1.968,.953,1.43,l)
 lights(n,3.766,2.028,.887,1.412,l)
 for(let x of [-3.239,.11,3.36])lights(n,x,5.039,.948,1.324,l)
 for(let x of [-2.56,.615,3.192])lights(r,x,5.029,1.025,1.286,l)
 lights(r,-2.478,1.954,2.754,1.444,l,3)
 lights(r,-.369,1.984,.913,1.382,l)
 for(let x of [-2.744,.97,3.69]){
  lights(back,x,5.041,1.041,1.286,l)
  lights(back,x,1.982,x<0?2.177:1.15,1.41,l,x<0?2:1)
 }
 for(let x of [-2.633,2.907])lights(west,x,5.032,1.043,1.265,l)
 lights(wingN,-.118,1.922,2.334,1.316,l,3)
 lights(wingS,0,1.79,2.363,1.217,l,3)
 for(let x of [-2.43,2.04])lights(wing,x,1.874,1.582,1.283,l,2)
 shed(f.sub(58.467,860.477,pi/2),2.129,8.303,6.983,.18,4.176,l)
 shed(f.sub(67.673,860.583,-pi/2),2.029,7.628,6.539,.329,4.638,l)
 stack(f.sub(62.847,859.184),.864,.651,10.301,2.082,l,0x955d43)
 entry.box(0,.303,.642,1.976,.418,1.374,0x9c6351,M.BRICK)
 entry.box(0,.516,.659,2.083,.052,1.361,0xb87a5d,M.BRICKWALK)
 stairRun(entry.sub(0,1.316),1.71,.542,3,.297,0xaa6d51,0xab957b,l,true,false)
 transomDoor(entry,.031,.542,0x674332,linen,l,3)
 entry.box(0,2.903,.207,1.979,.108,.499,pearl,M.PLANK)
 entry.box(0,2.976,.234,2.113,.059,.548,brown,M.METAL)
 sconce(entry,.911,2.316,.043,l)
 if(l){
  for(let k of [-1,1])entry.box(k*.756,1.723,.124,.168,2.372,.26,linen,M.PLANK)
  // Drain leaders on each side of the lower projection.
  for(let x of [-2.713,2.632])downspout(north,x,.04,3.413,linen,l,.351)
  for(let x of [-1.896,1.932])downspout(wingN,x,.029,3.403,pearl,l,.322)
  downspout(east,-2.302,.035,3.341,pearl,l,.396)
  pots(entry,.755,.668,rng(228),l,.819,0xfdc99c,.538)
  for(let i=0;i<2;i++){
   let x=i*3.935-3.743
   n.box(x,1.199,.123,.493,.647,.216,0x948c73,M.METAL)
   n.box(x,1.192,.24,.412,.582,.026,0xbcb393,M.METAL)
   n.pipe([x,.125,.14],[x,1.006,.149],.025,0x908566,M.METAL)
  }
 }
}


function ramonaGarden(f,l,nav){
 const side=f.sub(52.401,853.48,pi),rear=f.sub(52.502,861.748,pi*.5)
 cedarFence(side,3.489,1.852,l,nav,0x846548,.141)
 cedarFence(rear,8.516,1.838,l,nav,0x745844,.082)
 cedarFence(f.sub(50.751,854.751,-pi*.5),2.63,1.791,l,nav,0x68503c,.079)
 cedarFence(f.sub(54.974,853.519,pi),1.696,1.843,l,nav,0x866149,.157)
 // A gate closes the path between the garage and the kitchen wing.
 // Use a low boundary behind the redwood bed along the garden return.
 if(nav){
  nav.rect(f,49.122,864.737,7.496,1.081,.087)
  nav.rect(f,75.521,863.613,3.485,4.279,.069)
  nav.rect(f,70.541,863.707,1.421,3.873,.095)
  return
 }
 const r=rng(50617)
 // A small timber trellis goes gray where the posts meet the soil.
 // The vine throws a few last yellow leaves over the return fence.
 if(l){
  const vine=f.sub(54.284,853.177,pi),reed=0x94836a
  for(let u of [-1.212,.187,1.275]){
   vine.box(u,1.196,0,.113,2.215,.108,reed,M.PLANK)
   vine.box(u,.292,0,.118,.367,.111,0x6a5a46,M.PLANK)
   vine.box(u,1.071,.079,.041,.092,.053,0x6e624d,M.METAL)
  }
  vine.box(0,2.249,0,2.855,.137,.131,reed,M.PLANK)
  for(let i=-4;i<=4;i++)vine.box(i*.316,2.361,0,.066,.102,.672,0x938062,M.PLANK)
  const sprout=rng(215.1)
  for(let i=-2;i<=2;i++){
   const x=.493*i
   let a=[x,.153,.091]
   for(let j=1;j<=9;j++){
    const b=[x+sprout.b(-.195,.226),.162+.245*j,sprout.b(-.068,.213)]
    vine.pipe(a,b,.038-j*.0021,0x695643,M.BARK,.036-j*.0024,6)
    a=b
    if(j<5)continue
    const branch=[a[0]+sprout.b(-.457,.496),a[1]+.282,a[2]+.162]
    vine.pipe(a,branch,.013,0x796242,M.BARK,.007,5)
    const c=sprout.pick([0x8f7538,0xb58035,0x657331,0x748038,0x786628])
    vine.b.spray(vine.p(...branch),pi,.558,.552,.626,sprout.b(-1,1),c,M.SHRUB,[.117,.566,-.816])
   }
  }
 }
 const path=f.sub(70.05,859.834,-pi*.5)
 path.flat(0,.127,3.873,1.433,7.846,0xab9784,M.CONCRETE)
 path.flat(0,.132,4.016,1.29,7.752,0xab785e,M.BRICKWALK)
 for(let x of [-.694,.694])path.box(x,.108,3.883,.091,.075,7.79,0x975f47,M.BRICK)
 f.flat(52.439,.119,852.889,3.624,1.159,0x6f4e33,M.SOIL)
 f.flat(58.596,.113,854.281,10.262,2.379,0x574127,M.SOIL)
 f.flat(74.185,.111,854.812,6.845,5.079,0x64472e,M.SOIL)
 if(!l)return
 side.box(.106,1.006,.093,1.225,1.61,.104,0x674631,M.PLANK)
 for(let j=-3;j<=3;j++)side.box(.113+.156*j,1.037,.155,.144,1.643,.036,tint(0x8a6546,r.b(.83,1.09)),M.PLANK)
 side.box(.535,1.151,.209,.127,.147,.081,iron,M.METAL)
 for(let [x,z,u,v,n,h] of [
  [47.039,864.54,51.961,864.697,10,1.429],
  [71.234,864.941,76.803,864.814,8,1.11],
  [76.57,862.32,76.68,865.494,6,1.56],
  [70.5,861.494,69.727,864.822,5,.994],
  [71.266,857.627,76.904,857.75,7,.643],
  [57.332,854.633,61.617,854.738,6,.768],
  [53.945,854.281,55.614,854.102,4,.588]
 ]){
  for(let i=0;i<n;i++){
   const t=i/(n-1)
   bush(f,x+(u-x)*t+r.b(-.221,.173),.108,z+(v-z)*t+r.b(-.25,.24),r.b(.481,.773),h*r.b(.665,1.379),r.pick([0x435126,0x43502e,0x49643d,0x576b40]),r,l,r()<.112?0xe1bbbb:0)
  }
 }
 for(let [x,z] of [[62.744,853.634],[73.253,854.319],[75.625,855.327]]){
  // Radial roots lift the leaf litter above the soil.
  for(let i=0;i<9;i++){
   const q=f.sub(x,z,i*2.398+r()*.114),d=r.b(1.283,1.996)
   q.pipe([.288,.419,0],[d,.093,.042],.169,0x695244,M.BARK,.032,6)
   if(l===2){
    tuft(q,d-.257,.09,.122,.717,.264,r.pick(greens),r)
    strapLeaves(q,d-.187,.105,-.077,.633,r.b(.219,.462),r.pick(greens),r)
   }
  }
 }
 for(let j=0;j<35;j++){
  const x=r.b(53.813,63.255)
  tuft(f,x,.102,r.b(852.533,854.244),.581,.337,r.pick(greens),r)
 }
}
