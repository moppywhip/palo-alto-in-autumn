// The fluted bronze island and the paired poster cases are inside the
// line of University. Three pairs of divided-light doors lead indoors.
import {M,pi,TAU,sin,cos,atan2,hypot,tint} from './palette.js'
import {glass} from './display.js'
import {swingPair} from './doors.js'
import {boxOffice,entryAxes,entryDepth,entrySpan} from './uniTheatreWalkPlan.js'
import {oak,walnut,gild,ebony,cream,glow,bronze,plaster,honey,floor} from './uniTheatreWalkDecor.js'
import {calendar,filmName,poster,rates} from './uniTheatreWalkPrints.js'
import {sign} from './atlas.js'

const wood=M.PLANK,metal=M.METAL,sides=[-1,1],black=0x282326,rose=0x98504d,leaf=0xd5a665

function register(q,l){
 const grey=0x595353
 q.box(0,1.023,-.338,1.338,.058,.326,black,M.BLACK_TERRAZZO)
 q.box(.384,1.102,-.338,.315,.106,.273,grey,metal)
 q.box(.386,1.203,-.403,.248,.116,.114,ebony,metal)
 q.front(.386,1.212,-.342,.196,.062,0x274036,M.MATTE)
 q.box(-.25,1.082,-.322,.21,.042,.136,black,metal)
 q.pole(-.25,-.323,1.082,.194,.019,black,metal)
 q.box(-.251,1.291,-.321,.308,.201,.034,0x343435,metal)
 q.front(-.251,1.29,-.301,.288,.183,0x403d3b,metal)
 if(l!==2)return
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  q.box(.282+.041*i,1.165,-.274+j*.033,.035,.023,.028,i===5?gild:0x332e31,metal,31)
 }
 q.box(.065,1.081,-.327,.169,.052,.086,cream,M.FABRIC)
 for(let x of [.007,.06,.118])q.box(x,1.109,-.327,.012,.006,.068,0xbc6c42,M.FABRIC)
 // An upright strip of paper ticket stock by the till.
 q.pole(.698,-.781,1.039,.106,.059,0x59685e,metal,.063,8)
 for(let j=0;j<5;j++)q.pole(.683+j*.008,-.778,1.143,.103+(j%2)*.017,.008,j%2?0xd69978:cream,metal,.007,5)
 q.pole(.617,-1.089,1.034,.053,.104,bronze,metal,.104,10)
 q.pole(.617,-1.089,1.091,.173,.091,cream,metal,.092,10)
}
function booth(f,l){
 const p=boxOffice.map(([u,d])=>[u,-d])
 const edges=p.map(([x,z],j)=>{
  const [u,v]=p[(j+1)%p.length]
  return {w:hypot(u-x,v-z),a:atan2(v-z,u-x),x:(u+x)/2,z:(v+z)/2}
 })
 // Offset the outline to the outside at every corner. All stepped stone
 // and brass courses terminate on the exact same mitre.
 const point=(i,y,d)=>{
  const a=edges[i].a,b=edges[(i+7)%8].a
  const k=d/(1+cos(a-b))
  return f.p(p[i][0]-k*(sin(a)+sin(b)),y,p[i][1]+k*(cos(a)+cos(b)))
 }
 const section=[[0,.023,black],[.091,.023,black],[.129,0,black],
  [.937,0,black],[.988,.041,black],[1.013,.064,black],[1.058,.064,black],[1.068,-.028,black],
  [2.396,-.028,0],[2.396,.023,bronze],[2.434,.036,leaf],[2.57,.039,black],
  [2.586,.062,gild],[2.639,.089,leaf],[2.67,.11,cream],[2.718,.107,leaf],[2.737,.129,gild]]
 for(let [i,{x,z,a,w}]of edges.entries()){
  const j=(i+1)%8,q=f.sub(x,z,a)
  for(let k=1;k<section.length;k++){
   const [h,d,c]=section[k],[b,v]=section[k-1]
   if(c)f.b.quad(point(i,b,v),point(j,b,v),point(j,h,d),point(i,h,d),c,h>1.21?metal:M.BLACK_TERRAZZO)
  }
  const apex=f.p(0,3.072,-1.109)
  f.b.tri(point(i,2.737,.129),point(j,2.737,.129),apex,0x654532,metal)
  q.front(0,.505,.005,w-.142,.663,rose,M.TERRAZZO)
  q.box(-w/2,1.732,-.011,.084,1.334,.093,leaf,metal)
  q.box(-w/2,2.503,.02,.129,.154,.077,gild,metal)
  q.box(-w/2,1.075,-.009,.122,.027,.117,bronze,metal)
  glass(q,0,w-.066,1.065,2.403,-.019,.219)
  if(l){
   for(let s of sides){
    q.front(s*(w*.5-.061),.509,.008,.012,.706,0x65403e,M.STONE)
    q.front(0,.51+s*.342,.008,w-.124,.012,0x65403e,M.STONE)
    q.box(s*(w*.5-.047),1.742,.007,.023,1.338,.047,gild,metal)
   }
   q.box(0,2.418,.012,w,.032,.041,cream,metal)
   q.box(0,2.566,.038,w,.022,.026,0xe8c48b,metal)
   if(l===2){
    for(let k=-2;k<=2;k++)q.box(-w/2+k*.017,1.729,.043,.009,1.287,.012,k%2?bronze:cream,metal)
    for(let s of sides)q.front(s*(w*.5-.069),1.739,-.005,.004,1.279,0xc49650,metal)
   }
  }
  if(i===0){
   q.front(.081,1.824,-.011,.328,.197,0xfff9ee,M.SIGN,rates())
   q.disk(0,1.331,-.004,.079,.079,0x917143,metal,15)
   q.disk(0,1.331,.002,.064,.064,black,metal,15)
   if(l)for(let k=-3;k<=3;k++)q.front(0,1.331+k*.014,.011,.109-.004*k*k,.006,gild,metal)
   q.front(0,1.024,.07,.285,.044,0x131417,metal)
   q.box(0,.993,.105,.307,.015,.091,gild,metal)
  }else if(i===1||i===7){
   q.front(0,1.375,-.011,.257,.389,0xfffbf5,M.SIGN,calendar())
   if(l)for(let s of sides)q.front(s*.088,1.567,-.008,.047,.019,0xddd1ac,metal)
  }else if(i===2||i===6){
   q.front(0,1.785,-.011,.313,.184,0xfff9ee,M.SIGN,rates())
   q.box(0,1.007,.108,.273,.014,.096,gild,metal)
   q.front(0,1.036,.069,.222,.036,black,metal)
   if(l)q.box(0,1.033,-.103,1.342,.036,.207,0x4c3933,M.BLACK_TERRAZZO)
  }
 }
 f.pole(0,-1.111,2.502,.087,.136,bronze,metal,.074,10)
 f.ball(0,2.457,-1.111,.143,glow,M.GLOW,.094,.143,10)
 if(l===2)for(let k=0;k<5;k++){
  const a=f.sub(0,-1.111,k*TAU/5)
  a.pipe([0,2.541,.059],[0,2.458,.144],.008,bronze,metal,.007,5)
  a.pipe([0,2.458,.144],[0,2.368,0],.007,bronze,metal,.007,5)
 }
 register(f,l)
}

function doorLeaf(q,l,s,r,h){
 // The transom stays fixed. Everything here inherits the actual hinge,
 // including the horizontal push rail, closers and kick plates.
 const c=0x925e42
 q.box(0,.169,0,r-.026,.264,.101,c,wood)
 q.box(0,.184,0,r-.047,.221,.113,0x7c674f,metal)
 q.box(0,(h+.135)/2,0,.037,h-.441,.087,c,wood)
 for(let j=1;j<4;j++)q.box(0,.313+(h-.486)*j/4,0,r-.091,.035,.084,c,wood)
 for(let t of sides)q.box(t*(r/2-.05),h/2,0,.094,h-.008,.128,c,wood)
 if(!l)return
 q.box(-s*(r/2-.118),1.146,.073,.061,.713,.026,bronze,metal)
 q.box(0,1.116,-.115,r-.107,.041,.034,bronze,metal)
 q.box(s*.217,h-.166,.083,.327,.059,.079,0x493b36,metal)
 q.box(0,h-.057,.001,r-.119,.079,.126,c,wood)
 if(l===2){
  q.disk(-s*(r/2-.118),1.221,.09,.017,.017,ebony,metal,8)
  for(let u of [-.417,0,.417])for(let y of [.084,.278])q.disk(u*r,y,.061,.006,.006,ebony,metal,6)
 }
}

export function transom(q,l,w,h,depth=.126,outer=false){
 const step=outer?.093:.127,corner=outer?.274:.337
 q.box(0,0,0,w+.143,.101,depth,oak,wood)
 q.box(0,h,0,w-2*corner,.061,depth,oak,wood)
 const N=outer?37:13
 for(let j=1;j<N;j++){
  const x=w*(j/N-.5),d=Math.max(0,Math.abs(x)-w/2+corner)
  const t=h-Math.sqrt(Math.max(0,corner*corner-(corner-d)**2))
  q.box(x,t*.5,0,.023,t,.073,oak,wood)
 }
 glass(q,0,w-.034,.037,h-.013,0,.287)
 for(let s of sides){
  // Concave steps at both ends of the oak grille.
  const f=q.sub(s*(w*.5-corner),0)
  for(let j=0;j<9;j++){
   const a=pi*j/18,b=pi*(j+1)/18
   const x=s*corner*(1-cos(a)),X=s*corner*(1-cos(b))
   const y=h-corner*sin(a),Y=h-corner*sin(b)
   f.beam([x,y,0],[X,Y,0],.058,depth,walnut,wood)
   const p=(u,t,z)=>f.p(u,t,z)
   for(let z of [-.069,.069])q.b.quad(p(x,y,z),p(X,Y,z),p(X,h+.08,z),p(x,h+.08,z),plaster,M.STUCCO)
  }
  q.box(s*w*.5,(h-corner)*.5,0,.085,h-corner,depth,oak,wood)
  if(l){
   q.box(0,.071,s*depth*.501,w-.019,.017,.021,honey,wood)
   q.box(0,h+.021,s*depth*.503,w-2*corner+.032,.027,.023,walnut,wood)
  }
 }
 if(outer)for(let s of sides)q.box(s*1.036,h*.5,0,step,h,depth+.018,walnut,wood)
}

function vestibule(q,l,s){
 // A recessed, partly backlit black felt display case. The calendar
 // sits between a pair of one-sheets for the current and next bills.
 const w=2.96
 q.box(0,1.684,.025,w,1.591,.093,walnut,wood)
 q.front(0,1.684,.073,w-.076,1.484,0x201c20,M.FABRIC)
 for(let [i,k]of (s<0?['hat','schedule','robe']:['time','schedule','fleet']).entries()){
  const x=(i-1)*.894
  q.front(x,1.748,.082,.743,1.112,cream,M.MATTE)
  q.front(x,1.748,.09,.724,1.093,0xffefd7,k==='schedule'?M.SIGN:M.POSTER,k==='schedule'?calendar():poster(k))
  if(l){
   q.front(x,1.096,.084,.467,.093,0xffefd6,M.MATTE)
   sign(q,x,1.095,.093,.429,.046,k==='schedule'?'NOVEMBER   •   2026':filmName(k).toUpperCase(),ebony,'Narrow',700,4)
  }
 }
 if(l){
  glass(q,0,w-.049,.973,2.417,.117,.121)
  for(let j of sides){
   q.box(0,1.684+j*.749,.098,w,.053,.123,ebony,wood)
   q.box(j*1.435,1.684,.106,.056,1.459,.137,ebony,wood)
  }
  q.box(0,2.359,.114,w-.19,.023,.039,glow,M.GLOW)
 }
}

export function ticketCourt(f,l){
 floor(f,l,0,(entryDepth-.118)/2,6.395,entryDepth+.118)
 // Flush downlights span the underside and continue into the recess.
 f.box(0,3.235,-1.917,6.599,.203,4.302,plaster,M.STUCCO)
 for(let s of sides){
  f.box(s*3.477,1.572,-2.023,.65,3.264,4.134,plaster,M.STUCCO)
  f.box(s*3.15,.113,-2.005,.066,.236,4.033,ebony,M.BLACK_TERRAZZO)
  vestibule(f.sub(s*3.151,-1.907,s*pi/2),l,s)
  if(l)for(let x of [.954,1.794,2.692]){
   f.pole(x*s,-.159,3.111,.031,.078,bronze,metal,.086,10,false)
   f.pole(x*s,-.159,3.107,.011,.058,glow,M.GLOW,.064,10)
   if(x>.968)for(let d of [1.669,3.477]){
    f.pole(x*s,-d,3.111,.031,.067,bronze,metal,.074,10,false)
    f.pole(x*s,-d,3.104,.015,.054,glow,M.GLOW,.056,10)
   }
  }
 }
 const door=f.sub(0,-entryDepth)
 const h=2.338
 for(let x of entryAxes)swingPair(door.sub(x,0),l,null,entrySpan,h,oak,bronze,doorLeaf)
 for(let s of sides){
  door.box(s*1.038,h*.5,0,.143,h,.153,oak,wood)
  door.box(s*3.095,h*.5,0,.119,h,.147,oak,wood)
  door.box(s*3.374,1.621,0,.544,3.329,.202,plaster,M.STUCCO)
 }
 transom(door.sub(0,0,0,h),l,6.154,.714,.128,true)
 door.box(0,3.108,0,6.451,.083,.18,plaster,M.STUCCO)
 booth(f,l)
}
