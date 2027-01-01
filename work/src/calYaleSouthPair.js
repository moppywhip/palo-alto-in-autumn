// The older laser capture still shows vacant land here. The civic
// outlines and new orthophoto give two joined homes with a common drive.
import {M,pi,rng} from './palette.js'
import {ash,site,apron,solids,bollard} from './calAshPlan.js'
import {pane,downpipe,service} from './calAshMasonry.js'
import {fence,vehicles,cart} from './calYaleEastBlockDetail.js'
import {cottageDoor,hip,postLight} from './calOxfordNorthJoinery.js'
import {span} from './calCollegeWestLines.js'
import {hedge} from './calYaleLots.js'
import {tuft,bush,pots} from './garden.js'
import {sectional} from './calYaleSouthRear.js'
import {mouth} from './calYaleSouthGarden.js'
const ivory=0xd8d3bf,white=0xece7db,roof=0x6a655d,ashlar=0x978571
const bronze=0x47423d,cedar=0x995031,coffee=0x513b2b,green=0x6b7835
const pebbles=0xb3a99b,brick=0xad856c
const court=apron(), rear=apron(), f=ash(null)
mouth(court,-324.1626,-59.25,3.17,[-326.976,-57.69,-326.964,-60.868])
court.put(f,[-326.971,-60.873,-326.972,-57.657,-332.382,-57.464,-338.431,-57.423,
 -341.716,-54.671,-348.631,-54.699,-348.526,-60.951],.15,pebbles,M.CONCRETE)
court.slab(-332.971,-327.416,-57.612,-56.616,0xc9b3a1,M.CONCRETE,.153)
court.slab(-332.297,-327.85,-56.619,-47.708,0x997550,M.SOIL,.143)
court.slab(-324.997,-324.226,-57.174,-47.113,0x994e31,M.SOIL,.141)
court.slab(-324.906,-324.251,-46.884,-44.635,0x794f37,M.SOIL,.142)
rear.slab(-358.82,-348.551,-60.931,-56.382,pebbles,M.CONCRETE,.154)
rear.slab(-358.802,-343.904,-61.864,-60.924,0x6b563b,M.SOIL,.147)
const drive=vehicles([-323.063,-49.93,pi/2+.006,3,5])
function utility(f,l,g){
 const x=-324.782,z=-46.318,h=9.814
 if(g)return bollard(g,f,x,z,.173)
 const q=f.sub(x,z,-pi/2),wire=0x393436
 q.pole(0,0,.117,h-.117,.149,0x71442b,M.BARK,.107,l?8:6)
 q.box(.092,h-.412,.095,.829,.062,.071,wire,M.METAL)
 span(f,l,x,z,h-.345,-312.436,-47.082,8.548,.025,.545)
 span(f,l,x,z-.316,h-.358,-333.838,-47.65,5.782,.021,.536)
 if(!l)return
 for(let y of [.586,1.038,2.051,6.41,h-.979])q.pole(0,0,y,.054,.156-y*.004,0x726d64,M.METAL,.161-y*.004,9)
 q.pole(.108,-.106,.237,6.283,.028,0x968a7e,M.METAL,.03,6)
 for(let [a,b]of [[[-.197,9.39],[-.326,8.874]],[[-.326,8.874],[-.452,8.697]],
  [[-.452,8.697],[-.667,8.651]],[[-.667,8.651],[-.824,8.739]],[[-.824,8.739],[-1.118,9.241]]])
   q.pipe([...a,.116],[...b,.116],.025,wire,M.METAL,.022,6)
 q.box(.037,1.147,.152,.067,.145,.027,0xe8ba64,M.METAL)
}
// Stagger the eaves. The roof over the side door stops nearly a
// storey below the shallow cap on the main east projection.
function porchBay(f,l){
 const q=f.sub(-332.529,-50.293,-pi/2)
 q.box(0,2.95,-2.683,5.473,5.818,5.366,ivory,M.STUCCO,15)
 hip(q.sub(0,-2.933),l,6.668,7.558,5.967,6.915,roof,white,.543)
 q.box(0,3.094,-1.755,5.629,.191,3.629,0xd8cbb3,M.STUCCO,29)
 for(let s of [-1,1])q.box(s*2.64,4.47,.014,.143,2.681,.167,white,M.STUCCO,13)
 for(let y of [1.642,4.565]){
  const w=y>3?1.753:2.841
  pane(q,l,.079,y,.034,w,1.785,bronze,y>3?0x576b7b:0x667780,1,y>3?2:3)
  if(l)q.box(.079,y-.963,.076,w+.275,.118,.265,ashlar,M.STONE,31)
 }
 q.box(0,5.756,-.133,5.786,.105,.479,white,M.PLANK,47)
 if(l){
  const grille=(x,z)=>q.p(x,6.915-.948*(z+2.39)/3.236+.016,z)
  const face=(a,b,c)=>q.b.quad(grille(-.313,b),grille(.38,b),grille(.38,a),grille(-.313,a),c,M.METAL)
  face(-.11,.204,0x363532)
  for(let i=0;i<4;i++){
   const z=-.077+i*.072
   q.box(.041,6.915-.948*(z+2.39)/3.236+.029,z,.694,.034,.028,ashlar,M.METAL)
  }
 }
 downpipe(q,l,-2.456,5.791,.115,0xbeb3a1)
 const s=q.sub(-2.737,-1.468,pi/2)
 pane(s,l,.093,4.596,.035,1.315,1.536,bronze,0x5c7884,1,2)
}
function trellis(f,l,g){
 const r=f.sub(-331.256,-50.338,-pi/2)
 for(let a of [-1,1])for(let b of [-1,1]){
  if(g){g.rect(r,a*1.762,b*.886,.139,.126,.046);continue}
  r.box(a*1.762,1.402,b*.886,.137,2.671,.129,0xa47648,M.PLANK,13)
  r.box(a*1.762,.256,b*.886,.27,.352,.258,ashlar,M.STONE,31)
 }
 if(g)return
 for(let s of [-1,1])r.box(0,2.711,s*.883,4.203,.192,.13,0x8b673c,M.PLANK,63)
 for(let i=-4;i<=4;i++)r.box(i*.461,2.838,0,.095,.149,2.376,0xb28758,M.PLANK,63)
 if(l)for(let i=-2;i<=2;i++)r.box(0,2.939,i*.411,4.072,.074,.104,0xb58c66,M.PLANK,63)
}
function frontHouse(f,l){
 const q=f.sub(-332.415,-55.217,-pi/2)
 q.box(0,1.513,-3.116,4.074,2.977,6.232,ivory,M.STUCCO,15)
 hip(q.sub(0,-3.25),l,5.449,7.712,3.069,4.542,roof,white,1.446)
 q.box(0,2.906,-2.921,4.291,.139,6.211,white,M.PLANK,29)
 const j=q.sub(1.132,.045)
 j.box(0,1.424,0,1.407,2.608,.192,white,M.STUCCO,13)
 cottageDoor(j.sub(0,.104),l,0,.192,coffee,1.092,bronze)
 pane(j,l,0,2.421,.114,1.09,.365,bronze,0x60635f)
 postLight(q,l,.133,2.051)
 pane(q,l,-1.114,1.683,.022,1.434,1.838,bronze,0x6c817e,1,2)
 downpipe(q,l,1.96,2.913,.093,0xb6a691)
 // Long hip along the south property line, with a narrower step at the drive.
 f.box(-342.517,2.916,-51.126,11.511,5.771,6.731,0xd2cdb7,M.STUCCO,15)
 hip(f.sub(-342.279,-51.09,pi/2),l,7.653,12.171,5.903,7.142,0x5f5d59,white,2.294)
 f.box(-340.018,1.523,-55.612,3.135,2.955,2.572,0xcecab9,M.STUCCO,15)
 hip(f.sub(-340.012,-55.133,pi/2),l,4.514,4.771,3.13,4.244,0x696461,white,.192)
 const lane=f.sub(-343.414,-54.492,pi)
 // Shorter clerestories leave room for the adjoining hipped roof.
 for(let x of [-4.666,-2.816])pane(lane,l,x,4.976,.048,1.251,.936,bronze,0x6b7678,1,2)
 for(let x of [.337,3.452])pane(lane,l,x,4.371,.048,1.345,1.418,bronze,0x6b7678,1,2)
 const g=lane.sub(1.386,.033)
 sectional(g,l,2.937,2.511,0x807c71,bronze)
 postLight(g,l,-1.78,2.139)
 service(g,l,2.366,.01,0x806750,.967,2.088)
 downpipe(lane,l,4.607,5.788,.102,0xb9b4a6)
 const south=f.sub(-342.51,-47.76)
 for(let x of [-4.334,-.798,2.811])for(let y of [1.799,4.466])pane(south,l,x,y,.047,1.841,1.286,bronze,0x78827c,1,2,y<2)
 porchBay(f,l)
}
function yard(f,l,g){
 utility(f,l,g)
 trellis(f,l,g)
 fence(f,l,g,-327.991,-56.793,-327.964,-47.49,.822,cedar,.148,.013)
 fence(f,l,g,-328.013,-47.459,-332.073,-47.464,.847,cedar,.148,.011)
 fence(f,l,g,-332.083,-46.984,-347.443,-46.951,1.877,0x77523f,.149,.023)
 hedge(f,g,l,-328.573,-56.324,-328.553,-47.966,1.092,2.221,.167)
 hedge(f,g,l,-329.287,-47.846,-331.567,-47.824,.965,2.248,.161)
 hedge(f,g,l,-334.982,-46.838,-329.536,-46.904,1.196,2.414,.151)
 cart(f,l,g,-338.019,-57.859,0x375f88,pi-.014,.151)
 cart(f,l,g,-337.347,-57.868,0x444e4a,pi+.028,.15,true)
 if(g)return
 const R=rng(66444)
 for(let j=0;j<13;j++)bush(f,-328.503+R.b(-.182,.272),.661,-56.119+j*.685,.613,
   R.b(1.628,2.033),j%2?0x878948:0x758044,R,l?1:0)
 if(!l)return
 for(let x of [-328.544,-330.611,-332.867,-334.756,-336.828,-338.706])
  f.flat(x,.157,-59.241,.014,3.123,0x706856,M.CONCRETE)
 pots(f,-330.826,-56.372,R,l,.621,brick,.145)
 for(let i=0;i<18;i++)tuft(f,-327.616+R.b(-.126,.092),.121,-56.508+i*.476,.49,
   R.b(.19,.525),i%3===1?green:0xada658,R)
}
function frontage(f,l,g){
 if(g){
  solids(g,f,[[-332.529,-338.021,-53.038,-47.551],[-332.414,-338.637,-57.246,-53.141],
   [-348.282,-336.762,-54.494,-47.761],[-341.586,-338.426,-56.913,-53.61]])
  drive.block(g)
 }else frontHouse(f,l)
 yard(f,l,g)
}
export const yaleFront={...site(66444,frontage,(f,g)=>frontage(f,0,g),court),extra:drive.add}
const parked=vehicles([-350.277,-57.772,pi-.023,11,6,.154])
function family(f,l,g){
 // The west house is seen obliquely beyond the double garage return.
 const entry=f.sub(-355.437,-57.192,pi)
 fence(f,l,g,-359.65,-61.471,-359.641,-47.194,1.897,0x795841,.128,.012)
 hedge(f,g,l,-359.05,-61.569,-344.468,-61.663,1.147,2.316,.157)
 hedge(f,g,l,-344.326,-61.281,-334.992,-61.336,.612,1.781,.147)
 if(g){
  solids(g,f,[[-359.049,-348.315,-56.129,-47.528],[-357.17,-353.598,-57.192,-55.444]])
  parked.block(g)
  return
 }
 f.box(-353.684,2.885,-51.829,10.731,5.654,8.593,0xd2ccbb,M.STUCCO,15)
 hip(f.sub(-353.827,-51.982,pi/2),l,9.463,11.588,5.753,7.193,roof,white,1.44)
 entry.box(0,1.494,-1.251,3.454,2.833,2.501,0xc9c0a9,M.STUCCO,13)
 hip(entry.sub(0,-1.732),l,4.229,4.661,2.952,3.641,0x645e56,white,.244)
 postLight(entry,l,.79,2.068)
 cottageDoor(entry,l,-.018,.163,0x896141,.986,bronze)
 const end=f.sub(-351.053,-56.127,pi)
 sectional(end,l,3.621,2.532,0x7a7162,bronze,5)
 for(let x of [-1.411,1.153,4.477])pane(end,l,x,4.445,.061,1.548,1.392,bronze,0x6d8087,1,2)
 const patio=f.sub(-353.86,-47.533)
 for(let x of [-3.736,.049,3.768])for(let y of [1.54,4.434])
  pane(patio,l,x,y,.041,2.374,y<2?2.153:1.417,bronze,0x657b7f,1,3,y<2&&x<0)
 const west=f.sub(-359.049,-51.817,pi/2)
 downpipe(west,l,3.985,5.586,.121)
 for(let x of [-2.663,.067,2.641])pane(west,l,x,4.328,.045,1.367,1.343,bronze,0x6a8186,1,2)
 const R=rng(66443)
 if(l){
  pots(f,-354.236,-57.798,R,l,.773,0xc3a38d,.151)
  for(let z of [-58.82,-60.324])f.flat(-355.261,.159,z,6.631,.017,0x857568,M.CONCRETE)
  for(let x of [-357.462,-354.493,-351.524])f.flat(x,.165,-59.081,.018,3.506,0x8a7968,M.CONCRETE)
 }
}
export const yaleFamily={...site(66443,family,(f,g)=>family(f,0,g),rear),extra:parked.add}
