// Cast-iron hydrants shared by street dressing and surveyed corners.
import {pi,M,cos,sin} from './palette.js'

export function hydrant(f,l,variant){
 const red=variant===9
 const paint=red?0xc25336:0xf3b122,edge=red?0xde7e4b:0xffca31,steel=red?0x8a4b3a:0xa68131
 f.pole(0,0,0,.662,.145,paint,M.METAL,.138,l===2?15:8)
 for(const [y,w,k,c,caps] of [[.036,.178,.069,steel],[.105,.16,.022,edge,'end'],[.614,.168,.049,steel],[.67,.164,.023,paint]]){
  f.pole(0,0,y,k,w,c,M.METAL,w,13,caps)
 }
 f.ball(0,.676,0,.149,edge,M.METAL,.126,.149,l===2?12:7)
 f.pole(0,0,.793,.052,.042,steel,M.METAL,.042,5)
 for(let a of [-1,0,1]){
  const q=f.sub(0,0,pi/2*a),w=a?.069:.105,h=a?.54:.391
  q.pipe([0,h,.051],[0,h,.206],w,paint,M.METAL,w,10)
  q.pipe([0,h,.187],[0,h,.234],w+.017,steel,M.METAL,w+.014,10)
  q.pipe([0,h,.214],[0,h,.26],w+.003,edge,M.METAL,w*.72,10)
  q.pipe([0,h,.247],[0,h,.293],.032,steel,M.METAL,.031,5)
 }
 if(l===2){
  for(let j=0;j<8;j++)f.pole(.144*cos(j*pi/4),.144*sin(j*pi/4),.666,.026,.014,edge,M.METAL,.014,5)
  for(let j=0;j<11;j++){
   let u=j/10
   const p=t=>[.263*(1-t),.517-.193*t-.145*sin(t*pi),t*.267]
   f.pipe(p(u),p(u+.07),.011,steel,M.METAL,.008,4)
  }
 }
}
