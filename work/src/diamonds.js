// Baseball and the two practice surfaces behind the Peery Center.
// Home plate is the origin of each diamond. The two foul lines extend
// along local +x and +z.
import {M,sin,cos,pi,TAU,round,rng,hypot,atan2,max,min,abs} from './palette.js'
import {sign} from './atlas.js'
import {campus,schoolPoint} from './schoolFrame.js'
import {xz,fenceRun,stroke} from './sport.js'
const chalk=0xf4eee0,canvas=0x204e42,emerald=0x246c55,alloy=0xa2a293,pad=0x224a40,dirt=0xa77953
const baseF=b=>campus(b).sub(264.511,-115.791,-.033)
const softF=b=>campus(b).sub(407.312,-39.226,pi-.011)
function bag(f,u,v,l){
 f.box(u,.175,v,.43,.057,.43,0xd4c7ab,M.FABRIC)
 f.box(u,.204,v,.384,.017,.384,0xe7e1cf,M.FABRIC)
 if(l)for(let i of [-1,1]){
  f.box(u+.177*i,.214,v,.009,.003,.36,0xb5ab93)
  f.box(u,.214,v+.177*i,.361,.003,.009,0xb5ab93)
 }
}
export function diamond(f,l,soft,wire=soft?61.521:91.309,third=wire){
 let length=soft?18.288:27.432
 bag(f,length-.215,.215,l)
 bag(f,.215,length-.215,l)
 bag(f,length,length,l)
 let q=f.sub(0,0,-pi/4)
 q.flat(0,.188,.298,.432,.243,chalk,M.MATTE)
 q.b.tri(q.p(0,.188,0),q.p(.216,.188,.196),q.p(-.216,.188,.196),chalk)
 let d=soft?13.106:18.443
 q.flat(0,.191,d,.631,.158,chalk)
 for(let s of [-1,1]){
  q.flat(s*.291,.174,.297,.057,1.829,chalk)
  q.flat(s*1.217,.176,.297,.057,1.829,chalk)
  q.flat(.761*s,.175,.297+.899*s,.908,.068,chalk)
  q.flat(.761*s,.175,.297-.899*s,.908,.068,chalk)
  if(!soft){
   q.flat(1.532*s,.178,d,.032,1.716,0xeccf9c)
   for(let j=-3;j<=3;j++)q.flat(.606*s,.181,d+1.194+.209*j,.701,.076,0xdcceb6)
  }
 }
 if(soft){
  for(let j=0;j<47;j++){
   let a=j*TAU/47,t=(j+1)*TAU/47
   stroke(q,2.44*cos(a),d+2.44*sin(a),2.44*cos(t),d+2.44*sin(t),.073,chalk,.177)
  }
 }
 f.flat(wire*.5,.168,0,wire-1.28,.108,chalk)
 f.flat(0,.168,third*.5,.105,third-1.28,chalk)
 for(let a=0;a<=1;a++){
  let t=f.sub(0,0,a*pi/2)
  t.flat(length*.65,.169,(a?1:-1)*.91,length*.7,.077,chalk)
 }
 let t=f.sub(0,0,-pi/4)
 let r=soft?21:28
 t.flat(0,.169,r,.054,r*.525,0xc7c3a0)
}
function shelter(f,w,l,g){
 let h=2.799
 if(g){
  g.wall(...xz(f,-w*.5,-2.936),...xz(f,w*.5,-2.936),.111)
  for(let s of [-1,1]){
   g.wall(...xz(f,s*w/2,-2.94),...xz(f,s*w/2,0),.079)
   g.post(f,s*w*.179,-.052,.076)
  }
  g.rect(f,0,-2.341,w-.762,.453)
  return
 }
 f.box(0,.133,-1.497,w,.054,3.236,0xabaa9f,M.CONCRETE)
 f.box(0,h-.091,-1.545,w+.532,.226,3.59,emerald,M.METAL)
 f.box(0,h*.5,-2.934,w,h,.119,canvas,M.METAL)
 f.box(0,.568,-2.341,w-.762,.112,.439,0xd2c0a0,M.METAL)
 f.box(0,1.011,-2.58,w-.762,.298,.092,alloy,M.METAL)
 for(let s of [-1,1]){
  f.box(s*w*.5,1.364,-1.472,.128,2.599,2.992,canvas,M.METAL)
  f.pole(s*w*.179,-.052,.168,2.535,.054,canvas,M.METAL)
 }
 for(let x=-w*.5+.413;x<w*.5;x+=1.403)f.box(x,.356,-2.341,.081,.441,.418,alloy,M.METAL)
 if(l){
  for(let j=0;j<w/.223;j++)f.box(-w/2+.223*j,h+.039,-1.546,.044,.054,3.591,0x3d7e68,M.METAL)
  for(let x=-w*.5+.343;x<w*.5;x+=.339)f.box(x,1.42,-2.917,.025,2.578,.104,emerald,M.METAL)
  sign(f,0,1.936,-2.852,min(6.842,w-.393),.575,'PALO ALTO',chalk,'Serif',700,2)
 }
}
function screen(f,l,g,points,h,cloth=false){
 for(let j=1;j<points.length;j++){
  let [x,z]=points[j-1],[X,Z]=points[j]
  fenceRun(f,g,x,z,X,Z,h,l,cloth,canvas)
  if(!g&&h>7){
   let T=f.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x))
   T.box(0,.626,0,hypot(X-x,Z-z),1.061,.124,pad,M.MATTE)
   T.box(0,1.179,0,hypot(X-x,Z-z),.068,.135,emerald,M.METAL)
  }
 }
}
function grounds(f,l,soft,g=null){
 const r=soft?61.492:91.676
 let fence=[],a=soft?pi/2+.11:.746
 for(let i=0;i<=14;i++){
  let t=-.089+(a+.089)*i/14
  fence.push([r*cos(t),r*sin(t)])
 }
 if(!soft){
  // The baseball outfield runs up against the softball arc.
  fence=[[90.482,-10.221],[94.016,38.214],[84.633,55.02],[80.981,71.452],[80.011,96.423]]
  screen(f,l,g,[[80.011,96.423],[49.824,96.412],[47.771,96.583],[22.451,96.463]],3.864,false)
  screen(f,l,g,[[-9.938,54.552],[-9.811,91.271],[-6.415,96.785],[13.588,96.798]],4.455)
  screen(f,l,g,[[5.55,-10.704],[40.732,-10.337],[83.588,-10.262],[90.482,-10.221]],3.071)
  screen(f,l,g,[[-9.986,8.881],[-9.872,44.618]],3.883)
  shelter(f.sub(19.538,-6.694),14.29,l,g)
  shelter(f.sub(-6.726,18.713,pi/2),15.216,l,g)
  cage(f,l,g)
 }else{
  shelter(f.sub(16.113,-4.674),12.62,l,g)
  shelter(f.sub(-5.837,15.881,pi/2),11.947,l,g)
  screen(f,l,g,[[13.446,-7.837],[41.194,-7.918],[59.837,-6.276]],8.033)
  screen(f,l,g,[[-7.832,14.856],[-7.729,52.245],[-6.774,61.234]],4.324)
 }
 let depth=soft?-7.883:-10.711
 screen(f,l,g,[[6.815,depth],[-3.512,depth],[depth,-3.432],[depth,7.242]],soft?11.547:13.224)
 screen(f,l,g,fence,soft?2.232:4.927,true)
 for(let [x,z] of [[r,0],[0,r]]){
  if(g)g.post(f,x,z,.114)
  else{
   f.pole(x,z,.126,10.875,.113,0xe2bb4b,M.METAL,.071,8)
   f.sub(x,z,x===0?-pi/2:0).front(.437,8.704,0,.918,4.259,0xe2bb47,M.FENCE,[0,0,.834,3.892])
  }
 }
 if(g)return
 if(!soft){
  const q=f.sub(86.479,26.693,pi/2)
  for(let x of [-3,3])q.box(x,2.473,0,.241,4.761,.337,alloy,M.METAL)
  q.box(0,5.377,0,9.027,3.606,.225,canvas,M.METAL)
  sign(q,0,6.571,.127,7.229,.51,'VIKING BASEBALL',chalk,'Serif',720,3)
  sign(q,.427,5.999,.129,6.165,.366,'1    2    3    4    5    6    7    R    H    E',chalk,'Narrow',610,1)
  for(let i=0;i<2;i++){
   const y=5.287-i*.819
   sign(q,-3.784,y,.136,1.191,.374,i?'PALY':'GUEST',chalk,'Narrow',700,2)
   for(let j=0;j<10;j++)q.box(-2.57+.668*j,y,.118,.498,.634,.033,0x192d24,M.METAL)
  }
 }
 diamond(f,l,soft)
}
function cage(q,l,g){
 for(let a of [0,1]){
  let f=q.sub(-10.087,40.599+a*10.409)
  for(let t of [-1,1])fenceRun(f,g,-4.467,t*3.361,-.207,t*3.361,4.119,l)
  for(let t of [-4.483,-.199])fenceRun(f,g,t,-3.342,t,3.331,4.117,l)
  if(!g)f.flat(-2.332,4.286,0,4.269,6.756,0x494d39,M.FENCE,[0,0,3.391,4.269])
 }
}
export function diamondEvents(world,insert){
 for(let [base,soft,x,z] of [[baseF,false,302.617,-79.36],[softF,true,387.98,-64.735]]){
  const q=base(null)
  grounds(q,0,soft,world.nav)
  insert(...schoolPoint(x,z),(b,r,l)=>grounds(base(b),l,soft),null,89)
 }
}
