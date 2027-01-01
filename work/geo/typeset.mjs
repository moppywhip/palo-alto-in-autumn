// Freeze raised sign outlines from the bundled OFL faces. Run from
// work with node geo/typeset.mjs if a casting needs more letters.
import {createRequire} from 'node:module'
import {writeFileSync} from 'node:fs'
import {printFaces} from '../mac/fonts.mjs'
const {createCanvas,Path2D}=createRequire(import.meta.url)('@napi-rs/canvas')
printFaces()
function outline(font,glyph){
 const page=createCanvas(320,240,1),g=page.getContext('2d')
 g.font=font
 g.fillText(glyph,12,186)
 // Fraunces crosses some of its own strokes and draws others, such as
 // the middle bar of E, separately. Resolve the filled outline before
 // triangulation so the remaining inner loops are actual counters.
 const strokes=page.getContent().toString().match(/ d="([^"]+)"/)[1]
 const path=new Path2D(strokes).simplify().toSVGString()
 const rings=[]
 let r,x,y
 const add=(a,b)=>{r.push([a,b]);x=a;y=b}
 for(const m of path.matchAll(/([A-Za-z])([^A-Za-z]*)/g)){
  const [a,b,c,d]=m[2].trim().split(/[ ,]+/).map(Number)
  switch(m[1].toUpperCase()){
   case 'M':rings.push(r=[]);add(a,b);break
   case 'L':add(a,b);break
   case 'H':add(a,y);break
   case 'V':add(x,a);break
   case 'Q':{
    const p=x,q=y,n=Math.max(1,Math.ceil(Math.sqrt(Math.hypot(p-2*a+c,q-2*b+d)/1.77)))
    for(let i=1;i<=n;i++){
     const t=i/n,u=1-t;add(u*u*p+2*t*u*a+t*t*c,u*u*q+2*t*u*b+t*t*d)
    }
    break
   }
   case 'Z':break
   default:throw Error('Unhandled path command '+m[0])
  }
 }
 const coords=rings.flat(),xs=coords.map(v=>v[0]),ys=coords.map(v=>v[1])
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
 let loops=rings.map(points=>{
  let q=[]
  for(let [x,y] of points){
   let u=Math.round(1000*(x-x0)/(x1-x0)),v=Math.round(1000*(y1-y)/(y1-y0))
   if(!q.length||Math.hypot(q.at(-1)[0]-u,q.at(-1)[1]-v)>3)q.push([u,v])
  }
  if(Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<4)q.pop()
  return q
 })
 let area=L=>L.reduce((s,[x,y],i)=>s+x*L[(i+1)%L.length][1]-y*L[(i+1)%L.length][0],0)
 loops.sort((a,b)=>Math.abs(area(b))-Math.abs(area(a)))
 return [Math.round((x1-x0)/(y1-y0)*1000),...loops.map((p,i)=>(area(p)>0===!i?p:p.reverse()).flat())]
}
const capitals='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
for(const [name,family,font,letters] of [
 ['roman','Fraunces','500 190px Fraunces',capitals],
 ['raisedSans','DM Sans','400 190px Sans',capitals+'0123456789']
]){
 let content='// Derived from the bundled '+family+' outlines under SIL OFL. See geo/typeset.mjs.\n'
 content+='/** @type {Record<string,[number,...number[][]]>} */\nexport const '+name+'={\n'
 for(const c of letters)content+=' '+c+':'+JSON.stringify(outline(font,c))+',\n'
 writeFileSync('geo/'+name+'.js',content+'}\n')
}
