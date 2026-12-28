// Shingle-sided gambrel on Ramona, just south of Lincoln. The first
// shed runs nearly the width of the house. The later dormer above it
// is shorter, set much farther back and has two pairs of lights.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {sash} from './carpentry.js'
import {sign} from './atlas.js'
import {sconce,downspout} from './woodwork.js'
import {shell,cedarFence,clipped} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {bush,greens,gardenTree,tuft} from './garden.js'
import {agave,strapLeaves} from './straps.js'

const smoke=0x46423a,brown=0x684e40,roof=0x624f45,lead=0x4f4b47,shadow=0x292724
const gold=0xf3bc23,brass=0xa57a43,white=0xf3eee3,fawn=0xe3dece,porcelain=0xe9daba
const pale=0xaaa497,clay=0xb97351,red=0x9c5039,whitewash=0xd3c9b7,glint=0x8b999b
const spread=880.041,threshold=.973
const paint=(q,x,y,z,w,h,d,c=white)=>q.box(x,y,z,w,h,d,c,M.PLANK)

export const gambrelHomes={50661:gambrel,50659:laneWing}
export function gambrelYard(d){
 if(!d.shrub)return
 const keep=[]
 for(let i=0;i<d.shrub.length;i+=3){
  const x=d.shrub[i]/8,z=d.shrub[i+1]/8
  if(x>92.9&&x<124.88&&z>867.811&&z<894.49)continue
  keep.push(...d.shrub.slice(i,i+3))
 }
 d.shrub=keep
}

function lantern(q,x,y,z,l){
 if(!l)return
 const f=q.sub(x,z,0,y)
 const metal=0x705335
 f.box(0,0,.011,.117,.167,.082,metal,M.METAL)
 f.pole(0,.139,-.102,.206,.084,0xffe6b2,M.GLOW,.103,8)
 f.pole(0,.139,.091,.072,.148,metal,M.METAL,.041,8)
 f.pole(0,.139,-.14,.037,.063,metal,M.METAL,.099,8)
 if(l===2)for(let s of [-1,1])f.box(s*.063,0,.197,.014,.203,.017,metal,M.METAL)
}
function sashBand(q,x,y,w,h,n,l,lights){
 // Divided upper sash, plain lower sash, continuous white stool.
 sash(q,x,y,.026,w,h,n,white,l,lights,glint,false)
 paint(q,x,y-h*.5-.077,.124,w+.21,.078,.188)
 if(!l)return
 paint(q,x,y+h*.5+.068,.071,w+.152,.057,.139,fawn)
 paint(q,x,y-h*.5-.141,.064,w+.079,.054,.118,fawn)
}
function sunnyDoor(q,l){
 // The jamb and both leaded sidelights are recessed behind the
 // front wall. A narrow strip of the outside shingles wraps the reveal.
 const d=q.sub(0,-1.281,0,threshold)
 d.box(0,1.263,-.137,3.232,2.764,.325,smoke,M.SHAKE)
 paint(d,0,1.085,.097,1.101,2.168,.116,gold)
 for(let s of [-1,1]){
  d.front(s*.778,1.158,.048,.364,1.948,0x64635c,M.WINDOW,[0,0,1,1])
  paint(d,s*.58,1.107,.133,.071,2.233,.085,fawn)
  paint(d,s*.979,1.112,.121,.086,2.226,.159)
  if(!l)continue
  for(let i=0;i<9;i++)paint(d,s*.781,.183+i*.248,.107,.345,.027,.044,fawn)
  paint(d,s*.783,1.168,.092,.027,1.96,.041,fawn)
  paint(d,s*.939,1.176,.089,.04,2.019,.042,fawn)
 }
 paint(d,0,2.205,.128,2.141,.117,.163)
 paint(d,0,.042,.18,2.108,.073,.191,tint(lead,1.39))
 if(!l)return
 // A small brass knocker casts a separate shadow on the yellow panel.
 d.box(0,1.634,.178,.124,.137,.047,brass,M.METAL)
 d.ball(0,1.669,.214,.031,brass,M.METAL,.042,.028)
 for(let i=0;i<12;i++){
  const t=i*pi/6,u=t+pi/6
  d.pipe([.057*cos(t),1.572+.068*sin(t),.224],[.057*cos(u),1.572+.068*sin(u),.224],.009,brass,M.METAL,.009,5,false)
 }
 d.box(.444,1.012,.163,.085,.279,.026,0x604d30,M.METAL)
 d.pipe([.441,.937,.215],[.441,1.087,.218],.019,brass,M.METAL)
 d.ball(.444,1.118,.204,.042,brass,M.METAL)
 d.flat(.025,.018,.613,1.106,.538,0x665134,M.FABRIC)
 for(let s of [-1,1]){
  d.box(1.55*s,1.246,.633,.135,2.664,1.357,tint(smoke,1.063),M.SHAKE)
  paint(d,1.464*s,1.18,1.246,.093,2.391,.118,brown)
 }
 d.box(0,2.439,.773,3.028,.093,1.69,smoke,M.PLANK)
 d.pole(0,.714,2.208,.199,.084,0xffe2a6,M.GLOW,.074,9)
}
function landing(q,l){
 q.box(0,.483,.137,3.312,.907,2.95,red,M.BRICK)
 q.box(0,.936,.127,3.374,.074,2.934,clay,M.BRICKWALK)
 // Five broad red-brick risers, the outer courses on edge, and a
 // continuous path of the same brick back to the concrete walk.
 for(let i=0;i<5;i++){
  const top=threshold-.166*i,z=1.719+.312*i,width=3.38+i*.096
  q.box(0,top*.5-.009,z,width,top-.084,.311,red,M.BRICK)
  q.box(0,top-.038,z+.015,width+.046,.073,.327,tint(clay,i%2?.938:1),M.BRICKWALK)
  if(l===2){
   const count=Math.round(width/.119)
   for(let j=0;j<count;j++)
    q.box(width*((j+.5)/count-.5),top-.022,z+.131,width/count-.005,.056,.124,
     tint(clay,.892+(j*17+i*7)%19*.011),M.BRICK,49)
  }
 }
 const end=100.018-92.94
 q.flat(0,.122,(end+3.095)/2,3.767,end-3.095,0xb87052,M.BRICKWALK)
 if(!l)return
 for(let s of [-1,1]){
  q.box(1.837*s,1.079,.758,.51,1.79,1.656,smoke,M.SHAKE)
  paint(q,1.84*s,1.961,.754,.549,.077,1.715,fawn)
  paint(q,1.844*s,1.888,.771,.544,.044,1.674,lead)
  q.box(1.834*s,1.412,1.544,.574,1.113,.268,smoke,M.SHAKE)
  paint(q,1.834*s,1.975,1.544,.612,.093,.342,fawn)
  const v=q.sub(1.829*s,1.552)
  v.pole(0,0,2.023,.043,.146,porcelain,M.STONE,.132,10)
  v.pole(0,0,2.063,.119,.059,whitewash,M.STONE,.094,9)
  v.pole(0,0,2.181,.122,.104,porcelain,M.STONE,.182,12)
  v.pole(0,0,2.295,.034,.196,whitewash,M.STONE,.19,12)
  bush(v,0,2.311,.005,.188,.191,0x6f7c36,rng(339+s),l,s===1?0xf1d25b:0xf0ebe3)
  q.flat(s*1.844,.129,5.06,.118,4.03,tint(red,1.226),M.BRICK)
 }
}
function mainFace(q,l){
 // The north wall has only one broad sash, the south wall a pair.
 for(let s of [-1,1]){
  const u=q.sub(s*3.778,0)
  u.box(0,1.923,-.172,4.605,3.742,.346,smoke,M.SHAKE)
  u.box(0,.428,.057,4.632,.699,.177,tint(smoke,.799),M.SHAKE)
  coursing(u,4.581,.83,3.407,smoke,l)
  paint(u,0,1.565,.069,4.637,.077,.13,fawn)
  paint(u,s*2.249,2.419,.041,.122,1.683,.081,tint(smoke,1.14))
 }
 paint(q,0,3.303,.165,12.503,.211,.464,shadow)
 paint(q,0,3.194,.053,12.23,.07,.211,brown)
 sashBand(q,-3.812,2.298,1.342,1.383,1,l,4)
 sashBand(q,4.168,2.306,2.573,1.373,2,l,4)
 for(let x of [-5.584,-1.746,2.357])lantern(q,x,2.936,.021,l)
 sunnyDoor(q,l)
 landing(q,l)
 if(l===2){
  for(let [i,n] of [...'1115'].entries())sign(q,-1.632,2.67-i*.138,.049,.083,.125,n,porcelain,'Serif',650,0)
  q.box(-2.24,2.357,.093,.362,.188,.178,0x24272b,M.METAL)
  q.box(-2.24,2.455,.122,.393,.051,.204,0x494842,M.METAL)
 }
}
function upperRooms(b,f,l){
 const [first]=shell(b,'1115shed',l,smoke,shadow,brown,4.166,M.SHAKE,M.ROOF,null,(_,idx)=>idx===2)
 const [last,south,back,north]=shell(b,'1115attic',l,smoke,shadow,lead,6.527,M.SHAKE,M.ROOF,null)
 coursing(first,10.612,4.322,6.34,smoke,l)
 coursing(last,9.342,6.895,8.941,smoke,l)
 for(let s of [-1,1]){
  sashBand(first,s*4.165,5.124,1.277,1.212,1,l,4)
  sashBand(last,s*2.635,7.881,1.896,1.021,2,l,3)
  if(l)sashBand(back,s*2.503,7.989,1.713,1.056,2,l,2)
 }
 sashBand(first,.057,5.105,2.179,1.206,2,l,3)
 paint(first,0,4.412,.073,10.663,.087,.183,fawn)
 paint(first,0,6.121,.328,10.773,.16,.73,tint(smoke,.83))
 paint(last,0,8.793,.274,9.693,.181,.596,tint(shadow,1.083))
 // Returned rafter tails give the two long eaves their deep shadow.
 if(l===2)for(let [q,n,w,y,d] of [[first,18,10.302,6.018,.616],[last,16,9.088,8.663,.455]]){
  for(let j=0;j<=n;j++)paint(q,(j/n-.5)*w,y,d*.516,.072,.096,d,smoke)
 }
 for(let q of [south,north]){
  sash(q,.058,7.896,.021,.918,.873,1,white,l,2,glint)
  if(l)paint(q,0,8.708,.088,6.934,.089,.156,shadow)
 }
 // The high masonry stack is at the lane end, beyond the shed roof.
 f.box(109.184,8.393,875.626,.639,2.873,.803,0x85503c,M.BRICK)
 f.box(109.186,9.789,875.626,.728,.17,.897,0xa0654a,M.BRICK)
 f.box(109.184,9.913,875.628,.776,.078,.912,pale,M.CONCRETE)
 f.box(105.318,8.038,886.009,.507,2.441,.582,0x8f5946,M.BRICK)
 f.box(105.318,9.256,886.009,.592,.119,.651,pale,M.CONCRETE)
 if(l)f.pole(105.318,886.009,9.246,.178,.166,lead,M.METAL,.15,8)
}
function endWalls(w,l){
 const [,south,back,returnWall,far,corner,lane,side,,north]=w
 // The sash groups on either end follow the breaks in slope.
 for(let q of [south,north]){
  const sign=q===north?-1:1
  sashBand(q,sign*.162,7.266,1.554,1.109,2,l,2)
  sashBand(q,sign*(-1.87),5.154,1.173,1.184,1,l,3)
  sashBand(q,sign*1.769,5.162,1.303,1.183,1,l,3)
  sashBand(q,sign*(-2.481),2.121,2.197,1.453,2,l,4)
  sashBand(q,sign*1.915,2.117,1.417,1.448,1,l,4)
  paint(q,0,3.327,.043,9.123,.063,.113,brown)
 }
 for(let [q,u,n,width] of [[back,0,2,2.189],[returnWall,.228,2,1.878],[far,.018,2,2.221],
  [corner,.185,1,1.174],[lane,.061,2,2.803],[side,.188,3,2.891]]){
  if(q!==lane)sashBand(q,u,2.131,width,1.398,n,l,3)
  sashBand(q,u,5.073,width*.873,1.207,n,l,2)
 }
 sash(lane,-.313,7.064,.025,.739,.934,1,white,l,2,glint)
 paint(lane,0,1.321,.043,1.141,2.249,.076,0x51382a)
 for(let s of [-1,1])paint(lane,s*.581,1.357,.086,.076,2.29,.114)
 paint(lane,0,2.548,.096,1.318,.106,.129)
 sconce(lane,.834,2.069,.063,l)
 downspout(south,-4.367,.022,3.677,brown,l,.451)
 downspout(north,4.336,.037,3.712,brown,l,.421)
}

function gated(q,w,l,nav,c=smoke){
 if(nav){nav.rect(q,0,0,w,.124,.04);return}
 q.box(0,.806,0,w,1.438,.109,c,M.SHAKE)
 paint(q,0,1.56,0,w+.072,.082,.213,whitewash)
 for(let s of [-1,1]){
  paint(q,w*.5*s,.923,.013,.183,1.644,.213,c)
  paint(q,w*.5*s,1.751,.013,.264,.085,.273,fawn)
 }
 if(l===2)for(let y of [.33,1.262])paint(q,0,y,.061,w-.126,.056,.048,tint(c,1.28))
}
function gateFacingStreet(f,l,nav){
 const q=f.sub(93.124,890.547,pi/2)
 if(nav){nav.rect(q,0,0,7.741,.148,.036);return}
 for(let i=0;i<5;i++){
  let x=-3.842+1.921*i
  paint(q,x,.718,0,.117,1.236,.128,whitewash)
  paint(q,x,1.348,0,.162,.057,.165,fawn)
  if(i===4)continue
  for(let h of [.272,1.107])paint(q,x+.96,h,-.022,1.806,.085,.082,whitewash)
  for(let j=0;j<15;j++){
   const u=x+.119+j*.12
   paint(q,u,.692,.024,.072,.956,.043,(i+j)%3===0?whitewash:fawn)
   if(l===2)paint(q,u,1.19,.024,.045,.043,.038,fawn)
  }
 }
}
function frontPlot(f,l,nav){
 const r=rng(1115.2)
 gated(f.sub(103.759,889.979,pi/2),7.107,l,nav)
 gated(f.sub(100.369,872.738,pi/2),1.831,l,nav,0x5e463b)
 gateFacingStreet(f,l,nav)
 cedarFence(f.sub(124.347,881.086,pi/2),26.19,1.868,l,nav,0x7f573f,.187)
 cedarFence(f.sub(113.915,894.342),20.956,1.739,l,nav,0x7d5242,.137)
 clipped(f,l,nav,[[94.341,873.448,96.528,873.46,.928,.951,0x55613a],
  [114.012,887.63,115.218,892.984,1.596,1.245,0x49562f],
  [94.06,888.937,94.096,893.474,1.126,1.059,0x485131]])
 const small=[[96.123,875.695,3.353,1.672,0x544a32],
  [95.982,890.617,5.74,2.412,0x754130],[97.762,887.467,5.321,1.692,0x475431]]
 if(nav){
  for(let [x,z] of small)nav.disc(x,z,.142)
  for(let s of [-1,1])nav.disc(98.145,spread+s*2.587,.368)
  return
 }
 // Retain a gap to the brick walk and to the paved drive in both
 // beds. The northern spur reaches the detached gable behind the house.
 f.flat(104.851,.123,870.318,23.942,3.669,0xa79c91,M.CONCRETE)
 f.flat(113.645,.126,872.962,5.952,1.629,0xa79c91,M.CONCRETE)
 f.flat(109.609,.12,887.776,10.279,7.563,0x79624e,M.GRAVEL)
 for(let s of [-1,1]){
  f.flat(96.733,.114,spread+s*4.086,7.301,4.228,0x70503b,M.SOIL)
  f.flat(96.402,.117,spread+s*1.956,6.389,.096,red,M.BRICK)
 }
 if(!l)return
 for(let j=1;j<14;j++)f.flat(92.911+j*1.696,.126,870.319,.011,3.606,0x776c5a,M.MATTE)
 f.flat(103.196,.127,870.297,20.46,.012,0x706a5d,M.MATTE)
 for(let a of small)gardenTree(f,...a,r()*106,l,0,a[0]===96.123)
 for(let s of [-1,1]){
  const z=spread+s*2.624
  bush(f,98.059,.12,z,.618,.972,0x4d623d,r,l)
  bush(f,99.16,.119,z+s*1.878,.813,1.152,0x606c3a,r,l)
  const gravel=rng(72896+s*211)
  for(let j=0;j<17;j++){
   const x=93.535+(j%6)*.949+gravel.b(-.107,.136)
   const depth=z+s*(Math.floor(j/6)*1.16+gravel.b(-.122,.226))
   if(j===0||j===2||j===6||j===10){
    agave(f,l,x,.126,depth,gravel.b(.337,.494),
     gravel.pick([0x567b73,0x56746d,0x779b90,0x61795b]),gravel)
   }else if(l===2&&(j===5||j===1||j===3||j===7||j===13||j===11)){
    strapLeaves(f,x,.12,depth,gravel.b(.75,1.185),gravel.b(.643,.917),
     gravel.pick([0x839736,0x75873e,0x929e43]),gravel)
   }else if(j>3&&j%4===0){
    bush(f,x,.115,depth,gravel.b(.225,.326),gravel.b(.255,.368),gravel.pick(greens),gravel,l,0xefb456)
   }else tuft(f,x,.116,depth,.333,.372,0x687935,gravel)
  }
  if(l===2)for(let j=0;j<71;j++){
   const x=gravel.b(93.084,98.571),v=gravel.b(2.134,6.052)
   const a=gravel.b(.017,.072)
   f.ball(x,.115,spread+s*v,a,gravel.pick([0x837061,0x504038,0x8d7763,0x645442]),M.STONE,.384*a,.757*a,4)
  }
 }
 for(let i=0;i<4;i++)bush(f,95.199,.116,889.437+i*1.262,.866,1.397,leafGreen,r,l)
}
const leafGreen=0x495c32
function gambrel(b,row,l,nav){
 const f=new Frame(b),q=f.sub(100.018,spread,pi*.5)
 frontPlot(f,l,nav)
 if(nav){
  nav.rect(q,0,1.594,3.966,3.093,.065)
  return
 }
 const walls=shell(b,50661,l,smoke,shadow,roof,.432,M.SHAKE,M.ROOF,lead,(_,i)=>i===0)
 mainFace(q,l)
 upperRooms(b,f,l)
 endWalls(walls,l)
}
function laneWing(b,row,l,nav){
 if(nav)return
 const [front,,west,south,,,back,north]=shell(b,50659,l,smoke,shadow,brown,.284)
 for(let i of [-1,1]){
  const q=front.sub(i*1.095,.033)
  paint(q,0,1.188,0,2.097,2.19,.069,tint(smoke,1.13))
  for(let s of [-1,1])paint(q,s*1.056,1.208,.102,.107,2.255,.134,whitewash)
  if(!l)continue
  for(let j=0;j<4;j++)q.front(-.743+j*.495,1.926,.062,.434,.276,glint,M.WINDOW,[0,0,1,1])
  for(let j=0;j<5;j++)paint(q,0,.332+.332*j,.061,2.061,.039,.068,brown)
 }
 paint(front,0,2.333,.051,4.488,.13,.151,fawn)
 sash(south,0,1.59,.015,1.682,1.008,2,fawn,l,2,glint)
 sash(back,.017,1.45,.025,1.668,.947,2,fawn,l,3,glint)
 sash(west,0,1.418,.022,1.593,.893,2,white,l,2,glint)
 for(let s of [-1,1])sash(north,s*1.832,1.411,.011,1.104,.982,1,white,l,2,glint)
}
