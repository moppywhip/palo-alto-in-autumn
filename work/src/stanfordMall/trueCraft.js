import {M,rng,tint,ceil} from '../palette.js'
import {chrome,milk,wall} from './shopfront.js'
const pearl=0xf3eee4
// Strips are assembled at differing lengths, as on the white-oak sign.
export function lumber(q,x,X,y,h,z,l,c=0xc59464,step=.185){
 wall(q,x,X,y,h,tint(c,l?.746:1),M.PLANK,.129,z-.016)
 if(!l)return
 const R=rng(q.x*2.831+q.z*7.131+z),n=ceil(h/step)
 for(let i=0;i<n;i++){
  let v=x,a=y+(i+.5)*h/n
  while(v<X-.01){
   let next=v+(l===2?R.b(1.427,3.981):X-x)
   if(next>=X-.474)next=X
   q.box((v+next)*.5,a,z-.007,next-v-.007,h/n-.005,.023,tint(c,R.b(.882,1.121)),M.PLANK,1)
   v=next
  }
 }
}
export function setting(f,z,y,l,occupied){
 const q=f.sub(0,z,0,y)
 q.pipe([-.17,.063,-.018],[.152,.058,-.028],.038,milk,M.FABRIC,.043,7)
 if(occupied){
  q.pole(0,0,.013,.034,.118,pearl,M.LIMESTONE,.155,l===2?11:6)
  q.pole(0,0,.044,.023,.127,0xb39f42,M.MATTE,.127,8)
  if(l===2){
   const P=rng(f.x+f.z)
   for(let j=0;j<7;j++)q.ball(P.b(-.067,.067),P.b(.055,.084),P.b(-.07,.086),.036,P.pick([0xabc351,0x4d6b37,0xc4833a,0xcc4531]),M.PLA,.023,.039,5)
   q.pipe([.157,.032,-.101],[.163,.029,.107],.009,chrome,M.CHROME,.009,5,false)
  }
 }
}
