// The first houses south of Hawthorne, on both sides of Emerson.
// Use a single local frame for the roof survey, porch and garden gate.
import {emersonRoofs} from '../geo/emersonRoofs.js'
import {edge,Frame} from './mesh.js'
import {M,pi,rng,tint,abs,min,max,round,cos,sin,hypot,atan2} from './palette.js'
import {roof,roofProfile,wall,clearance} from './roof.js'
import {entry,finishes} from './houseform.js'
import {frontGarden} from './frontgarden.js'
import {clipped} from './lincolnDetails.js'
import {course,sconce,transomDoor,downspout} from './woodwork.js'
import {sash,stairs,lathe,spindles} from './carpentry.js'
import {bush,pots,tuft,fence} from './garden.js'

const ivory=0xf3f1e4,cream=0xefe6cc,coal=0x30302b,cedar=0x754128
const glass=0x7b8781,gravel=0x95856c,slate=0x494748,pewter=0x615f5b
const leaf=[0x3c5431,0x53642d,0x475534,0x596436,0x668347]
export const emersonNorth={51542:bungalow,51497:terrace,51498:upperHip,57535:corner,51493:crossGable,51494:rosebrook}

const walks={
 // First step centre, garden walk width, run to foot of steps, sill level
 51542:[2.647,1.446,1.246,.842],
 51497:[-.677,2.669,3.259,.679],
 51498:[-.604,1.687,.759,.513],
 57535:[-3.511,1.451,1.475,.852],
 51493:[1.147,1.664,2.371,1.282],
 51494:[3.733,1.472,1.202,.915]
}

export function hawthorneFronts(d){
 if(d.hawthorneFronts)return
 d.hawthorneFronts=true
 // The front gardens include shrubs from the canopy survey. A few
 // of the low returns belong to stairs or a porch railing.
 const clear=[]
 for(const row of d.b){
  const id=row[0],plan=walks[id]
  if(!plan)continue
  const [x,w,run,B]=plan,lot=row[11],z=lot[2][0]+.335
  const e=edge(row[4],row[5]),f=new Frame(null,e.cx,e.cz,e.a)
  clear.push([f,x,w,run,z,id])
  lot[3]=[w,[x,.056,x,z]]
  if(id===57535)lot[3]=[w,[x,.052,x,1.794,x+.137,2.565,x+.471,3.177,x+.908,4.183,x+1.251,5.023,x+1.318,z]]
  if(id===51493)lot[3]=[w,[x,.067,x,2.622,x+.098,3.675,x+.413,4.903,x+.594,z]]
  if(id===51494){
   // One shared drive lies between the two older houses.
   lot[2][3]=null
   lot[3]=[w,[x,.046,x,2.861,4.027,4.265,4.378,z]]
  }
  if(id===51542)lot[2][3]=[-5.843,8.497]
  lot[6]=[run,B]
  lot[5]=[]
  for(const edge of lot[4])if(edge[0]!==5&&edge[0]!==6)edge[0]=0
 }
 if(d.shrub){
  let cuts=d.shrub,out=[]
  for(let i=0;i<cuts.length;i+=3){
   let keep=true
   for(const [f,x,w,run,z,id] of clear){
    const X=cuts[i]/8-f.x,Z=cuts[i+1]/8-f.z
    const u=f.u*X+f.v*Z,v=f.u*Z-f.v*X
    if(v<-.437||v>z+.19)continue
    if(abs(u-x)<w*.5+.839||id===51497&&abs(u)<5.379&&v<run)keep=false
   }
   if(keep)out.push(cuts[i],cuts[i+1],cuts[i+2])
  }
  d.shrub=out
 }
}

// Where a front is stepped, cut the wall only below the porch ceiling.
// The opening returns are built by the individual elevation routines.
function shell(b,row,l,nav,body,trim,shingles,ceiling=0,side=M.CLAP){
 const [id]=row,[angle,outline,survey]=emersonRoofs[id]
 const [dx,width,run,B]=walks[id]
 let o=finishes(row),a=entry(b,row,o),f=a.f
 o.trim=trim;o.mission=id===51493
 frontGarden(a,o,l,nav)
 if(nav){
  nav.rect(f,dx,run*.5,width+.096,run,.055)
  return f
 }
 const model={0:0,1:0,9:[angle],10:survey}
 roof(b,model,l,{color:body,side,trim,shingles,finish:M.ROOF})
 for(let i=0;i<outline.length*.5;i++){
  const e=edge(outline,i),q=f.sub(e.cx,e.cz,e.a),prof=roofProfile(model,i,e.w)
  const opening=i===0&&ceiling
  const base=opening||B
  wall(q,prof,base,body,side,opening?null:0x988469)
  if(l){
   if(!opening)q.box(0,B-.039,.037,e.w+.036,.149,.137,tint(body,.879),M.PLANK)
   for(let s of [-1,1]){
    let y=prof[s<0?0:prof.length-1][1]-.174
    if(y>base+.07)q.box(s*(e.w*.5-.067),(base+y)*.5,.036,.139,y-base,.108,trim,M.PLANK)
   }
  }
  if(!i||!l||e.w<1.596||id===51494&&i<3||id===51493&&i===2)continue
  const n=max(1,round(e.w/3.282))
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*e.w
   const W=min(e.w/n-.577,j%3===2?1.663:1.216)
   const cap=clearance(prof,x,W+.24)
   for(let y of [base+1.471,base+4.482]){
    if(y+.943>cap)continue
    if(id===51498&&i===1&&j===0)continue
    sash(q,x,y,.018,W,1.507,W>1.47?2:1,trim,l,1,glass)
   }
  }
  if(e.w>5.42)downspout(q,e.w*.5-.217,.044,prof.at(-1)[1]-.16,trim,l,.278)
 }
 return f
}

function front(f,left,right,z,B,H,c,trim,l){
 const x=(left+right)*.5,w=right-left
 f.front(x,(H+B)*.5,z,w,H-B,c,M.CLAP)
 f.front(x,B*.5,z,w,B,tint(c,.829),M.STUCCO)
 if(l){
  f.box(x,B-.02,z+.023,w+.076,.142,.113,tint(c,.934),M.PLANK)
  for(let u of [left+.049,right-.049])f.box(u,(H+B)*.5,z+.036,.119,H-B,.125,trim,M.PLANK)
  course(f,x,z,w-.211,B+.063,H-.063,c,l,.136)
 }
}
function deck(f,left,right,near,back,B,c,t,l){
 const x=(left+right)*.5,w=right-left,z=(near+back)*.5,d=near-back
 f.box(x,B*.5,z,w,B-.093,d,tint(c,.723),M.PLANK,31)
 f.box(x,B-.045,z,w+.042,.097,d+.031,c,M.PLANK)
 f.box(x,B-.079,near,w+.05,.141,.115,t,M.PLANK)
 if(l===2)for(let u=left+.143;u<right;u+=.135)f.flat(u,B+.009,z,.009,d-.027,tint(c,.67),M.PLANK)
}

function outside(f,x1,x2,z,h,l,nav,paint=ivory){
 const q=f.sub((x1+x2)*.5,z)
 if(nav)nav.rect(q,0,0,x2-x1,.105)
 else fence(q,x2-x1,0,paint,rng(39.7*x1),l,h)
}

function canted(f,x,z,Z,w,fw,B,H,body,trim,l,bayW,bayH,panes=1){
 const W=w*.5,T=fw*.5,q=f.sub(x,0),C=(H+B)*.5
 for(let [u,v,X,V] of [[-W,Z,-T,z],[-T,z,T,z],[T,z,W,Z]]){
  const d=hypot(X-u,V-v),g=q.sub((u+X)*.5,(v+V)*.5,atan2(V-v,X-u))
  const face=V===v
  front(g,-d*.5,d*.5,0,B,H,body,trim,l)
  const width=face?min(bayW,d-.307):d-.279
  sash(g,0,C+.021,.021,width,bayH,face&&width>1.968?2:1,trim,l,panes,glass)
  if(l)g.box(0,C-bayH*.5-.174,.088,d+.015,.087,.164,trim,M.PLANK)
  q.b.tri(q.p(0,H,Z-.049),q.p(u,H,v+.011),q.p(X,H,V+.011),body,M.PLANK,[0,1,0])
 }
}


function bungalow(b,row,l,nav){
 const body=0x94a7a0,trim=0xe2e6db,porch=0x6f827a
 const f=shell(b,row,l,nav,body,trim,0x585454,3.212)
 if(nav)return
 const q=f.sub(0,-.013),B=.842,Y=3.212,r=rng(206)
 // Sheltered bay in the left half and a short porch on the right.
 canted(q,-2.427,-.016,-.942,3.822,2.106,B,Y,body,trim,l,1.512,1.578,1)
 front(q,-.516,4.352,-1.876,B,Y,body,trim,l)
 const left=q.sub(-.516,-1.424,-pi*.5)
 front(left,-.483,.48,0,B,Y,body,trim,l)
 for(let [x,s] of [[-4.307,-1],[4.317,1]]){
  const t=q.sub(x,-.919,s*pi*.5)
  front(t,-.942,.938,0,B,Y,body,trim,l)
 }
 deck(q,-.572,4.374,.061,-1.898,B,0x7b806e,trim,l)
 q.box(1.887,Y-.041,-.918,4.95,.083,1.919,trim,M.PLANK)
 q.box(0,Y-.065,.003,8.845,.213,.222,porch,M.PLANK)
 q.box(0,Y+.047,.054,8.861,.071,.219,trim,M.PLANK)
 sash(q,.685,2.081,-1.855,1.721,1.438,2,trim,l,1,glass)
 transomDoor(q.sub(2.647,-1.864),.006,B,0xbca56f,trim,l,4)
 stairs(q.sub(2.647,.094),1.642,B,l,trim,false,.287,0x9e8875)
 q.box(.627,1.297,-.144,2.226,.953,.224,body,M.CLAP)
 q.box(.627,1.799,-.129,2.311,.092,.307,trim,M.PLANK)
 q.box(3.911,1.303,-.131,.802,.942,.229,body,M.CLAP)
 q.box(3.911,1.797,-.131,.893,.093,.312,trim,M.PLANK)
 for(let x of [-.331,4.086]){
  q.box(x,2.351,-.117,.248,1.582,.251,porch,M.PLANK)
  q.box(x,1.031,-.117,.401,1.669,.419,body,M.PLANK)
  q.box(x,1.89,-.117,.464,.101,.461,trim,M.PLANK)
  for(let s of [-1,1])if(x<3||s<0)q.beam([x,2.537,-.109],[x+s*.526,3.118,-.109],.133,.126,trim,M.PLANK)
 }
 sash(q,.058,4.387,.047,1.522,.529,3,trim,l,1,glass)
 if(!l)return
 for(let x of [-3.339,-1.983,.079,2.204,3.384]){
  const y=5.788-abs(x-.06)*.487
  q.box(x,y-.31,.267,.172,.213,.821,porch,M.PLANK)
  q.beam([x,y-.808,.062],[x,y-.281,.572],.129,.118,trim,M.PLANK)
 }
 for(let s of [-1,1]){
  const x=2.647+.88*s
  q.pipe([x,.391,1.145],[x,1.007,1.145],.026,trim,M.METAL)
  q.pipe([x,1.007,1.145],[x,1.569,.058],.026,trim,M.METAL)
  q.pipe([x,1.569,.059],[x,.889,.044],.026,trim,M.METAL)
 }
 for(let j=-1;j<=1;j++)bush(q,-2.322+j*.876,.149,r.b(.394,.667),.511,r.b(.517,.779),r.pick(leaf),r,l)
 sconce(q,1.889,2.644,-1.845,l)
 if(l===2){
  q.box(.043,3.887,.148,1.923,.123,.316,porch,M.PLANK)
  for(let x of [-.696,.768])q.beam([x,3.596,.081],[x,3.861,.241],.104,.095,porch,M.PLANK)
  pots(q,1.253,-.592,r,l,.459,0xc2572d,B+.008)
 }
}

function parasol(q,x,z,y,c,l){
 const h=2.192,R=1.232
 q.pole(x,z,y+.021,h,.021,0x75523a,M.PLANK)
 q.pole(x,z,y+.028,.072,.236,coal,M.METAL)
 q.pole(x,z,y+.827,.072,.574,0x806046,M.PLANK,.571,13)
 const t=q.sub(x,z,0,y+h)
 for(let i=0;i<8;i++){
  const u=i*pi/4,v=(i+1)*pi/4
  let X=R*cos(u),Z=R*sin(u),U=R*cos(v),V=R*sin(v)
  const paint=tint(c,i%2?1.079:.947)
  t.b.tri(t.p(0,0,0),t.p(X,-.408,Z),t.p(U,-.408,V),paint,M.FABRIC,[0,1,0])
  t.b.quad(t.p(X,-.401,Z),t.p(U,-.401,V),t.p(U,-.492,V),t.p(X,-.492,Z),paint,M.FABRIC)
  if(l===2)t.pipe([0,-.24,0],[X*.876,-.367,Z*.876],.014,ivory,M.METAL)
 }
}

function terrace(b,row,l,nav){
 const body=0x858a8b,trim=0xebeadf
 const f=shell(b,row,l,nav,body,trim,pewter)
 clipped(f,l,nav,[[-5.375,3.243,-2.494,3.243,.581,.863],[1.203,3.203,4.59,3.203,.787,1.182]],0x4d6031)
 if(nav){
  nav.rect(f,-.429,1.2,9.553,2.373,.042)
  return
 }
 const q=f.sub(0,-.131),r=rng(212),B=.679,Y=3.647
 for(let s of [-1,1]){
  const x=-.677+s*.717
  transomDoor(q.sub(x,.019),0,B,0x554538,trim,l,2)
  sash(q,x,4.954,.037,1.029,2.138,1,trim,l,2,glass,false)
 }
 for(let x of [-3.722,2.749]){
  for(let y of [2.131,5.102])sash(q,x,y,.066,2.481,1.776,2,trim,l,1,glass)
 }
 // A two-sided dormer above the front terrace, with paired dark openings.
 const dormer=f.sub(-1.298,.579)
 sash(dormer,0,7.559,.012,2.609,.721,2,trim,l,2,0x494e4b,false)
 dormer.box(0,7.052,.042,3.384,.132,.225,trim,M.PLANK)
 dormer.box(0,8.092,-.053,3.679,.141,.596,trim,M.PLANK)
 dormer.box(0,8.182,-.082,3.707,.062,.686,pewter,M.METAL)
 for(let s of [-1,1])dormer.box(s*1.563,7.56,.023,.149,.953,.157,trim,M.PLANK)
 const x0=-5.175,x1=4.572
 deck(q,x0,x1,2.504,-.038,B,0x965d3f,trim,l)
 stairs(q.sub(-.677,2.54),3.287,B,l,trim,false,.282,0x984e33)
 q.box(-.303,Y-.093,1.248,9.931,.218,2.693,trim,M.PLANK)
 q.box(-.303,Y-.153,2.493,9.944,.259,.262,0xd5d5c3,M.PLANK)
 q.box(-.303,Y+.015,1.267,9.917,.051,2.634,0x827e72,M.PLANK)
 let xs=[-5.037,-2.39,1.081,4.465]
 for(let [i,x]of xs.entries()){
  q.box(x,(B+Y)*.5,2.344,.209,Y-B,.217,trim,M.PLANK)
  q.box(x,Y+.477,2.344,.247,.947,.243,trim,M.PLANK)
  q.box(x,Y+.972,2.344,.291,.063,.299,ivory,M.PLANK)
  q.box(x,Y+.998,2.344,.228,.034,.246,pewter,M.METAL)
  if(!i)continue
  const w=x-xs[i-1]-.211,mid=(x+xs[i-1])*.5
  spindles(q,mid,2.343,Y+.024,w,.923,trim,l,false)
  if(i!==2)spindles(q,mid,2.343,B,w,.881,trim,l,false)
 }
 for(let x of [xs[0],xs[3]]){
  const t=q.sub(x,1.171,pi*.5)
  spindles(t,0,0,Y+.019,2.316,.931,trim,l,false)
 }
 if(!l)return
 q.box(-.271,6.287,.118,10.354,.144,.138,trim,M.PLANK)
 parasol(q,-3.667,1.052,Y+.018,0x303a64,l)
 parasol(q,2.627,1.258,Y+.018,0x467963,l)
 for(let x of [-4.411,3.844])pots(q,x,1.843,r,l,.634,0xb44637,Y+.049)
 if(l===2){
  for(let i=0;i<4;i++){
   q.box(-.664,.941+.258*i,.152,.095,.149,.092,0x987244,M.METAL)
   q.box(-.664,.955+.258*i,.201,.079,.017,.02,coal,M.IRON)
  }
  for(let x of [-2.161,.848])sconce(q,x,2.421,.04,l)
  q.box(-4.869,.564,3.622,.676,.87,.689,0x5494af,M.PLANK)
  q.box(-4.869,1.038,3.622,.747,.097,.752,0x487a96,M.PLANK)
  for(let x of [-5.119,-4.628])q.ball(x,.219,3.917,.098,coal,M.MATTE,.103,.107,6)
  for(let i=0;i<7;i++)bush(q,r.b(-4.661,-3.928),1.29,r.b(3.37,3.914),.462,.704,r.pick(leaf),r,l)
  q.pole(-4.253,3.502,.135,1.751,.064,0x674633,M.BARK)
 }
}


function crossGable(b,row,l,nav){
 const paint=0xcdbf9d,trim=0xf3eedc,B=1.282,H=4.114
 const f=shell(b,row,l,nav,paint,trim,slate,H)
 const q=f.sub(0,-.19),r=rng(213)
 const hedge=[[-5.254,5.739,-2.602,5.739,.912,.871],[-5.718,1.279,-5.718,5.124,1.429,.724]]
 clipped(f,l,nav,hedge,0x465631)
 if(nav){
  nav.rect(f,-1.76,.164,4.21,.52)
  nav.rect(f,-2.541,6.653,6.629,.131)
  nav.rect(f,4.481,6.653,3.683,.131)
  return
 }
 // The lower bay is a clipped corner under the front of the gable.
 canted(q,-1.877,.491,-.348,4.401,2.217,B,H,paint,trim,l,1.886,1.833,1)
 front(q,.332,4.056,-2.309,B,H,paint,trim,l)
 front(q.sub(.316,-1.315,-pi*.5),-.997,1.016,0,B,H,paint,trim,l)
 front(q.sub(4.012,-1.159,pi*.5),-1.172,1.172,0,B,H,paint,trim,l)
 front(q.sub(-4.129,-.169,-pi*.5),-.233,.168,0,B,H,paint,trim,l)
 deck(q,.183,4.071,.307,-2.314,B,0x716356,trim,l)
 q.box(-.065,H-.017,.108,8.458,.23,.922,trim,M.PLANK)
 q.box(2.166,H-.055,-1.243,3.791,.128,2.401,trim,M.PLANK)
 q.box(2.156,H+.006,-1.073,3.923,.072,2.714,pewter,M.METAL)
 transomDoor(q.sub(1.184,-2.31),0,B,0x915332,trim,l,1)
 sash(q,2.906,2.642,-2.274,1.424,1.63,1,trim,l,1,glass)
 for(let x of [.212,2.097,3.899]){
  q.box(x,2.621,.232,.147,2.794,.158,trim,M.PLANK)
  q.box(x,1.641,.232,.208,.743,.204,trim,M.PLANK)
  q.box(x,3.873,.232,.193,.135,.185,trim,M.PLANK)
 }
 spindles(q,3.013,.233,B,1.685,.903,trim,l,false)
 spindles(q.sub(3.892,-1.01,pi*.5),0,0,B,2.282,.897,trim,l,false)
 stairs(q.sub(1.147,.367),1.718,B,l,trim,true,.312,0x726353)
 // Paired tall sash at the cross-gable. Scalloped shingles above
 // the bevel siding and the narrow return of the rake boards.
 const g=q.sub(-.707,.028)
 for(let x of [-.529,.529])sash(g,x,5.629,.044,.868,1.804,1,trim,l,1,glass)
 g.box(0,6.658,.089,2.302,.109,.201,trim,M.PLANK)
 g.box(0,4.568,.078,2.284,.119,.207,trim,M.PLANK)
 if(l){
  course(q,-.12,.008,7.546,4.251,4.819,paint,l,.146)
  for(let j=0;j<14;j++){
   const y=5.167+j*.188,w=(7.888-y)/.79
   if(w<.123)continue
   for(let s of [-1,1]){
    const start=y<6.739?1.119:.016
    if(w<=start)continue
    g.front((start+w)*.5*s,y,.027,w-start,.188,0xbdac87,M.SHAKE)
    if(l===2){
     const n=Math.max(1,round((w-start)/.156)),d=(w-start)/n
     for(let k=0;k<n;k++){
      const x=s*(start+d*(k+.5))
      g.disk(x,y-.083,.042,d*.483,.067,tint(0xc6b68f,r.b(.953,1.062)),M.SHAKE,8)
     }
    }
   }
  }
  for(let s of [-1,1]){
   let X=s<0?-3.768:4.503
   g.beam([0,7.963,.367],[X,7.963-abs(X)*.764,.367],.178,.161,trim,M.PLANK)
  }
  sconce(q,.211,3.31,.339,l)
  for(let i=0;i<17;i++){
   const x=i*.292-4.323,z=r.b(.876,1.455)
   if(x<-.158)bush(q,x,.142,z,r.b(.191,.346),r.b(.384,.764),r.pick(leaf),r,l,i%3?0:0xe4c4b2)
  }
  for(let i=0;i<14;i++)bush(q,r.b(2.593,4.44),.141,r.b(.654,2.173),.398,r.b(.633,1.11),r.pick(leaf),r,l,0xf0ddd0)
  if(l===2){
   pots(q,-.269,2.474,r,l,.904,0xeaab9c,.142)
   q.box(-.168,1.193,2.168,.427,.361,.341,0x817568,M.METAL)
   q.box(-.168,1.35,2.19,.454,.085,.428,coal,M.IRON)
   q.pole(-.168,2.193,.155,.886,.043,0x584932,M.PLANK)
  }
 }
 const garage=q.sub(6.091,-8.01)
 garage.front(0,1.309,.061,3.503,2.317,trim,M.PLANK)
 garage.front(0,1.253,.081,3.331,2.193,0x797064,M.PLANK)
 if(l)for(let i=-2;i<=2;i++)garage.front(0,1.32+i*.393,.104,3.302,.024,0x554f45)
 // Narrow dark pickets with an opening lined up with the walk.
 for(let [x,w]of [[-2.541,6.629],[4.481,3.683]]){
  const t=f.sub(x,6.653)
  for(let y of [.328,1.012])t.box(0,y,0,w,.054,.074,coal,M.IRON)
  const n=Math.ceil(w/(l===2?.137:.195))
  for(let k=0;k<=n;k++){
   let x=(k/n-.5)*w
   t.box(x,.646,.022,.032,1.052,.029,coal,M.IRON)
   if(l===2)t.pole(x,.023,1.163,.092,.032,coal,M.IRON,.004,5)
  }
 }
}

function fan(q,l){
 const x=0,y=5.073,russet=0x7d4f3a
 q.box(0,y-.042,.079,2.956,.119,.18,0x2d4236,M.PLANK)
 for(let i=0;i<16;i++){
  const a=i*pi/16,u=(i+1)*pi/16
  q.b.tri(q.p(x,y,.114),q.p(cos(a)*.922,y+sin(a)*.612,.114),q.p(cos(u)*.922,y+sin(u)*.612,.114),
   i%2?0xc2b290:0xd4c39e,M.PLANK,[-q.v,0,q.u])
  if(l)q.beam([cos(a)*.145,y+sin(a)*.109,.138],[cos(a)*.931,y+sin(a)*.61,.138],.028,.038,russet,M.PLANK)
 }
 q.disk(x,y+.06,.174,.197,.174,russet,M.PLANK,14)
 if(l)q.ball(.012,y+.106,.183,.093,0xc49263,M.PLANK)
}
function pendant(q,x,y,z,c,t,l){
 q.pole(x,z,y-.376,.28,.047,c,M.PLANK,.078,8)
 q.ball(x,y-.347,z,.089,t,M.PLANK,.096,.094,7)
 if(l===2){
  q.pole(x,z,y-.483,.128,.012,c,M.PLANK,.061,7)
  q.pole(x,z,y-.223,.048,.084,t,M.PLANK,.082,8)
 }
}

function rosebrook(b,row,l,nav){
 const paint=0xc9a080,trim=0x543f33,green=0x324b3c,biscuit=0xdabe94,B=.915,H=4.437
 const f=shell(b,row,l,nav,paint,green,0x654e43,H)
 clipped(f,l,nav,[[-1.858,2.005,1.879,2.005,1.388,.889],[5.657,2.278,7.516,2.278,1.186,1.056]],0x364923)
 outside(f,-2.618,3.441,5.789,1.117,l,nav)
 outside(f,5.278,9.428,5.789,1.117,l,nav)
 if(nav)return
 const q=f.sub(0,-.246),r=rng(225)
 canted(q,.006,.054,-1.431,4.481,2.154,B,H,paint,trim,l,1.461,2.051,1)
 for(let s of [-1,1]){
  let t=q.sub(s*2.212,-.694,pi*.5*s)
  front(t,-.736,.736,.005,B,H,paint,green,l)
  q.beam([0,6.036,.435],[s*2.616,4.434,.435],.202,.194,green,M.PLANK)
  q.beam([0,5.936,.401],[s*2.61,4.313,.401],.052,.153,biscuit,M.PLANK)
  pendant(q,s*2.205,H,.231,green,biscuit,l)
 }
 q.box(0,H-.069,.138,4.966,.263,.321,green,M.PLANK)
 q.box(0,H+.054,.195,5.066,.062,.329,biscuit,M.PLANK)
 fan(q,l)
 const p=f.sub(0,-2.464)
 transomDoor(p.sub(3.733,.04),0,B,0x65362c,trim,l,3)
 sash(p,5.911,2.413,.055,1.401,1.812,1,trim,l,2,glass)
 deck(f,2.302,7.017,-.163,-2.511,B,0x7b5646,green,l)
 f.box(4.651,3.718,-1.345,4.928,.164,2.65,green,M.PLANK)
 const apron=f.sub(4.627,-.098)
 apron.b.quad(apron.p(-2.53,3.773,.119),apron.p(2.532,3.773,.119),apron.p(2.532,4.182,-2.422),apron.p(-2.53,4.182,-2.422),0x73513d,M.ROOF)
 apron.box(0,3.69,.095,5.081,.135,.163,green,M.PLANK)
 const xs=[2.629,4.872,6.865]
 for(let x of xs){
  lathe(f,x,-.228,B,2.726,.133,green,l,true)
  if(l<1)continue
  for(let s of [-1,1]){
   if(x===xs[0]&&s<0||x===xs[2]&&s>0)continue
   // Jigsaw corner bracket with a curled inside edge.
   let last=null
   for(let i=0;i<=11;i++){
    const t=i/11,alpha=3.92-5.94*t
    const p=[x+s*(.374+(.32-.269*t)*cos(alpha)),3.284+(.32-.269*t)*sin(alpha),-.227]
    if(last)f.pipe(last,p,.031,biscuit,M.PLANK,.033,6,false)
    last=p
   }
   f.beam([x,3.027,-.233],[x+s*.568,3.599,-.233],.076,.099,green,M.PLANK)
   pendant(f,x+s*.579,3.591,-.223,green,biscuit,l)
  }
 }
 if(l){
  spindles(f,5.878,-.199,B,1.784,.821,green,l)
  spindles(f.sub(6.858,-1.398,pi*.5),0,0,B,2.003,.855,green,l)
  for(let i=1;i<=22;i++){
   const x=2.567+i*.181
   f.pole(x,-.211,3.384,.216,.023,biscuit,M.PLANK)
  }
  f.box(4.704,3.373,-.212,4.303,.052,.087,green,M.PLANK)
  sconce(p,4.528,2.754,.037,l)
  pots(f,5.318,-.691,r,l,.711,0xceb197,B+.042)
  for(let i=0;i<8;i++)bush(f,r.b(-1.612,2.702),.146,r.b(3.166,5.163),r.b(.329,.646),r.b(.456,1.124),r.pick(leaf),r,l,0xdb9b97)
 }
 // Raised rooms behind the original front gable.
 for(let x of [2.994,5.554])sash(f,x,6.047,-4.138,1.269,1.162,1,trim,l,1,glass)
 f.box(1.722,5.987,-3.03,.641,2.969,.661,biscuit,M.STUCCO)
 f.box(1.722,7.463,-3.03,.799,.182,.818,green,M.STONE)
 stairs(f.sub(3.733,-.147),1.682,B,l,green,true,.272,0x926c55)
}


function upperHip(b,row,l,nav){
 const paint=0x817e78,stone=0xbfae94,trim=0xe9dec3,H=3.136,B=.513
 const f=shell(b,row,l,nav,paint,trim,0x635953,H)
 if(nav)return
 const r=rng(220)
 front(f,-4.918,4.809,-2.265,B,H,paint,trim,l)
 for(let s of [-1,1]){
  front(f.sub(s<0?-4.882:4.761,-1.321,s*pi*.5),-.949,.947,0,B,H,paint,trim,l)
 }
 deck(f,-4.927,4.815,.052,-2.339,B,0x756e59,trim,l)
 stairs(f.sub(-.604,.145),1.982,B,l,trim,false,.302,0x928671)
 transomDoor(f.sub(-.604,-2.244),.001,B,0x464a46,trim,l,1)
 f.box(-.055,H+.023,-1.094,9.867,.128,2.407,trim,M.PLANK)
 f.box(-.055,H-.059,-.11,9.881,.282,.293,stone,M.PLANK)
 f.box(-.055,H+.003,.031,9.921,.086,.071,trim,M.PLANK)
 for(let x of [-4.477,-1.892,.646,4.359]){
  // Twin uprights on an extended low pier.
  f.box(x,B+.213,-.098,.531,.568,.451,stone,M.STUCCO)
  for(let s of [-1,1]){
   f.box(x+s*.127,1.989,-.117,.161,2.091,.207,trim,M.PLANK)
   f.box(x+s*.127,2.946,-.117,.216,.135,.275,trim,M.PLANK)
  }
 }
 sash(f,-3.246,1.806,-2.213,1.618,1.73,1,trim,l,1,glass)
 sash(f,2.131,1.923,-2.216,2.588,1.645,2,trim,l,1,glass)
 sash(f,-.429,5.343,-2.362,1.586,1.668,2,trim,l,2,glass)
 // Projecting bargeboards and the deep eave at the upper return.
 const g=f.sub(-.442,-2.008)
 for(let s of [-1,1]){
  const a=[0,6.977,.032],b=[s*3.041,6.023,.032]
  g.beam(a,b,.156,.633,trim,M.PLANK)
  g.beam([0,7.076,.071],[s*3.08,6.113,.071],.059,.826,pewter,M.METAL)
  g.box(s*2.817,6.074,-3.231,.501,.131,6.913,trim,M.PLANK)
  g.box(s*3.034,6.045,-3.269,.094,.188,6.914,trim,M.PLANK)
  g.box(s*2.459,5.248,-.357,.153,1.901,.169,trim,M.PLANK)
  if(l===2)for(let j=0;j<9;j++)g.box(s*2.766,5.966,-.524-.731*j,.492,.099,.073,trim,M.PLANK)
 }
 for(let x of [-2.986,2.177]){
  let u=f.sub(x,-4.697,x<0?pi*.5:-pi*.5)
  for(let a of [-1.256,.888])sash(u,a,5.233,.028,1.149,1.341,1,trim,l,1,glass)
 }
 if(!l)return
 for(let x of [-1.487,.263])sconce(f,x,2.264,-2.229,l)
 for(let x of [-4.867,-2.262,2.274,3.903])bush(f,x,.144,.746,.431,r.b(.293,.609),r.pick(leaf),r,l)
 if(l===2){
  for(let x of [-3.417,3.706])pots(f,x,-.592,r,l,.823,0xfdf2ce,B+.017)
  for(let i=0;i<23;i++)tuft(f,r.b(.983,3.739),.147,r.b(.359,1.233),.418,r.b(.269,.486),r.pick(leaf),r)
 }
}

function corner(b,row,l,nav){
 const paint=0x84939a,trim=0xe3ddca,B=.852,Y=3.62
 const f=shell(b,row,l,nav,paint,trim,0x675f54,Y)
 if(nav)return
 // The shaded corner has a long band of square upper lights set
 // above panelled siding, with a deeper return over the entry.
 front(f,-5.501,-4.688,-.132,B,Y,paint,trim,l)
 front(f,-4.688,-1.983,-1.809,B,Y,paint,trim,l)
 for(let [s,x]of [[-1,-4.689],[1,-1.984]])front(f.sub(x,-.963,s*pi*.5),-.832,.866,0,B,Y,paint,trim,l)
 front(f,-1.981,5.265,-.132,B,Y,paint,trim,l)
 deck(f,-4.647,-1.946,.207,-1.812,B,0x938671,trim,l)
 transomDoor(f.sub(-3.511,-1.748),0,B,cedar,trim,l,1)
 stairs(f.sub(-3.511,.216),1.685,B,l,trim,true,.313)
 f.box(-3.354,Y-.052,-.939,2.806,.143,2.067,trim,M.PLANK)
 for(let x of [-4.512,-2.177])lathe(f,x,.055,B,Y-B-.146,.152,trim,l)
 f.box(-.171,Y-.023,-.048,10.903,.276,.285,trim,M.PLANK)
 for(let x of [-.003,3.307])sash(f,x,2.258,-.107,2.534,1.616,2,trim,l,1,glass)
 for(let [x,w] of [[-3.649,2.67],[-.562,2.054],[3.024,3.725]]){
  sash(f,x,5.347,-.069,w,1.723,w>2.8?3:2,trim,l,-3,glass,false)
  if(!l)continue
  f.box(x,4.074,-.05,w+.144,.582,.063,tint(paint,.917),M.PLANK)
  for(let s of [-1,1])f.box(x+s*(w*.5+.065),5.103,-.022,.114,2.881,.176,trim,M.PLANK)
 }
 f.box(.342,8.787,-5.733,.761,2.561,.742,0x978776,M.BRICK)
 if(!l)return
 f.box(.351,10.061,-5.729,.907,.169,.882,gravel,M.STONE)
 const r=rng(205)
 for(let i=0;i<16;i++)bush(f,r.b(-1.623,3.875),.139,r.b(1.374,5.584),r.b(.492,1.143),r.b(.656,1.865),r.pick(leaf),r,l,i%4?0:0xddd6b8)
 sconce(f,-2.626,2.671,-1.737,l)
}
