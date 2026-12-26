const {chromium}=require('playwright')
const path=require('node:path'),url=require('node:url'),fs=require('node:fs')
const root=__dirname
const presets={
 open:{x:72,z:6.2,y:1.77,a:-2.38,b:.116},other:{x:32,z:-10.1,a:-.15,b:.126},across:{x:44,z:9.62,a:-1.26,b:.142},
 down:{x:75,z:1.7,a:3.13,b:.09},street:{x:15,z:-10.9,a:.05,b:.08},east:{x:137,z:9.8,a:-.005,b:.126},plaza:{x:16,z:12.7,a:.72,b:.025},
 residential:{x:178.5,z:626,a:1.5,b:.118},hpg:{x:300,z:711.8,a:-1.65,b:.12},school:{x:-494,z:955,a:.04,b:.19},
 paly:{x:-476,z:973,a:-.5,b:.23},under:{x:-112,z:960.8,a:-2.54,y:-.87,b:.02},oak:{x:178,z:945,a:1.52,b:.09},
 park:{x:265,z:451,a:.1,b:.02},varsity:{x:424,z:-9.7,a:1.16,b:.137},ramona:{x:78,z:10,a:1.03,b:.126}
}
const opt=process.argv.slice(2);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--disable-background-timer-throttling']})
 try{
  const width=Number(opt.find(v=>v.startsWith('w='))?.slice(2))||1350,height=Number(opt.find(v=>v.startsWith('h='))?.slice(2))||810
  const page=await browser.newPage({viewport:{width,height},hasTouch:opt.includes('touch'),isMobile:opt.includes('touch')})
  let logs=0
  page.on('pageerror',e=>console.log('runtime',e.message,e.stack?.slice(0,720)))
  page.on('console',e=>{if(logs++<18)console.log(e.type(),e.text().slice(0,2600))})
  const then=Date.now()
  await page.goto(url.pathToFileURL(path.join(root,'dev.html')).href)
  await page.waitForFunction(()=>!!window.qa||document.getElementById('message')?.textContent?.includes('Error'),null,{timeout:26000})
  if(!(await page.evaluate(()=>!!window.qa))){console.log('problem',await page.locator('#cover').textContent());return}
  console.log('startup',Date.now()-then)
  let done=false
  for(let optn of opt){
   if(optn.startsWith('w=')||optn.startsWith('h=')||optn=='touch')continue
   if(optn.startsWith('mode')){await page.evaluate(n=>qa.v.setMode(n),+optn.slice(4));continue}
   if(optn.startsWith('q=')){await page.evaluate(n=>{qa.v.setQuality(n);qa.w.reset()},+optn.slice(2));continue}
   if(optn==='hud'){await page.keyboard.press('KeyH');continue}
   if(optn.startsWith('eval=')){console.log(await page.evaluate(optn.slice(5)));continue}
   let name=optn.split(':')[0],p=presets[name]
   if(optn.includes(':')){let [x,z,a,b=.08,y=1.77,fov=62]=optn.split(':')[1].split(',').map(Number);p={x,z,a,b,y,fov}}
   if(p)await page.evaluate(o=>qa.pose({y:1.77,...o}),p)
   await page.waitForTimeout(420);console.log(name,await page.evaluate(()=>qa.stats()))
   await page.screenshot({path:path.join(root,name+'.png')});done=true
  }
  if(!done)await page.screenshot({path:path.join(root,'open.png')})
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
