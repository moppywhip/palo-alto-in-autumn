// The two sides of Ramona along Addison. The fitted roofs establish the
// width, level and direction of each façade. See references/addison.md.
import {M,pi,tint,rng} from './palette.js'
import {dividedLight as light,wood,fascia,squarePost,doorLight,oriel} from './porchFrame.js'
import {pediment} from './carpentry.js'
import {dormer,downspout,sconce} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {chair} from './recess.js'
import {bush,pots,fence,tuft,gardenTree} from './garden.js'
import {strapLeaves,fountainGrass} from './straps.js'
import {addisonEast,westEnd} from './addisonEast.js'

const chalk=0xeeeade,linen=0xe7ddc6,reed=0xa4a890,spruce=0x3a4b43,cedar=0x9c6440
const putty=0xb1ad9b,smoke=0x665f58,oxblood=0x964636,iron=0x393533
const white=0xf2eee1
export const addisonPlans={
 51619:{color:0xb7b69d,side:M.CLAP,trim:chalk,shingles:0x7a756e,base:.906,ceiling:3.435,
  inset:[-1.511,1.761,1.752],step:[.084,1.805,5,.278],deck:0x80817a,detail:triple},
 51620:{color:0x989c94,side:M.STUCCO,trim:linen,plinth:M.STUCCO,foundation:0x94988e,sideLights:{3:[0,2.209,1.193,1.54,1,1,linen]},shingles:smoke,base:.899,ceiling:3.362,
  inset:[.844,3.43,2.687],step:[1.98,1.597,5,.295],deck:0x84796f,detail:pedimentHouse},
 51632:{color:cedar,side:M.SHAKE,trim:0x663a29,shingles:0x655a54,base:1.103,ceiling:3.684,
  fit:frontHip,inset:[.553,3.395,1.834],step:[1.952,1.629,6,.289],rail:'wood',railColor:0xccb588,
  panes:-2,casing:0x572c20,sideLights:{3:false},skirt:0x7d513c,deck:0x835741,detail:cedarDormer},
 50545:{color:0x9d6039,side:M.SHAKE,trim:chalk,shingles:0x6a6159,base:1.096,ceiling:3.696,
  inset:[-4.15,.958,2.162],step:[.018,1.643,6,.302],rail:'box',railColor:oxblood,skirt:0x704b33,
  sill:0x985339,deck:0x9d8065,treads:0x93897e,detail:turnIn},
 50546:{color:0xabb497,side:M.CLAP,trim:white,shingles:0x996c58,base:1.146,ceiling:3.631,
  inset:[-.906,1.083,1.621],step:[.078,1.688,6,.304],rail:'wood',railColor:white,glass:0x788582,
  lap:.091,treads:0x948b82,walk:0xc2b091,detail:arbourHouse},
 ...westEnd,...addisonEast
}

// The front return at 219 runs up into a small gabled dormer. The
// automated planar fit stretched its two faces right down to the eaves.
// Connect the lower hip to the measured drip corners and keep the rear
// return. The dormer itself has two rows of divided lights.
function frontHip(row){
 const [x,z,V,planes,walls]=row[10]
 const facets=[...planes.slice(0,4),[0,-562,[2,16,18,8,3]],planes[5]]
 const profile=walls.slice()
 profile[4]=[3924]
 return [x,z,V,facets,profile,[5,6,14,15,9,10,1,2,16,18,8]]
}

function triple({f,rear,left,right},o,l,nav,r){
 const B=o.base,H=o.ceiling
 clipped(f,l,nav,[[-4.413,1.743,-1.478,1.741,1.095,.989,0x55723a],
    [1.739,1.522,4.756,1.523,1.267,1.112,0x567333]])
 if(nav)return
 for(let s of [-1,1]){
  light(f,s<0?-3.303:3.406,2.384,2.413,1.584,3,1,chalk,l)
  squarePost(f,s<0?-1.446:1.672,-.05,B,H-.178,.154,chalk,l)
  const g=s<0?left:right
  light(g,0,2.661,1.047,.638,1,0,chalk,l)
  downspout(f,4.929*s,.04,3.36,putty,l)
  wood(f,1.254*s,B+.233,.018,.496,.463,.318,o.color)
  wood(f,1.254*s,B+.485,.018,.566,.082,.373,chalk)
 }
 doorLight(rear,.108,B,0x924e2e,chalk,l,3)
 sconce(rear,-.724,2.673,.034,l)
 fascia(f,0,10.13,3.296,chalk,l)
 // Short hipped eyebrow and twin dark sashes over the recess.
 dormer(f.sub(-.126,0),2.664,-.694,3.878,4.852,chalk,reed,o.shingles,l)
 if(l===2){
  wood(f,-.126,4.369,-.57,.096,.748,.123,linen)
  pots(f,1.234,-.49,r,l,.824,0xe39264,B+.025)
  for(let j=0;j<10;j++)tuft(f,r.b(-4.17,-1.316),.12,r.b(2.103,2.54),.387,r.b(.19,.353),0x839343,r)
 }
}

function pedimentHouse({f,rear,left},o,l,nav,r){
 const B=o.base
 if(nav)return
 // Stucco gable, broad boxed cornice and a three-light vent.
 light(f,-1.281,2.224,2.988,1.671,3,0,o.trim,l)
 fascia(f,0,7.223,3.413,linen,l)
 fascia(f.sub(0,-2.821),4.944,2.899,3.426,linen,l)
 wood(f,-.258,4.135,.03,1.438,.576,.093,linen)
 f.front(-.258,4.135,.083,1.233,.401,iron,M.IRON)
 if(l)for(let j=-2;j<=2;j++)wood(f,-.258,4.135+j*.085,.104,1.22,.036,.069,putty)
 for(let i=-7;l&&i<=7;i++)wood(f,-.193+i*.367,3.595,.101,.068,.172,.186,linen)
 doorLight(rear,1.956,B,spruce,linen,l,3)
 light(left,.157,2.226,1.293,1.39,1,1,linen,l)
 squarePost(f,3.249,-.108,B+.472,3.249,.144,linen,l)
 f.box(3.074,B+.253,-1.306,.669,.495,2.618,o.color,M.STUCCO)
 f.box(3.096,B+.539,-1.311,.723,.09,2.693,putty,M.STONE)
 // Narrow brass tag and sashes on the return.
 f.box(3.947,2.319,-2.764,.36,.186,.069,0x4a382e,M.METAL)
 downspout(f,-3.322,.04,3.61,putty,l)
 if(l){
  for(let x of [-3.091,-.421,.669])pots(f,x,.381,r,l,r.b(.72,.935),0xef983c,.158)
  // A folded shopping cart is just visible behind the porch wall.
  const q=f.sub(2.791,-.567)
  for(let s of [-1,1]){
   q.pole(.19*s,0,B+.155,.803,.019,iron,M.IRON)
   q.ball(.19*s,B+.112,0,.105,iron,M.IRON,.105,.036)
   q.ball(.19*s,B+.112,.032,.062,putty,M.METAL,.062,.023)
  }
  q.box(0,B+.686,-.147,.373,.533,.244,0x545a51,M.FABRIC)
  wood(q,0,B+.969,0,.409,.051,.044,iron)
  for(let j=0;j<6;j++)bush(f,4.287+j*.366,.126,.25+r.b(-.08,.08),.252,r.b(.293,.556),0x557737,r,l)
 }
}

function cedarDormer({f,rear},o,l,nav,r){
 const B=o.base,trim=o.trim
 clipped(f,l,nav,[[-4.034,1.163,-.419,1.149,.878,.787,0x525e32],
  [-4.731,-2.567,-4.682,.73,.915,.666,0x526136]])
 if(nav)return
 // A squared-in porch behind the shingled skirt, with the corner lights
 // on the projecting enclosed half. The small projecting dormer above
 // occupies about a third of the roof width.
 oriel(f,o,l,-1.884,2.537,1.609,3.316,3.828,.482,3,-3,trim)
 const west=f.sub(-4.322,0,pi/2)
 light(west,-.898,2.524,1.288,1.652,2,-2,trim,l)
 for(let x of [-4.268,-7.964,-10.294])light(west,x,2.445,1.011,1.327,1,1,trim,l)
 fascia(f,-1.868,4.674,1.492,trim,l)
 light(rear,2.082,2.507,1.677,1.706,2,-2,trim,l)
 doorLight(f.sub(.553,-1.035,-pi/2),0,B,0x6a3823,trim,l,3)
 fascia(f,0,8.713,3.615,trim,l)
 const q=f.sub(-.035,-.658)
 q.box(0,4.695,-1.626,2.579,1.087,3.251,cedar,M.SHAKE)
 pediment(q,0,5.164,.083,2.994,.774,3.354,trim,cedar,o.shingles,l,M.SHAKE)
 light(q,0,4.721,2.193,.684,2,-4,trim,l,.025,0xa19b71)
 if(l){
  wood(q,0,4.316,.139,2.739,.072,.268,trim)
  wood(q,0,5.184,.104,2.869,.084,.171,trim)
  for(let x of [-1.203,1.203])wood(q,x,4.69,.057,.108,1.042,.161,trim)
  for(let x of [.594,3.341])wood(f,x,2.309,.02,.123,2.351,.131,trim)
  downspout(f,4.151,.045,3.738,0x634133,l)
  // Tall slatted vents under the deep raised floor.
  for(let j=0;j<7;j++){
   let x=-3.916+j*.656
   f.front(x,.508,.031,.525,.461,0x39312c,M.IRON)
   for(let i=-2;i<=2;i++)wood(f,x+.1*i,.51,.052,.045,.485,.047,trim)
  }
  bush(f,.267,.134,.787,.613,.961,0x7a803b,r,l)
  if(l===2)strapLeaves(f,-.458,.142,1.798,.533,.383,0x99a149,r)
  // Climbing foliage wraps the outside corner of the cedar wall.
  for(let j=0;j<14;j++){
   const x=-4.179+r.b(-.108,.147)
   bush(f,x,.153+j*.247,r.b(-.033,.142),r.b(.188,.287),.424,0x425d35,r,l)
  }
 }
}

function turnIn({f,right,rear},o,l,nav,r){
 const B=o.base
 if(nav)return
 light(f,2.586,2.603,1.322,1.658,1,1,chalk,l)
 for(let x of [-2.621,-1.038])light(rear,x,2.535,1.213,1.592,1,1,chalk,l)
 doorLight(right,.053,B,oxblood,chalk,l,2)
 squarePost(f,-4.019,-.076,B,3.612,.152,0x89402f,l)
 fascia(f,0,8.35,3.658,linen,l)
 const rail=f.sub(-2.483,-.061,0,-.135)
 rail.box(0,B+.218,0,2.996,.712,.222,0x9b7855,M.SHAKE)
 wood(rail,0,B+.575,0,3.071,.089,.265,oxblood)
 rail.box(-1.514,B+.28,-.959,.216,.576,1.94,0xa17757,M.SHAKE)
 wood(rail,-1.514,B+.571,-.969,.259,.081,2.022,oxblood)
 if(l){
  // Red cap boards over the weathered shingle cheek walls.
  for(let j=0;j<4;j++)wood(rail,0,B+.064+j*.134,.113,2.976,.013,.019,0x765543)
  chair(f.sub(-3.378,-1.34,.515,B+.017),0xa58358,l,r)
  chair(f.sub(-.913,-1.498,-.226,B+.017),0xa97842,l,r)
  f.box(-1.956,B+.254,-1.476,1.057,.437,.476,0xa53c2e,M.FABRIC)
  for(let j of [-1,1])wood(f,-1.956+j*.512,B+.297,-1.477,.058,.533,.589,0x674b37)
  // Mailbox, porch pendant and pots.
  rear.box(.355,2.321,.124,.343,.368,.212,0x8b4033,M.METAL)
  rear.box(.355,2.522,.128,.404,.048,.243,oxblood,M.METAL)
  f.pole(-1.593,-.981,3.395,.267,.016,iron,M.METAL)
  f.ball(-1.593,3.331,-.981,.099,0xffeed1,M.GLOW,.136,.099,8)
  pots(f,-3.595,-.516,r,l,.914,0xf3dcac,B+.029)
  for(let s of [-1,1])for(let j=0;j<6;j++){
   const x=s*(1.457+.496*j)
   bush(f,x,.127,r.b(.667,1.163),r.b(.389,.627),r.b(.52,.978),j%2?0x65813e:0x526934,r,l,j===1?0xefdda5:0)
  }
  for(let s of [-1,1]){
   strapLeaves(f,s*1.344,.168,1.869,.613,.756,0x84a23f,r)
   pots(f,s*1.452,.618,r,l,.781,0xc44232,.132)
  }
  downspout(f,4.05,.031,3.709,linen,l)
 }
}

function pickets(f,x,X,z,l,nav){
 const w=X-x,q=f.sub((X+x)*.5,z)
 if(nav){nav.rect(q,0,0,w,.104,.046);return}
 if(l)fence(q,w,0,white,rng(134),l,.869)
 else q.front(0,.619,0,w,.956,white,M.FENCE,[0,0,w*.5,1])
}

function arbourHouse({f,rear},o,l,nav,r){
 const B=o.base
 pickets(f,-5.213,-.813,2.991,l,nav)
 pickets(f,.945,5.182,2.991,l,nav)
 pickets(f.sub(5.182,2.967,-pi/2),0,10.523,0,l,nav)
 if(nav)return
 oriel(f,o,l,-2.878,2.308,1.229,1.822,2.988,.373,2,1,white)
 light(f,2.853,2.36,1.541,1.373,1,1,white,l)
 doorLight(rear,.081,B,0x3a4544,white,l,2)
 const head=f.sub(-2.874,.566)
 head.box(0,3.221,-.289,1.585,.084,.632,white,M.PLANK)
 for(let s of [-1,1])head.beam([1.409*s,2.941,-.011],[1.409*s,2.941,-.603],.121,.133,white,M.PLANK)
 for(let s of [-1,1]){
  wood(f,s<0?-.835:1.005,2.456,.026,.143,2.495,.163,white)
  head.beam([1.451*s,2.949,.011],[.755*s,3.304,.011],.124,.126,white,M.PLANK)
  if(l){
   const q=f.sub(s<0?-.813:.945,2.991)
   squarePost(q,0,0,.145,1.968,.123,white,l)
   wood(q,0,1.912,0,.102,.161,.692,white)
   wood(q,0,1.302,0,.076,.056,.806,white)
   for(let j=-3;j<=3;j++)wood(q,0,1.645,j*.103,.041,.651,.036,white)
  }
 }
 wood(head,0,3.3,.012,1.567,.126,.122,white)
 fascia(f,0,9.839,3.556,white,l)
 wood(f,.062,2.029,2.991,2.293,.151,.143,white)
 if(l){
  wood(f,.066,1.946,2.991,2.172,.045,.172,white)
  for(let j=-5;j<=5;j++)wood(f,.062+j*.203,2.129,2.988,.07,.104,.879,white)
  f.pole(.058,-.806,3.254,.316,.017,iron,M.METAL)
  f.ball(.058,3.189,-.806,.092,0xe3bb70,M.GLOW,.158,.094,8)
  gardenTree(f,3.973,.99,4.55,1.636,0x52632e,780,l)
  gardenTree(f,-4.113,.87,3.266,1.319,0x719249,173,l)
  for(let s of [-1,1]){
   const q=f.sub(s*1.687,5.772)
   // The public walk continues between the gate and the pebble beds.
   // Only the thin grass verge, between pavement and gutter, is planted.
   q.flat(0,.128,.184,1.243,.884,0xb7a181,M.GRAVEL)
   if(l===2)for(let i=0;i<46;i++){
    const size=r.b(.043,.112)
    q.ball(r.b(-.61,.61),.137,r.b(-.222,.617),size,r.pick([0x978a7a,0xcdb79f,0xa49285,0xddd1b7,0x7b756e]),M.PEBBLE,size*.466,size*.775,5)
   }
   fountainGrass(q,l,0,.171,r,.951,1.159)
   bush(f,s*2.963,.12,.813,1.275,s>0?2.435:1.627,s>0?0x4d613b:0x788e37,r,l)
   for(let j=0;j<5;j++)bush(f,s*(1.208+j*.861),.129,2.353,r.b(.474,.673),r.b(.473,1.01),0x657441,r,l,j%2?0:0xe2b3af)
   if(l===2)strapLeaves(f,s*1.299,.156,2.422,.686,.991,0x869745,r)
  }
 }
}
