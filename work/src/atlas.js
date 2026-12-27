import {T} from './mesh.js'
import {hex,M} from './palette.js'
const size=6144
let canvas,pen,texture,x=4,y=4,line=0
const glyphs=new Map(),shelves=[]
export async function loadAssets(source){
 const tiles=new Uint8Array(512*512*4*48)
 const scratch=document.createElement('canvas')
 scratch.height=scratch.width=512
 const graphics=scratch.getContext('2d',{willReadFrequently:true})
 graphics.translate(0,512);graphics.scale(1,-1)
 const img=async data=>{
  let pic=new Image;pic.src='data:image/webp;base64,'+data;await pic.decode();return pic
 }
 await Promise.all(Object.entries(source).map(async ([i,d])=>{
  const pic=await img(d)
  graphics.clearRect(0,0,512,512)
  graphics.drawImage(pic,0,0,512,512)
  tiles.set(graphics.getImageData(0,0,512,512).data,i*512*512*4)
 }))
 const diffuse=new T.DataArrayTexture(tiles,512,512,48)
 diffuse.wrapS=diffuse.wrapT=T.RepeatWrapping
 diffuse.generateMipmaps=true;diffuse.minFilter=T.LinearMipmapLinearFilter;diffuse.magFilter=T.LinearFilter
 diffuse.anisotropy=4;diffuse.needsUpdate=true
 await Promise.all(['400 40px Blackletter','500 28px Fraunces','600 28px Sans','700 32px Narrow','400 64px Script'].map(v=>document.fonts.load(v)))
 canvas=document.createElement('canvas');canvas.width=canvas.height=size
 pen=canvas.getContext('2d')
 texture=new T.CanvasTexture(canvas)
 texture.wrapS=texture.wrapT=T.ClampToEdgeWrapping
 texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter
 texture.anisotropy=4
 const interior=new T.Texture(await img(__STORES__))
 interior.anisotropy=4;interior.needsUpdate=true
 return {diffuse,texture,interior}
}
let host=null
export function setPrinter(fn){host=fn}
export function pic(id,w,h,draw){
 if(host)return host(id,w,h,draw)
 if(glyphs.has(id))return glyphs.get(id)
 let row=shelves.filter(s=>s.x+w<size-4&&s.h>=h&&s.h<=h*1.25).sort((a,b)=>a.h-b.h)[0]
 if(!row){
  if(line+h+12>size){console.warn('Sign atlas is full');return [0,0,0,0]}
  row={x:4,y:line+4,h};shelves.push(row);line+=h+8
 }
 x=row.x;y=row.y;row.x+=w+8
 pen.save();pen.translate(x,y);pen.beginPath();pen.rect(0,0,w,h);pen.clip()
 draw(pen,w,h)
 pen.restore()
 const uv=[(x+.5)/size,1-(y+h-.5)/size,(x+w-.5)/size,1-(y+.5)/size]
 glyphs.set(id,uv);texture.needsUpdate=true
 return uv
}
export function textFit(ctx,label,x,y,w,h,font='Sans',weight=650,color='#fff',tracking=0,italic=false){
 ctx.save()
 ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=color
 // Use the same Vietnamese-capable typeface on the Mac and for browser
 // clients when available. The bundled condensed subset is Latin only.
 if(/[\u1e00-\u1eff]/i.test(label))font='"Helvetica Neue","Arial",sans-serif'
 // The native Canvas font parser only recognizes hundred-step weights.
 // An intermediate weight such as 641 would be parsed as the font size,
 // losing both the intended face and its tracking. Browsers use variable faces.
 const face=host?Math.round(weight/100)*100:weight
 ctx.font=(italic?'italic ':'')+face+' 96px '+font
 if('letterSpacing' in ctx)ctx.letterSpacing=tracking+'px'
 let metrics=ctx.measureText(label),H=metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent
 let s=Math.min(w/(metrics.width||1),h/Math.max(H,1))
 ctx.translate(x,y);ctx.scale(s,s);ctx.fillText(label,0,(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2)
 ctx.restore()
}
export function labelUV(name,font='Sans',weight=620,sp=2,ratio=4,background='',color='#fff',hi=false){
 let H=hi?72:44,W=Math.min(hi?470:256,Math.max(32,Math.round(ratio*H/24)*24))
 return pic([name,font,weight,sp,W,H,background,color].join('/'),W,H,(c,w,h)=>{
  if(background){c.fillStyle=background;c.fillRect(0,0,w,h)}
  textFit(c,name,w/2,h/2,w*.93,h*.8,font,weight,color,sp)
 })
}
export function sign(f,x,y,z,w,h,text,c=0xffffff,font='Sans',weight=640,tracking=2,lit=false,hi=false){
 if(!text||!w||!h)return
 let uv=typeof text==='string'?labelUV(text,font,weight,tracking,w/h,'','#fff',hi):text
 f.front(x,y,z,w,h,c,lit?M.LIT:M.SIGN,uv)
}
export function usage(){return {tiles:glyphs.size,ratio:line/size}}
