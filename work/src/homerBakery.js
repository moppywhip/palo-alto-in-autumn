// Thompson's Bakery. The embossing, blue-grey steel lights, recessed
// entrances and unequal office wings survive the change to a tech campus.
// See references/commerce.md for the 2026 layout and earlier elevations.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,round,max} from './palette.js'
import {openings,wall} from './eastMasonry.js'
import {pane,silver} from './millwork.js'
import {glazing,entry} from './display.js'
import {chair} from './props.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {fromHomer,oven,bakery,laundry,street,back,grade as F,tableA,tableB} from './homerRowPlan.js'

const plaster=0xdecdb8,fawn=0xc0ad94,milk=0xe7ded0,iron=0x253641,steel=0x3c6072,
 bronze=0x615348,antique=0x647278,ink=0x182326,wood=0xa17149,white=0xf2eee5,
 straw=0xcba85d,blue=0x90b3c3,chalk=0xe3d6bf
const width=laundry-oven,low=laundry-bakery,deep=back-street
const H=7.683,L=5.122,transom=2.668,head=3.781
const steelBar=(v,x,u,b,t,n,m,c=steel,bar=.027)=>{
 for(let i=1;i<n;i++)v.box(x+u*(i/n-.5),(b+t)*.5,.036,bar,t-b,.067,c,M.METAL)
 for(let j=1;j<m;j++)v.box(x,b+(t-b)*j/m,.045,u,bar,.074,c,M.METAL)
}
function surround(q,x,w,b,t,c=steel){
 for(let side of [-1,1]){
  q.box(x+side*(w/2-.035),(b+t)/2,.02,.079,t-b,.095,c,M.METAL)
  q.box(x,side<0?b:t,.047,w,.079,.082,c,M.METAL)
 }
}
function relief(q,l,x,y,w,name){
 const h=.516
 q.box(x,y,.052,w,h,.118,0xc5b69e,M.STUCCO)
 q.front(x,y,.116,w-.077,h-.075,0xc8b9a3,M.STUCCO)
 if(!l)return
 for(let s of [-1,1]){
  q.box(x+s*(w/2-.023),y,.133,.049,h,.077,chalk,M.STUCCO)
  q.box(x,y+s*(h*.5-.026),.146,w,.052,.083,chalk,M.STUCCO)
 }
 // Relief, shadow and the very thin sunlit lip use one atlas entry.
 for(let [dx,dy,d,c]of [[.014,-.024,.137,0x827764],[-.009,.011,.146,0xf2ebd3],[0,0,.157,0xddcfbb]]){
  sign(q,x+dx,y+dy,d,w-.213,.372,name,c,'Fraunces',660,2,false,true)
 }
}
function clerestory(v,w,l,n,b=transom,t=head){
 v.front(0,(b+t)/2,0,w,t-b,0x65797e,M.GLASS)
 surround(v,0,w,b,t)
 if(!l)return
 steelBar(v,0,w,b+.103,t,n,2,steel,.021)
 for(let i=1;i<n/4;i++)v.box(w*(4*i/n-.5),(t+b)/2,.053,.061,t-b,.087,iron,M.METAL)
 v.box(0,b+.093,.04,w,.131,.135,iron,M.METAL)
}
function base(q,x,w,h=.774){
 q.box(x,(h+F)/2,.022,w,h-F,.135,plaster,M.STUCCO)
 q.box(x,h,.038,w,.052,.16,steel,M.METAL)
 q.box(x,F+.046,.021,w,.089,.148,fawn,M.LIMESTONE)
 const n=max(1,round(w/.266))
 for(let j=1;j<n;j++)q.front(x+w*(j/n-.5),.467,.094,.004,.487,0xbaab95,M.STUCCO)
}
function sideWindow(q,w,l,bar=true){
 base(q,0,w)
 glazing(q,0,w,.792,transom,1,steel,l,0,0,.062,.572)
 if(bar&&l)q.box(0,1.716,.043,.067,1.853,.093,steel,M.METAL)
}
function glassPortal(v,l,x,w,z,number){
 const q=v.sub(x,z)
 entry(q,0,0,w,transom,steel,l,'',w>1.392,2.343,F)
 if(!l)return
 sign(q,0,2.491,.105,.527,.131,number,0xe6dec4,'Sans',600,8)
 for(let s of [-1,1])q.box(s*w*.487,1.422,.023,.052,2.531,.161,iron,M.METAL)
}
function front(b,l){
 const q=fromHomer(b,laundry)
 const sashes=openings(q,width,0,3.94,plaster,M.STUCCO,[
  [1.015,5.829,F,head,.169],
  [6.882,10.998,F,head,.161],
  [12.108,15.149,F,head,.196],
  [16.21,19.296,F,head,.195]
 ])
 wall(q,0,low,3.94,L,plaster)
 const high=q.sub(low,0),w=width-low
 const a=openings(high,w,3.94,H,plaster,M.STUCCO,
  [1.686,3.654,5.649,7.633].map(x=>[x-.493,x+.493,4.903,6.402,.152]))
 for(let v of a){
  v.front(0,(v.s+v.h)*.5,0,v.w,v.h-v.s,0x77858c,M.GLASS)
  surround(v,0,v.w,v.s,v.h,iron)
  if(l)steelBar(v,0,v.w,v.s,v.h,3,3,iron,.033)
  v.box(0,4.866,.168,v.w+.118,.107,.304,chalk,M.STUCCO)
 }
 for(let [s,t,r]of [[L,q,low],[H,high,w]]){
  t.box(r*.5,s-.083,.016,r+.01,.17,.271,plaster,M.STUCCO)
  t.box(r*.5,s-.217,.038,r+.032,.069,.181,chalk,M.STONE)
  t.box(r*.5,s+.014,.024,r+.038,.045,.303,0xbcb29c,M.METAL)
  t.box(r*.5,s-.19,-.212,r,.422,.383,plaster,M.STUCCO)
 }
 relief(high,l,4.628,6.893,3.712,"THOMPSON'S BAKERY")
 relief(high,l,4.613,4.363,3.235,'PALO ALTO BREAD')
 relief(q,l,6.354,4.347,3.241,'PALO ALTO BREAD')
 for(let [j,v]of sashes.entries()){
  const w=v.w
  clerestory(v,w,l,j===0?12:j===1?12:9)
  if(j===0){
   const door=1.622,d=(w-door)*.5
   glassPortal(v,l,0,door,0,'214')
   for(let s of [-1,1])sideWindow(v.sub(s*(d+door)*.5,0),d,l,false)
   if(l){
    v.box(-.077,1.697,.117,.476,.174,.021,0xe0dfcf,M.METAL)
    sign(v,-.077,1.697,.131,.449,.064,'Japan Innovation Campus',iron,'Sans',590,1)
   }
  }else if(j===2){
   sideWindow(v,w,l)
   for(let s of [-1,1])v.box(s*w*.423,1.715,-.156,.317,1.88,.161,0xb6ab97,M.FABRIC)
  }else{
   const left=j===1
   const gap=left?1.129:1.241,x=(w-gap)/2*(left?1:-1),z=left?1.232:1.425
   sideWindow(v.sub(left?-gap*.5:gap*.5,0),w-gap,l,!left)
   const recess=v.sub(x,0)
   for(let s of [-1,1]){
    const outer=(s===1)===left
    let side=recess.sub(s*gap/2,-z*.5,s*pi/2)
    if(outer)wall(side,-z/2,z/2,F,transom,plaster)
    else sideWindow(side,z,l,true)
   }
   recess.flat(0,.163,-z*.5,gap,z,0xb3a28d,M.AGGREGATE)
   recess.box(0,transom-.057,-z*.5,gap,.116,z,steel,M.METAL)
   glassPortal(recess,l,0,gap,-z,left?'214':'212')
   if(l){
    recess.box(0,2.549,-.735,.273,.043,.239,0xf5e5c5,M.GLOW)
    recess.box(0,.181,-z+.363,gap-.076,.023,.603,0x484037,M.FABRIC)
   }
  }
 }
}

// The interior behind the four street openings is continuous. The low
// side shows the event space, and glass panels divide the other side.
function desk(q,l,group){
 q.box(0,.888,0,1.774,.053,.909,white,M.LIMESTONE)
 for(let s of [-1,1]){
  for(let t of [-1,1])q.box(.774*s,.511,.358*t,.058,.715,.058,bronze,M.METAL)
  if(l)chair(q.sub(s*.434,-.747,.079*s,F),l,0x8b5d3d)
  if(l&&group)chair(q.sub(s*.446,.749,pi-.13*s,F),l,0x754531)
 }
 if(!group&&l){
  q.box(0,1.328,.236,.726,.407,.042,ink,M.METAL)
  q.box(0,1.044,.215,.083,.253,.048,antique,M.METAL)
  q.box(0,.923,.224,.292,.031,.18,bronze,M.METAL)
  q.box(0,.936,-.032,.468,.02,.172,0xbdb5a9,M.METAL)
 }
}
function interior(b,l){
 const q=fromHomer(b,laundry),ys=3.828
 q.flat(width/2,F-.014,-4.326,width,8.542,0xa29c91,M.FABRIC)
 q.box(width/2,ys+.045,-4.331,width,.082,8.509,white,M.STUCCO)
 q.front(width/2,1.96,-8.504,width,3.916,milk,M.STUCCO)
 q.box(.113,2.01,-4.294,.207,3.949,8.603,milk,M.STUCCO)
 q.box(low,2.04,-4.416,.17,3.806,8.42,milk,M.STUCCO)
 for(let v of [q.sub(.216,-4.302,-pi/2),q.sub(low-.084,-4.302,pi/2),q.sub(low+.086,-4.302,-pi/2)]){
  v.front(0,.611,.01,8.446,.97,blue,M.STUCCO)
  v.box(0,1.101,.028,8.426,.046,.038,straw,M.PLANK)
 }
 if(!l)return
 for(let x of [2.17,5.472,8.827,12.779,15.167,18.26]){
  const off=x<low
  for(let z of [-1.876,-4.78,-7.634]){
   q.box(x,3.552,z,1.484,.051,.143,0x8e9391,M.METAL)
   q.box(x,3.522,z,1.456,.019,.128,0xfff5d9,M.GLOW)
   if(off)for(let s of [-1,1])q.pipe([x+s*.588,3.57,z],[x+s*.588,3.832,z],.009,ink,M.METAL)
  }
  if(off)q.pipe([x-.689,3.515,-.181],[x-.689,3.515,-8.29],.041,milk,M.STUCCO,.04,7)
 }
 for(let z of [-1.522,-4.027,-6.91]){
  q.pipe([.138,3.598,z],[low-.219,3.598,z],.15,0xbebbb0,M.METAL,.146,11)
  for(let x of [2.738,4.692,6.462,8.6])q.pipe([x,3.598,z],[x+.034,3.598,z],.158,milk,M.METAL,.157,11)
 }
 // Pale blue dado, mobile tables and a conversation corner.
 q.box(1.095,.938,-5.257,.354,.663,2.821,0xa3947d,M.FABRIC)
 q.box(1.412,.577,-5.257,.855,.513,2.864,0xb8a58e,M.FABRIC)
 for(let z of [-3.949,-6.586])q.box(1.411,.837,z,.863,.491,.251,0xb1a08d,M.FABRIC)
 q.pole(2.559,-5.311,F,.386,.26,wood,M.PLANK,.351)
 q.pole(2.559,-5.311,.542,.081,.537,white,M.TERRAZZO,.542,20)
 for(let s of [-1,1])chair(q.sub(3.642,-5.311+s*.833,pi/2+s*.61,F),l,0x6bacca)
 for(let [x,z]of [[5.331,-2.232],[8.192,-3.227],[7.961,-5.964],[5.227,-6.606]])desk(q.sub(x,z),l,true)
 q.box(6.179,1.934,-4.365,.197,3.678,.197,white,M.STUCCO)
 const r=rng(212)
 for(let [x,z]of [[.723,-1.577],[.899,-7.523],[10.14,-4.476],[12.082,-1.278],[19.669,-4.808]]){
  q.pole(x,z,F,.519,.153,milk,M.STONE,.202,12)
  bush(q,x,.606,z,.439,1.308,0x536b48,r,l)
 }
 q.box(8.239,1.751,-8.403,2.354,1.359,.125,ink,M.METAL)
 q.front(8.239,1.751,-8.331,2.257,1.26,0x263335,M.GLASS)
 sign(q,8.239,1.771,-8.298,1.789,.136,'Japan Innovation Campus',white,'Sans',609,1)
 for(let x of [12.908,15.285,17.665]){
  desk(q.sub(x,-3.551),l,false)
  desk(q.sub(x,-6.974,pi),l,false)
 }
 glazing(q,15.491,8.71,F,3.754,6,antique,l,-5.279,2.841,.059,.308)
 for(let i=0;i<6;i++)q.front(11.914+1.417*i,1.175,-5.18,1.363,.043,0xe4ded2,M.PLANK)
}
function lane(b,l){
 const q=new Frame(b,oven,street,pi/2),w=deep
 let windows=openings(q,w,0,4.098,plaster,M.STUCCO,[
  [.606,2.303,.759,3.713,.194],[4.357,5.51,.888,3.472,.131],[6.227,7.775,.888,3.472,.131],
  [9.73,11.377,F,3.274,.119],[12.228,13.947,1.41,3.387,.164],[16.513,18.771,1.353,3.38,.196],
  [20.413,22.701,1.36,3.341,.153],[24.305,26.311,F,3.219,.178],[27.557,28.882,1.183,3.438,.164]
 ])
 const high=openings(q,w,4.098,H,plaster,M.STUCCO,
  [[1.427,2.574,4.839,6.278],[7.282,9.47,4.723,6.292],[12.231,13.892,4.876,6.557],
   [16.623,18.682,4.687,6.416],[20.071,22.141,4.765,6.47],[25.776,28.161,4.821,6.453]])
 for(let [i,v]of windows.concat(high).entries()){
  if(i<3){
   glazing(v,0,v.w,v.s,v.h,i?2:1,steel,l,0,2.619,.067,.471)
   if(l)steelBar(v,0,v.w,2.688,v.h,5,2,steel,.026)
  }else if(v.s===F){
   pane(v,0,v.w,F,v.h,2,steel,M.WINDOW,l,0,2.615,.091,0xc5bdb0)
   for(let s of [-1,1]){
    v.pole(s*.098,.168,1.036,.512,.019,silver,M.METAL)
    v.box(s*v.w/4,.286,.064,v.w*.459,.276,.072,steel,M.METAL)
   }
  }else{
   pane(v,0,v.w,v.s,v.h,2,steel,M.WINDOW,l,0,v.s+.601,.041,0x9e9c88)
   if(l)steelBar(v,0,v.w,v.s,v.h,4,3,steel,.03)
  }
  v.box(0,v.s-.057,.121,v.w+.107,.083,.294,fawn,M.STONE)
 }
 q.box(w/2,H-.024,.026,w,.121,.213,fawn,M.STONE)
 if(!l)return
 for(let [x,h]of [[3.192,7.691],[3.482,4.252],[11.593,7.674],[22.954,7.587],[27.132,3.986]]){
  q.pole(x,.092,F,h-F,.047,tint(plaster,.867),M.METAL,.047,8)
  q.pipe([x,.524,.092],[x,.218,.28],.051,bronze,M.METAL)
  q.pipe([x,h,.091],[x-.481,h,.091],.048,bronze,M.METAL)
  for(let t=1;t<h;t+=2)q.box(x,t,.098,.146,.021,.134,antique,M.METAL)
 }
 for(let x of [9.483,15.241,23.921,26.56]){
  q.box(x,2.487,.047,.141,.349,.079,iron,M.METAL)
  q.box(x,2.475,.107,.122,.294,.078,0xffdfa9,M.GLOW)
  q.box(x,2.661,.113,.204,.068,.252,iron,M.METAL)
 }
 for(let x of [12.118,14.025,18.836,20.286]){
  q.box(x,1.982,.108,.133,3.965,.231,plaster,M.STUCCO)
 }
}

function rear(b,l){
 const f=new Frame(b,oven,back)
 const a=bakery-oven
 for(let [q,w,top]of [[f,a,H],[f.sub(a,0),low,L]]){
  const n=top===H?3:4
  for(let j=0;j<(top===H?2:1);j++){
   const cuts=[]
   for(let k=0;k<n;k++){
    const x=(k+.5)*w/n
    cuts.push([x-.813,x+.813,j?4.82:k?.998:F,j?6.534:3.447,.155])
   }
   const windows=openings(q,w,j?3.971:0,j||top===L?top:3.971,plaster,M.STUCCO,cuts)
   for(let [k,v]of windows.entries()){
    pane(v,0,v.w,v.s,v.h,2,steel,M.WINDOW,l,0,v.h-.472,.04,0xa49780)
    if(l)steelBar(v,0,v.w,v.s,v.h,4,3,steel,.022)
    if(!k&&!j)v.box(0,.376,.057,v.w-.02,.463,.149,steel,M.METAL)
   }
  }
  q.box(w/2,top-.059,.082,w,.143,.243,fawn,M.STONE)
 }
 // The second level rises above the west end of the original bakery.
 const returnWall=new Frame(b,bakery,back,-pi/2)
 wall(returnWall,0,deep,4.245,H,plaster)
 returnWall.box(deep/2,H-.055,.031,deep,.143,.188,fawn,M.STONE)
 const side=new Frame(b,laundry,back,-pi/2)
 wall(side,0,deep,3.819,L,plaster)
}
function roof(b,l){
 const q=new Frame(b)
 function span(u,v,h,y){
  const x=(u+v)*.5,z=(street+back)*.5
  q.flat(x,h,z,v-u,deep-.03,0xbbb4a6,M.ROOF)
  for(let t of [street+.132,back-.114])q.box(x,(h+y)*.5,t,v-u,y-h,.22,plaster,M.STUCCO)
  for(let t of [u+.083,v-.091])q.box(t,(h+y)*.5,z,.148,y-h,deep-.401,plaster,M.STUCCO)
 }
 span(oven,bakery,7.124,H-.13)
 span(bakery,laundry,4.37,L-.17)
 // Roof monitor over the former elevator and smaller stair hood.
 for(let [x,z,w,d]of [[34.298,439.686,3.217,5.078],[28.683,446.894,3.011,3.948]]){
  q.box(x,7.782,z,w,1.484,d,fawn,M.STUCCO)
  q.box(x,8.555,z,w+.131,.107,d+.145,0xbbb6a9,M.ROOF)
 }
 for(let [x,z]of [[41.951,438.652],[44.252,451.19],[44.461,456.499]]){
  q.box(x,4.571,z,1.963,.419,1.721,fawn,M.METAL)
  q.box(x,4.894,z,1.776,.441,1.531,0xa3afb2,M.GLASS)
  if(l)for(let k of [-1,0,1])q.box(x+k*.824,5.109,z,.061,.114,1.592,iron,M.METAL)
 }
 if(l)for(let [x,y,z]of [[28.91,7.122,437.493],[33.01,7.122,449.522],[39.524,4.369,460.492],[41.476,4.369,460.49]]){
  q.box(x,y+.454,z,1.633,.982,1.278,0xb2aba0,M.METAL)
  q.pole(x,z,y+.949,.044,.395,ink,M.METAL,.392,16)
  for(let k=0;k<6;k++)q.sub(x,z,k*pi/6).box(0,y+.998,0,.751,.014,.012,antique,M.METAL)
 }
}
function terrace(b,l){
 if(!l)return
 const q=new Frame(b),r=rng(1925)
 for(let [x,z]of [tableA,tableB]){
  q.pole(x,z,F,.696,.047,ink,M.METAL)
  q.pole(x,z,F,.067,.265,iron,M.METAL)
  q.pole(x,z,.829,.062,.437,wood,M.PLANK,.439,20)
  for(let s of [-1,1])chair(q.sub(x,z+.673*s,s<0?-.082:pi+.142,F),l,0x8a6243,iron)
  q.pole(x-.16,z,.891,.167,.049,white,M.STUCCO,.072)
  q.pole(x-.16,z,1.041,.008,.061,0x4e3527,M.SOIL)
  if(z>446)q.box(x+.17,.921,z-.1,.264,.039,.31,0x75532d,M.FABRIC)
 }
 for(let z of [442.784,449.13,455.917,456.844,459.022]){
  const x=23.714,h=r.b(.534,.742)
  q.pole(x,z,F,h,.226,0x967256,M.STONE,.298,14)
  q.pole(x,z,F+h-.018,.056,.327,0xb58162,M.STONE,.33,14)
  bush(q,x,F+h,z,.424,r.b(.747,1.426),0x617441,r,l,0xe3d6b4)
 }
 // Patio garland. Staggered anchors avoid the stair enclosure.
 for(let i=0;i<6;i++){
  const z=441.897+i*1.457
  const point=t=>[23.138+t*3.95,3.244-.315*4*t*(1-t),z+t*(i%2?-1.454:1.454)]
  for(let j=1;j<=9;j++){
   q.pipe(point((j-1)/9),point(j/9),.008,ink,M.METAL,.008,4,false)
   if(!(j%2)){
    let [x,y,v]=point(j/9)
    q.pole(x,v,y-.071,.074,.023,iron,M.METAL)
    q.ball(x,y-.102,v,.044,0xffda88,M.GLOW,.055,.044,6)
   }
  }
 }
 for(let j=0;j<3;j++){
  const v=new Frame(b,23.762,460.264+.592*j,-pi/2,F)
  const c=[0x476343,0x404445,0x375a79][j]
  v.box(0,.515,0,.553,.908,.577,c,M.VINYL)
  v.box(0,.984,-.021,.593,.083,.682,tint(c,.791),M.VINYL)
  v.front(0,.684,.294,.269,.111,0xdfdbcd)
  for(let s of [-1,1])v.pipe([.181*s,.086,-.201],[.272*s,.086,-.201],.086,ink,M.FABRIC)
 }
}
export function thompson(b,l){
 front(b,l)
 interior(b,l)
 lane(b,l)
 rear(b,l)
 roof(b,l)
 terrace(b,l)
}

