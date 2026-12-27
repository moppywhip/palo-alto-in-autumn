// The return in front of the porch and the double row beyond the garden
// share neither a pitch nor a driveway. The palm and the centred memorial
// are useful sight lines for both sets of aisles.
import {Frame,segment} from './mesh.js'
import {M,pi,sin,cos,abs,hypot,max,min,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {specs,paint as finishes} from './motors.js'
import {post,signPanel,signboard,poleLight} from './macArthurStreet.js'
import {courtMouth,lotMouth} from './macArthurDrive.js'
import {box,arc,curve,cut,surf,curb,paint,striped,arrow,grate,slabJoints,
 concrete,cream,fire,yellow,blue,walk,top,paver,paintY} from './macArthurPaving.js'
const island=[
 [-286.487,-63.938],
 ...arc(-284.815,-62.481,1.672,1.642,pi,0,16),[-283.143,-63.938]
]
const stub=[
 [-306.171,-45.473],
 ...arc(-305.693,-50.271,.478,.511,pi,2*pi,10),[-305.215,-45.473]
]
const returnCurb=[
 ...curve(courtMouth[0],[-268.168,-50.562],[-269.718,-48.07],[-270.933,-45.756],5),
 [-271.732,-45.239],[-291.044,-45.245],
 [-291.052,-49.13],[-291.431,-49.741],[-291.909,-50.113],
 [-295.342,-50.113],[-295.846,-49.687],[-296.243,-49.114],[-296.243,-45.296],
 [-305.215,-45.473],...stub.slice(1,-1).reverse(),stub[0],
 [-309.202,-45.457],[-309.947,-45.793],[-310.331,-46.78],
 [-310.565,-62.58],[-310.031,-63.551],[-309.592,-63.938],
 [-300.283,-63.938],[-299.947,-63.938],[-287.106,-63.938],[-286.794,-63.938],...island,
 [-270.995,-63.942],
 ...curve([-270.278,-63.752],[-269.067,-63.209],[-268.939,-60.82],courtMouth[1],6)
]
const farCurb=[
 ...curve(lotMouth[0],[-264.49,-107.241],[-265.495,-107.421],[-268.415,-107.324],5),
 [-278.831,-107.122],[-286.667,-106.849],[-298.624,-106.931],[-310.627,-106.704],
 [-311.166,-107.369],[-311.356,-114.29],[-312.348,-115.84],
 [-318.956,-115.874],[-319.974,-116.589],[-320.153,-124.713],[-319.096,-126.612],
 [-312.483,-126.71],[-311.582,-127.449],[-311.351,-136.342],
 [-310.239,-137.316],[-306.467,-137.27],[-305.644,-136.484],
 [-305.193,-132.017],[-304.28,-130.567],[-302.755,-130.27],
 [-276.663,-130.351],[-270.413,-130.37],[-268.221,-129.734],[-264.975,-127.273],lotMouth[3]
]
const splitter=[
 lotMouth[2],[-265.163,-119.031],[-269.251,-119.142],
 ...arc(-269.313,-117.184,1.46,1.958,1.5*pi,.5*pi,8),
 [-268.302,-115.433],[-265.022,-115.214],lotMouth[1]
]
// Dates and place names engraved on the stone sit off the pedestrian
// through line. Leave a 1.4 m clear passage on either side.
const monumentApron=[
 [-296.243,-45.296],[-296.243,-49.114],[-295.846,-49.687],[-295.342,-50.113],
 [-291.909,-50.113],[-291.431,-49.741],[-291.052,-49.13],[-291.044,-45.245],
 [-291.038,-43.756],[-291.51,-43.19],[-292.662,-43.08],[-292.619,-41.96],[-294.481,-41.96],[-294.481,-43.144],[-295.495,-43.806]
]
const porchApron=[
 [-297.696,-67.44],[-289.554,-67.44],[-289.554,-66.163],
 [-290.69,-65.279],[-291.987,-64.637],[-292.114,-63.938],
 [-292.114,-58.741],[-295.136,-58.741],[-295.136,-63.938],
 [-295.4,-64.631],[-297.696,-66.103]
]
const stepFree=[
 [-283.384,-67.702],[-281.712,-67.702],[-281.712,-65.427],[-272.889,-65.427],[-268.952,-65.025],[-268.261,-63.022],
 [-270.14,-63.732],[-271.038,-63.942],[-282.802,-63.942],[-283.432,-64.409]
]
const rearPath=[
 [-276.523,-107.231],[-276.523,-128.96],[-276.713,-138.799],[-278.394,-138.842],[-278.391,-107.188]
]
export function lotSurvey(data){
 for(let [id,p]of [[-310.15,returnCurb],[-280.82,[...farCurb,...splitter]]]){
  let index=data.s.findIndex(([k,v])=>k===6&&v[0]===id&&v[1]< -41&&v[1]> -139)
  if(index>=0)data.s[index]=[6,p.flat()]
  else surf(data,6,p)
 }
 data.lots=data.lots.filter(([,p])=>!(p[0]===-280.82&&p[1]===-135.99||p[0]===-271.04&&p[1]===-64))
 surf(data,4,porchApron)
 surf(data,2,monumentApron)
 surf(data,2,stepFree)
 surf(data,2,rearPath)
 for(let p of [island,stub,splitter])surf(data,18,p)
 surf(data,2,box(-274.862,-64.381,-272.324,-99.183))
 surf(data,2,box(-280.811,-100.476,-272.324,-97.086))
}
const bays=[],vehicles=[]
const R=rng(271910)
function row(x,X,z,Z,models,access=false){
 const n=models.length,w=(X-x)/n,d=abs(Z-z),angle=z<Z?-pi/2:pi/2
 for(let [i,m]of models.entries()){
  const A=x+(i+.5)*w,B=(z+Z)*.5
  bays.push([A,B,angle,w,d,access,i===0])
  if(m===null)continue
  const k=abs(m),f=new Frame(null,A,B,angle)
  let margin=(d-specs[k][0])*.5-.058
  const u=f.sub(R.b(-margin,-margin*.178),R.b(-.089,.077),R.b(-.026,.025)+(m<0?pi:0))
  vehicles.push([u.x,u.z,u.a,k,R.pick(finishes),.127])
 }
}
row(-309.918,-299.949,-63.935,-58.651,[8,1,null,6])
row(-298.228,-295.136,-63.935,-58.651,[null],true)
row(-292.114,-289.104,-63.935,-58.651,[null],true)
row(-283.053,-270.981,-63.935,-58.651,[null,2,6,null,1])
row(-309.938,-306.429,-45.551,-50.733,[null])
row(-305.063,-296.472,-45.486,-50.745,[-1,4,6])
row(-290.936,-272.471,-45.391,-50.744,[null,3,1,-2,null,6,null])
row(-306.669,-278.781,-123.646,-118.621,[1,null,-2,2,null,1,null,6,-3,0,8])
row(-306.587,-278.808,-113.109,-118.256,[null,6,2,null,-1,null,8,6,null,1,null])
const notices=[[-296.744,-64.175],[-290.508,-64.174]]
export const macBays=bays
export const macCars=vehicles
export function lotWalls(g){
 for(let [x,z,a,k]of vehicles){
  let [w,d]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,w-.137,d-.064,.09)
 }
 for(let [x,z]of notices)g.disc(x,z,.053)
}
const accessLogo=()=>pic('Mitchell wheel',152,152,(c,w,h)=>{
 c.strokeStyle='#fbfaf1';c.fillStyle='#fbfaf1';c.lineCap='round';c.lineWidth=11
 c.beginPath();c.arc(57,24,12,0,2*pi);c.fill()
 c.beginPath();c.moveTo(58,46);c.lineTo(65,85);c.lineTo(103,85);c.lineTo(120,122);c.lineTo(133,117);c.stroke()
 c.beginPath();c.moveTo(61,58);c.lineTo(91,58);c.stroke()
 c.beginPath();c.arc(56,96,36,.013,1.375*pi);c.stroke()
})
export function accessible(q,l){
 post(q,2.452,.034,l)
 signPanel(q,2.226,.368,.471,null,blue)
 sign(q,0,2.302,.078,.226,.226,accessLogo())
 sign(q,0,2.107,.081,.333,.073,'PARKING ONLY',0xffffff,'Narrow',700,1)
 q.front(0,2.04,.082,.285,.018,0xe4ebfe)
 signPanel(q,1.907,.37,.114,null,0xeaece3)
 sign(q,0,1.908,.078,.332,.074,'VAN ACCESSIBLE',blue,'Narrow',790,1)
}
export function space(b,[x,z,a,w,d,access,start],l){
 const f=new Frame(b,x,z,a-pi/2)
 const c=access?blue:cream
 if(start)f.flat(-w*.5,paintY,0,.094,d,c,M.WHITELINE)
 f.flat(w*.5,paintY,0,.092,d,c,M.WHITELINE)
 if(access){
  f.flat(0,paintY+.001,-d*.5,w,.106,blue,M.WHITELINE)
  f.flat(0,paintY,-1.29,1.345,1.262,blue,M.WHITELINE)
  f.sub(0,-1.29,pi).flat(0,paintY+.003,0,1.125,1.12,cream,M.SIGN,accessLogo())
 }
 if(z> -56&&!access)return
 const stop=f.sub(0,d*.5-.343)
 stop.box(0,.195,0,1.553,.128,.154,access?blue:concrete,M.CONCRETE)
 stop.box(0,.272,0,1.482,.043,.122,access?blue:0xc9c0b2,M.CONCRETE)
 if(l>1)for(let s of [-1,1]){
  stop.pole(s*.51,0,.29,.017,.023,0x514b41,M.METAL,.017,7)
  stop.box(s*.693,.209,-.081,.104,.04,.007,0xeae4d3)
 }
}
function entry(b,_,l){
 const q=new Frame(b,0,0)
 curb(b,returnCurb,concrete,.151,([x,z])=>z< -63&&x> -299.951&&x< -287.102?.124:top)
 // Interrupt the kerb at the foot of the approach, so there is no
 // painted stripe or concrete face across the head of the walk.
 for(let [x,z]of notices)accessible(new Frame(b,x,z,0,.109),l)
 for(let [x,w]of [[-299.083,1.695],[-288.019,2.065]]){
  striped(new Frame(b,x,-61.28),w,5.213,8,blue)
 }
 for(let x of [-295.048,-292.192])q.flat(x,.16,-61.361,.064,5.129,cream,M.WHITELINE)
 // Thin double lines cross the drive to the north end of the island.
 for(let x of [-295.059,-292.181])q.flat(x,paintY,-54.398,.103,8.357,cream,M.WHITELINE)
 arrow(new Frame(b,-273.166,-53.401,-pi*.5))
 if(l){
  for(let z of [-65.024,-64.29])q.flat(-276.432,.143,z,10.146,.016,0xa39883)
  for(let x=-281.5;x< -271.57;x+=1.966)q.flat(x,.143,-64.68,.016,1.475,0x928973)
  grate(new Frame(b,-269.221,-50.24,-.352),l)
 }
}
function overflow(b,_,l){
 // The east corner opens onto the drive past 400 Mitchell.
 curb(b,farCurb.slice(0,-4),concrete,.164)
 curb(b,farCurb.slice(-4),concrete,.164)
 curb(b,splitter,concrete,.159,.249,.094,false)
 striped(new Frame(b,-314.687,-120.922),5.041,2.814,8,cream)
 for(let p of [[-306.885,-118.337],[-278.657,-118.339]]){
  const q=new Frame(b,...p)
  q.flat(0,paintY+.003,0,.159,10.462,cream,M.WHITELINE)
 }
 if(l){
  slabJoints(b,[[-276.524,-107.353],[-276.524,-138.692]],-1.784,2.221)
  grate(new Frame(b,-273.969,-108.312),l)
 }
}
export function lotGrounds(world,insert){
 world.lotCars.push(...vehicles)
 insert(-290,-55,entry,null,26)
 insert(-293,-122,overflow,null,35)
 for(let p of bays)insert(p[0],p[1],space,p,3.591)
}

