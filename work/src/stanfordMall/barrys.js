import {M,pi,rng,TAU,sin,cos,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {fitOut,roomShell,entryPair,casement,address} from './lease.js'
import {H0,barry} from './ladyPlan.js'
import {desk,runway,casework,rounded,globe,box,fill} from './retail.js'
import {fineRail,mirror,spots} from './fittings.js'
import {form,bottle} from './merch.js'
import {rail,boards,letters,wall,milk,black,chrome,glow} from './shopfront.js'
import {mixing,mixer,cold,menu} from './counter.js'
import {range} from './axis.js'
import {ring} from './salon.js'
const cement=0xb8aea8,iron=0x39383b,white=0xf6f4ec,ebony=0x201d20,warm=0xa55939,red=0xc82027,asphalt=0x353131,P=pi*.5
const {w,d}=barry
// The two diagonal strokes use the same datum on the treatment by the
// entry, the high transom and the oak batten wall at the reception.
function stripes(q,l,x,y,z,k,c,light){
 let m=light?M.GLOW:M.METAL
 for(let i=0;i<3;i++)for(let s of [-1,1]){
  let v=y+(.741+i*.348)*k
  q.beam([x,v,z],[x+s*.652*k,v-.45*k,z],.109*k,.064*k,c,m)
 }
 if(!l)return
 const star=[]
 for(let i=0;i<10;i++){
  let a=i*TAU/10,r=(i%2?.113:.231)*k
  star.push([x+r*sin(a),y+.23*k+r*cos(a),z+.026*k])
 }
 for(let j=0;j<10;j++)q.b.tri(q.p(x,y+.204*k,z+.032*k),q.p(...star[j]),q.p(...star[(j+1)%10]),c,m)
}
function front(q,l,u){
 const {w,d}=u
 for(let [x,X]of [[0,.667],[w-.667,w]])wall(q,x,X,0,H0,cement,M.CUT_STONE,.32,.025)
 let H=5.639,B=5.275
 wall(q,.661,w-.661,H,H0-H,cement,M.CONCRETE,.248,-.023)
 for(let [x,X]of [[.66,1.317],[5.376,6.009],[8.919,9.444],[w-1.318,w-.66]])wall(q,x,X,0,H,iron,M.METAL,.59,.312)
 for(let [x,X]of [[1.316,5.385],[9.433,w-1.317]]){
  casement(q,l,x,X,.057,3.395,2,iron,.072,.219,0,.435)
  casement(q,l,x,X,3.585,B,2,iron,.074,.218)
  rail(q,x,X,3.482,.362,.204,iron,.123)
  stripes(q,l,(x+X)*.5,.096,.145,.819,white,true)
 }
 wall(q,.659,w-.659,B,H-B,iron,M.METAL,.576,.311)
 const x=u.entry,a=x-u.width*.5,b=x+u.width*.5
 wall(q,5.978,a,0,H,iron,M.METAL,.294,.04)
 wall(q,b,8.938,0,H,iron,M.METAL,.294,.04)
 wall(q,a,b,3.18,H-3.18,iron,M.METAL,.292,.041)
 entryPair(q,l,u,3.197,black,.051,chrome,true,2.568)
 letters(q,x,4.37,.084,4.89,.699,'BARRY’S',white,'Narrow',875,1,true)
 address(q,l,x,2.995,.141,.563,u.number,white)
 for(let y of [3.221,3.312])q.box(w*.5,y,.938,w-.34,.079,1.729,iron,M.METAL)
 q.box(w*.5,3.242,1.827,w-.307,.17,.123,iron,M.METAL)
 if(l)for(let u of [1.274,4.563,w-4.566,w-1.279]){
  for(let s of [-1,1])q.beam([u,3.398,1.773],[u+s*.873,5.316,.233],.069,.094,chrome,M.METAL)
 }
}
const fixtures=[
 [2.792,-1.083,2.731,.977,0,'riser'],[11.616,-1.161,3.111,1.045,0,'riser'],
 [.605,-4.137,3.873,.704,-P,'retail'],[14.697,-4.461,4.334,.691,P,'rail'],
 [4.281,-6.879,5.651,.801,0,'desk'],[11.337,-6.883,5.678,.829,0,'bar'],
 [1.281,-9.253,1.699,.809,0,'cold'],[3.676,-9.364,2.883,.527,0,'shelf'],
 [12.594,-9.213,3.688,.762,0,'prep'],[9.738,-9.287,1.767,.74,0,'cold'],
 [3.541,-9.696,6.917,.124,0,'division'],[11.983,-9.696,6.296,.124,0,'division'],
 [4.573,-19.44,7.608,.739,0,'mirror'],[12.311,-19.493,5.519,.64,0,'lockers'],
 [14.631,-14.631,7.781,.622,P,'mirror'],[.622,-14.876,7.467,.73,-P,'bench']
]
for(let j=0;j<5;j++)fixtures.push([2.169+j*1.227,-12.386,.861,2.154,pi,'run'],[8.998+j*1.125,-12.399,.882,2.158,pi,'run'])
for(let j=0;j<3;j++)for(let i=0;i<4;i++)fixtures.push([2.906+i*2.93+(i>1?.411:0),-15.397-j*1.431,1.457,.497,0,'lift'])
function treadmill(q,l){
 q.box(0,.118,0,.841,.233,2.114,black,M.METAL)
 q.box(0,.229,.051,.677,.089,1.719,0x37383a,M.MATTE)
 q.box(0,.316,-.782,.811,.167,.442,iron,M.METAL)
 if(l===2)for(let j=0;j<20;j++)q.box(0,.275,-.616+j*.078,.639,.006,.011,0x4b4543,M.MATTE,16)
 for(let s of [-1,1]){
  q.beam([s*.377,.133,-.756],[s*.359,1.223,-.57],.062,.058,chrome,M.METAL)
  q.pipe([s*.368,1.023,-.568],[s*.321,.844,-.138],.033,black,M.METAL)
 }
 q.box(0,1.144,-.583,.718,.364,.17,iron,M.METAL)
 q.box(0,1.216,-.487,.424,.184,.066,0x2e1614,M.MATTE)
 q.box(0,1.241,-.447,.201,.043,.019,0xe34838,M.GLOW)
}
function goods(q,l,k,w,d){
 const tones=[0xe3d9d5,black,0x262630,0x424040,0x877381],ash=0x8b5d3c
 switch(k){
 case 'desk':desk(q,l,w,d,iron,M.METAL,chrome,'BARRY’S',milk);return
 case 'bar':
  desk(q,l,w,d,0x804632,M.PLANK,white)
  for(let j=0;j<4;j++)bottle(q.sub(j*.183-w*.444,.048,0,.94),[red,white,black,red][j],l,.897)
  return
 case 'shelf':case 'prep':
  casework(q,w,.924,d,iron,M.METAL,chrome)
  for(let j=0;j<4;j++)if(k==='prep')mixer(q.sub((j-1.5)*.542,.011,0,.927),l,j)
  else bottle(q.sub((j-1.5)*.531,0,0,.928),white,l)
  return
 case 'cold':cold(q,l,w,2.235);return
 case 'division':
  boards(q,-w*.5,w*.5,0,4.654,.117,l,warm,.081,M.PLANK,.096)
  q.box(0,2.3,-.096,w,4.609,.084,asphalt,M.METAL)
  for(let j=0;j<Math.floor(w/.354);j++)q.box((j+.5-Math.floor(w/.354)*.5)*.354,2.338,.059,.035,4.607,.122,0xb26e46,M.PLANK)
  stripes(q,l,0,2.713,.19,.99,iron,false);return
 case 'riser':
  casework(q,w,.287,d,ash,M.PLANK)
  form(q.sub(-.474,0,.131,.291),l,black,false,1,true)
  form(q.sub(.559,0,-.166,.291),l,0xa9a6ae,false,.974,true);return
 case 'retail':case 'rail':
  for(let i=0;i<16;i++)q.box(0,.271+i*.179,-.232,w,.047,.203,ash,M.PLANK,31)
  fineRail(q,l,w,tones,2,black);return
 case 'run':treadmill(q,l);return
 case 'mirror':mirror(q,l,w,2.728,iron);return
 case 'lift':
  for(let s of [-1,1])q.box(.511*s,.161,0,.105,.333,.396,iron,M.METAL)
  q.box(0,.39,0,w,.135,d,0x76332a,M.FABRIC)
  if(l===2)for(let j of [-.083,.093]){
   q.pipe([-.17,.127,j],[.171,.127,j],.024,chrome,M.CHROME)
   for(let s of [-1,1])q.pipe([.114*s,.127,j],[.183*s,.127,j],.079,black,M.METAL,.081,6)
  }return
 case 'lockers':
  q.box(0,1.116,0,w,2.237,d,iron,M.METAL)
  for(let j=0;j<11;j++)for(let h=0;h<3;h++){
   let x=w*((j+.5)/11-.5),y=.43+h*.708
   q.box(x,y,d*.5,w/11-.024,.697,.034,0x6b6257,M.METAL)
   if(l===2)q.box(x-.147,y,d*.5+.019,.056,.087,.028,chrome,M.CHROME)
  }return
 case 'bench':
  for(let h=0;h<3;h++)q.box(0,.283+h*.371,0,w,.086,d,iron,M.METAL)
  if(l===2)for(let j=0;j<19;j++)for(let h=0;h<3;h++){
   let x=w*((j+.5)/19-.5),y=.41+h*.371
   q.pipe([x-.134,y,0],[x+.134,y,0],.017,chrome,M.CHROME)
   for(let s of [-1,1])q.pipe([x+.066*s,y,0],[x+.138*s,y,0],.082,black,M.METAL,.082,6)
  }
 }
}
function gym(q,l,u){
 front(q,l,u)
 roomShell(q,u,4.65,cement,M.CONCRETE)
 q.flat(w*.5,.009,-14.927,w-.196,10.623,asphalt,M.VINYL)
 q.box(w*.5,4.629,-14.939,w-.195,.038,10.297,ebony,M.METAL)
 if(!l)return
 spots(q,l,fixtures,(p,a,b,k)=>goods(p,l,k,a,b))
 for(let j=0;j<4;j++){
  let x=1.721+j*3.848
  runway(q,l,x,-.72,x,-8.592,4.482,5,chrome)
  q.box(x,4.47,-14.842,.084,.049,10.146,red,M.GLOW)
 }
 for(let j=0;j<5;j++)q.box(w*.5,4.375,-11.186-j*1.864,w-.278,.054,.074,0xef4025,M.GLOW)
 for(let x of [3.558,11.684])q.box(x,3.151,-6.631,2.138,.593,.114,iron,M.METAL)
 sign(q,3.558,3.151,-6.568,1.575,.349,'LIFT',0xe83932,'Narrow',720,5,true)
 sign(q,11.684,3.151,-6.568,1.511,.355,'FUEL',0xe83932,'Narrow',720,5,true)
 for(let x of [2.957,4.271,10.941,12.338])q.pole(x,-6.642,3.413,1.273,.013,iron,M.METAL,.015,5)
}
export function barrys(plan){
 fitOut(plan,barry,gym,fixtures,[[3.766,-8.267,.047,24,black],[10.218,-8.119,-.161,27,iron],[11.177,-5.904,pi,29],[3.788,-5.987,pi-.013,21],[2.373,-3.164,1.29,33],[13.093,-4.179,-2.186,37],[10.164,-2.992,.53,26]],[[4.1,-3.195,4.157,1.116],[10.461,-3.128,4.306,1.055],[6.489,-7.041,4.325,.825],[12,-6.742,3.894,.761],[7.411,-12.317,3.913,.38]],M.TERRAZZO,0xa69a94)
}
