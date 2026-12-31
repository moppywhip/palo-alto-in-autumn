// The visible public façades at 250 Sherman. White limestone boxes
// step over the brick plinth, western glazing and wood-lined porches.
import {pi,M,tint,cos,sin} from './palette.js'
import {ring,span} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {panel,edge,paper,metal} from './calBirchJoinery.js'
import {top} from './calBirchCivicPlan.js'

const chalk=0xd9ceb7,brick=0x54413a,silver=0xbeb9ad,cedar=0x975c36
const x=140.462,X=190.998,z=60.661,Z=91.548,H=14.947
const floor2=5.74,floor3=10.327,cornice=14.072
const lobby=[x,80.463,x,82.212,141.393,83.301,141.393,87.977,144.61,90.127]
const ground=[133.881,62.533,133.881,71.636,139.165,77.431,x,77.929,...lobby,
 144.61,Z,191.154,Z,191.154,89.533,196.394,89.533,196.394,79.473,191.023,79.473,
 191.023,z,149.106,z,149.106,56.999,140.021,56.999,140.021,z,138.542,z,138.542,62.533]
export function hallWalls(g,f){
 g.poly(ring(f,ground))
 g.rect(f,141.107,90.796,.802,1.996,.013)
 g.rect(f,142.357,91.283,1.882,.976,.017)
 g.rect(f,133.126,70.881,1.621,8.445,.137)
}
// A secondary band of operable metal shades sits outside the third
// floor curtain wall. Slim fins and alternating blinds break the glass.
function curtain(q,l,w,y,Y,n,shade=false,door=false){
 const dark=0x384b4f,W=w/n,U=(y+Y)/2
 for(let j=0;j<n;j++){
  const a=(j+.5)*W
  const c=[0x3d5963,0x42555b,0x4c646b,0x35535e,0x566b71,0x56615f][j%6]
  q.front(a,U,.003,W-.004,Y-y,c,M.WINDOW)
  if(l&&shade){
   q.front(a,Y-.394,.017,W-.107,.733,0x243b43,M.WINDOW)
   if(j!==3&&j!==10&&j!==11){
    const pitch=(Y-y-1.022)/11
    for(let k=0;k<11;k++){
     const h=y+.192+k*pitch
     if(l===1)q.front(a,h,.117,W-.044,.065,0xb0b4ad,M.METAL)
     else q.box(a,h,.119,W-.096,.052,.176,k%3?0xa8aca8:0xaeb2ac,M.METAL,49)
    }
   }else q.front(a,y+.934,.015,W-.122,1.772,0x668086,M.BLINDS)
  }
  if(l&&door){
   q.front(a,y+.917,.062,W-.085,.033,0xb1bebb,M.MATTE)
   if(j===1||j===2){
    const x=a+(j===1?1:-1)*(W/2-.139)
    q.pole(x,.146,y+.815,.575,.022,silver,M.CHROME,.022,7)
    for(let h of [.871,1.337])q.pipe([x,y+h,0],[x,y+h,.147],.019,metal,M.CHROME,.019,6,false)
   }
  }
 }
 for(let j=0;j<=n;j++){
  const end=j===0||j===n
  q.box(j*W,U,.043,end?.127:.071,Y-y+.015,shade?.259:.141,end?dark:0xadaea3,M.METAL,13)
 }
 for(let h of [y+.023,shade?Y-.788:door?y+2.258:Y-1.155,Y-.031])
  q.box(w*.5,h,.047,w-.113,.063,.127,0x83857e,M.METAL,49)
}
function opening(p,l,x,y,w,h,n,c=chalk){
 p.front(x,y,.012,w+.198,h+.163,tint(c,.746),M.STONE)
 for(let j=0;j<n;j++){
  const u=x+((j+.5)/n-.5)*w
  p.front(u,y,.021,w/n-.018,h,0x465861,M.WINDOW)
  if(l&&j%3!==2)p.front(u,y+.256*h,.034,w/n-.074,h*.439,0x738083,M.BLINDS)
  if(j>0)p.box(u-w/n/2,y,.044,.052,h+.021,.083,0x8c8e85,M.METAL,29)
 }
 p.box(x,y-h/2-.049,.061,w+.236,.083,.174,0xc0bcb1,M.LIMESTONE,61)
}
function soffit(f,l,a,b,A,B,h){
 const u=(a+A)/2,v=(b+B)/2,w=A-a,d=B-b
 f.box(u,h+.17,v,w,.351,d,0x665a50,M.METAL,15)
 f.box(u,h+.354,v,w+.102,.057,d+.113,paper,M.LIMESTONE,31)
 f.box(u,h+.002,v,w-.034,.03,d-.034,cedar,M.PLANK,32)
 if(!l)return
 if(l===2)for(let z=b+.137;z<B-.051;z+=.151)f.flat(u,h-.022,z,w-.074,.017,0x63432c,M.PLANK)
 for(let x=a+1.261;x<A;x+=2.61){
  const Z=B-.839
  f.pole(x,Z,h-.047,.039,.087,0x392f28,M.METAL,.084,8)
  f.pole(x,Z,h-.053,.014,.064,0xffe7bb,M.GLOW,.061,9)
 }
}
function entry(f,l){
 // The glazed lobby follows the actual return instead of continuing
 // the sunshade down to the ground across the plaza.
 const first=f.sub(x,77.929,pi/2)
 panel(first,0,4.283,.065,floor2,0,chalk,M.LIMESTONE)
 const members=[[x,82.212,141.393,83.301,1],[141.393,83.301,141.393,87.977,4],[141.393,87.977,144.61,90.127,3]]
 for(let [a,b,c,d,n]of members){
  const p=span(f,a,b,c,d)
  curtain(p.sub(-p.len/2,0),l,p.len,top-.052,floor2,n,false,n===4)
 }
 edge(f,144.61,90.127,144.61,Z,.026,5.729,brick,M.BRICK)
 f.box(141.107,2.922,90.796,.802,5.671,1.996,brick,M.BRICK,15)
 f.box(142.357,2.98,91.283,1.882,5.661,.976,brick,M.BRICK,15)
 sign(f,142.257,3.615,91.816,1.894,.119,'250  SHERMAN',paper,'Sans',662,4)
 // The cornice sign casts its own shadow.
 const letters=f.sub(135.866,80.712,pi/2)
 for(let [i,c]of [...'POLICE'].entries()){
  const a=1.793+i*1.382
  sign(letters,a,6.171,.047,.388,.537,c,paper,'Sans',750,0)
  letters.box(a,5.916,-.017,.054,.449,.063,silver,M.METAL,13)
 }
 soffit(f,l,135.897,80.721,144.201,92.851,5.338)
 soffit(f,l,144.239,90.581,177.542,93.615,5.341)
}
function meeting(f,l){
 const west=f.sub(133.881,62.533,pi/2)
 panel(west,0,9.103,.033,3.595,0,brick,M.BRICK)
 curtain(west.sub(0,.028),l,9.103,3.597,5.059,6)
 const side=span(f,133.881,71.636,139.165,77.431)
 const q=side.sub(-side.len/2,0)
 panel(q,0,side.len,.024,1.319,0,brick,M.BRICK)
 curtain(q,l,side.len,1.304,5.064,5)
 if(l)for(let j=0;j<3;j++)q.front((j+.5)*side.len/5,2.128,.029,side.len/5-.086,1.376,0xc0cec5,M.BLINDS)
 edge(f,139.165,77.431,x,77.929,.034,5.287,brick,M.BRICK)
 edge(f,138.542,62.533,133.881,62.533,.019,5.048,brick,M.BRICK)
 edge(f,138.542,z,138.542,62.533,.026,floor2,0xbeb49f,M.LIMESTONE)
 for(let z of [63.165,71.452,77.069])f.pole(z>72?138.997:133.559,z,.096,5.027,.156,silver,M.METAL,.154,11,false)
 soffit(f,l,133.287,61.885,140.691,77.827,5.044)
 f.box(133.126,1.994,70.881,1.621,3.796,8.445,0xcebea6,M.LIMESTONE,31)
 const p=f.sub(132.308,70.881,pi/2)
 // Original embossed ginkgo cluster on the civic art wall.
 if(l){
  for(let j=0;j<23;j++){
   const u=(j-11)*.285,h=.934+1.453*(1-Math.abs(u)*.197)+.34*cos(j)
   const n=l===2?5:3
   for(let i=0;i<n;i++){
    const a=-1.156+2.312*i/(n-1)
    const s=.19+.033*cos(j*3)
    p.disk(u+sin(a)*s,h+cos(a)*s,.024+i*.003,.079,.088,i%2?0x5c625b:0x474849,M.METAL,7)
   }
   p.front(u,h-.121,.016,.019,.376,0x726a5c,M.METAL)
  }
 }
}
function wallAbove(f,l){
 const west=f.sub(x,z,pi/2),south=f.sub(x,Z),east=f.sub(X,Z,-pi/2),north=f.sub(X,z,pi)
 const W=X-x,D=Z-z
 // Cut back both elevations at the loggia over the entrance.
 const w=22.193,d=5.403
 panel(west,0,w,floor2,floor3,0,chalk,M.LIMESTONE)
 panel(west,w,D,9.362,floor3,0,chalk,M.LIMESTONE)
 panel(south,0,d,9.369,floor3,0,chalk,M.LIMESTONE)
 panel(south,d,W,floor2,floor3,0,chalk,M.LIMESTONE)
 panel(north,0,W,floor2,floor3,0,0xcdc3b1,M.LIMESTONE)
 panel(east,0,D,floor2,floor3,0,0xbab3a4,M.LIMESTONE)
 f.box((x+X)/2,floor2-.038,(z+Z)/2,W,.081,D,0xd2cbb6,M.LIMESTONE,48)
 f.box(x+.429,7.595,Z-.552,.612,3.809,.647,0xc4bba5,M.LIMESTONE,15)
 f.box(x+d*.5,9.38,(z+w+Z)*.5,d,.053,D-w,0xe0d9ca,M.LIMESTONE,32)
 const diag=span(f,x,z+w,x+d,Z)
 curtain(diag.sub(-diag.len/2,0),l,diag.len,floor2,9.415,7)
 if(l)for(let j=0;j<4;j++){
  const p=f.sub(x+.795,z+w+.871+1.866*j,pi/2)
  p.front(0,6.278,.015,1.822,1.01,0x5e7371,M.GLASS)
  p.box(.919,6.278,0,.046,1.079,.056,metal,M.METAL,31)
 }
 opening(west,l,9.678,7.849,5.234,1.927,3)
 opening(south,l,21.843,7.475,5.12,2.371,4)
 opening(south,l,40.426,7.915,6.677,1.194,5)
 for(let p of [north,east])for(let u of [6.497,15.221,24.006])opening(p,l,u,8.159,4.86,1.41,4)
 curtain(west,l,D,floor3,cornice,19,true)
 curtain(south,l,14.679,floor3,cornice,9,true)
 panel(south,14.68,W,floor3,cornice,0,0xe0d8c7,M.LIMESTONE)
 for(let [a,b]of [[19.679,1.785],[27.161,2.599],[36.626,1.337],[42.691,2.487]])opening(south,l,a,12.296,b,3.354,2)
 panel(north,0,W,floor3,cornice,0,chalk,M.LIMESTONE)
 panel(east,0,D,floor3,cornice,0,0xc6baa4,M.LIMESTONE)
 for(let p of [east,north])for(let a of [4.185,10.848,18.825,25.296])opening(p,l,a,12.349,2.911,2.778,2)
 for(let a of [7.123,14.679]){
  const h=a>10?8.809:4.091
  south.box(a,14-h/2,.066,.66,h,.457,brick,M.BRICK,29)
 }
 // Deep pale overhang, bent metal roof edge and inset mechanical well.
 const u=(x+X)*.5,v=(z+Z)*.5
 f.box(u,14.486,v,W+2.577,.884,D+2.514,0xe2dbc9,M.LIMESTONE,47)
 f.box(u,14.924,v,W+2.659,.078,D+2.595,0xf1e9d9,M.METAL,15)
 f.flat(u,H,v,W+2.582,D+2.529,0xe6dfcf,M.TIN)
 f.box(166.922,15.513,75.203,16.113,1.362,11.313,0xbcb7a8,M.METAL,31)
 f.flat(166.922,16.206,75.203,14.192,9.719,0x626d6b,M.FLUTED_METAL)
 // One slim silhouette above the roof, visible from the street.
 f.pole(168.216,84.115,14.878,6.344,.098,silver,M.CHROME,.051,8)
 f.pole(168.216,84.115,21.146,1.886,.032,silver,M.METAL,.022,6)
 if(l)for(let j=0;j<12;j++)f.box(160.461+j*1.168,16.245,75.203,.081,.092,9.607,0xb3b8ae,M.METAL,31)
}
export function hall(f,l){
 meeting(f,l)
 entry(f,l)
 wallAbove(f,l)
 const south=f.sub(144.61,Z)
 panel(south,0,46.544,.022,floor2,0,brick,M.BRICK)
 for(let u of [5.081,11.316,18.786,25.613,32.711,39.562])opening(south,l,u,4.086,3.869,1.484,3,brick)
 const north=f.sub(191.023,z,pi)
 panel(north,0,41.917,.04,floor2,0,0x8c7a6b,M.BRICK)
 for(let u of [6.943,14.746,22.719,30.012])opening(north,l,u,3.678,4.143,1.774,3,brick)
 f.box(144.563,2.936,58.823,9.085,5.942,3.694,0x776b5b,M.BRICK,30)
 edge(f,140.021,z,138.542,z,.025,floor2,brick,M.BRICK)
 edge(f,191.154,Z,191.154,89.533,.018,floor2,brick,M.BRICK)
 edge(f,191.154,89.533,196.394,89.533,.021,6.077,0xbcb195,M.LIMESTONE)
 edge(f,196.394,89.533,196.394,79.473,.021,6.077,0xbfb69f,M.LIMESTONE)
 edge(f,196.394,79.473,191.023,79.473,.021,6.077,0xbcb19a,M.LIMESTONE)
 edge(f,191.023,79.473,191.023,z,.021,floor2,brick,M.BRICK)
 f.flat(193.493,6.072,84.503,5.816,10.066,0xdbcbb3,M.TIN)
}
