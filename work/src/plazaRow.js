// University, south side from Lytton Plaza to Ramona. Widths of the five
// frontages follow the commercial parcels. Window layouts are estimates.
import {Frame,edge} from './mesh.js'
import {pi,TAU,M,sin,cos,min,max,atan2,hypot,tint,rng,round,hex} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {silver,iron,bronze,paper,blade,course,barnLamp,reveal,shell,pane,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'

export const plazaRow={51652:salon,59636:chicken,59635:doubleStore}
const edgeFrame=(b,p,i)=>{
 let {cx,cz,a,w}=edge(p,i)
 return [new Frame(b,cx,cz,a),w]
}
const offWhite=0xe6e4df,blueGrey=0x9caab2,umber=0x553e34
function salonFlag(f,x,l){
 let v=f.sub(x,0)
 for(let y of [2.912,5.692]){
  v.box(0,y,.052,.16,.256,.135,silver,M.METAL)
  v.pipe([0,y,.036],[0,y,1.077],.026,silver,M.METAL)
 }
 v.box(0,4.302,.572,.048,2.744,.918,0x313339,M.FABRIC)
 const label=pic('salon-flag',108,298,(g,w,h)=>{
  for(let j=0;j<4;j++)textFit(g,'JUUT'[j],w/2,36+57*j,w*.474,48,'Sans',455,'#f1f0ea',0)
  g.fillStyle='#b3aea6';g.fillRect(13,244,82,1.2)
  textFit(g,'AVEDA',w/2,266,83,21,'Sans',409,'#e3e3e3',5)
 })
 for(let s of [-1,1])sign(v.sub(0,.572,s*pi/2),0,4.298,.025,.914,2.72,label,paper)
}
// Build separate shelving, product groups and illuminated advertising rails.
// Group inventory into progressively simpler silhouettes further up the street.
function cosmetics(f,w,l,seed){
 const R=rng(seed),groups=[0x708a6a,0x704944,0xe6e3d9,0xac8261,0x527274,0x694e74,0x324650]
 f.box(0,1.359,0,w,2.4,.139,0xede5d9,M.STUCCO)
 f.box(0,.401,.147,w+.025,.436,.438,paper,M.METAL)
 for(let k=0;k<4;k++){
  let y=.637+k*.407
  f.box(0,y,.147,w,.044,.379,paper,M.METAL)
  let c=R.pick(groups)
  if(l<2){
   f.box(0,y+.135,.228,w*.81,.237,.11,c)
   continue
  }
  f.box(0,y+.338,.207,w-.046,.017,.021,0xffebd9,M.GLOW)
  let count=Math.floor(w/.119)
  let h=.221
  for(let j=0;j<count;j++){
   if(j%4===0){c=R.pick(groups);h=R.b(.143,.246)}
   if((j+1)%4===0&&R()<.636)continue
   let x=w*((j+.5)/count-.5)
   if(k===1&&j%4===0){f.box(x,y+.11,.233,.098,.175,.092,c);continue}
   f.pole(x,.207,y+.019,h,.043,c,M.METAL,.036,6)
   f.pole(x,.207,y+.019+h,.037,.028,j%2?iron:silver,M.METAL,.028,5)
   f.front(x,y+h*.56,.251,.047,.037,paper,M.MATTE)
  }
 }
 f.front(0,2.389,.096,w,.205,0xffe7ca,M.GLOW)
 sign(f,0,2.389,.105,w*.63,.139,'AVEDA',iron,'Sans',546,9)
}
function salonChair(f,l){
 f.pole(0,0,.16,.048,.376,iron,M.METAL,.34,14)
 f.pole(0,0,.198,.38,.079,silver,M.CHROME)
 f.box(0,.672,0,.641,.195,.591,0x28272a,M.FABRIC)
 f.box(0,.91,-.306,.624,.523,.142,0x292728,M.FABRIC)
 if(l<2)return
 f.ball(0,1.174,-.308,.314,0x27252a,M.FABRIC,.105,.086)
 for(let s of [-1,1]){
  f.box(s*.315,.84,.041,.048,.246,.399,iron,M.METAL)
  f.box(s*.315,.975,.053,.081,.064,.468,0x202124,M.FABRIC)
  f.pipe([s*.201,.579,.144],[s*.201,.351,.54],.019,silver,M.CHROME)
 }
 f.box(0,.351,.553,.474,.024,.208,silver,M.CHROME)
}
function salon(b,r,l){
 let p=r[4],h=r[2]
 shell(b,r,l,offWhite,M.STUCCO,'SE')
 let [a,w]=edgeFrame(b,p,0),[v,k]=edgeFrame(b,p,3),[corner,t]=edgeFrame(b,p,4)
 // The inset chamfer has a tall blue-grey sign field over an offset door.
 let top=h+.306,mark=corner.sub(0,.036)
 mark.box(0,(top+3.275)/2,-.123,t,top-3.275,.302,blueGrey,M.STUCCO)
 mark.box(0,top-.047,.014,t+.09,.062,.19,bronze,M.METAL)
 for(let s of [-1,1])mark.box(s*(t/2-.151),top*.5,.006,.317,top,.266,offWhite,M.STUCCO)
 mark.box(0,3.342,.026,t-.591,.13,.146,umber,M.METAL)
 // Raised lettering with the hooked outer strokes visible from the crossing.
 let logo=pic('juut-upright',244,92,(g,w,h)=>{
  g.strokeStyle='#fff';g.lineWidth=11;g.lineJoin='round';g.lineCap='butt'
  g.beginPath();g.moveTo(7,10);g.lineTo(30,10);g.lineTo(30,64);g.quadraticCurveTo(30,77,12,83)
  for(let x of [56,123]){
   g.moveTo(x,4);g.lineTo(x,53);g.bezierCurveTo(x,83,x+42,83,x+42,53);g.lineTo(x+42,4)
  }
  g.moveTo(180,10);g.lineTo(236,10);g.moveTo(208,10);g.lineTo(208,55);g.quadraticCurveTo(208,72,226,72);g.stroke()
 })
 sign(mark,.014,4.894,.039,2.471,.937,logo,0x47504f)
 sign(mark,0,4.939,.093,2.471,.937,logo,0xf5f4ec,'Sans',400,0,true)
 sign(mark,0,4.23,.071,1.576,.222,'SALONSPA',paper,'Sans',457,9,true)
 let wid=t-.632
 if(l){
  glazing(corner,-.583,wid-1.166,.182,3.27,2,silver,l,0,0,.036)
  entry(corner,(wid-1.166)/2,0,1.166,3.27,silver,l,'240',false)
 }else pane(corner,0,wid,.182,3.27,3,silver,56,0)
 function skin(f,W,dir,windows){
  // A continuous plaster parapet drops off beyond the corner pilaster.
  const x=dir*(W/2-.343)
  f.box(0,(h+3.254)/2,-.12,W,h-3.254,.249,offWhite,M.STUCCO)
  f.box(0,h-.012,-.019,W+.005,.118,.226,umber,M.METAL)
  f.box(x,top/2,-.006,.694,top,.354,offWhite,M.STUCCO)
  f.box(x,top,.004,.713,.061,.377,umber,M.METAL)
  salonFlag(f,x-dir*.041,l)
  for(let [left,right,type]of windows){
   let mid=(left+right)/2,B=right-left
   let q=f.sub(dir*(W/2-mid),0)
   q.box(0,.3,-.049,B,.558,.209,offWhite,M.STUCCO)
   q.box(0,3.692,.036,B,.367,.327,0xdcd7c9,M.STUCCO)
   course(q,0,3.837,.041,B,umber,[[.058,.072,.246],[.019,.038,.203,.833]],M.METAL)
   let n=round(B/1.444)
   if(type===2){
    q.box(0,1.921,-.075,B,3.519,.162,offWhite,M.STUCCO)
    if(l){
     q.box(0,1.342,.011,1.135,2.38,.064,0x858680,M.METAL)
     q.box(.421,1.217,.089,.039,.507,.068,silver,M.METAL)
     q.box(0,2.664,.143,1.416,.079,.424,umber,M.METAL)
    }
   }else if(l&&type===0)glazing(q,0,B-.053,.551,3.209,n,silver,l,-.032,0,.035,.357)
   else{
    q.front(0,1.893,-.094,B,2.779,0x524438)
    pane(q,0,B-.075,.55,3.207,n,silver,41,l,-.024,0,.041,0x969496)
   }
   q.box(0,.526,.026,B+.044,.133,.28,umber,M.PLANK)
   q.box(0,3.292,.046,B+.041,.117,.278,umber,M.PLANK)
   for(let s of [-1,1])q.box(s*B/2,1.946,.003,.167,3.867,.265,offWhite,M.STUCCO)
  }
 }
 skin(a,w,-1,[[.615,w-.039,0]])
 skin(v,k,1,[[.634,6.282,0],[6.282,10.968,1],[10.968,16.288,1],[16.288,21.424,1],[21.424,k,2]])
 if(!l)return
 // A shared L-shaped room behind both windows. Product wall, check-in desk,
 // black hydraulic styling chairs, blonde floor and pendant above the island.
 let f=new Frame(b,70.904,11.47,pi)
 b.poly([p],.163,0xc19668,M.PLANK)
 b.poly([[73.57,11.54,65.61,11.54,65.61,41.84,76.19,41.84,76.19,14.23]],3.644,0xf4eee8,M.STUCCO)
 f.front(0,1.907,-10.997,10.731,3.514,offWhite,M.STUCCO)
 f.sub(-5.197,-9.966,-pi/2).front(0,1.892,0,2.158,3.509,0xebe9e3,M.STUCCO)
 for(let j=-1;j<=1;j++)cosmetics(f.sub(j*2.14,-10.873),2.116,l,62+j)
 cosmetics(f.sub(4.841,-3.96,pi/2),2.616,l,51)
 cosmetics(f.sub(3.622,-.795,-.081),1.88,l,55)
 cosmetics(f.sub(-3.79,-7.689,pi/2),2.121,l,704)
 counter(f.sub(-1.477,-6.362),3.385,1.291,.761,0x29282b,0xeadbc7)
 tablet(f,-.78,-6.129,1.314,l)
 f.box(-1.456,.937,-5.977,3.177,.036,.045,0xffe8cc,M.GLOW)
 for(let j=0;j<3;j++){
  let z=-3.09-j*2.408
  f.box(4.34,1.817,z,.201,3.218,1.726,bronze)
  f.sub(4.207,z,pi/2).front(0,1.898,0,1.461,2.242,0x7e8381,M.GLASS)
  for(let s of [-1,1])f.box(4.2,1.943,z+s*.761,.056,2.468,.049,0xffe5cd,M.GLOW)
  salonChair(f.sub(3.045,z,-pi/2),l)
 }
 counter(f.sub(.209,-3.247),1.36,.746,.85,paper,0x30292b,M.METAL)
 if(l===2)for(let j=0;j<9;j++){
  f.pole(-.306+j*.12,-3.114,.768,.211,.043,[0x654b44,0xded6b6,0x567264][j%3],M.METAL,.039,6)
  f.pole(-.306+j*.12,-3.114,.979,.031,.023,iron,M.METAL)
 }
 for(let j=0;j<4;j++)tracklights(f,j?0:.617,-1.529-j*2.75,3.579,j?8.72:7.469,7,l,paper)
 for(let j=-1;j<=1;j++){
  let x=.189+j*.443,t=2.791+.148*j
  f.pole(x,-3.232,t,3.65-t,.009,silver,M.METAL)
  f.ball(x,t,-3.232,.188,0xffe5cd,M.GLOW)
 }
 for(let j=0;j<3;j++){
  let a=f.sub(-2.461+j*.628,-9.12)
  a.box(0,.623,0,.53,.076,.46,iron,M.FABRIC)
  a.box(0,.836,-.196,.529,.458,.034,iron,M.FABRIC)
  for(let s of [-1,1])for(let t of [-1,1])a.box(s*.225,.387,t*.202,.036,.442,.036,iron)
 }
}

// 220B. The narrow two-storey-height glazed bay and the unequal entrance
// position follow the former cafe opening. Fascia and fit-out are estimated.
const zingRed=0xa02222
function zingmark(){
 return pic('zing-round',183,183,(g,w,h)=>{
  g.save();g.translate(w/2,h/2)
  const disk=(r,c)=>{g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle=c;g.fill()}
  disk(91,'#9d2027');disk(87,'#fff5e6');disk(84,'#a92428')
  disk(57,'#fff2de');disk(54,'#9d2027');disk(51,'#fff3e6')
  let s='ZINGSTER’S'
  for(let i=0;i<s.length;i++){
   g.save();g.rotate((i-4.5)*.213);textFit(g,s[i],0,-70,14,17,'Sans',900,'#fff4e9');g.restore()
  }
  textFit(g,'Cluckin’ Good',0,65,78,17,'Script',400,'#ffeede')
  textFit(g,'Z',0,-1,64,66,'Sans',970,'#a91e28')
  g.beginPath();g.moveTo(0,14);g.bezierCurveTo(-12,-5,1,-9,13,-9);g.lineTo(8,-14)
  for(let i=0;i<3;i++){g.lineTo(0-8*i,-25);g.lineTo(1-8*i,-18)}
  g.bezierCurveTo(-24,-11,-19,4,0,14);g.fillStyle='#fff6e5';g.fill()
  g.restore()
 })
}
function burgerBoard(i){
 return pic('takeout'+i,163,113,(g,w,h)=>{
  g.fillStyle=i===1?'#99201e':'#fff2df';g.fillRect(0,0,w,h)
  let c=i===1?'#fff5e1':'#901f22'
  textFit(g,['HOT CHICKEN','SMASH BURGERS','FRIES & SIDES'][i],w/2,17,145,16,'Narrow',745,c,1)
  g.fillStyle=c;let r=rng(i+24)
  for(let j=0;j<5;j++){
   let y=32+15*j
   g.fillRect(11,y,r.b(38,90),3.7);g.fillRect(127,y,23,4);g.fillRect(11,y+6,r.b(65,101),1.5)
  }
 })
}
function chicken(b,r,l){
 let h=r[2],c=0xb65639,t=0x2e2c2b,W=7.62
 let f=new Frame(b,46.51,11.47,pi)
 shell(b,r,l,c,M.STUCCO,'S')
 f.box(0,(h+5.083)/2,-.096,W,h-5.083,.213,c,M.STUCCO)
 f.box(0,h+.014,-.052,W,.088,.241,bronze,M.METAL)
 for(let s of [-1,1]){
  let x=s*3.416
  f.box(x,2.653,-.06,.794,5.323,.167,c,M.STUCCO)
  f.box(x,.493,-.016,.81,.937,.202,tint(c,.781),M.STUCCO)
  f.box(x,3.76,.066,.141,.241,.159,iron,M.METAL)
  f.ball(x,3.698,.163,.081,0xffe2af,M.GLOW)
 }
 f.box(0,4.97,.02,6.209,.292,.208,t,M.METAL)
 f.box(0,2.617,.015,6.091,.159,.204,t,M.METAL)
 f.box(0,4.422,.085,4.667,.814,.198,0x222120,M.METAL)
 sign(f,.333,4.428,.191,3.732,.596,'ZINGSTER’S',paper,'Sans',954,-1,true,true)
 f.front(-1.826,4.42,.198,.936,.936,0xffffff,M.LIT,zingmark())
 blade(f,-3.356,3.214,.124,1.074,.799,.799,zingRed,zingmark(),paper,l,'Sans',true,true)
 if(!l){f.front(0,2.521,-.015,6.12,4.736,0x725853,M.GLASS);return}
 glazing(f,0,6.029,2.656,4.947,4,t,l,-.028,0,.077,.535)
 // Pair of glass doors on the left, high fixed lights above.
 entry(f,-1.375,-.033,1.946,2.612,t,l,'',true,2.445,.159)
 sign(f,-1.381,2.822,.034,.951,.233,'220 B',paper,'Sans',674,6)
 for(let [x,w,n]of [[-2.686,.66,1],[1.303,3.417,3]]){
  glazing(f,x,w,.473,2.588,n,t,l,-.028,0,.064,.546)
  f.box(x,.276,-.042,w,.459,.158,t,M.METAL)
 }
 sign(f,1.261,2.312,.048,3.187,.113,'HOT CHICKEN    •    SMASH BURGERS',paper,'Narrow',550,0)
 if(l===2){
  f.disk(-2.688,1.904,.055,.237,.143,0x272830,M.GLASS)
  sign(f,-2.688,1.897,.06,.387,.173,'OPEN',0xff5443,'Narrow',630,6,true)
  f.front(2.427,1.464,.034,.604,.604,0xffffff,M.SIGN,zingmark())
  smallPrint(f,-3.399,.032,.533,.765,1.503,'220 B',t,[0xffe9d4,0x9d2123],l)
 }
 room(f,6.933,5.133,12.74,0xe6dcca,0x8d8175,0x333235)
 for(let d of [-1,1]){
  let v=f.sub(d*3.421,-6.428,d*pi/2)
  v.box(0,.734,.051,12.617,1.221,.057,zingRed,M.STUCCO)
  v.box(0,1.332,.084,12.706,.066,.069,t)
  v.box(0,2.855,.003,12.521,.166,.077,zingRed)
  if(l===2)for(let i=0;i<45;i++)for(let j=0;j<2;j++)v.front((i-22)*.267,.885+.267*j,.081,.268,.267,(i+j)%2?paper:t)
 }
 f.front(0,3.713,-12.422,6.893,2.296,zingRed,M.STUCCO)
 counter(f.sub(0,-9.378),5.314,1.224,.932,zingRed,paper,M.METAL)
 tablet(f,1.057,-9.334,1.246,l)
 for(let i=-1;i<=1;i++){
  let x=i*1.833
  f.box(x,2.863,-10.767,1.758,1.258,.133,t,M.METAL)
  f.front(x,2.863,-10.697,1.666,1.156,0xffffff,M.LIT,burgerBoard(i+1))
  f.pipe([x,3.251,-10.829],[x,5.14,-10.829],.035,t)
 }
 f.front(0,.75,-8.901,.79,.79,0xffffff,M.SIGN,zingmark())
 for(let i=0;i<4;i++)tracklights(f,0,-1.073-i*2.661,4.948,6.277,5,l)
 // Side banquette. Stainless stool rail along University.
 for(let j=0;j<4;j++){
  let z=-1.574-j*1.878
  f.box(2.322,.933,z,1.168,.085,.822,0xbc875e,M.PLANK)
  f.pole(2.322,z,.158,.742,.052,t,M.METAL)
  f.box(2.97,.412,z,.524,.49,1.81,zingRed,M.FABRIC)
  f.box(3.228,.871,z,.141,.644,1.799,zingRed,M.FABRIC)
  f.pole(1.566,z,.158,.395,.044,silver,M.CHROME)
  f.pole(1.566,z,.552,.081,.222,t,M.FABRIC,.215,12)
  f.pole(2.242,z,2.753,2.373,.013,t)
  f.pole(2.242,z,2.463,.294,.275,zingRed,M.METAL,.086,12)
  f.ball(2.242,2.47,z,.148,0xffe1b5,M.GLOW,.087,.148)
 }
 f.box(.826,3.42,-3.054,2.517,.614,.086,0x373231)
 sign(f,.826,3.42,-3.007,2.316,.314,'Cluckin’ Good',0xffc8a7,'Script',400,1,true)
 for(let x of [-.191,1.779])f.pole(x,-3.055,3.691,1.453,.011,iron)
}

const red=0xca181c,graphite=0x30302d
// Phone screens and cards share a colour scheme across each demonstration
// table, with the actual screens lifted away from the display plinths.
function displayPhone(f,x,z,y,j,l){
 let v=f.sub(x,z),c=[0x28657a,0xd77c49,0x754e88,0x5c82ac][j%4]
 v.box(0,y+.038,0,.071,.072,.066,silver,M.METAL)
 v.box(0,y+.12,0,.087,.174,.019,j%2?silver:graphite,M.METAL)
 v.front(0,y+.121,.012,.074,.155,c,M.GLOW)
 if(l===2){
  v.disk(-.009,y+.106,.014,.022,.029,tint(c,1.34),M.GLOW,9)
  v.front(0,y+.153,.017,.029,.006,paper,M.GLOW)
  v.box(.103,y+.031,.039,.086,.056,.018,paper)
  v.pipe([0,y+.063,-.013],[.08,y+.007,-.098],.004,paper)
 }
}
function wireless(f,l){
 let c=graphite,ivory=0xedece6
 f.box(0,4.434,-.044,7.5,1.748,.148,ivory,M.STUCCO)
 const label=pic('red-mobile',407,98,(g,w,h)=>{
  textFit(g,'verizon',201,52,394,83,'Sans',900,'#d61717',-6)
 })
 sign(f,0,4.483,.065,3.362,.854,label,0x975455)
 sign(f,-.024,4.531,.15,3.362,.854,label,paper,'Sans',650,0,true)
 f.box(0,3.68,.049,7.373,.121,.149,graphite,M.METAL)
 if(!l){
  f.front(0,1.883,-.054,7.203,3.576,0x808889,M.GLASS);return
 }
 for(let d of [-1,1]){
  glazing(f,d*2.269,2.512,.325,3.627,2,c,l,-.063,2.568,.063,.51)
  f.box(d*3.557,1.968,-.042,.124,3.429,.198,c,M.METAL)
  f.box(d*2.299,.183,-.068,2.521,.351,.182,c,M.METAL)
 }
 entry(f,0,-.065,1.99,3.635,c,l,'222',true,2.535)
 room(f,7.182,3.731,12.518,ivory,0xae9f89,0xf0e9e2)
 for(let i=0;i<4;i++){
  const q=f.sub(i%2?1.92:-1.92,-1.629-3.232*Math.floor(i/2))
  counter(q,1.927,1.174,1.139,ivory,0xcaaf8b)
  q.box(0,.291,.551,1.898,.117,.048,red)
  for(let j=0;j<4;j++)displayPhone(q,-.787+j*.457,.342,1.198,j+i,l)
  tablet(q,-.606,-.276,1.193,l,2)
  q.box(.506,1.383,-.364,.267,.384,.079,jacket[i*2],M.MATTE)
 }
 for(let i=0;i<5;i++)tracklights(f,0,-.961-i*2.5,3.61,6.889,6,l,paper)
 for(let d of [-1,1]){
  let v=f.sub(d*3.468,-6.315,d*pi/2)
  v.box(0,2.791,.014,12.374,.289,.149,red)
  v.box(0,.534,.066,12.387,.704,.342,0xb39272,M.PLANK)
  for(let j=-3;j<=3;j++){
   let q=v.sub(j*1.668,.114)
   q.box(0,1.76,0,1.556,1.685,.074,0xf0ece4)
   q.box(0,2.458,.074,1.389,.029,.024,paper,M.GLOW)
   for(let k=0;k<3;k++){
    let y=1.011+k*.49
    q.box(0,y,.137,1.442,.034,.201,ivory,M.METAL)
    if(l===2)for(let i=-2;i<=2;i++){
     q.box(i*.257,y+.179,.115,.158,.287,.047,0xc6c0b7)
     q.front(i*.257,y+.189,.141,.104,.167,jacket[(i+17+k+j)%9])
    }
   }
  }
 }
 f.front(0,2.003,-12.464,7.115,3.441,red,M.STUCCO)
 sign(f,0,2.463,-12.42,4.038,1.208,'verizon',paper,'Sans',902,-4,true)
 counter(f.sub(.058,-10.371),4.71,1.263,.764,ivory,paper,M.METAL)
 tablet(f,.622,-10.243,1.286,l)
 const q=f.sub(-2.487,-.739)
 q.box(0,1.68,0,1.476,2.346,.096,iron,M.METAL)
 for(let x of [-.453,.453])q.pole(x,0,.153,.602,.037,iron)
 q.front(0,1.68,.05,1.409,2.273,0xc50f18,M.GLOW)
 sign(q,0,2.423,.058,1.251,.258,'Unlimited.',paper,'Sans',820,-3,true)
 sign(q,0,2.136,.059,1.098,.155,'5G ULTRA WIDEBAND',paper,'Narrow',612,1,true)
 for(let [x,y,k]of [[-.19,1.401,0xc1abd6],[.215,1.274,0x373333]]){
  q.front(x,y,.061+(x>0?.003:0),.531,1.018,k)
  for(let i=0;i<2;i++)q.disk(x-.167,y+.403-i*.156,.065,.061,.061,0x18191d,M.GLASS)
 }
 sign(q,0,.638,.069,.674,.193,'verizon',paper,'Sans',870,-3,true)
}

const jacket=[0x97362e,0xbe7127,0xc29a4e,0x747440,0x2c594e,0x267579,0x293d57,0x8b5868,0x403739]
function pack(f,c,l,close=false){
 let seam=tint(c,.737)
 if(l<2){
  f.box(0,.202,0,.304,.404,.172,c,M.FABRIC)
  f.disk(0,.283,.088,.042,.043,paper,M.MATTE,7)
  return
 }
 f.box(0,.187,0,.296,.371,.164,c,M.FABRIC)
 f.box(0,.376,0,.25,.027,.152,c,M.FABRIC)
 f.box(0,.108,.102,.231,.149,.069,tint(c,1.07),M.FABRIC)
 f.box(0,.153,.139,.242,.022,.018,seam,M.FABRIC)
 for(let s of [-1,1]){
  f.box(s*.146,.128,0,.041,.205,.144,seam,M.FABRIC)
  f.pipe([s*.073,.339,0],[s*.059,.452,.014],.013,seam,M.FABRIC,.012,5)
  if(close){
   f.box(s*.139,.207,.082,.012,.287,.011,seam,M.FABRIC)
   f.box(s*.081,.166,-.104,.042,.319,.024,seam,M.FABRIC)
   f.box(s*.108,.133,.151,.015,.052,.012,silver,M.METAL)
  }
 }
 f.box(0,.447,.012,.117,.027,.023,seam,M.FABRIC)
 f.disk(0,.27,.086,.046,.046,paper,M.MATTE,10)
 f.disk(0,.273,.088,.031,.03,0xb42a23,M.MATTE,9)
}
function packWall(f,l,n,m,offset=0){
 let w=.448*n+.17
 f.box(0,1.487,0,w,2.65,.134,0xb79878,M.PLANK)
 for(let j=0;j<m;j++){
  let y=.29+j*.614
  f.box(0,y,.163,w,.043,.376,0xd2b288,M.PLANK)
  f.box(0,y+.528,.193,w-.081,.021,.018,0xffdeb9,M.GLOW)
  for(let i=0;i<n;i++)pack(f.sub((i-(n-1)/2)*.448,.232,0,y+.021),jacket[(j*2+i+offset)%9],l)
 }
 f.box(0,2.793,.169,w+.047,.092,.43,0x896542,M.PLANK)
 for(let s of [-1,1])f.box(s*(w-.048)/2,1.501,.117,.062,2.64,.302,0xc6a582,M.PLANK)
}
// Hanging outdoor gear, modelled from the shoulders to the cuffs. Narrow
// racks at the back use the same colour inventory as the packs in front.
function coat(f,c,l){
 const cuff=tint(c,.773)
 f.box(0,1.243,0,.433,.635,.148,c,M.FABRIC)
 f.ball(0,1.539,0,.249,c,M.FABRIC,.107,.089)
 f.pole(0,0,1.568,.132,.114,cuff,M.FABRIC,.119)
 f.box(0,1.292,.084,.019,.72,.019,0x302c2a,M.METAL)
 f.pipe([0,1.668,0],[0,1.766,.005],.009,silver,M.METAL)
 for(let s of [-1,1]){
  f.pipe([s*.212,1.516,0],[s*.289,.939,.027],.093,c,M.FABRIC,.067,7)
  f.pipe([s*.286,1.001,.022],[s*.288,.928,.025],.071,cuff,M.FABRIC,.064,7)
  if(l===2)f.beam([s*.091,1.064,.083],[s*.174,1.176,.083],.019,.011,cuff,M.FABRIC)
 }
 f.front(.111,1.461,.078,.059,.054,0xcb9059)
}
function rollingHills(){
 return pic('hills',440,260,(g,w,h)=>{
  g.fillStyle='#99bdc4';g.fillRect(0,0,w,h)
  g.fillStyle='#f2d393';g.beginPath();g.arc(305,64,41,0,TAU);g.fill()
  let r=rng(420)
  for(let j=0;j<5;j++){
   g.fillStyle=['#737d77','#929064','#d4a151','#bc7440','#4a5744'][j]
   g.beginPath();g.moveTo(0,h)
   const line=x=>88+j*36+20*sin(3*j+x*.022)+11*cos(x*.041+7*j)
   for(let x=0;x<=w;x+=4)g.lineTo(x,line(x)+r.b(-1,1))
   g.lineTo(w,h);g.closePath();g.fill()
   if(j===2||j===3)for(let k=0;k<9;k++){
    let x=r()*w,y=line(x)+10+k*1.788,s=4+r()*6
    g.fillStyle='#3e5540';g.fillRect(x-2,y-s*1.362,3.8,s*1.56)
    for(let i=0;i<6;i++){
     g.beginPath();g.arc(x+r.b(-s,s),y-s*1.764+r.b(-s*.54,s*.54),s*.772,0,TAU);g.fill()
    }
   }
  }
 })
}
function outdoors(f,l){
 const oak=0xb88754,cream=0xeeeae0,steel=0x292b2b
 f.box(0,4.351,-.088,7.532,1.889,.278,cream,M.STUCCO)
 // Red round insignia and condensed outdoor-goods lettering.
 let emblem=pic('fox',140,140,(g,w,h)=>{
  g.fillStyle='#cc2931';g.beginPath();g.arc(70,70,67,0,TAU);g.fill()
  g.beginPath();g.moveTo(23,77);g.quadraticCurveTo(14,14,84,16);g.bezierCurveTo(134,21,141,101,82,120)
  g.bezierCurveTo(52,129,41,114,52,89);g.lineTo(64,91);g.bezierCurveTo(57,132,119,84,86,62)
  g.lineTo(69,43);g.lineTo(68,62);g.lineTo(61,61);g.lineTo(43,46);g.lineTo(46,64);g.quadraticCurveTo(38,78,23,77)
  g.fillStyle='#fff5eb';g.fill();g.fillStyle='#cd252c';g.beginPath();g.arc(62,76,5,0,TAU);g.fill()
 })
 f.disk(-2.078,4.35,.063,.515,.515,0x65463a,M.METAL,24)
 f.front(-2.079,4.378,.139,1.036,1.036,0xffffff,M.LIT,emblem)
 for(let j=0;j<2;j++)sign(f,.593+j*.008,4.334+j*.051,.076+j*.069,4.018,.632,'FJÄLLRÄVEN',j?red:0x744236,'Narrow',808,1,!!j,true)
 for(let j of [-1,0,1])barnLamp(f,1.839*j,5.071,.058,l,steel)
 f.box(0,3.454,.026,7.137,.18,.198,oak,M.PLANK)
 for(let d of [-1,1])f.box(d*3.491,1.762,.017,.184,3.5,.158,oak,M.PLANK)
 if(!l){f.front(0,1.815,-.063,6.904,3.439,0x564330,M.GLASS);return}
 for(let d of [-1,1]){
  glazing(f,d*2.224,2.371,.47,3.382,1,steel,l,-.082,0,.06,.447)
  f.box(d*2.224,.258,-.013,2.416,.446,.241,oak,M.PLANK)
  f.box(d*2.224,.451,.047,2.435,.084,.194,0x62482e,M.PLANK)
  f.box(d*1.053,1.857,-.219,.126,3.123,.518,oak,M.PLANK)
 }
 f.box(0,3.356,-.243,2.33,.118,.529,oak,M.PLANK)
 entry(f,0,-.401,2.014,3.331,steel,l,'230',true,2.544,.161,true)
 room(f,7.171,3.587,14.778,0xceac87,0x9f7554,0x5a4e48)
 f.flat(0,.169,-.187,2.108,.504,0x3e3934,M.FABRIC)
 for(let i=0;i<5;i++)tracklights(f,0,-.836-i*2.695,3.541,6.853,5,l)
 packWall(f.sub(-3.302,-5.31,-pi/2),l,9,4,2)
 packWall(f.sub(.161,-14.648),1,13,4)
 for(let j=0;j<2;j++){
  let v=f.sub(3.297,-4.132-j*4.364,pi/2)
  v.box(0,1.747,.324,3.661,.037,.041,steel,M.METAL)
  for(let i=0;i<8;i++)coat(v.sub((i-3.5)*.409,.32,.934),jacket[(i+2*j)%9],l)
  v.box(0,2.067,.162,3.84,.083,.464,oak,M.PLANK)
  for(let k=0;k<6;k++)pack(v.sub((k-2.5)*.572,.146,0,2.111),jacket[(k+4*j)%9],1)
 }
 f.front(-2.234,1.758,-1.382,2.197,2.559,0xf0e3d4,M.POSTER,rollingHills())
 sign(f,-2.234,2.739,-1.368,1.972,.204,'CALIFORNIA',0xfff3dc,'Narrow',730,12)
 f.box(-2.19,.411,-.741,2.146,.491,.815,0xc1a07d,M.PLANK)
 f.box(-2.511,.768,-.828,.981,.284,.481,oak,M.PLANK)
 for(let j=0;j<4;j++)pack(f.sub(-2.822+j*.421,-.791,j*.102,j<2?.914:.661),jacket[(j+1)%9],l,true)
 f.box(2.192,.34,-.791,2.106,.333,1.047,oak,M.PLANK)
 for(let i=0;i<2;i++){
  let q=f.sub(1.744+.783*i,-.783,i?.419:-.179,.269-i*.128)
  q.pole(0,0,.239,1.256,.028,silver,M.METAL)
  coat(q,i?0x244c58:0xb97831,l)
  q.ball(0,1.766,0,.107,0xc0a684,M.PLANK,.119,.087)
  q.pole(0,.042,1.841,.068,.162,i?0x9f6738:0x3e4c49,M.FABRIC,.121,12)
 }
 f.front(2.917,1.276,-.042,.357,.357,0xffffff,M.SIGN,emblem)
 for(let i=0;i<2;i++){
  let q=f.sub(-.319,-4.638-i*3.117)
  counter(q,2.42,1.023,1.011,oak,0xdac09a)
  for(let j=-2;j<=2;j++)for(let a=0;a<2;a++)q.box(j*.442,1.093+a*.103,.12,.396,.106,.427,jacket[(i*4+j+4)%9],M.FABRIC)
 }
}
function doubleStore(b,r,l){
 let f=new Frame(b,57.94,11.47,pi),c=0xd8cdb7,W=15.24,h=r[2]
 shell(b,r,l,c,M.STUCCO,'S')
 f.box(0,(h+5.167)/2,-.071,W,h-5.167,.154,c,M.STUCCO)
 for(let i of [-1,0,1]){
  let w=i===0?.482:.249,x=i*(W/2-.123)
  f.box(x,2.987,-.047,w,5.978,.285,c,M.STUCCO)
  f.box(x,.361,.012,w+.043,.721,.344,0x928877,M.STONE)
 }
 course(f,0,h,.001,W,c,[[-1.024,.102,.123,.814],[-.219,.052,.095,.857],[-.138,.132,.172],[-.038,.102,.286,1.152],[.036,.051,.289,.829]],M.STUCCO)
 wireless(f.sub(3.81,0),l)
 outdoors(f.sub(-3.81,0),l)
}
