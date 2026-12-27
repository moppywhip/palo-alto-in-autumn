// Detached buildings and service courts off Forest. The inn's narrow
// asphalt lane and its two neighbours' parking are separated by planting,
// not one large paved lot. Both street trees keep their measured centers.
import {Frame,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash,profile,spindles} from './carpentry.js'
import {hipped,transomDoor,sconce,course,downspout} from './woodwork.js'
import {sign} from './atlas.js'
import {pots,gardenTree,tuft} from './garden.js'
import {molding,dentils,landing,skin,border,cart,pair} from './eastHomeParts.js'
import {overheadPanels} from './eastHomeEmma.js'
import {parkKip} from './eastHomeKipling.js'
import {boxDoor,drive} from './eastHomeModern.js'
import {ridgeHip} from './eastHomeCharles.js'

const h=pi/2,ivory=0xf0eadc,pale=0xddd8ca
const sage=0x8c8d7e,cedar=0x986c4c,grate=0x524c40,leaf=0x495a34
const pewter=0x858075,greige=0x9e9488,fir=0x48513a,slate=0x726963,walnut=0x675044
const linen=0xe5ddd0,asphalt=0x67615c,stone=0xb4a58f
const malachite=0x41522e,bracken=0x5a703a,bark=0x6c5046,bronze=0x80623e
const inn=[
 [564.043,312.163,h+.018,1,0xdfdccf,.14],
 [553.979,311.688,-h+.063,3,0x45565e,.142],
 [545.979,323.773,pi-.02,6,0xbcc1bf,.144]
]
const turn=[
 [578.155,294.816,-.024,4,0x3e443d,.141],
 [578.235,297.625,pi-.038,8,0xe9e7df,.141],
 [578.269,300.368,.042,2,0x313e37,.141],
 [577.992,306.133,.014,0,0xefeae2,.141],
 [570.129,312.167,-h+.013,6,0x849096,.143]
]
const behind=[
 [632.827,357.515,pi+.033,1,0x796547,.141],
 [632.703,362.816,pi-.029,8,0x62686c,.141]
]
export const guestCars=inn.concat(turn,behind)
export function installGuests(d){
 const a=d.b.find(r=>r[0]===55864),b=d.b.find(r=>r[0]===55840)
 // Their existing driveway records point toward an adjoining lot.
 if(a)a[11]=['',0,[.44,-13.074,7.135,[-7.327,-13.27]]]
 if(b)b[11]=['',0,[29.244,-1.87,7.256,[5.428,-37.4]]]
 const c=d.b.find(r=>r[0]===55855)
 // Shallow U shape, allowing entry to the stalls along the east.
 if(c)c[4]=[635.562,355.895,629.41,355.838,629.302,366.879,635.456,366.943,635.461,366.471,629.76,366.409,629.866,356.361,635.551,356.417]
}
function battenFence(q,l,w,t,c=cedar){
 const n=Math.ceil(w/2.147)
 q.box(0,t*.5+.131,0,w,t-.086,.073,c,M.PLANK,31)
 q.box(0,t+.154,0,w+.026,.114,.172,tint(c,1.239),M.PLANK)
 for(let i=0;i<=n;i++)q.box((i/n-.5)*w,t/2+.143,0,.141,t+.101,.167,tint(c,.781),M.PLANK,31)
 if(!l)return
 for(let y of [.314,t-.103])q.box(0,y,-.053,w,.098,.115,tint(c,.787),M.PLANK,31)
 if(l===2)for(let x=-w/2+.124;x<w/2;x+=.197)q.front(x,t*.5+.126,.038,.012,t-.116,tint(c,.644))
}
function lampPost(q,l,x,z,c=grate){
 q.pole(x,z,.094,1.063,.052,c,M.METAL,.046,7)
 q.pole(x,z,1.101,.038,.133,c,M.METAL,.112,8)
 q.pole(x,z,1.137,.208,.087,0xffe4b8,M.GLOW,.106,7)
 q.pole(x,z,1.344,.122,.156,c,M.METAL,.036,7)
 if(l)q.pole(x,z,.122,.261,.114,c,M.METAL,.071,6)
}
function path(f,x,z,X,Z,w,y,c,m=M.CONCRETE){
 const q=segment(f.b,x,z,X,Z),n=Math.ceil(q.len/1.594)
 q.flat(0,y-.004,0,q.len,w,grate)
 for(let i=0;i<n;i++)q.flat(q.len*((i+.5)/n-.5),y,0,q.len/n-.019,w-.011,tint(c,.943+(i*7)%5*.027),m)
}
function innWalk(q,l,nav){
 const fence=segment(q.b,523.151,325.129,557.001,325.435)
 if(nav){
  for(let c of inn)parkKip(nav,c)
  nav.rect(fence,0,0,fence.len,.164,.064)
  nav.rect(q,566.181,308.98,1.106,32.776,.051)
  nav.rect(q,554.79,316.174,3.357,1.139,.076)
  nav.rect(q,556.052,318.584,1.474,4.914,.073)
  nav.rect(q,544.222,315.417,1.122,1.123,.084)
  nav.rect(q,565.912,292.461,1.48,.267,.078)
  nav.rect(q,561.557,294.591,1.679,.896,.051)
  for(let x of [546.067,550.48])nav.post(q,x,307.866,.087)
  return
 }
 // White paving turns around the ash in the forecourt. A different
 // strip of old brick climbs the narrow side path to the main house.
 q.b.poly([[559.924,291.599,563.526,291.599,565.432,295.883,565.392,299.411,562.316,299.659,562.123,295.926]],.144,0xa29380,M.CONCRETE)
 q.b.poly([[562.27,291.511,565.373,291.511,565.543,311.072,564.818,314.939,553.39,314.973,551.968,310.302,549.459,310.342,549.496,303.352,558.909,303.392,559.134,301.76,562.193,300.618,562.996,297.688,562.888,294.311]],.139,0xa49781,M.CONCRETE)
 q.flat(564.127,.14,300.202,2.581,16.836,stone,M.CONCRETE)
 q.flat(558.786,.141,307.137,11.396,6.129,0xa69c86,M.CONCRETE)
 q.flat(554.563,.142,312.221,3.433,5.608,0xa29480,M.CONCRETE)
 // The two paths meet at the courtyard tree.
 path(q,522.118,306.463,552.949,306.493,1.293,.151,0xa7745e,M.BRICKWALK)
 path(q,544.938,307.06,544.906,317.614,1.332,.157,stone)
 path(q,544.785,316.146,554.29,316.183,1.224,.15,0xb2a389)
 path(q,547.658,291.642,547.201,306.435,1.019,.149,0xab9e84)
 q.flat(560.264,.147,315.203,6.219,.822,0x837663,M.CONCRETE)
 path(q,552.361,316.104,552.079,320.271,1.246,.153,0x987854,M.BRICKWALK)
 path(q,552.011,320.105,556.127,322.011,1.147,.152,0xa27d5f,M.BRICKWALK)
 path(q,546.931,315.597,546.876,323.877,1.088,.152,0xb7ab98)
 path(q,549.749,303.32,546.827,303.241,1.064,.148,0xbea68d)
 if(l){
  for(let x of [546.067,550.48])lampPost(q,l,x,307.866)
  for(let [x,z] of [[565.182,298.33],[564.89,307.674],[550.311,305.753],[548.084,316.949]])lampPost(q,l,x,z)
  for(let x of [562.803,565.369])q.flat(x,.146,312.177,.069,5.331,pale)
  for(let x of [552.563,555.403])q.flat(x,.146,311.874,.072,5.402,pale)
  for(let x of [565.163])q.box(x,.202,314.296,.349,.133,.239,0x918574,M.CONCRETE)
  for(let i=0;i<=4;i++)q.flat(563.761,.146,291.816+2.791*i,3.113,.036,0x857864)
 }
 // Fences and two staggered rows of bay laurel.
 battenFence(fence,l,fence.len,1.759)
 border(q.sub(566.116,308.101,h),l,31.772,1.396,2.532,malachite,0,7053,true)
 border(q.sub(546.253,314.879,h),l,4.43,.953,.873,bracken,0xfac2c1,7055)
 border(q.sub(551.169,317.425),l,5.126,1.126,1.374,0x6e8237,0,7056)
 border(q.sub(533.093,325.844),l,13.711,.974,1.446,leaf,0,7057,true)
 border(q.sub(543.598,302.59,h),l,3.229,1.453,1.869,fir,0xe6b844,7058)
 border(q.sub(546.274,294.63,h),l,4.981,1.156,.694,bracken,0xf5b093,7059)
 border(q.sub(560.102,295.49),l,2.933,1.737,1.206,bracken,0xeaca6c,7061)
 // Painted board identifying the rear parking.
 const panel=q.sub(565.912,292.461,pi-.234)
 panel.box(0,1.133,0,1.337,.719,.111,0x76493c,M.PLANK)
 panel.box(0,1.17,.067,1.247,.599,.041,0xf7f0da,M.PLANK)
 for(let s of pair)panel.box(s*.619,.873,-.021,.091,1.482,.121,walnut,M.PLANK)
 sign(panel,0,1.259,.094,1.157,.244,'Cowper Inn',0x64362b,'Serif',650,1)
 sign(panel,0,1.018,.095,.957,.109,'GUEST PARKING',0x714b38,'Sans',600,4)
 if(l){
  const R=rng(7057)
  for(let x of [548.68,549.134,549.583,551.721])pots(q,x,304.878,R,l,.836,0xae6454)
  gardenTree(q,553.616,318.137,4.459,1.697,0xc55025,7113,l)
  for(let i=0;i<23;i++)tuft(q,548.236+R()*6.613,.13,322.269+R()*.672,R.b(.134,.323),R.b(.206,.654),R.pick([leaf,bracken,fir]),R)
 }
}


// The short hipped roof really does change pitch twice. A half-height
// eyebrow on its west side clears the cluster of clerestory windows.
function loft(b,r,l,nav){
 const f=new Frame(b,554.003,302.686,.05168),L=7.683,D=10.805
 const entry=f.sub(-2.122,.018)
 innWalk(new Frame(b),l,nav)
 if(nav){
  nav.rect(f,-2.122,.784,2.565,1.633,.097)
  nav.rect(f,-4.134,-4.144,.634,3.102,.046)
  return
 }
 skin(f,0,-D*.5,L,D,.012,.519,greige,M.PEBBLE)
 skin(f,0,-D*.5,L,D,.515,3.871,sage,M.SHAKE)
 ridgeHip(f.sub(0,.257),8.437,11.618,4.258,3.614,5.938,slate,pale,l)
 for(let s of pair){
  const side=f.sub(L*.5*s,-D*.5,-h*s)
  const end=f.sub(0,s===1?0:-D,s===1?0:pi)
  for(let [a,w] of [[side,D],[end,L]]){
   course(a,0,.011,w,.476,3.288,sage,l,.183)
   molding(a,l,0,.527,.019,w+.104,pale)
   molding(a,l,0,3.294,.012,w+.176,pale)
   for(let k of pair)a.box(k*(w/2-.049),1.814,.013,.143,2.971,.119,ivory,M.PLANK)
  }
  downspout(side,-4.926,.073,3.518,pale,l,.198)
  if(s<0){
   // Hooded bay looking toward the historic houses, under a box dormer.
   const west=side.sub(1.321,.442)
   skin(west,0,-.261,2.992,.597,.513,3.315,sage,M.SHAKE)
   sash(west,0,1.975,0,2.517,1.712,3,ivory,l,3)
   west.box(0,1.013,.086,3.068,.167,.261,pale,M.PLANK)
   west.box(0,3.301,0,3.359,.213,.938,pale,M.PLANK)
   skin(west,0,-1.208,2.475,1.871,3.226,4.919,sage,M.SHAKE)
   sash(west,0,4.195,-.256,1.869,.827,3,pale,l,-1)
   hipped(west.sub(0,-1.463),2.944,2.754,4.907,5.618,slate,pale,l,.282)
   sash(side,-2.452,2.071,.014,1.621,1.68,2,pale,l,3)
   sash(side,4.133,2.306,.016,1.009,1.33,1,pale,l,3)
  }else{
   for(let x of [-3.548,-.212,3.077])sash(side,x,2.145,.019,2.142,1.492,2,ivory,l,3)
  }
 }
 const street=f.sub(0,-D-.013,pi)
 for(let x of [-1.789,1.843]){
  sash(street,x,1.954,.027,2.426,1.752,3,ivory,l,3)
  if(l)for(let s of pair)street.box(x+s*1.286,1.939,.028,.104,2.089,.106,pale,M.PLANK)
  street.box(x,.916,.064,2.841,.137,.191,pale,M.PLANK)
  if(l)for(let i=0;i<2;i++)street.box(x+(i-.5)*1.181,.683,.044,1.02,.223,.107,0x676d5d,M.PLANK,31)
 }
 for(let x of [-2.664,0,2.664]){
  street.box(x,3.024,.114,.133,.583,.129,pale,M.PLANK)
  street.beam([x,2.882,.125],[x,3.457,.692],.121,.122,pale,M.PLANK)
 }
 // Private courtyard entry and painted corbels tucked under the main hip.
 sash(f,1.547,1.934,.012,3.007,1.828,3,ivory,l,3)
 molding(f,l,1.547,2.965,.079,3.248,pale)
 transomDoor(entry,.029,.464,0x784636,pale,l)
 entry.box(0,.281,.422,2.147,.344,.881,stone,M.STONE)
 landing(entry.sub(0,.867),l,2.19,.625,.471,2,stone)
 for(let s of pair){
  entry.box(1.012*s,1.908,.847,.17,2.942,.169,pale,M.PLANK)
  entry.box(1.012*s,.665,.847,.286,.571,.285,pewter,M.PLANK)
  entry.beam([s*1.012,2.649,.848],[s*.551,3.193,.848],.107,.126,pale,M.PLANK)
 }
 sconce(entry,.762,2.362,.101,l)
 entry.box(0,3.259,.534,2.324,.157,1.478,pale,M.PLANK)
 hipped(entry.sub(0,.441),2.694,1.839,3.351,3.806,slate,pale,l,.259)
 if(l){
  const R=rng(710)
  pots(f,-.439,.433,R,l,.734,0xdda157)
  pots(f,3.29,.583,R,l,.936,0xb44858)
  for(let j=0;j<5;j++)tuft(f,-3.71,.145,-.671-j*.771,.276,.494,leaf,R)
 }
}
function rise(q,l){
 const t=2.826,n=14,D=4.193,w=1.18
 q.box(0,t-.126,-.488,w,.235,1.113,bark,M.PLANK)
 for(let s of pair){
  const x=s*(w/2-.05)
  q.beam([x,t-.227,0],[x,.089,D],.237,.107,walnut,M.PLANK)
  q.beam([x,t+.929,0],[x,1.144,D],.078,.103,pale,M.PLANK)
  for(let j=0;j<=n;j++){
   const y=t+.365-(t-.169)*j/n
   const post=j===0||j===n
   q.box(x,y,D*j/n,post?.116:.038,1.101,post?.126:.038,ivory,M.PLANK)
  }
  q.box(x,t*.5,-.823,.163,t,.163,walnut,M.PLANK)
 }
 for(let j=0;j<n;j++){
  const z=(j+.5)*D/n,y=t-(t-.156)*(j+.5)/n
  q.box(0,y-.035,z,w+.051,.078,D/n+.042,0x96765c,M.PLANK)
  q.box(0,y-.124,z+(D/n-.07)*.5,w,.19,.066,tint(bark,.827),M.PLANK)
 }
 if(l)spindles(q,-.012,-.988,t,1.144,.948,ivory,l,false)
}
function carriage(b,r,l,nav){
 // Larger of the two outbuildings in height, with the ridge more than
 // six metres high above the hipped ends. A separate suite faces the Inn.
 const q=new Frame(b,560.205,315.554,pi+.0059)
 if(nav){
  nav.rect(q,3.947,-4.313,1.434,5.419,.091)
  nav.rect(q,4.861,-1.639,1.011,1.336,.088)
  return
 }
 const w=6.332,d=9.467
 skin(q,0,-d*.5,w,d,.014,2.789,greige,M.STUCCO)
 skin(q,0,-d*.5,w,d,2.779,4.45,pewter,M.SHAKE)
 ridgeHip(q.sub(0,.223),6.799,9.842,2.848,4.438,6.391,slate,pale,l)
 for(let s of pair){
  const f=q.sub(w/2*s,-d*.5,-s*h)
  course(f,0,.011,d,2.811,4.307,pewter,l,.163)
  molding(f,l,0,2.789,.012,d+.052,pale)
  for(let k of pair)f.box(k*(d*.5-.056),2.274,.034,.121,4.297,.111,pale,M.PLANK)
  if(s<0){
   for(let x of [-2.612,.071,2.826]){
    sash(f,x,3.682,.078,1.763,1.037,2,ivory,l,3)
    sash(f,x,1.834,.074,1.395,.657,2,ivory,l,1)
   }
  }else{
   rise(f.sub(-2.32,1.134,-h),l)
   f.box(-2.986,2.684,1.061,1.187,.239,2.143,walnut,M.PLANK)
   spindles(f,-3.501,2.043,2.827,1.018,.931,pale,l,false)
   spindles(f.sub(-3.551,1.025,h),0,0,2.821,2.042,.984,pale,l,false)
   const door=f.sub(-2.733,.073)
   skin(door,0,-.792,1.791,1.611,4.193,5.123,sage,M.SHAKE)
   profile(door,[[ -1.044,4.895],[0,5.606],[1.044,4.895]],2.118,slate,sage,pale,l,M.SHAKE,M.ROOF,.224)
   transomDoor(door,.012,2.817,0x774736,ivory,l,0)
   sconce(door,.751,4.423,.113,l)
   for(let x of [-.266,2.494])sash(f,x,3.63,.02,1.547,1.091,2,pale,l,1)
   sash(f,3.154,1.364,.042,1.118,.917,2,pale,l,-2)
  }
 }
 for(let x of [0,-2.952,2.958]){
  q.box(x,1.419,.061,.143,2.639,.132,pale,M.PLANK)
  q.box(x,.465,.091,.245,.637,.213,tint(sage,.813),M.STONE)
  sconce(q,x,2.194,.181,l)
 }
 for(let s of pair){
  const f=q.sub(0,s===1?0:-d,s===1?0:pi)
  molding(f,l,0,2.753,.012,w+.091,pale)
  dentils(f,l,0,4.089,.034,w,pale,.226)
  for(let k of pair)sash(f,k*1.396,3.482,.033,1.904,1.015,3,pale,l,-2)
  overheadPanels(q.sub(s*1.474,.023),l,2.43,2.204,0x897a66,true,4)
  downspout(f,3.044,.091,4.242,ivory,l,.178)
 }
 if(l){
  const f=q.sub(2.736,-.942)
  pots(f,.687,.291,rng(71123),l,.947,0xf3c178)
 }
}


function wheelStop(q,l,x,z){
 q.box(x,.205,z,.164,.153,1.713,0xa29683,M.AGGREGATE,31)
 if(l)for(let side of pair)q.pole(x,z+side*.681,.279,.017,.029,grate,M.METAL,.024,6)
}
function forestLot(b,r,l,nav){
 const q=new Frame(b)
 const f=q.sub(576.213,323.963,h-.0158)
 const hedge=q.sub(581.391,300.256,h)
 const panel=q.sub(570.313,293.49,pi+.242)
 if(nav){
  for(let c of turn)parkKip(nav,c)
  nav.rect(hedge,0,0,15.778,1.32,.069)
  nav.rect(q,568.068,301.564,1.326,18.764,.058)
  nav.rect(q,568.15,319.392,1.511,10.668,.047)
  nav.rect(panel,0,0,.867,.211,.04)
  return
 }
 // South end of the lot. Short, square service garage with a raised
 // gravel stop, corner rainwater leaders and storage against the end.
 skin(f,0,-2.881,5.971,5.71,.022,2.688,0xb4a387,M.STUCCO)
 f.box(0,2.631,-2.882,6.21,.174,6.073,0x725f49,M.METAL)
 f.flat(0,2.73,-2.881,6.062,5.899,0x736e64,M.GRAVEL)
 overheadPanels(f.sub(-.813,0),l,3.527,2.124,0x907d6b,false,5)
 boxDoor(f.sub(1.861,0,0,.136),l,0x544633)
 for(let s of pair){
  downspout(f,s*2.806,.018,2.563,bronze,l,.156)
  if(l&&s<0)sconce(f,1.814,2.347,.125,l)
  f.box(s*2.926,1.344,.099,.127,2.396,.24,0xb29d8a,M.STONE)
  const a=f.sub(s*2.989,-2.923,-s*h)
  for(let u of [-1.141,1.16]){
   a.front(u,1.949,.023,1.331,.434,grate)
   for(let j=0;j<4;j++)a.box(u,1.812+j*.083,.046,1.23,.045,.079,0x6e665a,M.METAL)
  }
 }
 q.flat(574.497,.141,300.542,13.046,17.44,asphalt,M.ROAD)
 q.flat(572.604,.137,316.778,8.051,23.749,0x62605b,M.ROAD)
 q.flat(575.71,.138,315.407,9.661,11.166,0x62615d,M.ROAD)
 q.flat(575.115,.138,328.159,13.07,2.126,0x716d65,M.ROAD)
 // Narrow turns at both entrances. The aisle does not extend across
 // the footpath paint or turn the planting strips into vehicle space.
 drive(q.sub(573.827,294.082,pi),4.258,2.625,0xaeaa9f)
 q.flat(570.418,.143,311.854,2.81,5.509,0x6e6562,M.ROAD)
 for(let j=0;j<7;j++){
  const z=293.401+j*2.819
  q.flat(578.114,.149,z,5.39,.077,linen)
  if(j<6)wheelStop(q,l,580.372,z+1.409)
 }
 for(let x of [568.749,571.739])q.flat(x,.149,311.925,.072,5.605,linen)
 q.box(570.313,.21,314.262,1.719,.134,.174,0x9b9383,M.CONCRETE,31)
 q.flat(573.883,.146,293.664,4.144,.109,linen)
 // Hedge forced around the crown of the date palm.
 border(hedge,l,15.832,1.72,2.54,bracken,0,7252,true)
 border(q.sub(568.084,301.573,h),l,19.035,1.617,2.629,leaf,0,7253,true)
 border(q.sub(568.121,319.417,h),l,11.416,1.823,2.171,fir,0,7254,true)
 border(q.sub(571.602,292.518),l,1.662,.833,.649,leaf,0xfff6cd,7255)
 border(q.sub(581.041,316.311,h),l,8.83,1.923,1.154,bracken,0,7256,true)
 panel.box(0,1.421,0,.845,.693,.113,0x5b473c,M.PLANK)
 panel.box(0,.967,0,.091,1.889,.135,0x705343,M.PLANK)
 panel.front(0,1.448,.064,.784,.598,pale)
 sign(panel,0,1.513,.068,.655,.167,'725  COWPER',0x58412e,'Narrow',620,2)
 sign(panel,0,1.313,.068,.568,.105,'PRIVATE',0x64392b,'Sans',640,3)
 if(l){
  const R=rng(72572)
  for(let j=0;j<11;j++)tuft(q,578.601+R()*1.791,.162,291.774+R()*.791,.382,R.b(.216,.623),leaf,R)
  q.box(578.713,.469,292.372,1.013,.716,.719,0x465348,M.METAL)
  q.box(578.714,.857,292.372,1.102,.093,.76,0x617162,M.METAL)
  for(let s of pair)q.pole(578.72+.311*s,292.378,.162,.127,.127,0x4a3f35,M.CONCRETE,.127,7)
  cart(q.sub(580.19,319.527,h+.11),l,0x355451)
  cart(q.sub(579.576,319.358,h-.137),l,0x34485d)
 }
}

function return734(b,r,l,nav){
 const f=new Frame(b,632.461,361.386,.0102)
 if(nav){
  for(let car of behind)parkKip(nav,car)
  for(let z of [-2.568,2.569])nav.rect(f,2.797,z,.19,.178,.063)
  nav.rect(f,-3.424,.019,.168,11.34,.051)
  return
 }
 f.flat(.298,.141,0,7.989,11.011,0x736e64,M.ROAD)
 f.flat(4.829,.137,.421,4.071,11.479,0x6f6a64,M.ROAD)
 f.flat(6.238,.136,4.268,5.13,3.111,0x847f78,M.ROAD)
 f.box(-2.88,1.288,0,.361,2.452,11.012,0xb8a992,M.STUCCO)
 f.box(-3.154,1.411,0,.153,2.612,11.116,0xb7a98f,M.STUCCO)
 for(let s of pair){
  f.box(0,1.291,s*5.287,6.111,2.417,.512,0xb7a991,M.STUCCO)
  f.box(0,2.478,s*5.427,6.349,.482,.305,0xae9b84,M.PLANK)
  f.box(2.815,1.348,s*2.573,.179,2.487,.181,0x6a5b49,M.PLANK)
  f.box(2.815,2.321,s*2.575,.313,.368,.271,0x8e7d63,M.PLANK)
  f.box(2.815,.277,s*2.575,.297,.327,.334,stone,M.STONE)
  f.box(2.815,2.116,s*2.575,.228,.189,.21,0xa49786,M.METAL)
 }
 f.box(-.02,2.542,0,6.429,.131,11.417,0x8c8173,M.METAL)
 f.box(2.965,2.404,0,.278,.288,11.351,0xa89683,M.PLANK)
 f.box(3.16,2.543,0,.224,.318,11.621,0xe5d8c6,M.PLANK)
 f.flat(0,2.618,0,6.174,11.102,0x978d80,M.GRAVEL)
 for(let j=0;j<4;j++){
  const z=(j-1.5)*2.611
  f.box(-2.422,1.733,z,.462,.971,2.384,0x77634b,M.PLANK)
  for(let s of pair){
   f.box(-2.163,1.766,z+s*.592,.062,.914,1.125,0xbba996,M.PLANK)
   if(l)f.box(-2.103,1.679,z+s*.133,.073,.092,.031,grate,M.METAL)
  }
  wheelStop(f,l,-2.046,z)
  f.flat(.758,.148,z+1.31,5.554,.063,pale)
  f.box(.283,2.386,z,.212,.082,1.036,0xffeab1,M.GLOW)
  f.box(.281,2.432,z,.243,.066,1.093,0x757061,M.METAL)
 }
 if(l)for(let j=0;j<15;j++)f.box(-.181,2.426,j*.721-5.041,5.97,.124,.068,0xc4b5a0,M.PLANK)
 const hedge=f.sub(3.991,-5.387)
 border(hedge,l,1.937,.731,1.783,leaf,0,7344,true)
 cart(f.sub(4.731,5.381,h),l,0x304733)
}

export const guestApts={55864:loft,55863:carriage,55840:forestLot,55855:return734}

