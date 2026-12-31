// 227 was a separate shop. The old entry now frames a view along the
// display furniture. Walk in through the side passage at 221.
import {T} from './mesh.js'
import {M,pi} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glass,glazing} from './display.js'
import {course} from './millwork.js'
import {gallery,passage,rail,galleryEnd,displayCases,rearRoom,lights227} from './uniTheatreWalkPlan.js'
import {transom} from './uniTheatreWalkBooth.js'
import {gild,bronze,honey,ebony,walnut,cream,oak,ochre,plaster,glow,
 floor,frieze,framed,chandelier,sconce} from './uniTheatreWalkDecor.js'
import {calendar,filmName,filmYear,poster,fallsStudy} from './uniTheatreWalkPrints.js'

const metal=M.METAL,wood=M.PLANK,sides=[-1,1],iron=0x332f2c,trim=0x494644
const chalk=0xf7f1e5,biscuit=0xe4c189,half=3.58,jamb=-3.497,height=4.441

function archiveWindows(f,l){
 // Street side. The black cross-rail and transoms sit in front of the
 // recessed French doors. A second pane closes each poster vitrine.
 const q=f.sub(0,.17),W=7.62
 q.box(0,5.158,-.058,W,1.718,.27,chalk,M.STUCCO)
 q.box(0,4.551,-.596,W,.235,1.293,plaster,M.STUCCO)
 for(let s of sides){
  q.box(s*3.483,2.207,-.609,.633,4.429,1.037,plaster,M.STUCCO)
  q.box(s*3.485,2.99,-.025,.646,6.026,.288,chalk,M.STUCCO)
  q.box(s*3.493,.239,.011,.636,.517,.342,0xb2a99a,M.STONE)
  q.box(s*3.486,5.991,.009,.649,.228,.336,chalk,M.STONE)
  q.box(s*3.486,6.143,-.028,.693,.112,.395,chalk,M.STONE)
  q.box(s*2.799,5.175,.133,.207,.118,.166,iron,metal)
  q.front(s*2.799,5.175,.225,.161,.067,0xe5d3ab,metal)
 }
 course(q,0,4.428,.041,W,chalk,[[.021,.112,.126],[.088,.039,.205,.877],[.154,.094,.246],
  [.245,.103,.281,.946],[.332,.074,.362],[.403,.071,.435,.886],[.463,.068,.508],[1.591,.071,.181]])
 if(l){
  for(let j=-26;j<=26;j++)q.box(j*.138,4.586,.289,.058,.124,.111,chalk,M.STUCCO,61)
  for(let j=-6;j<=6;j++)q.box(j*.52,4.798,.393,.199,.082,.119,0xeee7d9,M.STUCCO)
 }
 q.box(0,3.048,-.561,6.394,.247,1.204,iron,wood)
 q.box(0,3.223,-.018,6.364,.152,.146,trim,wood)
 for(let y of [3.008,3.167,3.283,4.309])q.box(0,y,.061,6.377,.053,.152,iron,wood)
 for(let [x,w]of [[-2.283,1.691],[0,2.824],[2.283,1.691]])glazing(q,x,w,3.315,4.266,1,iron,l,-.035,0,.073,.61)
 for(let s of sides){
  const a=q.sub(s*2.283,0)
  a.box(0,.276,-.421,1.736,.611,1.085,trim,M.STONE)
  a.box(0,.573,-.436,1.79,.062,1.131,iron,wood)
  a.box(0,1.74,-1.077,1.823,2.789,.16,plaster,M.STUCCO)
  a.front(0,1.792,-.998,1.705,2.431,0x211f21,M.MATTE)
  for(let k of sides){
   a.box(k*.853,1.604,-.487,.121,3.151,1.126,iron,wood)
   a.box(k*.801,1.785,.066,.043,2.401,.087,trim,wood)
   a.box(0,1.783+k*1.158,.07,1.661,.059,.091,trim,wood)
   if(l===2)a.box(k*.762,1.781,-.694,.014,2.341,.025,bronze,metal)
  }
  framed(a.sub(0,-.707),l,s<0?'dance':'care',1.764,1.334,2.016)
  glass(a,0,1.593,.613,2.94,-.022,.267)
  if(l){
   for(let j=1;j<6;j++)a.front(0,.04+j*.081,.126,1.582,.012,0x241f1e)
   a.box(0,2.842,-.348,1.321,.031,.082,glow,M.GLOW)
   for(let x of [-.432,.432])a.pole(x,-.66,2.716,.233,.006,bronze,metal,.006,5)
  }
 }
 const d=f.sub(0,-.95)
 d.flat(0,.003,.556,2.817,1.129,0x62554b,M.SLATE)
 d.box(0,2.612,0,2.892,.691,.171,iron,wood)
 d.box(0,2.312,0,1.969,.128,.201,oak,wood)
 for(let s of sides){
  d.box(s*1.199,1.136,0,.503,2.317,.169,iron,wood)
  if(l)for(let t of [0,pi]){
   const p=d.sub(s*1.199,0,t)
   p.front(0,1.169,.089,.332,2.044,trim,wood)
   p.front(0,1.169,.094,.253,1.951,iron,wood)
  }
  const p=d.sub(s*.476,0)
  glazing(p,0,.847,.439,2.228,2,oak,l,0,0,.052,.336)
  for(let j=1;j<4;j++)p.box(0,.439+.444*j,0,.866,.042,.097,oak,wood)
  for(let a of sides)p.box(a*.432,1.151,0,.086,2.26,.134,oak,wood)
  p.box(0,.208,0,.961,.436,.138,oak,wood)
  p.front(0,.224,.073,.733,.261,walnut,wood)
  p.front(0,.224,.078,.662,.203,oak,wood)
  p.box(0,1.071,0,.917,.062,.182,bronze,metal)
  if(l){
   p.box(0,1.072,.112,.856,.033,.046,gild,metal)
   p.box(0,1.092,-.113,.856,.033,.044,gild,metal)
   p.disk(-s*.434,.953,.069,.023,.023,gild,metal,9)
  }
 }
}

function archiveLabel(k){
 return pic('227 index '+k,128,55,g=>{
  g.fillStyle='#f5efe4';g.fillRect(0,0,128,55)
  textFit(g,k==='guide'?'Theatre program':filmName(k),64,17,116,15,'Serif',710,'#302525')
  textFit(g,k==='guide'?'November 2026':String(filmYear(k)),64,38,73,11,'Narrow',500,'#492f24',10)
 })
}
function caseSide(q,l,w,index){
 const edge=.861,y=.941,H=1.394
 const p=(x,z,v)=>q.p(x,H+(y-H)*z/edge+v,z)
 const sheet=(x,z,v,W,D,c,m,uv)=>q.b.quad(p(x-W/2,z+D/2,v),p(x+W/2,z+D/2,v),
  p(x+W/2,z-D/2,v),p(x-W/2,z-D/2,v),c,m,null,uv)
 sheet(0,.43,-.022,w,.86,0x563529,M.FABRIC)
 q.box(0,.857,.828,w,.127,.073,honey,wood)
 q.box(0,.844,.834,w,.046,.091,walnut,wood)
 q.box(0,.925,.818,w,.069,.089,oak,wood)
 for(let s of sides){
  const u=s*(w/2-.037)
  q.beam([u,H,.009],[u,y,.863],.072,.082,honey,wood)
  const a=s*w*.5
  q.b.tri(p(a,.031,-.022),q.p(a,.857,.034),p(a,.85,-.039),0xaf7747,wood)
  if(l)q.beam([u,H-.072,.044],[u,y-.066,.842],.026,.082,bronze,metal)
 }
 if(!l)return
 const titles=[['hat','robe','time','fleet','dance'],['rio','gay','care','robe','hat'],
  ['belge','italy','arret','bus','window'],['dozen','louis','lady','veil','ship']][index]
 for(let j=0;j<5;j++){
  const k=titles[j],x=(j-2)*.573
  const h=j===2?.51:.437,u=j%2?.321:.357
  sheet(x,u,-.012,h*.771,h,0xfceccf,M.POSTER,j===2&&index===0?calendar():poster(k))
  sheet(x,.701,-.013,.211,.082,0xfff2db,M.SIGN,archiveLabel(j===2&&index===0?'guide':k))
  for(let a of [-.201,.202]){
   const x0=x+h*.336*Math.sign(a),z=u+a
   q.box(x0,H+(y-H)*z/edge-.01,z,.013,.007,.014,gild,metal)
  }
 }
 sheet(0,.422,.017,w-.092,.789,0x180000,78,[0,0,1,1])
 for(let x of [-.776,.776])q.beam([x,H+.023,0],[x,y+.027,.845],.019,.026,gild,metal)
 q.box(0,H+.024,.021,w,.061,.068,honey,wood)
 q.box(0,H-.024,.057,w-.146,.024,.022,glow,M.GLOW)
}

// One pierced trestle is used at each end. The two C-scrolls continue
// into curled feet so the silhouette stays open right through the case.
const maple=0xd4ab7a,lightOak=0xc39668
function legOutline(){
 const a=new T.Path()
 a.moveTo(-.686,.782)
 a.lineTo(-.508,.782)
 a.bezierCurveTo(-.557,.624,-.34,.622,-.414,.406)
 a.bezierCurveTo(-.494,.246,-.321,.177,-.12,.251)
 a.lineTo(-.115,.764);a.lineTo(.115,.764);a.lineTo(.12,.251)
 a.bezierCurveTo(.321,.177,.494,.246,.414,.406)
 a.bezierCurveTo(.34,.622,.557,.624,.508,.782)
 a.lineTo(.686,.782)
 a.bezierCurveTo(.485,.671,.483,.596,.536,.446)
 a.bezierCurveTo(.621,.255,.439,.204,.489,.142)
 a.bezierCurveTo(.54,.103,.56,.238,.597,.159)
 a.bezierCurveTo(.655,.023,.54,.014,.473,.015)
 a.bezierCurveTo(.339,.012,.414,.127,.332,.119)
 a.lineTo(.192,.103);a.lineTo(.144,.142)
 a.bezierCurveTo(.092,.167,.105,.072,0,.078)
 a.bezierCurveTo(-.105,.072,-.092,.167,-.144,.142)
 a.lineTo(-.192,.103);a.lineTo(-.332,.119)
 a.bezierCurveTo(-.414,.127,-.339,.012,-.473,.015)
 a.bezierCurveTo(-.54,.014,-.655,.023,-.597,.159)
 a.bezierCurveTo(-.56,.238,-.54,.103,-.489,.142)
 a.bezierCurveTo(-.439,.204,-.621,.255,-.536,.446)
 a.bezierCurveTo(-.483,.596,-.485,.671,-.686,.782)
 const rim=a.getPoints(5)
 return [rim,T.ShapeUtils.triangulateShape(rim,[])]
}
const [outline,faces]=legOutline()
function trestle(q,l){
 if(!l){
  for(let x of [-.481,.481])q.box(x,.386,0,.116,.751,.107,lightOak,wood)
  return
 }
 const p=(j,z)=>q.p(outline[j].x,outline[j].y,z*.059)
 for(let s of sides){
  for(let [i,j,k]of faces)q.b.tri(p(i,s),p(j,s),p(k,s),s>0?maple:lightOak,wood,[-q.v*s,0,q.u*s])
  q.box(0,.447,s*.069,.138,.421,.02,lightOak,wood)
  q.box(0,.447,s*.073,.102,.393,.023,maple,wood)
 }
 for(let i=0;i<outline.length;i++){
  const j=(i+1)%outline.length
  q.b.quad(p(i,-1),p(i,1),p(j,1),p(j,-1),honey,wood)
 }
 q.box(0,.188,.071,.132,.063,.032,bronze,metal)
 q.disk(0,.188,.093,.039,.026,gild,metal,12)
 if(l===2){
  q.box(0,.193,.102,.053,.016,.029,bronze,metal)
  for(let s of sides)q.disk(.058*s,.188,.097,.009,.009,gild,metal,8)
 }
}
function gable(a,w,l){
 const q=a.sub(0,w/2)
 const y=x=>1.373-.514*x
 for(let s of sides){
  const p=(x,y,z)=>q.p(s*x,y,z)
  q.b.quad(p(0,.855,.01),p(.848,.855,.01),p(.848,y(.848),.01),p(0,y(0),.01),maple,wood,[-q.v,0,q.u])
  if(!l)continue
  // Two raised panels in each half of the gable.
  for(let [x,X]of [[.059,.391],[.446,.754]]){
   const h=y(x)-.05,H=y(X)-.05
   q.b.quad(p(x,.903,.012),p(X,.903,.012),p(X,H,.012),p(x,h,.012),honey,wood,[-q.v,0,q.u])
   q.b.quad(p(x+.014,.918,.016),p(X-.014,.918,.016),p(X-.014,H-.017,.016),p(x+.014,h-.022,.016),lightOak,wood,[-q.v,0,q.u])
   if(l===2){
    q.beam([s*x,h,.021],[s*X,H,.021],.009,.012,maple,wood)
    q.box(s*(x+X)/2,.903,.016,X-x,.009,.011,0x926444,wood)
   }
  }
  q.beam([0,1.375,.001],[s*.841,.931,.001],.036,.054,lightOak,wood)
 }
 q.box(0,1.107,.014,.058,.526,.014,maple,wood)
 q.box(0,.862,.01,1.721,.042,.039,lightOak,wood)
 q.box(0,1.404,-.004,.184,.053,.073,oak,wood)
 q.box(0,1.421,-.003,.146,.024,.094,honey,wood)
}
function vitrine(f,l,i){
 const [d,w]=displayCases[i],a=f.sub(0,-d)
 a.box(0,.827,0,1.746,.093,w+.031,maple,wood)
 a.box(0,.784,0,1.715,.053,w-.088,honey,wood)
 a.box(0,.213,0,.087,.104,w-.429,oak,wood)
 for(let s of sides){
  const t=a.sub(0,0,s===1?0:pi)
  gable(t,w,l)
  trestle(t.sub(0,w/2-.228),l)
  caseSide(a.sub(0,0,s*pi/2),l,w,2*i+(s>0?1:0))
 }
 a.box(0,1.409,0,.184,.049,w+.033,oak,wood)
 a.box(0,1.426,0,.149,.033,w+.039,lightOak,wood)
}
function coffer(f,l,x,d,w,D){
 const q=f.sub(x,-d)
 q.box(0,height+.093,0,w,.174,D,plaster,M.STUCCO)
 const n=Math.round(w/.791)
 for(let j=1;j<n;j++){
  const u=w*(j/n-.5)
  q.box(u,height-.073,0,.138,.161,D,0xc9a576,wood)
  if(l)q.box(u,height-.138,0,.183,.047,D,0x926f4a,wood)
 }
 const span=D>11?4.408:D*.947
 const m=D>11?3:1
 for(let j=0;j<=m;j++){
  const a=q.sub(0,(j-m*.5)*span)
  a.box(0,height-.227,0,w,.481,.242,0xeacfa7,M.STUCCO)
  if(l)a.box(0,height-.472,0,w,.057,.279,0xcab089,M.STUCCO)
  if(l)for(let s of sides){
   const v=a.sub(s*(w/2-.09),0)
   v.box(0,height-.576,0,.306,.279,.392,biscuit,M.STUCCO)
   v.box(0,height-.691,0,.241,.1,.324,cream,M.STUCCO)
   v.box(0,height-.753,0,.179,.079,.228,ochre,M.STUCCO)
  }
 }
}

const east=['ghost','life','city','horizon','beach','louis','falls','star','nightfall','hot','cats','picnic','night','lake']
const west=['time','bus','sing','dance','speed','river','robe','moon','window','jewel','care','shop','gay','heaven']
function frontHall(f,l){
 const D=galleryEnd-.952
 floor(f,l,0,.952+D*.5,7.178,D,true)
 coffer(f,l,0,.952+D*.5,7.29,D)
 for(let s of sides){
  const a=f.sub(s*half,0,s*pi/2),p=s<0?west:east
  a.box(-s*(.952+D*.5),height*.5,-.108,D+.143,height,.221,plaster,M.STUCCO)
  a.box(-s*(.952+D*.5),.113,.022,D,.222,.058,ebony,wood)
  a.box(-s*(.952+D*.5),3.727,.024,D,.187,.091,biscuit,M.STUCCO)
  frieze(a,l,-s*(.952+D*.5),3.729,.073,D,.173)
  let j=0
  for(let d of [2.848,4.002,5.152,8.038,9.196,10.346]){
   for(let y of [1.336,2.803])framed(a.sub(-s*d,.012),l,p[j++],y,.934,1.39)
  }
  framed(a.sub(-s*6.616,.012),l,p[12],2.011,1.462,2.26)
  framed(a.sub(-s*12.698,.012),l,p[13],2.061,1.636,2.442)
 }
 const q=f.sub(0,-galleryEnd)
 const doorX=(jamb+rail)/2,width=rail-jamb
 q.box((rail+half)*.5,2.251,0,half-rail,4.517,.156,plaster,M.STUCCO)
 q.box((rail+half)*.5,.108,.084,half-rail,.218,.061,ebony,wood)
 q.box(doorX,3.793,0,width+.019,1.559,.173,plaster,M.STUCCO)
 q.box(jamb-.05,2.245,0,.116,4.505,.171,plaster,M.STUCCO)
 for(let s of sides)q.box(doorX+s*width/2,1.206,0,.091,2.428,.168,walnut,wood)
 transom(q.sub(doorX,0,0,2.366),l,width,.691,.136)
 q.box(doorX,3.241,.096,.584,.192,.093,0x53744a,metal)
 sign(q,doorX,3.237,.147,.469,.123,'EXIT',cream,'Sans',720,14,true)
 framed(q.sub(-.157,.087),l,'general',2.051,1.143,1.756)
 framed(q.sub(1.966,.087),l,'rio',2.051,1.143,1.756)
 for(let d of lights227)chandelier(f.sub(0,-d),l,2.89,height,.778)
 for(let i=0;i<displayCases.length;i++)vitrine(f,l,i)
}
function narrowWall(q,l,width,n,collection){
 q.box(0,1.493,-.081,width,3.116,.162,plaster,M.STUCCO)
 q.box(0,.084,.029,width,.171,.061,ebony,wood)
 q.box(0,.833,.127,width-.012,.039,.051,gild,metal)
 for(let x of [-width/2+.121,0,width/2-.121]){
  q.box(x,.451,.12,.023,.739,.042,bronze,metal)
  q.box(x,.813,.077,.023,.019,.132,bronze,metal)
 }
 for(let i=0;i<n;i++){
  const x=width*((i+.5)/n-.5)
  framed(q.sub(x,.013),l,collection[i],1.732,.456,1.117,false,true)
 }
}

function passageway(f,l){
 const [a,b]=passage,D=a-galleryEnd,Q=b-a
 floor(f,l,(jamb+rail)*.5,(a+galleryEnd)/2,rail-jamb,D,true)
 floor(f,l,-.188,(a+b)/2,7.575,Q,true)
 // The north jamb turns into the lobby. The opposite wall spans to
 // the rear room door, leaving the whole cross-passage unobstructed.
 f.box(-3.768,1.518,-a,.573,3.087,.158,plaster,M.STUCCO)
 f.box(-3.784,1.518,-b,.456,3.087,.158,plaster,M.STUCCO)
 f.box(-3.92,2.726,-(a+b)/2,.179,.617,Q+.092,plaster,M.STUCCO)
 f.box((jamb+rail)*.5,3.148,(galleryEnd+a)*-.5,rail-jamb+.117,.182,D+.05,plaster,M.STUCCO)
 f.box(-.203,3.126,(a+b)*-.5,7.82,.196,Q+.167,plaster,M.STUCCO)
 narrowWall(f.sub(jamb,-(galleryEnd+a)*.5,-pi/2),l,D,4,['hot','night','jewel','beach'])
 narrowWall(f.sub(rail,-(galleryEnd+a)*.5,pi/2),l,D,4,['ghost','time','rio','shop'])
 narrowWall(f.sub((half+rail)/2,-a,pi),l,half-rail,7,['falls','heaven','window','picnic','lake','moon','star'])
 narrowWall(f.sub(half,-(a+b)*.5,pi/2),l,Q,3,['dance','bus','nightfall'])
 for(let d of [16.326,19.138])for(let x of d<18?[-2.646]:[-1.604,2.11]){
  f.pole(x,-d,2.948,.121,.113,bronze,metal,.151,10)
  f.ball(x,2.944,-d,.127,glow,M.GLOW,.064,.127,8)
 }
}

function caption(q,k,l,y,w,subtitle){
 if(!l)return
 const uv=pic('227 caption '+k,273,99,g=>{
  g.fillStyle='#f6f0e4';g.fillRect(0,0,273,99)
  textFit(g,filmName(k).toUpperCase(),136,26,249,18,'Narrow',630,'#25202a',4)
  textFit(g,subtitle,136,55,241,16,'Serif',440,'#382f24')
  textFit(g,String(filmYear(k)),136,78,156,12,'Narrow',410,'#4d4137',10)
 })
 q.box(0,y,.032,w+.024,w*.361+.024,.052,bronze,metal)
 q.front(0,y,.062,w,w*.361,0xfff9eb,M.POSTER,uv)
}
function feature(q,l){
 // The dark exhibition board carries a large image, a small poster
 // in the bottom corner and a three-line label pinned below.
 q.box(0,2.137,.007,2.01,3.751,.042,0x292426,M.MATTE)
 q.box(0,2.161,.042,1.782,2.409,.043,cream,wood)
 if(!l)return
 q.front(0,2.161,.068,1.749,2.376,0xfff4e7,M.POSTER,fallsStudy())
 q.front(.641,1.277,.074,.367,.556,0xffede3,M.POSTER,poster('falls'))
 for(let s of sides)for(let t of sides)q.disk(s*.872,2.163+t*1.19,.079,.012,.012,gild,metal,8)
 caption(q.sub(0,.027),'falls',l,.741,.646,'Marilyn Monroe  •  Joseph Cotten')
}

function backHall(f,l){
 const d=passage[1],D=rearRoom-d
 floor(f,l,0,d+D/2,7.248,D,true)
 coffer(f,l,0,d+D/2,7.279,D)
 for(let s of sides){
  const a=f.sub(s*half,-d-D/2,s*pi/2)
  a.box(0,height/2,-.121,D+.045,height,.246,plaster,M.STUCCO)
  a.box(0,.12,.033,D,.239,.078,walnut,wood)
  const list=s<0?['ship','veil','dozen']:['italy','arret','belge']
  const titles=s<0?['Warner Baxter','Ann Todd  •  James Mason','Clifton Webb  •  Myrna Loy']:
   ['Rear Window  •  Italian','Bus Stop  •  French','French  •  Dutch']
  for(let i=0;i<3;i++){
   const p=a.sub((i-1)*1.922,.016)
   framed(p,l,list[i],2.13,1.467,2.236)
   caption(p,list[i],l,.767,.568,titles[i])
  }
  chandelier(f.sub(1.674*s,-d-D*.5),l,2.971,height,.649)
 }
 const a=f.sub(0,-d),x=-.416,span=2.156
 a.box(-2.531,2.246,0,2.138,4.496,.176,plaster,M.STUCCO)
 a.box(2.119,2.246,0,2.914,4.496,.176,plaster,M.STUCCO)
 a.box(x,3.69,0,span,1.46,.174,plaster,M.STUCCO)
 transom(a.sub(x,0,0,2.306),l,span,.676,.153)
 for(let s of sides)a.box(x+s*span/2,1.147,0,.096,2.325,.142,walnut,wood)
 framed(a.sub(2.121,.094),l,'cats',1.592,1.003,1.545)
 framed(a.sub(-2.516,.094),l,'star',1.592,1.003,1.545)
 const q=f.sub(0,-rearRoom)
 q.box(0,height/2,-.09,7.261,height,.181,plaster,M.STUCCO)
 q.box(0,.117,.035,7.261,.23,.075,walnut,wood)
 for(let s of sides){
  const r=q.sub(s*1.13,.02)
  if(s===1)feature(r,l)
  else{
   framed(r,l,'lady',2.166,1.681,2.538)
   caption(r,'lady',l,.714,.638,'Audrey Hepburn  •  Rex Harrison')
  }
  sconce(q.sub(s*2.697,.02),l,2.432,true)
 }
}
function shell227(f){
 const a=7.61/2,front=5.704,rear=6.142
 f.b.quad(f.p(-a,front,.064),f.p(a,front,.064),f.p(a,rear,-30.563),f.p(-a,rear,-30.563),0x9e9992,M.GRAVEL)
 for(let s of sides){
  f.b.quad(f.p(s*a,4,.051),f.p(s*a,4,-30.563),f.p(s*a,rear,-30.563),f.p(s*a,front,.051),chalk,M.STUCCO)
 }
 f.box(0,2.796,-28.741,7.574,5.612,3.548,plaster,M.STUCCO)
 f.box(0,3.533,-30.513,7.589,5.082,.049,plaster,M.STUCCO)
 f.box(-1.301,6.396,-19.763,1.269,.782,2.41,0xa69d89,metal)
 f.box(-1.301,6.836,-19.763,1.352,.146,2.557,0xc8bea9,metal)
}
export function archive(b,rec,l){
 const f=gallery(b)
 shell227(f)
 archiveWindows(f,l)
 frontHall(f,l)
 passageway(f,l)
 backHall(f,l)
}
