// Northwest corner of University and High. One city roof record spans
// five different elevations. The 117 entry, 125 shop vestibule, angled
// brick door and the curving alley each have an independent footprint.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,tint,round,rng,rail} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {pane,reveal,iron,bronze,paper,door,archBand,course,tiles} from './millwork.js'
import {glazing,glass,entry} from './display.js'
import {vault} from './mission.js'
import {newYork,deliWalls} from './deli125.js'
const face=-11.45,p125=-108.15,limestone=0xe4c79e,cotta=0xc6804f,amber=0xcf8a49,marble=0xf1e3cf,
 bisque=0xddbd8e,cream=0xf4e9da,lapis=0x638eac,apricot=0xd99d57,honey=0xba7b4d,smoke=0x353434,
 plaster=0xe1d8bc,plinth=0xb3a792,glaze=0x6c4634,sash=0x7c332d,stone=0xb6a489,redTile=0xac5d3c
const brick=0xae5845,steel=0xb5b4a8,bark=0x493635,cocoa=0x432e25,brass=0xa18969,teal=0x327975
function sunburst(q,x,y,z,s,l){
 q.box(x,y,z,s,s,.048,apricot,1,29)
 if(!l)return
 q.disk(x,y,z+.029,s*.361,s*.361,honey,14,14)
 q.ring(x,y,z+.04,s*.354,s*.354,s*.051,bisque,14,16,0,TAU)
 if(l===2){
  for(let i=0;i<8;i++){
   let a=i*pi/4
   q.disk(x+cos(a)*s*.192,y+sin(a)*s*.192,z+.049,s*.114,s*.11,bisque,14,7)
  }
  q.disk(x,y,z+.052,s*.112,s*.112,cotta,14,10)
 }
}
// Molded columns around the four bays. Split the tiny alternating
// blue ribs at each rosette, and turn the pattern across the head.
function ceramic(f,l){
 const w=14.71,H=6.886
 for(let side of [-1,1]){
  const x=side*w*.5,y=3.635,p=f.sub(x,.063)
  p.box(0,y,0,.493,6.968,.221,amber,14)
  if(l){
   p.box(0,y,.113,.343,6.878,.045,0x9c623d,14,29)
   for(let s of [-1,1])p.box(s*.198,y,.122,.038,6.952,.067,apricot,14,29)
  }
  p.box(0,.294,.021,.548,.312,.305,bisque,M.STONE)
  for(let j=0;j<6;j++){
   let Y=.611+j*1.266
   sunburst(p,0,Y,.196,.448,l)
   if(l&&j<5)for(let k=0;k<11;k++){
    p.box(0,Y+.262+k*.074,.15,.346,.059,.077,(k%2?lapis:limestone),14,29)
   }
  }
 }
 f.box(0,H,.123,14.649,.411,.176,amber,M.STONE)
 for(let i=0;i<7;i++){
  let x=(i-3)*1.799
  sunburst(f,x,H,.219,.411,l)
 }
 if(!l)return
 for(let i=0;i<8;i++){
  let x=(i-3.5)*1.8
  for(let j=0;j<19;j++)f.box(x+(j-9)*.074,H,.219,.053,.253,.051,(j%2?0xab7350:0xae9c89),14,29)
 }
 for(let y of [H-.171,H+.174])f.box(0,y,.213,14.301,.041,.049,bisque,14,29)
 for(let x of [-7.579,7.579])f.box(x,4.887,.125,.067,9.613,.17,0xd4b78a,14)
}
function cornice(f,l){
 const m=14.994
 course(f,0,8.36,-.046,m+.184,bisque,[[-.196,.091,.133,.919],[-.127,.058,.172,1.091],[-.032,.111,.262,.939],[.062,.062,.312,1.172],[.159,.111,.218,.965],[.879,.11,.34,.914],[.974,.111,.386,1.056],[1.129,.178,.613,.867],[1.34,.282,.728,1.081],[1.538,.087,.796,1.139],[1.622,.105,.651,.943],[1.755,.097,.741,1.18]])
 f.box(0,8.895,.035,m,.768,.209,0xb07d5c,14)
 for(let i=0;i<13;i++){
  const x=(i-6)*1.164
  f.box(x,8.909,.139,.438,.872,.209,lapis,M.STONE)
  if(!l)continue
  for(let j=-1;j<=1;j++)f.box(x+j*.137,8.949,.212,.099,.714,.123,0x6d9abd,14,29)
  for(let j=-2;j<=2;j++)f.box(x+j*.085,8.484,.204,.058,.106,.093,apricot,14,29)
  f.box(x,9.432,.379,.62,.132,.481,0x516579,M.STONE)
  if(i===12)continue
  f.box(x+.582,8.911,.159,.663,.583,.05,limestone,14,29)
  f.box(x+.582,8.922,.198,.587,.484,.052,bisque,14,29)
 }
 if(!l)return
 for(let i=-21;i<=21;i++){
  let x=i*.351
  f.front(x,9.696,.686,.289,.216,0xac6b47)
  f.front(x,9.697,.689,.219,.154,limestone)
  if(l===2){
   f.front(x,9.697,.692,.14,.078,honey)
   f.box(x,9.698,.706,.083,.046,.052,bisque,14,29)
  }
 }
 for(let x of [-7.361,-.001,7.361]){
  f.box(x,10.161,.182,.331,.165,.513,bisque,14)
  f.box(x,10.26,.184,.232,.068,.385,apricot,14)
 }
}
function winch(f,x,w,l){
 let q=f.sub(x,.103)
 q.beam([0,3.273,0],[0,2.694,1.17],.045,w,0xd2a26f,M.FABRIC)
 q.box(0,2.671,1.167,w,.064,.041,0xba8a63,15)
 if(!l)return
 q.pipe([-w/2,2.71,1.134],[w/2,2.71,1.134],.024,iron,17)
 q.pipe([-w/2,3.265,0],[w/2,3.265,0],.049,bronze,17)
 for(let s of [-1,1]){
  let X=s*(w/2-.061)
  q.pipe([X,2.686,1.146],[X,3.594,0],.014,steel,17)
  q.pipe([X,2.702,1.129],[X,3.25,.024],.02,bronze,17)
  q.box(X,3.584,.045,.079,.153,.09,bronze,17)
 }
}
function clarke(b,l){
 let q=new Frame(b,p125,face)
 q.box(0,6.046,-15.357,15.289,5.535,30.256,marble,M.STUCCO)
 q.box(0,4.31,-30.184,15.282,8.615,.353,limestone,M.STUCCO)
 q.box(0,9.228,-.295,15.284,1.648,.432,limestone,M.LIMESTONE)
 q.box(0,7.8,-.167,15.277,2.201,.365,limestone,M.LIMESTONE)
 q.box(0,3.744,-.119,15.269,.975,.439,cream,M.STUCCO)
 q.box(0,9.171,-12.5,8.998,.784,7.682,0xc6c2b2,M.METAL)
 q.box(0,9.54,-12.5,8.756,.102,7.413,0x7a9095,M.GLASS)
 if(l)for(let i=-5;i<=5;i++)q.box(i*.798,9.61,-12.5,.051,.104,7.516,cream,M.METAL)
 for(let i=-2;i<=2;i++){
  let x=i*3.606,k=Math.abs(i)===2
  q.box(x,5.465,-.085,k?.813:.556,2.538,.372,cream,M.STUCCO)
  if(i>=0)q.box(x,1.752,-.103,i===0?.413:k?.664:.365,3.248,.392,limestone,M.LIMESTONE)
 }
 for(let i=0;i<4;i++){
  let x=(i-1.5)*3.606,w=i===0||i===3?2.994:3.061
  pane(q,x,w,4.199,6.743,3,smoke,23,l,-.14,4.636,.055,0x9ca9a9)
  let o=x+(i===1?.044:i===0?-.016:0)
  winch(q,o,i===1?3.46:3.275,l)
  if(i<2)continue
  let v=q.sub(x,-.139)
  // The east half of the Clarke façade is shaded behind the glass.
  // Keep the vertical shade tapes behind the mullions and the transom clear.
  glazing(v,0,3.225,.244,3.327,3,smoke,l,0,2.39,.047,.473)
  v.box(0,.298,.029,3.192,.307,.165,smoke,17)
  v.box(0,1.657,-.843,3.563,3.306,.074,0x57493e,M.PLANK)
  for(let s of [-1,1])v.box(s*1.627,1.788,-.425,.097,3.32,.816,0xaa9b87,14)
  v.box(0,3.119,-.574,3.214,.041,.158,0xffebce,M.GLOW)
  v.box(0,2.393,-.15,3.211,.115,.184,smoke,M.METAL)
  for(let t=-1;t<=1;t++){
   const x=1.073*t,b=.437+.02*(t+1)+.038*(i-2)
   v.front(x,(2.356+b)/2,-.159,1.078,2.356-b,0x9e998a,M.FABRIC)
   v.box(x,b,-.161,1.065,.051,.054,0x806f5e,M.METAL)
   if(l===2)for(let j=0;j<30;j++){
    const u=x+(j-14.5)*.035
    v.front(u,(2.332+b)/2,-.155,.008,2.332-b,0x847c70,M.FABRIC)
   }
  }
  if(l){
   v.box(0,.185,.087,3.229,.096,.261,bisque,14)
   for(let j of [-1,1])v.box(j*1.546,1.708,.123,.072,3.212,.245,brownFrame,17)
  }
 }
 newYork(b,l)
 for(let j of [0,1,2])sign(q,3.577,2.433-j*.228,.107,.271,.265,'125'[j],bronze,'Serif',690)
 sign(q,-1.748,3.839,.115,2.008,.327,'ENDOR',0x177979,'Sans',775,9)
 sign(q,-1.681,3.557,.115,1.257,.177,'LABS',smoke,'Sans',592,18)
 ceramic(q,l)
 cornice(q,l)
 if(l){
  for(let i=1;i<=2;i++)q.box(0,7.139+i*.314,.014,14.887,.013,.017,0xab805b)
  for(let i=0;i<3;i++)for(let x=-6.91+(i%2)*.647;x<7.35;x+=1.294)q.front(x,7.303+i*.314,.023,.011,.312,0xc19667)
 }
}
const brownFrame=0x382921
export function gateway(b,r,l){
 clarke(b,l)
 portals117(b,l)
 wade(b,l)
 offices(b,l)
}
export function gatewayWalls(g){
 let f=new Frame(null,p125,face)
 deliWalls(g)
 g.poly(wadeOutline,.087)
 g.poly([...contour101.slice(0,20),-92.923,-49.019,-96.566,-49.019,-96.566,-52.104,-92.926,-52.104,...contour101.slice(20)],.116)
 g.rect(f,-7.729,-3.233,.219,6.668)
 g.rect(f,7.512,-1.486,.282,3.195)
 g.poly([-129.812,face,-122.388,face,-122.388,-13.046,-120.588,-13.046,-120.588,face,-115.817,face,-115.817,-41.989,-123.465,-41.989,-123.465,-32.892,-133.39,-28.78,-131.48,-24.72,-130.25,-20.4,-129.73,-15.94],.093)
 g.disc(bay117-.773,face+.091,.246)
 g.rect(f,0,-17.713,15.292,25.421)
 g.rect(f,5.14,-2.606,5.01,5.017)
 g.rect(f,.545,-3.105,6.512,3.916)
 g.rect(f,.088,-.564,.468,1.366)
 g.rect(f,2.181,-.567,4.27,1.115)
}

// The weathered double-height bay over the entrance to 117. Three
// radiating archivolts on the west and a pair of deep square openings east.
const bay117=-121.484
function barrel(f,l){
 let q=f.sub(-.773,.091)
 q.pole(0,0,.144,.159,.179,0x153987,17,.252,17)
 q.pole(0,0,.302,.279,.252,0x1849a3,17,.28,17)
 q.pole(0,0,.579,.072,.29,0x3262ba,19,.276,17)
 q.pole(0,0,.644,.011,.247,0x4b2c23,44)
 if(l){
  let R=rng(117)
  for(let j=0;j<17;j++){
   let a=j*TAU/17,x=cos(a),z=sin(a),u=R.b(.083,.347)
   q.pipe([.056*x,.611,.046*z],[x*.178,.648+u,z*.144],.012,0x678049,1,.006,5)
   q.ball(x*.178,.648+u,z*.144,.048,R.pick([0x74964c,0x90a554,0x414e27,0xd99572]),1,.078,.032,5)
  }
 }
}
function redSash(f,x,w,n,l,central=false){
 let p=f.sub(x,-.086),base=3.466,top=5.302
 pane(p,0,w,base,top,n,sash,23,l,0,central?4.079:4.732,.061,0x957968)
 p.box(0,base,.119,w+.087,.078,.336,plinth,M.STONE)
 for(let s of [-1,1])p.box(s*(w+.034)/2,4.378,.095,.066,1.905,.243,plaster,1)
 if(!l)return
 if(central)p.box(0,4.719,.057,w,.064,.084,sash,M.PLANK)
 if(l===2){
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5)
   if(n>1)p.box(x,central?4.71:5,.054,.029,central?1.215:.565,.071,sash,M.PLANK)
  }
  for(let y of central?[4.376,5.061]:[5.033])p.front(0,y,.097,w,.029,sash)
 }
}
function fan(f,x,w,l){
 let q=f.sub(x,-.047)
 let dims=w*.5
 q.arch(0,.754,0,w,1.864,0x897b66,M.GLASS,15)
 q.front(0,1.467,.011,w-.044,1.372,0xc4c1b2,M.BLINDS)
 q.box(0,2.135,.037,w,.043,.083,sash,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*dims,1.476,.041,.057,1.475,.082,sash,12)
  q.box(s*(dims+.083),1.454,.127,.127,1.397,.314,plaster,1)
 }
 q.box(0,.766,.101,w+.259,.081,.295,stone,14)
 q.ring(0,2.155,.096,dims,dims,.041,sash,1,17)
 archBand(q,0,2.164,.288,w+.103,w/2+.051,.104,plaster,M.STONE,l,19)
 if(l){
  let top=2.164+dims+.086
  for(let i=-3;i<=3;i++){
   let a=i*pi/7
   q.beam([.547*sin(a),2.146+.547*cos(a),.146],[1.027*sin(a),2.146+.946*cos(a),.146],.018,.024,plinth)
  }
  q.box(0,2.218,.121,.052,.321,.089,sash,12)
  q.box(0,2.327,.118,.482,.044,.078,sash,12)
  q.box(0,top,.216,.177,.198,.151,0xd3c19c,14)
 }
}
function battered(f,x,w,y,Y,l,base=plaster){
 let p=f.sub(x,-.04)
 let n=l?Math.max(1,round((Y-y)/.507)):1,h=(Y-y)/n
 for(let i=0;i<n;i++)p.box(0,y+h*(i+.5),.044,w,h-.012,.235,base,M.STUCCO,29)
}
function tileEave(q,x,w,l){
 tiles(q,x,6.691,-1.375,w,2.255,.704,redTile,l)
 q.beam([x,7.256,-1.438],[x,6.541,.863],.1,w,0x7d573d,M.PLANK)
 q.box(x,6.583,.874,w,.132,.152,0x895339,12)
 if(!l)return
 for(let s=-w/2+.149;s<w/2;s+=.394)q.beam([x+s,6.611,.066],[x+s,6.429,.783],.115,.123,glaze,12)
 course(q,x,6.154,.014,w,stone,[[0,.094,.156,1.18],[.129,.156,.218,1.12],[.261,.053,.349,1.285]])
}
function portals117(b,l){
 const q=new Frame(b,bay117,face),west=-8.283,east=5.684
 const centers=[-6.946,-4.687,-2.433]
 q.box(-1.064,4.928,-10.745,13.482,3.647,21.084,plaster,M.STUCCO)
 q.box(-1.064,1.614,-11.987,13.482,3.234,18.914,plaster,M.STUCCO)
 q.box(-1.36,6.843,-9.974,13.868,.198,16.718,0x898075,M.GRAVEL)
 for(let s of [-1,1]){
  let a=1.387*s
  q.b.tri(q.p(0,6.517,.197),q.p(a,6.517,.197),q.p(0,7.551,.197),plaster,M.STUCCO)
  q.beam([0,7.576,.193],[a*1.034,6.666,.193],.098,.426,0xc46e4a,14)
 }
 q.box(0,5.985,.019,2.774,1.369,.36,plaster,M.STUCCO)
 q.box(0,6.429,.205,.528,.541,.033,plinth,14)
 q.box(0,6.429,.237,.429,.44,.066,bark,12)
 if(l)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)q.disk(.133*j,6.429+k*.131,.277,.049,.049,0xc0a27d,14,8)
 tileEave(q,-4.849,7.097,l)
 tileEave(q,3.519,4.259,l)
 q.box(-1.304,3.212,-.038,14,.343,.531,0xc3b397,1)
 q.box(-1.304,3.36,.129,14.05,.063,.426,0xbca98a,14)
 for(let x of centers){
  q.box(x,1.529,-.166,2.27,3.076,.193,0xcfc2a8,M.STUCCO)
  q.box(x,.422,.021,2.151,.678,.188,plinth,14)
  fan(q,x,.863,l)
  for(let s of [-1,1]){
   redSash(q,x+s*.429,.579,1,l)
   battered(q,x+s*.82,.437,.763,2.993,l)
  }
  q.box(x,4.426,.012,.286,2.008,.237,plaster,M.STUCCO)
  q.box(x,4.456,-.099,2.261,1.984,.019,plaster,1)
  q.box(x+.971,4.488,-.031,.642,2.146,.323,plaster,1)
 }
 q.box(-4.758,5.817,-.021,7.103,1.021,.278,plaster,1)
 q.box(west+.194,4.495,-.019,.41,2.108,.283,plaster,1)
 for(let [x,w]of [[-8.081,.468],[-5.826,.263],[-3.551,.283],[-1.34,.542]]){
  q.box(x,1.591,.039,w,3.114,.442,plaster,1)
  q.box(x,.448,.071,w+.058,.692,.448,plinth,14)
 }
 redSash(q,0,1.686,3,l,true)
 for(let [x,w] of [[-1.13,.553],[1.169,.623],[3.566,.516],[5.442,.479]]){
  q.box(x,4.359,.014,w,2.129,.334,plaster,1)
  battered(q,x,w,.106,3.122,l)
 }
 let lobby=reveal(q,0,1.784,.153,3.078,1.747,limestone,1,.173)
 door(lobby,0,0,1.638,2.971,glaze,l,'',false,23,true)
 q.flat(0,.163,-.376,1.764,2.477,0x92573e,M.BRICKWALK)
 sign(q,-1.519,2.565,.27,.439,.189,'117',bronze,'Serif',532,12)
 barrel(q,l)
 for(let [x,w,i] of [[2.382,1.759,0],[4.529,1.394,1]]){
  redSash(q,x,w-.19,2,l)
  const p=reveal(q,x,w,.161,2.97,i?.817:1.069,plaster,1,.126)
  if(i)door(p,0,0,w-.044,2.944,sash,l,'',false,23)
  else pane(p,0,w,.468,3.06,2,sash,23,l,0,2.283,.082)
  p.box(0,.282,.036,w,.35,.197,plinth,14)
  q.box(x,5.778,-.016,w+.218,.971,.319,plaster,1)
 }
 sign(q,3.574,1.767,.157,.311,.104,'119',bronze,'Serif',550)
 q.box(-8.064,2.037,-1.197,.502,4.131,2.311,plaster,M.STUCCO)
}

// 135. The recessed ring, glass and brick voussoirs are separate. At
// oblique incidence the reveals occlude the glass on the receding side.
const universityTip=-98.194,highLine=-92.963,bend=face+highLine*-1+universityTip
const wadeOutline=[-100.514,face,universityTip,face,highLine,bend,highLine,-42.01,-100.514,-42.01]
function bullseye(q,Y,b,t,w,l){
 const r=.492,z=-.162,n=l?32:12
 let pos=(a,d,y=0)=>q.p(cos(a)*d,Y+sin(a)*d,y)
 q.front(0,(t+Y+r)/2,0,w,t-Y-r,brick,5)
 q.front(0,(b+Y-r)/2,0,w,Y-r-b,brick,5)
 for(let s of [-1,1]){
  q.front(s*(w*.25+r*.5),Y,0,w*.5-r,2*r,brick,5)
 }
 for(let i=0;i<n;i++){
  const a=i*TAU/n,c=(i+1)*TAU/n
  const square=a=>pos(a,r/Math.max(Math.abs(cos(a)),Math.abs(sin(a))))
  q.b.quad(pos(a,r),square(a),square(c),pos(c,r),brick,M.BRICK)
  q.b.quad(pos(a,r),pos(c,r),pos(c,r,z),pos(a,r,z),0x864634,M.BRICK)
  if(!l)continue
  let rr=R1(i)
  q.b.quad(pos(a+.009,r,.011),pos(a+.009,r+.193,.011),pos(c-.009,r+.193,.011),pos(c-.009,r,.011),tint(brick,rr),M.STUCCO)
 }
 q.disk(0,Y,z-.01,r+.021,r+.021,0x564f4a,M.GLASS,n)
 q.ring(0,Y,z+.011,r-.031,r-.031,.059,brass,17,n,0,TAU)
}
const R1=i=>.834+((i*7+31)%17)*.023
function wallLight(q,x,y,l){
 q.box(x,y,.051,.113,.29,.117,bark,17)
 q.pole(x,.149,y-.148,.298,.065,brass,17,.065,11)
 if(l)q.pole(x,.149,y-.158,.011,.052,0xffdea4,M.GLOW,.052,9)
}
function brickRim(q,l,w){
 q.box(0,8.877,-.124,w+.156,.313,.496,brick,M.BRICK)
 q.box(0,9.09,-.143,w+.198,.143,.58,0x934331,M.BRICK)
 if(!l)return
 q.box(0,8.696,-.043,w+.121,.062,.347,0x8e3e31,5)
 q.box(0,9.177,-.124,w+.249,.06,.645,0xb89c7f,14)
 for(let j=0,n=round(w/.213);j<n;j++)q.box(w*((j+.5)/n-.5),8.905,.145,w/n-.012,.419,.048,tint(brick,R1(j)),1,29)
}
function wadeSide(q,l){
 bullseye(q,1.694,.113,3.911,q.len,l)
 bullseye(q,5.776,3.911,8.791,q.len,l)
 wallLight(q,0,3.73,l)
 brickRim(q,l,q.len)
}
function institute(q,l){
 const w=q.len*.5,r=1.212,Y=5.963,Z=-.292,ring=0x98876c
 for(let s of [-1,1]){
  q.box(s*(w+r)*.5,3.014,-.186,w-r,5.992,.369,brick,5)
  q.box(s*(w+r)*.5,7.403,-.211,w-r,2.874,.421,brick,5)
  q.box(s*(w+r)*.5,.286,.007,w-r,.407,.057,0x954a39,5)
  wallLight(q,s*1.668,2.422,l)
 }
 let n=l?35:13
 for(let j=0;j<n;j++){
  let a=j*pi/n,b=(j+1)*pi/n,pos=(t,z)=>q.p(r*cos(t),Y+r*sin(t),z)
  q.b.quad(pos(b,0),pos(a,0),q.p(r*cos(a),8.812,0),q.p(r*cos(b),8.812,0),brick,M.BRICK)
  q.b.quad(pos(a,0),pos(b,0),pos(b,Z),pos(a,Z),0x7d463b,5)
  if(l)q.b.quad(q.p((r+.154)*cos(a),Y+(r+.154)*sin(a),.006),pos(a,.006),pos(b,.006),q.p((r+.154)*cos(b),Y+(r+.154)*sin(b),.006),tint(brick,R1(j)),1)
 }
 q.front(0,(Y+2.485)/2,Z,2*r,Y-2.485,0x3b3835,16)
 q.disk(0,Y,Z-.003,r,r,0x5a5450,M.GLASS,n)
 for(let z of [Y,Y-2*r]){
  q.ring(0,z,-.19,r-.06,r-.06,.064,ring,17,n,0,TAU)
  if(l)q.ring(0,z,-.176,r-.053,r-.053,.016,brass,19,n*2,0,TAU)
 }
 for(let s of [-1,1])q.box(s*(r-.026),3.056,-.189,.082,5.909,.13,ring,17)
 q.front(0,1.379,-.51,2*r,2.481,0xb2a69b,23,[0,0,1,1])
 entry(q,0,-.261,2*r-.096,2.536,0x564740,l,'',true,2.435)
 q.box(0,2.732,-.198,r*2,.396,.081,0x372d26,17)
 sign(q,0,2.748,-.15,.601,.272,'135',0xe4dccd,'Serif',700,3)
 q.flat(0,.153,-.073,r*2,.591,0xa99676,14)
 brickRim(q,l,w*2)
 if(!l)return
 // Faculty sign on the University side of the clipped bay.
 const p=q.sub(-2.752,.043)
 p.box(-.59,2.471,0,.107,.596,.078,0x184761,17)
 p.box(-.521,2.702,.024,.297,.108,.065,0x184761,17)
 p.beam([-.972,2.247,.051],[-.873,2.75,.051],.104,.082,0xa4272b,17)
 p.beam([-.976,2.257,.052],[-.735,2.429,.052],.095,.076,0xb62e34,17)
 p.beam([-.756,2.41,.052],[-.669,2.259,.052],.088,.074,0xbc353b,17)
 p.box(-.465,2.436,.052,.072,.474,.078,paper,17)
 for(let j=0;j<3;j++){
  let a=[.466,1.16,1.132][j]
  sign(p,-.282+a/2,2.614-j*.161,.046,a,.136,['WADE','INSTITUTE OF','TECHNOLOGY'][j],0xf2efe4,'Sans',690,1)
 }
}
function wade(b,l){
 let q=segment(b,universityTip,face,highLine,bend)
 institute(q,l)
 wadeSide(segment(b,-100.514,face,universityTip,face),l)
 wadeSide(segment(b,highLine,bend,highLine,-19.009),l)
 b.poly([wadeOutline],8.613,0x897e72,M.GRAVEL)
 q=segment(b,highLine,-19.009,highLine,-42.015)
 let w=q.len
 q.box(0,.377,-.041,w,.706,.263,brick,5)
 q.box(0,8.708,-.102,w,.4,.349,brick,5)
 // Dark reflective glass returns along High to the open stair at 444.
 let bays=[[-w*.5,-.546],[-.141,6.118],[6.49,w*.5]]
 for(let [a,z] of bays){
  let W=z-a,x=(a+z)*.5
  for(let j of [0,1]){
   let lo=j?4.488:.693,hi=j?8.532:4.299
   pane(q,x,W,lo,hi,round(W/1.324),0x472e29,16,l,-.148,j?5.109:3.183,.071,0x59605f)
  }
  q.box(x,4.376,-.088,W,.293,.236,0x483b35,17)
 }
 for(let x of [-w/2,-.341,6.305,w*.5])q.box(x,4.41,-.044,.471,8.635,.457,brick,5)
 brickRim(q,l,w)
}

// The 117 return steps up behind the eaves before the white arcade.
const turn=[[-155.29,-42.68],[-150.86,-41.96],[-146.6,-40.53],[-142.62,-38.44],
 [-139.04,-35.74],[-135.93,-32.49],[-133.39,-28.78],[-131.48,-24.72],
 [-130.25,-20.4],[-129.73,-15.94],[-129.79,face]]
function oldSide(q,l,j){
 let w=q.len
 q.box(0,3.336,-.549,w+.241,6.665,1.249,plaster,M.STUCCO)
 q.box(0,.427,.134,w+.067,.631,.206,plinth,14)
 q.box(0,3.216,.141,w+.138,.353,.351,0xc7baa0,1)
 q.box(0,3.372,.223,w+.123,.08,.304,plaster,1)
 if(j===7){
  const k=1.56
  q.b.tri(q.p(-w*.5,6.587,.111),q.p(w*.5,6.587,.111),q.p(0,7.622,.111),plaster,1)
  for(let s of [-1,1])q.beam([0,7.634,.11],[s*(w/2+.133),6.675,.11],.104,.274,redTile,14)
  q.box(0,6.415,.101,.361,.434,.124,glaze,12)
  redSash(q.sub(0,.247),0,2.359,4,l,true)
  pane(q,0,k,.82,2.607,2,sash,23,l,.142,2.181,.074)
  return
 }
 tileEave(q,0,w+.197,l)
 for(let i=-1;i<=1;i++){
  let x=i*1.077
  redSash(q.sub(0,.236),x,.513,1,l)
 }
 for(let i=0;i<6;i++)q.front(0,.756+i*.461,.078,w,.013,plinth)
 for(let x of [-.626,.626]){
  if(j===8){
   if(x>0)continue
   door(q,.066,.112,1.33,2.801,sash,l,'',false,23)
   q.box(.06,2.903,.279,1.754,.136,.579,stone,14)
  }else{
   pane(q,x,.854,.769,2.454,1,sash,23,l,.097,2.113,.062)
   q.front(x,1.46,.116,.801,1.232,0xc8c2af,M.BLINDS)
   q.box(x,2.274,.141,.044,.314,.048,sash,12)
   q.box(x,.733,.136,.989,.078,.317,stone,14)
   if(l)for(let i=-2;i<=2;i++)q.beam([x+i*.187,2.471,.109],[x+i*.319,2.974,.109],.013,.019,plinth)
  }
 }
 for(let s of [-1,1])battered(q,s*(w*.5-.248),.487,.751,3.047,l)
}
const bluegate=0x347c7d,white=0xefe7d2,archWhite=0xf4ebdc,smoky=0x32342e
function grating(q,x,w,h,y,l){
 q.box(x,y+h/2,.126,w,h,.077,smoky,M.METAL)
 if(!l)return
 for(let j=-9;j<11;j++){
  let a=w*j/20,dy=(w/2-Math.abs(a))*.58
  let A=[x+a-dy,y+h*.5-dy,.178],B=[x+a+dy,y+h*.5+dy,.178]
  q.beam(A,B,.027,.032,0x644533,12)
  q.beam([B[0],A[1],A[2]],[A[0],B[1],B[2]],.027,.032,0x775845,12)
 }
}
function arcadeBay(q,l,j){
 let W=q.len,w=W-.911,r=w*.5,y=2.81,z=-.338
 q.box(0,8.717,-.683,W+.289,8.647,1.18,white,1)
 q.box(0,5.55,-.068,W+.343,2.187,.365,white,1)
 for(let s of [-1,1]){
  let X=s*(W+w)*.249
  q.box(X,2.489,-.028,.47,4.898,.974,white,1)
  q.box(X,2.737,.05,.514,.145,1.028,archWhite,14)
  q.box(X,.281,.05,.542,.426,1.116,limestone,14)
 }
 vault(q,0,y,.407,w,2.28,.862,white,l?26:9)
 q.arch(0,.124,z,w,y+r-.124,0x485153,M.GLASS,24)
 q.ring(0,y,z+.066,r-.058,r-.058,.07,smoky,17,27)
 if(l){
  for(let i=-2;i<=2;i++){
   let x=w*i/6
   q.box(x,1.415,z+.064,.053,2.965,.073,smoky,17)
   q.pipe([0,y,z+.054],[r*sin(i*pi/6),y+r*cos(i*pi/6),z+.054],.014,smoky,17)
  }
  for(let Y of [1.601,2.233,y])q.box(0,Y,z+.088,w,.059,.071,bark,17)
  q.ring(0,y,z+.101,.477,.477,.033,smoky,17,15)
  q.front(0,1.367,z+.148,w,.34,bluegate,17)
  for(let i=-6;i<=6;i++)q.front(i*w/13,1.367,z+.153,.011,.332,0x67aaa4,17)
 }
 if(j!==0)grating(q,0,w-.053,1.077,.153,l)
 else{
  q.box(0,1.329,.016,3.445,2.596,.212,0x262524,17)
  for(let k=-8;k<=8;k++)q.front(k*.201,1.333,.126,.021,2.41,iron)
 }
 course(q,0,5.943,.015,W+.284,white,[[-.169,.193,.4,.88],[0,.189,.595,1.03],[.145,.138,.616,1.08]])
 if(l)for(let i=-7;i<=7;i++){
  let x=i*.266
  q.beam([x,6.029,.154],[x,5.659,.514],.041,.041,smoky,17)
  q.box(x,5.93,.532,.017,.441,.03,smoky,17)
 }
 if(j>=5){
  let a=q.sub(0,.109)
  a.box(0,8.524,-.162,W+.021,4.572,.241,white,1)
  a.arch(0,6.842,.064,2.204,2.969,0x5e635e,M.GLASS,24)
  a.box(0,7.76,.081,.048,1.913,.082,iron,17)
  for(let y of [6.831,7.321,8.761])a.box(0,y,.103,2.217,.077,.084,smoky,17)
  a.ring(0,8.707,.142,1.12,1.12,.117,0xd3cbb6,14,23)
 }else pane(q,0,W+.068,6.937,9.531,4,0x364040,16,l,.066,0,.051,0x60717b)
 q.box(0,9.955,-.017,W+.253,.756,.422,white,1)
 course(q,0,10.573,.057,W+.259,white,[[-.245,.121,.319,1.1],[-.13,.163,.422],[.052,.203,.614,.96]])
 if(l)for(let i=-4;i<=4;i++)q.beam([i*.491,10.247,.068],[i*.491,10.502,.542],.124,.154,0xc6c0a9,1)
 if(j===0||j===5){
  q.box(0,11.835,-.069,W+.054,2.386,.37,white,1)
  q.arch(0,10.83,.133,1.107,1.858,0x515356,16,17)
  q.ring(0,12.142,.164,.563,.563,.072,plinth,14,19)
 }else pane(q,0,W*.953,10.879,12.989,5,smoky,16,l,.056,0,.042,0x576972)
 tiles(q,0,13.107,-3.314,W+.43,4.036,1.258,0xc07652,l)
 q.box(0,13.02,.382,W+.416,.137,.647,0x97745a,12)
}

const contour101=[...turn.slice(0,7).flat(),-123.44,-32.683,-123.44,-41.931,-92.923,-41.931,-92.926,-54.671,-118.99,-54.706,-119.19,-56.71,-156.31,-57.179]
function gates101(q,l){
 let w=q.len,h=3.72,r=1.131
 q.box(0,h*.5,-.81,w+.414,h,1.522,white,1)
 q.arch(0,.126,.011,r*2,2.921,0x1c2521,M.METAL,22)
 q.ring(0,1.917,.142,r,r,.172,archWhite,1,24)
 q.ring(0,1.917,.152,r-.044,r-.044,.048,bluegate,17,24)
 for(let y of [.302,.524,1.578,1.947])q.box(0,y,.157,2.292,.047,.044,bluegate,17)
 for(let s of [-1,1]){
  q.box(s*1.814,1.614,.062,.738,2.677,.277,white,1)
  q.arch(s*1.887,1.048,.233,.547,1.193,0x384d47,M.GLASS)
  if(l){
   for(let k=-1;k<=1;k++)q.box(s*1.887+.122*k,1.595,.246,.014,1.109,.025,bluegate,17)
   for(let k=0;k<9;k++)q.front(s*1.887,1.19+k*.109,.265,.56,.018,bluegate,17)
  }
  q.box(s*1.465,2.458,.22,.106,.429,.234,teal,17)
  q.box(s*1.466,2.456,.339,.119,.233,.119,0xf1daaf,20)
  q.pole(s*1.466,.33,2.573,.097,.127,teal,17,.049)
  q.ball(s*1.471,2.666,.327,.032,brass,19)
 }
 q.box(0,3.624,.139,w+.45,.15,.737,bluegate,17)
 q.box(0,3.744,.101,w+.53,.104,.718,0x56a49a,17)
 sign(q,0,3.32,.097,1.565,.184,'101 UNIVERSITY',bronze,'Serif',620,4)
 if(l)for(let i=-7;i<=7;i++){
  let u=i*.149
  q.box(u,1.011,.155,.03,1.853,.038,bluegate,17)
  q.ring(u,.418,.192,.063,.063,.014,teal,17,11,0,TAU)
  q.ring(u,1.765,.185,.063,.063,.014,teal,17,11,0,TAU)
  q.pipe([0,1.943,.131],[sin(i*.197)*r,1.949+cos(i*.197)*r,.131],.015,teal,17)
 }
 q.box(0,9.337,-4.565,w*1.741,11.367,.357,white,1)
 for(let s of [-1,1]){
  q.box(s*(w/2+.322),8.902,-2.173,.959,10.867,5.201,white,1)
  let v=q.sub(s*(w*.5-.126),-2.286,s*pi/2)
  for(let k=0;k<3;k++)pane(v,0,1.678,4.583+k*3.317,6.783+k*3.317,2,sash,23,l,.081,0,.041)
 }
 for(let y of [4.506,7.819,11.186,14.316]){
  q.box(0,y,-2.436,w+.57,.291,4.28,white,1)
  if(y<14){
   pane(q,0,3.258,y+.284,y+2.715,3,glaze,23,l,-4.151,y+2.066,.064)
   q.box(0,y+.535,-.407,w,.905,.517,white,1)
   q.box(0,y+.995,-.405,w+.114,.1,.623,archWhite,14)
   q.box(0,y+1.164,-.418,w,.055,.064,rail,17)
   if(l)for(let x=-1.71;x<=1.72;x+=.488)q.box(x,y+1.066,-.418,.026,.218,.029,rail,17)
  }
 }
 tiles(q,0,4.413,-1.123,w+.631,1.516,.47,redTile,l)
 if(l)for(let i=-4;i<=4;i++)q.beam([i*.498,14.286,.078],[i*.498,15.319,-4.396],.123,.137,white,1)
}
function high444(q,l){
 let w=q.len,clad=0x704d3b
 q.box(0,8.873,-.438,w,11.564,.817,clad,M.SHAKE)
 for(let [a,c,n] of [[-w*.5,-4.682,1],[-4.357,.515,3],[1.96,3.691,1],[4.135,w*.5,1]]){
  if(c-a<.42)continue
  let x=(a+c)*.5
  for(let j=0;j<3;j++){
   let y=3.997+3.486*j,t=c-a
   pane(q,x,t,y,y+2.412,n,bark,16,l,.092,j===0&&n===1?y+1.044:0,.083,0x787a70)
   for(let s of [-1,1])q.box(x+s*t*.5,y+1.211,.123,.12,2.559,.384,0x664334,12)
   q.box(x,y-.073,.064,t+.244,.162,.272,0x4a342d,12)
  }
 }
 for(let x of [-w*.5+.237,.75,3.807,w*.5-.182])q.box(x,1.636,-.192,.285,3.255,.676,bark,M.PLANK)
 q.box(0,3.33,-.024,w,.868,.332,clad,M.SHAKE)
 pane(q,-2.632,6.482,.192,2.94,4,bark,23,l,-.142,2.32,.068)
 q.box(2.435,.066,-1.623,3.146,.167,3.622,0xc3b7a6,3)
 q.box(2.435,3.027,-1.671,3.187,.176,3.53,bark,12)
 for(let s of [-1,1])pane(q.sub(2.374+s*1.442,-1.765,s*pi/2),0,3.337,.16,2.999,4,bark,23,l,0,2.324)
 door(q,2.347,-3.556,2.834,3.017,bark,l,'',true,23)
 sign(q,1.507,3.463,.163,1.19,.337,'444',0xe6cf96,'Serif',647,3)
 if(l){
  for(let x of [-3.034,-.665,2.718]){
   q.box(x,4.563,.473,1.977,.041,.037,steel,17)
   q.box(x,4.245,.473,1.977,.028,.037,steel,17)
   for(let s of [-1,1])q.box(x+.92*s,4.173,.476,.042,.921,.043,steel,17)
  }
  for(let z of [-1.22,-2.683])q.pole(2.418,z,2.925,.049,.104,0xfff3d4,M.GLOW,.113,9)
 }
}
function offices(b,l){
 // Match each chord of the surveyed arc, including the seam with
 // the older 117 building. A passage runs south of the High doorway.
 for(let j=0;j<10;j++){
  let q=segment(b,...turn[j],...turn[j+1])
  if(j<6)arcadeBay(q,l,j)
  else if(j===6)gates101(q,l)
  else oldSide(q,l,j)
 }
 const points=contour101
 for(let i=12;i<points.length;i+=2){
  let q=segment(b,points[i],points[i+1],points[(i+2)%points.length],points[(i+3)%points.length])
  if(i===18){high444(q,l);continue}
  let h=i>=24?15.233:14.517
  q.box(0,h/2,-.166,q.len+.099,h,.392,white,M.STUCCO)
  q.box(0,h-.087,.063,q.len+.144,.183,.437,archWhite,14)
  let n=round((q.len-1.129)/4.824)
  if(n<=0)continue
  let r=q.len/n
  for(let j=0;j<n;j++){
   let x=(j+.5)*r-q.len/2
   for(let y of [4.913,8.209,11.534])pane(q,x,r*.764,y,y+2.155,3,smoky,23,l,.052,0,.044,0x899897)
  }
  if(i>=24&&l)for(let j=0;j<n;j++)pane(q,(j+.5)*r-q.len/2,r*.834,.462,2.71,4,smoky,23,l,.085)
 }
 b.poly([contour101],14.339,0x948e81,M.GRAVEL)
 b.poly([[...turn.slice(6,10).flat(),-115.793,-15.981,-115.793,-42.056,-123.448,-42.056,-123.448,-32.694]],6.868,0x8c867d,M.GRAVEL)
 let f=new Frame(b)
 f.box(-122.069,3.446,-35.466,12.679,6.848,12.723,plaster,1)
 f.box(-112.03,14.697,-48.381,34.817,.511,8.122,white,1)
 f.box(-141.224,14.851,-47.906,23.626,.973,13.173,white,1)
 for(let j=0;j<7;j++)f.box(-142+j*4.995,15.188,-46.107,3.228,.889,2.564,0x9c998f,17)
 if(l){
  for(let i=-6;i<=6;i++){
   let q=f.sub(-149.03,-48.95+i*.736)
   q.box(0,15.56,0,8.622,.081,.148,archWhite,M.STUCCO)
  }
 }
}
