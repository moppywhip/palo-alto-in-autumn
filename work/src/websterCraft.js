// The first two roof ridges south of Hamilton run into a pair
// of dormers on the Webster side. Their glazing is quite different.
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {hipped,course,downspout} from './woodwork.js'
import {half,pair,white,pale,iron,porch,steps} from './websterPorches.js'
import {plant621,plant601,plant611} from './websterYards.js'

const linen=0xe8d6b1,butter=0xefdcb1,sand=0xb7a98d,cream=0xf5e8cb
const grey=0x686258,pebble=0x988e7d,mist=0x87938f,stone=0x544d44

function stack(f,x,z,y,brick,l){
 const q=f.sub(x,z)
 q.box(0,y-.773,0,.504,1.773,.397,brick,M.BRICK)
 if(!l)return
 q.box(0,y+.048,0,.577,.148,.453,tint(brick,1.065),M.BRICK)
 q.box(0,y+.158,0,.529,.083,.419,pebble,M.STONE)
 q.box(0,y+.212,0,.437,.117,.351,stone,M.METAL)
 q.box(0,y+.278,0,.49,.039,.409,iron,M.METAL)
}
function basement(q,x,z,l){
 if(!l)return
 q.box(x,.473,z+.016,.831,.359,.059,pebble,M.STUCCO)
 q.front(x,.467,z+.052,.751,.292,iron,M.METAL)
 if(l===2)for(let i=0;i<6;i++)q.box(x,.342+i*.049,z+.074,.74,.017,.043,0x8e8474,M.METAL,31)
}
function post(q,x,y,z,c,l){
 q.box(x,1.939,z,.343,3.648,.342,c,M.CLAP)
 q.box(x,.594,z,.391,.936,.399,sand,M.STUCCO)
 if(!l)return
 for(let [Y,w,h] of [[y,.466,.095],[y+.092,.416,.058],[3.49,.376,.068],[3.578,.417,.093],[3.667,.46,.067]])q.box(x,Y,z,w,h,w,cream,M.PLANK)
 q.front(x,2.287,z+.18,.209,2.096,tint(c,.885),M.PLANK)
 q.front(x,2.284,z+.192,.16,2.027,tint(c,.972),M.PLANK)
}
function salon(f,l){
 const q=f.sub(.01,.041)
 for(let t of [-1,0,1]){
  const x=t*.983,w=t?.5:1.337
  q.front(x,2.495,.015,w,1.593,mist,M.WINDOW)
  q.box(x,2.495,.038,w+.162,1.789,.081,cream,M.PLANK,30)
  for(let s of pair){
   q.box(x+w*.5*s,2.49,.084,.074,1.643,.058,white,M.PLANK)
   q.box(x,2.495+s*.787,.08,w,.067,.066,white,M.PLANK)
  }
  if(!l)continue
  q.box(x,2.967,.098,w,.041,.091,white,M.PLANK)
  if(t)q.box(x,2.563,.101,w,.047,.066,pale,M.PLANK)
 }
 q.box(0,3.382,.091,2.721,.109,.116,cream,M.PLANK)
 q.box(0,1.637,.086,2.78,.113,.234,cream,M.PLANK)
 if(l===2)for(let s of pair)q.box(.681*s,2.464,.133,.119,1.595,.037,white,M.PLANK)
}
function dormer621(f,l){
 const q=f.sub(0,-1.074)
 q.box(0,5.165,-1.411,2.82,.976,2.873,linen,M.CLAP)
 for(let i=-1;i<=1;i++)sash(q,i*.708,5.192,.046,.552,.493,1,stone,l,0,mist,false)
 hipped(q.sub(0,-1.386),3.26,3.343,5.772,6.251,grey,cream,l,.149)
 q.box(0,4.713,.072,3.023,.084,.132,cream,M.PLANK)
 if(!l)return
 for(let s of pair){
  q.box(s*1.352,5.173,.078,.102,.936,.107,cream,M.PLANK)
  q.box(s*1.265,4.784,.108,.155,.119,.106,sand,M.STONE)
 }
}
export function duplex621(b,l){
 const f=new Frame(b,700.572,188.626,half)
 f.box(0,2.451,-9.493,10.922,2.907,16.328,linen,M.CLAP)
 f.box(0,.549,-9.494,10.914,.959,16.334,sand,M.STUCCO)
 // Only the front room is flush with the eaves. Leave both recesses open.
 f.box(.031,2.423,-.694,4.146,2.842,1.388,butter,M.CLAP,29)
 f.box(.031,.559,-.692,4.184,.98,1.41,sand,M.STUCCO,29)
 f.box(.03,1.053,-.674,4.25,.075,1.457,cream,M.PLANK)
 f.box(0,3.724,-.169,10.979,.281,.351,linen,M.PLANK)
 f.box(0,3.858,-.152,11.057,.099,.448,cream,M.PLANK)
 hipped(f.sub(-.34,-8.736),11.918,18.899,3.84,7.218,grey,cream,l,.435)
 // South half of the street elevation projects into a lower cross hip.
 const wing=f.sub(3.981,-5.284)
 wing.box(1.107,2.424,-.155,3.358,2.801,7.73,linen,M.CLAP,21)
 wing.box(1.147,.55,-.201,3.279,.958,7.798,sand,M.STUCCO,21)
 hipped(wing,6.49,9.525,3.81,5.966,grey,cream,l,.355)
 const south=wing.sub(2.786,-.155,-half)
 for(let x of [-2.547,.005,2.362]){
  sash(south,x,2.529,.021,1.429,1.502,2,cream,l,1)
  basement(south,x,.008,l)
 }
 dormer621(f,l)
 stack(f,-1.097,-4.706,6.713,0x96624c,l)
 // The higher rear rooms interrupt the back of the hip, above both sides.
 const loft=f.sub(-3.081,-10.174)
 loft.box(0,5.071,0,4.505,2.709,5.823,linen,M.CLAP)
 loft.box(0,6.501,.027,5.029,.215,6.285,cream,M.PLANK)
 hipped(loft,5.13,6.33,6.602,6.946,pebble,cream,0)
 if(l){
  loft.box(0,6.609,.018,5.183,.054,6.379,0x7d7360,M.METAL)
  course(f,.029,0,4.134,1.129,3.588,butter,l,.126)
 }
 salon(f,l)
 for(let s of pair){
  const left=s<0,k=left?'left':'right',x=steps[k][1]-188.626
  post(f,s*5.193,1.109,-.095,linen,l)
  porch(b,l,k,0xc8ad8e,cream,iron,left?0x574638:0x70523d,left?'621':'')
  if(l){
   const door=f.sub(x,-1.329)
   for(let side of pair){
    sash(door,.956*side,2.332,.012,.321,1.674,1,cream,l,1,0xafaba2)
    // Tall glazed security leaf in the north entrance.
    if(left){
     door.box(.419*side,2.169,.249,.057,2.101,.04,iron,M.METAL)
     door.box(.145*side,2.175,.241,.018,2.089,.022,iron,M.METAL)
    }
   }
   if(left)for(let i=0;i<6;i++)door.box(0,1.141+.407*i,.237,.884,.023,.039,iron,M.METAL)
   f.box(s*2.055,2.393,.06,.102,2.597,.124,linen,M.PLANK)
   f.box(s*4.463,.619,-.659,1.303,.994,1.353,sand,M.STUCCO)
   f.box(s*4.455,1.127,-.662,1.335,.078,1.378,0xb19a80,M.STONE)
   f.box(s*4.658,1.36,-.057,.869,.464,.161,butter,M.CLAP)
   f.box(s*4.653,1.605,-.054,.959,.062,.215,cream,M.PLANK)
  }
  const wall=f.sub(5.461*s,-8.849,-s*half)
  for(let [z,w,t] of [[2.84,1.39,2],[5.61,1.17,1],[8.668,1.819,2],[12.446,.819,1],[14.981,1.441,2]]){
   if(s>0&&z<9.31)continue
   sash(wall,(z-8.849)*s,2.476,.015,w,1.416,t,cream,l,1,mist)
  }
  for(let u of [-5.46,1.42,5.344])basement(wall,u,0,l)
  if(l)course(wall,0,0,14.727,1.066,3.579,linen,l,.135)
  for(let i of [-1,1])sash(loft.sub(s*2.253,0,-s*half),i*.939,5.217,.021,1.355,1.567,2,cream,l)
  sash(f.sub(0,-17.657,pi),s*3.263,2.421,.011,2.133,1.451,2,cream,l)
  downspout(f,5.112*s,.094,3.89,cream,l,.547)
 }
 plant621(f,l)
}

function shutter(f,x,y,z,w,h,c,l){
 if(!l)return
 for(let s of pair){
  const q=f.sub(x+s*(w*.5+.298),z,0,y)
  q.box(0,0,.065,.439,h+.112,.077,c,M.PLANK)
  if(l!==2)continue
  for(let k of pair){
   q.box(.194*k,0,.11,.046,h+.085,.03,white,M.PLANK)
   q.box(0,.448*k*h,.111,.393,.054,.033,white,M.PLANK)
   q.box(0,h*.26*k,.117,.338,h*.404,.022,pale,M.PLANK)
   for(let i=0;i<8;i++)q.box(0,k*(.089+i*.052)*h,.139,.332,.014,.031,white,M.PLANK,33)
  }
 }
}

export function corner601(b,l){
 const q=new Frame(b,705.82,152.063,pi)
 const body=0xb5b29b,trim=0xf0ede1,c=0x908874
 // The front room under the shutters, hall set back from Hamilton
 // and a short return toward the middle of the block.
 q.box(-.267,2.491,-6.346,18.242,3.013,8.19,body,M.CLAP)
 q.box(-.266,.562,-6.339,18.262,.949,8.192,c,M.STUCCO)
 q.box(2.914,2.511,-5.211,14.544,2.989,10.422,body,M.CLAP,15)
 q.box(2.916,.568,-5.213,14.528,.923,10.424,c,M.STUCCO,15)
 q.box(-8.682,2.501,-3.173,3.008,2.976,6.346,body,M.CLAP,15)
 q.box(-8.658,.561,-3.183,3.044,.917,6.328,c,M.STUCCO,15)
 q.box(1.435,2.466,-11.657,8.932,2.913,2.629,body,M.CLAP,14)
 q.box(1.445,.563,-11.615,8.912,.967,2.673,c,M.STUCCO,14)
 const west=new Frame(b,695.634,157.284,half)
 const roof=0x908872
 hipped(west.sub(0,-9.474),11.261,20.07,4.075,6.734,roof,trim,l,.283)
 hipped(q.sub(1.429,-9.503),9.721,7.784,4.043,6.105,roof,trim,l,.21)
 hipped(q.sub(-7.061,-3.331),7.103,7.204,4.012,5.761,roof,trim,l,.259)
 stack(west,.119,-4.771,7.051,0xa3634d,l)
 stack(west,-2.32,-14.211,6.376,0xa36952,l)
 const vent=west.sub(.01,-1.13)
 vent.box(0,5.093,-1.223,2.376,.927,2.508,trim,M.CLAP)
 hipped(vent.sub(0,-1.061),3.164,2.964,5.612,6.216,roof,pale,l,.246)
 for(const s of pair){
  // Two pairs of double hung windows, with four panel shutters.
  const x=s*2.396
  sash(west,x,2.462,.034,2.375,1.614,2,trim,l,1,0x9a9686)
  shutter(west,x,2.462,.036,2.375,1.616,white,l)
  basement(west,x-.528,.006,l)
  downspout(west,5.064*s,.039,4.052,pale,l,.478)
  sash(vent,s*.521,5.14,.042,.821,.541,1,trim,l,-3,mist,false)
  if(l){
   vent.box(1.122*s,5.127,.079,.126,.877,.127,white,M.PLANK)
   west.box(5.153*s,2.404,.033,.158,2.943,.135,trim,M.PLANK)
  }
 }
 west.box(0,1.052,.071,10.536,.119,.196,pale,M.PLANK)
 west.box(0,3.821,.034,10.562,.181,.141,trim,M.PLANK)
 if(l)course(west,0,0,10.351,1.136,3.718,body,l,.113,.012)
 // A shallow, canted bay faces Hamilton.
 const bay=q.sub(2.472,.573)
 bay.box(0,2.374,-.313,2.013,2.813,.626,body,M.CLAP,1)
 bay.box(0,.546,-.31,2.02,.909,.621,c,M.STUCCO,1)
 sash(bay,0,2.454,.016,1.737,1.628,1,trim,l)
 for(const s of pair){
  const w=bay.sub(1.349*s,-.287,-.705*s)
  w.front(0,2.457,0,.919,2.944,body,M.CLAP)
  w.front(0,.544,0,.92,.89,c,M.STUCCO)
  sash(w,0,2.455,.021,.687,1.611,1,trim,l)
  if(l){
   w.box(0,1.006,.017,.983,.095,.127,trim,M.PLANK)
   w.box(0,3.695,.021,.965,.201,.176,pale,M.PLANK)
  }
 }
 bay.box(0,1.011,.031,2.076,.115,.128,trim,M.PLANK)
 bay.box(0,3.706,-.173,2.205,.209,.506,trim,M.PLANK)
 bay.box(0,3.848,-.325,3.438,.109,.81,pale,M.PLANK)
 bay.box(0,3.927,-.356,3.511,.067,.979,roof,M.ROOF)
 for(let x of [8.219,-.815,-3.092,-8.561]){
  sash(q,x,2.483,.023,1.226,1.523,1,trim,l)
  basement(q,x,.006,l)
 }
 q.box(2.942,1.043,.031,14.482,.118,.149,pale,M.PLANK)
 q.box(-8.697,1.039,.031,2.915,.118,.153,pale,M.PLANK)
 for(let x of [-4.278,-7.301])post(q,x,1.062,-.09,body,l)
 porch(b,l,'north',0xa29580,trim,iron,0x60503f)
 if(l){
  for(let x of [-9.93,-4.19,9.861])downspout(q,x,.057,3.971,pale,l,.504)
  for(let x of [-1.468,1.439,4.249])sash(q.sub(x,-12.971,pi),0,2.497,.01,1.412,1.63,2,trim,l)
  for(let x of [-3.471,-1.14,2.342,4.163]){
   const rear=x<1.039?-20.372:-19.574
   sash(west.sub(x,rear,pi),0,2.44,.034,1.302,1.599,2,trim,l)
  }
 }
 plant601(west,l)
}

export function blue611(b,l){
 const f=new Frame(b,697.792,173.11,half)
 const body=0xe6dece,toast=0xc1af94,roof=0x9b917f,slab=0xbeb3a3
 f.box(0,2.512,-9.155,10.907,2.87,15.354,body,M.STUCCO)
 f.box(0,.607,-9.147,10.911,1.064,15.37,toast,M.STUCCO)
 // The path runs into the inset between two cheek walls.
 for(let s of pair){
  f.box(s*3.54,2.507,-.744,3.824,2.878,1.491,body,M.STUCCO,13)
  f.box(s*3.537,.599,-.739,3.838,1.052,1.517,toast,M.STUCCO,13)
  f.box(s*3.541,1.106,-.72,3.928,.134,1.552,cream,M.PLANK)
  const x=s*3.536
  sash(f,x,2.468,.026,2.25,1.733,2,white,l,3,mist)
  basement(f,x+.417,.019,l)
  if(l){
   f.box(s*1.391,2.353,-.032,.388,2.891,.413,white,M.PLANK)
   f.box(s*1.39,.648,-.073,.524,1.147,.581,toast,M.STUCCO)
   f.box(s*1.39,1.22,-.042,.581,.094,.592,pale,M.STONE)
   f.box(s*1.391,3.451,-.028,.52,.163,.566,pale,M.PLANK)
   f.box(s*1.391,3.581,-.022,.593,.119,.605,white,M.PLANK)
   sash(f,x*.26,2.39,-1.463,.334,1.953,1,white,l,-2)
   f.box(s*1.099,.645,.727,.441,1.002,1.651,toast,M.STUCCO)
   f.box(s*1.102,1.163,.728,.482,.078,1.681,white,M.STONE)
  }
  downspout(f,5.322*s,.077,3.874,pale,l,.55)
  const w=f.sub(s*5.4535,-8.271,-s*half)
  for(let [i,d]of [[-6.99,1.129],[-4.327,1.741],[-1.418,1.437],[3.773,1.831],[6.311,.745]]){
   sash(w,i,2.496,.041,d,1.478,d>1.35?2:1,white,l,2)
   if(l)basement(w,i,0,l)
  }
  sash(f.sub(0,-16.832,pi),s*2.865,2.511,.038,2.273,1.539,2,white,l,2)
 }
 f.box(.029,3.726,-.092,10.564,.301,.338,body,M.STUCCO)
 f.box(0,3.889,-.091,11.161,.084,.49,pale,M.PLANK)
 if(l===2){
  f.pole(0,-.556,3.744,.108,.153,iron,M.METAL)
  f.pole(0,-.556,3.702,.055,.116,0xfad29a,M.GLOW)
 }
 porch(b,l,'blue',slab,white,iron,0x263956,'611')
 hipped(f.sub(-.094,-8.204),11.971,17.749,3.991,6.785,roof,pale,l,.442)
 const d=f.sub(0,-1.105)
 d.box(0,5.262,-1.129,2.739,1.495,2.356,white,M.STUCCO)
 for(let s of pair){
  sash(d,s*.426,5.363,.058,.662,1.01,1,white,l,3,mist,false)
  if(l)d.box(1.247*s,5.331,.097,.193,1.32,.116,pale,M.PLANK)
 }
 hipped(d.sub(0,-1.116),3.533,3.472,5.994,6.587,roof,white,l,.317)
 // Rear addition extends up into the south side of the original roof.
 const g=f.sub(.025,-14.639)
 g.box(0,5.045,0,5.873,2.82,4.558,body,M.STUCCO)
 g.box(0,6.503,0,6.492,.137,5.104,white,M.PLANK)
 hipped(g,6.65,5.195,6.596,7.009,pebble,white,l,.111)
 for(let s of pair){
  const side=g.sub(2.9365*s,0,-s*half)
  for(let t of pair)sash(side,t*1.16,5.392,.015,1.586,1.372,2,white,l,1)
  sash(g.sub(0,-2.279,pi),s*1.427,5.412,.043,2.02,1.375,2,white,l)
 }
 plant611(f,l)
}
