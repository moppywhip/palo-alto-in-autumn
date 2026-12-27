// Cowper's east side between the Inn and Homer. This stretch changes from
// apartments over parking to a low brick court, then red canvas awnings.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,abs,round,min,max,tint,rng} from './palette.js'
import {sash,lathe,spindles} from './carpentry.js'
import {downspout,sconce,transomDoor} from './woodwork.js'
import {grille} from './eastMasonry.js'
import {chair} from './props.js'
import {gardenTree,pots,bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {pair,skin,pave,border,landing,curbGate,molding} from './eastHomeParts.js'
import {boxDoor,cooler,drive,gunmetal,porcelain,slider,rail,touchpad} from './eastHomeModern.js'
const h=pi/2,cinder=0x5a4b3e,dark=0x322f28,cream=0xe4deca,wheat=0xd9c6a5
const chrome=0xdad8cc,moss=0x526334,taupe=0xbea383,brown=0x745947
function shutters(f,l,w,b,t,c){
 f.front(0,(t+b)/2,.018,w,t-b,c,M.METAL)
 if(l===2){
  const n=round(w/.127)
  for(let i=0;i<n;i++)f.box(((i+.5)/n-.5)*w,(t+b)/2,.04,.021,t-b,.038,tint(c,.814),M.METAL,13)
 }
}
function brow(f,l,w,y,c=cinder){
 f.box(0,y,.287,w,.098,.693,c,M.METAL)
 f.box(0,y-.032,.623,w+.041,.109,.072,tint(c,.792),M.METAL)
 if(l===2)for(let s of pair)f.beam([s*w*.37,y-.429,.06],[s*w*.37,y-.039,.549],.043,.066,tint(c,.662),M.METAL)
}
function balcony(f,l,u,width,seed,d=1.437){
 const R=rng(seed*121.267)
 const q=f.sub(u,0)
 q.box(0,6.766,.024,width,8.231,.053,cinder,M.STUCCO)
 for(let i=0;i<3;i++){
  let y=2.327+i*2.826
  q.box(0,y-.018,d*.494,width+.093,.152,d+.119,taupe,M.STUCCO)
  slider(q,l,.061,y+1.081,.052,width*.748,2.045,3,porcelain,R.b(-.822,.138),0x7a817a)
  for(let s of pair)q.box((width*.5-.061)*s,y+1.352,d-.051,.106,2.822,.123,brown,M.METAL)
  rail(q.sub(0,d),l,width,y+.052,.958,dark,3)
  q.box(0,y+.523,d-.033,width-.066,.769,.018,tint(0x544f40,R.b(.83,1.134)),M.GLASS)
  if(!l)continue
  for(let s of pair)rail(q.sub(s*width*.5,d*.5,h),l,d,y+.05,.977,dark,3)
  if(l===2&&R()>.39){
   pots(q,width*.327,d*.664,R,l,.937,R.pick([0,0xd19072,0xed9268]),y+.079)
   if(R()>.438)chair(q.sub(-.656,d*.517,.721,y+.095),1,0x967560,dark)
  }
 }
 q.box(0,10.926,d*.482,width+.093,.218,d+.207,cinder,M.METAL)
}
function side725(f,l,s){
 const R=rng(725+s)
 // A mostly solid parking level, punctuated by vents and garage gates.
 f.box(25.939,1.063,.042,51.833,2.122,.151,0xaa9577,M.STUCCO)
 for(let y of [2.202,5.062,7.916])f.box(25.933,y,.058,51.868,.123,.127,brown,M.METAL)
 f.box(25.941,9.406,.068,51.829,2.871,.159,0x746656,M.METAL)
 for(let j=0;j<8;j++){
  let x=3.252+j*6.446
  if(j===1||j===3||j===5||j===7){
   balcony(f,l,x,3.911,25*s+j,1.339)
   for(let i=0;i<3;i++)slider(f,l,x-2.61,3.69+i*2.814,.168,.92,.689,2,porcelain,.381)
  }else{
   for(let i=0;i<3;i++)for(let k of pair)slider(f,l,x+k*1.524,3.687+i*2.814,.178,1.431,1.307,2,chrome,R.b(-.681,.35))
   if(l)brow(f.sub(x,.142),l,5.582,10.178)
  }
  if(j===0||j===6){
   f.box(x,1.195,.176,4.438,2.201,.149,0x332b21,M.METAL)
   rail(f.sub(x,.272),l,4.425,.059,1.866,cinder,11)
   grille(f,x,1.972,.289,4.206,.257,0x735b41,l)
  }else if(j%2)grille(f,x,1.446,.152,3.465,.59,brown,l)
  else boxDoor(f.sub(x,.132,0,.155),l,brown)
 }
}
export function flats725(b,r,l,nav){
 // Local +x goes toward Homer. Public entrance is through the gate at
 // the far corner of the long block, alongside the southern palm.
 const f=new Frame(b,527.266,338.435,h+.0028)
 if(nav){
  nav.rect(f,7.16,2.572,1.763,4.831,.067)
  nav.rect(f,10.112,4.576,4.399,.193,.078)
  nav.rect(f,-9.451,2.212,.393,4.225,.14)
  nav.rect(f,-8.963,4.296,1.357,.117,.104)
  nav.rect(f,-1.207,.758,11.177,1.007,.069)
  nav.rect(f,11.684,2.212,.23,4.417,.067)
  nav.rect(f,7.711,2.317,1.717,4.637,.097)
  return
 }
 const D=51.727
 skin(f,0,-D/2,17.974,D,.013,11.056,taupe,M.STUCCO)
 // Raised mechanical overrun at the alley, measured at just under 14 m.
 skin(f,3.439,-49.801,10.048,7.115,.107,13.724,0xb9a685,M.STUCCO)
 f.box(3.439,13.697,-49.802,10.293,.177,7.362,0x80705f,M.METAL)
 f.box(0,11.021,-25.833,18.232,.132,51.936,cinder,M.METAL)
 f.flat(0,11.101,-25.832,17.748,51.344,0xd5ccba,M.GRAVEL)
 for(let i=0;i<4;i++)cooler(f.sub(3.692,-13.883-i*6.71,0,11.113),l,1.826,1.061,.607)
 const wall=f.sub(0,.023)
 for(let y of [2.221,5.079])wall.box(0,y,.054,18.105,.124,.176,cinder,M.METAL)
 // Asymmetric group of two-light and four-light bands.
 const groups=[[-7.453,1.451,2],[-3.921,2.716,4],[-.659,1.392,2],[2.516,3.109,4],[6.737,1.535,2]]
 for(let [idx,[x,w,n]] of groups.entries()){
  for(let i=0;i<2;i++){
   const z=i?6.568:3.784
   slider(wall,l,x,z,.017,w,1.346,n,porcelain,[.178,-.297,.333,0,-.941][(idx+i)%5],0xa4a49b)
   if(l&&n===4){
    wall.box(x,z,.101,.101,1.371,.095,porcelain,M.PLA,29)
    if(i)wall.box(x+.437,z+.303,.042,.768,.056,.097,porcelain,M.PLA,29)
   }
  }
  // Dark folded sheet metal on the top storey returns into every reveal.
  wall.box(x,9.54,.161,w+.657,2.066,.367,0x695746,M.METAL)
  slider(wall,l,x,9.375,.354,w,1.596,n,porcelain,idx===0?.423:-.166,0x9c9d92)
  brow(wall.sub(x,.41),l,w+.572,10.252,0x544736)
 }
 for(let i=0;i<=groups.length;i++){
  const a=i?groups[i-1][0]+groups[i-1][1]/2+.044:-9.053
  const c=i<groups.length?groups[i][0]-groups[i][1]/2-.036:9.057
  if(c<=a)continue
  const q=wall.sub((a+c)*.5,.425)
  q.box(0,9.343,-.124,c-a,2.944,.846,0x786655,M.METAL)
  shutters(q.sub(0,.304),l,c-a,7.867,10.817,0x756553)
  q.box(0,7.875,.076,c-a+.029,.093,.583,0x554539,M.METAL)
 }
 const crown=wall.sub(0,.731)
 crown.box(0,10.613,-.197,18.146,.754,.466,0x706150,M.METAL)
 shutters(crown.sub(0,.041),l,18.136,10.293,10.94,0x716356)
 crown.box(0,11.004,.048,18.257,.121,.124,dark,M.METAL)
 // Inset galleries run along each side of the building.
 for(let s of pair){
  const q=f.sub(s*8.988,s>0?0:-D,-s*h)
  side725(q,l,s)
  if(l)downspout(q,s>0?.397:D-.399,.116,10.774,0x664c3b,l,.432)
 }
 const rear=f.sub(0,-D,pi)
 for(let i=0;i<3;i++)for(let u of [3.882,6.874])slider(rear,l,u,3.726+i*2.764,.101,1.827,1.326,2,chrome,.314)
 for(let x of [-7.093,-2.156])for(let y of [5.461,8.323,11.121])grille(rear,x,y,1.641,1.745,1.174,cinder,l)
 // Entry from Cowper. Bronze gate between two sandy stucco garden walls.
 const q=f.sub(9.501,4.576)
 for(let side of pair){
  const w=side<0?1.183:1.377
  q.box(side*(1.002+w/2),1.136,0,w,2.167,.258,0xb8a17f,M.STUCCO,31)
  q.box(side*(1.002+w/2),2.186,0,w+.125,.103,.344,0xcab398,M.STONE)
  q.box(side*1.001,1.12,0,.113,2.124,.126,dark,M.METAL)
 }
 curbGate(q,l,1.895,1.973,dark,.104)
 q.box(0,1.268,.052,1.968,.056,.058,dark,M.METAL)
 q.box(-.371,1.081,.088,.142,.414,.048,0x403326,M.METAL)
 const entrance=f.sub(7.714,2.317)
 skin(entrance,0,0,1.768,4.678,0,2.615,taupe,M.STUCCO)
 entrance.box(0,2.564,0,1.841,.143,4.788,brown,M.METAL)
 sign(q,-1.764,1.362,.147,.827,.377,'725',0x25241f,'Sans',670,1)
 touchpad(q.sub(-1.123,.139),l)
 wall.box(7.244,1.11,.144,.219,.437,.242,0x48372d,M.METAL)
 wall.box(7.244,1.14,.269,.12,.311,.048,0xffe5b4,M.GLOW)
 pave(f.sub(9.566,-1.191),1.621,8.131,.147,0xad9c81,M.BRICKWALK,6)
 curbGate(f.sub(-8.878,4.342),l,1.661,1.936,cinder,.154)
 f.box(-9.184,1.187,2.194,.219,2.114,4.389,0xaf9981,M.STUCCO)
 f.box(11.683,1.126,2.208,.217,2.124,4.382,0xbc9f7f,M.STUCCO)
 drive(f.sub(-13.474,-51.981),4.277,61.582,0x938a7b)
 const R=rng(725.06)
 border(f.sub(-1.773,1.153),l,12.591,1.861,1.488,0x4c6439,0xb97a69,725)
 border(f.sub(5.454,1.183),l,2.539,1.146,1.184,0xa58a3c,0xdbbe69,726)
 border(f.sub(-5.83,3.881),l,3.516,1.462,.594,0x536532,0xefe2b7,725.13)
 // Squat palms stand in cropped beds outside both ends of the property.
 for(let [x,z] of [[-10.923,2.951],[11.853,5.212]]){
  f.pole(x,z,.124,.019,1.477,0x70533d,M.SOIL,1.462,16)
  if(l===2)for(let j=0;j<12;j++)tuft(f,x+cos(j*.544)*1.012,.154,z+sin(j*.544)*1.009,.628,.427,0x7c8948,R)
 }
 for(let j=0;j<3;j++)border(f.sub(-5.912+j*3.928,5.051),l,2.743,1.315,.656,[0x715338,0x6d782e,0x6b8a4e][j],0,727+j)
}


export function court735(b,r,l,nav){
 // Only a small hooked porch roof is visible from Cowper. Behind a tall
 // garden screen the apartment roof rises a few decimetres to the north.
 const f=new Frame(b,528.969,361.467,h+.0046)
 const w=8.931,d=21.533,brick=0xbe7353,blonde=0x978668,pale=0xd3c9ae
 if(nav){
  nav.rect(f,1.394,4.682,5.911,.329,.068)
  nav.rect(f,-2.753,4.535,2.166,.181,.093)
  nav.rect(f,4.294,2.432,.25,4.818,.091)
  nav.rect(f,-4.067,2.4,.207,4.535,.081)
  nav.rect(f,-6.653,3.871,5.226,.215,.072)
  nav.rect(f,-.103,-6.438,9.254,13.468,.107)
  return
 }
 skin(f,0,-d/2,w,d,0,2.929,blonde,M.STUCCO)
 const slab=f.sub(0,0,0,2.86),gutter=0x928363
 slab.b.quad(slab.p(-4.872,.467,.461),slab.p(4.87,.078,.461),slab.p(4.87,.078,-21.909),slab.p(-4.872,.467,-21.909),0xc4b7a0,M.GRAVEL)
 for(let z of [.432,-21.881])slab.beam([-4.878,.417,z],[4.877,.025,z],.245,.144,gutter,M.METAL)
 for(let s of pair){
  const q=f.sub(s*w*.5,0,-s*h),y=s>0?2.871:3.209
  q.box(s*d*.5,y-.144,.168,d+.335,s>0?.19:.473,.429,gutter,M.STUCCO)
  q.box(s*d*.5,y+.045,.277,d+.835,.162,.409,pale,M.METAL)
  const R=rng(735+s)
  for(let k=0;k<5;k++){
   const frame=q.sub(s*(1.912+k*4.326),0)
   slider(frame,l,0,k%2?1.929:1.568,.031,k%2?1.328:2.604,k%2?.645:1.344,k%2?2:3,cream,R.b(-.703,.667))
   if(s===1&&k%2===0){
    boxDoor(frame.sub(2.033,.026,0,.172),l,cinder,true)
    sconce(frame,1.427,1.803,.03,l)
   }
  }
 }
 for(let i=0;i<3;i++)cooler(f.sub(-1.721,-4.146-i*6.761,0,3.223),l,.834,.757,.314)
 slider(f,l,1.482,1.465,.033,4.671,1.824,4,cream,-.37)
 boxDoor(f.sub(-2.513,.017,0,.161),l,0x584437,true)
 for(let x of [-2.234,1.934])slider(f.sub(0,-d,pi),l,x,1.422,.021,2.277,1.404,3,pale,.323)
 const gate=f.sub(-2.894,4.558)
 const q=f.sub(1.392,4.689)
 skin(q,0,0,5.998,.362,.128,2.87,brick,M.BRICK)
 q.box(0,2.853,0,6.053,.101,.411,tint(brick,1.041),M.BRICKWALK)
 for(let s of pair){
  const t=f.sub(s*(s>0?4.259:4.119),2.241,-s*h)
  t.box(0,1.174,0,4.815,2.179,.267,brick,M.BRICK)
  t.box(0,2.238,0,4.832,.116,.318,tint(brick,1.1),M.BRICKWALK)
 }
 for(let u of pair)gate.box(u*1.103,1.309,0,.187,2.337,.192,pale,M.PLANK)
 gate.box(0,2.463,0,2.632,.199,.284,pale,M.PLANK)
 gate.box(0,2.581,-1.051,2.843,.092,3.177,0x615642,M.METAL)
 gate.box(0,1.224,.018,2.036,2.056,.098,0x455a4d,M.PLANK)
 gate.box(0,2.206,.142,1.329,.325,.073,0x39493c,M.PLANK)
 sign(gate,0,2.212,.186,.621,.209,'735',cream,'Serif',610,4)
 if(l){
  for(let x of [-.821,-.669,-.528,-.375,-.23,-.081,.076,.232,.366,.51,.676,.82])gate.box(x,1.264,.074,.025,1.872,.039,0x627261,M.PLANK,29)
  gate.box(.832,1.141,.129,.067,.263,.049,0xd9c997,M.METAL)
  touchpad(gate.sub(1.291,.321))
 }
 pave(f.sub(-2.876,.052),1.392,7.947,.143,0x9c8d74,M.BRICKWALK,6)
 drive(f.sub(6.137,-21.214),3.173,32.944,0xa29483)
 f.flat(.884,.134,6.052,5.784,2.077,0x6c5441,M.SOIL)
 border(f.sub(2.116,6.431),l,3.354,1.783,.749,0x527342,0xce8058,736)
 curbGate(f.sub(-6.653,3.871),l,5.226,1.818,0x8e7450)
 border(f.sub(-6.74,4.797),l,4.836,1.265,1.648,0x52653c,0xd98c71,739)
 border(f.sub(-5.921,6.431),l,2.619,1.351,.722,0x7d923e,0,734)
 border(f.sub(-.47,5.592),l,1.708,1.127,1.033,0x557049,0xd49e62,732)
 const R=rng(732)
 if(l)for(let t of [-.981,1.025,3.247]){
  const q=f.sub(t,5.703)
  for(let j=0;j<13;j++){
   const s=q.sub(0,0,j*2.399)
   let tip=R.b(.534,1.407),v=R.b(.258,.652),w=R.b(.056,.133)
   s.b.tri(s.p(-w,.142,0),s.p(w,.142,0),s.p(0,tip,v),0x547038,M.PLA)
   s.b.tri(s.p(.016,.133,.148),s.p(0,tip,v),s.p(w,.142,0),0x768449)
  }
 }
}
function canvas(f,l,w,y,c){
 const q=f.sub(0,0,0,y),project=.822,drop=.424
 q.b.quad(q.p(-w*.5,0,.018),q.p(w*.5,0,.018),q.p(w*.5,-drop,project),q.p(-w*.5,-drop,project),c,M.FABRIC)
 q.box(0,-drop-.067,project,w,.153,.056,tint(c,.845),M.FABRIC)
 for(let s of pair){
  const x=w*.5*s
  q.b.tri(q.p(x,-drop,.016),q.p(x,0,.016),q.p(x,-drop,project),tint(c,.822),M.FABRIC)
  if(l){
   q.beam([x,.014,.018],[x,-drop+.012,project],.026,.038,tint(c,1.148),M.FABRIC)
   q.pipe([x,-drop-.413,0],[x,-drop-.065,project-.031],.018,gunmetal,M.METAL,.017,5)
  }
 }
 if(l===2)for(let i=1;i<4;i++){
  const x=(i/4-.5)*w
  q.beam([x,.009,.019],[x,-drop+.013,project-.013],.012,.015,tint(c,1.091),M.FABRIC)
 }
}
export function awnings745(b,r,l,nav){
 const f=new Frame(b,530.252,374.647,h+.003)
 const w=9.523,d=21.107,shell=0xddd3ad,sill=0xeae0c7,awning=0x9a3333,glass=0x969285
 if(nav){
  nav.rect(f,.047,.732,3.114,1.472,.151)
  nav.rect(f,.059,1.769,1.981,1.224,.072)
  nav.rect(f,-4.477,-9.377,.811,4.12,.097)
  nav.rect(f,-4.724,4.784,.174,9.385,.101)
  nav.rect(f,4.656,4.774,.167,9.52,.092)
  nav.rect(f,-2.848,9.416,3.917,.181,.129)
  nav.rect(f,2.793,9.414,3.864,.181,.129)
  nav.post(f,-3.554,4.187,.094)
  return
 }
 skin(f,0,-d*.5,w,d,.069,7.448,shell,M.STUCCO)
 skin(f,-4.987,-9.032,.973,4.021,.024,7.488,shell,M.STUCCO)
 f.flat(0,7.46,-10.472,w,d,0xd7d4c4,M.GRAVEL)
 f.box(0,.382,-10.529,w+.126,.431,d+.114,0xbaa580,M.PEBBLE)
 f.box(0,7.512,-10.528,w+.122,.122,d+.17,sill,M.STONE)
 f.box(0,7.57,-10.538,w+.161,.059,d+.213,0xcbbfa4,M.METAL)
 f.flat(0,7.604,-10.472,w-.357,d-.468,0xd6d1c4,M.GRAVEL)
 const front=f.sub(0,.036)
 for(let s of pair){
  const q=front.sub(s*2.79,0)
  for(let i=0;i<2;i++){
   const y=2.25+i*3.351
   sash(q,0,y,.012,2.082,1.776,2,sill,l,1,glass)
   q.box(0,y-.953,.062,2.366,.099,.202,sill,M.STONE)
   canvas(q,l,3.257,y+1.113,awning)
  }
  if(l)grille(front,s*3.193,.786,.015,.922,.304,0xb4a27e,l)
  const side=f.sub(w*s*.5,0,-s*h)
  for(let j=0;j<6;j++){
   let x=[1.754,4.138,6.263,9.078,13.451,18.037][j]
   const q=side.sub(s*x,s<0&&j===3?.728:.018)
   const small=j===1||j===4
   for(let i=0;i<2;i++)sash(q,0,2.201+3.348*i+(small?.46:0),.016,small?.745:j%2?1.621:1.076,small?.84:1.63,j%2&&!small?2:1,sill,l,1)
   if(j%2===0)grille(q,0,.705,.023,.833,.272,0xb6a68e,l)
  }
  downspout(side,s*.286,.081,7.466,tint(shell,.917),l,.106)
  downspout(side,s*20.862,.093,7.461,tint(shell,.856),l,.113)
 }
 // The garden has a small white balustrade over a square-column porch.
 const porch=front.sub(.021,.148)
 porch.box(0,3.791,.599,3.386,.22,1.958,sill,M.STONE)
 porch.box(0,3.665,.587,3.044,.137,1.666,cream,M.PLA)
 for(let s of pair){
  let u=1.267*s
  porch.box(u,2.195,1.158,.208,3.163,.213,porcelain,M.PLA)
  for(let h of [.807,3.392])porch.box(u,h,1.158,.342,.216,.336,sill,M.PLA)
  porch.box(s*1.546,4.253,1.481,.142,.918,.159,sill,M.PLA)
  spindles(porch.sub(s*1.531,.694,h),0,0,3.873,1.482,.839,porcelain,l)
 }
 spindles(porch,0,1.487,3.881,3.02,.828,porcelain,l)
 for(let i=0;i<2;i++){
  const base=.692+3.211*i
  transomDoor(front,.014,base,0x58362a,porcelain,l,2)
  sconce(front,.839,base+1.674,.042,l)
 }
 sign(porch,0,3.804,1.587,.649,.161,'745',0x50473b,'Serif',610,5)
 porch.box(0,.38,.572,3.082,.634,1.581,0xb7a488,M.STONE)
 landing(porch.sub(0,1.323),l,1.611,1.063,.706,4,0xb6a48d,dark)
 const rear=f.sub(0,-d,pi)
 for(let x of [-2.865,0,2.865])for(let y of [2.247,5.621])sash(rear,x,y,.012,1.423,1.748,2,sill,l,1)
 for(let i=0;i<4;i++)cooler(f.sub(1.862,-5.266-4.044*i,0,7.613),l,.639,.837,.441)
 pave(f.sub(.018,2.385),1.494,7.49,.146,0xbda98e,M.CONCRETE,5)
 for(let s of pair){
  let w=3.783
  f.box(s*2.815,.338,9.427,w,.402,.194,0x9e8966,M.CONCRETE)
  curbGate(f.sub(s*2.804,9.45),l,w,.763,dark,.138)
  f.box(s*4.667,.355,4.774,.209,.467,9.532,0xab9771,M.CONCRETE)
  if(l)curbGate(f.sub(s*4.675,4.772,h),l,9.343,.731,dark,.186)
  border(f.sub(s*2.814,8.812),l,3.213,1.194,.799,s>0?0x537236:0x668342,0xe67552,s*746)
  border(f.sub(s*3.931,4.826,h),l,5.513,1.468,1.289,s>0?0x634835:0x476635,0,745*s)
  border(f.sub(s*2.847,1.477),l,2.901,1.99,1.181,0x866538,0xd0b469,748*s)
 }
 gardenTree(f,-3.554,4.187,5.317,1.791,0x898439,745,l)
}

