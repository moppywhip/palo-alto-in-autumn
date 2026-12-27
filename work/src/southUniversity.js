// 124 University — narrow paired casements above a pale green storefront.
// The roof nearly meets Fraternal Hall's despite the extra storey.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,tint,rng,round} from './palette.js'
import {pane,door,course,reveal,shade,tiles,iron,silver} from './millwork.js'
import {pic,sign,textFit} from './atlas.js'
import {glass,glazing} from './display.js'
const H=9.912,X=-115.817,Z=11.424,w=15.244
const ivory=0xe7dac1,taupe=0xc2b695,trim=0x3f3934,bone=0xeee2cd,plinth=0xa58b6f,
 bay=0x303434,pool=0x526869,moss=0xb2b4a4,bordeaux=0x8d3047,timber=0xa36042,linen=0xf4e9d5
function window(q,x,y,w,h,n,l,k){
 q.box(x,y+h/2,-.047,w+.285,h+.217,.264,ivory,1)
 let p=q.sub(x,.135)
 p.box(0,y+h/2,-.039,w+.074,h+.093,.089,0x62564a,14)
 pane(p,0,w,y,y+h,n,k?trim:bay,k?23:16,l,.019,y+h-.406,.054,k?0x94a1a4:pool)
 for(let s of [-1,1])p.box(s*(w/2+.051),y+h/2,-.017,.142,h+.115,.341,ivory,1)
 p.box(0,y-.036,.052,w+.186,.072,.281,taupe,14)
 p.box(0,y+h+.058,.051,w+.217,.123,.264,ivory,1)
}
function vestibule(q,l){
 let n=q.sub(5.633,0)
 // Four panels overlook the brick landing. Narrow black vertical pull.
 n.box(0,1.452,-1.387,2.624,2.881,.177,moss,1)
 n.box(0,.082,-.618,2.839,.162,1.723,0xb3755e,M.BRICKWALK)
 n.box(0,2.845,-.591,2.844,.558,1.405,moss,M.STUCCO)
 for(let s of [-1,1]){
  n.box(1.322*s,1.475,-.64,.212,3.069,1.357,moss,1)
  n.box(.929*s,1.369,-.29,.578,2.417,.067,0x829290,16)
 }
 pane(n,0,2.419,.288,2.647,4,bay,16,l,-.243,2.238,.038,pool)
 n.box(.651,1.375,-.158,.098,2.431,.088,bay,17)
 n.pole(.723,-.061,.821,.855,.019,silver,19)
 n.pole(-.102,-.06,.821,.855,.019,silver,19)
 sign(n,0,2.335,-.172,.372,.139,'124',linen,'Serif',630,4)
 if(l){
  n.box(-1.362,1.208,.097,.135,.297,.1,0xb43c34,17)
  n.box(-1.363,.896,.093,.067,.187,.082,steel,17)
  for(let y of [.821,1.629])for(let x of [-.102,.723])n.pipe([x,y,-.229],[x,y,-.061],.015,silver,19)
 }
 shade(n,0,4.622,3.071,.064,1.281,bordeaux,l,'','Sans',0,1.085,.091)
 for(let i=0;i<3;i++)sign(n,0,6.853-i*.447,.141,.331,.426,'124'[i],iron,'Serif',626)
}
const steel=0x5f6058
export function oneTwentyFour(b,l){
 const q=new Frame(b,X,Z,pi)
 q.box(0,6.769,-14.978,w,H-3.571,29.812,ivory,M.STUCCO)
 q.box(0,1.844,-15.348,w,3.77,29.022,moss,M.STUCCO)
 q.box(-3.758,4.919,-34.016,7.731,9.821,8.201,ivory,M.STUCCO)
 q.box(0,3.837,-.076,w,.492,.223,moss,1)
 q.box(0,4.082,.064,w+.131,.09,.286,taupe,14)
 let last=-w/2
 for(let [x,W] of [[-5.582,2.256],[-2.391,2.908],[1.948,2.901],[5.633,2.497]]){
  let end=x-W/2,d=end-last
  q.box((last+end)/2,1.896,-.43,d,3.717,1.046,moss,1)
  if(x<5){
   q.box(x,.318,-.048,W,.677,.134,x<-4?moss:plinth,14)
   pane(q,x,W-.033,x<-4?.293:.67,2.747,2,bay,16,l,-.087,0,.053,pool)
   q.box(x,3.266,-.074,W+.022,1.041,.332,moss,1)
   q.box(x,2.761,-.038,W+.04,.074,.14,trim,17)
  }
  last=x+W/2
 }
 q.box((w*.5+last)/2,1.804,-.351,w*.5-last,3.693,.869,moss,1)
 vestibule(q,l)
 for(let [x,a,t]of [[-5.313,1.789,2],[-3.078,1.925,2],[.71,1.162,1],[2.491,1.23,1]]){
  window(q,x,4.183,a,1.895,t,l,x<0&&x> -5)
 }
 for(let x of [-5.593,-4.258,-2.94])window(q,x,7.308,.837,1.504,1,l,false)
 for(let x of [.729,2.452])window(q,x,6.731,1.235,2.178,1,l,true)
 window(q,5.623,8.111,.904,.884,1,l,false)
 course(q,0,9.602,0,w+.207,taupe,[[0,.168,.193],[.14,.176,.353],[.242,.092,.703,.913],[.359,.148,.826,.772]])
 if(l)for(let i=-12;i<=12;i++){
  let x=i*.611
  q.box(x,9.553,.216,.11,.149,.561,0x86765d,12)
  q.beam([x,9.624,.438],[x,9.302,.089],.083,.093,taupe,14)
 }
 tiles(q,0,9.954,-3.008,w+.368,3.953,.974,timber,l)
 q.box(0,9.947,-17.397,w-.464,.113,25.452,0xb0a894,13)
 q.box(-3.63,9.924,-34.031,6.917,.139,7.539,0xaea898,13)
 let a=q.sub(-3.737,-38.19,pi)
 for(let y of [3.823,7.102])pane(a,0,6.457,y,y+1.793,6,trim,23,l,.118,0,.043)
 door(a,1.481,.091,1.173,2.951,trim,l)
 if(l)for(let i=-2;i<=2;i++)q.box(i*2,10.238,-13.089,1.614,.53,2.441,0x969682,17)
}
export function walls124(g){
 g.poly([-123.434,11.419,-123.434,41.137,-115.924,41.137,-115.924,49.614,-108.104,49.614,-108.104,11.419],.142)
}

