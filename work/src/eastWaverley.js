// University Avenue, Waverley to Kipling. The north side is one city
// footprint with five distinct building faces. All dimensions in metres.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {Frame} from './mesh.js'
import {shade,pane,iron,reveal,course,smallPrint} from './millwork.js'
import {glazing,entry,room,tracklights,displayCase} from './display.js'
import {mealWalls} from './university403Plan.js'
import {venetia} from './venetiaRooms.js'
import {northShell} from './plymire.js'
import {venetiaSeats,venetiaWalls} from './venetiaPlan.js'
import {canopy} from './props.js'
import {espresso,ivory,sides,side,wall,openings,vault,letters,crown,twoTop,planter} from './eastMasonry.js'
import {yayoi403} from './yayoiDining.js'
import {pho405} from './pho405.js'

function optical(f,l){
 const w=4.992,stone=0xa59c90,bronzeFrame=0x494845
 let [left,right]=openings(f,w,4.553,6.916,stone,M.STUCCO,[[.831,1.975,4.725,6.286],[2.966,4.104,4.721,6.281]])
 for(let q of [left,right])pane(q,0,q.w,q.s,q.h,2,bronzeFrame,23,l,0,5.796)
 wall(f,0,w,6.915,7.268,stone)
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

const seating=[[362.334,0,0xce5964],[367.74,0,0],[382.235,0,0]]
const boxes=[[363.802,.747],[369.852,.862]]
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
  planter(f.sub(x,-.063),l,w,.651,.45,0xa98258,0)
 }
 if(g){mealWalls(g);venetiaWalls(g)}
}

export function northWaverley(b,r,l){
 const f=side(b,r)
 northShell(b,r,l)
 yayoi403(b,l)
 pho405(b,l)
 optical(f.sub(15.372,0),l)
 venetia(b,l)
 taste(f.sub(30.816,0),l)
 northOutdoor(b,l)
}

export function northGuests(dine){
 venetiaSeats(null,null,(q,type,k)=>{if(type==='curb'&&k)dine(q,k)})
 function occupy(q,a,b){
  if(a)dine(q.sub(-.56,.027,-pi*.5),a)
  if(b)dine(q.sub(.56,.027,pi*.5),b)
 }
 const front=new Frame(null,350.38,-11.43)
 const patio=new Frame(null,0,-8.484,0,.154)
 const groups=[[24,29],[0,0],[23,28]]
 for(let i=0;i<seating.length;i++)occupy(patio.sub(seating[i][0],0),...groups[i])
 occupy(front.sub(30.816+3.378,-1.79,0,.157),22,34)
}
