import {clippedBed} from './understory.js'
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {gable} from './house.js'

// Two houses built together in 1897, since divided into offices.
// 617 retains the open porch. At 621 it became a glassed-in vestibule.
const snow=0xe9e8de,milk=0xe1dfd4,stone=0xb4a99a,basalt=0x62605d,red=0xa96950,blue=0xc4d4d7,driftwood=0xb2a693,sand=0xdad4be,navy=0x607985,trim=0xf2eee4,lime=0xe6bc32,lead=0x55534b
function cottageGlass(f,x,b,w,h,l,bar=false,c=0xb9c1bc){
 const y=b+h/2
 f.box(x,y,.052,w+.163,h+.225,.174,trim,M.PLANK)
 pane(f,x,w,b,b+h,bar?2:1,snow,23,l,.145,b+h*.491,.034,c)
 if(l&&bar)for(let i=1;i<4;i+=2)f.box(x,b+h*i/4,.177,w,.027,.066,milk,M.PLANK,29)
 f.box(x,b-.081,.162,w+.247,.093,.258,snow,M.PLANK)
 f.box(x,b+h+.117,.121,w+.184,.079,.14,milk,M.PLANK,29)
 if(l===2){
  f.box(x,b+h+.182,.123,w+.221,.042,.176,trim,M.PLANK,61)
  for(let s of [-1,1])f.box(x+s*(w/2+.052),y,.132,.041,h+.117,.061,milk,M.PLANK)
 }
}
function leader(q,x,h,l){
 if(!l)return
 q.pole(x,.126,.319,h-.482,.048,milk,M.METAL)
 q.pipe([x,.328,.126],[x,.208,.369],.05,trim,M.METAL)
 if(l===2)for(let j=0;j<4;j++)q.box(x,.592+j*1.483,.124,.147,.039,.094,stone,M.METAL)
}
function bay(f,x,z,w,d,l){
 let q=f.sub(x,z)
 q.box(0,1.759,-d/2,w,3.523,d,sand,M.CLAP)
 for(let side of [-1,1]){
  q.box(side*(w/2-.073),1.84,0,.126,3.339,.181,trim,M.PLANK)
  cottageGlass(q,side*w*.201,1.122,.721,1.659,l)
 }
 q.box(0,.662,.019,w+.108,.138,.219,milk,M.PLANK)
 q.box(0,3.096,.047,w+.06,.284,.237,trim,M.PLANK)
 q.box(0,3.316,.089,w+.159,.087,.251,milk,M.PLANK)
 let k=q.sub(0,0)
 k.b.quad(k.p(-w/2-.218,3.364,.202),k.p(w/2+.218,3.364,.202),k.p(w/2+.218,3.81,-d),k.p(-w/2-.218,3.81,-d),basalt,M.ROOF)
 for(let s of [-1,1])k.beam([s*(w/2+.13),3.338,.196],[s*(w/2+.13),3.746,-d],.113,.132,snow,M.PLANK)
}
function twoStep(f,w,h,l){
 const n=round((h-.131)/.159),stride=.291
 for(let j=0;j<n;j++){
  let y=h-.155*j,d=(j+.51)*stride
  f.box(0,.13+(y-.13)/2,d,w,y-.13,.301,milk,M.PLANK)
  f.box(0,y-.017,d+.019,w+.069,.038,.312,basalt,M.PLANK)
  if(l)f.box(0,y-.017,d,w*.409,.044,.307,0x583d32,M.FABRIC)
 }
}
function post(f,x,y,h,l){
 const q=f.sub(x,0)
 q.box(0,y+.1,0,.305,.227,.305,snow,M.PLANK)
 q.box(0,y+h*.5,0,.167,h,.17,snow,M.PLANK)
 q.box(0,y+h-.104,0,.303,.231,.303,trim,M.PLANK)
 if(!l)return
 for(let [a,k] of [[.26,.129],[.327,.106],[h-.27,.116],[h-.183,.149]])q.pole(0,0,y+a,.056,k,trim,M.PLANK,k,8)
 for(let i of [-1,1]){
  let t=q.sub(0,0,i*pi/2)
  t.beam([0,y+h-.196,.412],[0,y+h-.536,.031],.124,.053,snow,M.PLANK)
 }
}
function porchRail(f,w,y,l){
 const n=round(w/.104)
 for(let h of [.129,.766])f.box(0,y+h,0,w,.089,.103,snow,M.PLANK)
 if(l)for(let i=1;i<n;i++)f.box(w*(i/n-.5),y+.445,0,.046,.622,.045,trim,M.PLANK,29)
}
function porch617(f,l){
 const h=.757,q=f.sub(-1.276,.095)
 q.box(0,h+.981,-.036,1.22,2.37,.128,trim,M.PLANK)
 q.box(0,h+1.096,.05,.973,2.184,.103,navy,M.PLANK)
 q.box(0,h+.565,.115,.781,.432,.04,tint(navy,.8),M.PLANK)
 q.box(0,h+.565,.132,.723,.372,.043,navy,M.PLANK)
 pane(q,0,.762,h+.849,h+1.968,1,snow,23,l,.124,0,.046,0xb4c1c1)
 q.box(0,h+.693,.211,.365,.061,.05,gold,M.METAL)
 q.box(.412,h+1.032,.153,.071,.186,.052,bronze,M.METAL)
 if(l)q.ball(.407,h+1.023,.214,.047,gold,M.METAL)
 q.box(.863,1.641,.086,.293,.164,.084,bronze,M.METAL)
 sign(q,.864,1.645,.138,.25,.093,'617',gold)
 sign(q,0,3.056,.052,.638,.151,'617',bronze,'Serif',611,4)
 const t=q.sub(0,1.314)
 t.box(0,h/2,-.65,2.988,h,1.663,0x9eadaf,M.CLAP)
 t.box(0,h-.052,-.607,3.078,.113,1.666,0x787875,M.PLANK)
 for(let k of [-1,1]){
  post(t,k*1.354,h,2.431,l)
  porchRail(t.sub(k*1.349,-.639,pi/2),1.28,h,l)
 }
 t.box(0,3.116,-.55,3.067,.21,1.471,trim,M.PLANK)
 gable(t.sub(0,-.59),3.081,1.521,3.282,.781,basalt,blue,snow,l,M.ROOF,0,M.SHAKE,.219)
 t.box(0,3.036,.074,3.208,.135,.207,snow,M.PLANK)
 twoStep(t.sub(0,.215),2.83,h,l)
 if(l){
  const x=.975
  t.pole(x,-.456,h,.485,.197,0xc2aa8f,M.STONE,.259,11)
  t.pole(x,-.454,h+.45,.071,.277,0xe7d1bc,M.STONE,.277)
  t.pole(x,-.457,h+.515,.014,.218,0x5d432e,M.SOIL)
  bush(t,x,h+.516,-.455,.283,.431,0x658350,rng(84),l,0xdf915b)
  t.pole(0,-.672,2.926,.145,.078,0xeecb8e,M.GLOW,.113)
 }
}
function glassPorch(f,l){
 const q=f.sub(-1.334,1.403)
 q.box(0,1.786,-.611,2.86,3.276,1.352,snow,M.CLAP)
 q.box(0,.437,-.694,2.972,.523,1.576,trim,M.PLANK)
 q.box(0,3.224,.06,3.017,.172,.173,trim,M.PLANK)
 q.box(0,3.057,.053,2.916,.208,.139,snow,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*1.399,1.859,.127,.132,2.724,.192,snow,M.PLANK)
  cottageGlass(q.sub(s*1.437,-.65,s<0?pi/2:-pi/2),0,.992,.872,1.571,l,true)
 }
 cottageGlass(q,.593,.814,.752,1.952,l,true)
 let p=q.sub(-.537,.116)
 p.box(0,1.707,.033,1.023,2.299,.14,lime,M.PLANK)
 grating(p,0,.696,.908,2.641,2,lime,23,l,.124,5,.042,0xb7a27c)
 p.box(.406,1.456,.185,.062,.366,.104,bronze,M.METAL)
 p.box(-.345,1.332,.204,.061,.122,.086,0x584229,M.METAL)
 sign(p,.019,2.757,.161,.617,.145,'621',bronze)
 q.box(-1.224,1.732,.247,.194,.164,.084,bronze,M.METAL)
 q.box(-1.221,1.76,.293,.132,.058,.032,stone,M.METAL)
 gable(q.sub(0,-.533),2.848,1.423,3.397,.693,basalt,driftwood,snow,l,M.ROOF,0,M.SHAKE,.146)
 twoStep(q.sub(0,.141),2.921,.564,l)
}


function angled617(q,l){
 let C=tint(blue,1.026)
 for(let [x,z,a,w] of [[1.432,.859,1.6e-3,1.691],[.265,.536,.789,.926],[2.587,.526,-.794,.935]]){
  const v=q.sub(x,z,a)
  v.box(0,1.694,-.091,w+.046,3.345,.226,C,M.CLAP)
  v.box(0,.882,.028,w+.113,.093,.143,milk,M.PLANK)
  cottageGlass(v,0,1.091,w-.277,1.694,l,false)
  for(let d of [-1,1])v.box(d*(w*.5-.019),1.841,.041,.113,2.617,.104,snow,M.PLANK)
  v.box(0,3.036,.074,w+.143,.114,.224,snow,M.PLANK)
  v.box(0,3.136,.113,w+.214,.087,.302,trim,M.PLANK)
 }
 const f=q.sub(1.438,0)
 f.b.quad(f.p(-1,3.213,1.191),f.p(1,3.213,1.191),f.p(1.043,3.583,0),f.p(-1.043,3.583,0),basalt,M.ROOF)
 for(let s of [-1,1])f.b.quad(f.p(s,3.213,1.191),f.p(s*1.598,3.213,.376),f.p(s*1.521,3.584,0),f.p(s*1.034,3.581,0),basalt,M.ROOF)
}
function wallBoards(q,w,h,l,warm){
 const body=warm?sand:blue,head=warm?driftwood:0xc6d6d6
 q.box(0,h*.25,-.038,w,h*.5,.109,body,M.CLAP)
 q.box(0,h*.75,-.039,w,h*.5,.114,head,M.SHAKE)
 for(let s of [-1,1])q.box(s*(w/2-.064),h*.5,.028,.133,h,.117,snow,M.PLANK)
 for(let [y,H] of [[.431,.233],[2.869,.092],[h-.213,.189]])q.box(0,y,.061,w+.084,H,.146,milk,M.PLANK)
 if(l===2)q.box(0,2.983,.074,w+.136,.064,.146,snow,M.PLANK)
}
function shellPair(q,w,d,l,warm){
 const h=6.044,roofC=warm?0x575453:0x677678
 const f=q.sub(0,-d/2)
 wallBoards(q,w,h,l,warm)
 for(let [x,width] of [[-1.435,.948],[.823,.867],[1.895,.841]])cottageGlass(q,x,3.698,width,1.718,l,false,0xb8c3be)
 if(warm){
  const A=q.sub(-1.438,.427)
  A.box(0,3.841,0,.838,.434,.516,stone,M.METAL)
  A.front(.077,3.853,.286,.537,.224,0x4b4745,M.METAL)
  if(l)for(let j=-2;j<=2;j++)A.box(.066,3.843+j*.042,.291,.489,.019,.024,stone,M.METAL)
 }
 gable(f,w,d,h,1.919,roofC,warm?driftwood:blue,trim,min(l,1),M.ROOF,0,M.SHAKE,.221)
 for(let s of [-1,1]){
  let t=f.sub(s*w/2,0,s>0?-pi/2:pi/2)
  wallBoards(t,d,h,l,warm)
  for(let j=0;j<3;j++){
   const x=(j-1)*d*.286
   cottageGlass(t,x,.969,.833,1.708,l)
   cottageGlass(t,x+(j===1?.363:0),3.781,.921,1.638,l)
  }
  if(l)leader(t,d*.423,h,l)
  q.beam([0,h+1.761,.182],[s*(w/2+.211),h-.199,.182],.084,.116,milk,M.PLANK)
 }
 q.box(0,6.54,.04,.859,.717,.142,snow,M.PLANK)
 q.box(0,6.542,.119,.675,.573,.054,tint(sand,.85),M.PLANK)
 if(l)for(let j=-2;j<=2;j++)q.box(0,6.549+.099*j,.184,.691,.054,.1,milk,M.PLANK,29)
 const rear=f.sub(0,-d/2,pi)
 wallBoards(rear,w,h,l,warm)
 for(let s of [-1,1])cottageGlass(rear,s*1.578,3.793,.935,1.445,l)
 cottageGlass(rear,1.095,1.191,1.412,1.373,l)
 rear.box(-1.081,1.655,.037,1.164,2.368,.273,milk,M.PLANK)
 rear.box(-1.081,1.622,.174,.917,2.182,.134,warm?basalt:navy,M.PLANK)
 cottageGlass(rear.sub(-1.081,.194),0,1.594,.651,.885,l)
 twoStep(rear.sub(-1.077,.326),1.471,.583,l)
 if(l){
  rear.box(2.453,1.061,.133,.342,.543,.231,basalt,M.METAL)
  rear.pole(2.414,.15,.296,4.771,.033,milk,M.METAL)
 }
}
function squareHedge(f,w,h,d,l,c,R,flower=0){
 if(f.b.growth){
  clippedBed(f,0,0,w,h*(flower?.877:1),c,l,d,617,.157)
  if(!flower)return
 }else f.box(0,.157+h*.41,0,w-.037,h*.78,d*.828,tint(c,.806),M.MOSS)
 if(!l)return
 let n=max(2,round(w/.341))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  bush(f,x,.161,0,.438*d,h*.986,c,R,l,flower)
  if(l===2)tuft(f,x,.211,d*.401,d*.384,h*.69,tint(c,1.424),R)
 }
}
function path(f,x,z,X,Z,w,y=.151,m=M.BRICKWALK){
 const q=f.sub((x+X)/2,(z+Z)/2,atan2(X-x,z-Z))
 q.flat(0,y,0,w,hypot(X-x,Z-z)+.193,red,m)
}
function garden617(f,l){
 const R=rng(617)
 f.flat(.193,.127,2.665,6.527,5.502,0x737744,M.GRASS)
 path(f,-1.286,2.561,-1.286,5.698,1.662)
 const hedge=0x566823
 for(let d of [-1,1]){
  const x=-1.268+d*1.307
  f.box(x,.412,3.146,.296,.553,1.071,red,M.BRICK)
  f.box(x,.479,3.859,.478,.651,.469,red,M.BRICK)
  f.box(x,.836,3.859,.533,.068,.514,0x94503d,M.BRICKWALK)
  f.box(x,.884,3.859,.424,.066,.405,red,M.BRICK)
  squareHedge(f.sub(x,3.157,pi/2),1.091,.936,.552,l,hedge,R)
 }
 squareHedge(f.sub(1.81,4.687),2.844,.601,.654,l,0x657c29,R,0xd74732)
 squareHedge(f.sub(1.539,1.851),2.513,1.051,.618,l,hedge,R)
 f.box(1.951,.195,3.161,2.756,.152,.218,red,M.BRICK)
 if(l){
  for(let x of [.584,1.178,1.724])pots(f,x,3.863,R,l,.776,R.pick([0xd84d37,0xdcbb63,0xed9d56]))
  gardenTree(f,1.216,2.441,3.841,1.984,0xab4024,648,l)
  pots(f,2.928,4.071,R,l,1.325)
  // Short run of white board fence with the vine weaving between pickets.
  const t=f.sub(3.381,2.623,pi/2)
  t.box(0,.583,0,4.527,.912,.117,milk,M.PLANK)
  for(let j=0;j<6;j++)t.box(j*.889-2.206,.614,0,.107,1.037,.145,trim,M.PLANK)
  for(let j=0;j<14;j++){
   let x=j*.304-2.041
   bush(t,x,.467+.223*cos(x*4),.132,.277,.351,0x4f7142,R,l)
  }
 }
}
function garden621(f,l){
 const R=rng(621)
 f.flat(.263,.121,3.018,6.986,6.244,0x766348,M.SOIL)
 path(f,-1.397,2.484,-.221,5.46,1.482)
 path(f,-.221,5.46,-.219,6.191,1.451,.149)
 path(f,-1.867,2.592,.114,2.683,1.139,.148)
 squareHedge(f.sub(-2.346,4.964),1.483,.564,.742,l,0x647038,R)
 squareHedge(f.sub(1.582,1.242),2.537,.596,.607,l,0x536b38,R)
 squareHedge(f.sub(3.009,3.591,pi/2),4.303,1.417,.723,l,0x526238,R)
 squareHedge(f.sub(1.693,5.282),1.914,.489,.702,l,0x775c32,R)
 if(l){
  for(let j=0;j<10;j++)tuft(f,R.b(.606,2.542),.144,R.b(2.136,4.714),R.b(.423,.759),R.b(.392,.823),R.pick([0x916c32,0xb56e31,0x82904b]),R)
  for(let j=0;j<5;j++)bush(f,-2.467,.159,j*.471+2.159,.416,.571,0x553e37,R,l,0xdecb72)
 }
 // Small freestanding gold panel in front of the right-hand hedge.
 let t=f.sub(1.912,5.328)
 t.box(0,1.221,.059,.926,1.149,.064,0xd7b749,M.PLANK)
 t.box(0,1.186,-.04,1.13,1.37,.143,0x424236,M.PLANK)
 for(let i of [-1,1])t.box(i*.496,.899,.014,.088,1.51,.062,0x46433b,M.PLANK)
 sign(t,0,1.354,.114,.527,.519,'Z',0x31332e,'Serif',577)
 sign(t,0,.982,.117,.604,.149,'ZANE',0x353731,'Serif',580,5)
}
const first=(b)=>new Frame(b,-72.519,186.002,pi/2)
const second=(b)=>new Frame(b,-71.962,193.802,pi/2)
function northHouse(b,r,l){
 const f=first(b)
 shellPair(f,5.774,11.442,l,false)
 angled617(f,l)
 porch617(f,l)
 garden617(f,l)
}
function southHouse(b,r,l){
 const f=second(b)
 shellPair(f,6.099,11.531,l,true)
 bay(f,1.416,.397,2.703,.662,l)
 glassPorch(f,l)
 garden621(f,l)
}
function officeAnnex(b,r,l){
 const f=new Frame(b,-49.03,193.927)
 f.box(0,1.487,0,5.168,2.957,6.832,driftwood,M.CLAP)
 gable(f.sub(0,0,pi/2),6.714,5.205,2.968,.753,basalt,driftwood,milk,l,M.ROOF,0,M.CLAP,.105)
 const q=f.sub(2.591,0,-pi/2)
 q.box(0,1.381,.031,4.826,2.518,.137,snow,M.PLANK)
 q.box(0,1.387,.118,4.377,2.264,.096,tint(sand,.931),M.CLAP)
 if(l)for(let j=0;j<4;j++)for(let i=0;i<3;i++)q.box((j-1.5)*1.048,.562+i*.532,.193,.954,.461,.067,milk,M.PLANK)
 grating(q,0,4.231,2.021,2.413,7,trim,23,l,.181,1)
 let t=f.sub(-2.54,0,pi/2)
 cottageGlass(t,-1.197,1.096,1.231,1.228,l)
 t.box(1.33,1.321,.121,1.063,2.197,.126,navy,M.PLANK)
 t.box(1.33,1.757,.197,.893,.742,.083,0x8f9f9e,M.WINDOW)
}
export function hedges(g){
 let f=first(null),q=second(null)
 g.rect(f,-1.237,1.556,3.014,1.781)
 g.rect(f,1.477,.385,2.927,.829)
 g.rect(f,1.831,4.683,2.837,.66)
 g.rect(f,1.596,1.867,2.468,.611)
 g.rect(f,3.366,2.621,.163,4.545)
 for(let d of [-1,1])g.rect(f,-1.268+d*1.307,3.561,.439,1.095)
 g.post(f,1.215,2.445,.196)
 g.post(f,2.925,4.057,.271)
 g.rect(q,-1.27,1.623,2.926,1.28)
 g.rect(q,1.495,.189,2.683,.417)
 g.rect(q,-2.344,4.968,1.496,.748)
 g.rect(q,1.571,1.251,2.448,.624)
 g.rect(q,3.006,3.584,.726,4.249)
 g.rect(q,1.703,5.281,1.914,.712)
}
export const mosher={51666:northHouse,67637:southHouse,67639:officeAnnex}
