const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true,args:["--enable-gpu","--disable-background-timer-throttling"]})
try{
const page=await browser.newPage({viewport:{width:1280,height:800}});
console.log(await page.evaluate(()=>{
const gl=document.createElement("canvas").getContext('webgl2'); if(!gl)return 'no WebGL2'
const dbg=gl.getExtension('WEBGL_debug_renderer_info');
return [gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL),gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS),gl.getSupportedExtensions().filter(x=>x.includes('float'))]}))
} finally {await browser.close()}
})().catch(err=>{ console.log(String(err).slice(0,600));process.exitCode=1; })
