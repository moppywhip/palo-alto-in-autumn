// South end of the covered walk. The enclosed upper connector and the
// theatre proper are drawn with the service block. This is the public
// side beneath the high, stepped niche.
import {pi,M,sin,cos,tint} from './palette.js'
import {atStage,half,pierX} from './varsityPlan.js'
import {lime,cream,stone,scrollTop,niche} from './varsityPortal.js'

const metal=M.METAL,ivory=M.LIMESTONE,sides=[-1,1],oak=0xad7843
const brown=0x53382d,iron=0x463d32,bronze=0xa4874b

function transom(q,l){
 const y=2.503
 q.arch(0,.14,.064,1.838,3.277,0x63483b,M.STUCCO)
 q.arch(0,.23,.069,1.724,3.118,lime,M.STUCCO)
 q.ring(0,y,.075,.844,.843,.061,0x845e3c,ivory,16)
 for(let s of sides){
  q.box(s*.882,1.353,.081,.072,2.324,.046,oak,M.PLANK)
  q.box(s*.927,1.353,.065,.042,2.331,.048,brown,M.PLANK)
 }
 // A small, empty baroque cartouche above each pair of leaves.
 if(l){
  q.disk(0,2.927,.084,.113,.169,cream,ivory,14)
  q.ring(0,2.927,.092,.114,.169,.019,brown,M.METAL,18,0,2*pi)
  for(let s of sides){
   q.ring(.116*s,2.992,.095,.047,.071,.013,iron,metal,11,-pi/2,1.5*pi)
   q.ring(s*.097,2.836,.102,.034,.061,.018,iron,metal,10,-pi/2,1.5*pi)
   q.pipe([0,2.772,.124],[s*.032,2.709,.119],.02,brown,metal,.017,5)
  }
  q.ball(0,3.136,.091,.034,bronze,metal,.059,.037,6)
 }
}
function doubleDoors(q,l){
 transom(q,l)
 q.box(0,2.455,.091,1.754,.103,.068,oak,M.PLANK)
 q.box(0,2.533,.079,1.826,.048,.073,brown,M.PLANK)
 for(let s of sides){
  const f=q.sub(s*.421,.093)
  f.box(0,1.267,.006,.828,2.231,.043,tint(oak,s===1?.966:1.04),M.PLANK,29)
  f.front(0,1.425,.032,.598,1.623,0x302319,M.PLANK)
  f.front(0,1.424,.042,.557,1.582,0x434039,M.GLASS)
  f.front(0,.259,.041,.821,.184,0xa18962,metal)
  if(l){
   for(let u of sides)f.box(u*.293,1.423,.041,.018,1.611,.031,0xbd915f,M.PLANK)
   for(let y of [.627,2.23])f.box(0,y,.054,.607,.022,.021,0xb38b5b,M.PLANK)
   const x=-s*.353
   f.box(x,1.203,.046,.062,.353,.014,0x765735,metal)
   for(let y of [1.073,1.333])f.pipe([x,y,.053],[x,y,.118],.019,bronze,metal,.014,6)
   f.pipe([x,1.059,.118],[x,1.355,.118],.015,bronze,metal,.016,7)
   f.disk(x,1.468,.058,.026,.026,0x453922,metal,8)
   f.front(0,.448,.041,.627,.134,0x986337,M.PLANK)
   f.front(0,.445,.044,.559,.098,oak,M.PLANK)
   if(l===2){
    for(let pos of [-.324,0,.324])f.disk(pos,.311,.044,.007,.007,0x503928,metal,5)
    f.front(0,1.863,.051,.547,.014,0x827565,M.GLASS)
    f.front(-.079,1.065,.052,.014,.883,0x77716a,M.GLASS)
   }
  }
 }
}
function littleWindows(q,l){
 for(let [k,x]of [-1.773,-.362,.362,1.773].entries()){
  const u=q.sub(x,.092),y=4.235
  niche(u,l,.451,y,y+1.533,.031)
  u.arch(0,y+.011,-.016,.403,1.481,k===1?0x554944:0x65716c,M.GLASS,9)
  for(let s of sides)u.box(s*.207,y+.653,.012,.028,1.315,.062,0xb9b299,metal)
  if(l){
   for(let i=0;i<5;i++)u.front(0,y+.227+i*.266,.015,.414,.026,0xb4ac93,metal)
   u.box(0,y+.747,.022,.021,1.492,.024,0xd2cab6,metal)
  }
 }
}
function nicheReturn(q,l){
 // View from the entrance up to the open-air belfry over the hall.
 q.box(0,9.824,-.441,7.886,4.282,.882,lime,M.STUCCO,31)
 for(let s of sides){
  q.box(s*4.334,9.618,-.474,1.436,4.09,.906,lime,M.STUCCO)
  q.box(s*4.398,11.759,-.38,1.475,.155,1.194,stone,ivory)
  q.box(s*4.426,11.883,-.417,1.562,.112,1.198,cream,ivory)
 }
 scrollTop(q.sub(0,.019),l,4.114,10.455,4.348,.592,true)
 for(let i=0;i<5;i++){
  const r=1.961+i*.143,a=r-.085,z=.153+i*.047
  q.arch(0,8.259,z,2*r,1.587+r,[0xf9eacb,0xe0cbaa,0xf8eccc,0xe7d4b7,0xf3e5ca][i],ivory)
  if(i===4)q.arch(0,8.256,z+.003,2*a,1.582+a,0xbba386,M.STUCCO)
 }
 // A return and reveal inside the deep, high arch, including the
 // narrow setback between each of the cream voussoirs.
 const y=9.839
 for(let i=0;i<4;i++){
  const r=1.671+.088*i,d=.428+i*.057
  q.ring(0,y,d,r,r,.144,i%2?0xecddbf:cream,ivory,21)
  for(let s of sides)q.box(s*(r+.069),8.968,d-.052,.143,1.743,.107,i%2?cream:stone,ivory)
 }
 q.arch(0,8.104,.391,3.354,3.413,0xc6af89,M.STUCCO)
 q.disk(0,y-.477,.397,1.656,1.552,0xe3cfa7,M.STUCCO,18)
 if(l){
  q.ring(0,y,.637,2.065,2.065,.368,cream,ivory,29)
  for(let j=0;j<13;j++){
   const a=(j+.5)*pi/13,r=2.272
   q.pipe([r*cos(a),y+r*sin(a),.614],[(r+.215)*cos(a),y+(r+.215)*sin(a),.609],.073,stone,ivory,.069,6)
  }
 }
 const f=q.sub(0,.651)
 f.box(0,12.243,-.087,1.767,.151,.79,stone,ivory)
 f.box(0,12.374,-.079,1.945,.124,.827,cream,ivory)
 niche(f,l,.624,12.466,13.434,.119,0x634636)
 for(let s of sides)for(let j=0;j<2;j++){
  const x=s*(.408+j*.234)
  f.pole(x,.038,12.435,1.163,.074,cream,ivory,.073,7)
  for(let y of [12.433,13.555])f.box(x,y,.037,.195,.132,.187,stone,ivory)
 }
 f.box(0,13.723,.074,1.785,.172,.542,cream,ivory)
 f.disk(0,14.133,.166,.311,.373,stone,ivory,16)
 f.ring(0,14.133,.223,.309,.371,.061,cream,ivory,16,0,2*pi)
 if(l)for(let k=0;k<8;k++){
  const a=k*pi/4
  f.pipe([0,14.133,.213],[.236*cos(a),14.133+.295*sin(a),.213],.026,cream,ivory,.054,6)
 }
}
export function varsityStage(b,l){
 const f=atStage(b)
 f.box(0,3.438,-.117,2*half,6.869,.234,lime,M.STUCCO,29)
 f.box(0,6.875,.017,9.875,.156,.35,stone,ivory)
 f.box(0,7.051,.049,9.913,.199,.392,cream,ivory)
 f.box(0,6.653,.006,6.064,.184,.218,stone,ivory)
 const span=pierX*2/3
 for(let i=-1;i<=1;i++)doubleDoors(f.sub(i*span,.016),l)
 for(let j=-1;j<=1;j+=2){
  f.box(j*span*.5,1.315,.166,.057,2.353,.034,brown,M.PLANK)
  f.box(j*2.761,5.077,.027,.135,3.187,.131,stone,ivory)
 }
 littleWindows(f,l)
 // A shallow roof continues out above the three sets of doors.
 for(let j=0;j<21;j++){
  const x=5.467*((j+.5)/21-.5)
  f.pipe([x,3.634,.83],[x,4.03,-.047],.076,tint(0xa85c38,.896+.15*cos(j)),M.STUCCO,.069,6)
 }
 b.quad(f.p(-2.76,3.629,.824),f.p(2.76,3.629,.824),f.p(2.76,4.021,0),f.p(-2.76,4.021,0),0xa76a47,M.TILE)
 for(let x of [-2.493,-1.488,-.44,.44,1.488,2.493])f.beam([x,3.545,.799],[x,3.942,-.043],.106,.107,0x724729,M.PLANK)
 nicheReturn(f.sub(0,-4.497),l)
}
