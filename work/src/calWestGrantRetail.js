// The two deep entry porches and rust-coloured fins are set off the
// footprint at 2675 El Camino Real. The tall rectangle on the east is
// the slatted mechanical screen over the service drive.
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {sash,serviceDoor,conduit,guard} from './calBirchJoinery.js'
import {span} from './willowApproachCraft.js'
import {bush} from './garden.js'
import {retailSite} from './calWestGrantRetailLot.js'
import {retailFittings,rail} from './calWestGrantRetailRoom.js'
const cream=0xebe7df,sand=0xa98371,white=0xf7f3ed,iron=0x392b25
const rust=0x834837,shade=0x683e34,alum=0xaba69e,steel=0x888882
const H=5.188,h=3.197,W=18.231,D=35.461
const lift=.461
const store=p=>p.sub(-178.789,261.949,.00295)
const floor=[
 [[-178.764,292.691,-168.458,292.697,-168.456,296.757,-178.832,296.701],lift,0xb4a38a,M.CONCRETE],
 [[-172.724,296.683,-170.889,296.692,-170.896,297.164,-172.723,297.154],.308,0xcfbd9f,M.CONCRETE],
 [[-179.187,292.709,-178.719,292.708,-178.723,294.501,-179.189,294.499],.307,0xc6b397,M.CONCRETE],
]
function bays(q,l,w,n,doors=[],num='',southern=false){
 const joints=[]
 for(let j=0;j<=n;j++)joints.push(-w/2+j*w/n)
 sash(q,l,joints,{base:southern?lift:.155,frame:alum,head:h-.132,transom:southern?2.573:2.526,
  sill:southern?.536:.398,fill:southern?cream:sand,width:.064,doors,num,coating:southern?.381:.327,clear:true})
}
function wall(p,x,z,X,Z,color,y=.093,Y=h+.052){
 const q=span(p,x,z,X,Z)
 q.box(0,(Y+y)/2,-.074,q.len,Y-y,.162,color,M.STUCCO,15)
 return q
}
function lightBank(p,l,x,z,n,m){
 if(!l)return
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=x+i*1.777,v=z+j*1.593
  p.pole(u,v,h-.012,.021,.089,0x706663,M.METAL,.09,9)
  p.pole(u,v,h-.019,.011,.064,0xffecc7,M.GLOW,.066,8)
 }
}
function fin(q,l,depth,low,high){
 // These thin fins rake down behind the banner as seen on the western
 // elevation. Cladding joints remain straight through the sign rail.
 const thick=.238,cap=.077
 for(let s of [-1,1]){
  const x=s*thick
  const side=[q.p(x,.125,.153),q.p(x,.125,-depth),q.p(x,low,-depth),q.p(x,high,.153)]
  q.b.quad(...(s>0?side:side.reverse()),shade,M.METAL)
 }
 q.b.quad(q.p(-thick,high,.153),q.p(thick,high,.153),q.p(thick,low,-depth),q.p(-thick,low,-depth),rust,M.METAL)
 q.front(0,(high+.115)*.5,.153,thick*2,high-.115,rust,M.METAL)
 q.sub(0,-depth,pi).front(0,(low+H-.223)*.5,0,thick*2,low-H+.223,shade,M.METAL)
 if(l){
  for(let x of [-.113,.109])q.front(x,(high+.142)*.5,.155,.014,high-.142,shade,M.METAL)
  for(let y of [1.591,3.053,5.106])q.front(0,y,.156,.47,.011,shade,M.METAL)
  q.box(0,high-.031,.092,.495,cap,.139,shade,M.METAL)
 }
}
function shadeRail(q,l,w,c){
 q.box(0,3.941,.406,w,.338,.271,c,M.METAL)
 const n=Math.round(w/1.873)
 for(let j=0;j<=n;j++){
  const x=(w-.196)*(j/n-.5)
  q.box(x,3.863,.131,.146,.176,.611,c,M.METAL)
  if(l){
   q.beam([x,3.118,.025],[x,3.793,.441],.065,.049,shade,M.METAL)
   for(let s of [-.021,.021])q.disk(x+s,3.849,.548,.013,.011,alum,M.CHROME,7)
  }
 }
}
function letters(p,l,w,raised=false){
 const red=0xb53928
 const a=raised?5.176:4.141
 const c=raised?iron:red
 for(let h of [-.183,.183])p.box(0,a+h,-.003,w-.113,.064,.187,shade,M.METAL,63)
 if(!raised){
  const q=p.sub(-w*.5-.465,.027)
  q.box(0,a,.043,.796,.814,.167,iron,M.METAL,63)
  // A small contrasting pepper beside the letters, drawn in strokes.
  q.ball(.008,a-.043,.136,.114,white,M.MATTE,.163,.047,8)
  q.pipe([-.057,a-.11,.133],[-.079,a+.078,.138],.063,white,M.MATTE,.115,7)
  q.pipe([-.061,a+.073,.138],[.067,a+.17,.138],.066,white,M.MATTE,.043,7)
  q.pipe([.069,a+.166,.138],[.139,a+.31,.137],.048,white,M.MATTE,.025,6)
  q.pipe([-.029,a-.101,.137],[.142,a-.256,.133],.084,white,M.MATTE,.024,7)
 }
 p.box(0,a,.093,w,.869,.126,c,M.METAL,63)
 if(l){
  p.front(0,a,.162,w-.08,.79,tint(c,.947),M.METAL)
  p.front(0,a-.349,.165,w-.057,.054,tint(c,1.231),M.METAL)
 }
 // White capitals set off a dark return, offset from the stucco.
 sign(p,.021,a-.033,.189,w-.327,.474,'CHIPOTLE',iron,'Sans',800,4)
 sign(p,0,a,.238,w-.327,.474,'CHIPOTLE',white,'Sans',800,4)
}
function north(p,l,g){
 const front=p.sub(0,0,pi),side=p.sub(0,0,pi/2)
 if(g){
  // North porch with two rails and a clear approach at the main doors.
  g.rect(p,.379,.356,.798,.771)
  g.rect(p,5.214,1.559,.698,3.061)
  g.rect(p,.417,5.369,.823,.738)
  guard(g,p,.552,.683,.559,4.909,.052)
  guard(g,p,.781,.629,4.91,.632,.05)
  return
 }
 p.box(.372,1.653,.372,.751,3.121,.736,sand,M.STUCCO,15)
 p.box(5.259,1.621,1.573,.729,3.147,3.172,sand,M.STUCCO,15)
 p.box(1.478,1.632,5.318,2.961,3.164,.789,sand,M.STUCCO,15)
 front.front(-W/2,(H+h)/2,0,W,H-h,sand,M.STUCCO)
 side.front(7.703,(H+h)/2,0,15.406,H-h,sand,M.STUCCO)
 letters(side.sub(3.29,.015),l,3.516)
 const face=front.sub(-8.305,.21)
 face.box(0,4.631,-.277,5.404,2.867,.406,sand,M.STUCCO,51)
 letters(face,l,3.613,true)
 fin(front.sub(-5.643,.142),l,5.319,6.121,6.093)
 fin(front.sub(-10.928,.156),l,5.319,6.022,6.148)
 fin(side.sub(5.661,.228),l,5.833,6.176,7.231)
 fin(side.sub(11.433,.208),l,5.91,6.178,6.29)
 shadeRail(side.sub(8.541,.014),l,5.696,rust)
 bays(front.sub(-8.336,-.431),l,4.856,4,[1,2],'2675')
 bays(side.sub(8.544,-.319),l,5.143,4,[0],'2675')
 // Glass behind the sheltered tables turns from the north return to
 // the street side, with a low kick plate and a single transom.
 bays(front.sub(-2.988,-3.997),l,3.937,3)
 bays(side.sub(2.331,-4.892),l,2.741,3)
 p.box(4.883,1.647,3.872,.234,3.11,.427,alum,M.METAL,15)
 wall(p,4.962,.718,4.963,4.061,sand,.104,.36)
 wall(p,4.955,4.032,5.348,4.032,sand)
 wall(p,1.02,3.987,1.017,4.996,sand)
 wall(p,5.731,.089,5.732,1.071,sand)
 wall(p,5.759,.723,6.04,.735,sand)
 wall(p,10.621,.438,11.364,.445,sand)
 wall(p,.001,11.581,.012,15.404,sand)
 wall(p,11.142,.042,18.241,.047,sand)
 wall(p,18.168,.062,18.165,5.145,sand)
 rail(p,l,.539,.623,.544,4.892)
 rail(p,l,.719,.626,4.9,.628)
 lightBank(p,l,1.29,1.241,3,2)
}

function south(p,l,g){
 const side=p.sub(0,0,pi/2)
 if(g){
  g.rect(p,.393,D-.371,.779,.78)
  g.rect(p,4.939,D-.662,.536,1.521)
  g.rect(p,14.233,32.766,8.202,5.373)
  guard(g,p,6.037,33.261,6.059,35.841)
  guard(g,p,8.056,33.261,8.045,35.841)
  guard(g,p,.613,32.817,.661,34.641)
  guard(g,p,9.837,33.611,9.863,35.214)
  guard(g,p,9.292,35.917,17.893,35.918,.274)
  return
 }
 fin(side.sub(15.41,.262),l,5.867,6.062,6.213)
 fin(side.sub(30.447,.284),l,5.962,6.212,7.293)
 shadeRail(side.sub(22.847,.061),l,14.851,shade)
 const s=p.sub(0,D)
 side.front((D+15.406)/2,(H+h)/2,0,D-15.406,H-h,cream,M.STUCCO)
 s.front(5.114,(H+h)/2,.004,10.228,H-h,cream,M.STUCCO)
 p.box(14.152,2.634,32.821,8.161,5.118,5.284,cream,M.STUCCO,15)
 p.box(9.872,1.661,34.043,.449,3.156,2.963,cream,M.STUCCO,15)
 p.box(9.901,4.172,34.046,.443,2.037,2.901,cream,M.STUCCO,15)
 p.box(.402,1.621,35.111,.772,3.162,.712,cream,M.STUCCO,15)
 p.box(4.812,1.632,34.835,.452,3.127,1.427,cream,M.STUCCO,15)
 fin(s.sub(4.816,.115),l,5.747,6.194,6.223)
 // Street panels are a four-light group and a longer six-light group.
 // The October panorama shows the empty bay with a blue leasing sheet.
 const w=side.sub(22.814,-.296)
 bays(w.sub(-4.322,0),l,5.532,4,[],'',true)
 bays(w.sub(2.928,0),l,8.192,6,[],'',true)
 w.box(-1.371,1.735,.024,.397,2.897,.393,cream,M.STUCCO,15)
 w.box(7.264,1.667,.073,.521,3.144,.597,cream,M.STUCCO,15)
 w.box(-7.258,1.67,.033,.398,3.131,.486,cream,M.STUCCO,15)
 w.front(-6.402,1.974,.062,1.189,1.588,0x51748a,M.MATTE)
 sign(w,-6.411,2.18,.068,.991,.126,'FOR LEASE',white,'Sans',615,3)
 if(l){
  w.front(-6.398,1.441,.065,1.188,.481,0xacc1cd,M.MATTE)
  for(let j=0;j<3;j++)w.front(-6.511,1.943-.064*j,.069,.63-.114*j,.021,white,M.MATTE)
 }
 s.box(12.758,4.846,.042,10.659,.154,.117,0xd9d9d1,M.STUCCO,51)
 s.front(2.527,4.077,.012,3.42,.489,0xe7e3db,M.STUCCO)
 sign(s,5.979,4.519,.054,.846,.182,'2675',iron,'Sans',677,3)
 bays(s.sub(7.208,-2.754),l,4.304,4,[1,2],'2675-B',true)
 bays(s.sub(2.972,-2.749),l,3.687,3,[],'',true)
 bays(side.sub(31.641,-1.141),l,1.566,2,[],'',true)
 p.box(1.101,1.753,32.529,.169,2.794,.362,alum,M.METAL,15)
 p.box(4.914,1.623,32.634,.437,3.083,.487,cream,M.STUCCO,15)
 p.box(9.611,1.613,32.668,.491,3.063,.642,cream,M.STUCCO,15)
 p.box(.773,1.644,30.884,1.328,3.157,.313,cream,M.STUCCO,15)
 // Two low risers up from the Sheridan sidewalk.
 p.box(4.947,.274,32.771,9.834,.366,3.943,concrete,M.CONCRETE,15)
 p.box(7.091,.197,34.906,1.841,.227,.46,concrete,M.CONCRETE,15)
 p.box(-.128,.191,31.584,.458,.242,1.84,concrete,M.CONCRETE,15)
 for(let x of [6.068,8.041])handrail(p,x)
 for(let [x,z,X,Z]of [[.659,33.099,.723,34.616],[9.808,33.439,9.839,35.204]])rail(p,l,x,z,X,Z,.454)
 lightBank(p,l,1.419,33.517,5,1)
 if(l){
  for(let j=0;j<7;j++){
   const a=1.162+j*.491
   bush(p,a,.162,35.044,.278,.382,j%3?0x68922b:0x9f9933,rng(147+j),1)
  }
  for(let j=0;j<2;j++)p.flat(7.083,j?.309:.462,34.637+.432*j,1.75,.032,0x7a6143,M.METAL)
 }
}
const concrete=0xc5b8a3
function handrail(p,x){
 for(let [z,y,h]of [[33.597,.459,.878],[35.749,.151,.926]])p.pole(x,z,y,h,.033,alum,M.CHROME,.032,7,false)
 p.pipe([x,1.337,33.416],[x,1.337,34.303],.031,alum,M.CHROME,.031,7,false)
 p.pipe([x,1.337,34.303],[x,1.076,35.746],.031,alum,M.CHROME,.031,7,false)
 p.pipe([x,1.076,35.746],[x,1.076,35.922],.031,alum,M.CHROME,.031,7)
}
function service(p,l){
 const q=p.sub(W,D*.5,-pi/2)
 q.box(0,2.656,-.142,D,5.136,.286,0xb0a697,M.STUCCO,3)
 serviceDoor(q,l,5.716,.157,1.206,2.423,steel)
 serviceDoor(q,l,-8.492,.159,1.122,2.315,steel)
 conduit(q,l,-12.141,1.043,4.726)
 // Louvered rectangle. The east side is the high point of the roof.
 const n=24,a=-12.974,b=12.22
 q.box((a+b)*.5,6.214,-3.797,b-a,2.15,7.587,0x8c8578,M.METAL,31)
 q.flat((a+b)*.5,7.299,-3.808,24.619,7.147,0xaaa396,M.ROOF)
 for(let i=0;i<=n;i++)q.box(a+(b-a)*i/n,6.256,.027,.067,2.239,.119,0xb2afa7,M.METAL,15)
 const c=0xaea99d
 if(l){
  for(let j=0;j<20;j++)q.box((a+b)/2,5.237+j*.106,.022,b-a,.047,.091,c,M.METAL,51)
  for(let x of [-5.723,3.067,11.213]){
   q.pole(x,.107,.143,4.956,.044,c,M.METAL,.045,7)
   q.box(x,4.396,.194,.472,.182,.241,steel,M.METAL,47)
   q.box(x,4.296,.198,.395,.025,.176,0xffeac9,M.GLOW,47)
  }
 }
}
function premises(f,l,g){
 const p=store(f)
 north(p,l,g)
 south(p,l,g)
 if(g){
  g.rect(p,9.133,17.994,17.877,25.11)
  g.rect(p,11.989,2.948,12.207,5.059)
  g.rect(p,3.362,4.697,4.372,1.363)
  g.rect(p,5.31,31.384,8.501,2.527)
  return
 }
 // The soffit continues over both corners. East of the parapet the
 // slatted shelter is two metres taller than the main white roof.
 p.box(W/2,h+.053,D*.5,W,.106,D,0xded5c7,M.STUCCO,32)
 p.flat(W/2,H+.019,D/2,W,D,0xdad4ca,M.ROOF)
 service(p,l)
 retailFittings(p,l)
}
export const retail=retailSite(premises,floor)
