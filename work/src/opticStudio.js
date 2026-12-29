// Artwork for the luminous cabinets at 270. Render the glasses on the
// cast themselves. Develop the print against white or in low-key blue.
import {pic,textFit} from './atlas.js'
import {portrait} from './album.js'
import {max,clamp,rng,sin,cos,pi} from './palette.js'
export function sight(n=0){
 return pic('eyes270/'+n,n?224:436,n?354:410,(p,W,H)=>{
  const r=rng(70243+n),w=W*2,h=H*2,high=!n,low=n===1
  const base=p.canvas,canvas=base.ownerDocument?base.ownerDocument.createElement('canvas'):new base.constructor(w,h)
  canvas.width=w;canvas.height=h
  const q=canvas.getContext('2d'),image=q.createImageData(w,h),d=image.data
  const data=new Float32Array(w*h),Z=new Float32Array(w*h).fill(-2)
  for(let j=0;j<h;j++)for(let k=0;k<w;k++){
   const u=k/w-.55,v=j/h-.415
   data[j*w+k]=high?226-27*(u*u+v*v):low?41-32*(u*u+v*v):145+94*u+34*v
  }
  const angle=[.306,-.167,-.386][n],zoom=[2.383,4.361,4.038][n]
  portrait(data,Z,w,h,w*[.549,.477,.395][n],h*[.411,.355,.372][n],angle,w*zoom,[29,26,25][n],r)
  for(let j=0;j<h;j++)for(let k=0;k<w;k++){
   const idx=j*w+k,u=idx*4,y=j/h
   const g=clamp((high?data[idx]*1.128+14:low?data[idx]*1.138-8:data[idx]*1.223)+r.b(-4,4),0,255)
   const v=high?max(0,(y-.596)*3.96):max(0,(y-.614)*3.436)
   const x=clamp(v,0,1),value=g*(1-x)+x*(high?249:17)
   d[u]=value*(low?.876:1.014);d[u+1]=value;d[u+2]=value*(low?1.098:high?.997:.923)
   d[u+3]=255
  }
  q.putImageData(image,0,0)
  p.drawImage(canvas,0,0,W,H)
  const ink=n?'#fcfafa':'#292529'
  textFit(p,'LENSCRAFTERS',W*.5,H*.079,W*(n?.776:.391),H*.046,'Sans',570,ink,4)
  textFit(p,'YOUR EYES FIRST',W*.5,H*.922,W*(n?.811:.784),H*(n?.044:.066),'Serif',435,ink,2)
 })
}
// Tall L and C, short capitals with aligned baselines.
export const opticsLogo=()=>pic('lens270',488,78,(p,w,h)=>{
 const t='LENSCRAFTERS',scale=i=>i===0||i===4?1.375:1
 const face=i=>(p.font='500 '+(scale(i)*64)+'px Sans')
 let width=-4
 for(let k=0;k<t.length;k++){face(k);width+=4+p.measureText(t[k]).width}
 p.save()
 p.scale(w/(width+2),1)
 p.fillStyle='#ffffff';p.textBaseline='alphabetic';p.textAlign='left'
 let x=1
 for(let k=0;k<t.length;k++){
  face(k)
  p.fillText(t[k],x,h-7)
  x+=4+p.measureText(t[k]).width
 }
 p.restore()
})
export const oakley=()=>pic('270-Oakley',333,133,(p,w,h)=>{
 p.beginPath()
 for(let ring=0;ring<2;ring++){
  const x=ring?.212:.301,y=ring?.157:.206
  for(let j=0;j<64;j++){
   const t=pi*2*j/64*(ring?-1:1),u=w*(.5+x*cos(t)),v=h*(.295+y*sin(t))
   if(!j)p.moveTo(u,v);else p.lineTo(u,v)
  }
  p.closePath()
 }
 p.fillStyle='#fff';p.fill()
 textFit(p,'OAKLEY',w*.5,h*.76,w*.933,h*.278,'Sans',810,'#fff',11)
})

// Closeup of folded acetate frames. The curved cat-eye, rivets, temples
// behind the lenses and the two catches in the corner are drawn in depth
// order. The September entrance has a pink product light box.
export function eyewear(n){
 return pic('frame-art/270/'+n,278,440,(p,w,h)=>{
  const wash=p.createLinearGradient(0,0,w,h)
  wash.addColorStop(0,n?'#c89ec4':'#bbcdd2')
  wash.addColorStop(.58,n?'#ffdef1':'#f2e8d9')
  wash.addColorStop(1,n?'#e8eff1':'#e1cbaf')
  p.fillStyle=wash;p.fillRect(0,0,w,h)
  const dark=n?'#351e2f':'#382819'
  textFit(p,'LENSCRAFTERS',.5*w,.091*h,.71*w,.041*h,'Sans',633,dark,2)
  p.save()
  p.translate(w*.544,h*.465)
  p.transform(.792,n?-.484:.388,.206,.978,0,0)
  const shape=(a,b,c,d,colour,width)=>{
   p.strokeStyle=colour;p.lineWidth=width;p.beginPath();p.moveTo(a,b)
   p.bezierCurveTo(a*.31+c*.69,b-3,c+12,d+21,c,d);p.stroke()
  }
  for(let s of [-1,1]){
   shape(s*136,-35,-s*105,-77,dark,10)
   shape(s*134,-37,-s*105,-78,'#c0997a',1.7)
   shape(s*136,-35,-s*99,-26,dark,8)
   shape(s*130,-34,-s*97,-25,'#bc8a6e',1.5)
  }
  const rim=(i,s)=>{
   const g=p.createLinearGradient(0,-46,0,54)
   g.addColorStop(0,n?'#332736':'#251916')
   g.addColorStop(.53,n?'#67405a':'#574329')
   g.addColorStop(1,n?'#ae6e82':'#9d8056')
   const lens=p.createLinearGradient(24,-54,38,59)
   lens.addColorStop(0,n?'rgba(129,77,117,.25)':'#292824')
   lens.addColorStop(.331,n?'rgba(246,241,242,.61)':'#636361')
   lens.addColorStop(.356,n?'rgba(195,155,193,.35)':'#433f40')
   lens.addColorStop(1,n?'rgba(242,208,227,.34)':'#77594a')
   p.save();p.scale(s,1)
   p.lineJoin='round'
   p.beginPath();p.moveTo(14,-22)
   p.bezierCurveTo(35,-45,79,-37,140,n?-52:-37)
   p.bezierCurveTo(135,-19,126,47,87,48)
   p.bezierCurveTo(47,52,26,48,15,14)
   p.bezierCurveTo(12,4,4,-15,14,-22);p.closePath()
   p.fillStyle=i===1?lens:'rgba(0,0,0,0)';p.fill()
   p.strokeStyle=i?g:dark;p.lineWidth=n?10:8;p.stroke()
   p.strokeStyle='#cca287';p.lineWidth=1.3;p.stroke()
   p.fillStyle='#e4d8c9'
   for(let j=0;j<2;j++){p.beginPath();p.arc(127-6*j,n?-38:-29,1.97,0,2*pi);p.fill()}
   if(i&&s===1){
    p.strokeStyle='rgba(255,255,255,.48)';p.lineWidth=2
    p.beginPath();p.moveTo(21,-10);p.quadraticCurveTo(22,-26,41,-25);p.stroke()
   }
   p.restore()
  }
  for(let i=0;i<=1;i++){
   p.translate(2,4)
   for(let s of [-1,1])rim(i,s)
   p.strokeStyle=dark;p.lineWidth=8
   p.beginPath();p.moveTo(-13,-9);p.quadraticCurveTo(0,-17,13,-9);p.stroke()
  }
  p.restore()
  textFit(p,'YOUR EYES FIRST',w*.5,h*.881,w*.746,h*.046,'Serif',542,dark,1)
 })
}
export function cabinet(){
 return pic('frame-deck270',95,76,(p,w,h)=>{
  const g=p.createRadialGradient(w*.56,h*.631,9,w*.459,h*.561,75)
  g.addColorStop(0,'#e1d6c6');g.addColorStop(.63,'#c3b8aa');g.addColorStop(1,'#857c79')
  p.fillStyle=g;p.fillRect(0,0,w,h)
  const d=p.createLinearGradient(0,0,0,h)
  d.addColorStop(0,'rgba(32,16,5,.46)');d.addColorStop(.21,'rgba(52,33,8,.015)')
  d.addColorStop(.83,'rgba(45,15,2,.01)');d.addColorStop(1,'rgba(66,50,23,.37)')
  p.fillStyle=d;p.fillRect(0,0,w,h)
  p.strokeStyle='rgba(253,252,244,.47)';p.lineWidth=1;p.beginPath()
  p.moveTo(2,3);p.lineTo(2,h-2);p.lineTo(w-2,h-2);p.stroke()
 })
}
