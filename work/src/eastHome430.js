// 430, 432, 434 and 436 Forest. Solnick's bridge extends over a
// through-drive to the back pair of townhouses. All dimensions in metres.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,max,round,rng,tint} from './palette.js'
import {letters} from './eastMasonry.js'
import {pair,border,skin,curbGate} from './eastHomeParts.js'
import {slider,touchpad} from './eastHomeModern.js'
import {bench,chair} from './props.js'
import {bush,tuft,gardenTree} from './garden.js'

const h=pi/2,metal=0x312f2c,light=0xded6c0,grey=0x968980,sand=0xdac287
const copper=0xbf7e5a,pearl=0xe6d9c8,shadow=0x675851,trim=0x51483e
const entrance=[413.189,296.106,408.388,296.106,408.388,294.836,403.876,294.836,403.876,296.922,401.312,296.922,401.312,294.732,395.853,294.732,395.853,296.119,391.348,296.119,391.348,315.214,393.138,315.214,393.138,319.116,398.938,319.116,398.938,329.316,411.472,329.316,411.472,325.276,413.189,325.276,413.189,318.185,411.568,318.185,411.568,314.188,413.189,314.188]
const town=[424.021,336.843,419.304,336.843,419.304,338.479,416.248,338.479,416.248,337.614,410.191,337.614,410.191,338.502,406.619,338.502,406.619,332.426,400.674,332.426,400.674,338.457,399.497,338.457,399.497,344.665,401.959,344.665,401.959,349.318,410.19,349.318,410.19,348.492,418.397,348.492,418.397,347.966,424.021,347.966]
const lowered=new WeakSet()
// This entrance runs across two grass tiles. Cut the rendered grass
// only, with its own side walls and a closed arm at sidewalk grade.
function recess(data,a){
 let A=-1,B=-1
 data.s?.forEach(([k,p,...holes],i)=>{
  if(k!==0||holes.length||p.length!==8||p[0]!==380||p[4]!==456||data.cutwalk?.[i])return
  if(p[3]===304&&p[5]===304&&p[1]<294&&p[7]<294)A=i
  if(p[1]===304&&p[7]===304&&p[3]>318&&p[5]>318)B=i
 })
 if(A===-1||B===-1)return
 data.cutwalk??={}
 const left=418.871,right=424.387
 const top=data.s[A][1].slice(),bottom=data.s[B][1].slice()
 top.splice(4,0,left,304,left,296.178,right,296.178,right,304)
 bottom.push(right,304,right,314.276,left,314.276,left,304)
 data.cutwalk[A]=[[0,top]]
 data.cutwalk[B]=[[0,bottom]]
 lowered.add(a)
}
export function install430(data){
 const a=data.b.find(r=>r[0]===66778)
 if(a){
  // The city's exterior trace includes the room over the drive and
  // the two balconies over the front porch. Leave the ground open.
  recess(data,a)
  a[4]=entrance.slice()
  a[5]=0;a[6]=7.762
  if(a[11]?.[2])a[11][2]=[3.062,-2.41,19.713,[-7.847,-.48]]
 }
 const b=data.b.find(r=>r[0]===66779)
 if(b)b[4]=town.slice()
}
function volume(f,x,z,X,Z,b,t,c,m=M.STUCCO){
 skin(f,(x+X)/2,(z+Z)/2,X-x,Z-z,b,t,c,m)
}
function eaves(f,l,x,z,X,Z,y){
 const w=X-x,d=Z-z,q=f.sub((x+X)/2,(z+Z)/2)
 q.box(0,y-.128,0,w,.201,d,light,M.STUCCO)
 q.box(0,y-.035,0,w+.082,.147,d+.083,metal,M.METAL,31)
 q.flat(0,y+.049,0,w-.174,d-.143,pearl,M.AGGREGATE)
 if(!l)return
 q.box(0,y-.116,0,w+.049,.033,d+.079,shadow,M.METAL,31)
 for(let s of pair)q.box(0,y+.07,s*(d-.087)*.5,w,.073,.133,metal,M.METAL)
}
function solar(f,l,x,z,n,t,y){
 const u=2.186,d=1.161,w=n*u,b=t*d
 f.box(x+w/2,y+.162,z+b/2,w,.125,b,0x625f55,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++)for(let j=0;j<t;j++)f.flat(x+(i+.5)*u,y+.232,z+(j+.5)*d,u-.036,d-.028,tint(0x444644,.92+.045*((i*3+j*7)%4)),M.CHROME)
}
// Three-light bronze casements and the much narrower upper vents.
function sash(q,l,w,t,n=2,y=.994,shade=0,cross=.531){
 const a=t-y
 slider(q,l,0,(y+t)/2,0,w,a,n,metal,shade,0xa8a7a1)
 if(cross){
  q.box(0,t-cross,.064,w+.044,.066,.089,metal,M.METAL,29)
  if(l===2)q.front(0,t-cross+.041,.092,w-.09,.018,shadow)
 }
 if(l===2)for(let s of pair){
  q.box(s*w*.5,(t+y)/2,.071,.064,a+.123,.102,metal,M.METAL,29)
  q.box(s*(w*.5-.051),(t+y)/2,.069,.021,a+.032,.026,trim,M.METAL,29)
 }
}
function planks(q,l,w,b,t){
 q.front(0,(b+t)/2,.012,w,t-b,copper,M.MAPLE,[0,0,w/3.56,(t-b)/1.585])
 if(l!==2)return
 const R=rng(w+t*4.74),n=round((t-b)/.161)
 for(let i=0;i<n;i++){
  const y=b+(t-b)*i/n
  q.front(0,y,.019,w,.008,tint(copper,R.b(.617,.884)))
  if(i%3===2)q.front(R.b(-w*.46,w*.46),y+.085,.018,.008,.159,tint(copper,.834))
 }
}
function balcony(q,l,w,b,y){
 q.box(0,y-.124,-b/2,w+.106,.256,b+.077,light,M.STUCCO)
 q.box(0,y-.087,-b/2,w+.134,.218,b+.177,metal,M.METAL,31)
 q.flat(0,y+.034,-b/2,w-.081,b-.083,0xb9a084,M.PLANK)
 for(let [g,d] of [[q,w],[q.sub(-w/2,-b/2,h),b],[q.sub(w/2,-b/2,-h),b]]){
  g.box(0,y+1.067,0,d+.081,.054,.079,metal,M.METAL)
  g.box(0,y+.148,0,d,.037,.049,metal,M.METAL)
  const n=max(1,round(d/1.67))
  for(let i=0;i<=n;i++)g.box(d*(i/n-.5),y+.521,0,.066,1.136,.061,metal,M.METAL,31)
  if(!l)continue
  g.box(0,y+.927,0,d,.035,.041,metal,M.METAL)
  const m=round(d/(l===2?.126:.196))
  for(let i=1;i<m;i++)g.box(d*(i/m-.5),y+.577,0,.027,.991,.028,trim,M.METAL,15)
  if(l===2)for(let i=0;i<n;i++)g.box(d*((i+.5)/n-.5),y-.174,.094,.079,.103,.024,trim,M.METAL,29)
 }
}
function number(q,l,label){
 if(!l)return
 for(let i=0;i<3;i++)letters(q,0,2.737-.316*i,.035,.234,.307,label[i],metal,'Sans',380,0)
}
function lamp(q,l){
 q.box(0,1.981,.079,.201,.568,.148,metal,M.METAL)
 if(!l)return
 q.front(0,1.981,.158,.136,.492,0xffe4b0,M.GLOW)
 for(let s of pair)q.sub(s*.104,0,-s*h).front(-s*.071,1.981,0,.087,.468,0xecba81,M.GLOW)
}
function lobby(q,l){
 sash(q,l,2.281,2.817,2,.182,0,.488)
 if(!l)return
 q.box(0,.274,.089,2.271,.18,.107,metal,M.METAL)
 q.box(0,1.089,.087,2.247,.083,.148,metal,M.METAL)
 for(let s of pair){
  let x=s*.114
  q.pipe([x,.896,.18],[x,1.421,.18],.022,light,M.CHROME)
  for(let y of [.946,1.372])q.pipe([x,y,.081],[x,y,.185],.018,light,M.CHROME)
 }
 q.flat(0,.181,.494,1.711,.855,0x554c41,M.FABRIC)
}


// The pale sculpture on its round stone base by the lobby, with separate
// curved leaves and a folded edge. The plaque is intentionally illegible.
function sculpture(q,l){
 const white=0xf4efe7
 q.flat(0,.151,-.303,2.737,2.868,0xbc9b75,M.GRAVEL)
 q.pole(0,0,.147,.227,.325,shadow,M.METAL,.371,11)
 q.pole(0,0,.363,.104,.609,0xcabab0,M.TRAVERTINE,.602,l?22:10)
 for(let [x,z,r,H,W,k,ang] of [[-.191,-.061,.413,2.872,.257,-.221,-.21],[.022,.056,.537,2.249,.245,.571,.16],[.076,.149,.482,1.953,.184,.667,.313],[.118,.221,.411,1.658,.15,.526,.452]]){
  const f=q.sub(x,z,ang,.465),n=l===2?14:8,m=l===2?13:6
  function p(i,j){
   let a=i/n,t=2*pi*j/m,v=cos(t),w=sin(t)
   const extent=(.472+.603*sin(pi*a))*(1-.719*a**8)
   const u=r*(v*extent-.276*sin(5.34*a))
   const Y=H*a+.047*v*(a**4)
   const Z=W*extent*w+.147*sin(a*5.537)+.107*a
   return f.p(u*.723+k*(a**4-.115),Y,Z)
  }
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   f.b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),white,M.MATTE)
  }
  for(let j=0;j<m;j++)f.b.tri(f.p(.885*k+.161*r,H+.057,.011),p(n,j+1),p(n,j),white,M.MATTE)
 }
 if(l===2){
  q.box(0,.275,.616,.392,.126,.026,light,M.METAL)
  for(let i=0;i<4;i++)q.front(0,.301-.026*i,.631,.291-(i===3?.16:0),.009,shadow)
  for(let s of pair){
   q.pipe([s*.749,.144,.684],[s*.684,.291,.594],.033,trim,M.METAL)
   q.pipe([s*.713,.233,.649],[s*.631,.334,.561],.066,metal,M.METAL)
  }
 }
}
function front(f,l){
 volume(f,391.348,296.119,398.937,315.214,.042,6.309,sand)
 volume(f,395.853,294.732,401.312,296.926,.041,6.371,copper)
 volume(f,398.918,296.922,411.568,329.316,.049,6.34,grey)
 volume(f,393.138,315.189,398.974,319.116,.047,6.325,grey)
 volume(f,403.876,294.836,408.388,296.933,.037,3.252,grey)
 volume(f,408.384,296.106,413.189,311.612,.033,3.191,grey)
 volume(f,403.837,294.79,408.417,296.989,3.167,6.37,sand)
 volume(f,408.414,296.011,413.221,311.64,3.171,6.376,sand)
 volume(f,411.451,311.58,413.177,314.188,.047,6.312,sand)
 volume(f,411.472,318.185,413.189,325.276,.045,6.381,copper)
 volume(f,411.417,318.29,414.449,325.153,.023,3.083,grey)
 eaves(f,l,390.812,295.481,396.207,315.819,6.488)
 eaves(f,l,395.056,294.061,409.041,307.918,6.471)
 eaves(f,l,408.8,295.414,413.82,303.674,6.453)
 eaves(f,l,393.982,305.185,414.527,319.991,6.422)
 eaves(f,l,398.679,319.738,414.849,330.046,6.487)
 volume(f,395.656,299.929,410.967,317.862,6.291,9.319,grey)
 volume(f,394.379,299.594,398.433,318.757,6.292,9.285,copper)
 volume(f,397.338,297.927,409.139,300.524,6.302,9.303,grey)
 volume(f,410.001,303.072,412.564,310.144,6.315,9.354,copper)
 volume(f,399.291,316.645,412.468,322.342,6.322,9.331,sand)
 volume(f,399.258,322.164,402.185,329.354,6.306,9.299,copper)
 eaves(f,l,393.667,298.953,397.981,319.128,9.498)
 eaves(f,l,396.634,297.291,409.818,319.238,9.469)
 eaves(f,l,409.051,302.346,413.194,310.793,9.53)
 eaves(f,l,398.708,311.632,411.664,316.004,9.504)
 eaves(f,l,398.775,315.036,413.185,322.94,9.48)
 eaves(f,l,398.726,322.41,402.633,329.95,9.46)
 f.box(401.649,9.964,299.234,2.447,.862,1.231,sand,M.STUCCO)
 f.box(406.31,9.974,321.147,2.865,.858,1.223,sand,M.STUCCO)
 for(let k=0;k<4;k++)for(let z of [303.982,310.673,316.935,320.622]){
  f.box(400.083+k*2.74,10.297,z,.104,1.615,.128,metal,M.METAL)
 }
 for(let k=0;k<4;k++)f.box(400.083+k*2.74,10.683,312.677,.115,.159,19.777,shadow,M.METAL)
 solar(f,l,394.341,300.067,2,15,9.47)
 solar(f,l,399.547,302.686,3,17,10.624)
 solar(f,l,406.325,302.697,3,6,10.644)
 solar(f,l,406.327,314.749,3,6,10.641)
 solar(f,l,399.683,327.358,1,2,9.477)
 // Street frontage. Numbers are individually cut on the two piers.
 const north=(x,z,b=0)=>f.sub(x,z,pi,b)
 planks(north(398.582,294.732),l,5.457,.216,6.31)
 planks(f.sub(401.312,295.843,-h),l,2.195,.22,6.318)
 for(let [x,num] of [[400.749,'430'],[404.129,'432']]){
  f.box(x,1.692,293.314,.398,3.079,.464,grey,M.STUCCO,31)
  f.box(x,.249,293.314,.423,.193,.504,trim,M.METAL)
  number(north(x,293.078),l,num)

 }
 lobby(north(402.598,296.919),l)
 lamp(north(401.049,294.712),l)
 if(l){
  touchpad(f.sub(403.864,295.401,h),l)
  f.box(403.816,1.433,295.753,.12,.269,.221,0x97392b,M.METAL)
  for(let x of [401.957,403.17])f.pole(x,294.449,3.022,.03,.067,0xffe0ad,M.GLOW)
 }
 sash(north(394.69,296.118),l,.864,6.109,1,.588,-.16,.562)
 sash(north(392.39,296.118),l,1.232,2.877,2,.938,.46,.537)
 sash(north(392.39,296.118,3.168),l,1.222,2.814,2,1.13,.201,.449)
 sash(north(406.169,294.834),l,3.067,2.814,3,.869,-.12,.507)
 sash(north(406.216,294.786,3.138),l,2.628,2.962,3,.783,.185,.509)
 for(let x of [409.188,411.474])sash(north(x,296.11),l,x>410?2.629:.649,2.849,x>410?3:1,x>410?.202:2.343,0,x>410?.516:0)
 sash(north(411.004,296.011,3.142),l,3.056,2.947,3,.171,-.207,.498)
 volume(f,401.289,295.261,403.903,297.003,3.206,6.317,sand)
 // Narrow opening to the lobby below the full-depth deck.
 f.box(402.331,3.11,295.276,4.361,.243,3.396,light,M.STUCCO)
 sash(north(402.588,295.253,3.238),l,2.288,2.837,3,.152,-.401,.516)
 balcony(north(402.335,292.893),l,4.299,2.402,3.283)
 balcony(north(411.011,293.564),l,4.448,2.47,3.227)
 f.box(413.021,1.581,293.879,.251,3.031,.318,sand,M.STUCCO)
 f.box(413.106,1.534,295.161,.159,2.84,2.372,sand,M.STUCCO)
 for(let [x,w,n] of [[398.659,1.555,2],[401.423,.967,1],[405.04,2.492,3],[407.961,1.136,2]])sash(north(x,297.928,6.38),l,w,2.721,n,1.063,.253,0)
 for(let x of [403.916,408.338]){
  f.pole(x,294.685,3.162,2.803,.054,metal,M.METAL)
  f.pipe([x,5.937,294.685],[x,6.349,294.052],.051,metal,M.METAL)
 }
 // Twin dark railings around the roof patios and small furnishings.
 if(l){
  for(let x of [401.052,403.292,409.842,412.135])chair(f.sub(x,294.544,(x%2-.8)*.735+pi,x<405?3.311:3.26),l,trim,metal)
 }
 // Building garden, path to the two front doors and low privacy wall.
 f.flat(402.458,.151,294.825,3.136,4.341,0xb5a590,M.HERRINGBONE)
 f.flat(396.144,.126,293.801,9.267,2.134,0x57473a,M.SOIL)
 f.flat(408.819,.127,293.62,9.336,1.596,0x5b493b,M.SOIL)
 f.box(406.351,.413,294.074,4.307,.657,.161,grey,M.STUCCO)
 f.flat(406.347,.652,294.461,4.191,.443,0x654e3e,M.SOIL)
 f.box(410.88,.526,293.701,4.838,.827,.197,sand,M.STUCCO)
 f.flat(410.728,.149,294.919,4.781,2.477,0xb2a896,M.CONCRETE)
 f.box(413.669,.447,295.734,.144,.724,5.961,grey,M.STUCCO)
 f.box(413.548,.474,293.607,.617,.795,1.402,grey,M.STUCCO)
 f.box(413.493,.46,292.891,.62,.781,.134,grey,M.STUCCO)
 f.box(413.514,.499,294.828,.791,.713,1.269,grey,M.STUCCO)
 sculpture(north(398.037,293.841),l)
 if(!l)return
 const R=rng(431.362)
 gardenTree(f,404.953,293.401,2.729,1.39,0x72814a,73,l)
 for(let x of [409.399,410.364,411.311,412.258,413.152]){
  bush(f,x,.142,293.182,.463,R.b(.416,.864),R.pick([0x788348,0x66733e,0x587444]),R,l)
 }
 for(let i=0;i<8;i++)bush(f,404.627+.516*i,.597,294.485,.304,.47,0x586947,R,l)
 for(let i=0;i<9;i++)tuft(f,391.864+.519*i,.143,294.974,.553,.41,0x5d693c,R)
 for(let i=0;i<3;i++){
  let x=399.946+.153*i
  f.pole(x,293.428,.129,.328,.037,0xada091,M.METAL,.041,7)
  f.pole(x,293.428,.452,.091,.06,light,M.METAL,.041,7)
  f.ball(x,.551,293.428,.057,0x957355,M.METAL,.071,.061)
 }
}


// A long strip of pale pavers follows the low wall under the paired
// living rooms, past the garden and around the corner of the motor court.
function court(f,l,hasRamp){
 const east=(x,z,b=0)=>f.sub(x,z,-h,b),west=(x,z,b=0)=>f.sub(x,z,h,b)
 const north=(x,z,b=0)=>f.sub(x,z,pi,b)
 f.flat(416.757,.146,308.697,3.944,32.612,0xc4b7a9,M.HERRINGBONE)
 f.flat(417.069,.147,292.362,4.155,6.362,0xbcae9c,M.CONCRETE)
 f.flat(421.565,.149,292.823,5.561,6.804,0xb2a79b,M.CONCRETE)
 for(let x of [414.818,417.348,418.796,421.207,424.303])f.flat(x,.152,292.354,.019,6.317,shadow)
 for(let z of [291.218,293.354,295.461])f.flat(419.763,.158,z,9.139,.017,shadow)
 // Concrete slopes below the common terrace. A slatted garage door
 // recedes under its edge. The adjacent pedestrian route stays level.
 const profile=hasRamp?[[296.191,.148],[298.638,-.044],[312.461,-2.328],[314.331,-2.451]]:[[296.191,.148],[314.331,.138]]
 for(let j=1;j<profile.length;j++){
  const [z,y]=profile[j-1],[Z,Y]=profile[j]
  f.b.quad(f.p(418.769,Y,Z),f.p(424.434,Y,Z),f.p(424.434,y,z),f.p(418.769,y,z),0xa8a196,M.CONCRETE,null,null,[.39,.39,.94,.94])
 }
 const floor=hasRamp?-2.469:.073
 f.box(421.623,(1.097+floor)/2,313.795,5.582,1.097-floor,1.307,0x332e2c,M.METAL,31)
 f.box(421.524,.638,312.818,5.593,.366,3.129,grey,M.STUCCO)
 f.box(421.513,.806,311.357,5.617,.734,.439,grey,M.STUCCO)
 for(let [x,z,d] of [[418.861,305.232,18.134],[424.382,305.319,18.372]]){
  f.box(x,(floor+.884)/2,z,.174,.884-floor,d,grey,M.STUCCO,31)
  f.box(x,.934,z,.235,.103,d+.114,light,M.CONCRETE)
  const n=round(d/1.624)
  if(l)for(let i=0;i<=n;i++)f.box(x,1.134,z+d*(i/n-.5),.064,.455,.072,metal,M.METAL,31)
  f.box(x,1.351,z,.098,.066,d,metal,M.METAL)
 }
 f.box(424.103,.576,296.218,.339,.921,.416,grey,M.METAL)
 f.box(421.502,.851,296.192,5.278,.104,.074,pearl,M.METAL)
 if(l){
  for(let x=419.011;x<423.824;x+=.489)f.box(x,.855,296.192,.217,.096,.079,0xa6492f,M.PLA)
  for(let x=419.12;x<424.141;x+=.169)f.box(x,(floor+.827)/2,313.122,.067,.821-floor,.117,trim,M.METAL)
  for(let i=0;i<11;i++)f.flat(421.644,.153,295.547+.029*i,5.301,.023,i%2?metal:grey)
  if(hasRamp)for(let z=299.032;z<311.41;z+=2.689){
   const y=-.044-(z-298.638)*.1652
   f.beam([418.981,y+.006,z],[424.279,y+.006,z],.016,.031,shadow,M.CONCRETE)
  }
 }
 volume(f,413.147,303.557,420.037,311.149,3.239,6.356,copper)
 // Soffit visible from under the bridge and the sunken parking entry.
 f.box(416.417,3.182,307.341,7.422,.152,7.636,light,M.STUCCO)
 eaves(f,l,412.611,302.899,420.649,311.82,6.491)
 planks(north(416.584,303.557),l,6.901,3.233,6.294)
 planks(east(420.037,307.351),l,7.602,3.27,6.321)
 planks(f.sub(416.576,311.149),l,6.91,3.247,6.29)
 sash(north(418.381,303.54),l,2.936,5.98,3,4.137,0,.553)
 for(let z of [304.452,306.39,309.42])sash(east(420.052,z),l,z<306.6?.792:1.834,5.963,z<306.6?1:2,4.115,.18,z>306.6?.479:0)
 for(let x of [414.861,418.256])sash(f.sub(x,311.166),l,2.307,5.983,2,4.157,-.19,.521)
 letters(north(418.542,303.53),0,3.573,.032,1.456,.272,'436 434',metal,'Sans',516,3)
 for(let k=0;k<6;k++){
  let z=303.854+k*1.38
  f.box(419.269,1.68,z,.492,3.143,.506,grey,M.STUCCO,31)
  f.box(419.19,.889,z,.283,1.64,1.467,grey,M.STUCCO,31)
  if(l)f.pole(416.179,z,3.084,.041,.063,0xffdb9f,M.GLOW)
 }
 for(let z of [298.332,301.635])sash(east(413.189,z),l,z<299?1.822:2.933,2.839,z<299?2:3,z<299?2.365:.885,-.15,z<299?0:.525)
 for(let z of [305.277,307.333,310.044])sash(east(413.184,z),l,z>307?1.892:1.367,2.822,2,.796,.291,.523)
 for(let z of [299.354,301.741])sash(east(413.221,z,3.159),l,z<300?2.873:1.081,2.864,z<300?3:1,z<300?.928:2.34,-.067,z<300?.49:0)
 sash(east(413.179,312.452),l,1.972,2.719,2,.827)
 sash(east(413.186,312.706,3.181),l,2.079,2.681,2,1.029,0,0)
 planks(east(412.564,306.642),l,7.065,6.425,9.332)
 for(let z of [304.772,308.502])sash(east(412.573,z,6.359),l,2.663,2.767,3,.7,.187,.504)
 for(let z of [320.429,323.408])sash(east(414.44,z),l,2.353,2.865,2,.852,.19,.514)
 for(let z of [320.416,323.444])sash(east(413.175,z,3.237),l,2.33,2.727,2,.263,.259,.516)
 balcony(east(414.717,321.691),l,6.721,1.682,3.214)
 sash(east(411.554,316.134),l,2.48,2.753,2,.193,0,.586)
 balcony(east(413.197,316.218),l,3.669,1.873,3.212)
 // Continuous planter and tiny rectangular downlights on its face.
 f.box(414.762,.467,303.427,.127,.713,21.014,grey,M.STUCCO,31)
 f.box(414.068,.456,293.036,1.443,.698,.128,grey,M.STUCCO,31)
 f.box(414.016,.357,303.741,1.433,.523,20.946,0x564333,M.SOIL,31)
 f.box(414.039,.461,314.082,1.521,.699,.116,grey,M.STUCCO,31)
 f.box(414.623,.371,321.702,.142,.51,6.871,grey,M.STUCCO,31)
 if(l){
  const R=rng(412.749)
  for(let j=0;j<22;j++){
   let z=293.534+.942*j
   bush(f,414.079,.575,z,.513,R.b(.435,.892),R.pick([0x6d7540,0x495c3b,0x6c7449]),R,l,j%8===3?0xdaa1a6:0)
   tuft(f,414.425,.587,z,.31,.213,0x677745,R)
   if(j%4===0){
    f.box(414.835,.498,z,.029,.143,.169,trim,M.METAL)
    east(414.854,z).front(0,.446,0,.138,.039,0xf7cf89,M.GLOW)
   }
  }
 }
 if(l)for(let x of [403.843,408.349]){
  sash(f.sub(x,329.318),l,2.158,2.948,2,.471,.391,.413)
  sash(f.sub(x,329.316,0,3.116),l,2.261,2.764,2,.642,.523,.547)
 }
 for(let z of [298.181,301.373,305.154,308.371,312.282])for(let i of [0,1]){
  sash(west(391.348,z,3.19*i),l,1.741,2.704,2,1.011,.431,0)
 }
 for(let z of [301.151,304.883,307.468,310.547,316.537]){
  sash(west(394.373,z,6.331),l,1.853,2.694,2,.715,.523,.379)
 }
 border(f.sub(390.239,305.513,h),l,22.813,1.338,1.499,0x415531,0,725,true)
}


function patio(f,l){
 f.flat(421.253,.143,324.742,6.717,21.351,0xb89a77,M.GRAVEL)
 f.box(424.916,1.042,320.393,.109,1.876,46.56,0xac6b4c,M.PLANK,31)
 for(let z=297.17;z<343.677;z+=1.879){
  f.box(424.813,1.041,z,.154,2.019,.161,0x92533b,M.PLANK,31)
  if(l===2)for(let i=1;i<11;i++)f.sub(424.855,z+.171*i,h).front(0,1.052,0,.009,1.798,shadow)
 }
 f.box(424.865,1.968,320.341,.166,.091,46.485,0xb37756,M.PLANK)
 f.box(424.868,.216,320.379,.149,.154,46.447,0x98593e,M.PLANK)
 // Terrace, pale timber pergola and planters.
 for(let x of [418.978,424.051]){
  f.box(x,2.857,317.757,.187,.248,7.416,grey,M.PLANK)
  for(let z of [314.698,320.815])f.box(x,1.438,z,.182,2.833,.194,grey,M.PLANK,31)
 }
 for(let i=0;i<12;i++)f.box(421.471,2.996,314.119+.655*i,6.022,.247,.133,0xb6aea6,M.PLANK)
 f.box(421.616,.477,314.47,5.281,.72,.381,grey,M.STUCCO)
 f.box(421.61,.874,314.47,5.445,.081,.476,light,M.STONE)
 border(f.sub(424.298,324.182,h),l,18.241,.985,1.302,0x526543,0,413,false)
 if(!l)return
 const R=rng(473.842)
 for(let z of [316.697,320.953,325.003,329.814]){
  const a=f.sub(418.659,z)
  a.pole(0,0,.142,.811,.384,trim,M.METAL,.508,7)
  a.pole(0,0,.955,.046,.527,metal,M.METAL,.498,7)
  a.pole(0,0,1.003,.009,.458,0x493d32,M.SOIL,.446,7)
  a.pole(0,0,1.011,.827,.041,trim,M.BARK,.019,6)
  bush(a,0,1.455,0,.682,1.523,0x587043,R,l)
  for(let j=0;j<6;j++){
   const t=2*pi*j/6
   bush(a,.389*cos(t),.942,.394*sin(t),.229,.361,0x5f7449,R,l,j%2?0xfffaed:0xe7d6a8)
  }
 }
 for(let z of [316.837,320.884,325.07]){
  const q=f.sub(421.189,z)
  q.box(0,.924,0,2.185,.081,.911,metal,M.METAL)
  for(let i=0;i<8;i++)q.box(0,.987,(i-3.5)*.111,2.177,.056,.102,0x896044,M.PLANK,31)
  for(let s of pair)for(let t of pair){
   q.beam([s*.972,.883,t*.396],[s*1.031,.151,t*.442],.059,.063,metal,M.METAL)
   chair(q.sub(s*.552,1.049*t,(t>0?pi:0)+R.b(-.147,.169),.145),l,0x966b4d,metal)
  }
 }
 for(let z of [317.323,322.027,328.199])bench(f.sub(423.412,z,h),2.041,l,0x9a6744,metal)
}
export function forest430(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  const rect=(...a)=>nav.rect(f,...a,.061)
  rect(398.192,293.953,1.046,1.062)
  rect(402.602,296.953,2.559,.347)
  for(let x of [400.749,404.129])rect(x,293.417,.39,.469)
  rect(409.103,294.619,9.173,2.161)
  rect(414.021,303.621,1.464,21.057)
  rect(414.039,321.71,1.194,6.838)
  rect(421.633,305.271,5.774,18.526)
  rect(424.771,321.536,.372,54.761)
  for(let z of [314.698,320.815])rect(418.978,z,.213,.215)
  for(let z of [316.697,320.953,325.003,329.814])nav.disc(418.659,z,.538)
  for(let z of [316.837,320.884,325.07])rect(421.189,z,2.318,2.848)
  for(let z of [317.323,322.027,328.199])rect(423.412,z,.543,2.041)
  return
 }
 front(f,l)
 court(f,l,lowered.has(r))
 patio(f,l)
}
function garage(q,l,w){
 q.box(0,1.421,.06,w+.091,2.583,.218,metal,M.METAL,31)
 q.box(0,1.347,.161,w,2.389,.089,0x736963,M.METAL,29)
 for(let i=1;i<5;i++)q.front(0,.152+i*.481,.209,w,.015,trim)
 for(let s of pair)lamp(q.sub((w/2+.193)*s,.021),l)
 if(l){
  q.flat(0,.158,.263,w+.121,.71,light,M.CONCRETE)
  q.front(0,.22,.211,w,.093,metal)
 }
}
export function town434(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,418.429,336.296,1.91,.298)
  nav.rect(f,423.93,340.559,.246,5.843)
  nav.rect(f,406.643,330.884,.298,3.238)
  nav.rect(f,407.311,336.519,.331,.369)
  nav.rect(f,406.619,335.441,.329,6.219)
  return
 }
 const north=(x,z,y=0)=>f.sub(x,z,pi,y)
 f.flat(413.853,.157,331.89,10.022,13.653,0xc6b3a1,M.HERRINGBONE)
 f.flat(415.31,.164,335.356,16.832,6.683,0xbfa991,M.HERRINGBONE)
 f.flat(409.095,.156,330.89,11.182,3.119,0xb69f89,M.HERRINGBONE)
 f.flat(422.167,.149,335.818,5.211,2.217,0x684737,M.SOIL)
 f.flat(400.074,.146,335.196,1.032,7.142,0xae9987,M.HERRINGBONE)
 f.flat(422.622,.145,342.015,4.38,10.033,0xbca585,M.HERRINGBONE)
 volume(f,399.497,338.457,410.219,344.665,.043,6.633,grey)
 volume(f,400.674,332.426,406.619,338.469,.038,3.211,grey)
 volume(f,401.959,344.659,410.19,349.318,.04,6.654,sand)
 volume(f,410.19,337.614,416.248,348.492,.041,6.678,grey)
 volume(f,416.213,338.479,419.315,348.491,.042,6.697,sand)
 volume(f,419.304,336.843,424.021,347.966,.042,6.679,copper)
 volume(f,399.666,335.767,403.837,339.211,3.131,6.84,sand)
 volume(f,407.899,336.916,410.253,340.012,3.212,6.778,copper)
 eaves(f,l,399.078,335.103,424.643,345.681,6.863)
 eaves(f,l,401.446,345.013,418.803,349.904,6.851)
 eaves(f,l,418.129,345.097,424.672,348.619,6.836)
 eaves(f,l,400.202,335.107,424.372,338.038,6.798)
 f.box(404.216,3.174,333.102,9.083,.214,3.142,light,M.STUCCO)
 volume(f,400.417,338.159,402.536,340.641,6.568,7.378,sand)
 for(let z of [338.746,345.511])solar(f,l,402.5,z,9,z<340?5:2,6.862)
 // Twin and single garage bays with slim dark sconces and a short brise-soleil.
 garage(north(413.234,337.611),l,5.438)
 const side=f.sub(406.612,335.435,-h)
 garage(side,l,5.097)
 f.box(406.611,1.347,331.875,.256,2.462,1.127,grey,M.STUCCO)
 f.box(406.616,2.56,331.792,.416,.099,1.292,light,M.STONE)
 curbGate(f.sub(406.627,330.332,-h),l,1.852,1.902,metal,.126)
 sash(f.sub(403.837,337.362,-h,3.388),l,2.793,2.884,3,.129,-.187,.509)

 f.box(413.051,3.232,337.168,7.016,.263,1.793,grey,M.STUCCO)
 f.box(413.036,3.126,336.329,6.985,.176,.199,trim,M.METAL)
 for(let i=0;i<11;i++)f.box(410.197+i*.576,3.338,336.898,.101,.12,1.71,light,M.PLANK)
 for(let x of [419.011,418.342,417.673]){
  f.box(x,1.761,336.287,.228,3.109,.286,grey,M.STUCCO,31)
  f.box(x,.22,336.287,.256,.181,.316,trim,M.METAL)
 }
 f.box(418.391,.739,336.601,1.878,1.153,.137,copper,M.PLANK)
 f.box(418.397,1.341,336.601,1.921,.071,.214,light,M.STONE)
 f.box(419.794,3.197,337.198,7.622,.253,2.806,light,M.STUCCO)
 number(north(417.669,336.122),l,'436')
 f.box(407.313,1.704,336.518,.311,3.127,.364,grey,M.STUCCO)
 number(north(407.308,336.329),l,'434')
 f.box(408.591,3.173,337.178,3.923,.29,2.729,light,M.STUCCO)
 for(let [x,z] of [[417.274,338.479],[408.684,338.457]]){
  sash(north(x,z),l,1.138,2.788,1,.169,0,.491)
  if(x<410)lamp(north(x+.837,z),l)
  touchpad(north(x+.684,z),l)
 }
 // Return walls are natural wood on one side and ochre on the other.
 planks(north(421.653,336.841),l,4.716,.272,6.665)
 planks(f.sub(424.021,342.403,-h),l,11.112,.282,6.624)
 planks(north(409.082,336.915),l,2.354,3.349,6.632)
 sash(north(422.515,336.826),l,2.686,2.988,3,1.249,.184,0)
 sash(north(422.095,336.826),l,1.735,1.169,2,.612,0,0)
 for(let [x,z,w,n,a,c] of [[423.125,336.813,.771,1,.283,.486],[420.696,336.813,.815,1,.243,.488],[418.046,338.476,1.741,2,1.127,.447],[414.505,337.613,.86,1,1.064,0],[412.503,337.613,1.762,2,1.014,0],[409.127,336.89,1.663,2,.207,.556],[405.621,338.45,2.261,3,1.013,0],[401.243,335.762,2.194,2,.246,.615]]){
  sash(north(x,z,3.386),l,w,2.974,n,a,.214,c)
 }
 balcony(north(421.782,334.883),l,4.631,2.053,3.349)
 balcony(f.sub(407.152,335.279,-h),l,6.078,3.334,3.391)
 f.box(403.724,3.177,332.341,6.83,.281,.344,metal,M.METAL)
 for(let x of [406.448,410.599,416.567,421.387])for(let y of [0,3.298]){
  const z=x<410?349.32:x>419?347.967:348.493
  sash(f.sub(x,z,0,y),l,2.371,2.938,2,y?.977:.327,-.342,.456)
 }
 if(!l)return
 const R=rng(436.431)
 for(let j=0;j<6;j++)tuft(f,419.965+.733*j,.141,336.379,.925,.523,0x637542,R)
 for(let x of [420.641,422.856])chair(f.sub(x,335.813,pi+(x<421?.41:-.427),3.382),l,grey,metal)
 for(let z of [339.177,341.809,344.816,346.941])for(let b of [0,3.33])sash(f.sub(424.044,z,-h,b),l,1.594,2.722,2,.945,.281,.44)
}

