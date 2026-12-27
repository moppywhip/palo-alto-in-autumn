import {Frame} from './mesh.js'
import {pi,abs,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,door} from './millwork.js'
import {glass,counter,tablet} from './display.js'
import {pots} from './garden.js'
import {walls,sash,lantern,emblem,bottle} from './laneDetails.js'

import {display} from './laneGlass.js'

// 416–424 Waverley shares a shallow ridge and a low covered passage
// between the Waverley sidewalk and the municipal lot on Florence.
const x0=297.271,x1=330.338,Z=-95.29,H=1.194,W=x1-x0
const honey=0xc39e71,caramel=0x98714c,biscuit=0xd5b88d,gold=0x907042,teak=0x634538,
  plaster=0xf2ebde,cream=0xebd9b5,juniper=0x405147,terrazzo=0xc2b9a9,aluminum=0xa4a59f,
  navy=0x17364d,salmon=0xa96268,pink=0xffd7ca,plum=0x733856

function placard(f,l,x,y,w,h,id,lines,bg,mat=0xecebe5){
 f.box(x,y,.089,w,h,.078,mat,M.METAL)
 let uv=emblem(id,round(w*149),round(h*149),lines,bg)
 f.front(x,y,.133,w-.036,h-.039,paper,M.SIGN,uv)
 if(l===2)for(let v of [-1,1])for(let u of [-1,1])f.disk(x+v*(w/2-.058),y+u*(h/2-.036),.137,.013,.013,iron,M.METAL,6)
}
function shadeWall(f,l,w,front){
 let [x,X]=[-w/2,w/2]
 walls(f,x,X,.08,2.741,[[0,w-.346,1.081,2.157]],front?honey:biscuit,M.PLANK)
 let q=sash(f,l,0,w-.346,1.081,2.157,cream,aluminum,3,0,.113,.039)
 q.front(0,1.657,.006,w-.434,.907,front?0x978a82:0xc4b9b3,M.BLINDS)
 f.box(0,.422,.007,w,.601,.043,biscuit,M.PLANK)
 if(l)for(let i=-6;i<=6;i++)f.box(i*w/13,.64,.029,.027,.968,.018,caramel,M.PLANK)
}
function exterior(f,l,east){
 const V=7.627
 for(let s of [-1,1]){
  let x=s*(V+H)/2
  shadeWall(f.sub(x+s*.743,0),l,4.591,east)
  let a=(V+H)/2+.743-2.295
  f.box(s*(H+a)*.5,1.426,-.054,a-H+.02,2.692,.116,honey,M.PLANK)
  f.box(s*(V-.06),1.426,-.061,.239,2.693,.142,honey,M.PLANK)
  if(east){
   f.box(s*(H+.846),1.484,.078,1.789,2.684,.227,honey,M.PLANK)
   f.box(s*(V-.076),1.469,.14,.154,2.682,.152,caramel,M.PLANK)
  }
 }
 if(!east){
  for(let u of [-2.197,2.197])door(f,u,.064,1.123,2.486,teak,l,'',false,23,false,1.426)
  if(l){
   f.box(4.058,1.592,.336,.733,.823,.532,aluminum,M.METAL)
   f.pole(3.991,.392,.113,2.573,.033,iron,M.METAL)
   for(let i=0;i<3;i++)f.box(4.056,1.412+.151*i,.623,.513,.021,.041,iron,M.METAL)
  }
  return
 }
 let rail=f.sub(1.137,.119)
 for(let i=0;i<6;i++){
  let x=-.413+.149*i
  rail.box(x,2.289,.038,.059,1.519,.108,cream,M.PLANK)
 }
 rail.box(.013,1.549,.069,.965,.134,.134,caramel,M.PLANK)
 rail.box(.017,.848,.01,.958,1.439,.21,honey,M.PLANK)
 placard(f.sub(0,.237),l,2.209,2.032,1.048,.813,'416-address',[
  ['416–424',78,43,143,54,'Narrow',756,6,'#2f2523'],
  ['WAVERLEY ST',78,92,134,17,'Sans',558,8,'#745752']
 ],'#eee7dd')
 placard(f.sub(1.684,.141),l,0,1.492,1.577,.355,'416-dental',[
  ['HARRY TSENG, DDS',117,18,191,20,'Sans',718,4,'#214859'],
  ['& ASSOCIATES    •    SUITE A',117,38,201,13,'Sans',661,4,'#435e66']
 ],'#f3f1ed')
 if(l){
  for(let i=0;i<21;i++){
   let u=(i-10)*.747
   f.box(u,3.25-.054*abs(u),.339,.042,.964,.213,0x8e734f,M.PLANK)
  }
  for(let i=0;i<9;i++)for(let s of [-1,1]){
   f.beam([0,2.997+i*.096,.479],[s*V,2.607+i*.096,.479],.052,.061,0xbca378,M.PLANK)
  }
  f.beam([0,2.866,.464],[V,2.483,.464],.118,.109,milkColor,M.PLANK)
  f.beam([0,2.866,.464],[-V,2.483,.464],.118,.109,milkColor,M.PLANK)
 }
}
const milkColor=0xe9e5d8
function chairSeat(q,l,c=0x755551){
 q.pole(0,0,.179,.091,.241,iron,M.METAL,.126,8)
 q.pole(0,0,.254,.322,.04,aluminum,M.CHROME,.051,7)
 q.box(0,.627,0,.477,.143,.438,c,M.FABRIC)
 q.beam([0,.627,-.179],[0,.996,-.266],.124,.446,c,M.FABRIC)
 if(l===2)for(let s of [-1,1])q.box(s*.223,.707,-.042,.071,.201,.257,c,M.FABRIC)
}
function manicure(q,l){
 let v=display(q,l,0,6.216,2.42,-1.944,1.024,'418',{d:5.315,sill:.773,trim:cream,cross:2.163,spacing:1.274,wall:0xe3cfc1,paving:0xb9a391,coating:.314})
 sign(v,.441,1.901,.072,2.934,.344,'Nails by Michelle',plum,'Script',510,1)
 sign(v,1.541,1.593,.073,1.062,.133,'& MAGGIE',plum,'Sans',634,4)
 if(!l)return
 let R=rng(418)
 // Nail polish display behind the glass. Each bottle has colored
 // lacquer, a tinted shoulder and a tall black cap.
 let p=v.sub(-.132,-4.947)
 p.box(0,1.463,.042,2.697,1.416,.073,0x8a5e55,M.PLANK)
 p.front(0,1.461,.081,2.614,1.331,0xdbc2b3,M.PLANK)
 let hues=[0xcf5269,0x994133,0xbd635f,0xe29199,0xffc6bb,0xaa6a99,0x663769,0x374257,0x327767]
 for(let i=0;i<5;i++){
  let y=.914+.23*i
  p.box(0,y,.117,2.669,.026,.14,paper,M.PLANK)
  if(l===2)for(let k=0;k<21;k++){
   let x=(k-10)*.118
   p.box(x,y+.063,.14,.068,.094,.055,hues[(i+floor(k/5))%9],M.MATTE)
   p.box(x,y+.139,.14,.04,.076,.041,iron,M.METAL)
  }
 }
 for(let x of [-.214,1.757]){
  let a=v.sub(x,-2.324)
  a.box(0,.864,0,1.254,.085,.526,milkColor,M.STONE)
  for(let s of [-1,1]){
   chairSeat(a.sub(0,s*.502,s>0?pi:0),l,s<0?salmon:0x875a6d)
   a.box(s*.495,.509,0,.174,.648,.416,0xc69b82,M.PLANK)
  }
  if(l===2){
   a.pole(-.417,0,.896,.468,.019,iron,M.CHROME)
   a.pipe([-.421,1.345,0],[-.066,1.344,.021],.022,iron,M.CHROME)
   a.box(-.107,1.324,.036,.351,.072,.119,paper,M.METAL)
   a.box(-.128,1.288,.043,.299,.017,.113,0xffe1b4,M.GLOW)
   a.box(.098,.987,.011,.442,.177,.256,0xd8aba5,M.PLANK)
   for(let i=0;i<3;i++)a.pole(.381,.1*i-.112,.915,.077,.041,hues[i+2],M.MATTE,.037,6)
  }
  v.box(x,2.392,-2.278,1.782,.057,.357,0xffead5,M.GLOW)
 }
 pots(v,-2.694,-1.95,R,l,1.052,0xe2c3b1)
 counter(v.sub(-1.843,-3.776),1.677,.948,.608,caramel,milkColor)
 tablet(v,-1.746,-3.699,.988,l)
 v.box(1.099,2.382,-.945,1.712,.061,.163,0xffe6db,M.GLOW)
 sign(v,-1.955,1.564,.066,.768,.092,'NAIL STUDIO',paper,'Sans',581,5)
}
function dentist(q,l){
 let v=display(q,l,0,6.542,2.479,-2.37,1.037,'416 A',{d:5.046,sill:.839,trim:aluminum,cross:2.164,spacing:1.897,wall:0xdde4df,paving:0xb8b8af,coating:.29})
 sign(v,-2.368,1.563,.062,.801,.112,'SUITE A',paper,'Sans',766,7)
 if(!l)return
 let s=v.sub(0,-4.863)
 s.box(0,1.411,.021,4.032,1.926,.136,navy,M.PLANK)
 sign(s,0,1.879,.097,2.373,.246,'HARRY TSENG DDS',paper,'Sans',567,8)
 sign(s,0,1.614,.097,1.404,.128,'& ASSOCIATES',paper,'Sans',446,8)
 let d=v.sub(.177,-3.013)
 counter(d,3.241,1.103,.693,0xb68861,0xe4decf)
 tablet(d,.576,-.012,1.122,l)
 for(let i=0;i<3;i++){
  let a=v.sub(2.772,-1.077-.659*i,pi/2)
  chairSeat(a,l,0x6593a0)
  if(l===2){
   a.box(0,.794,-.161,.332,.027,.053,0x35697a,M.PLANK)
   d.box(-.517,1.123+i*.068,.066,.418,.044,.27,tint(paper,1-.112*i),M.MATTE)
   d.front(-.516,1.123+i*.068,.203,.404,.039,i%2?navy:0x658c93)
  }
 }
 if(l===2){
  d.box(-.989,1.251,-.012,.372,.269,.041,navy,M.METAL)
  sign(d,-.989,1.253,.018,.298,.083,'CHECK IN',paper,'Narrow',608,0)
 }
 for(let x of [-1.583,1.42])v.box(x,2.399,-2.616,1.628,.108,.664,0xffefd8,M.GLOW)
 pots(v,2.689,-3.842,rng(418),l,1.206)
 v.box(.548,1.387,.049,4.741,.627,.008,0xe1e8e7,M.MATTE)
 for(let y of [1.04,1.742])v.box(.548,y,.053,4.728,.024,.012,0xe8e3d9,M.MATTE)
 sign(v,.434,1.416,.072,2.673,.183,'Dr. Tseng & Associates',navy,'Fraunces',567,4)
}
function officeDoor(q,l,id,name=''){
 door(q,0,.026,1.016,2.416,teak,l,id,false,23,false,.97)
 if(l){
  q.box(.752,1.588,.037,.351,.186,.084,0xdbc8a6,M.METAL)
  sign(q,.752,1.592,.085,.301,.104,id,teak,'Sans',672,2)
  if(name)sign(q,.007,1.538,.094,.777,.157,name,paper,'Sans',673,1)
 }
}
function suites(f,l,north){
 let cuts=north?[[4.715,6.216,.145,2.42],[12.467,1.012,.144,2.417],[17.494,5.731,.911,2.168],[26.01,5.127,.96,2.156]]:
 [[25.616,6.542,.15,2.48],[14.494,1.012,.143,2.417],[17.121,3.262,.928,2.181],[8.629,1.012,.144,2.418],[5.455,4.119,.96,2.169]]
 walls(f,0,W,.074,2.699,cuts,honey,M.PLANK)
 for(let [u,w,b,t] of cuts){
  let q=f.sub(u,0)
  if(north&&u===4.715)manicure(q,l)
  else if(!north&&u===25.616)dentist(q,l)
  else if(w<1.123)officeDoor(q,l,north?'420':u===14.494?'422':'424',u===8.629?'Centigrade':'')
  else{
   let v=sash(q,l,0,w,b,t,biscuit,aluminum,round(w/1.376),0,.094,.041)
   if(l)v.front(0,(b+t)/2,.015,w-.106,t-b-.086,0xd5d7c4,M.BLINDS)
  }
 }
 for(let i of [1.06,9.94,21.645,30.732]){
  let v=f.sub(i,0)
  v.box(0,1.409,.059,.142,2.611,.144,caramel,M.PLANK)
  if(l)lantern(v,0,2.163,.194,l,false,teak)
 }
}
function arcadeRoof(f,l){
 const V=7.843
 for(let s of [-1,1]){
  f.b.quad(f.p(0,2.886,.792),f.p(s*V,2.496,.792),f.p(s*V,2.496,-W-.083),f.p(0,2.886,-W-.083),0xac9d82,M.ROOF)
  f.box(s*V,2.456,-W/2,.138,.086,W+1.544,cream,M.PLANK)
  f.b.quad(f.p(0,3.531,.24),f.p(s*V,3.09,.24),f.p(s*V,3.09,-W),f.p(0,3.531,-W),0xcfc6b6,M.GRAVEL)
 }
 f.box(0,2.751,-W/2,2*V,.138,W+.021,plaster,M.STUCCO)
 for(let z of [.266,-W-.086])f.box(0,2.925,z,15.546,.353,.061,honey,M.PLANK)
 if(l)for(let i=0;i<12;i++){
  let z=-1.1-2.73*i
  f.box(0,2.63,z,2*H+.283,.154,.181,teak,M.PLANK)
  f.box(0,2.665,z-.938,.413,.133,.821,0xb6b1a9,M.METAL)
  f.box(0,2.594,z-.941,.328,.022,.728,0xffebca,M.GLOW)
  if(i%4===2)f.box(-3.11,3.521,z,1.061,.737,1.5,0xb8b3aa,M.METAL)
 }
 f.flat(0,.149,-W*.5,2*H,W+.591,terrazzo,M.TERRAZZO)
 for(let u of [-1.077,1.077])f.flat(u,.151,-W*.5,.031,W+.564,0x8d785c,M.STONE)
}
export function waverleyCourt(b,r,l){
 let f=new Frame(b,x1,Z,-pi/2)
 suites(new Frame(b,x0,Z-H),l,true)
 suites(new Frame(b,x1,Z+H,pi),l,false)
 for(let s of [-1,1]){
  let q=f.sub(s*7.734,-W/2,-s*pi/2)
  q.box(0,1.554,-.031,W,3.063,.094,biscuit,M.PLANK)
  q.box(0,3.044,.061,W+.243,.126,.233,cream,M.METAL)
  if(l)for(let i=-4;i<=4;i++)q.box(i*3.56,1.408,.031,.054,2.468,.094,caramel,M.PLANK)
 }
 arcadeRoof(f,l)
 exterior(f,l,true)
 exterior(f.sub(0,-W,pi),l,false)
 if(l){
  for(let x of [-3.637,1.666]){
   let q=new Frame(b,302.969+x,-95.28)
   pots(q,x<0?0:.842,x<0?-.862:.887,rng(x),l,.697,0xd58982,.16)
  }
 }
}
export function courtBarriers(g){
 let f=new Frame(null,x1,Z,-pi/2)
 for(let s of [-1,1])g.rect(f,s*4.462,-W/2,6.591,W)
 g.rect(f,1.103,.171,.972,.381)
 for(let [x,z] of [[299.332,-96.142],[305.477,-94.393]])g.disc(x,z,.256)
 return true
}

