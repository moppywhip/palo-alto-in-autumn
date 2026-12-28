import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,min,max,abs,ceil,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {bronze,paper,silver} from './millwork.js'
import {chair,canopy} from './props.js'
import {bush,tuft} from './garden.js'
import {emblem,cups} from './laneDetails.js'

import {clamp,mix} from './palette.js'
// Edward Durell Stone's plaza is on top of the parking podium. The brick
// and the circles have a continuous shallow rise all the way from Hamilton.
// Heights are shared by the pavement, public steps and walking controller.
export const cx=126.645,face=200.46,ledge=238.464
export const white=0xefe9dc,ivory=0xe6dfd1,wall=0xd4c9b6
export const stone=0xbfb3a4,post=0x898b80,coal=0x353836
const rose=0xc5937c,cream=0xe8e1d2,court=180.861,pitch=3.095
export const grade=z=>.173+.0445*clamp(z-151.41,0,face-151.41)+.0211*clamp(z-face,0,ledge-face)
const hilite=0xf4efde
const mainR=5.697
const sideSteps=18.48
const stairAxis=173.929,sideEdge=32.512,outer=27.534
export const wingZ=267.245,southEnd=273.755,stairWidth=7.013
export const wingSide=32.829,wingTop=26.976,crossing=242.007,sideWidth=4.908
const benchLine=[[-1,168.97],[-1,175.144],[-1,185.776],[1,169.114],[1,187.38]]
const cafeLine=[[-1,192.657],[-1,183.321],[1,175.702],[1,191.893],[1,162.883]]
const art=164.325
const top=grade(ledge)
export function civicGrade(x,z){
 if(z<151.366||z>southEnd+.112||x<cx-wingSide-.078||x>cx+wingSide+.078)return null
 let u=abs(x-cx)
 if(z<stairAxis-sideSteps/2)return u<=sideEdge?grade(z):null
 if(z<stairAxis+sideSteps/2){
  let run=sideEdge-u
  return run<0?null:mix(.152,grade(z),clamp((run+.142)/2.212))
 }
 if(z<ledge)return u<=outer?grade(z):null
 if(abs(z-crossing)<=sideWidth/2+.073)return mix(.136,top,clamp((wingSide-u+.123)/(wingSide-wingTop)))
 if(z<wingZ)return u<=30.253?top:null
 if(u<stairWidth/2+.059)return mix(.137,top,clamp((southEnd-z+.145)/(southEnd-wingZ)))
 return null
}
function solid(a,x,X,z,Z,y,t,c,m=M.LIMESTONE){
 a.box((x+X)/2,(t+y)/2,(z+Z)/2,X-x,t-y,Z-z,c,m)
}
function slope(a,x,X,z,Z,c,m=M.STONE,dy=0){
 if(z<face&&Z>face){slope(a,x,X,z,face,c,m,dy);slope(a,x,X,face,Z,c,m,dy);return}
 const p=a.p.bind(a)
 a.b.quad(p(x,grade(Z)+dy,Z),p(X,grade(Z)+dy,Z),p(X,grade(z)+dy,z),p(x,grade(z)+dy,z),c,m)
}
function stairRail(a,l,x,d,b,h,n=3){
 let c=0xb0ae9f,y=.943
 const Y=t=>mix(b,h,t)+.097
 a.pipe([x,Y(0)+y,d],[x,Y(1)+y,0],.033,c,M.METAL,.034,7)
 a.pipe([x,Y(0)+.201,d],[x,Y(1)+.201,0],.024,c,M.METAL,.023,6)
 let N=l===2?ceil(d/.143):n
 for(let i=0;i<=N;i++){
  let t=i/N,u=!((i+1)%7)||i===0||i===N
  a.box(x,Y(t)+.432,d*(1-t),u?.049:.025,1.047,u?.057:.023,c,M.METAL)
 }
}
export function podiumRail(a,l,w,h=1.016){
 a.box(0,h,.011,w,.046,.069,silver,M.METAL)
 a.box(0,.134,.011,w,.05,.056,silver,M.METAL)
 let n=ceil(w/1.93)
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5)
  a.box(x,h*.51,.013,.048,h,.052,silver,M.METAL)
  if(l===2&&j<n)for(let k=1;k<13;k++)a.front(x+w/n*k/13,.552,.006,.018,.842,post,M.METAL)
 }
}
function grandSteps(a,l,w,d,h,n,side=false){
 let b=.139
 for(let j=0;j<n;j++){
  const y=mix(b,h,(j+1)/n),V=d/n,z=d-V*(j+.5)
  a.box(0,y/2,z,w,y,V+.003,0xb57559,M.BRICKWALK,29)
  a.box(0,y-.019,z+.5*V,w+.051,.041,.045,0xeac89b,M.STONE,17)
 }
 for(let s of [-1,1]){
  stairRail(a,l,s*(w/2-.174),d,b,h)
  a.beam([s*w/2,.157,d],[s*w/2,h,0],.287,.219,white,M.LIMESTONE)
  a.beam([s*w/2,.118,d],[s*w/2,h-.152,0],.433,.196,wall,M.LIMESTONE)
 }
 stairRail(a,l,0,d,b,h)
 if(!side)for(let s of [-1,1]){
  a.box(s*(w/2+.064),1.801,d+.095,.312,3.436,.359,coal,M.METAL)
  a.box(s*(w/2+.064),2.524,d+.124,.334,1.062,.415,0x418745,M.METAL)
  a.front(s*(w/2+.064),2.672,d+.337,.197,.044,0xdedfd4)
 }
}
export function sideFlights(b,l,g){
 let a=new Frame(b,cx,0)
 for(let s of [-1,1]){
  let q=a.sub(s*wingTop,crossing,-s*pi/2)
  if(g){
   for(let x of [0,sideWidth/2,-sideWidth/2])g.wall(cx+s*wingTop,crossing+x,cx+s*wingSide,crossing+x,.057)
  }else grandSteps(q,l,sideWidth,wingSide-wingTop,top,17,true)
 }
 if(g){
  for(let x of [0,stairWidth/2,-stairWidth/2])g.wall(cx+x,wingZ-.074,cx+x,southEnd+.081,.061)
 }else grandSteps(a.sub(0,wingZ),l,stairWidth,southEnd-wingZ,top,18)
}
// Assemble the pattern as geometry flush with the paving so it keeps
// its scale and relief at the transition from the stair to the plaza.
function roundel(a,l,x,z){
 let inner=.664,outer=.948,n=l?22:11
 let point=(i,r)=>{
  let u=i*TAU/n,Z=z+r*sin(u)
  return a.p(x+r*cos(u),grade(Z)+.013,Z)
 }
 for(let i=0;i<n;i++)a.b.quad(point(i,inner),point(i+1,inner),point(i+1,outer),point(i,outer),cream,M.STONE)
}
function paving(b,l){
 let a=new Frame(b,cx,0),p=a.p.bind(a)
 let north=stairAxis-sideSteps/2,south=stairAxis+sideSteps/2
 slope(a,-sideEdge,sideEdge,151.422,north,rose,M.CONCRETE)
 slope(a,-sideEdge+2.189,sideEdge-2.189,north,south,rose,M.CONCRETE)
 slope(a,-outer,outer,south,ledge,rose,M.CONCRETE)
 if(l)for(let i=-9;i<=9;i++)for(let j=-9;j<=17;j++){
  let x=i*pitch,z=court+j*pitch,t=max(abs(x),0)
  let keep=(x,z)=>!((abs(x)>8.28&&abs(x)<24.75&&z>165.037&&z<194.588)||(z>=face&&abs(x)<13.423)||(t>26.1&&z>183.31))
  if(!keep(x,z))continue
  roundel(a,l,x,z)
  if(i<9&&keep(x+pitch,z))slope(a,x+.907,x+pitch-.909,z-.13,z+.13,cream,M.STONE,.009)
  if(j<17&&keep(x,z+pitch))slope(a,x-.132,x+.132,z+.909,z+pitch-.903,cream,M.STONE,.009)
 }
 for(let s of [-1,1]){
  let u=s*16.472
  for(let z of [159.328,165.519,193.238,199.428])slope(a,u-8.768,u+8.768,z-.127,z+.127,cream,M.STONE,.009)
  for(let x of [u-8.078,u+8.078])slope(a,x-.127,x+.127,154.329,199.427,cream,M.STONE,.011)
  // Raised lawns and a return around the canopy beds.
  for(let [X,W,z,Z] of [[16.452,16.146,165.75,193.221],[20.194,15.127,153.176,159.446],[18.687,7.571,201.719,224.109],[18.351,10.486,232.36,238.372]]){
   let x=X*s
   slope(a,x-W/2-.079,x+W/2+.079,z-.083,Z+.083,cream,M.STONE,.042)
   slope(a,x-W/2,x+W/2,z,Z,z<200?0x78934a:0x536434,M.GRASS,.059)
   let R=rng(x*13+Z)
   if(l)for(let j=0;j<W*.843;j++){
    let U=x+W*(R()-.5),V=R.b(z,Z)
    tuft(a,U,grade(V)+.039,V,.612,.177,0x79834b,R)
   }
  }
  let x=s*sideEdge
  a.b.quad(p(x,.013,151.42),p(x,.018,north),p(x,grade(north),north),p(x,.177,151.42),white,M.LIMESTONE)
  // Side stairs are broad and shallow. Their upper edge follows
  // the same slope as the paving, even along the 18.5 m width.
  let n=6
  for(let j=0;j<n;j++){
   let X=x-s*2.203*j/n,U=x-s*2.203*(j+1)/n,t=(j+1)/n
   let A=mix(.15,grade(north),t),B=mix(.15,grade(south),t)
   const edge=(X,A,B)=>[p(X,A,north),p(X,B,south)]
   let [x1,x2]=edge(s>0?U:X,A,B),[x3,x4]=edge(s>0?X:U,A,B)
   a.b.quad(x1,x2,x4,x3,0xd6cbbf,M.CONCRETE)
   a.b.quad(p(X,.086,north),p(X,.086,south),p(X,B,south),p(X,A,north),0xb9aea3,M.CONCRETE)
   a.beam([X,A+.009,north],[X,B+.009,south],.025,.051,0xe6dcbd,M.STONE)
  }
  for(let z of [north+.291,south-.293]){
   let f=a.sub(x-s*2.203,z,-s*pi/2)
   stairRail(f,l,0,2.203,.142,grade(z),2)
  }
  for(let z of [north,south]){
   let f=a.sub(x*.5,z)
   f.box(s*14,.275,.005,4.558,.531,.119,ivory,M.LIMESTONE)
  }
 }
}

function centralPlanter(b,l,g){
 if(g){g.disc(cx,court,mainR+.035);return}
 const a=new Frame(b,cx,court)
 const n=l?56:24,R=rng(250)
 // The circular coping doubles as seating. Curve it along the grade.
 let p=(i,r,h)=>{
  let t=i*TAU/n,z=r*sin(t)
  return a.p(r*cos(t),grade(court+z)+h,z)
 }
 for(let j=0;j<n;j++){
  for(let [r,h,H,c] of [[mainR-.112,.001,.392,ivory],[mainR,.381,.49,white]]){
   b.quad(p(j,r,h),p(j,r,H),p(j+1,r,H),p(j+1,r,h),c,M.LIMESTONE)
  }
  b.quad(p(j,mainR-.603,.49),p(j+1,mainR-.603,.49),p(j+1,mainR,.49),p(j,mainR,.49),white,M.LIMESTONE)
  b.quad(p(j,mainR-.603,.376),p(j+1,mainR-.603,.376),p(j+1,mainR-.603,.49),p(j,mainR-.603,.49),wall,M.LIMESTONE)
  b.tri(p(j,mainR-.558,.389),p(0,0,.389),p(j+1,mainR-.558,.389),0x59452e,M.SOIL)
 }
 // Mixed grasses, dark bronze cordylines and a lower tight clipped rim.
 for(let j=0;j<97;j++){
  if(!l&&j%3)continue
  let a0=j*2.399,r=Math.sqrt((j+.5)/97)*4.526,x=cos(a0)*r,z=sin(a0)*r
  let h=grade(court+z)+.387
  let c=R.pick([0x637733,0x657541,0x627435,0x71832f,0x647537])
  bush(a,x,h,z,.595,R.b(.517,.957),c,R,min(1,l))
  if(l){
   tuft(a,x+.23,h,z+.12,.677,.675,R.pick([0x869047,0x79672e,0xa8a34f]),R)
   if(j%8===3){
    let v=a.sub(x,z,0,h+.311)
    for(let i=0;i<18;i++){
     let q=v.sub(0,0,i*2.399),Y=R.b(.717,1.473)
     let C=R.pick([0x843c38,0x5c1e2e,0x702b31,0xb3664f])
     b.tri(q.p(0,.072,0),q.p(-.113,.639,.186),q.p(.057,.68,.196),C,M.MOSS)
     b.tri(q.p(-.113,.639,.186),q.p(0,Y,R.b(.291,.744)),q.p(.057,.68,.196),C,M.MOSS)
    }
   }
  }
 }
}
// A small, original interpretation of the late-2026 lit seating
// installation. Curved stacked timber, slim metal hoops and warm lenses.
function sculpture(b,l,g){
 let a=new Frame(b,cx,art,.168,grade(art))
 if(g){g.rect(a,0,0,2.909,1.081,.026);return}
 let r=1.423,y=1.435,n=l?35:16
 a.box(0,.041,0,1.31,.096,.986,0x6b6960,M.METAL)
 for(let s of [-1,1]){
  let f=a.sub(0,s*.442)
  f.ring(0,y,0,r,r,.081,0x86765f,M.METAL,n,0,TAU)
  for(let i=0;i<n;i++){
   const p=(j,w)=>[w*cos(TAU*j/n),y+w*sin(TAU*j/n),s*.014]
   f.pipe(p(i,r+.041),p(i+1,r+.041),.019,0xffe1a9,M.GLOW,.019,5,false)
   if(i<n/2)f.beam([r*cos(TAU*i/n),y+r*sin(TAU*i/n),.003],[r*cos(TAU*(i+1)/n),y+r*sin(TAU*(i+1)/n),.003],.046,.068,0xf6d394,M.GLOW)
  }
  let profile=[[.296,.547],[.616,.507],[.893,.583],[1.077,.713],[1.197,.956],[1.255,1.187],[1.289,1.416]]
  let m=l===2?11:6
  for(let i=0;i<m;i++){
   let q=a.sub(0,.76*(i/(m-1)-.5)),c=i%3?0x91603b:0x74442b
   for(let j=1;j<profile.length;j++){
    let [x,h]=profile[j-1],[X,H]=profile[j]
    q.beam([s*x,h,0],[s*X,H,0],.097,.629/m,c,M.PLANK)
    if(j===1)q.beam([s*x,h-.031,0],[s*.557,.103,0],.111,.636/m,c,M.PLANK)
   }
  }
 }
}
function bench(f,l){
 let wood=0x96744d
 if(!l){f.box(0,.412,0,1.94,.083,.477,wood,M.PLANK);return}
 for(let j=0;j<6;j++){
  f.box(0,.447,.236-j*.084,1.986,.043,.073,wood,M.PLANK)
  f.box(0,.506+j*.076,-.171-j*.026,1.986,.066,.049,wood,M.PLANK)
 }
 for(let s of [-1,1]){
  let x=s*.861
  f.box(x,.224,-.066,.071,.493,.393,coal,M.METAL)
  f.beam([x,.361,-.11],[x,.942,-.317],.053,.049,coal,M.METAL)
  f.sub(x,0,pi/2).ring(0,.459,0,.212,.237,.034,metalSeat,M.METAL,13)
 }
}
const metalSeat=0x4b534e
function setSeats(b,l,g,dine){
 for(let [i,[s,z]] of benchLine.entries()){
  let f=new Frame(b,cx+s*7.916,z,s*pi/2,grade(z)+.012)
  if(dine){
   if(i%3)dine(f.sub(.367,.009))
   if(i===1||i===3)dine(f.sub(-.303,-.001))
  }else if(g)g.rect(f,0,-.046,2.011,.531)
  else bench(f,l)
 }
 for(let [i,[s,z]] of cafeLine.entries()){
  let f=new Frame(b,cx+s*(i===4?11.944:8.036),z,0,grade(z)+.042)
  if(!g&&!dine&&l){
   f.pole(0,0,.01,.7,.033,metalSeat,M.METAL,.044,7)
   f.pole(0,0,.676,.051,.432,0x636960,M.METAL,.441,19)
   f.pole(0,0,.01,.067,.248,post,M.METAL,.191,9)
   if(l===2)cups(f,l,.164,.741,.132)
   if(i===4)canopy(f,1.492,2.922,0xf0ead9,l,false)
  }
  if(g)g.disc(f.x,z,.409)
  for(let t of [-1,1]){
   let x=f.x-.212*s,Z=z+t*.727
   let v=new Frame(b,x,Z,(t>0?pi:0)+s*t*.335,grade(Z)+.012)
   if(dine){if(i!==1&&!(i===2&&t===-1))dine(v)}
   else if(g)g.rect(v,0,0,.435,.477)
   else chair(v,l,metalSeat,coal)
  }
 }
}
export function flagColors(f,k,l){
 // Generate a small fabric study in the three civic colors. The silhouettes
 // are deliberately simplified on the half-meter emblem panels.
 const n=l?12:6,w=k===1?2.297:2.086,h=1.204
 function slice(x,X,y,Y,c,off=.0){
  let point=(u,v)=>f.p(u*w-.039*v,-v*h-.693*u+.061*sin(8*u),.24*sin(7.4*u+.35*v)*u+.073*sin(14*u)+off)
  f.b.quad(point(x,Y),point(X,Y),point(X,y),point(x,y),c,M.FABRIC)
 }
 for(let i=0;i<n;i++){
  let x=i/n,X=(i+1)/n
  if(k===1){
   for(let j=0;j<13;j++)slice(x,X,j/13,(j+1)/13,j%2?paper:0xa83b36)
   if(i<n*.396){
    for(let s of [-1,1]){
     slice(x,X,0,7/13,0x2f476b,.012*s)
     if(l)for(let j=0;j<5;j++)slice(x+.029,X-.028,.036+j*.099,.077+j*.099,paper,.019*s)
    }
   }
  }else if(k===-1){
   slice(x,X,0,.861,0xf0e7d6)
   slice(x,X,.861,1,0xbc4538)
   for(let s of [-1,1]){
    if(i===1)slice(x,X,.156,.251,0xbc4538,.021*s)
    if(x>=.25&&x<=.666){
     slice(x,X,i===3?.504:.393,i===4||i===7?.623:.543,0x775337,.019*s)
     slice(x,X,.626,.677,0x5d7339,.019*s)
    }
   }
  }else{
   slice(x,X,0,.316,0x477ba7)
   slice(x,X,.316,.67,0xede7d3)
   slice(x,X,.67,1,0x467454)
   if(x>=.325&&x<.63)for(let s of [-1,1]){
    let h=.217-abs(x-.46)*.661
    slice(x,X,.501-h,.501+h,0x537450,.021*s)
    slice(x+.026,X-.026,.564-h,.439+h,0x859971,.032*s)
   }
  }
 }
}
function grasses(a,l,s){
 let R=rng(53+s)
 for(let i=0;i<13;i++){
  let q=a.sub(s*(9.17+1.584*i),155.948+R.b(-.738,.774))
  let y=grade(q.z)
  bush(q,0,y,0,.986,R.b(.784,1.089),R.pick([0x658343,0x657641,0x5a7834]),R,1)
  if(!l||i%4===2)continue
  for(let j=0;j<13;j++){
   let f=q.sub(0,0,j*2.396,y),Y=R.b(1.173,2.217),d=R.b(.26,.844)
   let c=R.pick([0x90804c,0xaca15f,0x948d51])
   f.b.tri(f.p(-.101,0,0),f.p(.094,0,0),f.p(0,Y,d),c,M.MOSS)
   if(j%2)continue
   f.pipe([0,.584,0],[0,Y,d],.013,c,M.MOSS,.011,5)
   f.pipe([0,Y-.176,d-.093],[.013,Y+.201,d+.117],.072,0xe1cea2,M.MOSS,.024,5)
  }
 }
}
function lamp(f,l){
 const C=0x737766
 f.pole(0,0,-.053,3.706,.062,C,M.METAL,.04,9)
 f.pole(0,0,.009,.431,.093,C,M.METAL,.067,9)
 let p=[0,3.648,0]
 for(let i=1;i<=10;i++){
  let a=i*pi/10,q=[0,3.648+.343*sin(a),.343*(1-cos(a))]
  f.pipe(p,q,.034,C,M.METAL,.035,6,false)
  p=q
 }
 f.pole(0,.688,3.397,.182,.327,C,M.METAL,.146,13)
 f.pole(0,.688,3.516,.166,.155,C,M.METAL,.087,11)
 f.pole(0,.688,3.344,.056,.321,0xede3c5,M.GLOW,.316,13)
 f.pole(0,.688,3.318,.026,.327,C,M.METAL,.317,13)
}
function marker(b,l,g){
 let a=new Frame(b,cx,0)
 for(let s of [-1,0,1]){
  let u=s*6.334,z=156.682,y=grade(z),q=a.sub(u,z,0,y)
  if(g){g.disc(q.x,q.z,.195);continue}
  q.pole(0,0,-.04,11.836,.108,silver,M.CHROME,.058,11)
  q.pole(0,0,0,.192,.217,silver,M.METAL,.142,12)
  q.ball(0,11.867,0,.097,0xbf9963,M.CHROME)
  flagColors(q.sub(.056,0,.317,11.567),s,l)
 }
 for(let s of [-1,1]){
  if(!g)grasses(a,l,s)
  for(let z of [165.622,181.357,195.133]){
   let q=a.sub(s*9.024,z,s*pi/2,grade(z)+.025)
   if(g)g.disc(q.x,z,.089)
   else if(l)lamp(q,l)
  }
  let v=a.sub(s*17.967,153.506,pi,grade(153.506))
  if(g){g.rect(v,0,0,5.32,.342);continue}
  v.box(0,.586,0,5.266,1.416,.326,0x777570,M.AGGREGATE)
  v.box(0,1.268,0,5.346,.101,.387,stone,M.STONE)
  v.box(0,.68,.193,5.106,.988,.095,0x405059,M.METAL)
  sign(v,-.956,.935,.249,.938,.167,'CITY OF',hilite,'Sans',538,8)
  sign(v,-.253,.588,.248,2.511,.35,'PALO ALTO',hilite,'Sans',653,7,false,true)
  sign(v,.637,.102,.172,2.221,.186,'250 HAMILTON',0x4a4940,'Sans',534,9)
  v.disk(-2.026,.68,.247,.349,.349,paper,M.MATTE,18)
  v.disk(-2.026,.68,.251,.296,.296,0x54765c,M.MATTE,17)
  for(let j=0;j<3;j++)v.b.tri(v.p(-2.21+j*.024,.532+.084*j,.263+j*.002),v.p(-1.847-j*.024,.532+.084*j,.263+j*.002),v.p(-2.026,.849+.049*j,.263+j*.002),paper,M.MATTE)
 }
}
export function plazaSeats(dine,stand){
 setSeats(null,0,null,dine)
 for(let [x,z,a] of [[124.762,164.376,.186],[125.218,165.225,-1.869],[128.232,190.337,1.967],[128.068,191.319,-1.054],[118.957,161.061,-.411],[119.744,160.788,2.586],[133.095,154.947,1.813]])stand(new Frame(null,x,z,a))
}
export function plazaStrolls(add){
 for(let s of [-1,1]){
  add(cx+s*5.03,151.74,cx+s*5.921,174.25,.69,14.881,'square')
  add(cx+s*6.53,173.56,cx+s*6.33,199.62,.482,13.331,'square')
  add(cx+s*25.921,163.992,cx+s*25.857,226.232,1.146,24.551,'square')
 }
 add(101.267,161.575,153.215,161.607,.789,20.211,'square')
 add(104.894,196.338,150.412,196.443,.982,21.903,'square')
}
export function kingPlaza(b,l,g=null){
 if(!g)paving(b,l)
 centralPlanter(b,l,g)
 sculpture(b,l,g)
 setSeats(b,l,g)
 marker(b,l,g)
 if(g){
  for(let s of [-1,1]){
   let x=cx+s*sideEdge
   g.wall(x,151.62,x,stairAxis-sideSteps/2+.29,.073)
   for(let z of [stairAxis-sideSteps/2+.29,stairAxis+sideSteps/2-.29])g.wall(x,z,x-s*4.803,z,.046)
   g.wall(x-s*4.803,stairAxis+sideSteps/2-.29,cx+s*outer,stairAxis+sideSteps/2+.236,.061)
  }
 }
}
