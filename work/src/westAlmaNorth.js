import {printView} from './peninsulaPrints.js'
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// The Vandervoort buildings. Two independently dated fronts on Alma, and
// a much taller end wall facing High, all within two adjoining parcels.
const front525=b=>new Frame(b,-161.487,95.251,pi/2)
const front529=b=>new Frame(b,-161.498,110.498,pi/2)
const front542=b=>new Frame(b,-92.905,95.25,-pi/2)
const W=15.247,wh=W*.5
const red=0x9a5e4e,clay=0xa36554,tile=0x834635,darkRed=0x63392b,white=0xefe7cd
const creamFrame=0xbda886,doorWood=0x815333,umber=0x4b3022,trim=0x4c473e,wall=0xb9a98b
const ironwork=0x3e3b36,brass=0xa68054
function pitch(f,w,d,e,h,c,l,skylights=0){
 for(let s of [-1,1]){
  f.b.quad(f.p(w*s*.5,e,0),f.p(w*s*.5,e,-d),f.p(0,h,-d),f.p(0,h,0),c,M.ROOF,[s*f.u*(h-e)/w*2,.91,s*f.v*(h-e)/w*2])
  if(l){
   f.box(w*s*.5,e-.053,-d/2,.128,.182,d+.051,0x5a5147,M.METAL)
   for(let j=0;j<skylights;j++){
    const z=-4.838-j*3.122
    if(z<-d+2.648)break
    const v=(x,u,y=.075)=>f.p(x*s,h-(h-e)*x*2/w+y,z+u)
    f.b.quad(v(1.679,.46),v(1.679,-.46),v(.46,-.46),v(.46,.46),0xb8c8ca,M.GLASS)
    f.pipe([1.626*s,h-(h-e)*1.626*2/w+.113,z-.467],[.442*s,h-(h-e)*.442*2/w+.112,z-.467],.039,silver,M.METAL)
   }
  }
 }
 f.box(0,h,-d/2,.177,.137,d,0x7e756e,M.METAL)
 for(let z of [0,-d])f.b.tri(f.p(-w/2,e-.027,z),f.p(w/2,e-.027,z),f.p(0,h,z),wall,M.STUCCO)
}
function brickFront(f,l,shop,opens){
 // Close the narrow grass strip left between the GIS sidewalk and doors.
 for(let i=0;i<10;i++){
  let w=W/10,x=(i-4.5)*w
  f.flat(x,.136,.747,w,1.86,0x827871,M.CONCRETE)
  f.flat(x,.137,.749,w-.017,1.852,tint(0xbeb6a6,.936+.017*(i%4)),M.CONCRETE)
 }
 const c=shop?red:clay,panel=shop?9.281:9.167
 let b=shop?3.691:3.464
 f.box(0,(5.704+b)*.5,-.251,W,5.718-b,.507,c,M.BRICK)
 f.box(0,6.243,-.272,panel,1.154,.562,c,M.BRICK)
 f.box(0,6.843,-.207,panel+.138,.105,.688,tile,M.METAL)
 if(l)f.box(0,6.796,.134,panel+.193,.059,.073,darkRed,M.METAL)
 let u=-wh
 // Brick jambs continue down to the sidewalk on both sides of each light.
 for(let [a,z] of opens){
  const x=(a+u)/2,w=a-u
  f.box(x,b*.5,-.251,w+.003,b+.021,.532,c,M.BRICK)
  if(l){
   f.box(x,.349,.012,w,.197,.057,tint(c,.79),M.BRICK)
   f.box(x,.203,.021,w,.107,.089,0x8d624e,M.STONE)
  }
  u=z
 }
 if(u<wh)f.box((u+wh)*.5,b*.5,-.245,wh-u+.005,b+.011,.527,c,M.BRICK)
 for(let s of [-1,1]){
  let x=s*(panel+W)/4
  f.box(x,5.704,-.219,(W-panel)/2+.05,.132,.673,tile,M.METAL)
  f.box(s*(shop?2.578:2.434),3.375,.044,shop?.608:.517,6.735,.156,c,M.BRICK)
  if(l){
   f.box(s*(shop?2.548:2.451),6.631,.117,.587,.113,.074,tint(c,1.096),M.BRICK)
   f.pipe([s*6.701,4.891,-.036],[s*6.701,4.891,.145],.089,umber,M.METAL,.089,9)
   f.disk(s*6.701,4.89,.148,.074,.074,0x231e1a,M.METAL,9)
   for(let j=0;j<3;j++)f.front(s*(.408+j*.704),6.543,.019,.094,.112,darkRed,M.BRICK)
  }
 }
}
function brand525(f,l){
 // The original garage owner's name is still visible above the lettering.
 for(let [y,w,h,name,font]of [[6.298,2.365,.246,'VANDERVOORT','Fraunces'],[6.038,1.063,.171,'Estd.','Script'],[5.804,.676,.173,'1917','Fraunces']]){
  sign(f,.016,y-.012,.031,w,h,name,0x442c22,font,539,1)
  sign(f,0,y,.059,w,h,name,0xb49772,font,539,1)
 }
 const x=0,y=4.931
 for(let [d,c,a]of [[.04,0x4d3028,.041],[.14,paper,0]]){
  sign(f,x+a,y-a,d,4.036,.971,'patagonia',c,'Fraunces',916,-5,false,true)
 }
 f.box(0,3.931,.073,4.412,.319,.257,0x643d31,M.METAL)
 sign(f,0,4.276,.039,.472,.199,'525',0x493125,'Fraunces',717,5)
 if(l){
  f.disk(1.978,5.112,.102,.085,.085,paper,M.METAL)
  f.disk(1.978,5.112,.106,.066,.066,0x865549,M.METAL)
  sign(f,1.979,5.113,.11,.085,.095,'R',paper,'Sans',572)
  f.box(0,3.731,.061,4.483,.082,.314,0x49362a,M.METAL)
 }
}
// Recessed entry between two projecting display windows. Each return is
// glazed so the exhibits remain visible while standing under the soffit.
function vestibule(f,l){
 const q=f.sub(0,-2.618),h=3.677
 f.box(0,.119,-1.297,4.687,.122,2.986,0x9f927e,M.CONCRETE)
 f.box(0,3.737,-1.348,4.713,.204,2.841,0x8a6d51,M.PLANK)
 for(let s of [-1,1]){
  const r=f.sub(2.196*s,-1.41,s*pi/2)
  r.box(0,.361,-.116,2.604,.467,.232,red,M.BRICK)
  r.box(0,.631,-.048,2.629,.148,.293,creamFrame,M.PLANK)
  glazing(r,0,2.563,.653,3.643,2,creamFrame,l,0,3.027,.064)
  r.box(0,3.072,.033,2.546,.106,.101,creamFrame,M.PLANK)
  if(l)for(let i=-2;i<=2;i++)r.box(i*.429,3.334,.035,.043,.579,.061,creamFrame,M.PLANK)
  glazing(q,s*1.667,1.113,.26,h,1,creamFrame,l,0,2.691,.103)
  q.box(s*1.632,.368,.019,1.061,.267,.083,doorWood,M.PLANK)
  q.box(s*2.182,1.93,.057,.131,3.587,.347,creamFrame,M.PLANK)
  f.box(s*2.173,1.923,-.117,.194,3.611,.323,creamFrame,M.PLANK)
 }
 entry(q,0,0,2.207,h,doorWood,l,'',true,2.691,.18,true)
 if(!l)return
 f.box(0,3.024,-.105,4.349,.129,.144,creamFrame,M.PLANK)
 glazing(f,0,4.263,3.076,3.677,10,creamFrame,l,-.125,0,.044)
 f.flat(0,.186,-1.77,2.765,1.273,0x393836,M.FABRIC)
 f.pole(0,-1.475,2.884,.804,.022,trim,M.METAL)
 f.pole(0,-1.475,2.829,.172,.218,trim,M.METAL,.057)
 f.ball(0,2.812,-1.476,.172,0xffdea6,M.GLOW,.131,.17,9)
 for(let s of [-1,1]){
  q.box(s*.135,1.271,.159,.042,.719,.043,brass,M.CHROME)
  q.front(s*.514,1.744,.074,.384,.249,0x364652,M.METAL)
  sign(q,s*.514,1.752,.08,.339,.106,'patagonia',paper,'Fraunces',893,-5)
 }
}
function lights(f,l){
 const cloth=0x382b2a
 for(let s of [-1,1]){
  let q=f.sub(s*5.047,0)
  // Small side entrance between the splayed glass end and right jamb.
  const w=s===1?2.653:3.936,x=s===1?-.641:0
  q.box(x,.344,-.272,w,.503,.435,red,M.BRICK)
  q.box(x,.596,-.122,w+.088,.163,.433,creamFrame,M.PLANK)
  glazing(q,x,w,.674,3.703,1,creamFrame,l,-.216,3.116,.098,.398)
  q.box(x,3.112,-.159,w,.123,.132,creamFrame,M.PLANK)
  let p=s===1?6:8
  if(l)for(let j=1;j<p;j++)q.box(x+(j/p-.5)*w,3.37,-.178,.054,.504,.057,creamFrame,M.PLANK)
  if(s===1){
   let side=q.sub(.687,-1.321,-pi/2)
   side.box(0,.328,-.144,2.265,.531,.288,red,M.BRICK)
   side.box(0,.597,-.056,2.311,.159,.236,creamFrame,M.PLANK)
   glazing(side,0,2.242,.672,3.703,1,creamFrame,l,0,3.116,.097)
   q.box(1.297,3.729,-1.186,1.452,.179,2.386,0x765a41,M.PLANK)
   q.box(1.316,.099,-1.171,1.419,.158,2.435,0xa8a393,M.CONCRETE)
   entry(q,1.342,-2.457,1.323,3.672,doorWood,l,'',false,2.572,.17,true)
   q.box(2.035,1.812,-1.362,.164,3.653,2.456,red,M.BRICK)
   if(l)q.pole(1.34,-1.425,3.598,.061,.126,0xffdea9,M.GLOW)
  }
  shade(q,0,4.291,4.341,.031,1.308,cloth,l,'','Sans',0,.817,.201)
  if(l){
   q.box(0,3.072,1.289,4.293,.046,.049,trim,M.METAL)
   for(let t of [-1,1]){
    q.pipe([1.927*t,3.093,.078],[1.927*t,3.137,1.331],.023,trim,M.METAL)
    q.pipe([1.927*t,4.20,.048],[1.927*t,3.119,1.311],.022,trim,M.METAL)
   }
   for(let i=0;i<=13;i++)q.disk((i-6.5)*.304,3.027,1.343,.155,.064,cloth,M.FABRIC,8)
  }
 }
}


// Quilted jackets. Double elliptical seams between each course let
// separate highlights run around the shoulders and the sleeves.
function coat(q,c,l,hat,bag=false){
 const pants=0x56504a,extra=0x3a423e,zip=0xb6ae96
 for(let s of [-1,1]){
  q.pipe([s*.097,.07,-.022],[s*.081,.519,.032],.069,pants,M.FABRIC,.081,7)
  q.pipe([s*.081,.496,.032],[s*.103,.935,-.011],.081,pants,M.FABRIC,.102,7)
  q.box(s*.101,.063,.029,.163,.126,.286,0x7f553a,M.PLANK)
  q.box(s*.102,.029,.029,.172,.042,.29,0x332e2e,M.METAL)
  q.pipe([s*.211,1.394,0],[s*.295,1.108,.025],.093,tint(c,.912),M.FABRIC,.071,7)
  q.pipe([s*.295,1.108,.025],[s*.221,.872,.182],.071,c,M.FABRIC,.054,7)
  q.pipe([s*.231,.895,.177],[s*.214,.842,.192],.055,extra,M.FABRIC,.055,7)
  if(l===2){
   for(let i=1;i<=2;i++){
    const y=i/3
    q.pipe([s*(.211+.084*y),1.394-y*.286,.025*y],[s*(.216+.084*y),1.38-y*.286,.025*y],.095-y*.022,tint(c,.651),M.FABRIC,.096-y*.022,7,false)
    q.pipe([s*(.295-.074*y),1.108-y*.236,.025+y*.157],[s*(.291-.074*y),1.094-y*.236,.034+y*.157],.073-y*.017,tint(c,.574),M.FABRIC,.074-y*.017,7,false)
   }
  }
 }
 const panels=[.222,.212,.206,.223,.244,.261,.246,.168],n=l===2?10:6
 const p=(j,i,a)=>{
  let r=panels[j]*(a?.934:1),t=2*pi*i/n
  return q.p(r*cos(t),.843+.091*j+(a?.002:0),r*.647*sin(t))
 }
 if(l===2)for(let j=0;j<7;j++)for(let i=0;i<n;i++){
  const t=(i+.5)*2*pi/n
  q.b.quad(p(j,i+1,0),p(j,i,0),p(j+1,i,1),p(j+1,i+1,1),tint(c,1+cos(j*11)*.043),M.FABRIC,[cos(t)*q.u-sin(t)*q.v,.149,cos(t)*q.v+sin(t)*q.u])
  q.b.quad(p(j+1,i+1,1),p(j+1,i,1),p(j+1,i,0),p(j+1,i+1,0),tint(c,.6),M.FABRIC)
 }else q.box(0,1.146,0,.449,.612,.275,c,M.FABRIC)
 q.pole(0,0,1.396,.142,.168,tint(c,.881),M.FABRIC,.158,8)
 q.pole(0,0,1.436,.102,.066,0xc7b499,M.PLANK)
 q.ball(0,1.64,.025,.11,0xd1c5ad,M.PLANK,.14,.112,7)
 q.ball(0,1.741,.026,.127,hat,M.FABRIC,.09,.118,8)
 q.pole(0,.028,1.692,.057,.129,tint(hat,.92),M.FABRIC,.127,8)
 q.box(0,1.189,.156,.019,.664,.018,extra,M.FABRIC)
 q.box(.021,1.346,.163,.011,.051,.015,zip,M.CHROME)
 q.box(.124,1.296,.139,.076,.046,.011,0x283944,M.FABRIC)
 q.front(.125,1.298,.146,.062,.009,paper,M.FABRIC)
 for(let s of [-1,1])q.beam([s*.171,.968,.119],[s*.102,1.099,.129],.011,.022,extra,M.FABRIC)
 if(bag){
  q.box(0,1.172,-.193,.39,.637,.236,hat,M.FABRIC)
  q.box(0,1.318,-.214,.407,.116,.282,extra,M.FABRIC)
  for(let s of [-1,1]){
   q.pipe([s*.211,.962,.027],[s*.152,1.241,.154],.028,extra,M.FABRIC)
   q.pipe([s*.152,1.24,.154],[s*.145,1.47,.077],.031,extra,M.FABRIC)
  }
 }
}
function pack(q,c,l){
 const tape=0x343632
 q.box(0,.331,0,.391,.587,.246,c,M.FABRIC)
 q.box(0,.261,.123,.338,.311,.107,tint(c,.787),M.FABRIC)
 q.box(0,.586,.013,.411,.121,.282,tint(c,1.05),M.FABRIC)
 q.box(0,.098,0,.395,.096,.256,tape,M.FABRIC)
 if(l!==2)return
 for(let s of [-1,1]){
  q.box(s*.121,.399,.186,.027,.427,.016,tape,M.FABRIC)
  q.box(s*.121,.441,.195,.046,.058,.021,0x72716b,M.METAL)
  q.box(s*.172,.369,-.173,.066,.439,.086,tape,M.FABRIC)
 }
 q.box(0,.608,.166,.113,.057,.018,0x344045,M.FABRIC)
 q.front(0,.613,.18,.1,.015,paper,M.FABRIC)
 q.ring(0,.647,0,.058,.074,.021,tape,M.FABRIC,9)
}
function salesFloor(f,l){
 const navy=0x344d63,pine=0x335f54,rust=0xc55238,ochre=0xd6993e
 room(f,15.103,4.719,11.67,0x92634b,0x987760,0x403d34,.164,.206)
 f.box(0,4.911,-5.97,15.178,.537,11.663,0x695640,M.PLANK)
 for(let s of [-1,1]){
  const shelf=f.sub(s===1?4.32:-4.911,-1.57),w=s===1?2.686:4.241
  shelf.box(0,.435,0,w,.459,2.473,0x8f795e,M.PLANK)
  shelf.box(0,.667,0,w+.037,.086,2.5,0xb29269,M.PLANK)
  f.box(s*3.182,2.11,-2.222,.159,4.026,4.097,tile,M.BRICK)
 }
 if(!l)return
 // Store the mannequins behind each window, not in the entry recess.
 coat(f.sub(-5.972,-1.425,.148,.693),navy,l,rust,true)
 coat(f.sub(4.051,-1.439,.243,.691),pine,l,rust)
 coat(f.sub(5.225,-1.588,-.287,.692),ochre,l,navy,true)
 pack(f.sub(3.527,-1.103,.164,.681),rust,l)
 pack(f.sub(-4.578,-.998,-.169,.679),ochre,l)
 const colors=[navy,pine,rust,ochre,0x734037,0x887b55,0x636a63]
 for(let s of [-1,1]){
  // Cedar shelves in the returns and stacks of folded fleece.
  let shelf=f.sub(s*2.868,-1.337,s*pi/2)
  shelf.box(0,.561,0,1.947,.754,.579,0x74583c,M.PLANK)
  shelf.box(0,.953,0,1.989,.077,.602,0xad875f,M.PLANK)
  for(let j=0;j<4;j++)for(let i=0;i<4-j%2;i++)shelf.box(j*.422-.616,.997+i*.092,.015,.357,.089,.477,colors[(i+j+(s>0?2:0))%7],M.FABRIC)
  if(s===1)pack(shelf.sub(-.355,-.039,0,1.336),navy,l)
  f.box(s===1?4.44:-4.822,2.236,-3.081,s===1?2.513:3.533,1.931,.068,0x604a34,M.PLANK)
  f.front(s===1?4.44:-4.817,2.284,-3.041,s===1?2.461:3.289,1.729,0xf7efe2,M.SIGN,printView(s===1?4:7,'peak'))
  f.box(s*4.574,1.124,-6.621,4.339,.804,.872,0x754d35,M.PLANK)
  f.box(s*4.577,1.56,-6.618,4.456,.103,.94,0x926f51,M.PLANK)
  if(l===2)for(let i=-3;i<=3;i++)pack(f.sub(s*4.606+i*.564,-6.58,.07,1.581),colors[i+3],1)
  tracklights(f,s*4.677,-1.628,3.613,4.242,5,l)
  tracklights(f,s*3.621,-4.85,4.285,6.044,4,l)
 }
 for(let z of [-3.46,-6.683,-9.941]){
  f.box(0,4.334,z,14.93,.429,.277,0x795338,M.PLANK)
  f.box(0,4.048,z,14.874,.103,.123,0x4a403a,M.METAL)
  for(let j=-2;j<=2;j++)f.box(j*2.521,3.986,z,1.073,.064,.134,0xffe3c2,M.GLOW)
 }
 const rack=f.sub(.366,-7.928)
 rack.box(0,1.931,0,3.752,.065,.061,ironwork,M.METAL)
 for(let s of [-1,1])rack.pole(s*1.874,0,.144,1.814,.043,ironwork,M.METAL)
 for(let j=-9;j<=9;j++){
  let q=rack.sub(j*.177,0,1.061)
  q.box(0,1.302,0,.521,.744,.143,colors[(j+10)%7],M.FABRIC)
  q.box(0,1.652,0,.654,.198,.147,colors[(j+10)%7],M.FABRIC)
  q.pole(0,0,1.669,.268,.011,silver,M.CHROME)
 }
 // Climbers' cords hung on a weathered pegboard, folded Merino and a
 // cedar riser below the packs. A small card identifies the repair service.
 let vleft=f.sub(-4.197,-1.637,-.046,.711)
 vleft.box(0,.134,0,1.037,.265,.492,0xa47547,M.PLANK)
 pack(vleft.sub(-.167,.046,.091,.261),pine,l)
 for(let i=0;i<4;i++)vleft.box(.249,.302+i*.074,0,.347,.069,.411,colors[6-i],M.FABRIC)
 let vright=f.sub(-6.769,-1.177,.311,.715)
 vright.box(0,.269,0,.525,.517,.577,0x906743,M.PLANK)
 pack(vright.sub(0,0,0,.501),rust,l)
 if(l===2){
  const rope=f.sub(-3.784,-1.291,.214)
  rope.box(0,1.981,0,.491,1.336,.117,0x926b48,M.PLANK)
  rope.pipe([0,1.07,.028],[0,2.492,.04],.023,silver,M.METAL)
  for(let j=0;j<4;j++){
   const x=.02*j,rb=j%2?ochre:0xe8b35e
   rope.ring(x,1.941,.096+.016*j,.183,.413,.019,rb,M.FABRIC,23,pi*2*j-.16,pi*2*(j+1)-.16)
  }
  rope.box(.052,2.337,.116,.159,.152,.163,navy,M.FABRIC)
  rope.box(-.103,1.583,.131,.064,.164,.103,rust,M.FABRIC)
  let card=f.sub(-5.144,-.711,.109,.711)
  card.box(0,.194,0,.519,.39,.016,0x9f512e,M.PLANK)
  card.front(0,.198,.014,.468,.349,0xc98853,M.FABRIC)
  sign(card,0,.229,.021,.451,.137,'Worn Wear',paper,'Fraunces',752,-4)
  sign(card,0,.099,.021,.32,.077,'patagonia',paper,'Fraunces',839,-4)
  for(let i=0;i<4;i++){
   let hat=f.sub(-6.736+i*.309,-.712,.037,.716)
   hat.pole(0,0,0,.047,.142,tint(colors[4-i],.83),M.FABRIC,.142,9)
   hat.ball(0,.071,0,.143,colors[4-i],M.FABRIC,.153,.137)
   hat.front(0,.111,.129,.083,.051,paper,M.FABRIC)
  }
 }
 // The mountain poster in the south window is inside the glass.
 let v=f.sub(4.593,-.501)
 v.box(0,2.763,0,1.616,.449,.043,0x437ca5,M.FABRIC)
 v.front(0,2.376,.027,1.616,.341,0xf7f5f3,M.SIGN,printView(3,'strip'))
 sign(v,.022,2.739,.048,1.359,.417,'SALE',0xe1d6b8,'Narrow',894,3)
 for(let x of [-.647,.647])v.pole(x,0,2.97,.783,.007,ironwork,M.METAL)
}
function patagonia(b,r,l){
 let f=front525(b)
 brickFront(f,l,true,[[-7.031,-3.066],[-2.17,2.17],[3.066,7.03]])
 // Thin side returns where the adjoining garage steps back.
 for(let s of [-1,1])f.box(s*(wh-.07),2.276,-17.421,.124,4.587,34.862,red,M.BRICK)
 pitch(f.sub(0,-.427),W-.116,4.022,4.251,6.54,0x73726d,l)
 pitch(f.sub(0,-4.449),W-.116,30.413,4.251,7.648,0x6d6c66,l)
 salesFloor(f,l)
 vestibule(f,l)
 lights(f,l)
 brand525(f,l)
}


// Number 529 retained its 1917 parapet at the restaurant conversion.
// The tenant name is gone. The three fabric shades and tie plates remain.
function lantern529(f,x,l){
 const z=.143
 f.box(x,1.983,z,.204,.648,.113,darkRed,M.METAL)
 f.pole(x,z+.102,1.702,.606,.096,0x8a7666,M.METAL)
 if(l===2){
  const q=f.sub(x,z+.119)
  const p=(j,i)=>q.p(.128*cos(j*.592),1.707+.013*j+.076*i,.128*sin(j*.592))
  for(let j=0;j<40;j++)q.b.quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),0x564334,M.METAL)
 }
}
function formerRestaurant(b,r,l){
 const f=front529(b),coat=0x5e4837,bronze=0x99674b
 brickFront(f,l,false,[[-7.021,-2.952],[-2.068,2.068],[2.952,7.021]])
 for(let s of [-1,1])f.box(s*(wh-.068),2.259,-19.014,.116,4.526,38.093,clay,M.BRICK)
 pitch(f.sub(0,-.45),W-.112,21.587,4.021,6.634,0x786f64,l)
 pitch(f.sub(0,-22.037),W-.112,16.079,4.057,8.159,0x948b80,l)
 f.box(0,8.346,-27.572,2.447,.791,2.728,0x968e81,M.METAL)
 f.box(0,8.744,-27.572,2.549,.123,2.872,silver,M.METAL)
 f.box(0,2.072,-37.998,15.202,4.236,.329,red,M.BRICK)
 room(f,14.93,4.317,12.819,0x59402d,0x655144,0x452c21,.166,.214)
 for(let s of [-1,1]){
  const q=f.sub(s*4.988,0)
  q.box(0,.404,-.246,4.067,.671,.429,clay,M.BRICK)
  q.box(0,.76,-.152,4.174,.083,.482,0x806044,M.METAL)
  glazing(q,0,4.073,.799,3.491,1,0x96836d,l,-.243,2.779,.099,.69)
  for(let j=-2;j<=2;j++)q.box(j*.647,3.086,-.216,.065,.664,.064,0x7c6654,M.METAL)
  shade(q,0,3.548,4.296,.023,1.153,0x353437,l,'','Sans',0,.477,.138)
  lantern529(f,2.471*s,l)
  if(l)for(let i=0;i<=4;i++)for(let j=0;j<2;j++){
   let x=s*(.37+i*.787),y=5.634+j*.763
   f.b.quad(f.p(x,y-.074,.026),f.p(x+.074,y,.026),f.p(x,y+.074,.026),f.p(x-.074,y,.026),0xc97f5c,M.BRICK)
   f.disk(x,y,.029,.017,.017,0x754533,M.METAL,7)
  }
  f.box(s*2.092,1.768,-.627,.141,3.411,.987,0xab9279,M.PLANK)
  glazing(f,s*1.543,1.032,.249,3.472,1,coat,l,-1.007,2.75,.106,.629)
  f.box(s*1.522,.429,-.955,1.013,.47,.131,coat,M.PLANK)
 }
 shade(f,0,3.539,4.122,.025,1.189,0x353437,l,'','Sans',0,.474,.147)
 entry(f,0,-1.011,2.061,3.436,coat,l,'',true,2.748,.179)
 f.box(0,.123,-.496,4.153,.118,1.112,0xb29c84,M.STONE)
 f.box(0,3.473,-.643,4.217,.097,1.203,0xb7a88e,M.STUCCO)
 for(let i=-3;i<=3;i++)f.box(i*.536,3.114,-.985,.074,.722,.074,coat,M.METAL)
 sign(f,0,2.932,-.934,.647,.311,'529',paper,'Sans',543,5)
 // Recessed lighting, uncovered hooks from the former wood sign.
 if(!l)return
 for(let i=-1;i<=1;i++){
  f.pole(i*1.447,-.432,3.412,.027,.069,0x786755,M.METAL)
  const x=i*1.24
  f.disk(x,5.298,.06,.084,.084,ironwork,M.METAL)
  for(let j=0;j<6;j++){
   const a=pi*j/6,t=a+pi/6
   f.pipe([x,5.299+.369*sin(a),.446-.397*cos(a)],[x,5.299+.369*sin(t),.446-.397*cos(t)],.019,ironwork,M.METAL,.019,6)
  }
  f.pole(x,.843,5.126,.178,.087,ironwork,M.METAL,.046,8)
  f.pole(x,.843,5.162,.023,.16,ironwork,M.METAL,.112,8)
  for(let y of [3.978,5.074])f.disk(x*1.246,y,.049,.028,.028,bronze,M.METAL,8)
 }
 // Former host station, the side bar, unlit walnut panels and empty tables.
 counter(f.sub(-1.726,-2.737),1.409,1.295,.649,0x644635,0x9c886f)
 counter(f.sub(4.573,-6.224,pi/2),7.504,1.329,.733,0x563823,0x9d8a74)
 for(let i=0;i<3;i++)f.box(6.834,1.459+i*.588,-5.752,.498,.099,8.75,0x674232,M.PLANK)
 for(let i=0;i<17;i++)f.box(-6.651,1.83,-1.419-i*.599,.159,3.577,.231,i%2?0x59402e:0x675041,M.PLANK)
 for(let z of [-2.442,-5.517,-8.482]){
  f.box(-4.739,.591,z,.164,.864,.164,0x3a3026,M.METAL)
  f.box(-4.739,.963,z,1.514,.07,1.217,0x886342,M.PLANK)
  if(l===2)for(let s of [-1,1]){
   const q=f.sub(-4.739+.39*s,z)
   q.box(0,1.41,0,.449,.113,.432,0x613720,M.PLANK)
   q.box(0,1.24,-.213,.462,.362,.053,0x56351f,M.PLANK)
   for(let x of [-.171,.171])for(let v of [-.18,.182])q.box(x,1.677,v,.048,.517,.052,0x58341d,M.PLANK)
  }
 }
}
// The unlettered ring with an open chevron is the only exterior ID at 542.
const binder=0x393a39,paint=0xc9c8bc,drab=0x937754
function icon(f,x,y,z,d,c){
 f.ring(x,y,z,d*.406,d*.406,d*.094,c,M.METAL,36,0,pi*2)
 for(let s of [-1,1])f.beam([x-s*d*.014,y-d*.783,z-.027],[x+s*d*.488,y-d*.534,z-.027],.119*d,.078*d,c,M.METAL)
}
function trusses(f,l){
 // Exposed tie beams and diagonal timber braces are visible from outside
 // through the factory windows, especially in the corner by the door.
 room(f,14.836,5.232,14.783,0xbba889,0x82654b,0x61402a,.176,.162)
 if(!l)return
 for(let i=0;i<5;i++){
  const z=-1.597-2.886*i
  f.box(0,4.646,z,14.946,.292,.273,0x98603c,M.PLANK)
  for(let s of [-1,1]){
   f.beam([s*4.857,4.709,z],[s*3.23,5.41,z],.207,.196,0x906142,M.PLANK)
   f.box(s*4.806,4.643,z,.159,.337,.305,0x453f37,M.METAL)
   f.pole(s*3.267,z,3.12,1.592,.018,silver,M.METAL)
   f.pole(s*3.267,z,3.048,.182,.264,0xc7b9a0,M.METAL,.072)
   f.pole(s*3.267,z,3.044,.032,.238,0xffe5c5,M.GLOW)
  }
 }
 f.box(0,2.324,-10.912,13.161,4.392,.216,0xe1cca2,M.STUCCO)
 icon(f,-.385,3.675,-10.728,.722,0x54758e)
 sign(f,1.982,3.616,-10.747,3.931,.81,'Palantir',0x557997,'Sans',417,0)
 f.disk(-1.917,3.667,-10.78,.286,.286,0x424b44,M.METAL)
 f.disk(-1.917,3.667,-10.761,.249,.249,0xdad9cb,M.METAL)
 for(let t of [.719,1.868])f.pipe([-1.917,3.666,-10.74],[-1.917+.188*cos(t),3.666+.188*sin(t),-10.74],.012,binder,M.METAL)
 for(let s of [-1,1]){
  f.front(3.614*s,1.579,-10.789,2.893,2.674,0x44352a,M.MATTE)
  counter(f.sub(s*3.731,-9.679),4.262,1.174,.847,0x476260,0xccc3ab,M.METAL)
  for(let j=-1;j<=1;j++){
   f.box(s*3.72+j*1.036,1.191,-9.613,.954,.069,.643,silver,M.METAL)
   f.box(s*3.72+j*1.036,1.233,-9.613,.871,.022,.528,[0x906341,0x759543,0xcc9347][j+1],M.MATTE)
  }
 }
}
function chair542(q,l){
 q.box(0,.453,0,.422,.058,.459,binder,M.PLANK)
 q.box(0,.752,-.209,.393,.123,.049,binder,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*.176,.411,-.187,.043,.822,.043,binder,M.PLANK)
  q.box(s*.176,.218,.172,.048,.442,.044,binder,M.PLANK)
 }
 if(l===2)q.box(0,.586,-.195,.342,.039,.036,binder,M.PLANK)
}
function tables542(f,l,dine){
 for(let s of [-1,1])for(let j=0;j<3;j++){
  let q=f.sub(s*4.302,-2.182-2.621*j,0,.181)
  if(!dine){
   q.box(0,.739,0,4.143,.086,.861,0xc5986b,M.PLANK)
   for(let a of [-1,1]){
    q.box(a*1.78,.358,0,.084,.738,.707,0x544a39,M.METAL)
    if(j===1||l===2){
     q.pole(a*1.019,.008,.779,.218,.052,0x834428,M.METAL)
     q.pole(a*1.018,.008,.989,.063,.031,white,M.METAL)
     q.box(a*1.128,.866,.021,.083,.169,.22,0xdad5cb,M.MATTE)
     q.box(a*1.128,.839,.021,.086,.12,.222,binder,M.METAL)
    }
   }
  }
  for(let k=-2;k<=2;k++)for(let a of [-1,1]){
   const occupied=j===0&&(k===-1||k===s+1&&a===-s)||j===1&&(k===s||k===s-1&&a===1)
   const p=q.sub(k*.796,.648*a,a>0?pi:0)
   if(dine){if(occupied)dine(p,20+(j*5+k*3+s+a+17)%16)}
   else if(j===0||l===2){
    chair542(p,l)
    if(occupied){
     q.pole(k*.796,a*.254,.786,.032,.156,paper,M.STONE,.161,9)
     q.pole(k*.796,a*.254,.82,.031,.098,j?0xa86835:0x779143,M.MATTE,.088,8)
     q.pole(k*.796+.236,a*.237,.779,.14,.039,0xabbaab,M.METAL,.048,8)
    }
   }
  }
 }
}
function factory(b,r,l){
 const f=front542(b),h=5.584,d=33.719,w=15.239,post=1.448,gate=post*2
 // Projecting front gable, expressed concrete formwork, short flat ends.
 pitch(f.sub(0,-.168),w-.137,d-.137,5.229,8.469,0x8e8475,l)
 f.box(0,4.732,-.178,w,1.709,.362,paint,M.CONCRETE)
 f.b.tri(f.p(-6.633,h-.019,.003),f.p(6.633,h-.019,.003),f.p(0,8.712,.003),paint,M.CONCRETE)
 for(let s of [-1,1]){
  f.box(s*(w/2-.146),2.769,-d/2,.251,5.576,d,paint,M.CONCRETE)
  f.beam([0,8.69,-.127],[6.578*s,h,-.127],.094,.362,0xe7e3d8,M.METAL)
  f.box(s*7.127,h,-.119,1.114,.098,.349,0xebe7d8,M.METAL)
  f.box(s*1.718,1.998,-.183,.553,3.843,.392,paint,M.CONCRETE)
  f.box(s*7.035,1.978,-.181,1.211,3.897,.365,paint,M.CONCRETE)
  f.box(s*4.214,.602,-.191,4.539,1.247,.411,paint,M.CONCRETE)
  f.box(s*4.208,1.231,-.058,4.574,.097,.39,0x8d8980,M.STONE)
  const q=f.sub(s*4.21,-.064)
  glazing(q,0,4.454,1.321,3.892,7,binder,l,0,0,.05,.382)
  for(let i=1;i<4;i++)q.box(0,1.318+.636*i,.011,4.419,.042,.072,binder,M.METAL)
  q.box(0,1.263,.039,4.531,.128,.152,0x535047,M.METAL)
  if(l)for(let x of [-2.249,0,2.249])q.box(x,2.563,.053,.046,2.722,.064,binder,M.METAL)
  f.box(s*post,1.92,-.614,.124,3.841,1.157,0x9a978c,M.CONCRETE)
  glazing(f,s*1.216,.38,.177,3.413,1,0x797a72,l,-1.183,2.621)
 }
 trusses(f,l)
 if(l)tables542(f,l)
 f.box(0,3.692,-.655,gate,.488,1.354,0x928e88,M.CONCRETE)
 f.box(0,3.986,-.572,gate,.134,1.271,paint,M.CONCRETE)
 f.box(0,.126,-.561,gate,.109,1.357,0x9b9991,M.CONCRETE)
 entry(f,0,-1.172,2.064,3.433,silver,l,'542',true,2.611,.184,true)
 icon(f,0,5.209,.103,.941,binder)
 if(l){
  for(let i=1;i<=15;i++){
   let y=i*.531-.017,w0=y<h?7.534:max(0,6.603*(8.708-y)/3.127)
   if(y<3.924){
    for(let s of [-1,1])f.front(7.083*s,y,.004,.886,.01,0xb8b6a9,M.CONCRETE)
   }else f.front(0,y,.007,2*w0,.012,0xb9b5a8,M.CONCRETE)
  }
  f.front(.535,1.892,-1.121,.443,.53,0x284967,M.METAL)
  f.front(-.468,1.632,-1.12,.351,.273,0x3d4c52,M.METAL)
  for(let x of [-.632,.632])f.pole(x,-.632,3.443,.063,.056,0xffe2c1,M.GLOW)
 }
}
export function almaGuests(dine,stand){
 tables542(front542(null),0,dine)
 let f=front525(null)
 stand(f.sub(-3.799,-4.719,.019))
 stand(f.sub(1.021,-5.414,pi/2))
}
export function footprintV(g,r){
 const id=r[0]
 const f=id===59273?front542(null):id===59274?front525(null):id===59694?front529(null):null
 if(!f)return false
 const d=id===59273?33.72:id===59274?34.865:38.12
 const inset=id===59273?1.05:id===59274?2.445:.927
 const shoulder=id===59273?1.388:id===59274?2.111:1.991
 g.rect(f,0,-(d+inset)/2,W,d-inset)
 g.rect(f,-(wh+shoulder)/2,-inset/2,wh-shoulder,inset+.171)
 if(id===59274){
  g.rect(f,(5.779+shoulder)/2,-inset/2,5.779-shoulder,inset+.171)
  g.rect(f,7.326,-inset/2,.612,inset+.171)
 }else g.rect(f,(wh+shoulder)/2,-inset/2,wh-shoulder,inset+.171)
 return true
}
export const vandervoort={59274:patagonia,59694:formerRestaurant,59273:factory}
