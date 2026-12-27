// Build-time packing of licensed material channels for Metal's 512² array.
// Run with node assets/specimens.mjs after acquiring the 2K JPEG sets from
// ambientCG. Only the packed maps are needed to play or to rebuild the game.
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const source=[
 // asset number, columns, rows, cells, rotate stem toward v=0
 [27,3,3,[0,1,2,3,4,5,6,7,8],0],
 [21,4,2,[0,1,2],0],
 [16,3,2,[0,1],0],
 [15,3,2,[0,1],0],
 [10,2,2,[0,1],0],
 [23,2,3,[0,1,4],1],
 [7,2,3,[0,1],1],
 [28,4,4,[0,1,7],1]
]
const N=512,dir='assets/blades'
mkdirSync(dir,{recursive:true})
let id=0
const metrics=[]
for(const [num,cols,rows,slots,turn] of source){
 const stem='LeafSet'+String(num).padStart(3,0)
 const load=m=>loadImage('build/leaves/'+stem+'_2K-JPG_'+m+'.jpg')
 const [rgba,mask,slope,thin]=await Promise.all([load('Color'),load('Opacity'),load('NormalGL'),[27,28].includes(num)?load('Scattering'):null])
 for(let i of slots){
  const w=mask.width/cols,h=mask.height/rows
  const x=Math.round(i%cols*w),y=Math.round(Math.floor(i/cols)*h)
  const pack=createCanvas(N,N),g=pack.getContext('2d')
  const channel=img=>{
   g.save();g.clearRect(0,0,N,N)
   if(turn){g.translate(0,N);g.rotate(-Math.PI*.5)}
   g.imageSmoothingQuality='high'
   g.drawImage(img,x,y,Math.floor(w),Math.floor(h),3,3,N-6,N-6)
   g.restore()
   return g.getImageData(0,0,N,N)
  }
  const col=channel(rgba),a=channel(mask),n=channel(slope),tr=thin?channel(thin):null
  let c=col.data,norm=n.data,reds=0,greens=0,blues=0,area=0,last=0,first=N
  for(let k=0;k<c.length;k+=4){
   const opacity=a.data[k]
   c[k+3]=opacity
   if(turn){let u=norm[k];norm[k]=255-norm[k+1];norm[k+1]=u}
   norm[k+2]=tr?tr.data[k]:Math.max(c[k],c[k+1])
   if(opacity>128){
    let y=Math.floor(k/(4*N))
    first=Math.min(y,first);last=Math.max(y,last)
    reds+=c[k];greens+=c[k+1];blues+=c[k+2];area++
   }
  }
  let sum=0,count=0
  for(let y=last;y>last-8;y--)for(let x=0;x<N;x++)if(a.data[(y*N+x)*4]>148){sum+=x;count++}
  const save=(img,k)=>{
   g.putImageData(img,0,0)
   writeFileSync(dir+'/ac'+String(k).padStart(2,0)+'.webp',pack.toBuffer('image/webp',93))
  }
  save(col,id*2);save(n,id*2+1)
  const record={source:stem,index:i,ratio:+(turn?h/w:w/h).toFixed(3),root:[+(sum/(count*N)).toFixed(3),+(1-last/N).toFixed(3)],coverage:+(area/N/N).toFixed(3),rgb:[reds,greens,blues].map(v=>Math.round(v/area))}
  console.log(id,record.ratio,record.root.join('/'),record.coverage,record.rgb.join('/'))
  metrics.push(record);id++
 }
}
writeFileSync(dir+'/materials.json',JSON.stringify({author:'ambientCG',license:'CC0 1.0',sourceURL:'https://ambientcg.com/view?id=',maps:metrics},null,2)+'\n')

