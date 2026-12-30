// Lincoln near Waverley. The broad porch of the one-storey bungalow
// ends under a low gable between taller pavilions. Across the road the
// brown shingle house has a long west veranda and projecting upper bow.
import {M,pi,cos,sin,hypot,atan2,tint,round} from './palette.js'
import {up} from './mesh.js'
import {sash,skirt} from './carpentry.js'
import {doorLight,dividedLight as light,squarePost,wood,fascia} from './porchFrame.js'
import {chimney} from './eastHomeParts.js'
import {hipped,downspout,sconce,course} from './woodwork.js'
import {bush,pots,tuft} from './garden.js'
import {chair} from './recess.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'

const bay=0x465e34,cedar=0x907963,mahogany=0x723e30,tan=0xb49373,coal=0x423a35
const chestnut=0x683f2d,trim=0x573e30,gravel=0xb9aa91,linen=0xc6bfad,slate=0x524c4b
const spruce=0x416057,moss=0x556931,ochre=0xf6ce74,clay=0xa35e45
export const pavilions={
 50646:{color:cedar,side:M.SHAKE,trim,shingles:0x7f5949,casing:mahogany,
  base:.805,ceiling:3.092,inset:[-3.28,3.28,2.537],sill:trim,deck:0x78503a,skirt:0x6f5544,
  step:[.372,2.477,5,.324],treads:0x815940,stepMaterial:M.PLANK,rail:'iron',railColor:coal,
  sideLights:{10:false,14:false},curved:true,detail:pavilion},
 64585:{color:0x714d3a,side:M.SHAKE,trim,shingles:0x604b46,casing:linen,
  base:1.168,ceiling:3.824,inset:[-6.537,6.537,2.603],sill:trim,skirt:0x623e2b,
  deck:0x85513c,step:[4.318,2.588,6,.338],rail:'iron',railColor:coal,treads:0x795341,
  streetDrive:false,court:[-12.418,16.568,18.632,-.63],sideLights:{12:false},
  walk:gravel,detail:veranda},
 50707:{color:0x655b50,side:M.SHAKE,trim:coal,shingles:0x826b55,casing:spruce,
  base:.941,ceiling:3.502,inset:[-4.296,4.296,1.927],sill:trim,deck:0x8f624c,
  step:[-1.617,2.383,5,.306],treads:0xdf9f79,stepMaterial:M.BRICK,
  sideLights:{4:false},curved:true,detail:hip}
}

// The canopy centres were classified as broadleaf trees on the private
// lots. The straight shadows and arching leaves are visible in plan.
// Keep the city inventory and its curbside trunks untouched.
export function lincolnPalms(data){
 if(!data.t)return
 for(const [x,z,height,radius,diameter] of [
  [276.5,858,17.16,4.497,.887],[291.75,832.75,9.95,3.66,.819],[297.5,833,10,3.956,.837]
 ]){
  const t=data.t.find(p=>p[0]===x&&p[1]===z&&(p[6]===0||p[6]===3))
  if(!t)continue
  t[2]=7;t[3]=height;t[4]=radius;t[5]=diameter
  t[8]=[7,3,-1,6,5,2,1]
  t[9]='Phoenix'
 }
}

// A sequence of smooth turns under the palms. Use path length for
// the aggregate texture, so the grain carries across the brick bands.
function gardenWalk(f,l,points,w,c,bands=false){
 if(!l)return
 let length=0,prev
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],[u,v]=points[j],n=round(hypot(u-a,v-b)/.28)
  for(let i=j===1?0:1;i<=n;i++){
   const t=i/n,x=a+(u-a)*t*t*(3-2*t),z=b+(v-b)*t
   const angle=atan2(6*t*(1-t)*(u-a),v-b)
   const pt=s=>f.p(x+s*.5*w*cos(angle),.144,z-s*.5*w*sin(angle))
   const L=pt(-1),R=pt(1)
   if(prev){
    let d=length+hypot(x-prev.x,z-prev.z)
    f.b.quad(prev.R,prev.L,L,R,c,M.CONCRETE,up,[0,length/1.87,w/1.87,d/1.87])
    if(bands&&l===2&&i===n&&j<points.length-1){
     f.flat(x,.148,z,w,.134,clay,M.BRICKWALK)
     for(let k=1;k<10;k++)f.flat(x+w*(k*.1-.5),.15,z,.012,.136,linen,M.CONCRETE)
    }
    length=d
   }
   prev={x,z,L,R}
  }
 }
}

function transom(f,l,x,y,w,h,c){
 light(f,x,y,w,h,1,0,c,l)
 if(!l)return
 const top=y+h/2-.068
 wood(f,x,top-.318,.129,w,.081,.061,c)
 if(l===2){
  for(let i=-4;i<=4;i++){
   const u=x+i*(w-.14)/9
   wood(f,u,top-.157,.131,.021,.29,.037,c)
   f.disk(u,top-.061,.156,.042,.036,i%2?ochre:linen,M.GLASS,7)
  }
 }
}

function pavilion({f,rear},o,l,nav,r){
 const B=o.base
 clipped(f,l,nav,[[2.03,1.471,8.201,1.469,1.846,.993],[8.177,1.456,12.167,-.751,1.715,1.013],
  [-8.774,.731,-1.545,.669,1.516,.882],[-7.566,9.851,-3.501,6.284,1.444,1.202]],bay)
 if(nav)return
 gardenWalk(f,l,[[.372,1.633],[.372,3.494],[2.836,10.71],[3.166,18.401]],1.886,gravel)
 doorLight(rear,.372,B,0x613828,trim,l,4)
 for(const s of [-1,1]){
  light(rear,.347+1.823*s,2.044,1.162,1.263,1,2,mahogany,l)
  const q=f.sub(s>0?6.381:-5.064,s>0?-2.495:-2.768)
  transom(q,l,-.082,2.17,s>0?1.976:1.858,1.542,mahogany)
  const front=s>0?1.793:-1.05
  for(const x of [front,s*3.053]){
   f.box(x,.893,-.147,.395,1.756,.457,cedar,M.SHAKE)
   wood(f,x,1.724,-.147,.506,.091,.519,trim)
   squarePost(f,x,-.148,1.74,2.922,.192,trim,l)
  }
  const w=s>0?1.231:1.989
  f.box((front+s*3.05)/2,.814,-.13,w,1.633,.239,cedar,M.SHAKE)
  wood(f,(front+s*3.05)/2,1.672,-.114,w,.088,.362,trim)
  const u=.46+s*(s>0?3.186:4.004)
  f.beam([.46,4.427,.387],[u,3.041,.387],.134,.145,trim,M.PLANK)
  if(l)for(let i=0;i<6;i++){
   const x=(i-2.5)*(s>0?.931:.535),h=s>0?3.594:3.765
   wood(q,x,h,.279,.099,.14,.807,tan)
   q.beam([x,h-.445,.026],[x,h,.463],.078,.081,trim,M.PLANK)
  }
 }
 if(!l)return
 sconce(rear,1.195,2.563,.05,l)
 for(let i=0;i<5;i++)wood(f,.464,3.569+.078*i,.061,.675-i*.071,.041,.091,trim)
 chimney(f.sub(5.1,-6.32),l,.559,.902,4.72,6.856,0xb5a38d)
 downspout(f,3.099,.053,3.099,trim,l,.436)
 pots(f,-1.728,-.692,r,l,.636,0xecb271,B)
 for(let [x,z,h,w] of [[-1.23,5.336,1.66,1.371],[4.72,5.138,2.608,1.892],
   [-4.52,13.624,2.134,1.476],[-3.334,11.766,2.883,1.776],[-.754,5.725,.584,.479],
   [-1.834,8.323,.806,.969],[-7.833,15.894,1.967,1.129],[6.527,13.259,1.071,1.791]]){
  bush(f,x,.147,z,w,h,tint(bay,r.b(.875,1.156)),r,l,h<1.24?0xf2d2b1:0)
 }
 if(l===2)for(let i=0;i<15;i++)tuft(f,r.b(-.934,.52),.129,r.b(10.911,12.541),.643,.515,r.pick([moss,bay]),r)
}

// The central light is on the axis of the cross gable. The flanking
// lights splay progressively around the curve, as do both wood rails.
function bow(q,o,l){
 const x=6.808,y=6.029,R=4.327,side=2.302
 const z=u=>Math.sqrt(R*R-u*u)-Math.sqrt(R*R-side*side)
 for(let i=0;i<5;i++){
  const a=side*(i/2.5-1),b=a+side/2.5
  const f=q.sub(x+(a+b)/2,(z(a)+z(b))/2,atan2(z(b)-z(a),b-a))
  const w=hypot(b-a,z(b)-z(a))
  f.front(0,y,.01,w,2.115,trim,M.SHAKE)
  sash(f,0,y,.031,w-.099,1.782,1,linen,l,3)
  for(const s of [-1,1]){
   f.box(0,y+1.259*s,-.636,w+.079,.486,1.319,o.color,M.SHAKE)
   wood(f,0,y+1.016*s,.097,w+.078,.063,.192,tan)
   wood(f,0,y+1.522*s,.112,w+.067,.142,.248,trim)
   if(l)for(let j=0;j<6;j++)wood(f,w*((j+.5)/6-.5),y+1.286*s,.129,.026,.379,.024,tan)
  }
 }
 skirt(q,x,5.186,7.62,.934,-.31,.402,slate,trim,l)
 light(q,x,8.63,1.953,.954,2,1,linen,l,.018)
 if(!l)return
 for(let s of [-1,1]){
  q.beam([x,10.591,.031],[x+4.269*s,7.593,.031],.143,.223,trim,M.PLANK)
  q.beam([x,10.541,.227],[x+4.289*s,7.558,.227],.086,.455,tan,M.PLANK)
  for(let t of [.873,1.624,2.36,3.112]){
   wood(q,x+s*t,10.39-.71*t,.205,.074,.141,.546,tan)
  }
  wood(q,x+s*2.451,4.382,.032,.157,.367,.536,trim)
 }
}

function veranda({f,rear},o,l,nav,r){
 const B=o.base
 clipped(f,l,nav,[[-12.321,17.055,2.348,17.013,1.399,1.067],
  [6.242,17.053,11.974,16.938,1.272,1.079],[11.983,16.947,15.317,14.616,1.216,.98],
  [15.313,14.687,15.343,1.554,1.514,.968],
  [-7.431,7.494,-8.236,13.676,1.045,.913]],0x54713a)
 if(nav)return
 doorLight(rear,4.318,B,chestnut,tan,l,4)
 light(rear,.079,2.532,2.474,1.645,2,1,linen,l)
 light(rear,-4.186,2.471,2.017,1.447,1,3,linen,l)
 const wing=f.sub(0,-2.188)
 light(wing,9.253,2.476,3.447,1.878,3,3,linen,l)
 light(wing,12.563,2.477,1.228,1.78,1,2,linen,l)
 const upper=f.sub(0,-2.251)
 // Deep eaves cast shade over the pairs of lights. The gable cuts
 // through the two edges and leaves the brackets visible from below.
 for(let [x,w] of [[-1.006,7.67],[12.85,4.623]]){
  skirt(upper,x,w,7.367,.674,-.943,.77,slate,trim,l)
  wood(upper,x,7.253,.251,w,.117,.831,chestnut)
  if(l){
   const n=round(w/.93)
   for(let j=0;j<n;j++)wood(upper,x+w*((j+.5)/n-.5),7.19,.263,.102,.129,.89,tan)
   for(let s of [-1,1]){
    const u=x+s*(w/2-.344)
    upper.beam([u,6.742,.032],[u,7.189,.574],.103,.097,trim,M.PLANK)
   }
  }
 }
 skirt(upper,-5.981,3.97,6.151,.011,-2.167,.998,slate,trim,l)
 light(upper,-1.362,5.962,1.968,1.644,2,3,linen,l)
 light(upper,12.752,5.953,1.111,1.578,1,3,linen,l)
 bow(upper,o,l)
 light(f.sub(0,-3.589),-5.967,5.417,1.996,.764,3,0,trim,l)
 fascia(f,0,13.698,3.887,chestnut,l)
 for(let x of [-6.29,-3.214,-.25,2.802,5.897]){
  squarePost(f,x,-.092,B,3.775,.163,trim,l)
  if(l){
   for(let s of [-1,1]){
    if(x*s>5.452)continue
    f.beam([x,3.144,-.139],[x+s*.578,3.708,-.137],.104,.149,tan,M.PLANK)
   }
   f.beam([x,3.144,-.153],[x,3.654,-.752],.106,.145,tan,M.PLANK)
  }
 }
 for(let [x,w] of [[-1.984,9.354],[6.208,.721]]){
  f.box(x,.956,.035,w,1.881,.243,o.color,M.SHAKE)
  wood(f,x,1.972,.035,w+.041,.108,.336,trim)
  if(l===2)course(f,x,.153,w,.121,1.91,chestnut,l)
 }
 if(!l)return
 for(let j=0;j<15;j++)wood(f,(j-7)*.914,3.668,.114,.086,.136,.757,tan)
 sconce(rear,3.347,2.964,.052,l)
 downspout(f,6.328,.084,3.872,trim,l,.3)
 chimney(f.sub(-3.116,-8.031),l,.931,1.164,8.244,10.432,0x945842)
 for(let s of [-1,1])chair(f.sub(-3.596+1.006*s,-1.216,-s*.4,B+.015),tan,l,r)
 pots(f,2.475,.355,r,l,.747,0xecd397)
 for(let i=0;i<9;i++)bush(f,-6.878+i*1.033,.141,r.b(.477,1.344),r.b(.528,.913),r.b(.521,1.03),bay,r,l,i%3?0:0xe19961)
 ivy(wing,12.969,.57,5.19,l,r)
 for(let [x,z] of [[11.226,2.824],[12.79,3.547],[12.865,1.184],[13.351,5.534],[.54,16.78],[6.588,16.489]]){
  bush(f,x,.141,z,1.244,r.b(1.435,2.586),r.pick([bay,moss]),r,l,0xf2deb1)
 }
}

function hip({f,rear},o,l,nav,r){
 const B=o.base
 if(nav){
  nav.rect(f,-1.623,.896,3.446,1.584)
  return
 }
 gardenWalk(f,l,[[-1.617,1.545],[-.429,4.312],[-1.14,6.902],[-1.21,9.55]],1.297,0xc6b6a1,true)
 gardenWalk(f,l,[[-8.461,-2.329],[-8.627,1.18],[-7.749,3.034],[-7.327,9.531]],.989,0xbcae95,true)
 doorLight(rear,-1.617,B,mahogany,coal,l,1)
 light(rear,.492,2.213,1.173,1.611,1,1,spruce,l)
 const room=f.sub(-6.007,-1.372)
 transom(room,l,0,2.289,1.692,2.045,spruce)
 if(l){
  room.front(0,2.064,.152,1.485,1.343,0xece5d6,M.FABRIC)
  wood(room,0,1.401,.164,1.488,.033,.036,tan)
 }
 // The projecting left pair has a tiny flared ledge on exposed tails.
 const upper=f.sub(0,-1.768)
 upper.box(-5.181,5.174,.217,5.413,2.644,1.089,o.color,M.SHAKE)
 light(upper,-5.181,5.23,1.712,1.877,2,1,spruce,l,.766)
 light(upper,-.081,5.017,1.504,1.439,1,1,spruce,l)
 const flank=upper.sub(-7.888,-.531,pi*.5)
 light(flank,-1.66,5.17,1.062,1.365,1,1,spruce,l)
 hipped(upper.sub(-5.186,-1.599),6.516,5.85,6.479,8.089,o.shingles,coal,l,.427)
 skirt(upper,-5.094,2.791,4.047,1.225,.695,.117,slate,spruce,l)
 skirt(upper,.112,5.627,6.072,.644,-.932,.938,o.shingles,coal,l)
 wood(upper,.114,5.944,.22,5.592,.094,.817,coal)
 // The verandah roof overhangs the three tapered piers.
 hipped(f.sub(0,-1.447),9.425,4.114,3.531,4.039,o.shingles,coal,l,.351)
 fascia(f,0,9.183,3.508,coal,l)
 for(let [x,w] of [[-3.452,1.707],[1.949,4.588]]){
  f.box(x,.827,.043,w,1.633,.326,o.color,M.SHAKE)
  wood(f,x,1.673,.059,w+.096,.093,.429,coal)
 }
 for(let x of [-3.653,.409,3.927]){
  f.box(x,.878,.018,.624,1.734,.568,o.color,M.SHAKE)
  wood(f,x,1.799,.016,.701,.124,.657,coal)
  squarePost(f,x,0,1.849,3.472,.316,coal,l)
 }
 for(let s of [-1,1]){
  const x=-1.62+s*1.436
  f.box(x,.461,.775,.458,.912,1.688,o.color,M.SHAKE)
  wood(f,x,.957,.785,.506,.104,1.792,coal)
 }
 if(!l)return
 sconce(rear,-2.714,2.619,.037,l)
 for(let i=-1;i<=1;i++)wood(upper,-5.091+i*1.104,3.927,.868,.114,.145,.829,spruce)
 for(let i=0;i<7;i++)wood(upper,-2.086+i*.774,5.867,.264,.092,.123,.806,trim)
 chimney(f.sub(-1.836,-6.771),l,.572,.759,7.281,9.556,0xaf997d)
 downspout(f,-3.992,.149,3.497,spruce,l)
 pots(f,.544,.687,r,l,.945,0xeac485)
 for(let [x,z,h,w]of [[-6.77,.201,1.483,.661],[-5.316,.591,1.791,.977],
   [-4.163,1.443,.822,.972],[-3.697,1.834,.459,.745],[.34,1.737,.74,.921],
   [2.116,2.178,1.355,1.187],[3.41,2.588,1.034,1.28],[4.227,.916,1.916,.974]]){
  bush(f,x,.137,z,w,h,tint(x<0?moss:bay,r.b(.762,1.164)),r,l,x>3?0xdfb665:0)
  if(l===2)tuft(f,x+.186,.117,z+.571,.578,.377,bay,r)
 }
}
