// At 446 and 456 Grant the two flat eaves step in towards each other.
// The paired three-bay garages are open to the sidewalk and the middle
// drive passes between two much taller redwoods to rear entrance stairs.
import {M,pi,rng,tint} from './palette.js'
import {facet,perimeter,span} from './willowApproachCraft.js'
import {site,panel,guard} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {yard} from './calGrantSouthPaving.js'
import {bush} from './garden.js'
import {fleet} from './calWestGrantParking.js'

const red=0xab5e38,ivory=0xe7debe,olive=0x857455,trim=0xeee5cd,metal=0x47453a
const carpet=.15,path=.16,deck=2.869,east={
 id:43220,X:-99.057,z:181.547,h:5.637,d:-1,color:0xdfcc9c,
 roof:[-102.529,161.624,-102.473,173.814,-104.8,173.842,-104.686,182.305,-93.389,182.15,-93.327,161.685],
 suite:[-101.903,162.139,-101.908,174.427,-104.123,174.414,-104.123,181.547,-93.964,181.547,-93.964,162.139]
},west={
 id:44760,X:-115.691,z:181.504,h:5.566,d:1,color:0xe0cc97,
 roof:[-121.457,161.651,-121.482,182.171,-109.853,182.136,-109.874,173.765,-112.045,173.761,-112.026,161.66],
 suite:[-120.922,162.139,-120.918,181.504,-110.417,181.504,-110.417,174.421,-112.708,174.421,-112.708,162.139]
}
const ground=[
 [[-122.327,160.247,-92.238,160.264,-92.229,193.561,-122.311,193.563],carpet,0x897461,M.SOIL],
 [[-121.316,161.793,-93.68,161.793,-93.689,181.543,-100.697,181.625,-100.491,182.283,-113.694,182.268,-113.691,181.573,-121.294,181.543],.154,0x918572,M.CONCRETE],
 [[-121.166,174.433,-112.288,174.426,-112.778,193.53,-119.131,193.427,-120.446,187.763],path,0xc7b8a5,M.CONCRETE],
 [[-102.069,174.274,-93.769,174.273,-93.983,181.449,-94.985,193.486,-101.065,193.501],path,0xcbbca4,M.CONCRETE],
 [[-110.209,167.684,-104.539,167.731,-104.989,193.574,-109.642,193.562],.164,0xb09c82,M.CONCRETE],
 [[-112.721,162.779,-101.896,162.791,-101.948,184.714,-112.976,184.716],.162,0xa49780,M.CONCRETE],
 [[-112.981,184.433,-109.742,184.946,-109.83,193.495,-112.695,193.489,-113.62,185.452],.165,0x769044,M.GRASS],
 [[-105.317,184.593,-101.544,184.372,-101.036,193.496,-105.081,193.535],.165,0x849740,M.GRASS],
 [[-121.464,182.155,-119.132,193.512,-122.234,193.492,-122.335,182.174],.158,0x758544,M.GRASS],
 [[-93.759,182.521,-91.401,182.524,-91.359,193.616,-94.932,193.607],.158,0x717f31,M.GRASS]
]
const stalls=fleet([
 [-118.951,178.746,pi/2,3,0xa6a79e,path],[-116.227,178.544,pi/2,2,0x3b4145,path],
 [-113.784,178.886,-pi/2,10,0xe4ded0,path],[-100.968,178.817,-pi/2,4,0xebebdf,path],
 [-95.547,178.597,-pi/2,5,0xd0cbc4,path]
])
function upper(q,l,x,y,w,h,n,ix){
 const dx=w/n
 q.box(x,y+h/2,.035,w+.081,h+.093,.112,trim,M.PLANK,61)
 for(let k=0;k<n;k++){
  const X=x+(k+.5-n/2)*dx
  q.front(X,y+h/2,.099,dx-.051,h,0x46504e,M.WINDOW)
  if(ix%3||k){
   const H=h*[.436,.771,.951,.614,.318][(ix+k)%5]
   q.front(X,y+h-H/2,.104,dx-.069,H,0xabb09a,M.BLINDS)
  }
  if(l&&n===1)q.front(X,y+h*.57,.112,dx-.032,.046,trim,M.PLANK)
 }
 q.box(x,y-.051,.067,w+.154,.061,.167,0xaa977c,M.METAL,61)
}
function shell(f,l,t){
 const {roof,suite,h,color,d}=t
 facet(f,roof,()=>h,0xb2aa98,M.ROOF,.204,tint(color,.739))
 perimeter(f,roof,q=>{
  q.front(0,h-.103,0,q.len,.206,trim,M.STUCCO)
  q.front(0,h-.034,.006,q.len,.059,ivory,M.METAL)
 })
 facet(f,suite,()=>deck-.118,0x827255,M.CONCRETE,.101,0x71644b)
 perimeter(f,suite,q=>{
  const w=q.len
  panel(q,-w/2,w/2,deck-.237,h-.127,0,color)
  if(w>9.67&&w<11){
   upper(q,l,-3.591,3.674,1.424,1.233,2,1)
   upper(q,l,3.581,3.681,1.418,1.226,2,2)
   upper(q,l,-1.196,3.962,.49,.826,1,d<0?3:6)
   upper(q,l,1.148,3.962,.49,.826,1,d<0?6:3)
  }else if(w>11.6){
   const n=w>15?6:4,dx=w/n
   for(let j=0;j<n;j++){
    const door=w<15&&j===1,x=door?-.749*d:w<15&&d<0&&j===2?2.329:dx*((j+.5)-n/2)
    if(door){
     q.front(x,3.911,.027,1.016,2.13,red,M.PLANK)
     q.front(x,4.445,.052,.736,.724,0x35403e,M.WINDOW)
     q.ball(x+.32,3.914,.099,.043,metal,M.METAL,.044,.041,7)
    }else upper(q,l,x,3.821,1.384,1.092,2,j)
   }
  }else if(w>5){
   upper(q,l,1.441,3.742,1.374,1.155,2,3)
   upper(q,l,-1.442,4.092,.841,.624,1,2)
  }
 })
 for(let j=0;j<5;j++){
  const x=t.X+(j%2===0?-.824:2.156)-d*.948,z=163.924+j*3.772
  f.pole(x,z,h-.152,.457,.094,0x9c9385,M.METAL,.083,7)
  f.pole(x,z,h+.286,.063,.132,0x72695b,M.METAL,.175,8)
 }
}
function garage(q,l,g,d){
 // The small vertical timber wall and its mail cabinet sit beside
 // the open bays. These bays extend back to a separate concrete wall.
 const edge=3.975*d
 if(g){
  g.rect(q,edge,-3.644,2.028,7.131)
  g.rect(q,-d*4.981,-3.482,.137,6.911)
  g.rect(q,-.994*d,-6.819,7.99,.144)
  for(let i of [-2.342,.365])g.post(q,i*d,-.237,.081)
  return
 }
 q.box(edge,1.339,-3.603,2.016,2.647,7.083,red,M.VERTICAL_SIDING,15)
 q.box(-4.981*d,1.344,-3.424,.146,2.629,6.868,ivory,M.STUCCO,15)
 q.box(-.983*d,1.366,-6.752,7.974,2.59,.121,0x706049,M.STUCCO,15)
 q.box(-.892*d,2.578,-.088,8.251,.221,.224,0x6e6245,M.PLANK,47)
 q.box(edge,1.472,.029,1.152,.83,.269,0xbca077,M.METAL,63)
 q.front(edge,1.466,.171,1.066,.767,ivory,M.METAL)
 if(l)for(let j=-2;j<=2;j++){
  q.front(edge+j*.213,1.456,.18,.2,.673,0xeee3c1,M.METAL)
  q.front(edge+j*.213,1.652,.184,.165,.072,metal,M.METAL)
  q.disk(edge+j*.213-.049,1.35,.189,.017,.017,metal,M.METAL,6)
 }
 for(let x of [-2.342*d,.365*d]){
  q.box(x,1.318,-.237,.119,2.545,.111,0x816a48,M.PLANK,15)
  q.box(x,.273,-.239,.186,.233,.199,stone,M.CONCRETE,31)
  if(l)q.box(x,2.195,-.241,.142,.059,.133,metal,M.METAL,15)
 }
 for(let j=0;j<4;j++){
  const x=d*(-4.861+2.631*j)
  q.box(x,2.537,-3.597,.071,.213,6.597,olive,M.PLANK,47)
  if(l){
   q.box(x,2.387,-3.398,.076,.072,1.113,ivory,M.GLOW,31)
   q.flat(x,path+.004,-3.372,.053,6.516,0xdecfb4,M.WHITELINE)
  }
 }
}
const stone=0x9f998b

function stair(f,l,g,t){
 const d=t.d,x=t.X+d*3.691
 const q=f.sub(x,170.017),width=1.156,run=4.471,start=.162,count=15
 if(g){
  g.rect(q,0,.898,width+.204,7.431)
  return
 }
 const c=tint(t.color,.731),rise=(deck-start)/count
 q.box(-.211*d,deck-.081,-1.021,width+.523,.162,2.047,c,M.PLANK,63)
 for(let a of [-1,1]){
  const u=a*width/2
  q.beam([u,deck-.063,-.111],[u,start+.044,run],.119,.214,olive,M.PLANK)
  q.beam([u,deck+.982,-.055],[u,start+1.074,run],.089,.077,t.color,M.PLANK)
  q.box(u,1.483,-1.919,.111,2.823,.113,olive,M.PLANK,15)
  q.box(u,1.396,-.043,.116,2.671,.119,olive,M.PLANK,15)
  if(l)for(let i=0;i<=count;i++){
   const h=deck-rise*i,k=i===0||i===count?.087:.043
   q.box(u,h+.492,run*i/count,k,1.121,k,c,M.PLANK,15)
  }
 }
 q.box(width*d/2,deck+.986,-1.112,.083,.077,2.048,olive,M.PLANK,31)
 for(let i=0;i<=8;i++)q.box(width*d/2,deck+.465,-2.029+.237*i,.043,1.01,.041,c,M.PLANK,15)
 for(let j=0;j<count;j++){
  const u=run/count,y=deck-j*rise
  q.box(0,y-.039,(j+.5)*u,width+.019,.078,u-.011,tint(olive,1.19),M.PLANK,63)
  q.box(0,y-.084,(j+.937)*u,width-.063,rise,.047,c,M.VERTICAL_SIDING,15)
 }
}
function residence(f,l,g,t){
 const d=t.d,u=t.X-1.001*d,back=f.sub(u,168.487)
 if(g){
  g.rect(back,0,0,7.928,12.697)
 }else{
  back.box(0,1.372,0,7.919,2.582,12.693,0xae9b73,M.STUCCO,15)
  for(let s of [-1,1]){
   const q=back.sub(s*3.9595,0,-s*pi/2)
   if(d===s){
    q.box(.537,1.299,.073,1.081,2.273,.178,olive,M.PLANK,61)
    q.front(.537,1.307,.171,.977,2.213,red,M.PLANK)
    q.front(.537,1.743,.179,.776,.829,0x44514c,M.WINDOW)
   }
   for(let j of [-1,1])upper(q,l,j*3.713,1.018,1.473,1.186,2,2+s+j)
  }
  const rear=back.sub(0,-6.3465,pi)
  for(let x of [-2.237,.048,2.424])upper(rear,l,x,1.113,1.336,1.107,2,1)
  shell(f,l,t)
 }
 stair(f,l,g,t)
 garage(f.sub(t.X,t.z),l,g,d)
}
function outside(f,l,g){
 if(g){
  stalls.occupy(g)
  guard(g,f,-122.17,185.613,-122.191,171.581,.068)
  guard(g,f,-91.625,187.219,-91.728,168.651,.081)
  guard(g,f,-121.498,161.019,-93.335,161.011,.043)
  return
 }
 const r=rng(44760)
 for(let j=0;j<3;j++){
  const q=j===0?span(f,-122.17,185.613,-122.191,171.581):
   j===1?span(f,-91.625,187.219,-91.728,168.651):span(f,-121.498,161.019,-93.335,161.011)
  q.box(0,.962,0,q.len,1.735,.072,0x77503c,M.VERTICAL_SIDING,31)
  q.box(0,1.834,0,q.len+.054,.089,.121,0x966b47,M.PLANK,31)
 }
 for(let [x,z,n,du,dv]of [[-121.899,183.186,7,.153,1.178],[-92.094,181.796,10,-.046,1.169],
  [-118.65,161.573,16,1.44,.019],[-107.681,164.166,4,1.111,.093]]){
  for(let i=0;i<n;i++)bush(f,x+i*du,.157,z+i*dv,r.b(.619,.844),r.b(.907,1.412),r.pick([0x4b5926,0x6c7b3a,0x4b602e]),r,l?1:0)
 }
 if(l)for(let t of [east,west]){
  for(let i=0;i<4;i++)f.flat(t.X-t.d*.659,path+.005,182.731+i*3.081,5.271,.024,0x877d6d,M.CONCRETE)
 }
}
const yardwork=yard(ground,outside)
function homes(t,landscape){
 const draw=(b,row,l)=>{
  const f=cal(b)
  if(landscape)yardwork.draw(f,l)
  residence(f,l,null,t)
 }
 const walls=(g,f)=>{
  if(landscape)yardwork.block(g,f)
  residence(f,0,g,t)
 }
 return landscape?site(t.id,draw,walls,yardwork.grade,yardwork.extent):site(t.id,draw,walls)
}
export const westHome=homes(west,false),eastHome=homes(east,true)
eastHome.extra=stalls.park
