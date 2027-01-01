// @ts-check
/** @import {Point,Vector} from '../types/geometry.js' */
/** @import {PlayerMotion,Support,Action,Conversation,Attention} from '../types/pose.js' */
// Rig space is in metres. +x points forward, y up, z to the wearer's right.
// Each bone is three affine rows, shared by the color and depth passes.
import {sipAt,cupWrist,lips,hasCup} from './takeaway.js'
import {trimming} from './barberRig.js'
import {barShift} from './barWork.js'
import {leftReach,forkGrip,handAngle,leftRoll} from './silverware.js'
import {workHeight,reach as dishCenter} from './cooking.js'
import {handoff,server} from './coffee.js'
import {pi,TAU,sin,cos,hypot,abs,floor,atan2,mix,min,max} from './palette.js'
export const Bones=20,Stride=Bones*12,Capacity=1024
export const walk=0,talk=1,phone=2,seated=3,riding=4,coffee=5,looking=6,browsing=7,dining=8,collect=9,stool=10,salute=11,lunge=12,whisk=13,rolling=14,supper=15
/** @typedef {ReturnType<typeof exchange>} Dialog */
/** @type {Vector} */
const leg=[0,.916,0]
/** @type {Vector} */
const head=[.016,1.496,0]
/** @param {number} x */
const fract=x=>x-floor(x)
// Most animation curves are at one of their endpoints. Clamp with
// comparisons to avoid Math.min/max calls in the JavaScriptCore loop.
/** @param {number} a @param {number} b @param {number} v */
function smooth(a,b,v){
 const x=(v-a)/(b-a)
 return x<=0?0:x>=1?1:x*x*(3-2*x)
}
/** @param {number} v @param {number} a @param {number} b */
function clamp(v,a,b){
 const lower=v<a?a:v
 return lower>b?b:lower
}
/**
 * @param {Float32Array} a @param {number} k @param {Vector} p @param {number} x @param {number} y
 * @param {number} z @param {number} r @param {number} [w] @param {number} [b]
 */
export function put(a,k,p,x,y,z,r,w=0,b=0){
 joint(a,k,p[0],p[1],p[2],x,y,z,cos(r),sin(r),cos(w),sin(w),cos(b),sin(b))
}
// The limb solver already has some of the cosine/sine pairs. Accept
// those directly, in pitch, yaw, roll order, without allocating pivots.
/**
 * @param {Float32Array} a @param {number} k @param {number} x0 @param {number} y0 @param {number} z0
 * @param {number} x @param {number} y @param {number} z @param {number} c @param {number} s @param {number} C
 * @param {number} S @param {number} u @param {number} v
 */
function joint(a,k,x0,y0,z0,x,y,z,c,s,C,S,u,v){
 // Rotate the mesh about its rest joint and translate to the solved position.
 const l=C*c-S*v*s,h=-C*s-S*v*c,g=-S*u
 const d=u*s,e=u*c,f=-v
 const i=S*c+C*v*s,j=-S*s+C*v*c,m=C*u
 a[k]=l;a[k+1]=h;a[k+2]=g;a[k+3]=x-(x0*l+y0*h+z0*g)
 a[k+4]=d;a[k+5]=e;a[k+6]=f;a[k+7]=y-(x0*d+y0*e+z0*f)
 a[k+8]=i;a[k+9]=j;a[k+10]=m;a[k+11]=z-(x0*i+y0*j+z0*m)
}
// Build in the arm's own swing plane. The tangent is stable even when
// the wrist rises past the elbow and the forearm points straight up.
/**
 * @param {Float32Array} a @param {number} k @param {number} y0 @param {number} z0 @param {number} x
 * @param {number} y @param {number} z @param {number} pitch @param {number} reach @param {number} [twist]
 */
function armJoint(a,k,y0,z0,x,y,z,pitch,reach,twist=0){
 const s=sin(pitch),c=cos(pitch),u=cos(reach),v=sin(reach)
 const h=-s*u,g=s*v,e=c*u,f=-c*v
 a[k]=c;a[k+1]=h;a[k+2]=g;a[k+3]=x-(y0*h+z0*g)
 a[k+4]=s;a[k+5]=e;a[k+6]=f;a[k+7]=y-(y0*e+z0*f)
 a[k+8]=0;a[k+9]=v;a[k+10]=u;a[k+11]=z-(y0*v+z0*u)
 if(twist){
  // Pronation around the bone's long axis. The elbow and wrist
  // endpoints must not move when the palm rolls onto the denim.
  const co=cos(twist),si=sin(twist)
  for(let j=k;j<k+12;j+=4){
   let h=a[j],v=a[j+2]
   a[j]=co*h-si*v
   a[j+2]=si*h+co*v
   a[j+3]+=(v-a[j+2])*z0
  }
 }
}
/**
 * @param {Float32Array} a @param {number} k @param {number} x @param {number} y @param {number} z
 * @returns {Point}
 */
function point(a,k,x,y,z){
 return [a[k]*x+a[k+1]*y+a[k+2]*z+a[k+3],a[k+4]*x+a[k+5]*y+a[k+6]*z+a[k+7],a[k+8]*x+a[k+9]*y+a[k+10]*z+a[k+11]]
}
/** @param {Float32Array} a @param {number} row @param {Vector} p @returns {Point} */
export function transform(a,row,p){return point(a,row*12,...p)}
// Single support covers just over half a cycle per foot. During that time
// the ankle travels backwards by exactly the distance advanced by the root.
/** @param {number} p */
function footAngle(p){
 if(p<.09)return .155*(1-smooth(0,.09,p))
 if(p>.416)return -.441*smooth(.416,.622,p)+.596*smooth(.626,.998,p)
 return 0
}
/** @param {number} phase @param {number} length */
function stepAt(phase,length){
 const p=fract(phase),r=footAngle(p)
 let x=length*(.254-p),y=.085
 if(p>.552){
  const u=(p-.552)/.448
  x+=length*u*u*(3-2*u)
  y+=sin(u*pi)**2*(.079+.046*cos(u*pi))
 }
 const tip=sin(r)
 y+=max(-.188*tip,.067*tip)-.078*(1-cos(r))
 return [x,y,r]
}
// One cycle per stride. The support interval shortens into a run,
// leaving the ground between footfalls. During the swing a cubic passes
// through toe-off, heel recovery, knee drive and an extended front foot.
/** @param {number} phase @param {number} length */
function runningFoot(phase,length){
 const p=fract(phase),contact=.226,x=.106*length
 if(p<=contact){
  let r=.109*(1-smooth(0,.072,p))-.343*smooth(.112,.235,p)
  return [x-p*length,.083+max(-.188*sin(r),.067*sin(r))-.078*(1-cos(r)),r]
 }
 const u=(p-contact)/(1-contact)
 /** @param {number} a @param {number} b @param {number} v @param {number} w @param {number} t */
 function k(a,b,v,w,t){
  let tq=t*t,j=tq*t
  return (1-3*tq+2*j)*a+(3*tq-2*j)*b+(j-2*tq+t)*v+(j-tq)*w
 }
 let a=x-contact*length,X,H,R
 const speed=-length*(1-contact)
 const pull=mix(.507,.669,smooth(1.93,3.188,length))
 if(u<.27){
  let v=u/.27
  X=k(a,-pull,speed*.27,.086,v)
  H=k(.142,.453,.39,.265,v)
  R=k(-.337,-1.126,-.367,-.117,v)
 }else if(u<.64){
  let v=(u-.27)/.37
  X=k(-pull,.049,.087,.916,v)
  H=k(.453,.253,.352,-.358,v)
  R=k(-1.126,-.632,-.151,.978,v)
 }else{
  let v=(u-.64)/.36
  X=k(.049,x,.819,speed*.36,v)
  H=k(.253,.09,-.331,-.027,v)
  R=k(-.632,.109,.897,0,v)
 }
 return [X,max(H,.083+max(-.188*sin(R),.067*sin(R))-.078*(1-cos(R))),R]
}
// Solve a two-link leg from the hip to the planted ankle, including during
// the crank rotation on a bicycle. The knee bends toward the direction of travel.
const thigh=.432,calf=.401
const footC=cos(.037),footS=sin(.037)
const handC=cos(.073),handS=sin(.073)
/**
 * @param {Float32Array} out @param {number} k @param {number} x @param {number} y @param {number} z
 * @param {number} u @param {number} v @param {number} w @param {number} d @param {number} rot
 */
function limb(out,k,x,y,z,u,v,w,d,rot){
 let dx=u-x,dy=v-y,dz=w-z
 let l=clamp(hypot(dx,dy),abs(thigh-calf)+.003,thigh+calf-.0002)
 let a=atan2(dx,-dy)+Math.acos(clamp((thigh*thigh+l*l-calf*calf)/(2*l*thigh),-1,1))
 const s=sin(a),c=cos(a)
 let px=x+thigh*s,py=y-thigh*c
 let low=atan2(u-px,py-v)
 let tz=.089*d
 const bend=-dz*.99,shin=-dz*1.28
 joint(out,k,0,.916,tz,x,y,z,c,s,1,0,cos(bend),sin(bend))
 joint(out,k+12,0,.484,tz,px,py,(z+w)*.5,cos(low),sin(low),1,0,cos(shin),sin(shin))
 joint(out,k+24,0,.083,tz,u,v,w,cos(rot),sin(rot),footC,d*footS,1,0)
}
// Fast close and slower opening. Derive timing from each actor's phase
// instead of sampling a new random value during a frame or a time jump.
/** @param {number} time @param {number} phase */
export function eyelid(time,phase){
 const seconds=3.684+.873*sin(phase*4.16)
 let u=fract((time+phase*2.977+.19*sin(.791*time+phase))/seconds)*seconds
 if(u<=.011||u>=.244)return 0
 return smooth(.011,.083,u)*(1-smooth(.106,.244,u))
}
// A turn has a short hold, two phrases, then a beat before the reply.
// Anticipate the end of a sentence with a small nod and breathe between
// phrases. The ears, neck and hands all get the same envelope.
/** @param {number} t @param {Conversation} p @param {number} phase */
export function exchange(t,p,phase){
 const x=t*p.rate+p.offset,cycle=x-Math.floor(x)
 const q=p.reply?(cycle-p.split)/(1-p.split):cycle/p.split
 const reply=p.reply?cycle/p.split:(cycle-p.split)/(1-p.split)
 const syllable=.837+.163*sin(t*14.68+phase)
 const speaking=smooth(.052,.119,q)*(1-smooth(.83,.956,q))*(1-.811*smooth(.398,.476,q)*(1-smooth(.503,.582,q)))
 const beat=smooth(.522,.779,reply)*(1-smooth(.845,.995,reply))
 const nod=beat*(.057*cos(7.93*t+phase)-.064)
 const glance=smooth(.826,.988,sin(t*.917+p.offset+phase))
 const angle=p.angle*(1-.451*glance)+sin(t*.687+phase)*.086
 const hand=phase<3.218?1:-1
 const gesture=speaking*(.564+.288*sin(4.667*t+phase)+.147*cos(t*7.315+phase))
 // A whole hand coming up from a lap takes longer than a syllable.
 // Give it a full rise and fall over the speaker's turn. Lip motion,
 // nods and small gestures at a table keep their faster timing.
 const span=smooth(.039,.361,q)*(1-smooth(.664,.968,q))
 const reach=span*(.746+.131*sin(2.73*t+phase))
 return {speaking:speaking*syllable,nod,glance,angle,hand,gesture,reach}
}

/**
 * @param {Float32Array} q @param {number} start @param {number} time @param {number} phase @param {number} nod
 * @param {Action} action @param {number} run @param {number} stride @param {number} bite @param {number} eyeY
 * @param {Dialog|null} dialog @param {number} warmth
 */
function features(q,start,time,phase,nod,action,run,stride,bite,eyeY,dialog,warmth){
 const shut=mix(.103*warmth,1,eyelid(time,phase)),h=start+12
 const voice=dialog?.speaking??(action===talk?.769:(action===dining||action===supper)?.235*(1-bite):0)
 let speech=0
 if(voice){
  const phrase=.58+.25*cos(time*2.479+phase)+.17*sin(time*1.536+phase)
  speech=smooth(.37,.62,phrase)*(.42+.39*sin(time*19.41+phase)+.171*sin(time*10.3+phase))
 }
 const open=.00421*bite+.00631*max(0,speech)*voice+.00149*warmth
 // A ponytail hangs from the knot. The player's short hair moves about
 // the crown instead, with a slight lag behind each footfall.
 const lead=eyeY===1.590
 const swing=lead?.038*sin(2.195*time+phase)+.026*run*sin(stride-.762):
  run*.181*sin(stride+.782)+.039*sin(time*2.274+phase)
 const flap=lead?.014*sin(time*3.827+phase)+run*(.021+.039*cos(2*stride-.914)):
  clamp(-nod*.836,-.207,.544)-.064+run*.08*cos(2*stride-.512)
 const a=cos(flap),b=sin(flap),c=cos(swing),d=sin(swing)
 const crownX=lead?.01:-.096,crownY=lead?1.698:1.65
 const lid=1-.973*shut,lashScale=1-.614*shut
 const lidCenter=.973*eyeY-.00154,lashCenter=.614*eyeY-.00315
 for(let i=0;i<12;i+=4){
  const x=q[h+i],y=q[h+i+1],z=q[h+i+2],p=q[h+i+3],v=start+i
  // The lids, cornea and lash line compress together. The 1.3 mm
  // forward shift keeps the crease just ahead of the cheek.
  const l=v+16*12,j=v+17*12,k=v+18*12
  q[l]=x;q[l+1]=y*lid;q[l+2]=z
  q[l+3]=p+shut*(lidCenter*y+.0013*x)
  // A separate lash line retains thickness when the cornea closes.
  const lash=v+19*12
  q[lash]=x;q[lash+1]=y*lashScale;q[lash+2]=z
  q[lash+3]=p+shut*(lashCenter*y+.0027*x)
  q[j]=x;q[j+1]=y;q[j+2]=z;q[j+3]=p-open*(y+.263*x)
  q[k]=a*x+b*y;q[k+1]=c*(a*y-b*x)+d*z;q[k+2]=d*(b*x-a*y)+c*z
  q[k+3]=p+crownX*(x-q[k])+crownY*(y-q[k+1])
 }
}
/** @param {number} time @param {number} phase */
export const foodClock=(time,phase)=>(time+phase*1.36)/(6.619+sin(phase)*1.342)
/**
 * @param {Float32Array} out @param {number} start @param {Action} action @param {number} time
 * @param {number} cycle @param {number} amplitude @param {number} within @param {number} id
 * @param {number} phase @param {number} pace @param {number} length @param {number} [wide]
 * @param {PlayerMotion|null} [player] @param {Support|null} [support] @param {Conversation|null} [pair]
 * @param {Attention|null} [notice] @param {number} [model]
 */
export function pose(out,start,action,time,cycle,amplitude,within,id,phase,pace,length,wide=1,player=null,support=null,pair=null,notice=null,model=0){
 let t=cycle*TAU,run=action===walk?amplitude:0,bike=action===riding&&!player?.rack,fork=action===supper,meal=action===dining||fork,sit=action===seated||meal||action===stool
 let s=sin(time*1.936+phase),q=cos(t),b=sin(t)
 const sinPhase=sin(phase),cosPhase=cos(phase),doubleStep=sin(2*t)
 let tilt=bike?-.491:sit?-.156-.083*s:action===phone?-.095:run*(-.077+.014*cos(t*2))-.015+.013*s
 let yaw=bike?.042*q:run*.119*q+.039*sin(phase+time*.707)*(1-run)
 let side=bike?.027*q:.019*run*b+.01*s
 let hx=bike?-.169:sit?0:.009*run*doubleStep+.016*(1-run)*s
 let hy=bike?.992+.004*doubleStep:sit?.553:.906-.051*run*q*q-.005*run+.0034*s
 let hz=bike?.019*q:run*.027*b+.022*(1-run)*sin(phase*.69+time*.921)
 let lean=bike?.019*q:-.037*run*b
 let turn=bike?.278:run?.195:.318
 let hturn=turn*sin(.778*time+phase)*cos(.357*time+phase)+(action===looking?.41*sin(.26*time+phase):0)
 // At a complete stop, slide off the nose of the saddle to
 // put one foot down. The other shoe stays on its crank.
 const foot=bike&&player?.foot,rack=player?.rack
 if(foot){hx+=.154*foot;hy-=.094*foot;hz+=.044*foot;tilt+=.096*foot}
 const jog=player&&!bike?player.jog*run:0
 if(player&&sit)tilt=-.126+.017*s
 if(player){
  tilt-=.155*jog
  hy=mix(hy,.861-.059*cos((cycle-.105)*2*TAU)+.0033*s,jog)
  yaw+=jog*.079*cos(t-.63)
  const gaze=player.gaze
  if(gaze&&!bike){
   yaw+=.157*gaze.yaw
   // Let the shoulders ease in a beat after the eyes. Keep the feet
   // planted and the chest moving slightly in a still portrait.
   tilt+=.012*cos(1.771*time+.08)*(1-run)+.019*gaze.attend
   side-=.031*gaze.yaw
  }
  hturn=player.head+hturn*(gaze?.353-.284*gaze.attend:.223)
 }
 const receipt=action===collect?handoff(fract(time/42)*42):null
 let nod=action===phone?-.348:talk===action?.082*sin(time*3.364+phase):action===looking?.184:bike?-.112:-.021+.025*s+.015*doubleStep
 if(player)nod+=(player.gaze?.pitch??clamp(player.pitch,-.761,.816)*.374)-.043*jog
 const tap=action===browsing?.5+.5*sin(time*1.146+phase):0
 // A complete dining gesture independently timed to each guest. The
 // utensil moves from the dish to the mouth and the palm follows.
 const cycleFood=meal?fract(foodClock(time,phase)):0
 const bite=meal?smooth(.203,.394,cycleFood)*(1-smooth(.496,.713,cycleFood)):0
 if(support?.table){
  // A seated guest looks down at the place setting, then briefly up
  // into the room. Keep the pose independent of the orbiting camera.
  const glance=smooth(.58,.99,cos(.776*time+phase))
  nod=-.347+.297*glance+.013*sin(time*2.73)
  tilt=-.19+.081*glance+.012*s
  hturn+=.244*glance*support.side
 }
 if(meal){
  const talking=smooth(.736,.812,cycleFood)*(1-smooth(.915,1,cycleFood))
  tilt=-.184-.141*bite+.044*talking+.01*s
  nod=-.347+.293*talking+.052*s
  hturn=.095*s+talking*sin(time*1.944)*.326
  yaw*=.461
 }
 if(receipt){
  const v=receipt.reach
  tilt=-.127-.285*v;nod=-.339-.087*v
  hturn=.432*clamp((server[0]-receipt.x)*3,-1,1)*v+.14*sin(time*.414)
  yaw=.082*v
 }
 if(action===browsing){
  tilt=-.174-.103*tap;nod=-.368-.083*tap
  hturn*=.474
 }
 // A slow chair pose and reach, and a held split squat on a Mega Pro.
 // The hips lead the shoulders. Both ankles stay on their supports.
 const practice=action===salute,split=action===lunge
 const mixing=action===whisk,knead=action===rolling
 const beat=mixing?(7.63+.755*sinPhase)*time+phase+.61*sin(time*3.154+phase):0
 const slide=knead?.091*sin((3.131+.303*sinPhase)*time+phase):0
 if(knead){
  tilt=-.371-1.196*slide
  yaw=.079*slide
  hturn*=.374
  nod=-.557-.41*slide
 }
 const pause=mixing?smooth(.541,.918,sin(.853*time+phase)):0
 if(mixing){
  tilt=-.229-.021*sin(beat)+pause*.104
  hturn*=.376
  yaw=-.026-.027*cos(beat)
  nod=-.494+.241*pause-.033*sin(.44*time+phase)
  side*=.43
 }
 let reachUp=0,pulse=0
 if(practice||split){
  const lag=.247*sinPhase
  pulse=.5+.5*cos(time*(split?1.689:.754)+lag)
  reachUp=.5+.5*cos(time*.754+lag-.352)
  hx=split?.024*pulse:-.137*pulse
  hy=split?.726-.105*pulse:.907-.144*pulse
  hz=.006*s
  tilt=split?-.276-.263*pulse:-.034-.377*pulse
  yaw=.012*s;side=.013*s;hturn=.081*sin(.4*time+phase)
  nod=split?-.197-.159*pulse:.034-.102*pulse+.062*reachUp
 }
 // Glance briefly away and return. Keep the face steady while reaching
 // for an object, at the studio or matching the player's view direction.
 if(!bike&&!player&&!meal&&!receipt&&!practice&&!split&&!mixing&&!knead){
  const t=fract(time*(.137+.026*sinPhase)+phase*.311)
  const look=smooth(.227,.281,t)*(1-smooth(.412,.528,t))
  const idle=action===talk||action===seated||action===stool
  const wide=action===phone?.088:idle?.155:.339
  hturn+=wide*look*sin(time*.449+phase*1.7)
  if(idle){
   const beat=smooth(.1,.78,sin(time*1.074+phase*1.61))
   nod+=beat*.048*sin(time*5.661+phase)+.024*cos(time*.947+phase)
   side+=.018*sin(time*1.212+phase*.547)
  }
 }
 if(notice){
  const {focus,turn,pitch}=notice
  hturn=mix(hturn,turn,focus)
  nod=mix(nod,pitch,focus)
  yaw+=.108*turn*focus
 }
 const dialog=pair?exchange(time,pair,phase):null
 if(pair&&dialog&&meal){
  const attend=1-smooth(.123,.21,cycleFood)*(1-smooth(.734,.822,cycleFood))
  nod=mix(nod,pair.pitch-.025+dialog.nod,attend)
  hturn=mix(hturn,dialog.angle,attend)
 }else if(pair&&dialog){
  const {speaking,nod:response,glance,angle}=dialog
  hturn=angle*.899+.029*sin(time*2.558+phase)
  yaw=.201*angle+.032*sin(time*1.252+phase)
  tilt= (sit?-.113:-.016)-.046*speaking-.043*glance+.022*cos(1.748*time+phase)
  nod=pair.pitch-.026+response+.046*speaking*sin(time*4.913+phase)-glance*(sit?.292:.148)
  side=side*.476+.049*cos(.816*time+phase)
 }
 // Keep the origin on the floor for contact shadows. A stool's foot
 // rail can have a different height from its seat, for each body size.
 const tray=support?.tray
 if(tray){
  const r=tray.bend
  // Lower through both knees before leaning over the table. Follow
  // the plate with the eyes as the serving hand slips out.
  tilt=-.117-.456*r
  hy-=.086*r
  hx-=.019*r
  yaw=-tray.d*.083*r
  side=tray.d*.046*r
  hturn=-tray.d*(.141-.089*r)
  nod=-.249-.482*r+.099*tray.open+.008*s
 }
 const task=support?.cutting?trimming(support.cutting,time):support?.station?barShift(support.station,time):null
 const counterSeat=support?.counterSeat,rail=counterSeat!=null
 if(task){
  hx=hz=0
  tilt=task.tilt;nod=task.nod;yaw=task.yaw;hturn=task.turn
  if(task.prop)put(out,start+180,[0,0,0],...task.prop)
 }
 if(support&&rail){
  const wait=smooth(.19,.938,cos(time*.853+phase))
  const forward=.163+.009*cos(time*1.552+phase)
  tilt=-forward-.051*wait
  if(dialog){
   yaw=.222*dialog.angle
   // When turning to a neighbour on the angled stools at 271, sit
   // back slightly before the near elbow folds over the stone edge.
   // Keep wrist targets fixed so the resting fingertips stay put.
   tilt+=.048
   if(!support.top)tilt+=.044*dialog.speaking+.105*dialog.gesture
   hturn=.871*dialog.angle
  }else{
   hturn=.238*sin(time*.843+phase)
   nod=mix(.131,-.277,wait)+.022*s
  }
 }
 if(fork&&support?.course){
  tilt+=.157+.076*bite
  nod-=.104*bite
 }
 if(support?.lap!=null){
  // On a stool, shift weight to one hip. A diner turning to answer
  // moves a little closer to the table, then settles back.
  const engage=dialog?.speaking||0
  side+=.042*sinPhase+.012*sin(phase+.785*time)
  yaw+=.061*cosPhase
  tilt+=.066*sin(phase*2.136)-.04*engage
  if(!dialog)nod+=-.149+.145*cos(.745*time+phase)
 }
 if(support?.window!=null){
  // A passenger leans back against the moulded seat. Hold a glance at
  // the scenery for several seconds before looking toward the aisle.
  const d=support.window
  const look=smooth(-.37,.51,sin(phase*2.18+time*(.244+.015*phase)))
  tilt=-.041+.016*cos(time*1.47+phase)
  hturn=mix(hturn*.65,d*(.91+.065*s),d?look:0)
  nod=mix(nod,-.022+.056*cos(.713*time+phase),d?look:.45)
  yaw+=d*.077*look
 }
 // The customer on the fitting floor extends a foot with the heel
 // planted, briefly checking the toe before sliding it back.
 const fitting=support?.fitting?smooth(-.46,.741,sin(.708*time+phase)):0
 if(fitting){
  tilt-=.173*fitting
  nod-=.286*fitting
  hturn=mix(hturn,.099,fitting)
 }
 if(support?.haircut){
  hx=hz=yaw=side=0
  tilt=-.038
  nod=-.127+.018*s
  hturn=.026*sin(.93*time+phase)
 }
 const piano=support?.piano
 if(piano){
  tilt=-.214+.017*s;side=piano.lean;yaw=.144*side
  hturn=.086*sin(time*.931)+side*.841
  nod=-.393+.025*s
  hx=.019;hz=.318*piano.lean
 }
 if(support)hy+=support.raise
 const sip=hasCup(model)?sipAt(time,phase,action===coffee):null
 if(sip){
  const {near,tip,glance,swallow}=sip
  nod=mix(nod,-.044+.138*tip,near)-.157*glance-.045*swallow
  hturn=mix(hturn,.074,near)
  tilt-=.039*near+.024*glance
  yaw+=.018*near
 }
 put(out,start,leg,hx,hy,hz,tilt,yaw,side)
 const neck=point(out,start,head[0],head[1],0)
 put(out,start+12,head,neck[0],neck[1],neck[2],nod,hturn+yaw*.57,side*.413)
 if(!bike){
  const warmth=notice?.focus??player?.gaze?.welcome??0
  features(out,start,time,phase,nod,action,run,t,bite,id===5302?1.590:1.611,dialog,warmth)
 }
 put(out,start+24,leg,hx,hy,hz,tilt*.548,-yaw*.47,lean)
 const armSway=sit?0:.102*sin(time*1.06+phase)
 for(let j=0;j<2;j++){
  let d=j*2-1,k=start+(3+6*j)*12
  const az=.089*d,hip=start+24
  const hipX=out[hip+1]*.916+out[hip+2]*az+out[hip+3]
  const hipY=out[hip+5]*.916+out[hip+6]*az+out[hip+7]
  const hipZ=out[hip+9]*.916+out[hip+10]*az+out[hip+11]
  let x,y,z,r
  if(bike){
   let a=t+j*pi
   const u=-.039+.165*cos(a),v=.308-.165*sin(a)
   r=-.103+.134*sin(a+.63)
   const cr=cos(r),sr=sin(r)
   x=u-.081*cr-.094*sr
   y=v+.094*cr-.081*sr
   z=.139*d
   put(out,start+(18+j)*12,[0,0,0],u,v,z,0)
   if(foot&&d>0){
    x=mix(x,-.034,foot);r=mix(r,0,foot)
    y=mix(y,.083,foot)+.049*sin(pi*foot)
    z=mix(z,.253,foot)+.041*sin(pi*foot)
   }
  }else{
   const phaseStep=cycle+.5*j
   x=d*.113*sinPhase;y=.083;z=az+d*(.041-.061*run)
   if(run){
    const step=stepAt(phaseStep,player?min(1.57,length):length)
    let sx=step[0],sy=step[1],sr=step[2]
    if(jog>0){
     const fast=runningFoot(phaseStep,length)
     sx=mix(sx,fast[0],jog);sy=mix(sy,fast[1],jog);sr=mix(sr,fast[2],jog)
    }
    x=mix(x,sx,run);y=mix(y,sy,run);r=sr*run
   }else{
    // Even at rest, preserve the sign of the zero pitch as the foot
    // rolls through its cycle. No need for the rest of the stride.
    r=footAngle(fract(phaseStep))*run
   }
   if(split){x=d*.434;y=.083;z=.102*d}
   if(practice){x=.004;y=.083;z=d*.119}
   if(sit){x=.427+d*.072*cosPhase;y=.085;z=az*1.477}
   if(action===stool){x=.314+d*.068*sinPhase;y=-.004;z=az*1.233}
  }
  if(support){
   y+=support.foot
   if(fitting&&d>0){
    x=mix(x,.629,fitting)
    r=.103*fitting
    y+=.008*fitting
   }
   if(piano){
    // The toe rests on the brass damper pedal, with the heel planted.
    x=d>0?.436:.351
    if(d>0){z=.072;y=.118-.008*piano.pedal;r=.349-.084*piano.pedal}
   }
   if(support.haircut)x=.629+.01*d
   if(support.rail)x=support.rail+.026*d*cosPhase-.05
  }
  if(player&&!bike){
   const sole=player.floor(x+.063,z)
   y+=sole
   // Reach the foot forward only as far as the knee can follow, even
   // at the longest stride or when stepping down from a curb.
   let dx=x-hipX,dy=y-hipY,excess=hypot(dx,dy)-.834
   if(excess>0){
    if(y>sole+.208)y+=excess*.682
    x=hipX+Math.sign(dx)*min(abs(dx),Math.sqrt(max(.005,.833**2-(y-hipY)**2)))
   }
  }
  limb(out,k,hipX,hipY,hipZ,x,y,z,d,r)
  const arm=k+36,local=d*.194*wide
  const X=out[start+1]*1.383+out[start+2]*local+out[start+3]
  const Y=out[start+5]*1.383+out[start+6]*local+out[start+7]
  const Z=out[start+9]*1.383+out[start+10]*local+out[start+11]
  let pronation=0,bladeTurn=0
  let lift=action===talk?.5+.5*sin(2.264*time+1.193*d+phase):0
  if(dialog&&!meal)lift=support?.bench?dialog.reach*(dialog.hand===d?1:.184):dialog.hand===d?dialog.gesture:dialog.speaking*.176
  const serving=tray&&tray.d===d
  const over=serving?tray.over:0
  const cup=sip&&d>0?cupWrist(sip,point(out,start+12,...lips(model)),sin(.771*time+phase),sit):null
  const grip=task&&(d<0?task.left:task.right)
  // Free arms swing from the shoulder. A hand with a target drives
  // its elbow from the wrist instead, with no initial swing to undo.
  const target=knead||mixing||sit||receipt&&d>0||serving||task||cup
  let upper=0,lower=0,spread=0,roll=0
  let elbowX=X,elbowY=Y,elbowZ=Z
  let wristX=X,wristY=Y,wristZ=Z,hand=0
  if(!target){
   const sw=d*(.318*q+.077*b)*run
   const reach=d>0&&(action===phone||action===coffee)
   upper=sw-.15+.064*s*d;lower=.227+sw*.877+.031*run+armSway*d
   if(player&&!bike){
    const drive=d*cos(t-.47)
    upper=mix(upper,-.389+.573*drive,jog)
    lower=mix(lower,.968+.637*drive,jog)
    upper-=.017;lower+=.062
   }
   if(action===browsing&&d>0){
    upper=.127+.365*tap
    lower=1.715-.642*tap+.073*sin(time*5.7)
   }
   if(reach){upper=action===phone?.17:-.192;lower=action===phone?2.122:1.541}
   if(action===talk){
    upper+=.412*lift*lift
    lower+=1.073*lift+.239*lift*lift
   }
   spread=(.074+lift*.216+(player?.047+.019*jog:0))*-d
   if(practice){
    upper=.374+2.427*reachUp
    lower=.759+2.267*reachUp
    spread=-d*(.125+.226*sin(pi*reachUp))
   }
   if(split){
    upper=.083+.129*pulse;lower=2.346+.063*pulse
    spread=-d*.077
   }
   // Bring the hand inward on the forward swing, clear the hip on
   // the way back. The lengths include the lateral swing component.
   const lead=d>0&&support?.lead
   if(lead){
    upper=-.123+.089*q*run+.043*s
    lower=1.006+.094*run*q+.08*s
    spread=-.211
   }
   const wideSwing=jog>0||split||practice||lead
   const armSpan=.289*(wideSwing?cos(spread):1)
   elbowX=X+armSpan*sin(upper);elbowY=Y-armSpan*cos(upper);elbowZ=Z-.289*sin(spread)
   roll=d*(reach?.362:.039+jog*(.012+.263*smooth(.881,1.49,lower)))
   if(action===browsing&&d>0)roll=.671-.186*tap
   if(practice)roll=d*(.008+.151*reachUp)
   if(split)roll=d*Math.asin(clamp((d*elbowZ-.052)/.27,.21,.89))
   if(lead)roll=-.146
   const forearm=.27*(wideSwing?cos(roll):1)
   wristX=elbowX+forearm*sin(lower);wristY=elbowY-forearm*cos(lower);wristZ=elbowZ-.27*sin(roll)
   hand=bike?.84:reach?1.541:lower*.903
   if(split)hand=3.051
   if(practice)hand=lower+.036
  }
  if(receipt&&d>0){
   const u=receipt.reach
   wristX=mix(.238+.052*q,receipt.z-server[1]-.089,u)
   wristY=mix(1.145+.025*s,receipt.y-.062,u)
   wristZ=mix(.263+.073*s,server[0]-receipt.x+.025,u)
   hand=1.514
  }
  if(meal){
   const course=support?.course
   // Arm lengths in the sagittal plane vary with the lateral reach.
   // Keep the hand wrapped around the handle when the tips touch the mouth.
   if(d>0){
    const [mx,my,mz]=point(out,start+12,.122,1.558,0)
    const t=time*3.668+phase
    const tipX=mix(fork?(course?.reach??.443)+.009*sin(t):.424+.022*sin(t),mx,bite)
    const food=course?course.top+course.height:.838
    const tipY=mix(fork?food+.004*(1+cos(t)):.912+.008*cos(t),my,bite)+.043*sin(pi*bite)
    const tipZ=mix(fork?(course?.side??.018)+.006*cos(t):.024*cos(t),mz,bite)
    const pitch=mix(fork?.939:1.011,.098,bite)+.024*sin(t)
    const az=mix(fork?(course?2.694:2.246):2.152,1.061,bite)+.008*cos(t)
    put(out,start+180,[0,0,0],tipX,tipY,tipZ,pitch,az)
    const [gx,gy,gz]=point(out,start+180,fork?forkGrip:.173,0,0)
    hand=1.411+.23*bite
    wristX=gx-.063*sin(hand);wristY=gy+.063*cos(hand);wristZ=gz+.028
   }else if(fork){
    // Draw the blade back and forth to the left of the fork. Relax the
    // cutting hand once the morsel has lifted clear of the plate.
    const stroke=time*6.317+phase
    const rest=smooth(.202,.385,cycleFood)*(1-smooth(.774,.931,cycleFood))
    const angle=course?.342:0
    bladeTurn=course?.439:0
    hand=handAngle+angle
    const [dx,dy]=leftReach
    const shift=dx*cos(angle)-dy*sin(angle)
    // Extend the knife slightly farther on the long burger plate.
    const reach=course?(course.knife??.371):.439
    const strokeX=mix(reach+(course?.015:.032)*sin(stroke),reach-(course?.024:.028),rest)
    wristX=shift*cos(bladeTurn)+leftReach[2]*sin(bladeTurn)+strokeX
    wristY=dx*sin(angle)+dy*cos(angle)+(course?course.top+course.blade:.839)+.004*(1+cos(stroke))+(course?.015:.037)*rest
    wristZ=leftReach[2]*cos(bladeTurn)-shift*sin(bladeTurn)-(course?.offset??.024)-((course?.offset??.024)>.1?.014:course?.018:.064)*rest
   }else{
    // Rest the free hand beside the bowl.
    hand=1.285
    wristX=.312+.012*s;wristY=.859+.014*s;wristZ=-.193+.009*sin(s*4)
   }
  }
  if(knead){
   const x=.509+slide,y=workHeight+.075
   put(out,start+180,[0,0,0],x,y,0,-slide/.032)
   hand=1.083-.13*slide
   wristX=x-.063*sin(hand)
   wristY=y+.063*cos(hand)
   wristZ=d*.226
  }
  if(mixing){
   // Ease up, lift clear of the batter and fold back in. The tool
   // drives the grip through the same two-link solve as the chopsticks.
   if(d>0){
    const radius=.046-.019*pause
    const tipX=dishCenter+radius*cos(beat),tipZ=radius*sin(beat)
    const tipY=workHeight+.046+.006*sin(beat*2)+pause*.093
    const pitch=1.179+.171*sin(beat+.72)+.091*pause
    put(out,start+180,[0,0,0],tipX,tipY,tipZ,pitch,2.049+.211*cos(beat))
    const [gx,gy,gz]=point(out,start+180,.206,0,0)
    hand=1.545+.115*sin(beat+.64)
    wristX=gx-.063*sin(hand);wristY=gy+.063*cos(hand);wristZ=gz+.029
   }else{
    hand=1.284
    wristX=dishCenter-.107;wristY=workHeight+.171;wristZ=-.1974
   }
  }
  if(sit&&!meal){
   if(support?.lap!=null){
    const lap=support.lap==='both'||support.lap===d
    const rest=support.rests?.[j]
    let v=lap?0:dialog&&support.lap?dialog.gesture:lift
    if(!lap&&rest){
     // Conversational beats lift one hand away from its actual place
     // on the table. Start the lift vertically, then turn the palm.
     const active=support.lap?support.leadHand:dialog?.hand??support.leadHand
     const fidget=smooth(.876,1,cos(.829*time+phase*3.616))
     v=d===active?(dialog?.gesture??(.218*fidget)):0
    }
    lift=v
    if(lap){
     // Orient the palm with the thigh, accounting for the lower
     // knee on the stools and the cut of the trousers.
     const [x,y,z]=point(out,k,wide<1?.11168:.12048,.719,.121*d)
     wristX=x+.0002*s
     wristY=y+.0004*sin(.528*time+phase+d)
     wristZ=z
     hand=atan2(out[k+4],out[k])+.037+.005*s
     pronation=d*1.407
    }else if(rest){
     const [x,y,z]=rest
     wristX=mix(x,max(.285,X+.138),v)
     wristY=y+.04568+.00026*sin(time*1.588+phase+d)+.188*v
     wristZ=mix(z,d*.182,v)-d*.0034*sin(phase+time)
     hand=1.536+.0014*s+.732*v
     pronation=d*(1.531-1.267*v)
    }else{
     wristX=(support.edge??.172)-.057+.01*cos(phase+d)+.078*v
     wristY=(support.tabletop??.7865)+.0509+.00025*sin(phase+time*1.41+d)+.105*v
     wristZ=d*(.237+.004*sin(phase+time*.821)+.021*v)
     hand=1.526+.0015*s+.714*v
     pronation=d*(1.357-.858*v)
    }
   }else if(support?.table){
    // Measure back from the dish. The counter has a deeper lip than
    // the cafe tables, with a pair of chopsticks across the middle.
    const {plate,wristDepth=.303,wristSpread=.224}=support.table
    wristX=support.distance-wristDepth+.005*s*d
    wristY=plate.y-support.base+.04568+.00032*sin(time*1.54+phase+d)
    wristZ=d*(wristSpread+.003*sin(phase+time))
    hand=1.536+.0016*s
    pronation=d*1.531
   }else if(piano){
    const key=piano.hands[j]
    wristX=.405+.065*key.black-.021*(1-key.weight)
    wristY=.831+.018*key.black-.038*key.weight
    // Balance between the two hands when reaching into the extreme
    // register. A wide chord must never pull a cuff off the wrist.
    const reach=Math.sqrt(max(0,.552**2-(wristX-X)**2-(wristY-Y)**2))
    wristZ=clamp(key.z+d*.0277,Z-reach,Z+reach)
    pronation=d*1.542
    hand=1.474-.053*key.weight
   }else{
    // The active hand rises with the phrase and clears the place setting.
    const weight=lift*lift
    const level=support?support.raise:0
    wristX=.259+.008*s-.039*weight
    wristY=.859+level+.009*sin(time*1.817+phase+d)+.221*lift
    wristZ=d*(.153+.061*lift+.008*sin(phase+time))
    hand=1.537+.068*cos(phase+time)+.756*lift
    if(player||support?.bench){
     // Match the hands to the two different leg angles. At the end of
     // a phrase a gesturing hand comes gently back down onto its thigh.
     const [x,y,z]=point(out,k,.084,.593+d*.016,.089*d)
     const rest=1-smooth(.024,.806,lift)
     wristX=mix(wristX,x-.093+.003*s,rest)
     wristY=mix(wristY,y+.053+.002*sin(.528*time+phase+d),rest)
     wristZ=mix(wristZ,z+.034*d,rest)
     hand=mix(hand,1.272-.047*d+.022*s,rest)
     pronation=rest*d*1.26
    }
   }
  }
  if(support&&rail){
   // The bar edge is 382 mm from the stool center. Rest fingertips
   // over the edge with room for the menus, tumblers and spritzes.
   const r=dialog?lift:0
   wristX=(support.edge??.382)-.051+.017*s-.075*r
   const rest=support.top?support.top+.0561:.904+(counterSeat%3===2?.00845:0)
   wristY=rest+.004*sin(time*2.913+phase)+.138*r
   wristZ=d*(.194+.024*sin(phase+time*.732)+.02*r)
   hand=1.523+.526*r
   pronation=d*(1.354-.83*r)
  }
  if(serving){
   wristX=tray.wrist[0];wristY=tray.wrist[1];wristZ=tray.wrist[2]
   pronation=-d*(pi/2-.962*tray.open)
   hand=pi/2-mix(tray.tilt,.913,tray.open)
  }
  if(support?.haircut){
   lift=0
   wristX=.237;wristY=.721;wristZ=d*.195;hand=1.349
  }
  if(cup&&sip){
   wristX=cup.x;wristY=cup.y;wristZ=cup.z
   if(sit)wristY=max(wristY,(support?.rests?.[1]?.[1]??.817)+.093)
   hand=cup.hand
   pronation=.312*sip.near
  }
  if(grip){
   wristX=grip.x;wristY=grip.y;wristZ=grip.z;hand=grip.angle
   pronation=grip.twist
  }
  if(target){
   elbowZ=sit&&!meal?Z+d*(.055+.043*lift):knead||mixing?Z+(wristZ-Z)*.415+d*.069:receipt?Z+(wristZ-Z)*.457+.047:Z+d*(.056+.023*bite)
   if(support?.lap==='both'||support?.lap===d||fork&&support?.course&&d<0)elbowZ=Z+.009*d
   if(task)elbowZ=Z+.435*(wristZ-Z)+.05*d
   if(piano){
    const stretch=hypot(wristX-X,wristY-Y,wristZ-Z)
    elbowZ=Z+.517*(wristZ-Z)+.051*d*(1-smooth(.439,.54,stretch))
   }
   if(serving)elbowZ=Z+(wristZ-Z)*.506+d*(.051-.021*tray.bend)
   if(over>0||task?.over&&d>0||cup){
    // The elbow can swivel around the shoulder-to-wrist line without
    // changing either bone length. Project a sideways pole onto its
    // perpendicular plane when reaching over the high bar.
    const dx=wristX-X,dy=wristY-Y,dz=wristZ-Z
    const l2=dx*dx+dy*dy+dz*dz
    const t=(.289**2-.27**2+l2)/(.00000001+2*l2)
    const a=cup&&sip ? .368+.512*sip.near : task?.over||over*1.512
    const b=-cos(a),c=d*sin(a)
    const proj=(dy*b+dz*c)/max(l2,.00001)
    const u=-dx*proj,v=b-dy*proj,w=c-dz*proj
    const r=Math.sqrt(max(0,.289**2-l2*t*t))/max(.0001,hypot(u,v,w))
    elbowZ=mix(elbowZ,Z+dz*t+w*r,task||cup?1:smooth(.016,.564,over))
   }
   spread=Math.asin(clamp((Z-elbowZ)/.289,-1,1))
   roll=Math.asin(clamp((elbowZ-wristZ)/.27,-1,1))
   let first=.289*cos(spread),second=.27*cos(roll)
   let dx=wristX-X,dy=wristY-Y,L=clamp(hypot(dx,dy),abs(first-second)+.0005,first+second-.001)
   upper=atan2(dx,-dy)-Math.acos(clamp((first*first+L*L-second*second)/(2*first*L),-1,1))
   elbowX=X+first*sin(upper);elbowY=Y-first*cos(upper)
   lower=atan2(wristX-elbowX,elbowY-wristY)
   if(fork&&support?.course&&d>0){
    // The elbow traces a circle normal to the shoulder-to-wrist
    // line. Intersect that circle with the height needed to clear
    // the tabletop. Ease over the lowest point when raising the fork.
    const u=wristX-X,v=wristY-Y,w=wristZ-Z
    const h=max(.00001,hypot(u,w)),l=hypot(h,v)
    const q=(.289**2-.27**2+l*l)/(2*l*l)
    const radius=Math.sqrt(max(0,.289**2-l*l*q*q))
    const y=support.course.top+.068+.056*bite
    const a=clamp((Y+q*v-y)*l/max(1e-7,h*radius),-.964,.964)
    const b=Math.sqrt(1-a*a)
    elbowX=X+q*u+radius*(a*u*v/l-b*w)/h
    elbowZ=Z+q*w+radius*(a*w*v/l+b*u)/h
    elbowY=Y+q*v-radius*a*h/l
    spread=Math.asin(clamp((Z-elbowZ)/.289,-1,1))
    roll=Math.asin(clamp((elbowZ-wristZ)/.27,-1,1))
    upper=atan2(elbowX-X,Y-elbowY)
    lower=atan2(wristX-elbowX,elbowY-wristY)
   }
  }
  if(bike||rack&&d>0){
   wristX=.168;wristY=1.057;wristZ=rack?rack-.193:d*.193
   if(rack){
    hand=.84
    elbowZ=(Z+wristZ)*.5+.021
    spread=Math.asin((Z-elbowZ)/.289)
    roll=Math.asin((elbowZ-wristZ)/.27)
   }
   let dx=wristX-X,dy=wristY-Y,L=clamp(hypot(dx,dy),.1,.557)
   upper=atan2(dx,-dy)-Math.acos(clamp((.289**2+L*L-.27**2)/(.578*L),-1,1))
   elbowX=X+.289*sin(upper);elbowY=Y-.289*cos(upper)
   lower=atan2(wristX-elbowX,elbowY-wristY)
  }
  armJoint(out,arm,1.402,local,X,Y,Z,upper,spread)
  armJoint(out,arm+12,1.113,local,elbowX,elbowY,elbowZ,lower,roll,pronation*.622)
  if(cup)put(out,arm+24,[0,.843,local],wristX,wristY,wristZ,hand,cup.az)
  else if(grip)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,grip.roll,pronation)
  else if(rail)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,d*.058,pronation)
  else if(serving||bladeTurn){
   // Pitch toward the rim in the plane of the plate. Apply the angle
   // of approach afterwards so a mirrored delivery has the same grip.
   const k=arm+24,r=bladeTurn||(tray?mix(tray.turn,.061*d,tray.open):0),u=cos(r),v=sin(r)
   armJoint(out,k,.843,local,wristX,wristY,wristZ,hand,bladeTurn?leftRoll:0,pronation)
   for(let i=k;i<k+4;i++){
    const a=out[i]-(i===k+3?wristX:0),b=out[i+8]-(i===k+3?wristZ:0)
    out[i]=a*u+b*v+(i===k+3?wristX:0)
    out[i+8]=b*u-a*v+(i===k+3?wristZ:0)
   }
  }
  else if(split)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,d*.194)
  else if(piano)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,d*.078,pronation)
  else if(sit&&!meal)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,d*(support?.table?.117:support?.rests?.[j]&&support.lap!==d?.117-.221*lift:support?.lap!=null?.137-.185*lift:.318-.391*lift),pronation)
  else if(knead||mixing||meal||receipt&&d>0)armJoint(out,arm+24,.843,local,wristX,wristY,wristZ,hand,fork&&d<0?leftRoll:receipt?.24:mixing&&d<0?-.177:d*.419)
  else joint(out,arm+24,0,.843,local,wristX,wristY,wristZ,cos(hand),sin(hand),handC,d*handS,cos(roll),sin(roll))
 }
 // Off the bicycle the backpack has its own joint. Put it down by a
 // sneaker on the actual paving, with its buckles facing away from us.
 if(player&&!bike){
  if(sit){
   let d=support?.side||1
   // Face slightly inward so the loop of webbing clears the shin.
   const reach=piano?-.037:support?.aisle?.091:.586,offset=piano?-.541:(support?.packOffset??(support?.aisle?.467:.383))*d
   put(out,start+180,[-.18,.949,0],reach,.003+player.floor(reach,offset),offset,0,-d*3.247)
  }else if(id===5302&&run>.0001){
   // The shoulder pads carry the load. The base of the pack lags the
   // chest as the arms swing, then lifts just clear on the next step.
   /** @type {Point} */
   const anchor=[-.138,1.353,0]
   const pin=point(out,start,...anchor)
   const sway=run*(.017+.021*jog),stride=t-.366*jog
   const lift=sway*.146*(1+cos(stride*2-.893))
   pin[1]+=lift
   put(out,start+180,anchor,...pin,
       tilt-sway*(.436+.422*sin(2*stride-.64)),
       yaw-sway*cos(t+.783),side+sway*sin(stride-.417))
  }else out.copyWithin(start+180,start,start+12)
 }
 if(rack){
  // At the cycle stand both shoes are on the paving. The right
  // hand holds the nearer bar and the two pedals hang opposite.
  put(out,start+15*12,[0,0,0],0,0,rack,0)
  for(let d=0;d<2;d++){
   const s=d*2-1
   put(out,start+(16+d)*12,[0,0,0],0,0,rack,0)
   put(out,start+(18+d)*12,[0,0,0],-.039+.099*s,.308+.132*s,rack+.139*s,0)
  }
 }
 if(bike){
  put(out,start+15*12,[0,0,0],0,0,0,0)
  for(let j=0;j<2;j++){
   let x=j?.552:-.552
   put(out,start+(16+j)*12,[x,.337,0],x,.337,0,-within/.337)
  }
  if(player?.floor){
   // The two tyre contacts define a short chord on the sloping road.
   // Rotate the complete rig about that line, including wheels and pedals.
   const front=player.floor(.552,0),rear=player.floor(-.552,0)
   const slope=atan2(front-rear,1.104),bank=player.bank||0
   const lift=(front+rear)*.5
   if(abs(lift)+abs(slope)+abs(bank)>.00001){
    const c=cos(slope),s=sin(slope),v=sin(bank),u=cos(bank)
    for(let j=start;j<start+Stride;j+=12)for(let i=j;i<j+4;i++){
     const x=out[i],y=out[i+4],z=out[i+8],h=y*u-z*v
     out[i]=x*c-h*s
     out[i+4]=x*s+h*c+(i===j+3?lift:0)
     out[i+8]=y*v+z*u
    }
   }
  }
 }
}
