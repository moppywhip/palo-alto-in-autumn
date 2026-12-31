// Each alley door is located on a survey edge, independent of the front
// door of the house. Local +z is out, +x runs right as seen from the lane.
import {Frame,edge,unit} from './mesh.js'
import {M,hypot,pi,round,tint} from './palette.js'
import {sash} from './carpentry.js'
import {course,downspout,sconce} from './woodwork.js'
import {gable} from './house.js'

const shadow=0x322e27,metal=0x3b3934,ivory=0xe5dfce,milk=0xd2d3c7
// Front edge, eave, ridge, siding, trim and roof, followed by the
// dimensions and finish of each opening. Roof heights above local grade.
const buildings={
 66872:{edge:2,eave:2.765,peak:3.525,paint:0x9b7d59,trim:0x4d453a,roof:0x605853,
  doors:[[.004,2.629,2.162,0x957255,'wide']]},
 50529:{edge:3,eave:2.694,peak:3.753,paint:0x78806f,trim:ivory,roof:0x665e58,
  doors:[[-1.308,2.376,2.107,0xd5ceba,'swing'],[1.308,2.376,2.107,0xd5ceba,'swing']]},
 50563:{edge:3,eave:2.447,peak:3.057,paint:0x8c8073,trim:0xc9beaa,roof:0x847968,
  doors:[[.306,2.966,2.036,0xaba48c,'slat']],hip:1.911},
 67374:{edge:0,eave:2.762,peak:3.182,paint:0xb7ab96,trim:0xede1c7,roof:0x766757,
  doors:[[.106,2.769,2.174,0xcfc3ad,'square']],hip:1.825},
 50536:{edge:3,eave:2.598,peak:3.354,paint:0x8e8574,trim:0xd5c9b0,roof:0x625c55,
  doors:[[-.09,4.914,2.147,0xd7cdbb,'wide']],hip:1.417},
 50530:{edge:0,eave:2.546,peak:3.078,paint:0xaaa293,trim:ivory,roof:0x7b7261,
  doors:[[-.061,2.779,2.132,0x697362,'square']]},
 67375:{edge:0,eave:2.832,peak:2.983,paint:0xa28f75,trim:0x766451,roof:0x615349,
  doors:[[.074,2.496,2.171,0x956448,'slat']],flat:true},
 50570:{edge:3,eave:2.397,peak:3.104,paint:0xadad9d,trim:0x6e7468,roof:0x695e53,
  doors:[[-.013,2.542,1.997,0xb8aa8f,'swing']]},
 50569:{edge:3,eave:2.482,peak:3.218,paint:0x9f805e,trim:0x5a5041,roof:0x735e4b,
  doors:[[-.557,2.784,2.077,0x795539,'boards']],sideways:true}
}

function pull(q,x,y,l){
 q.box(x,y,.083,.056,.21,.032,metal,M.METAL)
 if(l<2)return
 for(let d of [-.074,.074])q.pipe([x,y+d,.092],[x,y+d,.159],.011,metal,M.METAL,.011,6)
 q.pole(x,.159,y-.074,.148,.013,metal,M.METAL,.013,7)
}
function strap(f,x,y,s,l){
 f.box(x+s*.177,y,.082,.462,.055,.026,metal,M.METAL)
 f.pole(x,.107,y-.063,.126,.027,metal,M.METAL,.026,6)
 if(l===2)for(let u of [.108,.341])f.pipe([x+s*u,y,.094],[x+s*u,y,.106],.014,0x7d786a,M.METAL,.013,6)
}
// The seams, glass and separate jambs stay at middle distance. Individual
// rails, the rubber bottom sweep and iron hardware resolve at walking range.
export function laneDoor(f,l,trim,x,w,h,wood,style){
 const q=f.sub(x,.007,0,.139),X=w*.5,swing=style==='swing'||style==='boards'
 q.front(0,h*.5,.002,w+.09,h+.088,shadow,M.PLANK)
 q.front(0,h*.5,.014,w-.048,h-.056,wood,M.PLANK)
 for(let s of [-1,1])q.box(s*(X+.05),h*.5,.045,.132,h+.052,.157,trim,M.PLANK,29)
 q.box(0,h+.066,.054,w+.266,.142,.164,trim,M.PLANK)
 if(!l)return
 q.box(0,h+.145,.081,w+.357,.031,.237,tint(trim,.88),M.METAL)
 q.box(0,.026,.028,w-.061,.038,.033,metal,M.MATTE)
 if(swing){
  for(let s of [-1,1]){
   const leaf=q.sub(s*X*.5,0),window=style==='swing'
   for(let d of [-1,1])leaf.box(d*(X*.5-.062),h*.5,.041,.087,h-.065,.056,wood,M.PLANK)
   const H=window?h-.543:h-.147
   leaf.box(0,.104,.044,X-.19,.121,.053,tint(wood,.92),M.PLANK)
   leaf.box(0,H,.047,X-.191,.112,.048,wood,M.PLANK)
   if(window){
    leaf.front(0,h-.284,.036,X-.204,.372,0x3b4542,M.GLASS)
    for(let dx of [-.155,.155])leaf.box(X*dx,h-.284,.048,.033,.402,.037,trim,M.PLANK)
    leaf.box(0,h-.075,.048,X-.203,.078,.042,wood,M.PLANK)
   }
   if(l===2){
    const n=round((X-.199)/.138)
    for(let i=0;i<n;i++)leaf.box((X-.199)*((i+.5)/n-.5),(H+.097)*.5,.022,
     (X-.199)/n-.006,H-.222,.031,tint(wood,.934+.026*((i*7)%5)),M.PLANK)
   }
   leaf.beam([s*(X*.5-.086),.149,.044],[-s*(X*.5-.086),H-.049,.044],.081,.035,wood,M.PLANK)
   for(let y of [.328,H-.217])strap(q,s*(X-.091),y,-s,l)
   pull(q,s*.088,.954,l)
  }
  q.front(0,h*.5,.07,.021,h-.055,shadow)
 }else if(style==='slat'){
  const n=round(h/.143)
  for(let j=0;j<n;j++)q.box(0,h*(j+.5)/n,.039,w-.087,h/n-.014,.046,tint(wood,1.028-j*.005),M.PLANK)
  if(l===2)q.box(0,.396,.084,.237,.038,.039,metal,M.METAL)
 }else{
  const n=style==='wide'?(w>4?4:2):4,W=(w-.106)/n,H=(h-.066)/4
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){
   const xx=W*(i+.5-n/2),yy=.035+H*(j+.5)
   const light=j===3&&style==='square'
   q.front(xx,yy,.026,W-.054,H-.063,light?0x545c58:tint(wood,.745),light?M.GLASS:M.PLANK)
   if(light){
    q.box(xx,yy,.053,.031,H-.068,.044,trim,M.PLANK)
    q.box(xx,yy,.056,W-.061,.029,.035,trim,M.PLANK)
   }else{
    q.box(xx,yy,.032,W-.124,H-.126,.024,tint(wood,1.017),M.PLANK)
    if(l===2)q.box(xx,yy,.047,W-.199,H-.196,.016,wood,M.PLANK)
   }
  }
  for(let j=1;j<4;j++)q.front(0,.035+H*j,.024,w-.064,.012,tint(wood,.57))
  if(l===2)q.box(0,.577,.058,.208,.027,.057,metal,M.METAL)
 }
}

// Slim moulded polycrystalline panels along the south slope. All corners,
// including the frames, sit on the same sloped support plane.
function solar(f,l,w,d,y,h,count){
 let X=w*.5+.21,k=(h+.06)/X
 const n=unit(-k*f.u,1,-k*f.v)
 const at=(u,v,o)=>f.p(-u,y+h-k*u+o,v)
 function skin(a,b,z,Z,o,color,mat){
  f.b.quad(at(a,z,o),at(b,z,o),at(b,Z,o),at(a,Z,o),color,mat,n)
 }
 const A=.123,B=X-.193,D=(d-.475)/count
 for(let i=0;i<count;i++){
  let z=-d*.5+.218+i*D,Z=z+D-.035
  skin(A,B,z,Z,.073,0xb4b4a8,M.METAL)
  skin(A+.041,B-.041,z+.037,Z-.037,.082,0x263449,M.GLASS)
  if(l===2){
   for(let j=1;j<5;j++){
    const x=A+(B-A)*j/5
    skin(x-.006,x+.006,z+.047,Z-.047,.091,0x657281,M.METAL)
   }
   skin(A+.05,B-.05,(z+Z)*.5-.009,(z+Z)*.5+.009,.091,0x82909b,M.METAL)
  }
 }
}
function build(b,row,l,nav){
 if(nav)return // The city ring is already solid in Grounds.
 const [id,,,,points]=row,p=buildings[id],e=edge(points,p.edge),a=edge(points,(p.edge+2)%4)
 const w=e.w,d=hypot(a.cx-e.cx,a.cz-e.cz),X=w/2,y=p.eave
 const q=new Frame(b,e.cx,e.cz,e.a),f=q.sub(0,-d/2),{paint,trim,roof}=p
 const exterior=id===50530?M.SHAKE:id===67375?M.PLANK:id===50536?M.STUCCO:M.CLAP
 f.box(0,(y+.15)/2,0,w,y-.15,d,paint,exterior,15)
 f.box(0,.156,0,w+.017,.197,d+.021,tint(paint,.713),M.CONCRETE,31)
 if(p.flat){
  f.box(0,y+.045,0,w+.29,.222,d+.344,trim,M.PLANK)
  f.box(0,p.peak,0,w+.338,.063,d+.407,roof,M.GRAVEL)
 }else{
  const sideways=p.sideways,shape=sideways?f.sub(0,0,pi/2):f
  gable(shape,sideways?d:w,sideways?w:d,y,p.peak-y,roof,paint,trim,l,M.ROOF,p.hip||0,exterior,.21)
  if(id===50530||id===66872)solar(f,l,w,d,y,p.peak-y,id===50530?5:4)
 }
 for(let args of p.doors)laneDoor(q,l,trim,...args)
 if(!l)return
 for(let s of [-1,1]){
  for(let z of [-d+.033,-.033])q.box(s*(X-.03),y*.5+.074,z,.127,y-.168,.13,trim,M.PLANK)
  const r=f.sub(0,s*d/2,s<0?pi:0)
  if(!p.sideways&&!p.flat&&!p.hip){
   if(p.peak-y>.615){
    const h=(p.peak-y)*.283
    r.front(0,y+h+.039,.031,.58,h,tint(trim,.333),M.PLANK)
    for(let i=0;i<4;i++)r.box(0,y+(i+2.37)*h*.25,.054,.598,.031,.072,trim,M.PLANK)
   }
   if(l===2)for(let a of [-1,1]){
    r.beam([a*(X+.212),y+.008,.213],[0,p.peak+.067,.213],.058,.212,tint(trim,1.069),M.PLANK)
    if(id===50529)r.beam([a*(X-.327),y-.341,.104],[a*(X-.327),y-.112,.274],.083,.076,0x746142,M.PLANK)
   }
  }
 }
 if(id===50569){
  const p=q.sub(1.408,.009)
  p.box(0,1.154,.022,.911,2.014,.061,trim,M.PLANK)
  p.box(0,1.152,.064,.786,1.897,.054,0x776149,M.PLANK)
  sash(p,0,1.645,.093,.568,.442,1,milk,l,2)
  pull(p,-.283,1.031,l)
 }else if(id===50529)sconce(q,0,2.089,.02,l)
 else if(id!==50570)sconce(q,id===50563?-1.774:X-.193,1.933,.039,l)
 const end=f.sub(0,-d*.5,pi)
 if(id!==50570&&id!==67375)sash(end,0,1.697,.012,id===50536?1.814:1.177,.669,2,trim,l,2)
 for(let s of [-1,1]){
  const g=f.sub(s*X,0,-s*pi/2)
  if(l===2&&exterior===M.CLAP)course(g,0,.002,d-.174,.262,y-.195,paint,l,.164,.012)
  if(!p.flat&&!p.sideways){
   g.box(0,y-.146,.232,d+.574,.092,.128,tint(trim,.722),M.METAL)
   downspout(g,s*(d*.5-.178),.012,y-.146,tint(trim,.879),l,.214)
  }
 }
}
export const laneDGarages=Object.fromEntries(Object.keys(buildings).map(id=>[id,build]))
