// Sullivan & Cromwell at the Webster end of Hamilton. The entrance
// wall is recessed below the upper piers. Each bay has a single tall
// opening across the two office floors, and a much shorter one below.
import {Frame} from './mesh.js'
import {pi,abs,sin,cos,clamp,rng,tint,M,round} from './palette.js'
import {wall,letters} from './eastMasonry.js'
import {sign} from './atlas.js'
import {bush,tuft,greens} from './garden.js'
import {pair} from './eastHomeParts.js'
import {surveyLot550,lot550,lotLevel550} from './eastHamilton550Parking.js'

const x0=636.484,z0=163.867,h=pi/2
const W=65.894,D=18.853,set=.469,bottom=4.368,top=13.157
const E=x0+W/2-set,F=z0-D/2+set,B=z0+D/2-set
const grey=0xa0a09d,bone=0xe2dfd5
const plaster=0xece9df,cast=0xf5f2e7,edge=0xb8afa1,lip=0xd5cfc2
const dark=0x292b2b,iron=0x393a38,steel=0x7c7973,rail=0x504939
const bronze=0x403a32,letter=0xf2efe7,ink=0x323d3f,cap=0x625b54
const stone=0xc2b9ab,oak=0x966847,cream=0xc9bdad,soil=0x756049,terra=0xaf6245
const yRear=.763,ySide=.641,yFront=.17
const elevation=Object.freeze([5.078,8.735,12.392,16.049,19.706,23.363,27.02])
export function survey550(data){
 const a=data.b.find(r=>r[0]===57594)
 if(!a)return
 const left=2*x0-E
 a[4]=[left,F,x0-2.31,F,x0-2.31,F+.31,x0+2.31,F+.31,x0+2.31,F,E,F,E,B,left,B]
 a[2]=17.723
 // Two points were recorded in the middle of the Webster footway.
 // Fit the waiting bench and pole on the tree strip with the boxes.
 const seat=data.features?.bench?.find(([x,z])=>x===675.6&&z===163.1)
 if(seat){seat[0]=676.811;seat[1]=163.243}
 const pole=data.features?.bus_stop?.find(([x,z])=>x===675.7&&z===168.1)
 if(pole){pole[0]=676.735;pole[1]=165.303}
 // Returns from the old rear steps had been classified as shrubs.
 const shrubs=data.shrub
 if(shrubs){
  let n=0
  for(let i=0;i<shrubs.length;i+=3){
   const x=shrubs[i]*.125,z=shrubs[i+1]*.125
   if(x>632.6&&x<647.3&&z>173.8&&z<178.21)continue
   shrubs[n++]=shrubs[i];shrubs[n++]=shrubs[i+1];shrubs[n++]=shrubs[i+2]
  }
  shrubs.length=n
 }
 surveyLot550(data)
}
export function height550(x,z){
 if(x<582.1||x>674.169||z<151.396||z>211)return null
 if(abs(x-x0)<3.02&&z>=B-.25&&z<177.503){
  if(z<=176.209)return yRear
  return yRear-.1244*Math.min(5,Math.ceil((z-176.209)/.322))
 }
 if(x>=x0+3.02&&x<646.966&&z>173.992&&z<175.852)
  return yRear-(yRear-.141)*clamp((x-x0-3.02)/7.462)
 if(abs(z-z0)<1.338&&x>E-.4&&x<672.382){
  if(x<=671.418)return ySide
  return ySide-.1245*Math.min(4,Math.ceil((x-671.418)/.319))
 }
 if(x>E-.335&&x<674.153&&z>151.407&&z<174.244)return .143
 if(x>x0-W*.5+.449&&x<E&&z<F+.419&&abs(x-x0)<3.832)return yFront
 if(x>603.473&&x<E&&z>=B-.296&&z<=174.213)return .143
 return lotLevel550(x,z)
}

// The vault is almost flat. A circular arch with a vertical tangent
// at the spring would make these heads much too round. Build the curved
// soffit, two fine horizontal steps and the shadow lines together.
function opening(f,l,x,w,sill,spring,rise,T){
 const d=.214,q=f.sub(x,0),n=l===2?10:l?6:4
 const p=(a,r,z)=>q.p((w*.5+r)*a,spring+rise*(1-a*a)+r,z)
 const a0=[-q.v,0,q.u],front=plaster
 for(let j=0;j<n;j++){
  const a=j*2/n-1,b=a+2/n,C=p(a,0,0),U=p(b,0,0)
  q.b.quad(C,U,[U[0],T,U[2]],[C[0],T,C[2]],front,M.STUCCO,a0)
  q.b.quad(U,C,p(a,0,-d),p(b,0,-d),lip,M.STUCCO)
  if(!l)continue
  for(let [r,s,z,c] of [[.011,.074,.029,cast],[.074,.086,.012,edge],[.089,.146,.018,cast],[.151,.16,.007,lip]])
   q.b.quad(p(a,r,z),p(b,r,z),p(b,s,z),p(a,s,z),c,M.STUCCO,a0)
  if(l===2)for(let [r,z] of [[.011,.029],[.089,.018]])
   q.b.quad(p(b,r,z),p(a,r,z),p(a,r,.001),p(b,r,.001),lip,M.STUCCO)
 }
 const y=(spring+sill)/2
 for(let s of pair){
  q.sub(s*w*.5,-d*.5,s*h).front(0,y,0,d,spring-sill,lip,M.STUCCO)
  if(l){
   q.front(s*(w*.5+.043),y,.028,.063,spring-sill,cast,M.STUCCO)
   q.front(s*(w*.5+.079),y,.015,.012,spring-sill,edge,M.STUCCO)
   q.front(s*(w*.5+.117),y,.019,.057,spring-sill,cast,M.STUCCO)
  }
 }
 q.flat(0,sill-.007,-d/2,w,d,lip,M.CONCRETE)
 return q.sub(0,-d)
}
function fixed(q,b,t,w,density,level){
 q.front(0,(b+t)*.5,-.016,w+.042,t-b+.046,round(255*density)<<16,78,[-3,0,-2,1])
 if(!level)return
 for(let s of pair)q.box(s*(w*.5-.021),(b+t)*.5,.006,.042,t-b,.051,iron,M.METAL,13)
 q.box(0,b+.036,.011,w,.072,.071,steel,M.METAL,17)
}
function officeBay(q,l,R,w,sill,spire,upper){
 const height=spire-sill
 if(!l){
  q.front(0,(sill+spire)/2,-.012,w+.036,height+.018,upper?0x415361:0x5a5e55,M.GLASS)
  return
 }
 fixed(q,sill,spire,w,upper?.694:.554,l)
 const k=R.b(.688,1.066),panel=tint(0xabadab,k)
 const y=upper?8.681:bottom
 q.box(0,y-.046,-1.773,3.373,.209,3.412,cream,M.STUCCO)
 const faces=upper?[[4.452,8.56],[8.761,13.115]]:[[.172,4.206]]
 if(upper){
  q.front(0,8.676,-.119,w+.083,1.112,ink,M.GLASS)
  for(let u of [8.118,9.234])q.box(0,u,.018,w,.045,.073,dark,M.METAL)
 }
 for(let [base,ceiling] of faces){
  const H=ceiling-base,v=base+H*.5
  q.front(0,v,-3.91,3.595,H+.167,panel,M.STUCCO)
  for(let s of pair){
   q.sub(s*1.678,-1.986,h*s).front(0,v,0,4.307,H+.13,panel,M.STUCCO)
   q.sub(s*1.229,-.097,h*s).front(0,v,0,.507,H+.184,lip)
  }
  const lit=R()<.435
  q.box(0,ceiling-.182,-1.253,1.562,.056,.193,lit?0xffedd2:cream,lit?M.GLOW:M.METAL)
  if(upper||l!==2)continue
  const desk=q.sub(R.b(-.247,.191),R.b(-1.673,-1.061),R.b(-.18,.072),base)
  desk.box(0,.735,0,1.836,.065,.81,oak,M.PLANK)
  for(let t of pair)desk.box(.752*t,.355,0,.067,.694,.667,steel,M.METAL,31)
  desk.box(.323,1.065,-.132,.04,.587,.07,dark,M.METAL)
  desk.box(.306,1.187,-.078,.668,.385,.074,dark,M.METAL,31)
  desk.box(.311,1.208,-.031,.623,.338,.014,R.pick([0x567281,0x484c4e,0x939b9b]),M.GLASS,17)
  desk.box(-.253,1.069,-.828,.548,.723,.187,tint(ink,k),M.FABRIC)
  if(R()<.589)desk.box(-.542,.794,.038,.413,.054,.289,letter,M.PLANK)
 }
 if(upper&&R()<.292){
  const v=R.b(.339,1.557)
  q.front(0,spire-.5*v,-.174,w+.108,v,panel,M.BLINDS,[0,0,1,v])
 }
}
function shaft(f,x,l){
 const y=(bottom+top)/2,H=top-bottom
 f.box(x,y,.047,.451,H,.135,lip,M.STUCCO,13)
 f.box(x,bottom-.305,-.113,.46,.618,.444,cast,M.STUCCO)
 f.box(x,top-.313,.121,.462,.629,.303,plaster,M.STUCCO)
 if(!l)return
 for(let s of pair)f.box(x+.168*s,y+.152,.121,.086,H-.304,.073,cast,M.STUCCO,13)
 f.front(x,y+.035,.127,.218,H-.205,plaster,M.STUCCO)
 const q=f.sub(x,.314)
 q.box(0,top-.056,-.116,.521,.153,.411,lip,M.STUCCO)
 q.box(0,top-.143,-.074,.503,.063,.423,cast,M.STUCCO)
 q.beam([0,top-.611,-.146],[0,top-.18,.575],.159,.258,lip,M.STUCCO)
}
function elevationWall(f,l,long,side,upper){
 const u=upper?0:set,y=upper?bottom:.073,T=upper?top:bottom
 const q=f.sub(0,-u),width=(long?W:D)-u*2
 const R=rng((side+2)*173+(upper?907:13))
 const centers=long?[...elevation.map(x=>-x).reverse(),0,...elevation]:[-3.657,0,3.657]
 let left=-width/2
 for(let [j,x] of centers.entries()){
  const door=long&&x===0
  const w=door?4.62:upper?1.573:1.514
  const sill=upper?5.312:side===1?.846:side===2?.743:.302
  const sill0=side===2&&x===0&&!upper?ySide:sill
  const spring=upper?12.252:3.443
  wall(q,left,x-w*.5,y,T,plaster)
  if(door){
   if(upper)upperGlass(q,l,x,w,T)
   else canopy(q,l,side)
  }else{
   wall(q,x-w*.5,x+w*.5,y,sill0,plaster)
   const a=opening(q,l,x,w,sill0,spring,.213,T)
   if(side===2&&x===0&&!upper)sideEntry(a,l)
   else officeBay(a,l,R,w,sill0,spring+.216,upper)
  }
  if(upper){
   const mid=j===0?x-1.829:long&&x===0?-3.499:long&&centers[j-1]===0?3.499:(x+centers[j-1])*.5
   shaft(q,mid,l)
   if(l)for(let p of [8.735,8.771])
    q.front((left+x-w*.5)*.5,p,.005,x-w*.5-left,.012,lip,M.STUCCO)
  }
  left=x+w*.5
 }
 wall(q,left,width/2,y,T,plaster)
 if(upper){
  shaft(q,centers.at(-1)+1.829,l)
  if(l)for(let u of [8.735,8.771])q.front((left+width/2)*.5,u,.005,width/2-left,.012,lip)
 }
}

function upperGlass(q,l,x,w,T){
 const Y=5.174,t=T-.946
 wall(q,x-w/2,x+w/2,bottom,Y,plaster)
 wall(q,x-w/2,x+w/2,t,T,plaster)
 for(let s of pair)q.sub(x+s*w/2,-.197,s*h).front(0,(Y+t)*.5,0,.394,t-Y,lip,M.STUCCO)
 q.flat(x,Y,-.197,w,.394,lip,M.CONCRETE)
 const a=q.sub(x,-.239)
 if(l){
  fixed(a,Y,t,w,.594,l)
  for(let x of pair)a.box(x*.897,(Y+t)*.5,.013,.046,t-Y,.089,ink,M.METAL)
  for(let u of [6.973,8.091,9.238,10.684])a.box(0,u,.013,w,.053,.089,dark,M.METAL)
  a.front(0,8.663,-.127,4.782,1.147,ink,M.GLASS)
  a.front(0,(Y+t)*.5,-4,w+.134,t-Y+.2,0x9e9282,M.FABRIC)
  for(let s of pair)a.box(2.251*s,8.671,-2.147,.183,7.299,4.281,cream,M.STUCCO)
  for(let y of [7.74,11.865]){
   a.box(0,y+.259,-2.033,4.57,.247,4.123,0x918f8a,M.STUCCO)
   a.box(-.352,y,-1.359,3.032,.073,.122,0xf6ebd2,M.GLOW)
   a.box(.837,y,-1.994,.122,.07,1.39,0xf4e5cd,M.GLOW)
  }
 }else a.front(0,(Y+t)*.5,0,w,t-Y,0x414c5a,M.GLASS)
}
function sconce(q,l,x,y){
 q.box(x,y,.054,.137,.444,.113,iron,M.METAL)
 if(!l)return
 q.pole(x,.136,y-.205,.412,.075,dark,M.METAL,.074,10)
 for(let s of pair)q.pole(x,.136,y+s*.206,.008,.06,0xffeca6,M.GLOW,.06,10)
}
function sideEntry(q,l){
 const y=ySide
 q.front(0,2.09,-.037,1.532,3.217,0x383d38,M.GLASS)
 q.box(0,1.841,.007,1.448,2.433,.082,dark,M.METAL)
 q.front(0,1.932,.058,1.303,2.139,0x4c5051,M.GLASS)
 if(!l)return
 for(let x of [-.616,.616])q.box(x,1.799,.072,.051,2.324,.064,bronze,M.METAL)
 q.box(.484,1.634,.125,.043,.791,.046,steel,M.METAL)
 for(let v of [1.268,1.934])q.box(.484,v,.092,.042,.039,.099,steel,M.METAL)
 q.box(.976,1.708,.268,.137,.242,.109,dark,M.METAL)
 q.front(.974,1.694,.337,.095,.067,0x48605b)
 q.box(0,y+.012,.119,1.513,.032,.352,steel,M.METAL)
}
function canopy(q,l,side){
 const ground=side===0?yFront:yRear,gl=q.sub(0,-.326)
 const head=side===0?2.772:3.193
 for(let s of pair)q.sub(s*2.31,-.234,s*h).front(0,(ground+bottom)*.5,0,.465,bottom-ground,lip,M.STUCCO)
 q.flat(0,ground+.007,-.176,4.62,.352,stone,M.CONCRETE)
 if(l)fixed(gl,ground,bottom,4.649,.383,l)
 else gl.front(0,(ground+bottom)*.5,0,4.646,bottom-ground,0x555750,M.GLASS)
 for(let s of pair){
  gl.box(s*.953,(ground+bottom)*.5,.024,.086,bottom-ground,.117,dark,M.METAL)
  for(let j=1;j<=3;j++)gl.box(s*1.634,ground+j*(head-ground)*.25,.033,1.292,.063,.093,bronze,M.METAL)
  gl.box(.469*s,ground+.132,.036,.946,.217,.099,dark,M.METAL)
  if(!l)continue
  gl.box(.034*s,(ground+head)*.5,.039,.053,head-ground,.079,dark,M.METAL)
  gl.box(.51*s,ground+1.563,.057,.357,.258,.024,0x3471a0,M.METAL)
  for(let k of [-1,1])gl.front(.511*s,ground+1.573+k*.036,.075,k>0?.179:.276,.024,0xf5f1d8)
  gl.pole(.149*s,.193,ground+.853,.608,.024,steel,M.METAL,.024,7)
  for(let u of [ground+.893,ground+1.416])gl.pipe([.149*s,u,.067],[.149*s,u,.193],.019,steel,M.METAL)
  gl.box(.472*s,head-.034,.041,.944,.101,.129,bronze,M.METAL)
  sconce(q,l,s*3.548,head+.063)
 }
 gl.box(0,head,.046,4.689,.098,.122,bronze,M.METAL)
 if(l===2){
  q.box(2.491,ground+1.499,.062,.114,.206,.117,dark,M.METAL)
  q.front(2.492,ground+1.48,.129,.076,.062,0x8a2f21)
  q.front(2.481,ground+1.773,.038,.162,.134,bronze)
  q.front(-2.576,ground+1.806,.028,.151,.13,bronze)
 }
 if(side)return
 // Low bronze eyebrow with the address above the right end. The
 // letters stand proud of the fascia and cast a thin shadow.
 q.box(0,3.081,1.039,4.759,.512,2.737,0x534b41,M.METAL)
 q.box(0,3.337,1.043,4.793,.061,2.768,tint(rail,.842),M.METAL)
 q.box(0,2.821,1.047,4.747,.047,2.704,dark,M.METAL)
 letters(q,0,3.078,2.423,3.171,.393,'SULLIVAN & CROMWELL LLP',letter,'Sans',634,2)
 letters(q,1.654,3.649,2.399,.831,.626,'550',dark,'Sans',684,1)
 q.box(1.663,3.376,2.352,.934,.044,.079,iron,M.METAL)
 if(l){
  for(let x of [1.413,1.672,1.921])q.box(x,3.428,2.346,.024,.122,.027,dark,M.METAL)
  for(let s of pair){
   q.pipe([s*2.003,4.262,.106],[s*2.003,3.389,2.116],.022,iron,M.METAL,.022,7)
   q.box(s*2.003,4.218,.017,.091,.153,.184,bronze,M.METAL)
   for(let u of [.214,1.867])q.pole(s*1.766,u,2.785,.024,.088,0xffe2b3,M.GLOW,.081,9)
  }
 }
}
function vestibule(f,l){
 const q=f.sub(x0,F,pi)
 if(!l)return
 for(let s of pair){
  q.box(s*2.386,2.213,-8.978,.176,4.202,17.417,0xc6bdb2,M.STUCCO)
  for(let k=0;k<6;k++){
   const p=q.sub(2.295*s,-(1.666+k*2.758),s*h)
   p.box(0,1.488,.024,2.687,2.809,.074,k===3?0x62503e:0xb9ac9c,M.LIMESTONE)
   p.box(0,.262,.067,2.794,.197,.037,cap,M.METAL)
   if(k!==3&&k!==2)continue
   p.box(0,1.537,.063,2.164,2.648,.138,dark,M.METAL)
   for(let j of pair)p.box(.481*j,1.499,.132,.936,2.525,.077,steel,M.METAL)
  }
 }
 q.flat(0,yFront,-8.976,4.719,17.839,0x867f71,M.TRAVERTINE)
 q.flat(0,yRear,-15.143,4.752,5.331,0x978d80,M.LIMESTONE)
 for(let k=0;k<4;k++)q.box(0,.26+.072*k,-11.35-.332*k,4.842,.169+.145*k,.338,stone,M.CONCRETE)
 q.box(0,3.781,-9.098,4.695,.14,17.433,cream,M.STUCCO)
 for(let i=0;i<7;i++)q.box(0,3.688,-1.281-i*2.457,3.751,.046,.093,0xfff2ce,M.GLOW)
 q.flat(0,.182,-1.176,2.468,1.548,dark,M.FABRIC)
 q.box(-1.574,.626,-4.012,1.076,.924,2.139,0x97816e,M.PLANK)
 q.box(-1.572,1.091,-4.007,1.135,.071,2.239,stone,M.STONE)
 q.box(-1.597,1.396,-3.771,.408,.22,.076,dark,M.METAL)
 q.box(-1.593,1.233,-3.763,.06,.319,.047,steel,M.METAL)
}

function hips(q,l){
 // Cross sections of the returns show two breaks in the slope before
 // the high, very shallow white roof. The equipment well interrupts that
 // top plane near the west end.
 const w=67.833,d=21.353,L=30.154,T=6.689,Y=17.708
 q.box(0,13.128,0,w,.157,d,edge,M.STUCCO)
 q.box(0,13.242,0,w+.139,.144,d+.082,plaster,M.STUCCO)
 q.box(0,13.331,0,w+.224,.051,d+.141,lip,M.METAL)
 const rows=[[w/2,d/2,13.358],[31.346,8.081,14.733],[L,T,17.334]]
 for(let side of pair){
  const a=q.sub(0,0,side<0?pi:0)
  for(let k=0;k<2;k++){
   const [s,t,y]=rows[k],[S,V,H]=rows[k+1]
   a.b.quad(a.p(-s,y,t),a.p(s,y,t),a.p(S,H,V),a.p(-S,H,V),k?0x9d523c:terra,M.TILE)
   a.b.quad(a.p(s,y,t),a.p(s,y,-t),a.p(S,H,-V),a.p(S,H,V),k?0x914c3d:0xa85c43,M.TILE)
   if(l)a.pipe([s,y+.022,t],[S,H+.032,V],.104,0xae654d,M.STUCCO,.091,9)
   if(l)a.pipe([s,y+.022,-t],[S,H+.032,-V],.105,0xa76246,M.STUCCO,.091,9)
  }
 }
 q.box(0,17.427,0,L*2,.222,T*2,0xc4b8a9,M.STUCCO,15)
 const skin=0xf0ece3
 for(let [x,X,z,Z] of [[-L,-20.199,-T,T],[-14.685,L,-T,T],[-20.199,-14.685,-T,-2.463],[-20.199,-14.685,4.17,T]])
  q.box((x+X)/2,Y-.134,(z+Z)/2,X-x,.268,Z-z,skin,M.STUCCO,31)
 const pit=q.sub(-17.442,.853)
 pit.box(0,16.444,0,5.573,2.014,6.715,0xacaba5,M.STUCCO,15)
 pit.flat(0,15.811,0,5.595,6.731,0x918d82,M.ROOF)
 if(!l)return
 for(let s of pair){
  for(let k of pair){
   const t=pit.sub(1.046*s,1.003*k)
   t.box(0,16.506,0,2.014,1.541,1.933,0xc6c1b3,M.METAL,31)
   t.pole(0,0,17.292,.084,.739,steel,M.METAL,.732,15)
   if(l===2)for(let j=0;j<7;j++)t.sub(0,0,j*pi/7).box(0,17.39,0,1.393,.031,.032,grey,M.METAL)
  }
  q.box(0,Y+.036,s*T,L*2+.065,.073,.206,lip,M.METAL)
  q.box(s*L,Y+.037,0,.178,.073,T*2-.177,lip,M.METAL)
 }
 // Rolled ends in silhouette, with small variations in the fired glaze.
 if(l===2){
  const R=rng(57627)
  for(let s of pair)for(let [a,b,c] of [[0,d/2,w],[h,w/2,d]]){
   const p=q.sub(0,0,a+(s<0?pi:0)),n=round(c/.265)
   for(let j=0;j<n;j++){
    const x=c*((j+.5)/n-.5)
    p.disk(x,13.392,b+.037,.091,.073,tint(terra,R.b(.779,1.128)),M.STUCCO,6)
   }
  }
 }
}
function architecture(f,l){
 const q=f.sub(x0,z0)
 q.box(0,bottom+.021,0,W,.06,D,lip,M.STUCCO,32)
 for(let [j,a,d] of [[0,pi,D],[1,0,D],[2,-h,W],[3,h,W]]){
  const t=q.sub(0,0,a).sub(0,d*.5)
  for(let upper of [false,true])elevationWall(t,l,j<2,j,upper)
 }
 vestibule(f,l)
 hips(q,l)
}
function approach(f,l){
 const t=f.sub(x0,F,pi)
 t.flat(0,yFront,1.709,7.663,3.462,stone,M.CONCRETE)
 if(l){
  for(let i=-2;i<=2;i++)t.flat(1.527*i,yFront+.005,1.706,.017,3.383,edge)
  t.flat(0,yFront+.004,1.703,7.618,.019,edge)
  t.flat(0,yFront+.012,.237,2.041,.482,cap,M.FABRIC)
 }
 const r=f.sub(x0,B)
 r.box(0,.426,1.664,6.042,.674,3.442,stone,M.CONCRETE)
 for(let i=0;i<4;i++){
  const y=yRear-.1244*(i+1)
  r.box(0,(y+.092)*.5,176.209-B+.322*(i+.5),6.042,y-.092,.322,stone,M.CONCRETE,31)
  if(l)r.box(0,y-.022,176.209-B+.322*(i+1),6.027,.039,.014,edge,M.METAL)
 }
 const p=f.sub(x0+3.02,174.922)
 p.b.quad(p.p(0,yRear,.931),p.p(7.462,.141,.931),p.p(7.462,.141,-.931),p.p(0,yRear,-.931),stone,M.CONCRETE)
 for(let s of pair){
  p.b.quad(p.p(0,.104,s*.931),p.p(7.462,.104,s*.931),p.p(7.462,.141,s*.931),p.p(0,yRear,s*.931),edge,M.CONCRETE,[0,0,s])
  p.beam([0,yRear+.113,.853*s],[7.464,.254,.853*s],.207,.155,stone,M.CONCRETE)
  if(l)for(let k=0;k<=5;k++)p.pole(k*1.491,.859*s,yRear-.1244*k+.191,.754,.026,iron,M.METAL)
  p.pipe([-.147,yRear+.962,.859*s],[7.609,1.093,.859*s],.029,rail,M.METAL)
  const b=r.sub(2.809*s,0)
  b.pipe([0,1.687,2.785],[0,1.687,3.211],.032,rail,M.METAL)
  b.pipe([0,1.687,3.211],[0,1.079,4.767],.032,rail,M.METAL)
  b.pole(0,2.785,yRear,.936,.033,rail,M.METAL)
  b.pole(0,4.767,.146,.929,.033,rail,M.METAL)
 }
 if(l){
  for(let i=-3;i<=3;i++)r.flat(.813*i,yRear+.005,1.626,.019,3.212,edge)
  r.flat(0,yRear+.012,.247,2.123,.523,cap,M.FABRIC)
 }
 const side=f.sub(E,z0,-h)
 side.box(0,.352,1.211,2.688,.578,2.508,stone,M.CONCRETE)
 for(let j=0;j<3;j++){
  const H=ySide-.1245*(j+1)
  side.box(0,(H+.087)*.5,671.418+.319*(j+.5)-E,2.679,H-.087,.319,stone,M.CONCRETE,31)
 }
 for(let s of pair){
  sconce(side,l,s*1.864,2.177)
  const a=side.sub(1.375*s,0)
  a.box(0,.563,1.663,.222,.927,3.329,lip,M.STUCCO)
  a.box(0,1.039,1.663,.261,.067,3.394,stone,M.LIMESTONE)
  for(let x of [.689,2.384])a.pole(0,x,1.046,.461,.021,rail,M.METAL)
  a.pipe([0,1.501,.216],[0,1.501,2.477],.025,rail,M.METAL)
  a.pipe([0,1.501,2.477],[0,1.087,3.36],.026,rail,M.METAL)
 }
}

function urn(q,l,R,topiary){
 const c=0xd9d1be,N=l===2?18:11
 q.pole(0,0,.167,.115,.289,edge,M.STUCCO,.323,N)
 q.pole(0,0,.275,.626,.319,c,M.STUCCO,.496,N)
 q.pole(0,0,.898,.046,.501,0xdfd5c5,M.STUCCO,.508,N)
 q.pole(0,0,.944,.014,.448,soil,M.SOIL,.443,N)
 if(topiary){
  q.pole(0,0,.954,1.383,.038,0x594431,M.BARK,.01,7)
  // A left-handed spiral trimmed from a narrow evergreen. The turns
  // become both tighter and thinner at the tip.
  for(let k=0;k<=12;k++){
   const t=k/12,a=t*pi*4.743,r=.116*(1-.55*t)
   const x=cos(a)*r,z=sin(a)*r,Y=.972+t*1.344
   q.ball(x,Y,z,.174-.104*t,tint(0x3e542d,R.b(.833,1.134)),M.MOSS,.185-.066*t,.18-.118*t,6)
   if(l===2)tuft(q,x,Y-.116,z,.493-.347*t,.284,0x4b652d,R)
  }
  if(l===2)for(let a=0;a<6;a++)tuft(q,.273*cos(a),.936,.274*sin(a),.334,.164,R.pick(greens),R)
 }else{
  for(let k=0;k<(l===2?28:13);k++){
   const z=q.sub(0,0,k*2.396),w=R.b(.026,.057),r=R.b(.057,.441),y=.974+R.b(.63,.746)*(1-r)
   const c=R.pick([0x703728,0x642334,0x883c37,0x4d2633])
   const a=z.p(r*.34-w,1.057,.015),b=z.p(r*.34+w,1.052,.019),d=z.p(r,y,0)
   z.b.tri(z.p(0,.936,0),b,a,c,M.MATTE)
   z.b.tri(a,b,d,c,M.MATTE)
   z.b.tri(a,z.p(r*.34,1.057,-.014),d,tint(c,.817),M.MATTE)
  }
 }
}
function collectionBox(q,l){
 const c=0x253b60,b=0x334e78
 q.box(0,.814,0,.551,.784,.603,c,M.METAL)
 q.pipe([-.273,1.109,0],[.273,1.109,0],.301,c,M.METAL,.301,18)
 for(let s of pair){
  for(let t of pair)q.box(s*.23,.285,t*.244,.047,.307,.067,dark,M.METAL)
  q.box(s*.236,.483,.013,.037,.064,.569,b,M.METAL)
 }
 if(!l)return
 q.box(0,.819,.299,.437,.473,.029,b,M.METAL)
 q.box(0,.862,.316,.236,.091,.014,cast,M.METAL)
 q.front(0,.861,.33,.201,.069,b)
 q.front(0,.754,.329,.121,.062,letter)
 q.box(0,1.198,.304,.463,.138,.077,dark,M.METAL)
 q.box(0,1.256,.369,.432,.148,.071,b,M.METAL)
 q.box(0,1.286,.411,.286,.027,.086,steel,M.METAL)
 q.box(0,.692,-.302,.462,.446,.044,b,M.METAL)
}
const curbBoxes=[
 [676.804,166.621,.563,.637,1.434],
 [676.793,167.317,.563,.637,1.434],
 [676.845,170.263,.769,.686,1.519],
 [676.839,171.228,.645,.578,1.263],
 [676.813,173.845,.614,.647,1.291],
 [676.847,174.632,.609,.647,1.269]
]
function utilities(f,l){
 for(let [j,[x,z,w,d,H]] of curbBoxes.entries()){
  const q=f.sub(x,z,h)
  q.box(0,.135,0,w+.081,.148,d+.068,stone,M.CONCRETE)
  if(j<2){collectionBox(q,l);continue}
  const c=[0x647565,0x7b8b7e,0xe3e2da,0xcba148][j-2]
  q.box(0,H*.5+.15,0,w,H,d,c,M.METAL)
  q.box(0,H+.141,0,w+.034,.054,d+.056,tint(c,.881),M.METAL)
  if(!l)continue
  q.box(0,H*.573+.091,d*.5+.009,w-.051,H*.789,.031,tint(c,.916),M.METAL)
  q.box(.213,.705,d*.5+.042,.034,.114,.027,steel,M.METAL)
  if(j<4){
   q.front(.093,H+.026,d*.5+.042,.267,.073,dark)
   for(let i=0;i<9;i++)q.front(-.052,.385+.035*i,d*.5+.029,.316,.013,ink)
  }else{
   q.front(0,H*.681+.145,d*.5+.036,.441,.323,ink)
   q.front(0,H-.014,d*.5+.042,.381,.075,0xb33c39)
   q.box(0,H*.79,d*.5+.078,.172,.021,.063,steel,M.METAL)
  }
 }
}
function grounds(f,l){
 const R=rng(5501),q=f.sub(x0,F,pi)
 for(let s of pair){
  urn(q.sub(s*2.68,.955),l,R,false)
  urn(q.sub(s*3.996,.834),l,R,true)
  q.pole(s*2.431,2.567,yFront,.839,.073,steel,M.METAL,.073,9)
  q.pole(s*2.431,2.567,.978,.067,.077,dark,M.METAL)
  q.box(s*17.913,.133,1.527,28.164,.066,3.188,soil,M.SOIL,31)
  q.box(s*17.821,.182,3.144,28.171,.138,.119,edge,M.CONCRETE,31)
  if(!l)continue
  for(let i=0;i<28;i++){
   const x=s*(4.79+i*.997)
   const v=R.b(1.556,2.74)
   bush(q,x,.167,v,R.b(.489,.893),R.b(.381,.682),R.pick(greens),R,l,R()<.141?0xe9dbc9:0)
   if(l===2)tuft(q,x,.168,R.b(.617,1.587),R.b(.323,.657),R.b(.347,.664),R.pick(greens),R)
  }
 }
 q.box(-.968,.69,1.671,.206,1.071,.201,bone,M.METAL)
 q.box(-.969,1.094,1.747,.112,.121,.064,ink,M.METAL)
 q.front(-.967,1.114,1.784,.078,.048,0xacc3c0)
 q.box(-1.497,.639,.832,.417,.9,.387,cap,M.METAL)
 q.pole(-1.497,.832,1.067,.069,.243,steel,M.METAL,.241,10)
 const t=f.sub(E,z0,-h)
 t.flat(0,.143,2.624,21.006,5.248,stone,M.CONCRETE)
 for(let s of pair){
  t.box(s*5.917,.14,1.683,8.797,.124,3.015,soil,M.SOIL,31)
  t.box(s*5.985,.297,3.227,8.86,.292,.175,lip,M.STUCCO)
  for(let j of [1.554,10.274])t.box(s*j,.276,1.705,.158,.254,3.044,edge,M.STUCCO)
  if(!l)continue
  for(let j=0;j<11;j++){
   const x=s*(2.127+j*.754)
   bush(t,x,.214,R.b(1.777,2.872),R.b(.459,.669),R.b(.237,.645),R.pick(greens),R,l)
   if(l===2)tuft(t,x,.212,R.b(.69,1.449),.689,.476,R.pick(greens),R)
  }
  t.flat(5.149*s,.149,4.164,.018,1.807,edge)
 }
 const rear=f.sub(x0,B)
 for(let s of pair){
  rear.flat(18.213*s,.145,.751,29.477,1.532,stone,M.CONCRETE)
  if(l)for(let i=0;i<15;i++)rear.flat(s*(4.355+i*1.945),.152,.711,.024,1.393,edge)
 }
 f.flat(603.512,.146,163.981,.982,19.731,stone,M.CONCRETE)
 utilities(f,l)
}
function groundsWalls(f,g){
 for(let s of pair){
  for(let [x,z,r] of [[2.68,.955,.408],[3.996,.834,.411],[2.431,2.567,.073]])g.disc(x0-s*x,F-z,r)
  g.rect(f,x0+s*18.309,F-1.571,26.738,2.293,.084)
  g.rect(f,x0+2.809*s,176.701,.064,2.035,.076)
  g.rect(f,643.203,174.922+s*.854,7.589,.113,.07)
  g.rect(f,E+1.642,z0+s*1.375,3.328,.197,.083)
  g.rect(f,E+1.737,z0+s*5.931,3.026,8.544,.058)
 }
 for(let [x,z,w,d] of curbBoxes)g.rect(f,x,z,d,w,.067)
 g.disc(x0+.968,F-1.671,.142)
 g.rect(f,x0+1.497,F-.832,.426,.392,.053)
 g.rect(f,x0-3.027,B+1.608,.107,3.176,.056)
 g.rect(f,x0+3.024,B+.455,.107,.974,.072)
}
export function sullivan550(b,r,l,g){
 const f=new Frame(b)
 lot550(f,l,g)
 if(g){groundsWalls(f,g);return}
 architecture(f,l)
 approach(f,l)
 grounds(f,l)
}
