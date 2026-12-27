// Original device lettering and painted bands. No route uses a photograph
// on the vehicle. The same signs read from the curb and from the loop.
import {M,pi,cos,sin,clamp,mix,max,min,round} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
export const blue=0x125798,deep=0x174379,cardinal=0x952a3d,red=0xc73d35,
 ivory=0xe5e5df,powder=0xa9cddb,silver=0xbac0c2,ink=0x1c2328,grey=0x68717a
export const body=58,glass=59
// The display uses punched dark cells between strokes, so letters resolve
// into diodes from the sidewalk but remain readable at a distance.
export function display(q,x,y,z,w,h,label,l){
 q.front(x,y,z,w,h,0x111911,M.MATTE)
 if(!l)return
 const uv=pic('PATC diode '+label,384,58,(c,W,H)=>{
  c.fillStyle='#141810';c.fillRect(0,0,W,H)
  textFit(c,label,W/2,H/2,W-9,H*.895,'Narrow',783,'#fdb546',2)
  c.fillStyle='#261d13'
  for(let i=0;i<H;i+=5)c.fillRect(0,i,W,.911)
  for(let i=0;i<W;i+=5)c.fillRect(i,0,.878,H)
 })
 sign(q,x,y,z+.004,w-.038,h-.032,uv,0xfff4e6,'Narrow',710,1,true)
}
export function access(f,x,y,z,size){
 if(size<=0)return
 f.front(x,y,z,size,size,blue,body)
 const q=f.sub(x,z+.002,0,y)
 q.disk(0,.312*size,0,size*.084,size*.084,ivory,M.MATTE,8)
 q.ring(-size*.094,-size*.117,0,size*.191,size*.191,size*.047,ivory,M.MATTE,11,.78,5.92)
 q.front(.023*size,.102*size,.001,.05*size,.266*size,ivory)
 q.front(.101*size,0,.001,.198*size,.041*size,ivory)
 q.front(.202*size,-.085*size,.001,.051*size,.177*size,ivory)
}
function ribbon(q,x,X,z,n,y,Y,c,l){
 const point=(i,h)=>q.p(mix(x,X,i/n),h(i/n),z)
 for(let i=0;i<n;i++)q.b.quad(point(i,y),point(i+1,y),point(i+1,Y),point(i,Y),c,body)
}
export function livery(f,s,o,l){
 const {len,rapid,sam,card}=o,W=len*.5-.754
 const span=l?19:9
 const t=v=>s<0?v:1-v
 if(rapid){
  ribbon(f,-W,W,.061,span,v=>1.063,v=>1.174+.161*sin(t(v)*pi),blue)
  ribbon(f,-W,W,.066,span,v=>1.049,v=>1.107+.061*sin(t(v)*pi),ivory)
  const y=v=>3.018-.342*sin(min(1,t(v)*1.128)*pi)
  ribbon(f,-W,W,.012,span,y,v=>3.084,grey)
  ribbon(f,-W,W,.015,span,v=>2.55+.036*sin(t(v)*pi),y,ivory)
  ribbon(f,-W,W,.018,span,v=>y(v)+.048*sin(pi*t(v)),v=>3.052,blue)
  if(l){
   const a=-s*2.802,b=-s*6.559
   const lo=min(a,b),hi=max(a,b)
   const arc=v=>1.302+.924*sin(2.245*t(v))
   ribbon(f,lo,hi,.076,13,arc,v=>arc(v)+.162*(1-t(v))+.011,ivory)
   const uv=pic('PATC Rapid coach',440,67,(ctx,w,h)=>{
    ctx.save()
    ctx.transform(1,0,-.228,1,10,0)
    textFit(ctx,'VTA',74,h/2,120,51,'Sans',686,'#edf3fa',0)
    textFit(ctx,'RAPID',284,h/2,281,64,'Narrow',770,'#f4f4e8',2)
    ctx.restore()
   })
   sign(f,-s*4.932,1.576,.077,2.923,.467,uv)
   sign(f,s*6.542,1.637,.079,1.236,.365,'VTA',ivory,'Sans',733,3)
   sign(f,s*6.442,2.899,.044,.672,.146,'vta.org',ivory,'Sans',655,2)
  }
 }else if(sam){
  ribbon(f,-W,W,.053,span,v=>1.049,v=>1.133+.004*sin(pi*t(v)),ivory)
  ribbon(f,-W,W,.062,span,v=>1.133,v=>1.212+.118*sin(pi*t(v)),red)
  ribbon(f,-W,W,.013,span,v=>2.769+.136*t(v),v=>2.97+.132*t(v),red)
  if(l){
   sign(f,-s*4.696,1.596,.068,2.933,.427,'samTrans',ivory,'Sans',703,-1)
   sign(f,s*6.304,1.563,.071,1.665,.337,'samTrans',ivory,'Sans',703,-1)
  }
 }else if(card){
  for(let [a,b] of o.cabin&&s<0?[[-W,-2.016],[-.932,3.852]]:[[-W,W]]){
   f.front((a+b)*.5,1.084,.013,b-a,.055,cardinal,body)
   f.front((a+b)*.5,1.132,.015,b-a,.027,0xd7bd89,body)
  }
  if(l){
   sign(f,-s*.865,.831,.054,2.137,.325,'Marguerite',cardinal,'Fraunces',714,1)
   sign(f,-s*.864,.568,.055,1.867,.151,'FREE SHUTTLE',cardinal,'Sans',702,3)
   sign(f,s*3.998,2.808,.041,1.395,.24,'Stanford',cardinal,'Fraunces',726,1)
  }
 }else{
  ribbon(f,-W,W,.049,span,v=>1.077,v=>1.12+.217*sin(pi*t(v)),powder)
  ribbon(f,-W,W,.054,span,v=>1.038,v=>1.102+.121*sin(pi*t(v)),blue)
  ribbon(f,-W,W,.014,span,v=>2.621,v=>2.839+.158*sin(pi*t(v)),powder)
  if(l){
   sign(f,-s*1.21,.749,.066,1.945,.358,'VTA',blue,'Sans',769,4)
   sign(f,s*4.341,2.869,.036,.668,.124,'vta.org',deep,'Sans',712,2)
  }
 }
}

