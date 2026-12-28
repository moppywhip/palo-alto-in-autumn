import {M,TAU,pi,tint,sin,cos,rng} from './palette.js'
import {studyFurniture} from './towerStudyPlan.js'

const wood=0x74371f,oak=0x995338,brass=0xb58e50,iron=0x292826,metal=0x55524e
const quartz=0xf4eee3,paper=0xf4eede,inky=0x172a2a
const board=(f,x,y,z,w,h,d,c=wood)=>f.box(x,y,z,w,h,d,c,M.MAPLE)
function desk(f,l,w,d,high,i){
 const top=high?1.024:.746
 board(f,0,top-.023,0,w,.046,d,0xc49671)
 board(f,0,top-.003,0,w-.004,.014,d-.007,0xd6b08b)
 f.box(0,top-.072,0,w-.103,.056,d-.066,iron,M.METAL)
 f.box(0,.14,0,w-.278,.041,.042,metal,M.METAL)
 for(let k of [-1,1]){
  let x=k*(w/2-.132)
  f.box(x,.101,0,.039,.048,d-.066,iron,M.METAL)
  for(let s of [-1,1]){
   let z=s*(d/2-.124)
   f.box(x,(top-.041)*.5+.024,z,.037,top-.139,.041,iron,M.METAL)
   f.box(x+.011,.068,z,.035,.079,.024,metal,M.METAL)
   f.pipe([x-.028,.038,z-.017],[x+.018,.038,z-.017],.037,iron,M.VINYL,.037,8)
   if(l>1)f.pipe([x-.031,.038,z-.017],[x+.022,.038,z-.017],.019,metal,M.METAL,.019,7)
  }
  if(l>1){
   f.box(x,.142,0,.05,.048,d-.2,iron,M.METAL)
   f.box(x,top-.106,0,.073,.043,d-.048,metal,M.METAL)
  }
 }
 if(l<2)return
 // A few stray papers, notebooks, a water bottle and charger.
 let t=f.sub(i%2?.363:-.591,i===1?.21:.143,i%2?-.14:.069,top+.004)
 pad(t,i)
 if(i!==2)flask(t.sub(.289,-.141),i)
 if(!i||i===2)computer(f.sub(.587,.09,.042,top+.006),i)
}
function chair(f,l,w,d,high,i){
 const y=high?-.265:0
 // Bent plywood back, splayed legs, two stretchers and steel glides.
 const c=[0xbb7d51,0x9b5831,0xaa6c46,0xc0885f][i%4]
 board(f,0,.438,.006,w-.021,.041,d-.075,c)
 board(f,0,.414,.011,w-.058,.023,d-.114,oak)
 for(let r of [-1,1]){
  for(let s of [-1,1]){
   f.beam([r*.202,.01+y,s*.201],[r*.176,.413,s*.173],.039,.042,c,M.MAPLE)
   f.box(r*.202,.012+y,s*.201,.043,.022,.045,metal,M.METAL)
  }
  f.beam([r*.152,.429,-.192],[r*.173,.832,-.27],.033,.046,c,M.MAPLE)
  board(f,r*.186,.326,0,.034,.054,.363,c)
  if(high)board(f,r*.191,.028,0,.028,.04,.409,c)
 }
 if(high){
  board(f,0,-.108,.191,.422,.034,.045,c)
  f.box(0,-.087,.191,.312,.011,.053,metal,M.METAL)
 }
 for(let j=0;j<6;j++){
  const p=i=>[(i-3)*.076,.741,-.261+.038*((i-3)/3)**2]
  f.beam(p(j),p(j+1),.218,.027,c,M.MAPLE)
 }
 if(l>1){
  for(let r of [-1,1]){
   f.pipe([r*.154,.687,-.247],[r*.154,.687,-.216],.009,brass,M.METAL)
   f.pipe([r*.154,.797,-.247],[r*.154,.797,-.216],.009,brass,M.METAL)
  }
  if(i===3||i===8)pack(f.sub(0,-.384),i===8?0x224464:0x6e713f)
 }
}
function pack(f,c){
 f.ball(0,.512,.014,.206,c,M.FABRIC,.304,.131,11)
 f.ball(0,.441,-.071,.193,tint(c,.811),M.FABRIC,.156,.093,11)
 f.box(0,.488,-.163,.108,.041,.012,0x9b613b,M.VINYL)
 f.sub(0,0,pi).ring(0,.789,.006,.067,.088,.017,tint(c,.585),M.FABRIC,13)
 for(let d of [-1,1]){
  f.beam([d*.087,.764,.065],[d*.129,.859,.183],.038,.034,tint(c,.714),M.FABRIC)
  f.beam([d*.129,.859,.183],[d*.167,.521,.248],.035,.041,c,M.FABRIC)
  f.beam([d*.167,.521,.248],[d*.145,.333,.065],.022,.037,iron,M.VINYL)
  f.pipe([d*.17,.49,-.113],[d*.036,.546,-.146],.006,0xb0ac8f,M.METAL)
 }
}
function pad(f,i){
 board(f,0,.01,0,.304,.017,.211,i%2?0x2c413f:0x704332)
 f.box(0,.024,0,.295,.019,.2,paper)
 for(let x of [-.075,.075]){
  f.box(x,.034,0,.143,.004,.207,0xfaf4e9)
  for(let j=0;j<12;j++)f.flat(x,.0366,j*.014-.07,.111-.012*sin(j),.0012,0x809eaa)
 }
 for(let j=0;j<5;j++)f.flat(-.078,.037,j*.0145-.054,.124-.028*cos(j),.0035,0x514c4c)
 f.beam([.024,.042,-.081],[.11,.042,.053],.008,.009,0xe39e45,M.VINYL)
}
function flask(t,i){
 let c=[0x285457,0xad5c3f,0xaaa99b,0x30576a][i]
 t.pole(0,0,.002,.183,.041,c,M.VINYL,.041,10)
 t.pole(0,0,.185,.026,.041,c,M.VINYL,.027)
 t.pole(0,0,.21,.037,.029,iron,M.VINYL)
 t.pole(0,0,.202,.011,.028,metal,M.CHROME)
}
function computer(f,i){
 const silver=i?0x837d72:0xb8b8b2
 f.box(0,.009,0,.326,.017,.227,silver,M.METAL)
 f.flat(0,.018,-.026,.303,.118,iron,M.VINYL)
 for(let j=0;j<5;j++)f.flat(0,.0194,-.074+.021*j,.279,.002,silver,M.METAL)
 f.flat(0,.02,.074,.113,.067,tint(silver,.918),M.METAL)
 f.beam([0,.012,-.108],[0,.229,-.152],.009,.327,silver,M.METAL)
 f.beam([0,.023,-.105],[0,.225,-.146],.003,.311,inky,M.GLASS)
 for(let i=0;i<3;i++){
  let x=i*.084-.101
  f.beam([x,.067,-.109],[x,.19,-.134],.003,.075,[0xb1c0b4,0x677587,0x89a6a8][i],M.VINYL)
 }
}


function bookcase(f,l,w,d){
 const h=2.049,r=rng(f.x+f.z)
 board(f,0,h/2,-.178,w,h,.065,0x513424)
 for(let y of [.08,.673,1.018,1.351,1.659,1.988])board(f,0,y,0,w,.038,d)
 board(f,0,.046,0,w-.046,.092,d-.037,0x4b2819)
 for(let s of [-1,0,1]){
  let x=s*(w/2-.027)
  board(f,x,h/2,0,.054,h,d-.012,oak)
  board(f,x,h/2,d/2,.069,h,.025,0x673823)
  if(s)continue
  for(let d of [-1,1]){
   board(f,d*(w/4-.012),.379,.204,w/2-.111,.549,.042,0x813f29)
   board(f,d*(w/4-.012),.379,.23,w/2-.192,.478,.022,wood)
   f.box(d*.09,.383,.278,.025,.128,.025,brass,M.METAL)
  }
 }
 board(f,0,2.047,0,w+.057,.064,d+.051,0x895437)
 if(l===2){
  // Leave some shelves empty, as in the newly restored room.
  const palette=[0x3e574c,0x6f3122,0x8e7539,0xaca086,0x865e43,0x39536b,0x574534,0x71693d]
  for(let i=0;i<2;i++){
   let y=r.pick([.693,1.039,1.372,1.679]),x=(i?0:-w/2)+.036
   if(r()>.705)continue
   for(let k=0,n=r.b(4,14);k<n;k++){
    let t=r.b(.023,.069),h=r.b(.213,.272),c=r.pick(palette)
    x+=t+.006
    f.box(x-t/2,y+h/2,.036,t,h,.261,c,M.FABRIC)
    f.box(x-t/2,y+.061,.168,t-.004,.031,.005,0xebe3cf)
    if(k%3)f.front(x-t/2,y+h-.039,.17,t,.007,brass,M.METAL)
   }
  }
 }
}
function lounge(f,l,w,d,high,i){
 const blue=tint(i===4?0x1a5464:0x17647b,.874+.024*i)
 f.box(0,.208,0,.846,.214,.827,blue,M.FABRIC)
 f.box(0,.374,.068,.613,.159,.669,tint(blue,1.18),M.FABRIC)
 f.beam([0,.277,-.286],[0,.838,-.392],.186,.811,blue,M.FABRIC)
 for(let x of [-.36,.36]){
  f.box(x,.459,.046,.126,.328,.756,blue,M.FABRIC)
  f.pipe([x,.611,-.336],[x,.611,.423],.062,tint(blue,1.097),M.FABRIC,.064,9)
  f.box(x,.436,.409,.125,.366,.036,blue,M.FABRIC)
  for(let z of [-.33,.345])f.pole(x,z,.01,.128,.023,iron,M.METAL,.036,7)
 }
 if(l>1){
  f.pipe([-.29,.401,.402],[.29,.401,.402],.043,tint(blue,1.13),M.FABRIC,.043,10)
  f.pipe([-.395,.818,-.4],[.395,.818,-.4],.068,tint(blue,1.082),M.FABRIC,.068,9)
  for(let x of [-.409,.409])f.pipe([x,.196,.404],[x,.591,.404],.009,tint(blue,.766),M.FABRIC)
 }
}
function side(f,l,w,d){
 f.box(0,.536,0,w,.054,d,quartz,M.VINYL)
 for(let x of [-1,1])f.box(x*(w/2-.028),.257,0,.056,.511,d-.004,quartz,M.VINYL)
 f.box(0,.047,0,w-.113,.046,d-.01,quartz,M.VINYL)
 if(l===2&&f.x>-456)pad(f.sub(-.013,0,.311,.563))
}
function stool(f,l,w){
 f.pole(0,0,.128,.296,w/2,0x95897d,M.FABRIC,w/2,21)
 f.pole(0,0,.424,.035,w/2,0xc3b7a4,M.FABRIC,w*.483,21)
 for(let x of [-.208,.208])for(let z of [-.178,.178])f.pole(x,z,.013,.117,.029,iron,M.METAL)
}
function lamp(f,l){
 const brass=0x785130
 f.pole(0,0,.019,.065,.151,brass,M.METAL,.097,13)
 f.pole(0,0,.077,1.255,.019,brass,M.METAL,.013,8)
 f.ball(0,1.29,0,.083,0xffe6ac,M.GLOW,.067,.074,9)
 const g=rng(76241),b=f.b,n=l>1?32:16
 const p=(j,i)=>{
  const a=TAU*j/n,r=[.029,.124,.232,.312,.346][i],y=[1.537,1.494,1.423,1.34,1.281+.022*cos(a*8)][i]
  return [cos(a)*r,y,sin(a)*r]
 }
 for(let j=0;j<n;j++){
  for(let i=0;i<4;i++){
   const c=i===2&&j%4===1?0xffbc62:i===3?g.pick([0x366250,0x52743c,0x749b47,0x40704c]):g.pick([0x9dab6e,0xd6c357,0x98af67,0xcce587])
   const a=p(j,i),A=p(j+1,i),v=p(j+1,i+1),V=p(j,i+1)
   const pt=P=>f.p(...P)
   b.quad(pt(a),pt(A),pt(v),pt(V),c,i===3?M.GLAZE:M.GLOW)
   b.quad(pt(A),pt(a),pt(V),pt(v),tint(c,1.14),M.GLOW)
   if(j%2===0||l>1)f.pipe(a,V,.0045,iron,M.METAL,.0045,4,false)
   if(l>1||i===3)f.pipe(v,V,.0045,iron,M.METAL,.0045,4,false)
  }
 }
 f.pole(0,0,1.513,.038,.092,brass,M.METAL,.037,10)
 f.ball(0,1.571,0,.029,brass,M.METAL,.041,.029,7)
 if(l>1){
  f.pole(.121,0,1.067,.298,.003,brass,M.METAL)
  f.ball(.121,1.05,0,.012,brass,M.METAL,.021,.012)
 }
}
function counter(f,l,w,d){
 const h=1.147
 f.box(0,h-.041,0,w,.082,d,quartz,M.TERRAZZO)
 f.box(0,h-.15,d/2-.028,w,.144,.081,quartz,M.TERRAZZO)
 board(f,0,.509,-d/2+.06,w-.128,.926,.106)
 board(f,0,.108,0,w-.085,.177,d-.111,0x562b21)
 for(let a of [-2,-1,0,1,2]){
  let x=a*(w-.133)/5,W=(w-.133)/5
  board(f,x,.578,0,W-.009,.861,.439,0x70412f)
  if(a===-2){
   for(let j=0;j<4;j++)board(f,x,.208+j*.248,.227,W-.087,.033,.184,oak)
  }else{
   board(f,x,.579,.228,W-.071,.774,.077)
   board(f,x,.573,.273,W-.143,.697,.017,0x81452c)
   f.box(x+.359,.812,.298,.083,.017,.047,brass,M.METAL)
  }
 }
 for(let x of [-1,1])f.box(x*(w/2-.05),h*.467,0,.097,h*.934,d+.004,quartz,M.TERRAZZO)
 if(l>1&&w>5){
  let t=f.sub(.542,.017,-.031,h)
  pad(t,2)
  t.pole(-.421,0,.003,.109,.045,0x3f574d,M.GLAZE,.052)
  for(let j=0;j<6;j++)t.pipe([-.421,.04,0],[-.427+.076*sin(j*2),.176+j*.009,.06*cos(j*2)],.005,j%2?0xc59144:0x4f4541,M.VINYL)
 }
}
const render={table:desk,chair,lounge,case:bookcase,side,stool,lamp,counter,return:counter}
export function studyRoom(b,l){
 studyFurniture(b,(kind,q,w,d,high,i)=>render[kind](q,l,w,d,high,i))
}
