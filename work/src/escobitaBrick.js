// @ts-check
// The outline follows the two buildings' projected eaves. The points
// under the tree beside the garage put the masonry about 1.15 m back
// from the north end of the city polygon. Work in the street wall frame.
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Drive,DriveSite} from '../types/approaches.js' */
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {ring,facet} from './willowApproachCraft.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {doorLight} from './porchFrame.js'
import {frontCourt,frontWalls,garageDrive} from './escobitaGarden.js'

const ivory=0xf1efea,linen=0xede8da,metal=0xa9a59b,brick=0xc57d60,
 slate=0x807368,ash=0x43413c,green=0x777958,glass=0x788078
/** @template {Batch|null} B @param {B} b */
export const face=b=>new Frame(b,-363.57,1545.89,1.7199836532137611)
const north=-10.485,join=3.41
// Ground floor recess behind the columns. The crown of the white
// wing turns back before reaching the brick gable.
const base=[north,0,join,0,join,-1.21,6.04,-1.21,6.04,-.066,11.799,-.066,
 11.799,-9.498,1.237,-9.498,1.237,-6.438,north,-6.438]
const garageX=-13.665,garageZ=-3.364,garageW=3.55,garageD=7.112

/** Gable parallel to local z. The two slopes meet on one common line.
 * @param {Frame} f @param {Detail} l @param {number} w @param {number} d
 * @param {number} eave @param {number} ridge @param {number} over
 * @param {boolean} [closedBack]
 */
function gable(f,l,w,d,eave,ridge,over,closedBack=true){
 const R=w/2+over,F=d/2+over,B=closedBack?-F:-d/2
 for(const s of [-1,1]){
  const edge=R*s
  facet(f,[0,B,edge,B,edge,F,0,F],x=>ridge-(ridge-eave)*x/edge,slate,M.ROOF,.082,linen)
  f.box(edge-s*.043,eave-.074,(F+B)/2,.084,.128,F-B,ivory,M.PLANK)
  if(l){
   f.box(edge+s*.047,eave-.066,(F+B)/2,.107,.097,F-B,metal,M.METAL)
   f.box(edge+s*.096,eave-.023,(F+B)/2,.026,.032,F-B,ivory,M.METAL)
  }
  const q=f.sub(0,s*d/2,s>0?0:pi)
  // The pitch continues out past the wall. Fill to the underside at
  // the actual wall line or a slit of sky shows through the gable.
  const tip=ridge-.073,spring=eave-.073+(ridge-eave)*over/R
  q.front(0,(eave-.073+spring)/2,0,w,spring-eave+.073,ivory,M.STUCCO)
  q.b.tri(q.p(-w/2,spring,0),q.p(w/2,spring,0),q.p(0,tip,0),
   ivory,M.STUCCO,[-q.v,0,q.u],[0,0,w/2.4,0,w/4.8,(ridge-eave)/2.4])
  if(!closedBack&&s<0)continue
  for(const i of [-1,1]){
   q.beam([0,ridge-.057,over-.057],[i*R,eave-.057,over-.057],.115,.119,ivory,M.PLANK)
   if(l===2)q.beam([0,ridge-.006,over+.012],[i*R,eave-.006,over+.012],.024,.027,slate,M.METAL)
  }
 }
 if(l)f.box(0,ridge-.019,(F+B)/2,.166,.084,F-B+.037,tint(slate,1.14),M.ROOF)
}

/** @param {Frame} f @param {Detail} l */
function chimney(f,l){
 f.box(-4.225,4.786,-3.519,1.031,1.046,.543,brick,M.BRICK)
 f.box(-4.225,5.327,-3.519,1.076,.062,.595,0xc1b5a1,M.STONE)
 if(!l)return
 for(const i of [-4.501,-3.94]){
  f.box(i,5.403,-3.518,.208,.095,.206,ash,M.METAL)
  f.box(i,5.468,-3.518,.269,.046,.264,metal,M.METAL)
 }
 f.box(-4.224,4.669,-3.231,1.16,.164,.042,0x746255,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
function brickShell(f,l){
 const center=(north+join)/2,w=join-north
 f.box(center,1.437,-3.219,w,2.872,6.438,brick,M.BRICK,15)
 const roof=f.sub(center,-3.219,pi/2)
 gable(roof,l,6.438,w,2.946,4.784,.165,false)
 const side=f.sub(north,-3.219,pi/2)
 side.box(0,2.827,.056,6.492,.142,.132,ivory,M.PLANK)
 // Small half-round louvre high on the end visible above the side gate.
 const vent=side.sub(0,.038,0,3.655)
 for(let j=0;j<12;j++){
  const a=j*pi/12,b=(j+1)*pi/12
  const x=.295*Math.cos(a),y=.375*Math.sin(a),X=.295*Math.cos(b),Y=.375*Math.sin(b)
  vent.b.tri(vent.p(0,0,0),vent.p(x,y,0),vent.p(X,Y,0),ash,M.METAL)
  if(l)vent.beam([x,y,.025],[X,Y,.025],.061,.078,ivory,M.PLANK)
 }
 vent.box(0,-.013,.032,.721,.07,.084,linen,M.PLANK)
 if(l===2)for(let j=1;j<=5;j++)vent.box(0,j*.059,.022,.574*Math.sqrt(1-(j*.159)**2),.029,.035,ivory,M.PLANK)
 chimney(f,l)
 sash(side,1.712,1.817,.024,.762,1.02,1,ash,l,2,glass,false)
 downspout(f,north+.049,.073,2.895,metal,l)
 downspout(f,join-.073,.074,2.89,ash,l)
 const rear=f.sub(center,-6.438,pi)
 for(const x of [-3.319,.104,4.458])sash(rear,x,1.759,.018,1.271,1.2,2,linen,l,2,glass)
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} y
 * @param {number} width @param {number} height @param {boolean} [masonry] */
function shutters(f,l,x,y,width,height,masonry=true){
 const trim=masonry?0x534b3b:0x464335
 sash(f,x,y,.027,width,height,2,trim,l,-3,glass,false)
 const top=y+height/2+.061,bottom=y-height/2-.061,board=masonry?.46:.353
 for(const s of [-1,1]){
  const q=f.sub(x+s*(width/2+board/2+.101),.016,0,y)
  q.box(0,0,.033,board,height+.109,.062,masonry?green:ash,M.PLANK,29)
  if(!l)continue
  for(const side of [-1,1]){
   q.box(0,side*height*.306,.079,board+.018,.092,.043,tint(masonry?green:ash,1.093),M.PLANK)
   if(l===2){
    q.front(side*board*.167,0,.068,.012,height+.091,0x38352b,M.PLANK)
    for(const i of [-1,1])q.front(i*board*.377,side*height*.306,.106,.019,.019,0x292825,M.IRON)
   }
  }
 }
 if(!masonry)return
 // Soldier course over the window, a projecting rowlock sill underneath.
 f.box(x,top+.062,.017,width+.268,.133,.059,0xb66f4e,M.BRICK,45)
 f.box(x,bottom-.066,.061,width+.171,.107,.192,0x9e583e,M.BRICK)
 if(l<2)return
 const count=Math.round(width/.082)+2
 for(let j=0;j<count;j++){
  const h=(j+.5)/count-.5
  f.front(x+h*(width+.237),top+.062,.053,.008,.124,0xd3b79d,M.STONE)
  f.front(x+h*(width+.157),bottom-.065,.162,.008,.096,0xd4bda6,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l */
function brickFront(f,l){
 shutters(f,l,-8.586,1.808,1.142,1.016)
 shutters(f,l,1.808,1.804,1.294,1.084)
 const arbor=f.sub(-6.699,.04)
 // Openwork brick square beside the first window.
 arbor.front(0,1.943,.008,.691,.806,0x593727,M.BRICK)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  const x=(i-1)*.228,y=(j-1.5)*.188+1.943
  arbor.front(x,y,.024,.149,.134,0x2d2822)
  if(l)arbor.box(x,y-.078,.062,.209,.043,.154,0x9d5940,M.BRICK,29)
 }
 const w=f.sub(-4.521,0)
 sash(w,0,1.532,.009,1.814,1.743,2,ash,l,-3,glass)
 sconce(w,1.213,2.218,.052,l)
 sash(f,-1.129,1.734,.021,1.381,1.194,2,ash,l,-3,glass)
}

// The upper hip is broad and nearly flat at the centre. Its northwest
// face retreats over the brick ridge, then steps out at the back.
const top=7.316,lip=5.658
/** @param {Frame} f @param {Detail} l */
function highRoof(f,l){
 const left=3.064,right=12.126,front=-.021,back=-9.943
 const x=5.975,X=9.194,z=-3.245,Z=-6.643
 const tile=0x635d57
 facet(f,[left,front,right,front,X,z,x,z],(_,b)=>lip+(top-lip)*(b-front)/(z-front),tile,M.ROOF,.099,ivory)
 facet(f,[x,Z,X,Z,right,back,left,back],(_,b)=>lip+(top-lip)*(b-back)/(Z-back),tile,M.ROOF,.099,ivory)
 facet(f,[right,back,right,front,X,z,X,Z],a=>lip+(top-lip)*(a-right)/(X-right),tile,M.ROOF,.099,ivory)
 facet(f,[left,front,x,z,x,Z,left,back],a=>lip+(top-lip)*(a-left)/(x-left),tile,M.ROOF,.099,ivory)
 f.flat((x+X)/2,top,(z+Z)/2,X-x,z-Z,0x78736a,M.GRAVEL)
 for(const s of [-1,1]){
  const edge=s<0?left:right,b=s<0?back:front
  f.box(edge,lip-.097,-4.982,.112,.181,9.974,ivory,M.PLANK)
  f.box(7.595,lip-.097,b,9.051,.181,.108,ivory,M.PLANK)
  if(!l)continue
  f.box(7.591,lip-.179,b+.038*s,9.138,.05,.098,linen,M.PLANK)
  f.box(edge+.064*s,lip-.061,-4.975,.042,.068,9.946,metal,M.METAL)
  for(const i of [-1,1]){
   f.beam([edge,lip,i<0?back:front],[s<0?x:X,top,i<0?Z:z],.071,.104,0x79706a,M.ROOF)
  }
 }
 const q=f.sub(2.699,-6.947,pi/2)
 gable(q,l,4.248,2.163,5.675,6.533,.205)
 if(l){
  const light=f.sub(7.41,-5.147)
  light.box(0,7.413,0,1.123,.265,1.278,metal,M.METAL)
  light.flat(0,7.55,0,.981,1.14,0x73848a,M.GLASS)
  for(const u of [5.863,10.346])f.box(u,5.827,-2.6,.532,.941,.513,metal,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l */
function upper(f,l){
 // Recess the entrance only on the ground floor. Wall segments meet
 // at corners instead of leaving duplicate front faces under the trim.
 for(const [x,z,X,Z]of [[join,-1.21,6.04,-1.21],[6.04,-1.21,6.04,-.066],
  [6.04,-.066,11.799,-.066],[11.799,-.066,11.799,-9.498],
  [11.799,-9.498,1.237,-9.498],[1.237,-9.498,1.237,-6.438]]){
  const d=Math.hypot(X-x,Z-z)
  f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)).front(0,1.533,0,d,3.066,ivory,M.STUCCO)
 }
 f.box(7.56,4.275,-4.939,8.335,2.638,9.178,ivory,M.STUCCO,47)
 f.box(2.482,4.276,-6.947,2.529,2.652,4.248,ivory,M.STUCCO,9)
 f.box(7.593,2.957,-.419,8.511,.24,1.114,linen,M.PLANK)
 f.box(7.56,2.887,.195,8.614,.085,.197,ivory,M.PLANK)
 const high=f.sub(0,-.35)
 shutters(high,l,4.824,4.43,1.099,1.221,false)
 shutters(high,l,7.749,4.43,1.334,1.221,false)
 sash(high,10.454,4.43,.031,1.205,1.221,2,ash,l,-3,glass)
 const northWall=f.sub(3.3925,-2.584,pi/2)
 sash(northWall,1.092,4.532,.024,.714,1.122,1,ash,l,1,glass)
 sash(f,7.778,1.77,-.036,2.392,1.497,3,ash,l,-3,glass)
 sash(f,10.448,1.77,-.036,1.341,1.497,2,ash,l,-3,glass)
 const door=f.sub(4.661,-1.21)
 doorLight(door,0,.527,0x413b32,linen,l,0)
 sconce(door,-.83,2.16,.093,l)
 for(const x of [3.616,5.879,11.5]){
  f.box(x,1.599,.006,.246,2.536,.31,ivory,M.PLANK)
  if(l)for(const y of [.542,2.731])f.box(x,y,.006,.322,.128,.387,linen,M.PLANK)
 }
 f.box(7.686,2.808,.066,8.415,.115,.498,ivory,M.PLANK)
 downspout(f,11.713,.022,5.468,linen,l)
 const side=f.sub(11.799,-4.78,-pi/2)
 const back=f.sub(6.518,-9.498,pi),topBack=f.sub(7.56,-9.528,pi)
 for(const x of [-3.207,.014,3.047]){
  sash(side,x,1.737,.018,1.372,1.446,2,ash,l,1,glass)
  sash(side,x,4.327,-.049,1.21,1.192,2,ash,l,2,glass)
  sash(back,x,1.489,.018,2.207,2.062,2,linen,l,1,glass)
  sash(topBack,x,4.327,.022,1.289,1.369,2,ash,l,2,glass)
 }
 highRoof(f,l)
}

/** @param {Frame} f @param {Detail} l */
function singleBay(f,l){
 const w=garageW,d=garageD
 const q=f.sub(garageX,garageZ,-.016)
 q.b.observeGarage?.(q,2.592)
 q.box(0,1.173,-d/2,w,2.345,d,ivory,M.STUCCO,15)
 gable(q.sub(0,-d/2),l,w,d,2.418,2.994,.147)
 const chalk=0xf6f5f1
 q.front(0,1.199,.014,2.737,2.205,0x887e70)
 q.front(0,1.189,.022,2.592,2.117,chalk,M.PLANK)
 q.box(0,2.29,.05,2.789,.083,.216,linen,M.PLANK)
 for(const side of [-1,1]){
  q.box(side*1.352,1.188,.053,.093,2.165,.173,ivory,M.PLANK)
  for(let j=0;j<3;j++){
   const x=side*(.227+.392*j)
   q.front(x,2.032,.045,.351,.206,0x555d5f,M.GLASS)
   if(l)q.box(x,1.911,.068,.37,.024,.046,linen,M.PLANK)
  }
 }
 if(!l)return
 for(let j=1;j<4;j++)q.front(0,.131+j*.429,.029,2.568,.016,0xada9a5)
 q.box(0,2.582,.064,.149,.138,.142,ash,M.METAL)
 for(const s of [-1,1])q.pipe([0,2.623,.109],[s*.092,2.592,.18],.045,0x5e5a52,M.METAL,.054,7)
 if(l<2)return
 for(let j=1;j<=4;j++)for(const u of [-.946,-.324,.324,.946]){
  const y=.131+(j-.5)*.429
  q.front(u,y,.031,.551,.323,0xe4e2df,M.PLANK)
  q.front(u,y+.006,.039,.503,.279,chalk,M.PLANK)
 }
 for(let j=1;j<=3;j++)for(const side of [-1,1])q.box(side*1.273,.27+j*.432,.062,.034,.137,.043,metal,M.METAL)
}

/** @typedef {{11:[unknown,number,[number,number,number,Drive],unknown,unknown[],unknown[]]}} Survey */
export const escobitaBrick={
 id:67008,radius:21,
 /** @param {unknown} _data @param {Survey} row */
 prepare(_data,row){
  const site=row[11]
  // Retain the surveyed contact with the road. Replace the guessed
  // path and hedge with the raised yard, path and two actual gates.
  site[2][3]=garageDrive
  site[3]=null
  site[4]=[]
  site[5]=[]
 },
 /** @param {Batch} b @param {unknown} _row @param {Detail} l */
 draw(b,_row,l){
  const f=face(b)
  brickShell(f,l)
  brickFront(f,l)
  upper(f,l)
  frontCourt(f,l)
 },
 /** @param {Obstacles & {drives?:DriveSite[]}} nav */
 walls(nav){
  const f=face(null)
  nav.poly(ring(f,base),.076)
  nav.drives?.push({id:67008,keepClear:true,f,drive:garageDrive,ds:garageDrive[3][0],apronDepth:garageDrive[3][2]})
  for(const x of [3.616,5.879,11.5])nav.rect(f,x,.006,.252,.313,.034)
  frontWalls(f,nav)
 }
}

export const escobitaGarage={
 id:67009,
 /** @param {Batch} b @param {unknown} _row @param {Detail} l */
 draw(b,_row,l){singleBay(face(b),l)},
 /** @param {Obstacles} nav */
 walls(nav){nav.rect(face(null).sub(garageX,garageZ,-.016),0,-garageD/2,garageW,garageD,.045)}
}
