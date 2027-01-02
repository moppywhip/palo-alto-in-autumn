// @ts-check
/** @import {UV} from '../types/geometry.js' */
/** @import {Frame} from './mesh.js' */
/** @typedef {(ctx:CanvasRenderingContext2D, width:number, height:number)=>void} Paint */
/** @typedef {(id:string, width:number, height:number, draw:Paint)=>UV} Printer */
import {M} from './palette.js'
// The print pass draws the lettering once. The game resolves the same
// artwork IDs to their packed rectangles in the signed resources.
/** @type {Map<string, CanvasImageSource>} */
const paintings=new Map()
/** @param {string} name @param {CanvasImageSource} image */
export function hang(name,image){paintings.set(name,image)}
/** @param {string} name @param {number} w @param {number} h */
export function painting(name,w,h){
 return pic('painting '+name,w,h,(g,width,height)=>{
  const image=paintings.get(name)
  if(image)g.drawImage(image,0,0,width,height)
 })
}
/** @type {Printer|null} */
let host=null
/** @param {Printer|null} fn */
export function setPrinter(fn){host=fn}
/** @param {string} id @param {number} w @param {number} h @param {Paint} draw */
export function pic(id,w,h,draw){
 if(!host)throw new Error('Sign printer not installed for '+id)
 return host(id,w,h,draw)
}
/** @param {CanvasRenderingContext2D} ctx @param {string} label
 * @param {number} x @param {number} y @param {number} w @param {number} h */
export function textFit(ctx,label,x,y,w,h,font='Sans',weight=650,color='#fff',tracking=0,italic=false){
 ctx.save()
 ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=color
 // The Mac renderer resolves the CSS generic serif to a sans face on
 // some builds, even dropping accents such as the é on the wine labels.
 if(host&&font==='Serif')font='"Georgia","Times New Roman",serif'
 // The bundled typefaces are Latin subsets. Native Canvas accepts the
 // missing characters and advances the pen, but leaves their boxes empty.
 // Supply fallbacks for the whole run before measuring it. Keep Latin
 // lettering in the requested face on mixed signs (e.g. station arrows).
 if(/[\u0102\u0103\u0110\u0111\u01a0\u01a1\u01af\u01b0\u1ea0-\u1ef9]/.test(label))font='"Helvetica Neue","Arial",sans-serif'
 if(/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/.test(label))font+=',"Apple SD Gothic Neo","Noto Sans KR"'
 if(/[\u3040-\u30ff]/.test(label))font+=',"Hiragino Sans","Noto Sans JP"'
 if(/[\u3400-\u9fff\u2190-\u21ff]/.test(label))font+=',"Heiti TC","Noto Sans TC"'
 if(/[\u2000-\u2bff\u3000-\u9fff\uac00-\ud7af]/.test(label))font+=',"Apple Symbols","Arial Unicode MS",sans-serif'
 // The Mac parser treats both 641 and 1000 as a point size. It only
 // recognizes weights 100 through 900 in steps of 100.
 const face=host?Math.max(1,Math.min(9,Math.round(weight/100)))*100:weight
 ctx.font=(italic?'italic ':'')+face+' 96px '+font
 if('letterSpacing' in ctx)ctx.letterSpacing=tracking+'px'
 let metrics=ctx.measureText(label),H=metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent
 let s=Math.min(w/(metrics.width||1),h/Math.max(H,1))
 ctx.translate(x,y);ctx.scale(s,s);ctx.fillText(label,0,(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2)
 ctx.restore()
}
/** @param {string} name */
export function labelUV(name,font='Sans',weight=620,sp=2,ratio=4,background='',color='#fff',hi=false){
 let H=hi?72:44,W=Math.min(hi?470:256,Math.max(32,Math.round(ratio*H/24)*24))
 return pic([name,font,weight,sp,W,H,background,color].join('/'),W,H,(c,w,h)=>{
  if(background){c.fillStyle=background;c.fillRect(0,0,w,h)}
  textFit(c,name,w/2,h/2,w*.93,h*.8,font,weight,color,sp)
 })
}
/** @param {Frame} f @param {number} x @param {number} y @param {number} z
 * @param {number} w @param {number} h @param {string|UV} text */
export function sign(f,x,y,z,w,h,text,c=0xffffff,font='Sans',weight=640,tracking=2,lit=false,hi=false){
 if(!text||!w||!h)return
 let uv=typeof text==='string'?labelUV(text,font,weight,tracking,w/h,'','#fff',hi):text
 f.front(x,y,z,w,h,c,lit?M.LIT:M.SIGN,uv)
}
