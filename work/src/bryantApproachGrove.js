// On this east frontage the hedge is continuous for nearly sixty
// metres. Both cedar screens are closed in the January photographs.
import {M,tint} from './palette.js'
import {sign} from './atlas.js'
import {W,S,E,N,walls} from './bryantNeighborsRoof.js'
import {entry,lights,porchLight} from './bryantNeighborsTrim.js'
import {strip,ribbon,row,loam,plant} from './bryantNeighborsYard.js'
import {drive,property} from './bryantApproachYard.js'
import {solar} from './bryantNeighborsNorth.js'

const zinc=0x534f41,plaster=0xd4c6ae,wood=0x805f45,olive=0x405e28
const plain={color:plaster,trim:wood,skirt:.285,foundation:0x9e9180}
const ground=[212.331,2309.154,212.331,2327.679,219.826,2327.679,221.249,2336.281,
 231.032,2336.281,231.032,2318.697,220.765,2318.697,218.765,2309.154]
const upper=[212.293,2309.118,212.293,2327.754,224.394,2327.754,225.528,2332.768,
 225.603,2332.768,225.902,2336.246,231.097,2336.246,231.097,2318.633,220.719,2318.633,218.817,2309.118]

function steelFrame(q,l,w,h){
 q.box(0,h*.5,0,w,h,.076,zinc,M.METAL)
 const a=(w-.049)/3
 for(let j=-1;j<=1;j++){
  q.front(a*j,h*.5,.042,a-.051,h-.103,0x55655f,M.GLASS)
  if(l)q.box(a*j,h-.454,.065,a-.019,.043,.059,zinc,M.METAL)
 }
}

function screen(f,l,z,w,count){
 const q=f.sub(179.071,z,W)
 q.box(0,.702,0,w,1.163,.139,0x584238,M.PLANK,31)
 for(let j=0;j<count;j++){
  const u=w*((j+.5)/count-.5)
  const c=[0x94775e,0x80614b,0x826953][j%3]
  if(!l)q.front(u,.71,.074,w/count-.035,1.116,c,M.PLANK)
  else for(let i=0;i<6;i++)q.box(u,.244+i*.186,.091,w/count-.056,.174,.079,tint(c,1-.025*(i%3)),M.PLANK)
 }
 for(let j=0;j<=count;j++)q.box(w*(j/count-.5),.733,.04,.048,1.217,.18,zinc,M.IRON)
 q.box(0,1.328,-.095,w+.014,.065,.41,0xaa8c6c,M.PLANK)
 plant(f.sub(0,0,0,1.092),l,66064,row(179.474,z-w*.483,179.474,z+w*.483,count*3,.415,.661,0x815337))
}

function exterior(f,l){
 // The lower volumes follow the oblique line of the second wing.
 // Separate parapets and the taller square lantern are clear in 3DEP.
 walls(f,upper,7.589,plain,3.41)
 f.b.poly([ground],3.456,0xafa898,M.ROOF)
 f.b.poly([upper],7.589,0x646254,M.ROOF)
 const cap={color:zinc,material:M.METAL}
 for(const [x,z,X,Z,s,t,n,h]of [[212.13,2308.708,221.923,2327.93,219.27,212.13,8.048,7.784],
   [222.13,2318.26,231.371,2336.61,231.371,225.53,7.872,7.72]]){
  const p=[x,z,t,Z,X,Z,s,z]
  f.b.quad(f.p(x,n,z),f.p(t,h,Z),f.p(X,h,Z),f.p(s,n,z),0x89877b,M.ROOF)
  walls(f,p,[[n,h],h,[h,n],n],cap,7.56)
 }
 // The two roof sweeps meet at a dark glazed strip.
 f.b.quad(f.p(220.753,7.665,2318.63),f.p(222.186,7.648,2327.724),
  f.p(223.793,7.649,2327.724),f.p(222.108,7.663,2318.63),0x425554,M.GLASS)
 const pergola=f.sub(220.47,2332.062,-.1749)
 pergola.box(0,3.547,0,1.65,.182,8.451,wood,M.PLANK)
 for(const z of [-3.801,0,3.803])pergola.box(-.667,1.817,z,.117,3.459,.127,zinc,M.METAL,15)
 if(l)for(let i=-11;i<=11;i++)pergola.box(0,3.645,.344*i,1.932,.074,.088,wood,M.PLANK)
 f.box(213.526,4.043,2328.664,3.127,.134,2.06,zinc,M.METAL)
 for(const [x,z,X,Z,h]of [[215.858,2319.174,217.892,2321.924,8.971],[218.316,2322.014,220.741,2326.813,8.873],
  [225.999,2320.424,229.712,2324.134,10.792]]){
  const w=X-x,d=Z-z
  f.box(x+w/2,(7.767+h)/2,z+d/2,w,h-7.767,d,plaster,M.STUCCO,31)
  f.box(x+w/2,h-.028,z+d/2,w+.188,.095,d+.193,zinc,M.METAL)
  f.flat(x+w/2,h+.022,z+d/2,w-.11,d-.114,0x827f73,M.ROOF)
  if(h>10)for(const a of [S,N]){
   const q=f.sub(x+w/2,a===N?z:Z,a,8.349)
   steelFrame(q,l,2.875,1.973)
  }
 }
 solar(f,l,215.524,2310.019,3.028,7.588,8.539,.048,3)
 solar(f,l,213.238,2312.713,1.568,4.119,8.247,.034,2)
 for(const z of [2312.127,2316.22,2322.377,2325.667]){
  steelFrame(f.sub(212.331,z,W,.416),l,2.819,2.512)
  steelFrame(f.sub(212.293,z,W,4.421),l,2.772,2.311)
 }
 for(const z of [2320.438,2323.918,2327.422,2331.021,2334.604]){
  steelFrame(f.sub(231.032,z,E,.528),l,2.826,2.373)
  steelFrame(f.sub(231.097,z,E,4.328),l,2.781,2.439)
 }
 const door=f.sub(212.331,2319.541,W)
 entry(door,l,.158,wood,zinc,1.284,2.504,1)
 porchLight(door,l,.978,2.229)
 f.box(211.337,3.096,2319.396,2.278,.176,3.319,zinc,M.METAL)
 for(const a of [N,S]){
  const z=a===N?2309.154:2336.281
  for(const x of a===N?[214.131,216.874]:[222.669,225.717,228.928]){
   lights(f.sub(x,z,a),l,0,1.968,2.121,1.517,3,1,zinc)
   if(a===N||x>227)lights(f.sub(x,a===N?2309.118:2336.246,a),l,0,5.872,2.117,1.48,3,1,zinc)
  }
 }
}

// Trace the mulch up to each dropped curb. The two adjacent
// service lids sit in the level concrete behind the northern cut.
function verge(f,l){
 for(const [z,Z] of [[2279.091,2300.907],[2304.987,2336.054],[2340.134,2342.377]]){
  f.flat(176.644,.119,(z+Z)/2,1.181,Z-z,0x694c36,M.SOIL)
 }
 const q=f.sub(177.878,2301.732)
 q.flat(0,.143,0,.969,1.642,0xb5a895,M.CONCRETE)
 q.flat(0,.145,0,.776,1.428,0x5f584c,M.IRON)
 for(const s of [-1,1]){
  q.flat(0,.148,s*.353,.717,.674,0x978773,M.CONCRETE)
  if(l)q.flat(-.198,.151,s*.171,.051,.113,0x5f594c,M.IRON)
 }
}

const grove=property({
 id:66064,extent:[178.628,2278.65,248.44,2342.383],
 plan:ground,top:3.443,siding:plain,
 grounds:[
  strip(178.742,2278.661,191.613,2342.38,loam,M.SOIL,.12),
  drive(true,188.449,2302.951,3.552,0xc4b39b),
  ribbon(3.236,[188.3,2302.951,192.061,2303.217,203.422,2304.878,211.144,2306.508],0xb8a487,M.GRAVEL,.141),
  ribbon(1.657,[209.831,2306.312,209.403,2313.981,210.178,2319.541,212.545,2319.541],0xc1af94,M.AGGREGATE,.15),
  drive(true,188.277,2338.093,3.544,0xbcae95),
  ribbon(3.132,[188.1,2338.093,193.271,2337.924,203.411,2336.492,208.872,2327.917,209.381,2319.541],0xad9c7e,M.GRAVEL,.139)
 ],
 fences:[
  [180.362,2278.543,180.362,2289.628,2.797,'clipped',0x516d2b,1.897],
  [180.354,2289.628,180.354,2300.291,3.121,'clipped',0x476829,1.852],
  [179.272,2278.762,179.272,2300.248,1.152,'clipped',0x688534,.82],
  [180.112,2305.447,180.112,2314.925,3.496,'clipped',0x486428,2.019],
  [180.153,2314.925,180.153,2325.331,3.267,'clipped',0x425a25,1.984],
  [180.117,2325.331,180.117,2335.861,2.957,'clipped',0x536c2c,1.885],
  [179.183,2305.37,179.183,2335.764,1.286,'clipped',0x698535,.747],
  [180.057,2340.367,180.057,2342.384,2.439,'hedge',olive,1.462],
  [180.117,2342.331,221.267,2342.331,1.861,'cedar',wood],
  [179.25,2305.392,184.643,2305.392,1.755,'cedar',wood]
 ],
 beds:[
  ...row(181.756,2279.097,181.756,2299.277,10,1.029,3.082,olive),
  ...row(182.137,2306.874,182.137,2335.192,15,1.267,3.745,0x375627),
  ...row(181.02,2335.747,184.475,2335.747,4,.667,1.336,0x5a6a2e),
  ...row(184.646,2341.782,202.728,2341.782,9,.994,1.978,olive),
  ...row(203.391,2314.145,203.391,2325.989,8,.953,1.082,0x636c33),
  ...row(211.141,2309.892,211.141,2316.769,8,.684,.764,0x626328),
  ...row(211.341,2322.089,211.341,2327.761,6,.576,1.006,0x5b742a)
 ],
 barriers(g){
  g.wall(179.07,2300.127,179.07,2305.612,.095)
  g.wall(179.07,2335.731,179.07,2340.536,.095)
 },
 build(f,l){
  exterior(f,l)
  verge(f,l)
  screen(f,l,2302.852,5.229,3)
  screen(f,l,2338.081,4.597,3)
 }
})

// In spring 2025 the previous structure had gone. Render the two
// foundations and the off-street temporary works, using the outlines
// of the concrete rather than projecting the older laser returns.
const concrete={color:0x9a9483,material:M.CONCRETE}
const shutter=0x92633b,stake=0xb58b58,pipe=0x858986
const base=[189.754,2344.718,189.754,2348.38,191.04,2348.38,191.04,2354.173,197.315,2354.173,
 197.315,2353.099,205.947,2353.099,205.947,2346.599,197.31,2346.599,197.31,2344.718]
const second=[208.881,2345.956,208.881,2355.414,212.647,2355.414,212.647,2355.137,
 214.326,2355.137,214.326,2355.457,215.801,2355.457,215.801,2352.959,219.986,2352.959,
 219.986,2347.043,215.69,2347.043,215.69,2345.956]

function slabForm(f,l,p,h){
 f.b.poly([p],h,0xb7b2a4,M.CONCRETE)
 for(let i=0;i<p.length;i+=2){
  const x=p[i],z=p[i+1],dx=p[(i+2)%p.length]-x,dz=p[(i+3)%p.length]-z
  const w=Math.hypot(dx,dz),q=f.sub(x+dx/2,z+dz/2,Math.atan2(dz,dx))
  q.box(0,h-.094,.038,w,.241,.072,shutter,M.PLANK,31)
  if(!l||w<.74)continue
  const n=Math.ceil(w/1.318)
  for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5)
   q.box(u,.41,.105,.065,.641,.066,stake,M.PLANK,31)
   if(k%2===0)q.beam([u,.596,.13],[u,.121,.593],.065,.063,stake,M.PLANK)
   if(l===2)q.pipe([u,h-.012,-.087],[u,h+.533,-.087],.016,0x654734,M.IRON,.016,5)
  }
 }
}

function notice(q,x,y,w,h,c,warn=false,header=''){
 q.box(x,y,.104,w,h,.023,0xe3ded0,M.METAL)
 q.front(x,y+h*.323,.117,w*.935,h*.219,c,M.MATTE)
 if(header)sign(q,x,y+h*.323,.121,w*.909,h*.213,header,header==='CAUTION'?0x262618:0xfff3e2,'Sans',780,1)
 if(warn){
  q.front(x,y+h*.096,.119,w*.68,h*.124,0x3d3c33,M.METAL)
  q.front(x,y-h*.121,.118,w*.786,h*.097,0x3d3c33,M.METAL)
 }else for(let j=0;j<6;j++){
  q.front(x,y+(.096-.086*j)*h,.118,w*(j%3===2?.514:.827),h*.027,0x685950,M.MATTE)
 }
}

function screens(f,l){
 const z=2342.541
 for(let j=0;j<6;j++){
  const width=2.482,q=f.sub(179.386,z+width*(j+.5),W)
  const h=[2.194,2.18,2.206,2.248,2.169,2.105][j]
  const c=[0x34473d,0x38473c,0x303c32,0x262f29,0x2a3229,0x2e362b][j]
  q.box(0,h/2+.248,0,width-.036,h,.052,c,M.FABRIC)
  for(const y of [.242,h+.186])q.pipe([-1.24,y,-.014],[1.24,y,-.014],.024,pipe,M.METAL,.024,5)
  q.pipe([-1.24,.09,0],[-1.24,h+.35,0],.038,pipe,M.METAL,.038,7)
  if(l){
   for(const s of [-1,1])for(const y of [.348,1.261,2.236]){
    q.box(s*1.202,y,.024,.123,.041,.04,0x57594e,M.IRON)
   }
   q.beam([-1.182,h+.163,.017],[-.302,h+.093,.017],.045,.04,tint(c,1.247),M.FABRIC)
   q.beam([-.302,h+.093,.017],[1.149,h+.143,.017],.033,.04,tint(c,1.157),M.FABRIC)
  }
 }
 const q=f.sub(179.386,2349.531,W)
 q.pipe([7.895,.1,0],[7.895,2.583,0],.038,pipe,M.METAL,.038,7)
 notice(q,-4.857,1.636,.604,.32,0xad492c,true)
 notice(q,-3.655,1.962,.222,.517,0x992c24)
 notice(q,-.908,1.29,.419,.328,0x394834)
 notice(q,-.16,1.941,.573,.744,0x921f19,false,'DANGER')
 notice(q,.616,1.783,.671,.385,0x56677b)
 notice(q,1.677,1.687,.797,.439,0xc26439,true)
 notice(q,3.479,1.603,.503,.667,0x486a8c)
 // A separate open mesh barrier protects the street tree. Leave
 // both sides of the through sidewalk free at the driveway.
 const a=f.sub(176.274,2352.263,W)
 for(const k of [-1,0,1]){
  a.pipe([k*2.863,.102,0],[k*2.863,1.952,0],.024,pipe,M.METAL,.024,6)
 }
 for(const k of [-1,1]){
  const x=k*1.4315
  a.front(x,1.021,0,2.846,1.711,0xc9c6b9,M.FENCE)
  const v=a.sub(k*2.863,-.455,k*W)
  v.front(0,1.026,0,.89,1.715,0xb6b9b4,M.FENCE)
  v.pipe([k*.444,.127,0],[k*.444,1.932,0],.022,pipe,M.METAL,.022,6)
 }
 notice(a,-2.399,1.434,.483,.29,0xb64529,true)
 notice(a,-2.405,1.119,.417,.266,0xd9b93a,true,'CAUTION')
}

// Yellow hoist head above the wind cloth. The lower works and stacks
// are simple silhouettes, visible mainly from the overhead camera.
function hoist(f,l){
 const c=0xde9f30,m=0x504937
 const q=f.sub(185.821,2345.563,-.318)
 for(const x of [-.721,.721]){
  q.box(x,.414,0,.482,.554,2.537,m,M.IRON,31)
  if(l)for(let i=-6;i<=6;i++)q.box(x,.692,i*.184,.503,.031,.068,0x5d5342,M.METAL,31)
 }
 q.box(0,1.041,0,1.839,.677,2.112,c,M.METAL)
 q.box(.503,1.789,.112,.842,1.334,1.358,0x3d4842,M.GLASS)
 q.box(.503,2.484,.112,.901,.123,1.423,0x504937,M.METAL)
 for(const s of [-1,1])q.box(.079,1.95,.112+s*.621,.04,1.109,.093,m,M.METAL,15)
 q.beam([-.319,1.355,.526],[-.627,4.734,-.58],.293,.326,c,M.METAL)
 q.beam([-.627,4.734,-.58],[-.333,5.092,2.062],.198,.225,c,M.METAL)
 q.beam([-.333,5.092,2.062],[-.281,2.094,3.145],.161,.213,c,M.METAL)
 q.pipe([-.496,3.602,-.299],[-.364,5.12,1.002],.054,0xaa8240,M.METAL)
 q.pipe([-.47,3.792,-.062],[-.35,5.111,1.128],.028,0xb6b2a1,M.METAL)
 q.box(-.281,1.873,3.058,.721,.42,.668,m,M.IRON)
}

const work=property({
 id:67904,extent:[176.18,2342.406,208.1,2359.925],
 plan:base,top:.449,siding:concrete,
 grounds:[
  strip(178.718,2342.449,207.449,2359.919,0x836442,M.SOIL,.119),
  drive(true,188.917,2344.646,3.749,0xb2a18b,M.GRAVEL),
  strip(181.827,2346.499,188.861,2356.891,0x978973,M.GRAVEL,.134)
 ],
 fences:[
  [179.381,2357.389,182.447,2357.713,1.96,'cedar',0x78614d],
  [182.447,2357.713,185.247,2359.01,1.812,'cedar',0x78614d],
  [185.298,2359.042,207.131,2359.042,3.411,'hedge',0x405a2a,1.102]
 ],
 beds:[...row(186.071,2358.732,206.991,2358.732,15,.938,3.993,0x466229)],
 barriers(g){
  g.wall(179.382,2342.419,179.382,2357.423,.07)
  g.wall(176.274,2349.399,176.274,2355.127,.04)
  for(const z of [2349.399,2355.127])g.wall(176.274,z,177.181,z,.04)
  g.wall(185.333,2344.137,186.79,2348.432,.972)
  g.wall(185.768,2350.441,188.63,2350.441,1.01)
 },
 build(f,l){
  slabForm(f,l,base,.449)
  f.flat(176.641,.119,2353.309,1.189,13.041,0x735337,M.SOIL)
  screens(f,l)
  hoist(f,l)
  f.box(186.98,.829,2350.428,3.394,1.084,1.973,0xd4cfc2,M.METAL)
  f.box(186.98,1.398,2350.428,3.527,.106,2.094,0xe0dfd6,M.METAL)
  f.box(186.104,.814,2351.424,1.021,.94,.031,0x977b5d,M.PLANK)
  for(const z of [2349.447,2351.409]){
   f.pipe([187.933,.404,z-.089],[187.933,.404,z+.089],.305,0x42392c,M.IRON,.305,10)
  }
  for(let i=0;i<5;i++){
   const y=.184+i*.096
   f.box(188.474,y,2353.619,1.47,.091,2.589,stake,M.PLANK,31)
   if(l===2)for(let j=0;j<4;j++)f.box(187.925+.365*j,y+.011,2353.619,.349,.092,2.604,shutter,M.PLANK)
  }
  f.box(203.091,.541,2349.47,3.112,.179,5.004,0x6c6d65,M.METAL,31)
  f.flat(203.091,.634,2349.47,2.937,4.772,0xbdbcab,M.CONCRETE)
 }
})
const rear=property({
 id:67905,extent:[207.448,2342.406,221.627,2359.925],
 plan:second,top:.419,siding:concrete,
 grounds:[strip(207.449,2342.449,221.617,2359.919,0x836442,M.SOIL,.119)],
 fences:[
  [207.132,2359.042,221.403,2359.042,3.662,'hedge',0x3f5828,1.065],
  [221.478,2359.417,221.478,2342.446,1.842,'cedar',0x77604c]
 ],
 beds:[...row(207.164,2358.683,220.775,2358.683,9,.975,4.214,0x455e2d)],
 build(f,l){slabForm(f,l,second,.419)}
})

export const groveSites=[grove,work,rear]
