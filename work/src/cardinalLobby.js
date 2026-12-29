// 235 Hamilton, through to the Ramona marquee. All stationing in this
// file is measured north from the Hamilton building line, about the
// centre of the original Birge Clark plan.
import {Frame} from './mesh.js'
import {M,pi,TAU,rng,sin,cos,tint} from './palette.js'
import {sign,pic} from './atlas.js'
import {lathe} from './tableware.js'
import {cushion} from './upholstery.js'
import {artwork} from './cardinalArt.js'
import {corner,south,axis,north,east,sideAxis,hallWidth,hallEnd,loungeEnd,hotelHalf,beamX,sideWidth,landing,bigLights,chairs235} from './cardinalPlan.js'

const cream=0xffedd1,shade=0xe7ceae,ivory=0xfff7df,gold=0xc5934b,bronze=0x785032,brass=0xc59554,walnut=0x582c1c,rail=0x432219,iron=0x3f3126
const red=0xaf542c,tile=0x814528,amber=0xffc155,wick=0xfff2b7
const H=4.65,W=hotelHalf,A=hallWidth/2,E=east-axis
const hole=[-2.179,2.179,15.477,21.157]

export function cardinalRoof(b,h){
 const q=corner(b),[x,X,d,D]=hole,end=south-north,m=(d+D)*.5,w=X-x
 for(let [x0,X0,d0,D0] of [[-E,x,0,end],[X,E,0,end],[x,X,0,d],[x,X,D,end]]){
  q.flat((x0+X0)/2,h-q.y,-(d0+D0)/2,X0-x0,D0-d0,0xa3907f,M.GRAVEL)
 }
 for(let s of [-1,1]){
  q.box(s*(X+.129),.5*(h+H),-m,.258,h-H+.319,D-d+.465,0xe4d7c5,M.STUCCO)
  q.box(0,.5*(h+H)+.015,-m+s*((D-d)*.5+.114),w,h-H+.272,.228,0xeadfcf,M.STUCCO)
 }
}

function skylight(q,l){
 const [x,X,d,D]=hole,w=X-x,m=(D+d)*.5,h=D-d
 // Set the ironwork just inside the open well, above its moulded tray.
 // Opal diffusers share a daylight response with Local Union's roof.
 const f=q.sub(0,-m)
 f.box(0,H+.225,0,w,.028,h,0xfffafa,-111)
 for(let i=0;i<=5;i++){
  let t=(i/5-.5)*w
  f.box(t,H+.144,0,.071,.134,h+.103,shade,M.PLANK)
  if(l)f.box(t,H+.082,0,.116,.031,h+.131,ivory,M.PLANK)
 }
 for(let i=0;i<=7;i++){
  let t=(i/7-.5)*h
  f.box(0,H+.15,t,w+.109,.112,.054,cream,M.PLANK)
  if(l)f.box(0,H+.074,t,w+.077,.039,.096,ivory,M.PLANK)
 }
 for(let s of [-1,1])for(let j=0;j<=2;j++){
  const pad=.078+j*.081,y=H+.026-j*.07
  f.box(s*(X+pad),y,0,.159,.138,h+.225+2*pad,tint(cream,1-j*.034),M.STUCCO)
  f.box(0,y,-s*(h/2+pad),w+2*pad-.121,.129,.158,ivory,M.STUCCO)
 }
}

function ceiling(q,l){
 const [x,X,d,D]=hole
 const soffit=(x,X,d,D)=>q.box((x+X)/2,H+.085,-(d+D)/2,X-x,.17,D-d,cream,M.STUCCO,32)
 soffit(-W,x,hallEnd,loungeEnd);soffit(X,W,hallEnd,loungeEnd)
 soffit(x,X,hallEnd,d);soffit(x,X,D,loungeEnd)
 soffit(-A,A,2.211,hallEnd)
 soffit(W,E-1.339,sideAxis-sideWidth*.5,sideAxis+sideWidth*.5)
 skylight(q,l)
 for(let s of [-1,1]){
  let L=loungeEnd-hallEnd
  q.box(s*beamX,H-.144,-hallEnd-L*.5,.51,.342,L,shade,M.STUCCO)
  q.box(s*beamX,H-.275,-hallEnd-L*.5,.634,.061,L,cream,M.STUCCO)
  if(l)q.box(s*beamX,H-.303,-hallEnd-L*.5,.517,.054,L,ivory,M.STUCCO)
 }
 for(let j=0;j<27;j++){
  const d=2.462+j*.881,k=j===10||j===14||j===22
  if(d>hallEnd)for(let s of [-1,1])q.box(s*(W+beamX)*.5,H-.058,-d,W-beamX,k?.304:.176,k?.218:.115,cream,M.STUCCO)
  if(d>hole[2]-.258&&d<hole[3]+.258)continue
  q.box(0,H-.062,-d,d<hallEnd?hallWidth:2*beamX,k?.365:.183,k?.342:.141,ivory,M.STUCCO)
 }
 for(let j=0;j<10;j++)q.box(W+.24+j*.922,H-.061,-sideAxis,.157,.178,sideWidth,ivory,M.STUCCO)
}

// The base moulding, picture rail and dentil ledge wrap the two halls
// continuously. Leave the east opening clear at its junction.
function plaster(q,w,l){
 q.front(0,H*.5,0,w,H,cream,M.MATTE)
 q.box(0,.084,.033,w,.167,.066,0x51392c,M.STONE)
 q.box(0,H-.119,.068,w,.274,.139,shade,M.STUCCO)
 if(!l)return
 for(let [y,d,h,c] of [[.176,.094,.026,0x987453],[H-.402,.067,.046,ivory],[H-.322,.112,.111,cream],[H-.198,.178,.073,ivory],[H-.053,.196,.116,cream]]){
  q.box(0,y,d*.5,w,h,d,c,M.STUCCO)
 }
}

function corridor(q,l){
 let S=sideWidth*.5,mm=(hallEnd+loungeEnd)*.5
 // Fitted finish starts at the interior side of each threshold.
 const floor=(u,d,w,h)=>q.flat(u,.003,-d,w,h,0xfff6e9,M.CARDINAL_TILE)
 floor(0,mm,2*W,loungeEnd-hallEnd)
 floor(0,(hallEnd+2.211)*.5,hallWidth,hallEnd-2.211)
 floor((W+E-1.339)*.5,sideAxis,E-1.339-W,2*S)
 for(let s of [-1,1]){
  const start=q.sub(s*A,-(hallEnd+2.211)*.5,s*pi/2)
  plaster(start,hallEnd-2.211,l)
  plaster(q.sub(s*(W+A)*.5,-hallEnd,pi),W-A,l)
  plaster(q.sub((W+E-1.339)*.5,-sideAxis+s*S,s===-1?0:pi),E-1.339-W,l)
 }
 const wall=(s,d,D)=>plaster(q.sub(s*W,-(d+D)*.5,s*pi/2),D-d,l)
 wall(-1,hallEnd,loungeEnd)
 wall(1,hallEnd,sideAxis-S)
 wall(1,sideAxis+S,loungeEnd)
 plaster(q.sub(0,-loungeEnd),2*W,l)
 // Heavy lintels over the two recessed glazed entrances.
 for(let [f,w] of [[q.sub(0,-2.211),hallWidth],[q.sub(E-1.339,-sideAxis,-pi/2),sideWidth]]){
  f.box(0,4.114,0,w,1.198,.179,cream,M.STUCCO)
  f.box(0,3.574,-.093,w,.11,.114,shade,M.STUCCO)
 }
 ceiling(q,l)
 if(!l)return
 for(let s of [-1,1]){
  for(let d of [3.415,7.54,10.438]){
   sconce(q.sub(s*A,-d,s*pi/2),l,2.626)
  }
  for(let [j,d]of [5.377,8.967].entries()){
   artwork(q.sub(s*A,-d,s*pi/2),l,0,1.673,j?.67:.932,j?.831:.706,j+(s===1?0:2))
  }
  for(let j=0;j<3;j++)artwork(q.sub(W+1.514+j*2.59,-sideAxis+s*S,s===1?pi:0),l,0,1.644,.78,.98,j+(s>0?4:7))
  for(let d of [12.461,18.692,24.443])sconce(q.sub(s*W,-d,s*pi/2),l,2.675)
  for(let x of [9.779,12.397])sconce(q.sub(x,-sideAxis+s*S,s===1?pi:0),l,2.422)
 }
 for(let [i,d] of [16.942,20.562,22.667].entries())artwork(q.sub(-W,-d,-pi/2),l,0,1.886,.737,.921,10+i)
 q.flat(0,.014,-3.073,2.026,1.551,0x382d23,M.FABRIC)
}

function candle(q,x,y,z,l){
 q.pole(x,z,y,.159,.021,0xe4bf77,M.GLAZE,.026,7)
 q.pole(x,z,y-.039,.043,.037,bronze,M.METAL,.064,9)
 q.ball(x,y+.203,z,.039,wick,M.GLOW,.074,.039,l===2?8:5)
}
function sconce(f,l,h){
 const v=f.sub(0,0,0,h)
 v.disk(0,-.083,.031,.105,.234,bronze,M.METAL,10)
 v.pipe([0,-.41,.036],[0,.024,.218],.021,bronze,M.METAL,.032,6)
 for(let s of [-1,0,1]){
  let x=s*.152,y=s?-.028:.069,z=s?.239:.28
  candle(v,x,y,z,l)
  v.pipe([0,-.13,.163],[x,y-.029,z],.015,bronze,M.METAL,.012,6)
  if(l===2&&s)v.ring(s*.109,-.091,.216,.044,.05,.011,bronze,M.METAL,11,-1.447,4.62)
 }
}
function pendant(q,l){
 let t=q.sub(0,0,0,3.309)
 t.pole(0,0,.196,H-3.499,.019,rail,M.METAL,.013,7)
 t.pole(0,0,1.093,.094,.084,bronze,M.METAL,.143,9)
 t.pole(0,0,-.301,.331,.109,0xffcc75,M.GLOW,.18,10)
 for(let [r,y,h,b] of [[.139,-.382,.082,.078],[.164,-.326,.056,.139],[.209,-.007,.092,.173],[.173,.09,.076,.107],[.078,.179,.031,.059],[.051,-.429,.104,.034]])t.pole(0,0,y,h,r,bronze,M.METAL,b,10)
 if(!l)return
 for(let i=0;i<8;i++){
  let f=t.sub(0,0,TAU*i/8)
  f.pipe([.13,-.318,0],[.191,.028,0],.014,bronze,M.METAL,.011,5)
  f.pipe([.177,-.029,0],[.318,-.017,0],.027,iron,M.METAL,.016,6)
  candle(f,.326,.042,0,l)
  if(l===2){
   f.ring(.239,-.012,0,.087,.107,.013,bronze,M.METAL,11,-.215,4.44)
   f.pipe([.32,.025,0],[.148,.169,0],.009,brass,M.METAL,.009,5)
  }
 }
}


function capitalTrace(){
 return pic('cardinal-corinthian',161,93,(p,w,h)=>{
  p.fillStyle='#68402d';p.fillRect(0,0,w,h)
  for(let j=0;j<3;j++)for(let t=0;t<5;t++){
   const x=(t+.5)*w/5,y=90-19*j
   p.save();p.translate(x,y)
   for(let s of [-1,1]){
    p.scale(-1,1)
    p.fillStyle=['#96673e','#b28358','#cc9966'][j]
    p.beginPath();p.moveTo(0,8);p.bezierCurveTo(-5,-19,-18,-6,-15,-38)
    p.bezierCurveTo(5,-20,-3,-12,0,8);p.fill()
    for(let k=1;k<=5;k++){
     p.strokeStyle=k%2?'#e6be81':'#724631';p.lineWidth=1.7
     p.beginPath();p.moveTo(-2,3-k*4);p.lineTo(-10,-5-k*5);p.stroke()
    }
   }
   p.restore()
  }
  for(let s of [-1,1]){
   let x=s>0?18:w-18
   for(let v=0;v<=3;v++){
    p.strokeStyle=v%2?'#e3ae74':'#64442d';p.lineWidth=2
    p.beginPath();p.arc(x,16,14-3*v,0,TAU);p.stroke()
   }
  }
 })
}
function column(q,l,b=0){
 q.box(0,H*.5,0,.573,H,.573,shade,M.STUCCO)
 for(let [y,w,h,c]of [[.063,.763,.126,0x513129],[.173,.697,.095,shade],[.246,.646,.054,ivory],[3.828,.676,.054,shade],[3.892,.756,.086,cream],[4.135,.789,.433,bronze],[4.364,.852,.076,shade],[4.452,.908,.111,ivory]])q.box(0,y,0,w,h,w,c,M.STUCCO)
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*pi/2)
  f.front(0,2.063,.29,.428,3.493,red,M.STUCCO)
  if(!l)continue
  f.front(0,4.14,.398,.795,.41,ivory,M.SIGN,capitalTrace())
  for(let s of [-1,1]){
   f.box(s*.212,2.051,.304,.034,3.49,.047,ivory,M.STUCCO)
   f.box(s*.19,2.066,.297,.013,3.419,.026,gold,M.METAL)
   f.box(0,2.04+s*1.742,.307,.434,.032,.055,cream,M.STUCCO)
  }
  // Raised rope at each arris and paired scrolls above the acanthus.
  f.pole(.271,.271,.272,3.51,.052,cream,M.STONE,.047,8)
  if(l===2){
   for(let j=0;j<25;j++)f.pipe([.313,.282+j*.138,.265],[.27,.354+j*.138,.327],.014,0xb8864f,M.STONE,.014,5)
   for(let s of [-1,1])f.ring(s*.306,4.244,.424,.081,.089,.024,brass,M.METAL,10,0,TAU)
  }
  if(b&&i===0)sconce(f.sub(0,.294),l,2.634)
 }
}

function bouquet(q,l,h=.94,k=6){
 const r=rng(421+k+q.x*103)
 q.pole(0,0,0,.245*h,.104*h,0x987148,M.METAL,.155*h,11)
 q.pole(0,0,.214*h,.118*h,.161*h,0x8b633b,M.METAL,.106*h,12)
 if(!l)return
 for(let i=0;i<k*2;i++){
  const a=r.b(0,TAU),x=cos(a)*h*r.b(.103,.391),z=sin(a)*h*r.b(.109,.361),y=r.b(.449,1.11)*h
  q.pipe([0,.245*h,0],[x,y,z],.007,0x46512a,M.MATTE,.003,4)
  const c=r.pick([0xe27a2e,0xf4cd7b,0xef9e65,0xf4dfb0,0xae4224])
  q.ball(x,y,z,.049*h,c,M.FABRIC,.077*h,.047*h,5)
  q.sub(0,0,a).ball(h*.098,y*.667,0,.115*h,r.pick([0x767537,0x63713c,0x3d5829]),M.FABRIC,.02*h,.038*h,5)
  if(l===2)for(let j=0;j<4;j++){
   let t=q.sub(x,z,a+j*1.571)
   t.ball(.041*h,y+.012*h,0,.037*h,tint(c,r.b(.87,1.18)),M.FABRIC,.056*h,.026*h,5)
  }
 }
}

function fern(q,l){
 q.pole(0,0,.005,.31,.166,0x806547,M.METAL,.252,13)
 q.pole(0,0,.313,.055,.256,0xaa905b,M.METAL,.236,13)
 const r=rng(532)
 for(let j=0;j<(l===2?31:13);j++){
  let t=q.sub(0,0,j*2.39),h=r.b(.488,.922),d=r.b(.286,.443)
  let c=r.pick([0x506036,0x818147,0x546b29,0x374c22])
  const v=(f,s)=>t.p(.04+d*f,.321+(h-.334)*f+.199*sin(f*pi*1.14),s*.054*sin(.061+f*3.02))
  for(let k=0;k<4;k++)t.b.quad(v(k/4,-1),v(k/4,1),v((k+1)/4,1),v((k+1)/4,-1),c,M.FABRIC)
 }
}

function hearth(q,l){
 q.box(0,H*.5,-.444,3.722,H,.778,cream,M.STUCCO)
 for(let s of [-1,1]){
  let x=s*1.105
  const t=q.sub(x,0)
  t.box(0,.988,.18,.616,1.898,.429,tile,M.TILE)
  t.box(s*.407,1.29,.09,.274,2.461,.236,0x8e5130,M.STONE)
  t.box(0,.914,.418,.403,1.471,.278,0x995632,M.PLANK)
  for(let [y,w,h,c]of [[.236,.571,.162,walnut],[.381,.497,.12,bronze],[1.615,.537,.124,walnut],[1.723,.569,.111,bronze],[1.814,.618,.082,walnut]])t.box(0,y,.43,w,h,.361,c,M.PLANK)
  if(l){
   for(let j of [-1,0,1])t.pole(.131*j,.577,.426,1.118,.036,bronze,M.PLANK,.035,8)
   let plant=q.sub(s*2.692,.871)
   fern(plant,l)
   let lamp=q.sub(s*2.093,.687)
   lamp.pole(0,0,.018,.071,.185,bronze,M.METAL,.14,10)
   lamp.pole(0,0,.084,2.078,.019,iron,M.METAL,.021,7)
   lamp.pole(0,0,2.031,.242,.111,0xffdf8c,M.GLOW,.192,8)
   lamp.pole(0,0,2.263,.049,.211,brass,M.METAL,.177,8)
   for(let k=0;k<4;k++){
    let p=lamp.sub(0,0,k*pi/2)
    p.pipe([.052,1.876,0],[.222,2.454,0],.014,bronze,M.METAL,.009,6)
    p.pipe([.222,2.454,0],[.04,2.654,0],.014,bronze,M.METAL,.009,6)
   }
  }
 }
 q.box(0,1.644,.164,1.741,.452,.463,0x9a6242,M.TILE)
 q.box(0,2.081,.173,3.275,.464,.583,tile,M.TILE)
 q.box(0,2.348,.228,3.488,.105,.732,walnut,M.PLANK)
 q.box(0,2.271,.202,3.377,.096,.636,0x6b3d24,M.PLANK)
 q.box(0,.086,.386,3.264,.169,1.449,walnut,M.STONE)
 q.front(0,.81,.049,1.699,1.305,0x281d18,M.BRICK)
 for(let [i,h]of [[0,1.421],[1,1.715],[2,1.923],[3,2.233]])q.box(0,h,.412,i<2?1.802:3.275,.043,.142,bronze,M.TILE)
 if(!l)return
 for(let j=-4;j<=4;j++)q.box(j*.33,2.072,.467,.009,.411,.012,walnut,M.STONE)
 q.disk(0,3.635,.058,.431,.431,0x956433,M.STONE,8)
 for(let j=0;j<8;j++){
  let a=TAU*j/8
  q.disk(.286*cos(a),3.635+.286*sin(a),.073,.121,.121,0x774524,M.PLANK,8)
  q.ring(.286*cos(a),3.635+.286*sin(a),.088,.113,.113,.016,brass,M.METAL,8,0,TAU)
 }
 q.disk(0,3.635,.097,.191,.191,shade,M.GLAZE,14)
 q.ring(0,3.635,.111,.201,.201,.028,brass,M.METAL,13,0,TAU)
 for(let j=-4;j<=4;j++){
  const p=q.sub(j*.154,.426,.273*cos(j*.63))
  p.pipe([-.042,.215,-.231],[0,.263,.241],.078,0x51332a,M.BARK,.062,8)
  p.pipe([0,.177,.315],[0,.463,.313],.012,iron,M.METAL,.009,6)
 }
 for(let h of [.208,.421])q.box(0,h,.74,1.37,.016,.02,iron,M.METAL)
 const r=rng(1924)
 // Small independent tongues share the candle shader. Height weights
 // keep the bases fixed on their logs when the tips move.
 for(let i=0;i<(l===2?26:11);i++){
  let x=r.b(-.517,.517),h=r.b(.132,.652)*(1-x*x*2.36),z=r.b(.291,.682)
  let first=q.b.vi,f=q.sub(x,z,r()*TAU,.274)
  lathe(f,[[.009,0,0xf05316],[.059,h*.19,0xff940c],[.047,h*.421,0xffbb57],[.019,h*.76,0xff9326],[.002,h,0xdd4307]],amber,-107,6)
  for(let j=first;j<q.b.vi;j++){
   let v=q.b.v
   v[5*j+3]=i*3.447;v[5*j+4]=(v[5*j+1]-f.y)*6
  }
 }
}


function frontDesk(q,l){
 const f=q.sub(-3.144,-13.142,-pi/2)
 f.box(0,.584,0,3.431,1.135,.769,0x783719,M.PLANK)
 f.box(0,1.162,.019,3.573,.103,.835,0x8b4625,M.PLANK)
 f.box(0,.098,0,3.543,.181,.862,rail,M.PLANK)
 f.box(0,1.209,.036,3.597,.018,.867,0x99815e,M.METAL)
 f.box(1.456,.536,-1.141,.507,1.066,1.884,walnut,M.PLANK)
 f.box(1.456,1.107,-1.136,.577,.08,1.968,0xaf895f,M.STONE)
 if(!l)return
 for(let i=-2;i<=2;i++){
  let x=.68*i
  f.box(x,.629,.39,.632,.894,.018,0x71361d,M.PLANK)
  for(let s of [-1,1]){
   f.box(x+s*.311,.628,.404,.04,.913,.053,0x8d4624,M.PLANK)
   f.box(x,.629+s*.424,.403,.604,.034,.042,0x8d4624,M.PLANK)
  }
 }
 f.box(-.261,1.422,-.126,.564,.332,.051,0x26211f,M.METAL)
 f.box(-.261,1.334,-.151,.082,.239,.083,0x211c1b,M.METAL)
 f.box(-.261,1.222,-.13,.307,.024,.231,0x282725,M.METAL)
 let bell=f.sub(.466,.256,0,1.217)
 lathe(bell,[[.085,0],[.085,.021],[.076,.021],[.069,.049],[.056,.067],[.028,.077],[.009,.081],[.008,.106],[.022,.106],[.023,.116],[.001,.118]],0xc79c51,M.CHROME,14)
 bouquet(f.sub(1.183,-.052,0,1.218),l,.963,12)
 // pigeonholes with brass key tags on the wall behind the desk
 const back=q.sub(-W,-13.258,-pi/2)
 back.box(0,1.783,.176,2.614,1.769,.352,rail,M.PLANK)
 for(let j=-3;j<=3;j++){
  back.box(0,1.78+j*.279,.348,2.678,.046,.121,0x986049,M.PLANK)
  for(let k=-5;k<5;k++){
   let x=(k+.5)*.259,y=1.784+j*.279
   if(j<3)back.box(x-.13,y+.138,.351,.028,.297,.112,walnut,M.PLANK)
   if(j<3&&(k*7+j*2)%5){
    back.box(x,y+.119,.361,.169,.133,.02,0xe0cead,M.MATTE)
    back.disk(x,y+.057,.392,.025,.043,gold,M.METAL,8)
   }
  }
 }
}

function stairs(q,l){
 // Three rounded carpeted treads at the east of reception, then the
 // separate flight behind the east seating group up to the gallery.
 const f=q.sub(3.116,-14.169)
 for(let i=0;i<3;i++){
  let r=.809-i*.297,y=.165*i
  f.pole(0,0,y,.168,r,0x9a7457,M.FABRIC,r,19)
  f.box(1.422,y+.078,1.125-r*.5,2.859,.169,2.25+r,0xa97c5b,M.FABRIC)
  f.box(-r*.5,y+.081,1.165,r,.167,2.327,0xb18965,M.FABRIC)
  f.box(1.436,y+.141,-r,2.875,.033,.038,0xc99765,M.STONE)
 }
 f.box(2.846,.223,.84,1.972,.49,2.658,0xdeb597,M.STONE)
 let lift=q.sub(4.361,-hallEnd,pi)
 lift.box(0,1.893,.111,2.361,3.147,.227,walnut,M.PLANK)
 for(let s of [-1,1]){
  lift.box(s*.438,1.865,.265,.859,2.746,.107,0x827362,M.METAL)
  lift.box(s*1.069,1.992,.219,.226,3.108,.29,0x754123,M.PLANK)
  lift.box(s*1.075,2.014,.38,.068,2.894,.035,brass,M.METAL)
 }
 lift.box(0,3.481,.166,2.609,.197,.436,walnut,M.PLANK)
 lift.disk(0,3.83,.046,.194,.194,gold,M.METAL)
 lift.disk(0,3.83,.055,.153,.153,0xf4db9d,M.GLOW)
 const stair=q.sub(6.093,-21.955)
 for(let i=0;i<13;i++){
  const z=-i*.263-.128,y=i*.179
  stair.box(0,y+.083,z,1.499,.179,.269,0x79452d,M.PLANK)
  stair.box(0,y+.179,z+.012,1.457,.02,.28,0x924625,M.FABRIC)
  if(l)for(let s of [-1,1])stair.box(s*.699,y+.094,z,.095,.189,.27,ivory,M.STUCCO)
  if(l)stair.pole(-.724,z,y+.09,1.024,.017,cream,M.METAL,.018,7)
 }
 stair.beam([-.73,1.013,-.032],[-.73,3.271,-3.428],.083,.078,rail,M.PLANK)
 stair.beam([-.747,.226,-.069],[-.747,2.379,-3.31],.237,.102,cream,M.PLANK)
 let deck=q.sub(5.238,-24.863)
 deck.box(0,2.242,0,3.237,.193,1.981,cream,M.STUCCO)
 deck.box(-.837,3.271,.983,1.578,.071,.077,rail,M.PLANK)
 deck.box(-1.56,3.271,0,.077,.071,1.982,rail,M.PLANK)
 for(let s of [-1,1])deck.pole(-1.583,s*.941,2.332,1.108,.076,walnut,M.PLANK,.059,9)
 if(l)for(let i=0;i<11;i++){
  deck.pole(-1.493+i*.141,.977,2.345,.906,.019,cream,M.METAL,.014,6)
  deck.pole(-1.577,-.804+i*.16,2.345,.906,.019,cream,M.METAL,.014,6)
 }
 // Arched guest doors on the two flanks of the chimney breast.
 for(let s of [-1,1]){
  let t=q.sub(s*4.259,-loungeEnd)
  t.box(0,1.094,.079,1.273,2.197,.157,ivory,M.PLANK)
  t.box(0,1.052,.154,1.108,2.085,.121,0x674730,M.PLANK)
  for(let a of [-1,1])for(let b of [-1,1])t.box(a*.246,1.096+b*.47,.221,.404,.789,.057,0x795038,M.PLANK)
  t.ball(.44,.986,.283,.047,brass,M.METAL)
 }
}

function chair(q,l){
 let c=0xe6d1af
 for(let s of [-1,1])for(let k of [-1,1])q.box(s*.364,.081,k*.364,.075,.14,.075,rail,M.PLANK)
 cushion(q,l,0,.226,0,.898,.228,.902,c)
 cushion(q,l,0,.587,-.353,.882,.714,.223,c,-1,-.052,0,.041)
 cushion(q,l,0,.387,.095,.696,.185,.716,0xf2deb9,-1,-.038,0,.037)
 for(let s of [-1,1]){
  let f=q.sub(s*.39,.054)
  cushion(f,l,0,.418,0,.115,.388,.804,0xf1dbbc,-1,-.035,0,.043)
  f.beam([0,.578,.347],[0,.685,-.344],.088,.105,c,M.FABRIC)
  if(l)f.beam([s*.048,.607,.345],[s*.048,.714,-.342],.009,.011,ivory,M.FABRIC)
 }
 if(l)cushion(q,l,0,.68,-.196,.544,.342,.152,0xfff5dd,-1,-.193,.032)
}

function readingTable(q,l,s){
 let f=q.sub(s*4.451,-17.889)
 f.pole(0,0,.656,.062,.419,walnut,M.PLANK,.429,19)
 for(let i of [-1,1])for(let j of [-1,1])f.pole(i*.207,j*.207,.012,.643,.026,rail,M.PLANK,.037,7)
 let lamp=f.sub(0,-.137,0,.719)
 lathe(lamp,[[.129,0],[.132,.037],[.059,.063],[.027,.118],[.031,.397],[.081,.412],[.078,.436],[.023,.442]],brass,M.METAL,11)
 lamp.pole(0,0,.474,.391,.272,0xffe2a4,M.GLOW,.172,19)
 for(let [y,d] of [[.473,.274],[.849,.179]])lamp.pole(0,0,y,.013,d,0xe3b77c,M.FABRIC,d,19)
 for(let j=0;j<3;j++){
  const v=f.sub(-.071,.21,.141*j)
  v.box(0,.736+j*.033,0,.241,.032,.143,[red,rail,0x745739][j],M.FABRIC)
  v.box(0,.736+j*.033,.006,.235,.025,.143,ivory,M.MATTE)
 }
 let coffee=q.sub(s*4.47,-19.759)
 coffee.box(0,.462,0,1.755,.07,.984,walnut,M.PLANK)
 for(let t of [-1,1])for(let k of [-1,1])coffee.pole(.784*t,.404*k,.014,.419,.047,rail,M.PLANK,.053,8)
 if(l){
  bouquet(coffee.sub(.371,.041,0,.497),l,.442,6)
  for(let k=0;k<3;k++){
   const t=coffee.sub(-.444,.036,.091*k)
   t.box(0,.518+.037*k,0,.441,.042,.282,[0xa88c64,iron,red][k],M.FABRIC)
   t.box(0,.518+.037*k,.004,.435,.03,.281,ivory,M.MATTE)
  }
  let end=q.sub(s*4.481,-21.729)
  end.box(0,.614,0,.706,.073,.715,0x734028,M.PLANK)
  for(let a of [-1,1])for(let b of [-1,1])end.pole(.284*a,.28*b,.016,.568,.027,rail,M.PLANK,.034,7)
  bouquet(end.sub(0,0,0,.648),l,.546,5)
 }
}
function carpet(q,l){
 if(!l)return
 const pattern=pic('cardinal-vines',237,336,(g,w,h)=>{
  const r=rng(235)
  g.fillStyle='#995441';g.fillRect(0,0,w,h)
  for(let [i,c]of ['#352c23','#f4d4af','#b54e34','#dcc599','#612e2a','#d6bb93','#775745'].entries()){
   g.strokeStyle=c;g.lineWidth=2;g.strokeRect(3+i*3,3+i*3,w-6-i*6,h-6-i*6)
  }
  for(let j=0;j<15;j++)for(let i=0;i<10;i++){
   g.save();g.translate(28+i*20,29+j*20);g.rotate((i+j)*.835)
   for(let k=0;k<8;k++){
    g.rotate(pi*.25)
    g.fillStyle=(i+j)%2?'#6c2c21':'#433d30'
    g.beginPath();g.ellipse(5.5,0,5.42,1.726,0,0,TAU);g.fill()
    g.fillStyle=r.pick(['#ddab70','#e8cda9','#ddb682']);g.fillRect(3,-.5,5,1)
   }
   g.restore()
  }
  for(let j=0;j<h;j+=2){g.fillStyle='#f9e0cc1c';g.fillRect(0,j,w,1)}
 })
 q.flat(0,.015,0,3.391,5.092,0xfffafa,M.SIGN,pattern)
 if(l===2)for(let s of [-1,1])for(let i=-24;i<25;i++)q.flat(i*.068,.012,s*2.559,.043,.11,0xcba98b,M.FABRIC)
}

export function cardinalLobby(b,l){
 const q=corner(b)
 corridor(q,l)
 for(let s of [-1,1]){
  for(let j of [0,1,3,4])column(q.sub(s*beamX,-landing[j]),l,j===0||j===1||j===4)
  carpet(q.sub(s*4.497,-19.753),l)
  readingTable(q,l,s)
 }
 for(let [x,d]of bigLights)pendant(q.sub(x,-d),l)
 for(let [x,d,a]of chairs235)chair(q.sub(x,-d,a),l)
 hearth(q.sub(0,-loungeEnd+.185),l)
 stairs(q,l)
 frontDesk(q,l)
 if(l){
  for(let pos of [[-6.493,-17.842],[-6.326,-21.252]])fern(q.sub(...pos),l)
  // Original upright piano in the west seating alcove.
  const p=q.sub(-6.601,-19.638,-pi/2)
  p.box(0,.672,0,1.587,1.299,.516,walnut,M.PLANK)
  p.box(0,1.356,0,1.652,.076,.564,rail,M.PLANK)
  p.box(0,.725,.229,1.547,.076,.311,rail,M.PLANK)
  for(let i=0;i<51;i++){
   let x=(i-25)*.027
   p.box(x,.773,.312,.026,.036,.141,ivory,M.GLAZE)
   if(i%7!==2&&i%7!==6)p.box(x+.013,.801,.28,.012,.024,.079,0x241912,M.METAL)
  }
  bouquet(p.sub(0,0,0,1.39),l,.765,9)
 }
}
