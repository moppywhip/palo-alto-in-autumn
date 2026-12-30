// Building V, Sand Hill parking side. These are the two dark bays of
// the published centre plan and the lobby. Leave the commercial glass
// screened until a new lease or dated shopfront can be verified.
import {M,pi,ceil} from '../palette.js'
import {sign} from '../atlas.js'
import {site,along} from '../stanfordMall/axis.js'
import {slab,canopy,barrier} from '../stanfordMall/shopfront.js'
import {glazing} from '../display.js'
import {streetItem,border} from '../stanfordMall/walk.js'
import {lined,dish} from '../stanfordMall/pavers.js'
import {install} from './structures.js'
import {pane,sides} from './promenade.js'
const H=11.646,P=pi*.5,ash=0x837461,greige=0xb1a589,linen=0xc2b6a0,metal=0x565348,stone=0xbbae98,coal=0x31322d
const glass=0x5b6563,alum=0xa9a293,blind=0xbeb4a3
const outline=[
 [-95.926,-122.844],[-66.608,-122.844],[-66.472,-116.271],[-68.488,-88.951],
 [-77.753,-88.951],[-77.753,-83.877],[-92.557,-83.877],[-92.557,-72.104],
 [-95.449,-72.104],[-95.526,-95.667],[-95.294,-112.137],
 [-97.956,-112.137],[-97.956,-120.08],[-95.926,-120.08]
]
const screen=[[-109.224,-112.439],[-82.371,-112.439],[-82.371,-79.547],
 [-115.109,-79.547],[-115.109,-99.874],[-109.224,-99.874]]
function bay(f,l,w,n,doors){
 const b=w/2
 pane(f,-b,b,H,greige,.017,9.233,.876,M.STUCCO)
 pane(f,-b,b,6.879,greige,.016,3.534,.833,M.STUCCO)
 f.box(0,H,-.413,w,.131,.957,ash,M.METAL)
 f.box(0,8.045,-.89,w,2.892,.129,glass,M.METAL)
 glazing(f,0,w,6.913,9.317,n,metal,l,-.597,8.789,.076,.313)
 f.box(0,6.846,-.34,w+.137,.122,.863,stone,M.TRAVERTINE)
 f.box(0,7.142,-.619,w,.417,.019,metal,M.METAL)
 f.box(0,1.89,-.899,w,3.785,.128,doors?coal:blind,M.MATTE)
 f.box(0,.176,-.304,w,.362,.747,ash,M.TRAVERTINE)
 glazing(f,0,w,.258,3.58,n,metal,l,-.334,2.866,.068,.488)
 if(l){
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*w
   f.box(x,7.342,-.526,w/n-.033,.047,.138,alum,M.METAL)
   if(doors||j===0)f.box(x,7.924,-.684,w/n-.068,1.881,.045,j%2?0x756f61:blind,M.FABRIC)
   if(doors&&Math.abs(x)<1.218){
    f.box(x,1.453,-.748,w/n-.157,2.892,.056,0x575650,M.METAL)
    f.box(x,1.379,-.242,.026,.474,.037,alum,M.CHROME)
    f.box(x,1.687,-.611,.248,.142,.016,blind,M.FABRIC)
   }else{
    f.box(x,1.721,-.646,w/n-.047,2.963,.075,j%2?blind:0xb6b1a1,M.FABRIC)
    f.box(x,.504,-.601,w/n-.05,.319,.038,0x9a968d,M.FABRIC)
   }
  }
  f.box(0,3.923,-.008,w,.037,.089,metal,M.METAL)
 }
 canopy(f,-b-.198,b+.198,1.352,3.554,metal,ash,l,{lights:false,n:4,h:.119})
 for(let s of sides)f.pipe([s*(b-.274),5.084,-.015],[s*(b-.274),3.608,1.258],.035,metal,M.METAL,.027,7)
}
function fronts(f,[w,spans],l){
 let start=0
 for(let [mid,width,n,doors]of [...spans,[w,0]]){
  const high=mid-width*.5
  if(high>start){
   pane(f,start,high,H,greige,.037,0,.936,M.STUCCO)
   const x=(start+high)*.5
   f.box(x,.293,-.409,high-start+.053,.582,.973,ash,M.TRAVERTINE)
   f.box(x,H,-.399,high-start+.056,.111,1.009,ash,M.METAL)
   if(l)f.box(x,4.946,.031,high-start-.041,.037,.044,ash,M.STUCCO)
  }
  if(width)bay(f.sub(mid,0),l,width,n,doors)
  start=mid+width*.5
 }
}
function plant(q,_,l){
 slab(q,screen,11.196,.168,0xb7ad98,M.ROOF)
 for(let i=0;i<screen.length;i++){
  const f=along(q,screen[i],screen[(i+1)%screen.length]),w=f.len
  f.box(0,12.231,0,w,1.978,.186,metal,M.METAL)
  if(l){
   for(let j=0;j<9;j++)f.box(0,11.341+.217*j,0,w,.126,.266,0x938a76,M.METAL)
   const n=ceil(w/3.107)
   for(let j=0;j<=n;j++)f.box((j/n-.5)*w,12.252,0,.101,2.001,.307,0xb1a68d,M.METAL)
  }
 }
 for(let [x,z,W,d]of [[-106.07,-107.692,2.85,3.479],[-106.393,-102.725,2.908,3.673],
  [-98.249,-106.317,3.114,2.982],[-89.625,-110.064,2.89,1.744],[-110.933,-96.532,4.414,2.795],
  [-101.275,-97.006,4.39,2.824],[-98.164,-88.36,4.538,2.981],[-111.459,-83.777,4.018,2.488],
  [-103.77,-83.651,3.872,2.412],[-94.45,-83.71,3.823,2.722]]){
  const f=q.sub(x,z)
  f.box(0,11.743,0,W,.704,d,0xada691,M.METAL)
  f.box(0,12.113,0,W+.177,.09,d+.143,linen,M.METAL)
  if(l)for(let i of sides){
   const a=f.sub(W*.265*i,0)
   a.pole(0,0,12.153,.137,.61,metal,M.METAL,.536,14)
   for(let j=0;j<7;j++)a.box(0,12.292,.132*(j-3),.721,.051,.031,alum,M.METAL)
  }
 }
}
function upper(plan){
 const q=site(null,.162)
 plan.envelope(outline,'#b99c81')
 plan.nav.push(g=>{
  barrier(g,q,[...outline,outline[0]],.13)
 })
 install(plan,q.sub(-81.61,-106.312),(f,_,l)=>{
  const p=outline.map(([x,z])=>[x+81.61,z+106.312])
  slab(f,p,10.47,.318,0xb1aa9e,M.ROOF)
 },null,40.743)
 for(let [i,a]of outline.entries()){
  const b=outline[(i+1)%outline.length],f=along(q,b,a),w=f.len
  if(i===0||i===2){
   const spans=i?[[3.543,4.479,3,false],[11.723,4.727,3,true],[19.992,4.847,3,false]]:
    [[6.309,4.903,3,false],[12.995,4.919,3,true],[19.725,4.969,4,true]]
   install(plan,f.sub(-w/2,0),fronts,[w,spans],w+1.99)
  }else{
   install(plan,f,(p,_,l)=>{
    pane(p,-w/2-.115,w/2+.115,H,stone,i<3?.056:-.081,0,.516,M.STUCCO)
    p.box(0,H,-.112,w+.103,.137,.539,ash,M.METAL)
    if(i===7){
     p.box(0,1.489,.004,2.438,2.988,.21,ash,M.METAL)
     p.box(0,1.475,.134,2.094,2.896,.094,metal,M.METAL)
     p.box(0,1.426,.202,.041,2.825,.059,coal,M.METAL)
     if(l)sign(p,0,1.774,.233,.384,.128,'V',linen,'Sans',686,3)
    }
   },null,w*.5+.572)
  }
 }
 install(plan,q.sub(-99,-95),(f,t,l)=>plant(f.sub(99,95),t,l),null,26.88)
}

function court(plan){
 const y=.146
 for(let [x,z,k,h,d,b]of [[-66.412,-74.344,14,7.812,2.332,.179],[-66.055,-82.861,15,10.484,3.651,.258],
  [-65.52,-92.187,14,7.363,2.455,.16],[-65.264,-96.33,14,6.921,2.41,.145],
  [-64.373,-101.962,15,8.816,2.853,.185],[-65.667,-115.034,14,6.847,1.771,.125],
  [-87.752,-126.412,14,7.917,2.214,.137],[-76.741,-128.919,14,11.872,3.186,.219],
  [-68.614,-127.391,15,8.812,2.463,.162]]){
  plan.tree(x,z,k,h,d,b)
  const f=site(null,y).sub(x,z)
  install(plan,f,(p,_,l)=>{
   p.flat(0,.014,0,1.498,1.524,0x6a5847,M.SOIL)
   if(l)for(let j=0;j<4;j++){
    const a=p.sub(0,0,j*P)
    a.box(0,.026,.74,1.477,.036,.049,metal,M.METAL)
    for(let i=-5;i<=5;i++)a.box(.116*i,.031,.602,.026,.024,.251,ash,M.METAL)
   }
  },null,1.197)
 }
 for(let [x,z,a,k]of [[-66.467,-75.891,-P,3],[-66.044,-84.814,-P,4],[-65.176,-97.973,-P,0],[-64.872,-104.324,-P,4],
  [-80.284,-67.292,pi,2],[-93.611,-67.361,pi,1]]){
  streetItem(plan,x,z,a,'urn',k,y)
 }
 for(let [x,z,a]of [[-78.531,-67.841,0],[-66.139,-78.981,-P+.051],[-64.792,-99.986,-P+.074],[-73.851,-128.344,-.057]]){
  streetItem(plan,x,z,a,'bench',2.135,y)
 }
 for(let [x,z,r]of [[-66.305,-80.911,-P],[-65.811,-90.273,-P],[-65.547,-98.922,-P],
  [-91.144,-126.394,0],[-86.073,-67.782,pi],[-68.782,-124.123,0]])dish(plan,x,z,r,4.41,y)
 border(plan,[-90.646,-126.744],[-83.937,-126.71],1.243,2,y+.001,.537)
 border(plan,[-82.768,-129.091],[-69.456,-129.869],1.178,4,y+.001,.321)
 border(plan,[-65.764,-94.551],[-65.467,-90.877],1.13,3,y+.001,.617)
 border(plan,[-66.289,-85.159],[-66.033,-81.759],1.341,0,y+.001,.537)
 for(let [x,z,a]of [[-91.443,-124.197,0],[-86.653,-124.639,.014],[-79.04,-126.251,-.002]])
  streetItem(plan,x,z,a,'bikes',2,y)
 lined(plan,[-94.912,-68.421],[-71.355,-68.349],4.879,y+.003,2)
 lined(plan,[-61.128,-70.217],[-60.982,-106.456],3.874,y+.003,2)
 const q=site(null,y)
 for(let [x,z,a,k]of [[-67.514,-80.197,1.827,28],[-64.022,-90.183,2.611,36],
  [-61.542,-93.645,1.769,26],[-84.216,-70.238,.449,29],[-83.762,-69.326,-1.421,31],
  [-93.867,-69.453,.739,24],[-70.413,-70.852,.692,26],[-60.418,-102.966,-1.48,33],
  [-81.645,-125.692,-.307,29],[-89.293,-125.082,.952,27]])plan.stand(q.sub(x,z,a),k)
 plan.stroll(-62.311,-104.437,-62.407,-70.147,.333,16.173)
 plan.stroll(-60.947,-70.36,-60.854,-101.909,.431,17.818)
 plan.stroll(-94.194,-66.693,-70.233,-66.798,.235,12.952)
}
export function londonPlane(plan){
 upper(plan)
 court(plan)
}
