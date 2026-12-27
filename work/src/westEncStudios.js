import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'


// The studio with a long eave is taller than the small curved roof
// across the rear of the parcel. The entries face a narrow walk east.
const studio=b=>village(b).sub(134.52,-84.876,-.01763)
const charcoal=0x39434e,blueGrey=0x59616b,graphite=0x454e56,cement=0x9a9890
const dark=0x29343a,silverGrey=0xa6a9a9,plum=0x767275,warm=0xc78753,white=0xf5f3e9
const maple=0xae8354,ochre=0xd09e41,olive=0x7e8447,canvas=0xc0a779
const padded=0x414753,goldPaper=0xd1bc65,ash=0x5c564d,teal=0x396373
const courtY=.189
const court=surface([144.195,-84.271,144.097,-102.46,141.193,-102.546,141.183,-108.539,148.297,-108.651,148.008,-99.21,147.845,-86.392,147.584,-83.433,144.351,-83.408],courtY,0xb6aca0)
const entryWalk=surface([134.068,-83.79,144.282,-84.048,144.427,-82.126,134.082,-82.209],.169,0xbfb6a6)
export const studioGrade=(x,z)=>court.at(x,z)??entryWalk.at(x,z)
const practice=f=>f.sub(9.689,-11.356,-pi/2)
const table=[-.612,1.073]
const chairs=[[-1.528,1.011,-.972],[.334,1.014,.918]]
const junipers=[[1.053,-.271,5.313,1.965],[7.582,-.414,4.219,1.687]]
const spur=[145.688,-84.526,.134]
export function studioFoot(g,r){
 if(r[0]!==51589)return false
 const f=studio(null),q=practice(f)
 g.rect(f,4.923,-9.048,9.573,16.187)
 g.rect(f,3.588,-20.249,7.368,6.117)
 g.rect(f,7.102,-29.171,14.174,11.924)
 for(let [x,z]of junipers)g.post(f,x,z,.186)
 g.rect(f,4.807,-.22,9.351,1.156,.05)
 for(let [x,z,a]of chairs)g.rect(q.sub(x,z,a),0,0,.721,.711)
 g.rect(q,...table,.677,.636)
 g.rect(q,-.603,.296,1.667,.486)
 g.post(q,-2.537,.481,.315)
 g.rect(q,1.874,.379,1.177,.492)
 g.rect(q,5.171,.317,1.104,.478)
 g.rect(q,2.714,.513,.134,.927)
 g.rect(q,3.871,.514,.117,.931)
 g.rect(f,10.104,-2.149,.505,1.347)
 g.post(village(null),...spur)
 return true
}
export function studioGuests(dine,stand){
 const f=studio(null),p=practice(f)
 dine(p.sub(...chairs[1],courtY),31)
 stand(f.sub(10.846,-5.478,pi-.121),25)
}


function planter(p,x,z,w,l,r,spill=false){
 let v=p.sub(x,z)
 v.box(0,.526,0,w,.708,.466,0x323638,M.METAL)
 v.box(0,.851,0,w+.062,.073,.502,dark,M.METAL)
 v.flat(0,.894,0,w-.06,.412,0x4d3f35,M.SOIL)
 for(let i=0;i<ceil(w/.282);i++){
  const a=.131-w/2+.25*i
  bush(v,a,.879,0,.175,r.b(.244,.516),r.pick([0x588049,0x677541,0x789455]),r,l)
  if(l&&spill){
   let d=r.b(.226,.517),b=0
   for(let j=0;j<5;j++){
    const y=.913-d*(j/4)
    v.pipe([a+b,y,.282],[a+b-.037,y-.068,.307],.008,olive,M.PLANK)
    b+=(r()-.5)*.044
    v.disk(a+b,y,.315,.023,.031,tint(olive,1.145),M.MATTE,6)
   }
  }
 }
}
function chair(f,l){
 const oak=0xb48351
 f.box(0,courtY+.379,-.011,.687,.153,.661,padded,M.FABRIC)
 f.box(0,courtY+.626,-.276,.648,.463,.122,ochre,M.FABRIC)
 for(let s of [-1,1]){
  const x=s*.347
  f.box(x,courtY+.571,-.013,.085,.042,.696,oak,M.PLANK)
  f.box(x,courtY+.266,.258,.036,.537,.051,graphite,M.METAL)
  f.beam([x,courtY,-.261],[x,courtY+.863,-.328],.056,.036,graphite,M.METAL)
  f.box(x,courtY+.301,0,.046,.092,.631,graphite,M.METAL)
 }
 if(l)for(let j=0;j<8;j++)f.box(j*.081-.286,courtY+.751,-.341,.067,.27,.034,oak,M.PLANK)
}
function seating(f,l){
 const p=practice(f),r=rng(51282)
 for(let d of chairs)chair(p.sub(...d),l)
 let u=p.sub(...table)
 u.box(0,courtY+.676,0,.654,.046,.58,0x514b41,M.PLANK)
 for(let s of [-1,1])for(let t of [-1,1])u.box(s*.277,courtY+.325,t*.26,.037,.65,.043,dark,M.METAL)
 u.box(.075,courtY+.729,.042,.411,.044,.318,ochre,M.PLANK)
 u.sub(.122,.064,.178).flat(0,courtY+.753,0,.281,.205,white)
 u.pole(-.202,-.126,courtY+.698,.107,.041,dark,M.METAL)
 u.pole(-.202,-.126,courtY+.799,.017,.041,ash,M.MATTE)
 planter(p,-.603,.296,1.667,l,r)
 planter(p,1.874,.379,1.173,l,r,true)
 planter(p,5.171,.317,1.103,l,r,true)
 pots(p,-2.537,.481,r,l,.956,0,courtY)
}


function hinged(p,k,l){
 const whiteDoor=k===0,c=whiteDoor?white:0xf1cb13
 const leaf=p.sub(whiteDoor?2.714:3.871,.064,1.529)
 const r=leaf.sub(.466,.025,0,courtY)
 r.box(0,.561,0,.932,1.115,.062,c,M.METAL)
 r.box(0,2.092,0,.932,.145,.063,c,M.METAL)
 for(let s of [-1,1])r.box(.414*s,1.566,0,.104,.913,.063,c,M.METAL)
 glass(r,0,.724,1.108,2.001,.027,.26)
 for(let d of [-1,1]){
  let q=d<0?r.sub(0,-.042,pi):r.sub(0,.042)
  q.front(0,1.658,.005,.51,.506,white)
  sign(q,0,1.657,.018,.267,.144,whiteDoor?'hya':'FGA',whiteDoor?0x7da333:0x695b39,whiteDoor?'Sans':'Serif',whiteDoor?716:520,1)
  if(l){
   q.box(.361*d,1.059,.019,.093,.188,.051,dark,M.METAL)
   q.box(.296*d,.953,.044,.154,.031,.042,silver,M.CHROME)
   if(whiteDoor){
    q.box(0,.449,.009,.311,.1,.032,graphite,M.METAL)
    q.front(0,.451,.03,.237,.052,iron)
   }
   q.box(.327*d,.228,.019,.026,.291,.026,silver,M.METAL)
   q.box(.33*d,.104,.031,.038,.049,.091,graphite)
  }
 }
}
// The ground-floor office sits behind continuous transoms and planters.
// Drawing tables, short partitions and study models are seen in glimpses
// from the door and east glazing.
function drawingRoom(q,l){
 room(q,15.891,2.978,8.934,0x93938e,0x8e7e71,white,courtY,.173)
 if(!l)return
 for(let n=0;n<3;n++){
  let d=q.sub(.93-3.484*n,-n*.389-3.579,n%2===0?.094:-.091)
  d.box(0,1.137,-.444,2.718,.756,.08,0xb0af9c,M.FABRIC)
  d.box(0,.94,0,2.637,.073,.927,white,M.STONE)
  d.box(-.889,.627,0,.627,.669,.882,graphite,M.METAL)
  d.box(1.171,.628,0,.106,.661,.881,dark,M.METAL)
  tablet(d,.366,.207,1.002,l)
  d.box(-.626,1.321,-.129,.863,.534,.066,dark,M.METAL)
  d.front(-.629,1.33,-.092,.802,.491,0xc2cbd1,M.GLOW)
  d.box(-.617,1.11,-.142,.046,.266,.156,graphite,M.METAL)
  for(let j=0;j<3;j++){
   let v=d.sub(.757,.131,.22*j)
   v.flat(0,.999+.009*j,0,.611,.411,j%2?0xe6dfcc:white)
   const a=.271*j
   v.pipe([a-.056,1.039+.05*j,-.452],[a-.09,1.039+.05*j,-.032],.045,0xe6dfcc,M.MATTE,.044,7)
  }
  d.box(.21,1.031,.873,.612,.937,.105,0x8f9c5a,M.FABRIC)
  d.box(.219,.678,.659,.591,.117,.566,0x8c9563,M.FABRIC)
  d.pole(.214,.659,.195,.456,.043,dark,M.METAL)
 }
 for(let j=0;j<3;j++){
  let u=q.sub(5.089,-3.111-1.546*j)
  u.box(0,.687,0,1.801,1.004,.721,maple,M.PLANK)
  u.box(0,1.192,.011,1.834,.041,.751,white,M.STONE)
  u.box(-.151,1.378,.013,.729,.396,.553,0xb7987d,M.PLANK)
  for(let s of [-1,1])u.beam([-.151+s*.414,1.543,0],[-.166,1.811,0],.021,.634,white,M.STONE)
  for(let k=-1;k<=1;k++)u.front(-.151+k*.175,1.378,.302,.119,.131,0x68818d)
 }
 for(let k=0;k<6;k++){
  q.box(k*2.78-7.124,2.917,-4.686,.097,.147,8.891,white,M.PLANK)
  q.box(k*2.78-7.124,2.813,-3.491,.066,.044,4.014,0xfff3c7,M.GLOW)
 }
}
function glassHall(f,l){
 let p=practice(f),u=p.sub(-2.299,0)
 drawingRoom(u,l)
 for(let [a,b,n]of [[-10.318,-5.511,5],[-5.497,-3.386,2],[.756,2.638,2],[4.822,5.585,1]]){
  let x=(a+b)/2
  glazing(p,x,b-a,.321,2.827,n,graphite,l,.072,2.369,.064,.37)
  p.box(x,.244,.041,b-a,.146,.191,graphite,M.METAL)
 }
 p.box(-1.303,1.573,.004,4.139,2.791,.123,blueGrey,M.PLANK)
 if(l)for(let i=0;i<15;i++)p.box(-1.289,.266+.176*i,.071,4.089,.021,.019,0x454e54,M.PLANK)
 let board=p.sub(.141,.094)
 board.box(0,1.899,.012,.598,.769,.042,goldPaper,M.MATTE)
 sign(board,0,1.974,.042,.467,.157,'FGA',0x48483b,'Serif',517,7)
 sign(board,0,1.804,.047,.51,.061,'FERGUS GARBER',ash,'Sans',603,3)
 sign(board,0,1.728,.047,.414,.059,'ARCHITECTS',ash,'Sans',546,4)
 for(let k=0;k<2;k++){
  hinged(p,k,l)
  const x=3.218+1.095*k
  p.flat(x,courtY+.006,.144,.828,.766,0x78604a,M.FABRIC)
  glazing(p,x,1.098,2.346,2.827,1,dark,l,.044,0,.065,.36)
  p.box(x-.558,1.329,.041,.102,2.299,.113,graphite,M.METAL)
 }
 p.box(4.833,1.337,.027,.148,2.354,.117,graphite,M.METAL)
 p.box(-2.329,2.908,.118,16.114,.158,.371,graphite,M.METAL)
 p.box(-2.325,2.988,.541,16.422,.151,1.419,white,M.CONCRETE)
 for(let j=0;j<7;j++){
  const x=-9.886+j*2.479
  p.box(x,2.896,.717,.12,.07,.168,graphite,M.METAL)
  p.box(x,2.859,.719,.079,.021,.116,0xfff1cc,M.GLOW)
 }
 if(l){
  p.front(1.48,1.687,.149,.526,.509,white)
  sign(p,1.48,1.691,.163,.231,.134,'hya',0x759238,'Sans',735)
  sign(p,1.503,1.348,.181,1.339,.081,'HEATHER YOUNG ARCHITECTS',white,'Sans',538,2)
  p.box(4.808,2.771,.241,.182,.142,.396,silverGrey,M.METAL)
  p.box(4.802,2.743,.451,.133,.093,.057,dark,M.METAL)
 }
 seating(f,l)
}


function front(f,l){
 const p=f.sub(4.927,-.898)
 p.box(0,3.064,-.083,9.608,5.957,.19,blueGrey,M.STUCCO)
 p.box(0,3.159,.045,9.645,.658,.131,graphite,M.STUCCO)
 for(let x of [-2.658,-.707,1.239]){
  pane(p,x,1.886,1.581,2.783,1,dark,M.BLINDS,l,.113,2.152,.055,0x92a3ab)
  pane(p,x,1.882,3.542,4.819,1,dark,M.WINDOW,l,.124,0,.064,0x9babb7)
  if(x< -1||x>.93){
   let v=p.sub(x,.121)
   let a=.931
   v.b.quad(v.p(-a,4.91,.23),v.p(a,4.91,.23),v.p(a,5.481,.024),v.p(-a,5.481,.024),0x506374,M.GLASS)
   for(let u of [-a,0,a])v.beam([u,4.91,.23],[u,5.482,.027],.052,.054,dark,M.METAL)
   v.box(0,4.901,.223,1.934,.063,.083,graphite,M.METAL)
   v.box(0,5.487,.034,1.918,.072,.076,graphite,M.METAL)
  }else pane(p,x,1.884,4.919,5.464,2,dark,M.GLASS,l,.103,0,.047,0x647488)
 }
 for(let x of [-3.627,-1.681,.276,2.218,4.616])p.box(x,3.22,.112,.117,5.357,.173,blueGrey,M.METAL)
 for(let j=0;j<28;j++){
  const y=.191+j*.194
  if(y<1.55)p.front(0,y,.024,9.585,.016,graphite)
  else{
   p.front(-4.236,y,.025,1.151,.017,graphite)
   p.front(3.557,y,.025,2.274,.018,graphite)
  }
 }
 if(l)for(let j=0;j<12;j++){
  const x=-4.459+j*.789
  p.box(x,.859,.026,.013,1.279,.013,graphite,M.PLANK)
  if(j>=9)p.front(x,3.5,.026,.016,4.053,graphite)
 }
 p.box(-.173,5.661,.658,10.237,.107,.102,dark,M.METAL)
 for(let x of [-4.697,-2.716,-.467,1.731,4.198])p.box(x,5.789,.398,.071,.221,.567,charcoal,M.METAL)
 for(let x of [-4.688,4.513])p.pole(x,.212,.146,5.773,.045,dark,M.METAL)
 p.pole(2.597,.173,.139,5.725,.029,dark,M.METAL)
 if(l)for(let j=0;j<13;j++)p.box(4.537,.287+j*.419,.231,.123,.041,.146,charcoal,M.METAL)
}
function roof(f,l){
 let d=17.448
 f.box(5.235,5.973,-d/2,10.832,.222,d,0xd1cfc6,M.CONCRETE)
 f.box(5.261,6.094,-d/2,10.953,.138,d+.11,silverGrey,M.METAL)
 f.flat(5.26,6.174,-d/2,10.681,d-.216,0xb8b6b0,M.ROOF)
 for(let j=0;j<3;j++){
  let p=f.sub(4.213+j*.771,-5.916-j*2.224)
  p.box(0,6.419,0,1.041,.472,1.196,silverGrey,M.METAL)
  p.pole(0,0,6.644,.066,.417,graphite,M.METAL,.417,13)
  if(l)for(let i=0;i<5;i++)p.front(.133,6.289+i*.061,.608,.67,.033,graphite)
 }
 f.box(4.947,3.08,-17.163,9.728,5.89,.177,charcoal,M.CLAP)
 f.box(.112,3.033,-9.098,.204,5.982,16.152,blueGrey,M.STUCCO)
 f.box(5.015,4.454,-8.989,9.429,2.964,16.041,blueGrey,M.CLAP)
 let p=f.sub(9.759,-8.907,-pi/2)
 for(let j=0;j<7;j++){
  let x=j*2.202-6.622
  pane(p,x,1.986,3.712,5.579,2,charcoal,j%2?M.BLINDS:M.WINDOW,l,.097,4.99,.058)
  p.box(x+1.114,4.505,.089,.207,2.74,.174,graphite,M.METAL)
 }
 p.box(-.116,3.664,.089,15.714,.117,.241,silverGrey,M.METAL)
 if(l){
  pane(f.sub(4.953,-17.303,pi),0,5.861,3.723,5.454,4,graphite,M.WINDOW,l,.076,4.919)
  pane(f.sub(8.362,-17.297,pi),0,1.569,.638,2.494,2,charcoal,M.BLINDS,l,.086)
 }
}
// The low rear part carries a small transverse barrel over the workshop.
function back(f,l){
 f.box(7.102,1.593,-29.164,14.173,3.031,11.864,graphite,M.CLAP)
 f.box(3.508,1.588,-20.041,7.147,3.018,5.909,blueGrey,M.CLAP)
 f.box(3.588,3.164,-20.186,7.622,.166,6.456,silverGrey,M.METAL)
 f.box(7.119,3.149,-29.146,14.491,.174,11.924,silverGrey,M.METAL)
 for(let i=0;i<14;i++){
  const at=j=>[7.071,3.243+.69*sin(j*pi/14),-26.971-7.337*j/14]
  f.beam(at(i),at(i+1),.107,14.298,0xb3afa5,M.ROOF)
 }
 let q=f.sub(10.538,-23.162)
 q.box(0,2.953,.203,7.728,.153,.819,silverGrey,M.METAL)
 pane(q,-1.449,3.742,.474,2.723,3,graphite,M.WINDOW,l,.081,2.157)
 let u=f.sub(7.129,-20.084,-pi/2)
 pane(u,.131,3.773,.625,2.718,4,dark,M.WINDOW,l,.091,2.23)
 q.box(1.515,1.307,.037,1.015,2.314,.097,charcoal,M.PLANK)
 q.box(1.486,1.241,.103,.92,2.128,.059,blueGrey,M.METAL)
 q.box(1.115,1.201,.197,.142,.036,.072,silver,M.CHROME)
 q.box(1.502,.219,.122,1.039,.157,.429,silverGrey,M.METAL)
 let p=f.sub(7.017,-35.166,pi)
 for(let x of [-5.197,.012,4.917])pane(p,x,2.986,1.473,2.762,3,dark,M.BLINDS,l,.044)
 p.box(-2.776,1.291,.043,1.337,2.314,.172,blueGrey,M.METAL)
 if(l){
  barnLamp(q,1.516,2.681,.121,l)
  for(let x of [-6.874,2.169,6.999])p.pole(x,.08,.161,3.009,.052,graphite,M.METAL)
  for(let x of [-2.641,.875,2.671])q.pole(x,.186,.119,2.743,.039,graphite,M.METAL)
 }
}
function garden(f,l){
 const r=rng(815129)
 court.draw(f.b)
 entryWalk.draw(f.b)
 f.box(4.818,.142,-.239,9.351,.058,1.151,0x705037,M.SOIL)
 f.box(4.866,.171,.325,9.495,.086,.089,0x80654b,M.PLANK)
 for(let [j,[x,z,h,R]]of junipers.entries()){
  // Two short, bent trunks with fans of upright evergreen sprays.
  const p=f.sub(x,z),bark=0x675342,U=rng(1114+j)
  const crown=[j?.127:-.113,h*.239,.057]
  p.pipe([0,.135,0],crown,.181,bark,M.BARK,.142,7)
  for(let k=0;k<9;k++){
   let u=(k-4)*.25,taper=1-.371*abs(u),X=u*R,Z=U.b(-.155,.268)
   let H=h*taper*U.b(.888,1.032),Y=H*.618
   let A=[X*.703,Y*.874,Z*.717],B=[X,Y,Z],C=[X*1.237,H*.856,Z]
   p.pipe(crown,A,.091,bark,M.BARK,.066,6)
   p.pipe(A,B,.064,bark,M.BARK,.034,5)
   p.pipe(B,C,.035,bark,M.BARK,.012,4)
   bush(p,X,Y*.808,Z,R*.329,H*.434,U.pick([0x516539,0x68703d,0x39512c]),U,l)
   bush(p,C[0],H*.735,C[2],R*.174,H*.264,U.pick([0x67783b,0x586b31,0x3f592b]),U,l)
   if(l)for(let d of [-.3,0,.3])p.b.spray(p.p(X*1.228+d*.457,H*.901,Z+.172),p.a+d,.036,.521,H*U.b(.284,.416),U.b(-.21,.21),tint(0x53672e,U.b(.92,1.24)),M.PINE,[.25,.942,.211])
  }
  for(let i=0;i<5;i++){
   let X=x+r.b(-.931,.894),S=r.b(.578,.845)
   bush(f,X,.172,z,S,r.b(1.011,1.561),r.pick([0x4a6037,0x3e5432,0x677336]),r,l)
  }
 }
 for(let i=0;i<14;i++){
  let x=.488+.647*i
  if(l)tuft(f,x,.161,.099,.799,r.b(.386,.629),0x698339,r)
  bush(f,x,.185,.123,.238,.371,0x748335,r,l,i%3===1?0xcd7958:0)
 }
 let side=f.sub(10.456,-8.86)
 side.box(.499,.174,.016,2.364,.044,16.218,0xcac2b4,M.CONCRETE)
 for(let i=0;i<10;i++)side.flat(.474,.203,-7.689+i*1.696,2.273,.019,0x746557)
 planter(f.sub(10.104,-2.149,-pi/2),0,0,1.324,l,r,true)
 let v=village(f.b),p=v.sub(...spur)
 p.pole(0,0,.097,9.279,.146,0x886048,M.PLANK,.095,l?10:7)
 for(let i=0;i<3;i++)p.pole(0,0,.914+i*.12,.076,.171,i===1?goldPaper:cream,M.METAL)
 p.box(.006,7.879,.042,1.047,.111,.107,graphite,M.METAL)
 for(let s of [-1,1]){
  p.pole(s*.379,.034,7.934,.205,.077,0x79746f,M.METAL)
  p.pole(s*.381,.031,8.089,.069,.094,0x706860,M.METAL)
 }
 p.pole(.225,-.111,.271,5.914,.029,silverGrey,M.METAL)
 if(l)trace(p,[[.221,6.034,-.108],[.219,6.277,-.294],[-.237,6.359,-.659],[-.29,6.304,-.989],[.013,8.094,.067]],.012,dark)
}
export const studios81={51589(b,r,l){
 let f=studio(b)
 front(f,l)
 roof(f,l)
 glassHall(f,l)
 back(f,l)
 garden(f,l)
}}

