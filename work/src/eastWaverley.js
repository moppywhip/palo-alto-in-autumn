// University Avenue, Waverley to Kipling. The north side is one city
// footprint with five distinct building faces. All dimensions in metres.
import {M,pi,TAU,sin,cos,rng,tint,cream} from './palette.js'
import {Frame} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,shade,tiles,barnLamp,pane,door,bronze,iron,silver,paper,reveal,course,smallPrint} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {canopy,strand} from './props.js'
import {bush} from './garden.js'
import {espresso,lead,ivory,sides,side,wall,openings,vault,letters,crown,grille,ceilingLamp,twoTop,planter} from './eastMasonry.js'

// The wide dining windows and narrow entry belong to different addresses.
// The charcoal ventilation screen covers only the first suite.
function yayoi(f,l){
 const w=9.997,trim=0xd9bf94,paint=0xf1e3c8,chair=0x713416
 let [a,b,c]=openings(f,w,0,6.215,paint,M.STUCCO,[
  [.462,4.123,.157,4.013,1.04],[4.313,7.494,.659,4.011,.274],[7.827,w-.127,.659,4.014,.251]
 ])
 f.front(w/2,5.09,.018,w-.44,1.95,0x333337,M.METAL)
 for(let y of [4.13,6.08])f.box(w/2,y,.036,w-.388,.06,.103,lead,M.METAL)
 if(l)for(let i=0,n=l===2?108:38;i<n;i++){
  const u=.215+(w-.43)*(i+.5)/n
  f.box(u,5.113,.046,.031,1.917,.062,i%2?0x4b4845:0x3d3a36,M.METAL,13)
 }
 crown(f,w,6.225,0xb3a58f,.061)
 f.box(3.007,3.238,.182,5.672,.679,.36,trim,M.MAPLE)
 f.box(4.129,1.488,.061,.593,2.91,.35,0xb88a57,M.MAPLE,29)
 f.front(4.121,1.491,.241,.445,2.864,0xc79764,M.MAPLE)
 letters(f,3.312,3.234,.379,2.296,.481,'YAYOI',0x422018,'Fraunces',730,7)
 for(let [i,t] of ['JAPANESE TEISHOKU','RESTAURANT'].entries())
  sign(f,1.165,3.317-i*.15,.367,1.58,.122,t,0x5c3924,'Sans',700,6)
 for(let i=0;i<3;i++){
  let x=4.754+i*.224
  f.disk(x,3.23,.373,.105,.105,0x522919)
  f.front(x,3.235,.376,.052,.115,0xd2a36d)
 }
 if(!l){
  for(let q of [a,b,c])q.front(0,(q.h+q.s)/2,0,q.w,q.h-q.s,0x48362a,M.GLASS)
  return
 }
 room(f.sub(5,0),9.94,4.04,6.379,0x936340,0x50423a,0x77563a)
 const q=a.sub(-.075,0,-.136)
 entry(q,0,0,1.977,3.026,bronze,l,403,true)
 for(let s of sides)glazing(q,s*1.496,1.007,.16,3.032,1,bronze,l)
 glazing(q,0,3.955,3.032,4.021,2,bronze,l)
 a.flat(0,.164,.394,2.533,.785,0x412920,M.FABRIC)
 smallPrint(a,-1.134,.856,.476,.749,1.238,'TEISHOKU',espresso,[0xf4e7d9,0x782121],l)
 for(let s of sides)a.box(-1.134+s*.185,.55,.857,.033,.781,.035,espresso)
 for(let p of [b,c]){
  glazing(p,0,p.w,.661,4.012,p===c?1:2,bronze,l,0,2.895,.069,.68)
  for(let j=0,n=l===2?35:13;j<n;j++){
   const y=2.824-1.674*j/n
   p.box(0,y,-.086,p.w-.021,1.15/n,.069,0x5c3e2d,M.PLANK,17)
  }
  p.box(0,.652,.214,p.w+.102,.098,.313,0xc1ae94,M.STONE)
 }
 counter(f.sub(4.97,-4.673),5.732,1.217,.817,0x794328,0x352119)
 for(let u of [2.145,4.466,6.536,8.483])ceilingLamp(f,u,4.065,-2.915,.554,1.16,0xffd9ab)
 for(let u of [5.442,8.138])twoTop(f.sub(u,-1.627,0,.163),l,chair,trim)
 for(let u of [3.057,5.047,7.028]){
  f.box(u,2.394,-6.302,1.389,1.742,.102,chair,M.PLANK)
  f.front(u,2.397,-6.241,1.25,1.619,0xeee0c9,M.FABRIC)
  f.disk(u,2.511,-6.236,.251,.251,0x912718)
  for(let i=0;i<5;i++)f.front(u,1.754+i*.054,-6.229,.802,.028,0x412620)
 }
}

function menuPoster(){
 return pic('east405-specials',118,290,(g,w,h)=>{
  const R=rng(405)
  g.fillStyle='#2c211d'
  g.fillRect(0,0,w,h)
  const words=['PHỞ','BÁNH MÌ','BÚN','CƠM']
  for(let i=0;i<4;i++){
   let y=i*72
   g.fillStyle=i%2?'#943329':'#604042'
   g.fillRect(0,y,w,18)
   textFit(g,words[i],59,y+9,99,12,'Sans',700,'#ffe4b5',5)
   g.fillStyle='#fcf1d6';g.beginPath();g.ellipse(32,y+44,24,20,0,0,TAU);g.fill()
   g.fillStyle='#b96731';g.beginPath();g.ellipse(32,y+44,21,16,0,0,TAU);g.fill()
   for(let j=0;j<36;j++){
    let a=R()*TAU,d=R()*18
    g.fillStyle=R.pick(['#699644','#f4db7d','#f5e4c7','#bf2429','#6a3620'])
    g.beginPath();g.ellipse(32+cos(a)*d,y+44+sin(a)*d*.72,R.b(1,5),1.9,a,0,TAU);g.fill()
   }
   for(let j=0;j<9;j++){
    g.fillStyle=j===0?'#f6cf67':'#f8e9dd'
    g.fillRect(63,y+24+4.7*j,R.b(27,44),j?1.6:3)
   }
  }
 })
}

function banhMi(f,l){
 const w=5.375,c=0xf5e5c6,v=0x4c3532
 let [a,b]=openings(f,w,0,6.209,c,M.STUCCO,[[.134,1.678,.156,3.141,.606],[1.914,4.462,.655,3.14,.203]])
 crown(f,w,6.221,0xb4a891,.064)
 f.disk(.747,3.96,.096,.364,.362,v,0,22)
 f.disk(.747,3.96,.107,.318,.317,0xecd7ad,0,22)
 f.disk(.747,3.96,.111,.288,.286,v,0,22)
 sign(f,.747,4.034,.128,.463,.149,'PHỞ',paper,'Sans',810)
 sign(f,.747,3.9,.128,.468,.111,'BÁNH MÌ',cream,'Sans',650)
 letters(f,3.035,3.949,.071,3.84,.591,'PHỞ BÁNH MÌ',paper,'Narrow',760,1,true)
 if(!l){
  for(let q of [a,b])q.front(0,(q.h+q.s)/2,0,q.w,q.h-q.s,0x745550,M.GLASS)
  return
 }
 room(f.sub(w/2,0),w,3.211,5.182,0xd4ab82,0x8d7162,0xcda78c)
 f.box(w/2,4.469,-.916,w,2.784,1.421,c,M.STUCCO,61)
 entry(a,-.123,0,1.133,3.133,espresso,l,405,false)
 glazing(a,.601,.304,.158,3.135,1,espresso,l)
 glazing(a,-.7,.201,.159,3.141,1,espresso,l)
 glazing(b,0,b.w,.643,3.143,2,v,l)
 b.box(0,.639,.202,b.w+.09,.093,.38,0xa77d6e,M.STONE)
 f.box(4.894,1.951,.026,.747,2.173,.067,v,M.METAL)
 sign(f,4.899,1.951,.065,.702,2.036,menuPoster())
 f.box(.131,.571,.015,.16,.877,.159,0xb58243,M.METAL)
 f.box(.131,1.051,.019,.215,.119,.203,0xc38b41,M.METAL)
 counter(f.sub(3.32,-3.591),3.314,1.29,.702,0x9f623d,0x886555)
 tablet(f,2.354,-3.565,1.292,l)
 for(let x of [1.134,2.442,3.75]){
  ceilingLamp(f,x,3.152,-1.919,.323,.613)
  f.box(x,2.081,-5.131,1.123,.937,.072,v)
  if(l===2)sign(f,x,2.09,-5.086,.542,.832,menuPoster())
 }
 twoTop(f.sub(3.125,-1.11,0,.162),l,0xa9684c,0x7b513b)
}

function optical(f,l){
 const w=4.992,stone=0xa59c90,bronzeFrame=0x494845
 let [left,right]=openings(f,w,4.553,6.916,stone,M.STUCCO,[[.831,1.975,4.725,6.286],[2.966,4.104,4.721,6.281]])
 for(let q of [left,right])pane(q,0,q.w,q.s,q.h,2,bronzeFrame,23,l,0,5.796)
 wall(f,0,w,6.915,7.268,stone)
 tiles(f,w/2,6.903,-.47,w+.109,1.251,.539,0x543328,l)
 if(l)for(let i=0;i<8;i++)f.box(.226+.635*i,6.726,.304,.106,.162,.845,0x746455,M.PLANK)
 wall(f,0,w,3.594,4.556,stone)
 f.box(w/2,3.943,.122,w-.237,.47,.211,0x383939,M.METAL)
 letters(f,w/2,3.95,.232,w-.441,.363,'PENINSULA OPTICAL',ivory,'Sans',525,4)
 f.box(w/2,3.419,.081,w,.128,.247,0x887a66,M.STONE)
 // Arched display on either side of the recessed glass door.
 const middle=2.515,halfDoor=.597
 for(let [lft,rgt] of [[0,.271],[1.584,middle-halfDoor],[middle+halfDoor,3.414],[4.72,w]])wall(f,lft,rgt,0,3.599,stone,M.STUCCO,.033)
 wall(f,middle-halfDoor,middle+halfDoor,2.631,3.599,stone,M.STUCCO,.033)
 const a=reveal(f,middle,halfDoor*2,.157,2.63,.372,stone)
 const windows=[]
 for(let u of [.927,4.063]){
  const q=vault(f.sub(0,.044),l,u,1.311,.729,2.447,.665,3.599,.272,stone,M.STUCCO,0x756d60,.063)
  wall(f,u-.658,u+.658,0,.728,stone,M.STUCCO,.041)
  f.box(u,.71,.058,1.52,.103,.274,0x9d8e7b,M.STONE)
  windows.push(q)
  if(!l)q.front(0,1.915,0,1.324,2.491,0x48463d,M.GLASS)
 }
 if(!l){a.front(0,1.39,0,1.197,2.49,0x46423a,M.GLASS);return}
 room(f.sub(w/2,0),w,3.24,4.977,0xd2c8b3,0xb6a999,0xbfb7ad)
 entry(a,0,0,1.189,2.636,0x41413c,l,415,false,2.352)
 for(let q of windows){
  glazing(q,0,1.292,.739,3.131,1,bronzeFrame,l,0,2.425)
  q.box(0,2.734,-.015,.042,.662,.078,bronzeFrame,M.METAL)
  q.box(0,1.465,-.637,1.119,1.423,.117,0xddd5c6,M.STUCCO)
  for(let i=0;i<4;i++){
   let y=1.011+i*.322
   q.box(0,y,-.421,1.039,.028,.292,0xe9e2d1,M.LIMESTONE)
   if(l===2)for(let j=-2;j<=2;j++)spectacles(q,j*.191,y+.047,-.311,(i+j)%2?espresso:0x60322a)
  }
 }
 tracklights(f,2.48,-1.07,3.069,4,3,l)
 displayCase(f,1.241,-2.861,1.661,1.246,.586,.16,l)
}

export function spectacles(q,x,y,z,c){
 for(let s of sides){
  const u=x+s*.04
  q.ring(u,y,z,.031,.021,.006,c,M.METAL,8,0,TAU)
  q.box(u+s*.034,y+.009,z-.053,.007,.007,.109,c,M.METAL,7)
 }
 q.box(x,y+.008,z,.019,.006,.008,c,M.METAL,17)
}

// Café Venetia retains its two striped retractable awnings, five tall
// red casements, flower boxes and rows of goose-neck lamps.
function venetia(f,l){
 const finish=0xf3d589,red=0x99332b,blood=0x6b291f,w=10.452
 let [a,b]=openings(f,w,0,4.207,finish,M.STUCCO,[
  [.174,5.629,.155,3.054,.265],[6.265,10.262,.158,3.057,.29]
 ])
 const casements=[1.165,2.488,3.806,7.53,9.046]
 const sashes=openings(f,w,4.2,7.07,finish,M.STUCCO,casements.map(u=>[u-.434,u+.434,4.537,6.246,.099]))
 for(let [j,q] of sashes.entries()){
  const u=casements[j]
  pane(q,0,q.w,4.541,6.25,2,red,23,l,.012,5.657,.073,0x928886)
  f.box(u,4.436,.04,1.108,.111,.215,blood,M.STONE)
  f.ring(u,6.191,.035,.421,.099,.08,red,M.STUCCO,11)
  if(j>=3&&l){
   f.box(u,4.404,.197,1.081,.217,.342,0x664332,M.PLANK)
   let R=rng(u)
   for(let i=-2;i<=2;i++)bush(f,u+i*.179,4.423,.276,.168,.256,0x596830,R,l,0xb92838)
   if(l===2)for(let s of sides)f.beam([u+.311*s,4.22,.012],[u+.311*s,4.395,.41],.022,.032,iron,M.METAL)
  }
 }
 course(f,w/2,6.73,.033,w,blood,[[0,.132,.587],[.123,.19,.637,1.163],[.251,.11,.723]])
 tiles(f,w/2,6.991,-.796,w+.115,1.674,.714,0x934e34,l)
 if(l)for(let j=0;j<23;j++)f.box(.152+j*.46,6.658,.322,.123,.176,.791,red,M.PLANK)
 for(let u of [.495,1.863,3.169,4.526,6.905,8.316,9.692])barnLamp(f,u,4.486,.044,l)
 letters(f,2.766,3.857,.048,3.294,.493,'VENETIA',0x4b2917,'Fraunces',474,6)
 for(let [x,d] of [[2.889,5.689],[8.247,4.213]]){
  shade(f,x,3.486,d,.01,1.551,0xb34639,l,'','Sans',0xf1be91,.42,.195)
  f.front(x,2.812,1.573,d,.051,0x844239,M.FABRIC)
 }
 if(!l){
  for(let q of [a,b])q.front(0,1.514,.006,q.w,3.16,0x544035,M.GLASS)
  return
 }
 room(f.sub(w/2,0),w,3.222,6.74,0xd6b374,0xaf895e,0x978b7e)
 for(let [q,count] of [[a,5],[b,3]]){
  if(q===a){
   glazing(q,-.593,q.w-1.186,.493,3.052,count,blood,l)
   q.box(-.593,.301,.025,q.w-1.187,.392,.072,blood,M.PLANK)
   entry(q,(q.w-1.173)*.5,0,1.174,3.069,blood,l,417,false)
  }else{
   glazing(q,0,q.w,.458,3.054,count,blood,l,0,2.538)
   q.box(0,.267,.022,q.w,.401,.076,0x972f1e,M.PLANK)
  }
 }
 for(let u of [1.232,3.216,6.711,8.858]){
  ceilingLamp(f,u,3.205,-1.816,.391,.619,0xffdeb3)
  twoTop(f.sub(u,-1.294,0,.16),l,0x963e2e,0xb88443)
 }
 const oak=0x7f4c32
 f.box(5.053,1.661,-6.55,8.069,2.971,.232,0x5a3831,M.PLANK)
 let R=rng(419)
 for(let j=0;j<3;j++){
  const y=1.003+j*.523
  f.box(5.006,y,-6.304,7.953,.071,.415,oak,M.PLANK)
  if(l===2)for(let i=0;i<28;i++){
   let u=1.593+.262*i,k=R.b(.185,.254)
   f.pole(u,-6.212,y+.05,k,.061,R.pick([0x502b21,0x365239,0x473d2b,0x313533]),0,.053,6)
   f.pole(u,-6.213,y+.05+k,.08,.02,0xb4804a,M.METAL,.022,6)
   f.front(u,y+.151,-6.146,.083,.098,0xe5d3a3,M.FABRIC)
  }
 }
 counter(f.sub(4.329,-4.281),6.811,1.168,.881,oak,0xe7c8a3)
 f.box(3.121,1.448,-4.451,1.109,.55,.461,iron,M.METAL)
 f.box(3.12,1.536,-4.217,1.156,.429,.122,0xba482a,M.METAL)
 f.box(3.116,1.741,-4.213,1.206,.133,.461,silver,M.CHROME)
 for(let s of sides){
  f.pipe([3.13+s*.444,1.444,-4.175],[3.121+s*.472,1.271,-4.017],.013,silver,M.CHROME)
  f.pole(3.127+s*.295,-4.128,1.182,.089,.038,paper,M.STUCCO,.05,7)
 }
 displayCase(f,7.744,-3.361,2.803,1.367,.912,.157,l)
 smallPrint(f,5.934,.084,.431,.642,1.537,'ESPRESSO',blood,[0x362e27,0xffedbd],l)
}

function taste(f,l){
 const w=7.564,facade=0xafa59e,frieze=0xe7c399,ruby=0x95201b
 const [q]=openings(f,w,0,7.768,facade,M.STUCCO,[[.391,w-.389,.15,4.181,.327]])
 crown(f,w,7.72,0xe9dfcb,.142)
 course(f,w/2,4.532,0,w-.708,frieze,[[0,.162,.293],[.764,1.471,.147,.973],[1.519,.183,.203],[1.736,.174,.297,1.078]])
 const rose=tint(frieze,1.071)
 for(let j=0;j<7;j++){
  const u=.783+.994*j
  f.box(u,5.343,.151,.148,1.464,.257,frieze,M.STONE,29)
  f.box(u,6.306,.123,.283,.211,.417,rose,M.STONE)
  if(!l)continue
  f.pole(u,.157,6.412,.347,.085,frieze,M.STUCCO,.026,7)
  f.ball(u,6.782,.155,.077,rose,M.STONE,.119,.077,6)
  for(let h of [4.724,5.914])f.box(u,h,.17,.224,.097,.315,rose,M.STONE)
  if(j===6)continue
  f.disk(u+.497,5.302,.169,.357,.357,0xb1845a,M.STUCCO,12)
  f.disk(u+.497,5.302,.174,.327,.326,frieze,M.STUCCO,12)
  if(l===2)for(let i=0;i<7;i++){
   const a=TAU*i/7
   f.disk(u+.497+.179*cos(a),5.302+.179*sin(a),.191,.093,.103,rose,M.STONE,7)
  }
  f.disk(u+.497,5.302,.197,.099,.103,0xd3a071,M.STONE,8)
 }
 shade(f,w/2,3.818,w-.482,0,1.61,ruby,l,'','Sans',0,.336,.468)
 f.front(w/2,3.226,1.622,w-.411,.057,0xca5343)
 letters(f,w/2-.124,3.031,1.64,2.724,.421,'TASTE',0xffce4d,'Fraunces',818,1,true)
 for(let s of sides){
  f.disk(w/2+s*1.884,3.034,1.644,.121,.121,0xfac35b)
  f.ring(w/2+s*1.884,3.034,1.651,.16,.16,.019,0xffcf45,0,13,0,TAU)
 }
 if(!l){q.front(0,2.144,.01,q.w,4.2,0x412e28,M.GLASS);return}
 room(f.sub(w/2,0),w,4.251,5.966,0xb66c52,0x765444,0x604534)
 const oak=0x4c251f
 glazing(q,0,q.w,3.372,4.146,9,oak,l)
 entry(q,1.637,-.122,1.875,3.374,oak,l,423,true)
 glazing(q,-1.337,q.w*.5+.69,.652,3.374,4,oak,l)
 glazing(q,2.982,.805,.652,3.374,1,oak,l)
 q.box(-1.31,.352,.047,4.066,.621,.107,ruby,M.PLANK)
 q.box(2.991,.38,.033,.811,.617,.115,ruby,M.PLANK)
 f.box(.131,1.973,.058,.079,3.952,.133,0x654436,M.PLANK)
 smallPrint(f,.715,.016,.532,.884,1.663,'TASTE',oak,[0xeddcc3,0x64382a],l)
 for(let i=0;i<5;i++){
  const u=.848+i*1.326
  f.pole(u,-1.806,3,.99,.011,iron,M.METAL,.011,5)
  f.ball(u,2.921,-1.803,.253,0xe0422b,M.GLOW,.303,.244,10)
  for(let y of [2.624,3.172])f.pole(u,-1.801,y,.049,.119,oak,M.METAL,.116,7)
 }
 for(let i=0;i<3;i++){
  twoTop(f.sub(1.415+i*1.963,-1.79,0,.157),l,oak,0xcda681)
  f.box(1.466+i*2.32,2.082,-5.84,1.102,1.963,.125,oak,M.PLANK)
  f.front(1.466+i*2.32,2.093,-5.771,1,1.866,0xe0ce8e,M.FABRIC)
 }
}

const seating=[[362.265,.935,0xce5964],[367.74,0,0],[372.182,1.126,0xa18dad],[376.326,1.433,0xbb575a],[379.721,1.175,0x9587ad],[382.235,0,0]]
const boxes=[[363.802,.747],[369.852,.862],[374.821,.804],[378.114,.908],[380.865,.623]]
export function northOutdoor(b,l,g=null){
 if(!l&&!g)return
 const f=new Frame(b,0,-8.484,0,.154)
 for(let [x,s,c] of seating){
  const q=f.sub(x,0)
  if(g){g.rect(f,x,0,1.657,.847,.071);continue}
  twoTop(q,l,0x973725,0x986143)
  if(s)canopy(q,s,s>1?2.948:2.705,c,l,false)
 }
 for(let [x,w] of boxes){
  if(g){g.rect(f,x,-.063,w,.49,.047);continue}
  planter(f.sub(x,-.063),l,w,.651,.45,0xa98258,x===378.114?0xf49b47:0)
 }
 if(g)return
 for(let u of [371.055,381.909]){
  f.pole(u,.444,0,3.347,.042,0x32382d,M.METAL,.035,7)
  f.pipe([u,3.297,.442],[u,4.373,-2.775],.01,0x302c27,M.METAL,.009,5)
 }
 strand(f.sub(376.482,.429),10.856,l,.387,3.305)
}

export function northWaverley(b,r,l){
 const f=side(b,r)
 // With the eastern service bay and dogleg retained, cap the lower ranges
 // separately to keep the parapets at their measured heights.
 let P=r[4].slice()
 P.splice(12,4,350.38,-12.36,388.76,-12.36)
 shell(b,[r[0],r[1],6.108,r[3],P],l,0xd9c8ad,M.STUCCO,'NW')
 const v=side(b,r,5)
 const ret=10.997,V=v.sub(v.len-ret,0)
 wall(v,0,v.len-ret,0,6.214,0xe1d9be)
 wall(V,0,ret,0,6.213,0xe1d9be)
 V.front(ret*.5,5.085,.017,ret,1.926,0x383534,M.METAL)
 V.box(ret/2,6.226,.024,ret,.135,.206,0x62615d,M.METAL)
 V.box(8.116,3.234,.119,4.339,.661,.24,0xcfa879,M.MAPLE)
 letters(V,8.087,3.236,.249,2.207,.497,'YAYOI',0x421e18,'Fraunces',746,7)
 for(let [u,w] of [[1.735,1.745],[4.199,2.365],[8.266,3.533]]){
  pane(V,u,w,.586,3.861,2,espresso,53,l,.045,2.801,.085)
  V.box(u,.526,.07,w+.163,.148,.309,0xb89f81,M.STONE)
 }
 if(l){
  for(let j=0,n=l===2?96:38;j<n;j++)V.box(ret*(j+.5)/n,5.114,.044,.027,1.894,.052,lead,M.METAL,13)
  for(let u of [3.18,6.475,14.374])grille(v,u,4.411,.013,1.763,.746,0xd2bfa4,l)
  for(let u of [7.433,12.335])door(v,u,.052,1.169,2.509,0x8d826d,l,'',false,41,false,1.926)
  for(let u of [2.188,13.787,v.len-.178])v.pole(u,.082,.106,6.124,.073,0xb5aa91,M.METAL,.071,8)
 }
 const offsets=[0,9.997,15.372,20.364,30.816]
 for(let [j,fn] of [yayoi,banhMi,optical,venetia,taste].entries())fn(f.sub(offsets[j],0),l)
 for(let [x,w,y] of [[15.372,15.444,7.06],[30.816,7.564,7.68]]){
  f.box(x+w/2,(6.112+y)/2,-12.018,w,y-6.112,22.916,0xc2aa8e,M.STUCCO,30)
  f.flat(x+w/2,y+.006,-12.015,w,22.914,0x9d9085,M.GRAVEL)
 }
 f.box(38.734,2.812,-8.505,.703,5.634,16.842,0x4f4339,M.STUCCO)
 northOutdoor(b,l)
}

export function northGuests(dine){
 function occupy(q,a,b){
  if(a)dine(q.sub(-.56,.027,-pi*.5),a)
  if(b)dine(q.sub(.56,.027,pi*.5),b)
 }
 const front=new Frame(null,350.38,-11.43)
 const patio=new Frame(null,0,-8.484,0,.154)
 const groups=[[24,29],[0,0],[33,25],[30,21],[0,0],[23,28]]
 for(let i=0;i<seating.length;i++)occupy(patio.sub(seating[i][0],0),...groups[i])
 occupy(front.sub(5.442,-1.627,0,.163),31,25)
 occupy(front.sub(13.122,-1.11,0,.162),0,27)
 occupy(front.sub(20.364+1.232,-1.294,0,.16),32,29)
 occupy(front.sub(20.364+6.711,-1.294,0,.16),21,0)
 occupy(front.sub(30.816+3.378,-1.79,0,.157),22,34)
}
