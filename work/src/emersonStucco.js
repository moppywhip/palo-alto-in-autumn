// The building on Kingsley wraps a garden. Its door faces diagonally
// out between the two wings, well behind the street-facing casements.
import {M,pi,cos,sin} from './palette.js'
import {wood,dividedLight as light,doorLight,frontWalk} from './porchFrame.js'
import {sconce} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {bush,gardenTree,pots} from './garden.js'
import {ivy} from './emersonWest.js'
import {agave,strapLeaves} from './straps.js'
const ivory=0xe4d9bf,putty=0xada18b,frame=0x725844,shutter=0xece7dc,metal=0x433831
const brick=0x9b4e32,tile=0xa76d52,shadow=0x654c3e,green=0x496435
export const spanish={
 color:ivory,side:M.STUCCO,trim:putty,shingles:0xb5aa96,base:.667,ceiling:3.772,skirt:0xd4c2aa,
 sideLights:{0:false,1:false,2:false,3:false,4:false,6:false,7:false},streetDrive:false,
 court:[-11.642,-3.691,.063,-8.003],detail:court
}

function roundLight(f,l,x,y,w,h,bronze=false){
 const q=f.sub(x,.046,0,y),r=w/2,D=h-r
 q.arch(0,0,0,w,h,shadow,M.PLANK,16)
 q.arch(0,.071,.024,w-.107,h-.121,bronze?0xb8aa90:0x788484,bronze?M.STUCCO:M.WINDOW,16)
 if(bronze)q.front(0,D*.5,.035,w-.092,D-.126,0x778574,M.WINDOW)
 wood(q,0,-.039,.046,w+.174,.078,.174,putty)
 if(!l)return
 for(let s of [-1,1])wood(q,s*(r-.036),D*.5,.054,.056,D,.092,frame)
 q.ring(0,D,.079,r-.043,r-.043,.048,frame, M.PLANK,18)
 wood(q,0,D,.064,w,.063,.082,frame)
 wood(q,0,D*.5,.063,.055,D,.086,frame)
 if(l<2)return
 if(bronze){
  // Slatted inner shutters, visible on the lower three windows.
  for(let s of [-1,1]){
   const x=s*r*.475
   q.front(x,D*.478,.065,r-.117,D-.326,0x818675,M.PLANK)
   for(let j=1;j<18;j++)wood(q,x,.111+j*(D-.344)/18,.079,r-.132,.021,.017,0xa2a78c)
  }
 }else for(let j=1;j<=2;j++)wood(q,0,D*j/3,.058,w,.034,.072,frame)
}

function balcony(q,w,t,z,l){
 q.box(0,t-.078,z*.5,w+.219,.158,z+.117,putty,M.STUCCO)
 q.box(0,t-.144,z*.5,w+.295,.057,z+.214,ivory,M.STONE)
 for(let y of [t+.094,t+.865])q.box(0,y,z,w,.042,.051,metal,M.IRON)
 const n=l?Math.round(w/.122):10
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,t+.467,z,.023,.824,.023,metal,M.IRON)
  if(l===2&&j<n)q.ring(x+w/(2*n),t+.647,z+.009,.046,.082,.011,metal,M.IRON,9,0,2*pi)
 }
 for(let s of [-1,1]){
  const x=s*w*.5
  q.box(x,t+.867,z*.5,.066,.053,z,metal,M.IRON)
  q.box(x,t+.491,z,.052,.991,.051,metal,M.IRON)
  if(l)for(let j=0;j<=4;j++)q.box(x,t+.454,z*j/5,.024,.887,.024,metal,M.IRON)
 }
}

function court({f},o,l,nav,r){
 const door=f.sub(-5.746,-8.037,.368)
 frontWalk(door,{base:o.base,treads:brick,stepMaterial:M.BRICK,step:[0,1.903,4,.336],depth:1.055},l,nav)
 clipped(f,l,nav,[[-13.024,4.286,-7.949,4.286,1.218,1.127,0x456031],[-11.969,-6.079,-11.967,3.767,1.061,1.163,0x506133],
  [-3.764,1.968,-.971,1.968,1.092,1.121,green]])
 if(nav){
  nav.post(f,-9.146,.178,.229)
  return
 }
 // A tall unbroken parapet above rows of white metal casements.
 // A very shallow tile shed shades the three round-headed openings.
 const fr=f.sub(-.576,.023)
 for(let j=-1;j<=1;j++)roundLight(fr,l,j*1.467,.828,1.343,2.616,true)
 for(let y of [3.81,3.951])fr.box(0,y,.263,4.881,.117,.631,putty,M.STUCCO)
 fr.box(0,4.023,.278,4.964,.083,.752,0x9e5b42,M.TILE)
 if(l)for(let i=-14;i<=14;i++)
  fr.pipe([.169*i,4.166,-.018],[.169*i,4.044,.673],.089,i%3?tile:0x8c5438,M.TILE,.074,7)
 for(let x of [-1.89,1.483])light(f,x,5.573,1.636,1.836,2,-2,frame,l)
 // Narrow aligned pair of windows where the wing faces the patio.
 const garden=f.sub(-3.621,-2.643,pi*.539)
 for(let x of [-1.288,1.207]){
  light(garden,x,2.048,1.384,1.667,2,1,shutter,l)
  light(garden,x,5.61,1.397,1.714,2,-2,shutter,l)
 }
 const left=f.sub(-9.407,-8.517,-.031)
 for(const x of [-.682,.682])roundLight(left,l,x,1.157,1.081,1.876)
 light(left,0,5.489,2.078,1.418,2,-2,frame,l)
 doorLight(door,0,o.base,0x3b3d38,shutter,l,2)
 door.arch(0,2.91,.137,1.568,.813,0x776755,M.WINDOW,17)
 door.ring(0,2.972,.158,.705,.706,.094,shutter,M.STUCCO,18)
 door.ring(0,2.973,.168,.566,.572,.034,putty,M.STUCCO,18)
 for(let j=0;j<5;j++){
  let angle=j*pi/4
  door.beam([0,2.962,.185],[.713*cos(angle),2.962+.713*sin(angle),.185],.029,.036,shutter,M.PLANK)
 }
 for(let s of [-1,1]){
  door.box(s*.764,1.814,.123,.146,2.374,.117,shutter,M.STUCCO)
  door.box(s*.764,2.863,.149,.243,.118,.215,ivory,M.STUCCO)
 }
 light(door,0,5.362,1.539,2.078,2,-2,frame,l)
 balcony(door,2.856,4.197,.852,l)
 const lane=f.sub(-11.783,-12.889,1.537)
 for(let x of [-2.796,.141,2.949]){
  roundLight(lane,l,x,.937,1.333,1.982)
  light(lane,x,5.604,1.362,1.711,2,-2,frame,l)
 }
 const side=f.sub(4.422,-4.964,-1.665)
 for(let x of [-3.513,-.676,2.745]){
  light(side,x,2.336,1.761,1.403,2,-2,frame,l)
  light(side,x,5.563,1.606,1.522,2,-2,frame,l)
 }
 if(!l)return
 // Mitered path along the west side of the projecting front wing.
 f.flat(-6.515,.144,.553,1.398,15.005,0xb7795c,M.BRICKWALK)
 for(const s of [-1,1]){
  wood(f,s*3.454,3.361,.075,.396,.396,.103,shutter)
  f.ball(s*3.454,3.361,.129,.128,putty,M.STONE,.128,.036,8)
  pots(door,s*1.197,1.278,r,l,.843,0xcd6151)
  sconce(door,s*1.07,2.586,.158,l)
 }
 gardenTree(f,-9.146,.178,6.732,3.423,0xb38742,464,l,0,true)
 for(let j=0;j<7;j++)bush(f,-8.031,.151,-5.349+j*1.154,.716,r.b(.958,1.338),green,r,l,0xe8ca7b)
 ivy(f,.485,.83,6.186,l,r,0x486a39)
 ivy(f,-2.245,4.997,4.758,l,r,0x456535)
 for(let j=0;j<4;j++)bush(f,-4.955,.139,-4.35+j*1.634,.784,1.34,green,r,l,j%2?0xffdecc:0x963950)
 if(l===2)for(let j=0;j<6;j++){
  const x=r.b(-3.765,.116)
  strapLeaves(f,x,.164,2.789,.724,1.258,0x628048,r)
  agave(f,l,-9.913,.135,j-5,.637,0x758877,r)
 }
}
