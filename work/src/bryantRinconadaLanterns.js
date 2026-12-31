// The north-facing house at the corner of Seale. A line of clipped
// privet sits behind a low cream parapet. The two entrances have
// different ironwork and their own pairs of gate lamps.
import {M,sin,cos,pi,tint,rng} from './palette.js'
import {parked} from './bryantApproachTile.js'
import {E,W,N,S,both,gableX,gableZ,hipX,hipZ,rect,walls} from './bryantNeighborsRoof.js'
import {entry,lights,number,garage,porchLight,fan,drain} from './bryantNeighborsTrim.js'
import {strip,grass,stoop,loam,row,slab} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'
const iron=0x453932,color=0xd0ad83,trim=0x815d43,roof=0x696052,light=0xf4e3c7
const siding={color,trim,roof,gutter:0x634e38,skirt:.411,foundation:0xb3936b}
const plan=[188.961,1981.06,188.961,1984.855,187.888,1984.855,187.888,1989.934,
 189.251,1989.934,189.251,1991.433,190.634,1991.433,190.634,1993.142,
 191.989,1993.142,191.989,1995.841,196.439,1995.841,196.439,1991.563,
 200.741,1991.563,200.741,1989.889,210.117,1989.889,210.117,1980.411,
 205.152,1980.411,205.152,1980.753,199.604,1980.753,199.604,1981.199,
 196.335,1981.199,196.335,1980.417,192.489,1980.417,192.489,1981.06]
const top=[3.591,3.593,3.343,3.461,3.506,3.528,3.217,3.161,3.262,3.132,3.29,3.193,
 3.183,3.268,3.318,3.392,3.322,3.322,3.491,3.557,3.598,3.649,3.628,3.619]
function roofs(f,l){
 // Lower skirts, including the much lower eastern wing. A small
 // copper-trimmed hip projects over the arched entry.
 hipX(f,l,siding,188.246,1980.322,200.425,1986.658,3.374,4.946,2.838,2.35)
 hipZ(f,l,siding,192.083,1978.477,197.385,1984.557,3.349,4.561,2.492,1.105)
 hipX(f,l,siding,187.376,1984.22,195.126,1991.289,3.101,4.618,2.786,2.397)
 gableX(f,l,{...siding,inset:.364,spring:3.231},187.222,1986.938,190.629,1989.742,3.147,3.982,187.889,null)
 hipX(f,l,siding,190.13,1985.581,202.35,1992.13,3.074,4.416,2.273,2.415)
 hipZ(f,l,siding,191.264,1990.679,197.15,1996.434,3.047,4.439,1.673,2.677)
 hipZ(f,l,siding,203.165,1979.755,210.768,1990.656,3.086,4.857,3.542,3.358)
 hipZ(f,l,siding,200.723,1979.954,210.34,1990.479,3.164,4.848,3.386,3.147)
 // The two main hips run at right angles to each other.
 const u={...siding,skirt:0}
 walls(f,[187.942,1985.06,187.942,1989.984,189.377,1989.984,189.377,1991.345,
  190.848,1991.345,190.848,1992.988,192.018,1992.988,192.018,1995.987,
  196.4,1995.987,196.4,1991.601,200.789,1991.601,200.789,1989.13,
  204.822,1989.13,204.822,1980.513,199.869,1980.513,199.869,1982.467,
  196.592,1982.467,196.592,1985.06],5.924,u,2.72)
 hipX(f,l,u,187.217,1984.422,201.188,1992.222,5.786,7.784,5.145,3.89)
 hipX(f,l,u,187.234,1984.401,193.59,1990.436,5.787,6.859,2.355,1.869)
 hipZ(f,l,u,190.776,1986.954,197.103,1996.571,5.787,7.17,3.413,2.693)
 hipX(f,l,u,195.665,1982.119,205.482,1989.796,5.904,7.924,4.137,3.737)
 hipZ(f,l,u,199.587,1980.046,205.377,1989.408,6.141,7.627,3.387,3.683)
 gableZ(f,l,{...u,inset:.283,spring:6.053},200.716,1979.854,204.087,1982.797,6.158,6.998,1980.491,null)
 // A low rectangular light on the slate slope facing the front garden.
 const q=f.sub(199.363,1983.487,N)
 for(const j of both)q.beam([j*.512,6.941,-.376],[j*.512,6.567,.359],.089,.057,light,M.METAL)
 q.b.quad(q.p(-.517,6.587,.359),q.p(.517,6.587,.359),
  q.p(.517,6.964,-.376),q.p(-.517,6.964,-.376),0x728186,M.GLASS)
}
const gate=194.612,porch=1978.971,hinge=1974.167
function archedLight(q,l,w,y,h,n=2){
 const a=.213
 lights(q,l,0,y,w,h,n,3,light)
 fan(q,l,0,y+h*.5+.048,w,a,light,n*2-1)
 q.box(0,y-h*.5-.092,.08,w+.229,.113,.223,0xbb9069,M.STONE)
}
function elevations(f,l){
 const q=f.sub(gate,1980.414,N)
 entry(q,l,.581,0x704122,trim,1.499,2.289,0)
 q.front(0,1.699,.103,.021,2.224,iron,M.IRON)
 fan(q,l,0,2.881,1.499,.246,trim,4)
 for(const j of both){
  lights(q,l,j*.504,2.503,.219,.529,1,2,trim)
  porchLight(q,l,j*1.232,2.296,iron)
 }
 const r=f.sub(gate,porch,N)
 for(const j of both){
  r.box(1.485*j,1.761,-.316,.573,3.265,.642,color,M.STUCCO,15)
  r.box(1.485*j,.632,-.314,.623,.329,.728,0xb0916c,M.STONE)
  r.box(1.485*j,3.262,-.311,.638,.208,.727,light,M.STONE)
 }
 // Shallow elliptical arch with a moulding on the front face.
 const curve=i=>[-1.204*cos(pi*i/14),2.79+.418*sin(pi*i/14)]
 for(let i=0;i<14;i++){
  const [u,y]=curve(i),[v,Y]=curve(i+1)
  r.b.quad(r.p(u,y,0),r.p(v,Y,0),r.p(v,3.411,0),r.p(u,3.411,0),color,M.STUCCO)
  r.b.quad(r.p(u,y,-.626),r.p(v,Y,-.626),r.p(v,Y,0),r.p(u,y,0),0xb18c66,M.STUCCO)
  if(l)r.beam([u,y+.047,.028],[v,Y+.047,.028],.093,.074,light,M.STUCCO)
 }
 number(r,l,-1.483,2.233,310,iron)
 for(const x of [190.687,198.186])archedLight(f.sub(x,x<194?1981.052:1981.191,N),l,2.131,1.863,1.919,3)
 archedLight(f.sub(202.467,1980.504,N),l,1.836,4.893,1.296,2)
 archedLight(f.sub(202.368,1980.747,N),l,2.073,1.877,1.797,3)
 const q2=f.sub(207.885,1980.404,N)
 for(const j of both)lights(q2,l,.697*j,1.966,.881,1.873,1,3,light)
 porchLight(q2,l,-1.612,2.348,iron)
 for(const z of [1985.987,1988.813]){
  lights(f.sub(187.928,z,W),l,0,4.812,1.132,1.058,2,2,light)
  lights(f.sub(187.883,z,W),l,0,1.812,1.399,1.508,2,3,light)
 }
 const west=f.sub(187.923,1987.305,W)
 west.disk(0,5.213,.066,.352,.352,light,M.STONE,14)
 west.disk(0,5.213,.098,.289,.289,0x688287,M.GLASS,14)
 if(l){
  west.front(0,5.213,.111,.538,.024,light,M.PLANK)
  west.front(0,5.213,.113,.024,.541,light,M.PLANK)
 }
 for(const [x,z]of [[189.241,1990.629],[190.625,1992.231],[191.976,1994.613]]){
  lights(f.sub(x,z,W),l,0,1.937,.814,1.623,1,3,light)
  lights(f.sub(x<190?189.37:x<191?190.84:192.011,z,W),l,0,4.847,.761,.803,1,1,light)
 }
 for(const x of [193.049,195.362,198.56]){
  const z=x<197?1995.85:1991.57
  lights(f.sub(x,z),l,0,1.841,1.485,1.778,2,3,light)
  lights(f.sub(x,x<197?1995.996:1991.61),l,0,4.911,1.337,1.314,2,2,light)
 }
 for(const z of [1981.712,1984.363,1987.763]){
  lights(f.sub(210.126,z,E),l,0,1.938,1.292,1.337,2,2,light)
  lights(f.sub(204.83,z,E),l,0,4.815,1.3,1.45,2,2,light)
 }
 drain(f.sub(210.122,1980.495,E),l,0,3.062,trim)
 drain(f.sub(187.88,1985.057,W),l,0,3.231,trim)
}

function pillar(q,l,x,inset){
 const stone=0xdfc69f
 q.box(x,.823,0,.394,1.367,.394,0xd8b890,M.STUCCO,15)
 for(const [y,h,w]of [[.176,.167,.518],[.314,.118,.463],[1.421,.069,.421],[1.517,.116,.489],[1.581,.023,.512]]){
  q.box(x,y,0,w,h,w,stone,M.STONE)
 }
 // Faceted lantern with a broad pressed shade and a brass ball.
 q.pole(x,0,1.589,.083,.143,iron,M.IRON,.084,6)
 q.pole(x,0,1.671,.307,.103,0xf5d49b,M.GLOW,.162,6)
 q.pole(x,0,1.956,.049,.19,iron,M.IRON,.185,6)
 q.pole(x,0,2.003,.136,.178,iron,M.IRON,.047,6)
 if(inset){
  q.box(x,1.089,.212,.274,.226,.084,0x46372e,M.IRON)
  q.front(x,1.135,.258,.216,.023,0x151616)
 }
 if(l){
  q.ball(x,2.164,0,.041,0x806744,M.METAL,.057,.041,6)
  for(let i=0;i<6;i++){
   const a=i*pi/3,b=cos(a),c=sin(a)
   q.pipe([x+b*.095,1.662,c*.095],[x+b*.167,1.97,c*.167],.012,iron,M.IRON,.013,4,false)
  }
 }
}
function grille(q,l,d,foot){
 // Keep each leaf hinged on its own jamb. The rising centre rail is
 // shallower over the driveway than on the small pedestrian gate.
 for(const j of both){
  pillar(q,l,j*(d+.209),foot&&j<0)
  const top=t=>(foot?1.467:1.349)-(foot?.213:.128)*t*t
  const n=foot?10:16
  for(const t of foot?[.239,.508,1.083]:[.225,.36,1.071])
   q.box(j*d/2,t,0,d-.044,.034,.046,iron,M.IRON)
  if(!l)q.front(j*d/2,.694,.019,d-.044,.901,iron,M.FENCE)
  for(let k=0;k<=n;k++){
   const u=k/n,x=j*(.023+(d-.048)*u),h=top(u)
   if(l||k===0||k===n)q.box(x,(h+.221)/2,0,k===0||k===n?.044:.016,h-.221,.037,iron,M.IRON)
   if(k===n)continue
   const X=x+j*(d-.048)/n
   q.beam([x,h,.009],[X,top(u+1/n),.009],.039,.052,iron,M.IRON)
   if(!l||!foot||k%2)continue
   // A paired, open S scroll between the middle and upper rail.
   const curl=(m,t)=>{
    const angle=pi*(.28+t*.236),R=.113-.006*t
    return [x+j*(d-.048)/n+j*m*R*cos(angle),.803+m*(.143+R*sin(angle)),.028]
   }
   for(const m of both)for(let i=0;i<9;i++)q.beam(curl(m,i),curl(m,i+1),.018,.017,iron,M.IRON)
   if(l===2){
    q.beam([x,.53,.032],[X,.803,.032],.015,.019,iron,M.IRON)
    q.beam([x,1.08,.032],[X,.803,.032],.015,.019,iron,M.IRON)
   }
  }
  if(foot)q.box(j*.045,1.022,.044,.042,.187,.042,iron,M.IRON)
 }
}
const footGap=1.235,carGap=2.091,driveX=207.882
const lanterns=[[gate,footGap],[driveX,carGap]]
const coping=0xe1be93
function courtyard(f,l){
 for(const [x,d]of lanterns)grille(f.sub(x,hinge,N),l,d,x===gate)
 const R=rng(47865)
 for(const [x,z]of [[179.281,1975.872],[179.231,1980.573],[179.319,1989.562],[179.345,1995.329],[179.287,1998.968]]){
  lily(f,l,x,z,.437,.624,tint(0x657431,R.b(.69,1.213)),true)
 }
 if(l){
  // Narrow relief courses continue past each pair of pillars.
  for(const [x,X]of [[179.753,192.914],[196.294,205.366],[210.393,215.642]])
   f.box((x+X)/2,1.222,1974.133,X-x,.049,.287,0xc7a579,M.STONE)
  f.box(179.731,1.222,1987.177,.281,.049,26.088,0xc7a579,M.STONE)
  for(const [x,z]of [[176.731,1976.448],[176.648,1983.107],[176.616,1999.405]]){
   f.pole(x,z,.122,.018,.105,0x93816e,M.METAL,.108,9)
  }
 }
}
const auto=parked([213.642,1985.885,E-.072,6,0xa3a39d,.146])
export const lanternGarage=property({
 id:63896,extent:[208.871,1992.055,216.504,1999.858],
 plan:rect(209.556,1992.716,215.809,1999.204),siding,top:2.707,
 build(f,l){
  hipZ(f,l,siding,209.069,1992.284,216.148,1999.71,2.571,3.566,.023,3.321)
  const q=f.sub(212.675,1992.715,N)
  garage(q,l,5.187,2.167,0x8c5838,0x765638,4)
  for(const j of both)porchLight(q,l,j*2.881,1.813,iron)
  lights(f.sub(209.549,1996.736,W),l,0,1.71,1.411,.791,2,2,light)
 }
})
export const lanternsHouse=property({
 id:47865,plan,top,siding,extent:[176.136,1971.003,216.412,2000.219],
 grounds:[
  strip(178.966,1973.817,215.792,2000.216,loam,M.SOIL,.117),
  strip(180.096,1975.098,205.961,1998.867,grass,M.GRASS,.119),
  strip(176.157,1974.478,177.384,1999.716,0x90735a,M.SOIL,.122),
  strip(182.667,1982.196,186.766,1993.311,0xb0977d,M.BRICKWALK,.143),
  strip(193.074,1973.42,196.126,1980.431,0xbc9876,M.BRICKWALK,.151),
  strip(190.178,1976.545,207.549,1978.243,0xc0a277,M.BRICKWALK,.147),
  ...stoop(gate,1980.415,N,3.029,1.587,.581,2.988,.315,0xceab83,M.STONE,.151),
  {...slab([205.786,1973.655,209.976,1973.655,215.586,1979.772,215.725,1992.88,
    209.366,1992.88,209.366,1990.317,210.122,1990.317,210.122,1980.416,
    205.795,1980.416],0xb18a65,M.BRICKWALK,.146),crossing:[driveX,1971.0,N,4.216]},
  strip(201.228,1990.498,209.481,1992.442,0xb18a65,M.BRICKWALK,.144)
 ],
 fences:[
  [179.747,1974.221,179.747,2000.141,1.213,M.STUCCO,coping,.217],
  [179.767,hinge,192.984,hinge,1.209,M.STUCCO,coping,.211],
  [196.221,hinge,205.412,hinge,1.209,M.STUCCO,coping,.211],
  [210.366,hinge,215.708,hinge,1.209,M.STUCCO,coping,.211],
  [182.717,1974.963,193.044,1974.963,3.735,'clipped',0x405b27,1.344],
  [196.162,1974.91,205.351,1974.91,3.402,'clipped',0x354c25,1.336],
  [215.711,1974.221,216.326,1992.65,1.753,'cedar',0x795338],
  [179.847,1999.538,209.521,1999.538,2.221,'clipped',0x4b642c,1.111]
 ],
 beds:[
  ...row(179.374,1976.181,179.442,1984.403,10,.398,.841,0x556830),
  ...row(179.464,1985.462,179.427,1989.137,4,.476,.866,0x4c6b2b),
  ...row(179.381,1990.162,179.437,1999.812,10,.443,.839,0x567132),
  ...row(180.246,1973.872,192.181,1973.812,11,.443,.674,0x59713d),
  ...row(196.421,1973.876,204.683,1973.875,9,.388,.71,0x526837),
  ...row(176.699,1978.449,176.81,1983.553,5,.463,.536,0x647937),
  ...row(176.741,1985.564,176.71,1989.82,4,.547,.563,0x5f7735),
  ...row(176.722,1991.144,176.732,1999.431,7,.558,.508,0x66803a),
  ...row(180.997,1993.167,181.127,1998.379,5,.962,1.339,0x6c8536),
  [188.323,1983.781,.618,1.781,0x395325],[197.853,1979.16,.781,1.083,0x596c2e]
 ],
 posts:[[193.128,1979.278,.331],[196.098,1979.278,.331]],
 extra:auto.extra,
 barriers(g){
  auto.barriers(g)
  for(const [x,d]of lanterns)g.wall(x-d-.244,hinge,x+d+.244,hinge,.089)
 },
 build(f,l){
  roofs(f,l)
  elevations(f,l)
  courtyard(f,l)
 }
})
