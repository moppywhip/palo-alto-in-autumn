// One 4096² sheet per slice. Each design keeps its own print resolution
// when a new store opens. Give small type more samples than large panels.
export const sheetSize=4096
export function inkScale(w,h){
 const short=Math.min(w,h)
 return short<=56?2:short<=96?1.75:short<=160?1.5:1.375
}

export function plates(designs,size=sheetSize){
 // Leave space between captions at distance, including the mip chain.
 const gutter=8,rows=[],sheets=[]
 const blocks=Array.from(designs,q=>{
  const {w,h}=q,scale=inkScale(w,h)
  const W=Math.ceil(w*scale),H=Math.ceil(h*scale)
  if(!(w>1&&h>1&&Math.max(W,H)+2*gutter<=size))throw Error('Invalid print dimensions for '+q.id)
  return {...q,W,H}
 }).sort((a,b)=>b.H-a.H||b.W-a.W)
 for(let block of blocks){
  const {W,H}=block
  const width=W+2*gutter,height=H+2*gutter
  let row=rows.find(r=>r.x+width<=size)
  if(!row){
   let sheet=sheets.find(s=>s.bottom+height<=size)
   if(!sheet){
    sheet={index:sheets.length,bottom:0,blocks:[]}
    sheets.push(sheet)
   }
   row={sheet,x:0,y:sheet.bottom};rows.push(row)
   sheet.bottom+=height
  }
  const {sheet}=row,x=row.x+gutter,y=row.y+gutter
  // Interpolate across a single slice. A unit gap on U keeps precision
  // errors at the first and last texel from changing the selected layer.
  const u=sheet.index*2
  const uv=[u+(x+.5)/size,1-(y+H-.5)/size,u+(x+W-.5)/size,1-(y+.5)/size]
  sheet.blocks.push({...block,x,y,uv})
  row.x+=width
 }
 return sheets
}
