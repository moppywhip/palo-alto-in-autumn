// Shallow offices set behind real glass at 2390, 505 and 550.
// Casework, transaction ledges and desk lamps are independent meshes.
import {pi,M,tint} from './palette.js'
import {counter,tablet} from './display.js'
import {chair} from './calAshPatios.js'
import {aluminum,sash,enamel,ink,cedar} from './calAshMasonry.js'

const dark=0x34383b,cold=0xc4cecf
export function station(q,l,width=1.823,wall=0x646868,casework=0x84613f){
 q.box(0,.923,0,width,.073,.765,casework,M.PLANK,63)
 for(let s of [-1,1])q.box(s*(width/2-.102),.521,0,.086,.758,.691,tint(casework,.803),M.PLANK,15)
 q.box(-.067,.645,.275,width-.227,.453,.059,wall,M.FABRIC,29)
 q.box(.283,1.254,0,.552,.364,.045,ink,M.MATTE,63)
 q.box(.273,1.04,0,.079,.179,.097,sash,M.METAL,15)
 q.box(.256,.978,-.029,.276,.036,.158,sash,M.METAL,31)
 q.front(.289,1.251,.026,.499,.318,0x889da1,M.GLASS)
 if(l===2){
  q.box(-.359,.987,.133,.367,.054,.301,cold,M.MATTE,31)
  q.front(-.359,.991,.289,.351,.014,0x51667b,M.METAL)
  q.box(.26,.974,.23,.469,.027,.161,dark,M.MATTE,31)
  q.pole(-.517,-.19,.961,.194,.062,0xd5b67c,M.MATTE,.081,8,'end')
 }
 chair(q.sub(-.029,-.82,.041,.161),l,wall,'weave')
}
export function panels(q,l,x,z,pitch,count,y=2.924){
 if(!l)return
 for(let j=0;j<count;j++){
  const u=x+(j-(count-1)*.5)*pitch
  q.box(u,y,z,1.358,.076,.646,cold,M.MATTE,47)
  q.box(u,y-.043,z,1.311,.019,.602,0xffefcc,M.GLOW,47)
 }
}
export function teller(q,l,w,c=cedar,top=0xf3e3c6,n=3){
 counter(q,w,1.175,.747,c,top)
 q.box(0,.376,.386,w-.107,.145,.046,tint(c,.668),M.METAL,29)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  tablet(q,x+.323,.053,1.197,l,1)
  q.box(x-.223,1.413,-.17,.543,.296,.057,sash,M.MATTE,31)
  q.box(x-.212,1.281,-.17,.144,.176,.159,aluminum,M.METAL,15)
  if(l===2){
   q.box(x-.042,1.215,.269,.278,.067,.198,enamel,M.MATTE,31)
   q.box(x-.605,1.312,.026,.144,.229,.16,0xdcd3b7,M.PLANK,31)
   for(let j=0;j<3;j++)q.box(x-.613,1.417,.044+j*.027,.103,.069-.009*j,.012,[0xa73925,0xd89c3f,0x507596][j],M.MATTE,31)
  }
  if(i)q.box(x-w/(2*n),1.425,-.042,.019,.459,.65,0xabcbd9,M.GLASS,31)
 }
}
export function planter(q,l,c){
 q.pole(0,0,.147,.432,.21,c,M.STONE,.284,9,'end')
 for(let i=0;i<(l===2?11:5);i++){
  const p=q.sub(0,0,i*2.399)
  p.beam([0,.554,0],[.21+.024*(i%5),1.492-.096*(i%6),-.029],.028,.108,[0x526838,0x718853,0x475438][i%3],M.MATTE)
 }
}
export function bench(q,l,c){
 q.box(0,.511,0,1.927,.209,.629,c,M.MATTE,63)
 q.box(0,.822,-.229,1.889,.53,.184,tint(c,.886),M.MATTE,31)
 for(let i of [-1,1]){
  q.box(.933*i,.628,.037,.083,.262,.637,tint(c,1.061),M.MATTE,31)
  q.box(.767*i,.286,.023,.092,.278,.463,aluminum,M.METAL,15)
 }
 if(l===2)for(let s of [-1,1])q.sub(s*.589,-.057,s*.126).box(0,.781,0,.343,.324,.118,s===1?0xc7be9d:0x486379,M.FABRIC,63)
}
