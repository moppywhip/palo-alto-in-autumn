// Convert the original cutout textures with their authored mip chains.
// Transcode straight from Basis Universal to the Apple GPU block format.
// No resampling, gamma conversion, premultiplication or alpha regeneration.
const fs=require('node:fs'), path=require('node:path')
const [src,dest,lib]=process.argv.slice(2)
const basis=require(path.resolve(lib,'basis_transcoder.cjs'))
const sizes=[[256,256],[512,512],[1024,1024],[256,1024],[1024,512],[512,1024]]
async function convert(){
 const api=await basis({wasmBinary:fs.readFileSync(path.join(lib,'basis_transcoder.wasm'))})
 api.initializeBasis()
 const glb=fs.readFileSync(src)
 const length=glb.readUInt32LE(12), doc=JSON.parse(glb.toString('utf8',20,20+length))
 const out=sizes.map(()=>[]),codes=[]
 const format=10 // cTFASTC_4x4_RGBA
 for(const image of doc.images){
  const v=doc.bufferViews[image.bufferView],start=28+length+(v.byteOffset||0)
  const k=new api.KTX2File(glb.subarray(start,start+v.byteLength))
  try{
   const w=k.getWidth(),h=k.getHeight(),l=k.getLevels()
   const index=sizes.findIndex(([width,height])=>width===w&&height===h)
   if(index<0||!k.isValid()||k.getFaces()!==1||k.getLayers()>1||l!==1+Math.log2(Math.max(w,h)))throw Error(image.name)
   if(!k.startTranscoding())throw Error('Basis init '+image.name)
   const parts=[]
   for(let i=0;i<l;i++){
    const size=k.getImageTranscodedSizeInBytes(i,0,0,format)
    const dst=new Uint8Array(size)
    const length=16*Math.max(1,w>>(i+2))*Math.max(1,h>>(i+2))
    if(size!==length||!k.transcodeImage(dst,i,0,0,format,0,-1,-1))
     throw Error(image.name+' '+i+' '+size+' vs '+length)
    parts.push(dst)
   }
   const layer=out[index].length
   out[index].push(Buffer.concat(parts))
   codes.push([index,layer])
  }finally{k.close();k.delete()}
 }
 const data=Buffer.concat([Buffer.from(new Uint32Array(out.map(o=>o.length)).buffer),...out.flat()])
 fs.writeFileSync(dest+'.partial',data)
 fs.writeFileSync(dest+'.json',JSON.stringify(codes))
 fs.renameSync(dest+'.partial',dest)
 console.log(doc.images.length,'plant textures in ASTC 4x4',data.length)
}
convert().catch(e=>{console.error(e);process.exitCode=1})
