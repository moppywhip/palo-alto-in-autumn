import {M,pi,rng,TAU} from '../palette.js'
import {diningSeat} from '../benches.js'
import {bistro,terrace,chair} from '../stanfordMall/table.js'
import {install,block} from './structures.js'
import {sides} from './promenade.js'

export const oak=0xa36840,coal=0x342929,ash=0xb59c75,porcelain=0xe3dccd
export function tray(p,l,c=porcelain,r=.143){
 const n=l===2?15:9
 p.pole(0,0,.001,.021,r*.636,c,M.GLAZE,r,n)
 p.pole(0,0,.022,.005,r*.974,c,M.GLAZE,r*.996,n)
 p.pole(0,0,.024,.005,r*.924,0xf1ecde,M.GLAZE,r*.921,n)
}
export function chopsticks(p,c=ash){
 for(let x of [.128,.146])p.pipe([x,.032,-.128],[x,.032,.083],.005,c,M.MAPLE,.0036,5)
 p.box(.136,.015,.061,.054,.028,.019,0x393738,M.GLAZE)
}
export function tumbler(p,x,z,c=0xab8d58){
 p.pole(x,z,0,.094,.031,c,M.GLAZE,.039,9)
 p.pole(x,z,.09,.014,.042,0xb8bbb0,M.CHROME,.044,9)
 p.pole(x,z,.103,.005,.039,0x775b34,M.GLAZE,.04,8)
}
export function tableBlock(plan,u,f,w,d,r=.016,movable=false){
 block(plan,f,w,d,r)
 const {q}=u,dx=f.x-q.x,dz=f.z-q.z
 const x=dx*q.u+dz*q.v,z=dz*q.u-dx*q.v,a=f.a-q.a
 ;(plan.tables??=[]).push({u,x,z,a,w,d,movable})
}
export function meals(plan,u,settings,options){
 const {style=bistro,wood=oak,surface=M.MAPLE,dish,height=.763,seatColor=0xb69778,place=chair}=options
 for(let [x,z,a,w,guests=[],side=0,round=false,skip=0]of settings){
  const q=u.q.sub(x,z,a),n=w>.954?2:1,d=.734,gap=.695
  tableBlock(plan,u,q,w,round?w:d,.016,true)
  const root=rng(q.x*.437+q.z*25.349)
  const row=[]
  for(let s of sides)for(let j=0;j<n;j++){
   if(s===skip)continue
   const k=(s===1?n:0)+j,t=(j-(n-1)*.5)*w/n
   const f=q.sub(t,s*gap,s===1?pi:0),visitor=guests[k]
   if(side!==s){
    tableBlock(plan,u,f.sub(0,-.02),.465,.487,.023,true)
    if(visitor)plan.seat(f,visitor)
    else{
     const out=n===1?(s===1?1:-1):(s===1?1:-1)*(j===0?-1:1)
     plan.nav.push(g=>diningSeat(g,f,u.name,out,.465))
    }
   }else if(visitor)plan.seat(f,visitor)
   row.push([t,s,visitor||0,root()*156])
  }
  install(plan,q,(p,_,l)=>{
   const base=style===terrace?0x5c483a:coal
   if(round)p.pole(0,0,height-.055,.055,w*.5,wood,surface,w*.5,l?24:12)
   else p.box(0,height-.029,0,w,.058,d,wood,surface)
   for(let j=0;j<n;j++){
    const X=(j-.5*(n-1))*w*.405
    p.pole(X,0,.004,.034,.223,base,M.METAL,.218,l?10:6)
    p.pole(X,0,.034,height-.082,.044,base,M.METAL,.043,6)
   }
   for(let [t,s,visitor,k]of row){
    const f=p.sub(t,s*gap,s===1?pi:0)
    if(side!==s)place(f,l,style,seatColor)
    if(l)dish(f.sub(0,gap-.186,0,height+.002),l,visitor,k)
   }
  },null,1.486)
 }
}
export function lampBasket(q,l,r,base,H,wire=ash){
 q.pole(0,0,base+.341,H-base-.348,.013,wire,M.METAL,.013,6)
 q.pole(0,0,base+.496,.124,.064,wire,M.METAL,.065,8)
 q.ball(0,base+.213,0,.311*r,0xffe8b6,M.GLOW,.112,.311*r,8)
 const n=l===2?17:l?11:6
 for(let i=0;i<n;i++){
  const t=q.sub(0,0,TAU*i/n)
  let a=[.113,base-.051,0]
  for(let [x,y]of [[.813*r,.001],[r,.129],[.915*r,.277],[r*.446,.446],[.045,.509]]){
   let b=[x,base+y,0]
   t.pipe(a,b,.011,wire,M.METAL,.011,4,false);a=b
  }
 }
}
export function pendants(plan,u,rows,base,H,r=.245,wire){
 for(let [x,z]of rows)install(plan,u.q.sub(x,z),(f,_,l)=>lampBasket(f,l,r,base,H,wire),0,r+.622)
}
