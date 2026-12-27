// The Emerson and Hamilton faces of the 1924 building. Measured from
// the parcel corner down the street toward University and High respectively.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,max,tint,rng,M,cream} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {shell,pane,door,course,shade,blade,tiles,reveal,silver,iron,paper,bronze} from './millwork.js'
import {glass,glazing} from './display.js'
import {swingPair} from './doors.js'
import {peninsula,decal,mosaic} from './peninsula.js'
import {diner,diners,dinerWalls} from './soda.js'

const X=-9.164,Z=133.295,F=.162,cut=2.46,front=Math.SQRT2*cut
const bone=0xf1e5cf,milk=0xffefdc,creamTile=0xdaae74,sea=0x135159,alum=0xc4c2ab,green=0x264e42
const red=0xa6402b,deep=0x812c25,blue=0x274d72,dark=0x3c372f,tan=0xb58d59,wood=0x80513a
const room=b=>new Frame(b,X,Z,pi,F)
const entrance=f=>f.sub(cut*.5,cut*.5,3*pi/4)
export const inDiner=(x,z)=>{
 const u=X-x,v=Z-z
 return u>=0&&v>=0&&u<14.39&&v<14.397&&u+v>=cut+.319
}
function cap(q,w,l){
 q.box(0,4.581,-.127,w+.011,1.347,.299,bone,M.STUCCO)
 q.box(0,5.158,.022,w+.05,.087,.179,0xd1b98e,14)
 q.box(0,5.201,.179,w+.088,.071,.454,0x856041,12)
 tiles(q,0,5.174,-.152,w+.231,.587,.241,0x9a4c35,l)
 if(!l)return
 let n=Math.round(w/.408)
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5)
  q.box(x,5.1,.125,.071,.186,.384,tan,12)
 }
}
function clerestory(q,w,count,l,blank=false){
 // Shallow recessed box in the stucco and operable shades in the
 // transoms. A few slats are raised to the level of the lights.
 const bronze=0x695441
 q.box(0,4.379,.023,w,.432,.026,0xd9ceba,1)
 q.box(0,4.371,.037,w-.035,.394,.004,bone,1)
 const step=w/count
 q.box(0,3.24,-.163,w+.015,1.436,.075,0x3b4137,0)
 let facing=q.sub(0,-.219,pi)
 facing.box(0,3.227,0,w+.013,1.525,.041,blank?0xb0a88f:0xb6ac93,M.FABRIC)
 if(l){
  for(let j=0;j<27;j++)facing.box(0,2.613+j*.049,.039,w-.018,.024,.029,0xddd5c3,17)
  for(let i=0;i<4;i++)facing.box(w*(i/3-.5),3.201,.074,.049,1.337,.029,wood,12)
 }
 for(let i=0;i<count;i++){
  let x=(i-(count-1)/2)*step
  q.box(x-step*.5,3.281,-.067,.045,1.33,.117,blank?bronze:green,17)
  let h=blank?1.211:[1.172,.828,.991,.613,1.151,.083,1.157,.946][(i*3+count)&7]
  q.front(x,3.256,-.054,step-.023,1.267,blank?0x958067:0x554b42,16)
  q.front(x,3.887-.5*h,-.045,step-.038,h,blank?0x968672:0x706452,blank?15:16)
  if(!blank&&l===2)for(let j=0;j<Math.floor(h/.048);j++){
   q.front(x,3.857-j*.048,-.029,step-.044,.012,0x998665,17)
  }
 }
 q.box(w*.5,3.261,-.067,.048,1.336,.113,blank?bronze:green,17)
 for(let s of [2.593,3.931])q.box(0,s,-.027,w+.025,.083,.142,blank?bronze:green,17)
}
function canopy(q,w,d,l,support){
 q.box(0,2.471,d*.5-.049,w,.088,d+.112,milk,17)
 q.box(0,2.459,d,w+.071,.186,.083,red,17)
 for(let s of [-1,1]){
  q.box(0,2.456+.081*s,d+.047,w+.084,.024,.028,silver,19)
  q.box(s*w/2,2.451,d/2,.058,.138,d,deep,17)
 }
 if(!l)return
 let n=Math.round(w/.097)
 for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*w,2.422,d/2,.042,.035,d-.101,0xd0bea6,17)
 for(let x of support){
  q.beam([x,2.483,d-.086],[x,3.962,.094],.076,.093,silver,17)
  q.box(x,3.954,.131,.186,.215,.153,alum,17)
  q.box(x,2.556,d-.152,.182,.076,.262,alum,17)
  q.box(x,3.765,.181,.147,.131,.146,iron,17)
  for(let t of [-1,1])q.disk(x+t*.047,3.988,.211,.018,.019,iron,19,8)
 }
}
function panel(q,w,l){
 let n=Math.ceil(w/2.852)
 q.box(0,.268,-.084,w,.729,.209,sea,14)
 for(let i=0;i<n;i++)q.front(w*((i+.5)/n-.5),.316,.032,w/n,.627,0xffffff,M.SIGN,mosaic(true))
 q.box(0,.631,.015,w+.015,.045,.187,cream,14)
 q.box(0,.626,-.195,w+.016,.097,.191,wood,12)
 if(l)q.box(0,.592,-.292,w,.104,.021,0x613823,12)
}
function column(q,w,l,orn=true){
 q.box(0,1.921,-.121,w,4.139,.285,bone,1)
 if(!orn)return
 let n=Math.ceil(2.263/(w*2.42))
 for(let j=0;j<n;j++)q.front(0,(j+.5)*2.267/n,.026,w-.031,2.267/n,0xffffff,M.SIGN,mosaic())
 q.box(0,2.302,-.009,w+.038,.067,.127,tan,14)
 if(l){
  q.box(0,2.205,.038,.114,.071,.047,iron,17)
  for(let s of [-1,1])q.box(s*w*.48,1.123,.021,.026,2.296,.033,creamTile,17)
 }
}
function window(q,w,l,labels,em){
 let count=labels.length
 if(em)panel(q,w,l)
 else{
  q.box(0,.284,-.097,w,.841,.22,bone,1)
  q.box(0,.685,.026,w+.062,.083,.242,0xb8a782,14)
 }
 glazing(q,0,w,em?.652:.711,2.389,count,alum,l,-.044,2.041,.051,.447)
 q.box(0,2.49,-.083,w,.201,.232,dark,12)
 q.box(0,2.211,-.041,w-.015,.263,.065,0xf5daa3,0)
 if(l)for(let i=0;i<count;i++){
  let x=w*((i+.5)/count-.5)
  sign(q,x,2.192,.008,w/count-.047,.168,labels[i],0x772519,'Sans',845,1)
 }
 sign(q,em?-w*.306:.361,1.741,-.031,.489,.489,decal(),0xfdf4f0)
 clerestory(q,w,em?count===3?8:7:4,l)
}
function portal(q,l){
 q.box(0,3.143,-.076,front+.018,1.834,.311,bone,1)
 for(let s of [-1,1]){
  q.box(s*1.478,1.133,-.214,.555,2.619,.517,bone,1)
  q.box(s*1.259,1.107,-.191,.136,2.399,.416,0xe3cfad,14)
  q.box(s*1.576,2.19,.041,.161,.116,.096,alum,17)
  q.disk(s*1.576,2.194,.09,.042,.043,iron,17,8)
 }
 const v=q.sub(0,-.327)
 swingPair(v,l,null,1.583,2.029,alum,silver)
 for(let s of [-1,1])glazing(v,s*.998,.41,.014,2.088,1,alum,l,-.001,0,.046,.423)
 glazing(v,0,2.362,2.046,2.37,3,alum,l,0,0,.041)
 sign(v,0,2.171,.067,.659,.156,'566',paper,'Sans',687,12)
 q.box(0,2.346,-.075,2.485,.116,.543,bone,1)
 if(l){
  v.box(1.018,1.242,-.043,.294,.364,.022,paper,0)
  sign(v,1.018,1.324,.016,.247,.052,'HOURS',iron,'Sans',700,12)
  for(let j=0;j<4;j++)v.front(1.024,1.26-j*.034,.016,.188-(j===3?.067:0),.009,green)
  let g=q.sub(1.537,.303,-.341)
  g.box(0,.477,0,.351,.931,.399,0x555246,17)
  g.box(0,.546,.231,.314,.928,.071,alum,17)
  g.box(0,.969,0,.425,.079,.494,wood,12)
  g.box(0,1.261,-.038,.407,.593,.043,dark,12)
  let p=pic('creamery-host',115,164,(p,w,h)=>{
   p.fillStyle='#fff5da';p.fillRect(0,0,w,h)
   textFit(p,'Peninsula',58,28,98,26,'Script',400,'#1d4247')
   for(let j=0;j<7;j++)p.fillRect(15,55+9*j,79-(j%3)*9,1.76)
   textFit(p,'WELCOME',57,140,83,10,'Narrow',600,'#932a24',9)
  })
  sign(g,0,1.261,-.011,.374,.527,p)
 }
 q.box(0,3.362,.046,front+.113,1.481,.187,red,17)
 q.front(0,3.424,.143,front+.086,1.367,0xe0ceb1,M.LIT,peninsula())
 canopy(q,front+.569,1.047,l,[-1.714,1.714])
}


// Long papered display with a central door on the January 2025 imagery.
function blind(q,w,l,em=true){
 let c=0x807665
 for(let s of [-1,1]){
  let a=q.sub(s*(w+1.14)*.25,0),k=(w-1.14)*.5
  if(em)panel(a,k,l)
  else a.box(0,.284,-.084,k,.854,.238,bone,1)
  a.box(0,1.477,-.13,k,1.807,.057,0xb8bab5,1)
  if(l)a.front(0,1.386,-.078,k-.087,1.493,0xbcc2c1,15)
  glazing(a,0,k,.659,2.44,1,c,l,-.04,2.257,.049,.557)
 }
 q.box(0,1.189,-.26,1.173,2.676,.108,0x67645c,14)
 door(q,0,-.08,1.149,2.383,c,l,0,false,23)
 q.box(0,2.462,-.046,w,.264,.167,cream,1)
 clerestory(q,w,6,l)
}
function exterior(f,l){
 const em=f.sub(0,0,pi/2),h=f.sub(0,0,pi)
 const q=entrance(f)
 cap(q,front,l)
 cap(em.sub((cut+30.399)*.5,0),30.399-cut,l)
 cap(h.sub(-(cut+27.521)*.5,0),27.521-cut,l)
 portal(q,l)
 column(em.sub(2.616,0),.34,l,false)
 window(em.sub(5.215,0),4.887,l,['BREAKFAST · LUNCH','DINNER · ICE CREAM'],true)
 column(em.sub(7.904,0),.515,l)
 window(em.sub(11.069,0),5.854,l,['MALTS · PARTIES','SHAKES · SUNDAES','PIES · SPECIALS'],true)
 column(em.sub(14.23,0),.487,l)
 canopy(em.sub(8.536,0),11.845,1.451,l,[-3.25,.164,2.927,5.343])
 column(h.sub(-2.731,0),.581,l,false)
 window(h.sub(-4.704,0),3.385,l,['BURGERS · FRIES','SODAS · SHAKES'])
 canopy(h.sub(-4.407,0),4.026,1.245,l,[-1.513,1.492])
 column(h.sub(-8.364,0),3.961,l,false)
 // The bakery shelves and photo displays are visible from Hamilton
 // through a second, shorter window. Public entry is at the corner.
 const bakery=h.sub(-12.166,0)
 for(let s of [-1,1]){
  let a=bakery.sub(s*1.168,0)
  glazing(a,0,1.318,.063,2.511,1,alum,l,-.081,0,.05,.505)
  a.box(0,.013,-.034,1.337,.123,.254,wood,12)
 }
 glazing(bakery,0,1.007,.047,2.515,1,alum,l,-.073,1.029,.049,.326)
 bakery.box(0,.075,-.08,1.047,.157,.156,alum,17)
 bakery.box(0,1.011,.021,.942,.052,.049,alum,19)
 bakery.box(0,2.392,-.054,3.685,.241,.156,wood,12)
 clerestory(bakery,3.669,5,l,true)
 canopy(bakery,3.683,1.139,l,[-1.389,1.402])
 sign(bakery,0,1.473,-.052,.267,.267,decal(),0xffffff)
 column(h.sub(-16.337,0),4.697,l,false)
 blind(h.sub(-20.634,0),3.944,l,false)
 column(h.sub(-22.819,0),.444,l)
 blind(h.sub(-25.044,0),4.069,l,false)
 column(h.sub(-27.295,0),.479,l,false)
 // The remaining three bays in the same shell have their own fascia,
 // awnings and doors. The closest one had covered windows at survey.
 blind(em.sub(16.287,0),3.646,l)
 column(em.sub(18.333,0),.474,l)
 una(em.sub(20.824,0),4.538,l)
 column(em.sub(23.334,0),.51,l,false)
 scotty(em.sub(26.894,0),6.669,l)
 column(em.sub(30.278,0),.336,l,false)
}
export function creamery(b,rec,l){
 shell(b,rec,l,bone,M.STUCCO,'EN')
 const q=room(b)
 q.box(23.01,2.53,6.123,9.039,5.371,.165,bone,1)
 exterior(q,l)
 diner(q,l)
}
export function creameryWalls(g){
 const f=room(null),q=entrance(f)
 g.rect(f,9.157,22.328,18.28,16.201)
 g.rect(f,16.289,7.182,4.022,14.448)
 g.rect(f,22.907,3.078,9.232,6.267)
 g.rect(f,.157,8.443,.368,12.101)
 g.rect(f,8.47,.117,12.159,.364)
 g.rect(f,12.194,.135,3.731,.352)
 for(let s of [-1,1])g.rect(q,s*1.272,-.223,1.013,.567)
 g.rect(q,1.532,.346,.393,.533)
 swingPair(q.sub(0,-.327),0,g,1.583)
 dinerWalls(g,f)
}
export function fountainPeople(at){diners(room(null),at)}


function una(q,w,l){
 // Blue fascia, a mullioned transom, flags, woven baskets and shelves of
 // low display stands seen through the two sides of the shop window.
 const navy=0x273f76,glassCol=0x7d8480
 clerestory(q,w,7,l,true)
 q.box(0,2.438,-.022,w,.352,.24,navy,17)
 sign(q,0,2.417,.114,w-.144,.242,'United Nations Association Center',paper,'Sans',582,0,false,true)
 q.box(0,.131,-.118,w,.421,.258,0x3e5e80,14)
 q.box(0,1.237,-1.853,w+.07,2.733,.095,0xefdfbd,1)
 for(let s of [-1,1]){
  q.box((w*.5-.037)*s,1.24,-.976,.115,2.765,1.995,bone,1)
  q.box(.587*s,1.111,-.087,.116,2.326,.278,navy,17)
  let a=q.sub(s*1.421,0)
  glazing(a,0,1.636,.279,2.275,1,navy,l,-.041,0,.064,.438)
  a.box(0,.266,-.601,1.665,.279,1.122,wood,12)
  if(!l)continue
  a.box(0,2.11,-.555,1.599,.087,.234,0xffe9b8,20)
  for(let i=0;i<4;i++){
   a.box(0,.457+i*.41,-.988,1.643,.045,.415,tan,12)
   for(let j=0;j<4;j++){
    let c=[red,0xdaac42,0x759750,0x965541,0x528597,0x89aaa8][(j+4*i+(s>0?1:0))%6]
    let x=(j-1.5)*.371,y=.475+.41*i
    if((j+i)%3){
     a.pole(x,-.929,y,.192,.069,c,14,.124,9)
     a.pole(x,-.929,y+.183,.046,.129,cream,14,.102,9)
     a.pole(x,-.929,y+.221,.087,.091,c,14,.066,9)
    }else{
     a.box(x,y+.118,-.861,.28,.236,.23,c,15)
     for(let k=0;k<3;k++)a.front(x,y+.059+.052*k,-.742,.279,.013,cream)
    }
   }
  }
  for(let i=0;i<6;i++){
   let x=(i-2.5)*.266,y=2.017-.117*cos(x*3)
   let c=[blue,green,red,0xd79f23,0x347280][(i+(s===1?0:2))%5]
   a.box(x,y,-.162,.235,.162,.006,c)
   a.box(x,y+.028*s,-.162,.236,.048,.011,paper)
  }
 }
 q.box(0,2.299,-.333,w,.097,.905,glassCol,17)
 door(q,0,-.163,1.096,2.279,navy,l,552,false,56,true,.213)
 sign(q,0,1.567,-.084,.337,.333,'UNA',paper,'Sans',780,1)
}
function scotty(q,w,l){
 const trim=0x181f20
 clerestory(q,w,8,l)
 q.box(0,2.448,-.053,w,.345,.244,trim,17)
 q.box(-.719,.278,-.182,4.846,.716,.352,0x234438,12)
 pane(q,-.72,4.832,.606,2.271,4,trim,53,l,-.132,1.845,.068,0xe7bf92)
 q.box(2.425,1.22,-.954,1.813,2.64,.134,trim,1)
 for(let s of [-1,1])q.box(2.425+.827*s,1.18,-.483,.135,2.698,.915,trim,1)
 q.box(2.424,2.282,-.478,1.899,.183,.897,trim,1)
 door(q,2.425,-.836,1.549,2.312,green,l,548,true,53)
 q.box(0,2.464,.03,w-.089,.338,.112,0x1b3e33,17)
 sign(q,-.71,2.452,.095,3.728,.207,'SCOTTY’S  BAR  &  GRILL',paper,'Sans',740,12)
 if(!l)return
 for(let j=0;j<5;j++)q.box(-3.081+1.19*j,.274,-.024,.044,.611,.05,trim,17)
 q.box(.243,2.86,.573,.091,.071,1.209,iron,17)
 let v=q.sub(.226,.855,-pi/2)
 for(let s of [-1,1]){
  let t=v.sub(0,0,s===1?0:pi)
  t.disk(0,3.318,.041,.539,.536,trim,17,20)
  t.disk(0,3.318,.044,.511,.511,cream,17,20)
  t.disk(0,3.318,.047,.493,.493,0x1c4737,17,20)
  sign(t,0,3.184,.05,.637,.103,'BAR & GRILL',cream,'Narrow',550,7,true)
  sign(t,0,3.413,.052,.917,.292,'Scotty’s',paper,'Script',400,0,true)
 }
 let neon=0xe75341
 q.box(-.718,1.409,-.061,1.167,.517,.047,trim,0)
 sign(q,-.718,1.426,-.028,.951,.29,'OPEN',neon,'Narrow',447,12,true)
 for(let s of [-1,1])q.front(-.718,1.418+s*.171,-.023,1.012,.016,0x4494e8,M.GLOW)
}

