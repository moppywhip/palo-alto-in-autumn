// Four different houses in two joined city footprints. Positive local Z
// is outwards, so the two rear gable ends face one another across the court.
import {emersonRoofs} from '../geo/emersonWalk.js'
import {M,pi,cos,sin,rng,tint,min} from './palette.js'
import {Frame,edge} from './mesh.js'
import {wall,roof,roofProfile} from './roof.js'
import {sign,pic,textFit} from './atlas.js'
import {wood} from './porchFrame.js'
import {sash} from './carpentry.js'
import {downspout,course} from './woodwork.js'
import {chair} from './recess.js'
import {pots} from './garden.js'
import {cart} from './eastHomeParts.js'
import {canvasChairs,bistro,porch934,eyebrow944,ironScroll} from './emersonWalkPorch.js'

const enamel=0xf2eee6,pearl=0xddd9cd,putty=0xaaa696,granite=0x868072
const zinc=0x58584e,shade=0x423b31,iron=0x373733,honey=0xac8651
const redwood=0x814833,ash=0x968774,shale=0x555457

// Positions for the projections are also used by the ground solver.
// The stoops are accessible from the court up to the bottom tread.
const plans={
 934:{paint:0xa19f8b,entry:642.45,base:.546,deck:[-.378,5.613,1.939],step:[-.041,1.804,.678]},
 944:{paint:0xd4c497,entry:654.028,base:.537,deck:[-.039,5.481,1.806],step:[-.084,1.678,.679]},
 936:{paint:0x999e8c,entry:644.978,base:.523,deck:[-.218,2.407,1.644],step:[-.009,1.484,.656]},
 938:{paint:0xc3b38b,entry:651.472,base:.532,deck:[.379,2.825,1.717],step:[-.003,1.541,.678]}
}

function facing(b,key){
 const p=plans[key]
 return new Frame(b,key===934?-15.068:key===944?-15.023:-37.371,p.entry,-pi/2)
}

export function cottageWalls(g,key){
 const f=facing(null,key)
 const {deck:[x,w,d],step:[u,s,t]}=plans[key]
 g.poly(emersonRoofs[key][0],.093)
 g.rect(f,x,d/2,w,d,.056)
 g.rect(f,u,d+t/2,s,t,.038)
}

function foundation(f,x,y,w,c,l,top,spacing){
 f.front(x,y/2,0,w,y,granite,M.CONCRETE)
 if(!l)return
 wood(f,x,y+.015,.034,w,.084,.075,tint(c,.857))
 if(l===2){
  course(f,x,0,w,y+.091,top,c,l,spacing)
  if(w>2.101)for(let s of [-1,1]){
   const u=x+s*(w/2-.404)
   f.front(u,.293,.022,.394,.156,zinc,M.METAL)
   for(let j=0;j<4;j++)f.front(u,.247+j*.031,.027,.352,.016,shade)
  }
 }
}

// The open bay at 938 is set behind the clapboard apron. Give it
// recessed, shaded returns without exposing a residential interior.
function garage938(f,w,knots,c,base,l){
 const x=f.x+27.198,d=1.364,h=2.314
 wall(f,knots,h+.001,c,M.CLAP,null)
 for(let [a,b] of [[-w/2,x-d],[x+d,w/2]]){
  f.front((a+b)/2,(base+h)/2,0,b-a,h-base,c,M.CLAP)
  foundation(f,(a+b)/2,base,b-a,c,l,h,.237)
 }
 const q=f.sub(x,0)
 q.front(0,h/2,-1.283,d*2+.036,h,0x353333,M.PLANK)
 q.flat(0,.149,-.643,d*2,1.286,0x8e8374,M.CONCRETE,null,.56)
 for(let s of [-1,1]){
  q.box(s*(d+.034),h/2,-.656,.072,h,1.351,0x7b7260,M.CLAP)
  wood(q,s*(d+.046),h/2,.059,.09,h,.114,pearl)
 }
 wood(q,0,h+.038,.058,d*2+.178,.096,.142,pearl)
 if(!l)return
 q.box(0,h-.132,-.038,d*2,.281,.074,0x71685c,M.PLANK)
 q.box(0,h-.284,-.044,d*2,.058,.099,shade,M.METAL)
 if(l===2)for(let s of [-1,1]){
  q.box((d-.074)*s,h-.318,-.678,.069,.063,1.19,zinc,M.METAL)
  q.box((d-.096)*s,h-.166,-.585,.026,.263,.082,zinc,M.METAL)
 }
}

function shell(b,key,l){
 const [outline,survey]=emersonRoofs[key]
 const {paint,base}=plans[key]
 const row={0:0,1:0,9:[0],10:survey}
 const walls=[]
 for(let i=0;i<outline.length/2;i++){
  const {cx,cz,w,a}=edge(outline,i),f=new Frame(b,cx,cz,a)
  const knots=roofProfile(row,i,w),top=min(...knots.map(k=>k[1]))-.191
  walls.push(f)
  if(key===938&&i===1)garage938(f,w,knots,paint,base,l)
  else{
   wall(f,knots,base,paint,M.CLAP,null)
   foundation(f,0,base,w,paint,l,top,key===934?.168:key===944?.188:.238)
  }
  if(!l)continue
  for(let s of [-1,1]){
   const x=s*(w/2-.044),h=knots[s===1?knots.length-1:0][1]-.147
   wood(f,x,(h+base)/2,.043,.086,h-base,.086,tint(paint,1.062))
  }
 }
 roof(b,row,l,{color:paint,trim:enamel,side:M.CLAP,shingles:shale,finish:M.ROOF,chimney:false})
 return walls
}

function light(f,l,x,y,w,h,blinds=0){
 const q=f.sub(x,0,0,y)
 q.front(0,0,.028,w+.149,h+.182,enamel,M.PLANK)
 if(l)q.front(0,0,.035,w+.047,h+.058,shade)
 for(let s of [-1,1]){
  q.front(0,s*h*.251,.049,w,h*.49,0x859993,blinds*s>0?M.BLINDS:M.WINDOW)
  if(!l)continue
  wood(q,s*(w/2+.044),0,.075,.119,h+.211,.123,enamel)
  wood(q,0,s*(h/2+.045),.076,w+.085,.119,.127,enamel)
  if(l===2){
   wood(q,s*(w/2-.031),0,.079,.037,h,.056,pearl)
   wood(q,0,s*(h/2-.035),.079,w-.085,.034,.051,pearl)
  }
 }
 wood(q,0,.003,.086,w,.069,.091,pearl)
 if(l){
  wood(q,0,-h/2-.145,.099,w+.294,.048,.222,enamel)
  wood(q,0,h/2+.114,.076,w+.241,.047,.172,enamel)
 }
}

function entry(f,l,y,paint){
 const d=f.sub(0,.026,0,y)
 d.box(0,1.051,.031,1.178,2.142,.115,enamel,M.PLANK,29)
 d.front(0,1.036,.092,.958,2.075,shade)
 wood(d,0,1.032,.115,.923,2.028,.057,paint)
 d.front(0,1.732,.148,.668,.408,0x78898a,M.WINDOW)
 for(let i=0;i<=1;i++)wood(d,i*.22-.11,1.732,.158,.032,.434,.038,paint)
 if(!l)return
 for(let s of [-1,1]){
  wood(d,s*.349,1.732,.166,.044,.487,.056,paint)
  wood(d,0,1.732+s*.227,.165,.754,.05,.061,paint)
  const x=s*.169
  d.front(x,.783,.147,.29,1.242,tint(paint,.887),M.PLANK)
  if(l===2)for(let k of [-1,1]){
   wood(d,x+.148*k,.781,.151,.027,1.246,.026,tint(paint,1.064))
   wood(d,x,.781+.629*k,.157,.317,.032,.034,tint(paint,1.227))
  }
 }
 wood(d,0,2.138,.083,1.241,.061,.164,enamel)
 d.box(.389,.995,.163,.067,.261,.042,0x8c7f64,M.METAL)
 if(l===2){
  d.ball(.389,.927,.216,.039,honey,M.METAL)
  d.disk(.389,1.086,.194,.024,.024,shade,M.METAL,8)
  d.box(.389,.904,.263,.022,.139,.021,0xa68b5d,M.METAL)
 }
 d.flat(0,.006,.461,.882,.437,0x635239,M.FABRIC)
 d.flat(0,.008,.456,.79,.351,0x806645,M.FABRIC)
}

function stoop(f,key,l){
 const {base,deck:[x,w,d],step:[u,s,t]}=plans[key]
 const rear=key===936||key===938,cap=key===944?ash:0x928978
 const r=rng(key)
 const slab=(x,w,z,d,h,c)=>{
  f.box(x,h*.5+.038,z,w,h-.076,d,c,M.CONCRETE,31)
  if(!l)return
  f.box(x,h-.025,z+.012,w+.047,.051,d+.061,cap,rear?M.CONCRETE:M.PLANK,31)
  f.front(x,h-.068,z+d/2+.004,w,.034,tint(c,.734),M.CONCRETE)
 }
 slab(x,w,d/2,d,base,rear?0x948f83:0x787369)
 for(let i=0;i<2;i++)slab(u,s,d+(i+.5)*t/2,t/2,base-(base-.144)*(i+1)/3,0x80796b)
 if(l===2){
  if(!rear){
   const n=Math.round(d/.147)
   for(let j=0;j<n;j++){
    let z=(j+.5)*d/n
    f.flat(x,base+.002,z,w+.024,d/n-.007,tint(cap,r.b(.876,1.053)),M.PLANK)
   }
  }
  for(let i=0;i<2;i++)for(let sgn of [-1,1]){
   const h=base-(base-.144)*(i+1)/3
   f.flat(u+sgn*(s*.5-.039),h+.003,d+(i+.5)*t/2,.012,t/2-.021,shade,M.METAL)
  }
 }
}

// Small six-sided bronze lamps on curved brackets.
function lantern(f,l,x,y){
 if(!l)return
 const q=f.sub(x,.023,0,y)
 const paint=0x4a4033
 q.box(0,.031,.038,.109,.194,.076,paint,M.IRON)
 q.pole(0,.166,-.123,.152,.053,0xc0a472,M.GLOW,.074,6)
 q.pole(0,.166,.028,.073,.098,paint,M.METAL,.019,6)
 q.pole(0,.166,-.149,.033,.021,paint,M.METAL,.071,6)
 if(l===1){q.box(0,.08,.123,.043,.048,.11,paint,M.METAL);return}
 const arc=t=>[0,.081+.072*sin(t),.105-.061*cos(t)]
 for(let i=0;i<8;i++)q.pipe(arc(i*pi/8),arc((i+1)*pi/8),.01,paint,M.IRON,.01,4,false)
 for(let i=0;i<6;i++){
  const x=cos(i*pi/3),z=sin(i*pi/3)
  q.beam([x*.055,-.124,.166+z*.055],[x*.076,.03,.166+z*.076],.012,.012,paint,M.METAL)
 }
 q.ball(0,-.151,.166,.017,paint,M.METAL,.019,.018,5)
}

function grille(f,l,x,y,w,h,c){
 const q=f.sub(x,.043,0,y)
 q.front(0,0,.008,w,h,0x665e4f)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,s*(w/2+.018),0,.021,.046,h+.088,.061,c)
  wood(q,0,s*(h/2+.019),.022,w+.023,.047,.067,c)
 }
 if(l===2)for(let j=0;j<5;j++){
  const y=h*(j/5-.4)
  wood(q,0,y,.039,w,.026,.067,0x908771)
 }
}

function meter(f,l,x){
 if(l<2)return
 const p=f.sub(x,.047)
 const tone=0x928d7e
 p.box(0,1.418,.072,.251,.354,.183,tone,M.METAL)
 p.pipe([0,1.44,.152],[0,1.44,.273],.084,pearl,M.METAL,.081,11)
 p.disk(0,1.44,.276,.064,.059,0x6a716b,M.WINDOW,12)
 for(let s of [-1,1]){
  p.pole(.076*s,0,.152,1.149,.023,tone,M.METAL)
  p.pole((.16+.044)*s,0,.162,.682,.026,zinc,M.METAL)
  p.box(.203*s,.882,.062,.083,.138,.141,tone,M.METAL)
  p.pipe([.201*s,.916,.096],[.203*s,1.128,.037],.02,zinc,M.METAL,.02,6)
 }
 p.box(0,.362,.117,.231,.249,.235,tone,M.METAL)
 p.pipe([.156,.376,.097],[.218,.192,.076],.039,tone,M.METAL)
}

export function streetCottage(b,key,l){
 const [,side,,,,lane]=shell(b,key,l),f=facing(b,key),{base,paint}=plans[key]
 const north=key===934
 stoop(f,key,l)
 entry(f,l,base,north?0x433931:redwood)
 if(north){
  light(f,l,-2.619,2.008,1.185,1.336,1)
  light(f,l,2.314,1.968,1.309,1.377,-1)
  porch934(f,l,paint)
  canvasChairs(f.sub(0,0,0,base+.003),l)
  lantern(f,l,.898,2.367)
  for(let x of [-3.392,-.764,2.011])light(lane,l,x,2.068,.743,1.16)
  downspout(lane,4.992,.061,3.17,0xb5af9d,l,.419)
  if(l)for(let x of [-2.217,.373,3.133])sash(side,x,1.981,.016,.925,1.208,1,pearl,l)
 }else{
  light(f,l,-2.161,2.017,1.051,1.379,1)
  light(f,l,2.27,1.955,1.383,1.371,-1)
  eyebrow944(f,l)
  bistro(f.sub(-1.818,1.047,0,base+.004),l)
  lantern(f,l,-.949,2.212)
  light(side,l,-1.972,1.993,.817,1.367)
  for(let x of [-.402,.488])light(side,l,x,2.209,.55,.845)
  grille(side,l,-.835,3.366,.755,.229,zinc)
  meter(side,l,-3.624)
  downspout(f,3.218,.05,3.09,0xbeb49e,l,.488)
  if(l)for(let x of [-2.718,.093,2.673])sash(new Frame(b,-19.705,658.093),x,2.035,.019,1.262,1.15,1,pearl,l)
 }
}

function post(f,l,key,x,depth){
 const y=plans[key].base,cap=key===936?2.437:2.467
 const p=f.sub(x,depth)
 wood(p,0,(y+cap)/2,0,.163,cap-y,.171,enamel)
 if(!l)return
 wood(p,0,y+.072,0,.211,.144,.229,enamel)
 wood(p,0,cap-.065,0,.233,.129,.211,pearl)
 const print=pic(key+'/vertical',42,128,(ctx,w,h)=>{
  for(let i=0;i<3;i++)textFit(ctx,String(key)[i],w/2,h*(i+.5)/3,w*.792,h*.319,'Serif',590)
 })
 sign(p,0,1.981,.091,.118,.373,print,shade)
 if(l===2){
  // The downspout continues in front of the concrete base to a shoe
  // on the paving. It is strapped to the outside corner of the post.
  const line=[[.107,cap+.052,.19],[.107,cap-.062,.19],[.107,cap-.177,.105],
   [.107,.59,.105],[.107,.517,.314],[.107,.242,.314],[.107,.197,.467]]
  for(let i=1;i<line.length;i++)p.pipe(line[i-1],line[i],.038,pearl,M.METAL,.038,7)
  p.box(.102,.373,.319,.082,.042,.092,enamel,M.METAL)
  p.box(.107,.926,.106,.086,.039,.086,enamel,M.METAL)
 }
}

// The gable over the front-facing window has a small scalloped edge.
function scallops(f,l){
 if(!l)return
 const n=l===2?10:5,w=4.162,y=3.112
 const point=(t,h)=>f.p((t-.5)*w,h,.024)
 for(let j=0;j<n*6;j++){
  const t=j/(6*n),u=(j+1)/(6*n)
  const bottom=t=>y+.043*cos(2*pi*t*n)
  const top=t=>y+.969-1.926*Math.abs(t-.5)
  f.b.quad(point(t,bottom(t)),point(u,bottom(u)),point(u,top(u)),point(t,top(t)),0x989787,M.STUCCO,[-f.v,0,f.u])
  if(l===2)f.b.quad(point(t,bottom(t)-.039),point(u,bottom(u)-.039),point(u,bottom(u)),point(t,bottom(t)),zinc,M.PLANK,[-f.v,0,f.u])
 }
}

function chimney(b,l){
 const f=new Frame(b,-38.524,654.709)
 f.box(0,4.193,0,.505,1.146,.427,0xaf7356,M.BRICK)
 f.box(0,4.733,0,.607,.137,.539,0xc88762,M.BRICK)
 f.box(0,4.816,0,.594,.058,.523,granite,M.CONCRETE)
 f.pole(0,0,4.849,.306,.174,zinc,M.METAL,.162,10)
 if(l){
  f.pole(0,0,5.142,.035,.209,shade,M.METAL,.222,10)
  f.pole(0,0,5.176,.196,.229,zinc,M.METAL,.027,10)
 }
}

export function rearCottage(b,key,l){
 const north=key===936
 const walls=shell(b,key,l),f=facing(b,key),{base}=plans[key]
 const gable=walls[north?7:3],court=walls[north?9:1]
 stoop(f,key,l)
 entry(f,l,base,north?0x47372b:0x854935)
 lantern(f,l,north?-.683:.781,2.323)
 post(f,l,key,north?-1.099:1.627,north?1.419:1.507)
 light(gable,l,north?.061:-.202,1.887,.978,1.438,1)
 light(f,l,north?-.985:1.364,2.073,.48,.805,1)
 light(court,l,north?-3.964:3.883,2.063,.681,.996)
 light(court,l,north?.84:-.821,1.904,1.222,1.241,-1)
 const r=rng(key+526)
 if(north){
  scallops(gable,l)
  const garage=court.sub(-28.268-court.x,0)
  garage.front(0,1.254,.036,2.858,2.301,shade)
  garage.front(0,1.243,.047,2.656,2.183,0xacaa9c,M.PLANK)
  if(l){
   for(let s of [-1,1])wood(garage,s*1.397,1.259,.074,.127,2.339,.097,pearl)
   wood(garage,0,2.426,.078,2.947,.126,.096,enamel)
   for(let i=0;i<4;i++)garage.front(0,.39+i*.562,.053,2.645,.019,granite)
   const chairFrame=f.sub(-.782,.697,.22,base+.008)
   chair(chairFrame,0x9f6840,l,r)
   ironScroll(f.sub(-.728,1.459,0,base),l)
   gable.box(.012,1.051,.237,1.691,.222,.273,0x5b4638,M.PLANK)
   for(let j=-5;j<=5;j++)gable.beam([j*.139,.986,.374],[j*.139,1.454,.469],.027,.019,iron,M.IRON)
   gable.box(0,1.446,.472,1.472,.028,.042,iron,M.IRON)
   pots(f,-.476,1.068,r,1,.478,0xcdb67d,base)
   for(let x of [-33.74,-32.187])b.tube([x,3.294,641.73],[x,4.454,641.73],.076,.064,zinc,M.METAL,7)
  }
 }else{
  chimney(b,l)
  if(l){
   pots(f,1.298,1.455,r,1,.546,0xf0a867,base)
   pots(f,.953,1.302,r,1,.617,0,base)
   pots(f,1.598,1.038,r,1,.418,0xd8412a,base)
   const cart1=court.sub(court.x+29.448,.524,-.034,.006)
   const cart2=court.sub(court.x+30.178,.548,.184,.006)
   cart(cart1,l,0x335998,.909)
   cart(cart2,l,0x484641,.873)
  }
 }
 if(l){
  const street=walls[0]
  sash(street,0,1.941,.014,.641,.864,1,pearl,l)
  const rear=walls[north?6:4]
  for(let x of [-2.001,.108,2.34])sash(rear,x,2.018,.016,.983,1.144,1,pearl,l)
 }
}
