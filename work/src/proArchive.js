// Handmade display collection. Render the period sports prints in
// halftone, with a second piece of glass and individual wood mouldings.
import {pi,TAU,sin,cos,rng,M,hex} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glass} from './display.js'
import {fir,ink,walnut,brass,maple} from './proBar.js'

const garnet=0x982e25,oldMaple=0x74402b,porcelain=0xfff2d9,cream=0xe7d1ad
function printed(k){
 return pic('541-engraving-'+k,160,201,(g,w,h)=>{
  const R=rng(89467+k),tone=R.pick(['#4a3430','#38362b','#342e28','#3c3b3e'])
  const ball=(x,y,w,h,c)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fill()
  }
  const stroke=(x,y,X,Y,t,c)=>{
   g.lineCap='round';g.strokeStyle=c;g.lineWidth=t
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  const wall=['#bcb3a2','#b3a18e','#8f7769','#b9a796'][k%4]
  const sand='#ebdbc4'
  g.fillStyle=sand;g.fillRect(0,0,w,h)
  g.fillStyle=wall;g.fillRect(6,7,148,161)
  g.save();g.beginPath();g.rect(6,7,148,161);g.clip()
  if(k%4===0){
   // Leather catcher's mitt, fingers and rawhide stitches.
   g.translate(81,99);g.rotate(-.37)
   ball(0,0,58,63,tone);ball(0,0,55,60,'#a37b56')
   g.lineWidth=6;g.strokeStyle=tone
   for(let i=0;i<5;i++){
    let a=i*.33-.86,x=sin(a)*53,y=-cos(a)*53
    g.save();g.translate(x,y);g.rotate(a)
    ball(0,-9,14,33,tone);ball(0,-8,11,29,'#a67750')
    for(let j=0;j<6;j++)stroke(-9,-24+j*6,-6,-22+j*6,2,sand)
    g.restore()
   }
   ball(2,5,44,40,'#573c2d');ball(6,1,29,28,'#624832')
   ball(39,-4,23,34,'#8f6040');ball(8,-4,23,23,'#c4b59c');ball(4,-7,20,20,sand)
   for(let j=-4;j<=4;j++)stroke(13+cos(.38*j)*4,-6+j*4,17+cos(.38*j)*4,-5+j*4,1.4,'#85452c')
   stroke(-17,42,24,43,15,'#4a3024');stroke(-13,42,19,43,9,'#a98a51')
  }else{
   for(let i=0;i<12;i++)stroke(1,72+i*3,159,54+i*4,2,tone)
   for(let j=0;j<320;j++)ball(R.b(5,159),R.b(63,113),R.b(.45,2.5),R.b(.6,2.2),R.pick([tone,sand,wall]))
   stroke(0,163,150,115,3,sand)
   stroke(146,91,146,11,2,tone)
   g.fillStyle=tone;g.beginPath();g.moveTo(146,11);g.lineTo(114,17);g.lineTo(146,22);g.fill()
   const p=k%3,b=R.b(.75,1.049)
   g.translate(81,91);g.scale((k%2?-1:1)*b,b);g.rotate([-.094,.134,.027][p])
   ball(0,69,51,2.5,tone)
   for(let s of [-1,1]){
    const u=s===1?21:-41,v=p===1&&s<0?28:61
    stroke(s*5,1,s*24,28,16,tone)
    stroke(s*5,1,s*23,28,12,sand)
    stroke(s*23,28,u,v,12,tone);stroke(s*23,27,u,v,7,wall)
    stroke(u,v,u+10,v+4,8,tone)
   }
   stroke(-4,-29,2,4,33,tone);stroke(-4,-31,1,1,26,p===2?wall:sand)
   let x=p===1?16:-31,y=p===2?-41:-48
   stroke(-16,-30,x,-17,11,tone);stroke(x,-17,x-12,y,7,sand)
   stroke(4,-29,25,-18,12,tone);stroke(25,-18,p===2?46:18,y,8,sand)
   if(p===1){stroke(6,-46,57,-59,3,tone);stroke(29,-53,54,-59,7,tone)}
   else ball(41,y-1,5,5,sand)
   ball(-9,-53,11,14,tone);ball(-5,-51,9,9,'#b29169')
   ball(-9,-62,12,6,tone);stroke(-19,-59,10,-61,3,tone)
   stroke(-8,-26,2,-26,4,tone);stroke(2,-26,-6,-11,4,tone)
  }
  g.restore()
  const captions=['BEHIND THE PLATE','THE PENNANT','THE STANDS','NIGHT GAME','THE CATCH','IN THE PARK','THE SERIES','OPENING DAY']
  textFit(g,captions[k%8],80,184,126,11,'Fraunces',700,tone,1)
  for(let j=0;j<793;j++){
   g.fillStyle=j%2?'#37281e3e':'#f2e4c73e'
   g.fillRect(R.b(7,153),R.b(8,167),R.b(.4,2.15),R.b(.6,2.14))
  }
 })
}
function photograph(p,l,y,w,k){
 const h=w*1.216
 p.box(0,y,0,w,h,.074,k%3?0x452524:oldMaple,M.PLANK)
 if(!l)return
 p.front(0,y,.041,w-.051,h-.053,0xe9dbbe,M.MATTE)
 p.front(0,y,.048,w*.768,h*.789,0xf5efed,M.SIGN,printed(k))
 glass(p,0,w-.066,y-h*.5+.037,y+h*.5-.037,.061,.117)
 if(l===2)for(let s of [-1,1]){
  p.box(s*(w-.046)*.5,y,.018,.029,h-.02,.074,walnut,M.PLANK)
  p.box(0,y+s*(h-.041)*.5,.016,w-.041,.024,.078,walnut,M.PLANK)
 }
}
const schools=[
 ['STANFORD',0xa51e30,porcelain],['CAL',0x253959,0xf2c753],['SJSU',0xf6bb3f,0x1b4077],['UCLA',0x3b7bad,0xffd360],
 ['USC',0x942135,0xfab849],['SANTA CLARA',0x9c2327,porcelain],['OREGON',0x12483a,0xf4c253],['DAVIS',0x2b435b,0xffdd77]
]
function pennant(f,k,l){
 const [name,c,C]=schools[k%schools.length]
 f.b.tri(f.p(-.154,0,0),f.p(.064,-.715,.026),f.p(.16,0,0),c,M.FABRIC)
 if(!l)return
 const flag=pic('541-college-'+name,102,318,(g,w,h)=>{
  g.fillStyle=hex(c);g.beginPath();g.moveTo(0,0);g.lineTo(102,0);g.lineTo(72,318);g.fill()
  g.fillStyle=hex(C);g.fillRect(4,4,94,5)
  textFit(g,name[0],w*.52,44,69,52,'Narrow',830,hex(C),0)
  g.translate(60,151);g.rotate(pi*.45)
  textFit(g,name,0,0,141,24,'Narrow',780,hex(C),2)
 })
 f.front(.001,-.358,.031,.312,.713,0xffffff,M.SIGN,flag)
 f.box(0,.018,0,.309,.025,.036,0x302826,M.METAL)
}
function jersey(q,l,n,home=false){
 const c=home?garnet:porcelain
 q.box(0,0,0,.491,.714,.051,c,M.FABRIC)
 for(let s of [-1,1]){
  q.beam([s*.156,.289,0],[s*.386,.188,0],.194,.065,c,M.FABRIC)
  q.beam([s*.312,.204,.037],[s*.361,.181,.038],.197,.013,home?porcelain:garnet,M.FABRIC)
  q.beam([0,.591,0],[s*.276,.279,0],.019,.026,brass,M.METAL)
 }
 if(!l)return
 const color=home?porcelain:garnet
 q.ring(0,.346,.031,.084,.059,.021,color,M.FABRIC,14,pi,TAU)
 sign(q,0,.146,.034,.358,.072,'PALO ALTO',color,'Narrow',780,3)
 sign(q,0,-.071,.034,.357,.332,n,color,'Narrow',850,-1)
 q.box(.124,-.318,.032,.081,.035,.016,home?porcelain:0xb2a18c,M.FABRIC)
}
// Painted full-size running silhouette raised over the side exit.
// Sculpt from the planted shoe up through the ankle, loose laces,
// shoulder pads and the wire cage inside the edge of the helmet.
function runner(f,l,bronze=false){
 const c=bronze?0xaf8241:0xaa2828,T=bronze?brass:porcelain,U=bronze?brass:0x985634
 const boot=bronze?0xb39053:0x2a2928
 const shell=bronze?brass:0xd2ac68
 const W=bronze?M.METAL:M.MATTE
 f.box(0,.016,0,.576,.045,.311,walnut,M.PLANK)
 f.pipe([.077,.028,.015],[.303,.628,.105],.022,ink,M.METAL)
 const joint=(p,q,r,R,C)=>f.pipe(p,q,r,C,W,R,11)
 // Launching foot and flexed trail leg.
 const leg=(s,knee,ankle)=>{
  const hip=[.144+s*.085,.9,.077*s],X=ankle[0],y=ankle[1],z=ankle[2]
  joint(hip,knee,.111,.087,T)
  joint(knee,ankle,.077,.047,c)
  f.ball(...knee,.096,T,W,.09,.098,9)
  joint(ankle,[X*.69+.31*knee[0],y*.69+.31*knee[1],z],.051,.069,T)
  f.pipe([X+.021,y-.035,z],[X-.184,y-.082,z],.072,boot,W,.051,10)
  if(l===2){
   f.beam([X+.082,y-.082,z],[X-.211,y-.132,z],.034,.111,cream,M.MATTE)
   for(let j=0;j<3;j++)f.beam([X-.003-j*.025,y+.012,z-.033],[X-.005-j*.025,y+.012,z+.047],.012,.011,T,W)
  }
 }
 leg(1,[-.093,.504,.103],[.074,.15,.087])
 leg(-1,[-.208,.984,-.073],[-.514,.721,-.113])
 f.ball(.124,.935,0,.209,T,W,.149,.159,11)
 joint([.153,.967,0],[.047,1.417,0],.176,.242,c)
 f.ball(.036,1.41,.011,.264,c,W,.144,.236,10)
 f.ball(.027,1.413,-.14,.228,c,W,.135,.126,9)
 f.ball(.097,1.406,.148,.168,c,W,.132,.097,8)
 for(let [x,y,z,X,Y,Z] of [[.358,1.268,.198,.372,1.023,.26],[-.273,1.326,-.103,-.292,1.479,.091]]){
  joint([.053,1.422,z*.66],[x,y,z],.103,.078,c)
  joint([x,y,z],[X,Y,Z],.073,.047,U)
  joint([X,Y,Z],[X+.008,Y+.059,Z],.056,.069,T)
  f.ball(X,Y-.025,Z,.064,U,W,.088,.062)
 }
 f.ball(-.336,1.433,-.027,.101,0x773c26,M.FABRIC,.146,.101,11)
 f.ball(-.018,1.646,.007,.119,U,W,.157,.122,10)
 f.ball(.018,1.694,.002,.142,shell,M.METAL,.142,.144,11)
 f.ball(.035,1.626,.085,.092,shell,M.METAL,.106,.065)
 if(!l)return
 for(let s of [-1,1]){
  f.pipe([-.017,1.609,.126*s],[-.177,1.551,.093*s],.012,T,M.METAL)
  f.pipe([-.183,1.542,.116*s],[-.179,1.636,.113*s],.01,T,M.METAL)
  f.ball(.052,1.621,.147*s,.02,ink,M.METAL,.021,.013,7)
 }
 for(let y of [1.559,1.618])f.pipe([-.182,y,-.109],[-.184,y,.112],.009,T,M.METAL)
 f.box(-.338,1.433,.077,.023,.114,.006,cream,M.FABRIC)
}
function trophies(p,l){
 for(let j=0;j<3;j++){
  let t=p.sub((j-1)*.24,0)
  t.box(0,.022,0,.161,.044,.122,oldMaple,M.MAPLE)
  t.pole(0,0,.034,.127,.054,brass,M.CHROME,.019,8)
  t.pole(0,0,.147,.121+.059*(j%2),.027,brass,M.CHROME,.075,9)
  if(l===2)for(let s of [-1,1])t.ring(s*.066,.214+.033*(j%2),0,.027,.051,.011,brass,M.CHROME,9,0,TAU)
 }
}
function littleLeague(q,l){
 const mitt=q.sub(.157,-.081)
 for(let j=-1;j<=1;j++){
  let f=mitt.sub(j*.315,.014,j*-.162)
  f.box(0,1.171,0,.309,.365,.043,oldMaple,M.PLANK)
  f.front(0,1.173,.023,.28,.327,porcelain,M.SIGN,printed(4*(j+1)))
 }
 const colors=[garnet,0xf2c44c,0x347996,0xb48565]
 for(let j=-5;j<=5;j++){
  let t=q.sub(.161,.164,pi*j/12)
  t.pipe([.049,.987,0],[.224,.988,0],.004,colors[(j+5)%4],M.MATTE)
  t.pipe([.218,.987,0],[.237,.988,0],.005,0xceb994,M.MATTE,.001,6)
 }
}
function entryDetail(f,l){
 let q=f.sub(.719,-1.368,pi)
 q.pole(.057,.06,.307,.478,.081,0xbe211d,M.METAL,.077,10)
 q.pole(.057,.06,.764,.103,.059,0x972c20,M.METAL,.017,8)
 q.box(.057,.881,.081,.121,.037,.072,ink,M.METAL)
 q.box(.057,.568,.139,.085,.166,.009,porcelain,M.MATTE)
 q.pipe([0,.878,.138],[-.045,.521,.109],.017,ink,M.METAL)
 sign(q,.059,1.304,.019,.136,.043,'FIRE',porcelain,'Sans',720,0)
 q=f.sub(-.665,-1.343,pi)
 q.box(0,1.491,.022,.105,.161,.073,ink,M.METAL)
 q.ball(0,1.517,.06,.034,porcelain,M.METAL,.035,.016,7)
 f.box(.756,1.577,-1.343,.237,.061,.014,brass,M.CHROME)
 // A long thin luminous reflector sits under the display ledge.
 f.box(.174,3.256,-1.506,9.734,.057,.233,maple,M.PLANK)
 for(let x of [-2.918,2.802])trophies(f.sub(x,-1.413,pi,3.288),l)
 for(let u of [-1.309,1.08]){
  const base=f.sub(u,-1.418,pi)
  base.pole(0,0,3.282,.251,.108,brass,M.CHROME,.037,9)
  base.pole(0,0,3.521,.251,.039,brass,M.METAL,.111,10)
  base.ball(0,3.885,0,.103,brass,M.CHROME,.125,.082)
  for(let s of [-1,1])base.pipe([0,3.738,0],[s*.181,3.993,0],.038,brass,M.METAL,.016,6)
 }
}
export function collection(f,l){
 if(!l)return
 const north=f.sub(-4.913,0,-pi/2),side=f.sub(10.149,0,pi/2)
 for(let d of [4.632,9.239])for(let j=-1;j<=1;j++)pennant(north.sub(d+j*.352,0,0,3.166),d>7?j+5:j+1,l)
 for(let [j,d] of [2.551,4.191,5.833,7.441,9.008,10.658,12.282].entries())photograph(side.sub(-d,.067),l,1.991,.682,j+1)
 const ledge=side.sub(-3.957,.158)
 ledge.box(0,3.174,0,2.433,.071,.427,maple,M.MAPLE)
 for(let j=0;j<3;j++)photograph(ledge.sub(-.719+j*.49,0),l,3.471,.416,5-j)
 jersey(ledge.sub(.806,.256,-.019,3.491),l,'11')
 trophies(ledge.sub(-.441,.133,0,3.208),l)
 for(let d of [4.394,5.993,10.652])for(let j=-1;j<=1;j++)pennant(side.sub(j*.372-d,.128,0,3.231),j+5,l)
 const back=f.sub(-1.769,-13.492)
 for(let [j,x] of [-.621,-.035,.563].entries()){
  const t=back.sub(x,0)
  photograph(t,l,1.982,.523,3+j)
  photograph(t,l,2.662,.453,6+j)
 }
 jersey(back.sub(-1.541,.014,.131,2.496),l,'82',true)
 f.box(-3.326,2.965,-13.596,1.171,.051,.362,walnut,M.PLANK)
 trophies(f.sub(-3.37,-13.549,0,2.996),l)
 for(let j=0;j<6;j++)pennant(f.sub(-1.838+.47*j,-13.43,0,3.218),j+2,l)
 const fan=f.sub(9.564,-1.564)
 fan.box(0,1.873,0,1.329,1.559,1.213,fir,M.EGGSHELL)
 fan.box(0,2.686,0,1.433,.104,1.254,maple,M.PLANK)
 runner(fan.sub(0,-.077,.741*pi,2.741),l)
 for(let j=-4;j<=4;j++)pennant(f.sub(7.624+j*.384,-3.497,pi,4.801),j+6,l)
 f.pipe([5.832,4.816,-3.497],[9.403,4.816,-3.497],.014,ink,M.METAL)
 entryDetail(f,l)
 littleLeague(f.sub(-1.425,-4.146),l)
}
