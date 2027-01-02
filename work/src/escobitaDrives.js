// @ts-check
// The two detached garages sit behind separate gates on Escobita. The
// older survey placed a driveway at the far corner by Miramonte instead.
// Use one line from each shutter to its own curb opening for all distances.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @import {Drive,DriveSite} from '../types/approaches.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,rng,tint} from './palette.js'
import {ring,span} from './willowApproachCraft.js'
import {escobitaStreet} from './escobitaYards.js'
import {hipZ,gableZ} from './bryantNeighborsRoof.js'
import {cappedPier,grille,pairedGate} from './courtMetal.js'
import {connection} from './aprons.js'
import {registerYard} from './stoops.js'
import {bush,tuft} from './garden.js'
import {sconce} from './woodwork.js'

/** @typedef {{2:number,3:number,4:number[],5:number,6:number,7:number[],9:unknown,10:unknown,11?:unknown[]}} Survey */
/** @param {Survey} row @param {Outline} boundary @param {number} eave
 * @param {number} peak @param {Drive} [lane] */
export function fitEscobita(row,boundary,eave,peak,lane){
 const f=escobitaStreet(null)
 row[2]=eave
 row[3]=peak-eave
 row[4]=ring(f,boundary)
 row[5]=0
 row[6]=lane?.[3]?.[0]??(-boundary[1]-11.51)
 row[7]=[0]
 row[9]=row[10]=null
 if(!lane)delete row[11]
 else{
  const width=boundary[2]-boundary[0]
  row[11]=['',3,[row[6]-3.32,-width/2,width,lane],null,[],[]]
 }
}

const pale=0xe1d6b8,chalk=0xe7ddc5,slate=0x5e6056,bark=0x885039,edge=0x504840,
 cocoa=0x624434,cut=0xa0a292,olive=0x565e38
const bays=[
 {id:65454,house:65453,s:47.362,door:-29.211,w:4.773,d:7.628,eave:2.509,ridge:3.444,
  gate:-21.346,span:4.172,height:2.191,pier:.457,driveW:3.708,arched:false},
 {id:65455,house:65456,s:54.271,door:-30.786,w:6.019,d:6.542,eave:2.656,ridge:4.657,
  gate:-20.445,span:4.396,height:1.825,pier:.389,driveW:3.926,arched:true}
]
/** @typedef {typeof bays[number]} Bay */
/** @param {Bay} b */
const footprint=b=>[b.s-b.w/2,b.door,b.s+b.w/2,b.door,b.s+b.w/2,b.door-b.d,b.s-b.w/2,b.door-b.d]

// Keep the drive registered to the measured *house* elevation so the
// parking survey and map agree with the door even at an offset garage.
/** @param {number} i @param {Outline} wall */
export function approach(i,wall){
 const b=bays[i],S=(wall[0]+wall[2])/2,D=wall[1],run=-11.522-D
 /** @satisfies {Drive} */
 const drive=[b.s-S,D-b.door,b.driveW,[run,run-3.331,0,run-2.997]]
 return {
  drive,
  /** @param {Obstacles & {drives?:DriveSite[]}} nav */
  register(nav){
   const f=escobitaStreet(null),mid=f.sub(S,D),ds=drive[3][0]
   nav.drives?.push({id:b.house,keepClear:true,f:mid,drive,ds,apronDepth:0})
   const [X,,Z]=f.p(b.s-b.span/2,0,b.gate),[x,,z]=f.p(b.s+b.span/2,0,b.gate)
   nav.wall(X,Z,x,z,.057)
   for(const s of [-1,1])nav.rect(f,b.s+b.span/2*s,b.gate,b.pier,b.pier,.036)
   registerYard(nav,f,[b.s-b.w/2,b.door,b.s+b.w/2,-11.501],(s,d)=>{
    const end=stop()
    return d<=end&&Math.abs(s-b.s)<=width(b,d)/2?.134:null
   })
  },
  /** @param {Frame} f @param {Detail} l */
  paint(f,l){
   const end=stop(),W=b.driveW,c=b.arched?0xbeb6a7:0xa99c89
   const q=f.sub(b.s,b.gate),tail=b.door-b.gate,front=end-b.gate
   q.b.quad(q.p(-W/2,.134,0),q.p(W/2,.134,0),q.p(b.w/2,.134,tail),q.p(-b.w/2,.134,tail),
    c,b.arched?M.CONCRETE:M.HERRINGBONE)
   q.flat(0,.134,front/2,W,front,c,b.arched?M.CONCRETE:M.HERRINGBONE)
   for(const side of [-1,1]){
    const sideX=side*b.span/2
    cappedPier(q,l,sideX,0,b.height,b.pier,b.arched?pale:chalk)
    if(l){
     const border=b.arched?0x9c6047:0x907154
     q.flat(side*(W/2-.066),.138,(front+.203)/2,.133,front-.203,border,M.BRICKWALK)
     const kerb=span(q,side*(W/2-.066),-.231,side*(b.w/2-.066),tail)
     kerb.flat(0,.138,0,kerb.len,.132,border,M.BRICKWALK)
     if(!b.arched)sconce(q,sideX,1.661,b.pier/2+.013,l)
    }
   }
   if(l&&b.arched)for(let y=tail+.25;y<front-.01;y+=2.376)
    q.flat(0,.137,y,width(b,y+b.gate)-.214,.019,0x746454,M.CONCRETE)
   pairedGate(q,l,b.span-b.pier+.019,b.height-(b.arched?.239:.292),b.arched?.427:.212,!b.arched)
  }
 }
 function stop(){return D+run-(connection(drive)??2.997)}
}

/** @param {Bay} b @param {number} z */
function width(b,z){
 if(z>=b.gate)return b.driveW
 const t=(b.gate-z)/(b.gate-b.door)
 return b.driveW*(1-t)+b.w*t
}

/** @param {Frame} f @param {Detail} l */
function flatShutter(f,l){
 f.b.observeGarage?.(f,3.838)
 f.front(0,1.234,.019,3.962,2.201,edge,M.IRON)
 f.front(0,1.219,.032,3.838,2.106,cut,M.PLANK)
 f.box(0,2.376,.07,4.225,.146,.204,0xc4b897,M.PLANK)
 for(const side of [-1,1])f.box(side*2.021,1.216,.054,.145,2.228,.165,chalk,M.STUCCO)
 if(!l)return
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.953
  f.front(x,2.008,.044,.804,.263,0x55564e,M.WINDOW)
  f.box(x,2.008,.062,.048,.275,.043,0xb2b098,M.PLANK)
  for(let i=0;i<3;i++){
   const y=.448+i*.509
   f.front(x,y,.047,.839,.388,0x807c68,M.PLANK)
   f.front(x,y,.055,.771,.326,0xb1ae99,M.PLANK)
  }
 }
 for(let i=1;i<4;i++)f.box(0,.206+i*.509,.058,3.837,.014,.013,edge,M.IRON)
}

/** Timber sections sit inside the shallow segmental header.
 * @param {Frame} f @param {Detail} l */
function woodShutter(f,l){
 const half=2.473,n=l?22:10
 f.b.observeGarage?.(f,2*half)
 /** @param {number} x */
 const head=x=>2.634-.331*(x/half)**2
 for(let i=0;i<n;i++){
  const a=half*(2*i/n-1),b=a+2*half/n
  const y=head(a),Y=head(b)
  f.b.quad(f.p(a,.145,.025),f.p(b,.145,.025),f.p(b,Y,.025),f.p(a,y,.025),
   tint(bark,[1,.891,1.049,.941][i%4]),M.VERTICAL_SIDING)
  f.beam([a,y,.077],[b,Y,.077],.112,.152,cocoa,M.PLANK)
  if(l===2)f.box(a,(.146+y)/2,.038,.01,y-.146,.018,edge,M.IRON)
 }
 for(const s of [-1,1])f.box(s*half,1.217,.073,.107,2.181,.175,cocoa,M.PLANK)
 const vent=f.sub(0,.031)
 vent.box(0,3.581,0,.742,.816,.086,edge,M.IRON)
 if(!l)return
 for(let j=0;j<8;j++)vent.box(0,3.251+j*.093,.047,.634,.045,.052,0x72604c,M.PLANK)
 f.box(0,1.168,.045,.045,2.062,.058,cocoa,M.PLANK)
 for(const y of [.271,1.903])f.box(0,y,.064,half*2-.087,.107,.054,0x703f2b,M.PLANK)
 for(const s of [-1,1]){
  f.box(s*.113,1.157,.113,.036,.256,.067,0x3c3530,M.IRON)
  if(l===2)for(const y of [.307,1.889]){
   f.front(s*2.12,y,.097,.556,.052,0x393635,M.IRON)
   for(let j=0;j<4;j++)f.ball(s*(2.33-j*.137),y,.115,.017,0x726158,M.METAL)
  }
 }
}

/** The iron return steps with the two gate lines. In plan its ends
 * are at the masonry piers, leaving the triangular bed at the sidewalk. */
const returns=[
 [39.902,-21.939,43.779,-18.147],
 [43.779,-18.147,45.276,-21.346],
 [49.448,-21.346,52.073,-20.445],
 [56.469,-20.445,57.776,-18.091],
 [57.776,-18.091,58.892,-21.057]
]

/** @param {Frame} f @param {Detail} l */
function divider(f,l){
 const r=rng(65454)
 for(const [x,z,X,Z] of returns){
  const q=span(f,x,z,X,Z)
  grille(q,l,q.len,.272,x<50?1.864:1.612)
  q.box(0,1.08,0,.061,1.83,.061,0x424036,M.IRON)
 }
 if(!l)return
 const border=0xa48d76
 f.flat(50.907,.121,-18.177,2.285,5.293,0x795c45,M.SOIL)
 for(const s of [-1,1]){
  const x=50.907+s*1.164
  f.box(x,.17,-18.177,.085,.119,5.311,border,M.BRICK)
 }
 f.box(50.907,.17,-15.548,2.33,.119,.094,border,M.BRICK)
 for(let i=0;i<6;i++){
  const z=-15.813-i*.812
  bush(f,50.668,.114,z,.409,.521+i*.139,i%2?0x384725:0x495837,r,l)
  if(l===2)tuft(f,51.243,.121,z+.115,.482,.438,0x897544,r)
 }
 // A standard planted in the narrow median just inside the two approaches.
 const t=f.sub(50.396,-19.419)
 t.pole(0,0,.118,2.334,.067,0x645242,M.BARK,.026)
 for(let j=0;j<5;j++){
  const a=j*2.39,x=.408*Math.sin(a),z=.438*Math.cos(a)
  t.pipe([0,1.346+j*.138,0],[x,2.445+j*.14,z],.034,edge,M.BARK,.018)
  bush(t,x,2.043+j*.153,z,.44,.938,j%2?0x7c3633:0x7e4b35,r,l)
 }
 for(const [x,z]of [[49.235,-20.824],[52.024,-19.937],[56.379,-20.025],[45.115,-20.888]]){
  f.pole(x,z,.133,.252,.14,0x8b5b3e,M.STONE,.199)
  f.pole(x,z,.356,.067,.22,0x9a6e49,M.STONE,.22)
  for(let j=0;j<3;j++)bush(f,x,.33+j*.151,z,.251-.052*j,.371,olive,r,l)
 }
}

export const escobitaBays=bays.map(b=>({
 id:b.id,radius:21,
 /** @param {unknown} _data @param {Survey} row */
 prepare(_data,row){fitEscobita(row,footprint(b),b.eave,b.ridge)},
 /** @param {Batch} batch @param {unknown} _row @param {Detail} l */
 draw(batch,_row,l){
  const f=escobitaStreet(batch),q=f.sub(b.s,b.door)
  const wall=b.arched?pale:chalk
  q.box(0,b.eave/2,-b.d/2,b.w,b.eave,b.d,wall,M.STUCCO,15)
  if(b.arched){
   const cover={color:wall,roof:0x695d50,trim:cocoa,inset:.145,spring:b.eave-.074}
   gableZ(q,l,cover,-b.w/2-.145,-b.d-.193,b.w/2+.145,.201,b.eave,b.ridge,-b.d,0)
   woodShutter(q,l)
  }else{
   hipZ(q,l,{roof:slate,trim:0x8c887c},-2.785,-b.d-.27,2.785,.403,b.eave,b.ridge,2.702,2.713)
   flatShutter(q,l)
   divider(f,l)
  }
 },
 /** @param {Obstacles} nav */
 walls(nav){
  const f=escobitaStreet(null)
  nav.poly(ring(f,footprint(b)),.049)
  if(b.arched)return
  for(const [a,c,d,e]of returns){
   const [x,,z]=f.p(a,0,c),[X,,Z]=f.p(d,0,e)
   nav.wall(x,z,X,Z,.051)
  }
  nav.rect(f,50.907,-18.177,2.33,5.311,.034)
 }
}))
