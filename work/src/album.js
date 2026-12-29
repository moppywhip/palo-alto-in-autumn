// Photograph the game's own cast in their bind pose for small framed
// prints. All rasterisation happens while baking the sign sheets. It
// needs no photo files, network requests or runtime skinning work.
import {abs,clamp,min,max,sin,cos,floor,ceil,rng,smooth} from './palette.js'
import {person} from './person.js'
const subjects=[20,26,27,29,30,32,34,35,44,46,47,48,49,50,51,53,54,55,56,57,59,60,61,62,63]
export function portrait(data,depth,w,h,x0,y0,a,zoom,id,r){
 const b=person(id,2),N=b.n,C=b.c,V=b.v
 const X=new Float32Array(b.vi),Y=new Float32Array(b.vi),Z=new Float32Array(b.vi),L=new Float32Array(b.vi)
 const U=cos(a),S=sin(a),shirt=r.b(.19,.79)
 const pitch=r.b(-.059,.12),stiff=r.b(.003,.146)
 for(let i=0;i<b.vi;i++){
  const j=5*i,k=4*i,m=N[k+3]&255,joint=V[j+3]
  const x=V[j],y=V[j+1]-1.611,z=V[j+2]
  const side=U*z-S*x,dist=U*x+S*z
  X[i]=x0-(side-.011*y)*zoom;Y[i]=y0-(y-pitch*dist)*zoom
  Z[i]=dist+pitch*y
  // Omit arm props, bicycles and hands posed for a counter.
  if(joint===15||joint===8||joint===14)Z[i]=-10
  const nx=N[k]/126,ny=N[k+1]/126,nz=N[k+2]/126
  const dir=U*nx+S*nz,along=U*nz-S*nx
  const light=max(0,dir*.531+ny*.683+along*.486),rim=max(0,-dir*.42+ny*.336-along*.845)
  let base=.298*C[k]+.568*C[k+1]+.134*C[k+2]
  if(m===75)base*=shirt
  if(m===146){
   const d=Math.hypot(abs(z)*1000-(26+.04*C[k+3]),y*1000)
   base=d>5?198:d<2.4?15:61
  }
  const exposure=base*(.411+.765*light+.189*rim)+rim**4*54
  L[i]=exposure*(m===146?1:max(.34,C[k+3]/222))*(1-stiff*abs(side))
 }
 for(let k=0;k<b.ii;k+=3){
  const i=b.i[k],j=b.i[k+1],s=b.i[k+2]
  if(Z[i]<-1||Z[j]<-1||Z[s]<-1)continue
  const x=X[i],y=Y[i],xx=X[j],yy=Y[j],u=X[s],v=Y[s]
  const x1=max(0,ceil(min(x,xx,u))),x2=min(w-1,floor(max(x,xx,u)))
  const y1=max(0,ceil(min(y,yy,v))),y2=min(h-1,floor(max(y,yy,v)))
  if(x1>x2||y1>y2)continue
  const det=(xx-x)*(v-y)-(yy-y)*(u-x)
  if(abs(det)<1e-7)continue
  const m=1/det
  for(let t=y1;t<=y2;t++)for(let a=x1;a<=x2;a++){
   const e=((a-x)*(v-y)-(t-y)*(u-x))*m,c=((xx-x)*(t-y)-(yy-y)*(a-x))*m,d=1-e-c
   if(min(e,c,d)<0)continue
   const q=t*w+a,D=Z[i]*d+Z[j]*e+Z[s]*c
   if(D<depth[q])continue
   depth[q]=D;data[q]=L[i]*d+L[j]*e+L[s]*c
  }
 }
}
export function studioPrint(p,W,H,seed,count){
 const r=rng(24153+seed*1631),w=W*2,h=H*2
 const base=p.canvas
 const canvas=base.ownerDocument?base.ownerDocument.createElement('canvas'):new base.constructor(w,h)
 canvas.width=w;canvas.height=h
 const q=canvas.getContext('2d'),frame=q.createImageData(w,h),image=frame.data
 const data=new Float32Array(w*h),Z=new Float32Array(w*h).fill(-2),wash=r.b(84,175)
 for(let j=0;j<h;j++)for(let k=0;k<w;k++){
  const x=k/w,y=j/h
  data[j*w+k]=wash+37*sin(4*x+1.759*y)+22*sin(x*13+y)+r.b(-6,6)
 }
 const ids=subjects.slice(),step=w/(count+.26)
 for(let j=0;j<count;j++){
  const id=ids.splice(floor(r()*ids.length),1)[0]
  const x=.5*w+step*(j-(count-1)*.5)
  const y=count===1?.396*h:(.318+.11*(j%2)+r.b(-.03,.04))*h
  const shake=r.b(-.349,.217)-.247*(j-(count-1)*.5)
  const magnification=count===1?min(w,h)*r.b(1.68,2.15):step*r.b(2.45,3.229)
  portrait(data,Z,w,h,x,y,shake,magnification,id,r)
 }
 for(let j=0;j<h;j++)for(let k=0;k<w;k++){
  const i=j*w+k,v=(k/w-.5)**2+(j/h-.5)**2
  let sum=0
  for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++)
   sum+=data[clamp(j+dy,0,h-1)*w+clamp(k+dx,0,w-1)]
  const value=(sum/9*.672+data[i]*.328)*(1-smooth(.093,.591,v)*.752)
  const den=clamp((value-7)*1.08+r.b(-12,12),0,217)
  image[i*4]=den*1.044+32;image[i*4+1]=den*.934+22;image[i*4+2]=den*.762+16
  image[i*4+3]=255
 }
 q.putImageData(frame,0,0)
 p.drawImage(canvas,0,0,W,H)
}
