// Diagnostic drawings only. These run on the CPU without staging Metal
// assets and are never copied into the game or used as replacement meshes.
import {createCanvas} from '@napi-rs/canvas'

const {max,min,ceil,floor,round,hypot}=Math
const ink='#183938',muted='#526965',orange='#b84d29',blue='#136580',paper='#fcfbf5'
const color=(ctx,c)=>{ctx.fillStyle=c;ctx.strokeStyle=c}
function text(ctx,s,x,y,size=18,c=ink,weight=500,align='left'){
 ctx.font=weight+' '+size+'px "Helvetica Neue", sans-serif'
 ctx.textAlign=align;color(ctx,c)
 ctx.fillText(s,x,y)
}
function line(ctx,c,width,points,fill=null){
 ctx.beginPath()
 for(const p of points)ctx.lineTo(...p)
 if(fill){ctx.closePath();color(ctx,fill);ctx.fill()}
 if(width){color(ctx,c);ctx.lineWidth=width;ctx.stroke()}
}
const fill=(ctx,c,x,y,w,h)=>{color(ctx,c);ctx.fillRect(x,y,w,h)}

// Project the same triangles onto elevation drawings and survey pixels.
// A pixel centre at an integer grid position is sampled exactly once.
export function depths(b,points,W,H,pixels=null,angle=0){
 const depth=new Float32Array(W*H).fill(-Infinity)
 for(let j=0;j<b.ii;j+=3){
  const i=b.i[j],[x,y,z]=points[i],[a,d,h]=points[b.i[j+1]],[e,k,l]=points[b.i[j+2]]
  const ax=a-x,ay=d-y,bx=e-x,by=k-y,det=ax*by-ay*bx
  if(Math.abs(det)<1e-5)continue
  const light=pixels ? .74+.23*(b.n[4*i+1]/126)+.08*(b.n[4*i]*Math.cos(angle)+b.n[4*i+2]*Math.sin(angle))/126:0
  const A=max(0,ceil(min(a,x,e))),B=min(W-1,floor(max(a,x,e)))
  const C=max(0,ceil(min(y,d,k))),D=min(H-1,floor(max(y,d,k)))
  for(let v=C;v<=D;v++)for(let u=A;u<=B;u++){
   const p=((u-x)*by-(v-y)*bx)/det,q=((v-y)*ax-(u-x)*ay)/det
   if(p<0||q<0||p+q>1)continue
   const t=u+v*W,w=z+p*(h-z)+q*(l-z)
   if(depth[t]>=w)continue
   depth[t]=w
   if(!pixels)continue
   for(let c=0;c<3;c++)pixels[t*4+c]=light*b.c[i*4+c]
   pixels[4*t+3]=255
  }
 }
 return depth
}

// Orthographic projection of the near mesh. A small depth buffer keeps
// returns, trim and roof breaks in the correct order even under an eave.
function elevation(ctx,{report:r,f,mesh:b}){
 const W=1300,H=530,target=createCanvas(W,H),g=target.getContext('2d')
 const img=g.createImageData(W,H)
 const xs=r.outline.map(p=>p[0]),mid=(min(...xs)+max(...xs))/2
 const scale=min(W/(max(...xs)-min(...xs)+2.65),H/(r.apex+1.3))
 const points=[]
 for(let i=0;i<b.vi;i++){
  const [x,z]=f.local(b.v[5*i],b.v[5*i+2])
  points.push([W/2+(x-mid)*scale,H-b.v[5*i+1]*scale,z])
 }
 depths(b,points,W,H,img.data,f.angle)
 g.putImageData(img,0,0)
 for(let y=0,step=max(1,ceil(50/scale));y<=r.apex+.1;y+=step){
  const h=470-scale*y/2
  line(ctx,'#dbe1d9',1,[[812,h],[1488,h]])
  text(ctx,y+' m',803,h+5,14,muted,500,'right')
 }
 ctx.drawImage(target,828,205,W/2,H/2)
}

function site(ctx,world,{report:r,f}){
 const x0=48,y0=165,size=650,[left,top,right,bottom]=r.extent,scale=size/(right-left)
 const point=([x,z])=>[x0+(x-left)*scale,y0+(z-top)*scale]
 ctx.save()
 ctx.beginPath();ctx.rect(x0,y0,size,size);ctx.clip()
 // Query actual walking layers. Include cut tiles and local overrides.
 const n=325,colors=['#e8ecdb','#b0bcba','#fffdf6']
 for(let j=0;j<n;j++){
  let last=0,start=0
  for(let i=0;i<=n;i++){
   const k=i===n?-1:world.nav.skin(...f.world(left+(i+.5)*2/scale,top+(j+.5)*2/scale))
   if(k===last)continue
   fill(ctx,colors[last]||'#d4d6c6',x0+start*2,y0+j*2,(i-start)*2,2)
   start=i;last=k
  }
 }
 const grid=5*ceil((right-left)/48)
 for(let t=ceil(left/grid)*grid;t<right;t+=grid){
  line(ctx,'#66807146',1,[point([t,top]),point([t,bottom])])
 }
 for(let t=ceil(top/grid)*grid;t<bottom;t+=grid){
  line(ctx,'#66807146',1,[point([left,t]),point([right,t])])
 }
 for(const [id,p] of r.neighbors){
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
  if(max(...xs)<left||min(...xs)>right||min(...zs)>bottom||max(...zs)<top)continue
  line(ctx,'#b2a996',1.4,p.map(point),'#dcd7c9')
  const [a,b]=point([(max(...xs)+min(...xs))/2,(max(...zs)+min(...zs))/2])
  if(a>x0+22&&a<x0+size-22&&b>y0+14&&b<y0+size-5)text(ctx,id,a,b+4,14,'#635e50',600,'center')
 }
 for(const [,p] of r.driveways)line(ctx,'#fffdfa',max(1,2.6*scale),p.map(point))
 for(const [id,p] of r.aprons)line(ctx,id===r.id?blue:muted,1.5,p.map(point),'#f2f6ee')
 line(ctx,ink,2,r.outline.map(point),'#c8d7cc')
 for(const loops of r.roof)for(const ring of loops)line(ctx,'#60877c',1,ring.map(point),'#9bbdb15e')
 for(const [x,z,,radius,trunk] of r.trees){
  const [a,b]=point([x,z])
  for(const [d,c] of [[radius*scale,'#488a4b30'],[max(2,trunk*scale),'#426641']]){
   ctx.beginPath();ctx.arc(a,b,d,0,Math.PI*2);color(ctx,c);ctx.fill()
  }
 }
 for(const [name,view] of Object.entries(r.views)){
  const p=point(f.local(view[0],view[1])),a=view[2]-f.angle
  const at=t=>[p[0]+22*Math.cos(a+t),p[1]+22*Math.sin(a+t)]
  line(ctx,blue,1,[p,at(-.41),at(.41)],blue)
  text(ctx,name.toUpperCase(),p[0],p[1]+18,13,ink,700,'center')
 }
 line(ctx,orange,5,[point([-r.width/2,0]),point([r.width/2,0])])
 line(ctx,orange,1.5,[point([0,0]),point([0,r.path.at(-1)[0]])])
 ctx.restore()
 for(let t=ceil(left/grid)*grid;t<right;t+=grid)text(ctx,t,point([t,0])[0],839,14,muted,500,'center')
 for(let t=ceil(top/grid)*grid;t<bottom;t+=grid)text(ctx,t,38,point([0,t])[1]+4,14,muted,500,'right')
 text(ctx,'Local metres',48,887,18,ink,600)
 text(ctx,'Orange marks the front edge and the sampled line toward the street.',48,918,17,muted)
 text(ctx,'Blue marks camera positions. Green circles show tree crowns and trunks.',48,943,17,muted)
}

function profile(ctx,r){
 const end=r.path.at(-1)[0],scale=660/end,ht=max(1,ceil(max(...r.path.map(p=>p[1]))*2)*.5)
 const X=x=>818+x*scale,Y=y=>750-y*138/ht
 for(const y of [0,ht/2,ht]){
  line(ctx,'#dbe1d9',1,[[818,Y(y)],[1478,Y(y)]])
  text(ctx,y+' m',804,Y(y)+6,14,muted,500,'right')
 }
 for(let x=0;x<=end;x+=max(1,ceil(end/9)))text(ctx,x+' m',X(x),777,14,muted,500,'center')
 const pts=[]
 for(const [x,y,blocked] of r.path){
  if(blocked)fill(ctx,'#d7734b55',X(x),610,.1*scale+.3,140)
  pts.push([X(x),Y(y)])
 }
 line(ctx,blue,3,pts)
 text(ctx,'Walking height along the center line. Shading marks obstructions.',768,814,17,muted)
}

export function drawSheet(world,item){
 const c=createCanvas(1536,1084),ctx=c.getContext('2d'),r=item.report
 fill(ctx,paper,0,0,c.width,c.height)
 fill(ctx,ink,0,0,1536,95)
 text(ctx,'Building '+r.id,48,61,36,paper,700)
 text(ctx,r.streetCheck.label+'    /    '+r.source+'    /    Edge '+r.front+'    /    '+r.width.toFixed(2)+' m',1488,58,22,paper,500,'right')
 text(ctx,'Site plan',48,140,23,ink,700)
 text(ctx,'Front elevation',768,140,23,ink,700)
 text(ctx,'Near mesh in flat colors',1488,140,18,muted,500,'right')
 line(ctx,'#d3dacf',1,[[736,126],[736,948]])
 site(ctx,world,item)
 elevation(ctx,item)
 text(ctx,'Center line',768,550,23,ink,700)
 profile(ctx,r)
 line(ctx,'#d3dacf',1,[[768,847],[1488,847]])
 text(ctx,'Triangles    /    Far, middle and near',768,888,18,muted)
 text(ctx,r.counts.map(n=>n.toLocaleString('en-US')).join('     /     '),768,935,30,ink,600)
 const check=r.streetCheck
 fill(ctx,'#e4ebe6',0,965,c.width,119)
 text(ctx,'Visible',48,1010,20,ink,700)
 text(ctx,'To check',48,1048,20,orange,700)
 text(ctx,check.observed||'No comparison recorded for this elevation.',185,1010,20,ink)
 text(ctx,check.unknown||'Compare a dated street photo with the rendered front, returns and approach.',185,1048,20,ink)
 if(check.notes)text(ctx,check.notes,1488,1010,18,muted,500,'right')
 return c.toBuffer('image/png')
}
