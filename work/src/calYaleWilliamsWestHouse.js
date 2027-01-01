// End elevation immediately north of the Park Williams carport entry.
// The south fence steps back to a low green wicket at the first return.
import {M,pi,rng} from './palette.js'
import {ash,site,apron,outline} from './calAshPlan.js'
import {facet,skirt} from './willowApproachCraft.js'
import {cottageDoor,sash,postLight,stovepipe} from './calOxfordNorthJoinery.js'
import {downpipe} from './calAshMasonry.js'
import {sectional} from './calYaleSouthRear.js'
import {bush} from './garden.js'
import {hedge} from './calYaleLots.js'

const offwhite=0xf2eeda,stucco=0xdbc0a9,peach=0xd0b199,cap=0xf3e8da,
 green=0x426451,bronze=0x746053,shale=0x897969,roof=0x93897c,
 p=apron(),lot=apron(),f=ash(null)
const shell=[-445.881,-106.845,-445.042,-106.848,-445.042,-108.884,-425.336,-108.895,
 -425.332,-105.283,-426.56,-105.288,-426.561,-101.976,-444.556,-101.964,
 -444.56,-103.053,-445.877,-103.049]
p.put(f,[-445.871,-101.531,-420.504,-101.502,-420.541,-103.196,
 -433.176,-103.486,-444.925,-103.518],.153,0xc4b49e,M.CONCRETE)
p.slab(-428.673,-420.428,-109.914,-103.241,0x798d42,M.GRASS,.131)
p.slab(-425.838,-420.482,-106.234,-105.118,0xcabcab,M.CONCRETE,.15)
p.slab(-427.361,-425.419,-106.299,-104.034,0xbeb09e,M.AGGREGATE,.155)
p.slab(-445.475,-424.207,-110.892,-108.909,0x9a8772,M.GRAVEL,.139)

function wicket(f,l,g){
 const q=f.sub(-427.033,-101.485)
 if(g){g.rect(q,0,0,1.493,.092,.032);return}
 q.box(0,.634,0,1.488,.917,.058,green,M.PLANK)
 q.box(0,1.417,0,1.516,.098,.081,green,M.PLANK)
 for(let i of [-1,1])q.box(i*.739,.868,0,.103,1.492,.129,green,M.PLANK)
 if(l)for(let i=-5;i<=5;i++)q.box(i*.119,1.218,0,.054,.319,.049,green,M.PLANK,15)
 q.ball(.591,1.009,.086,.048,0xb0a07f,M.METAL)
}
function body(f,l){
 const q=f.sub(-435.558,-101.968,-.00061)
 q.box(0,2.716,-3.449,17.997,5.432,6.898,stucco,M.STUCCO,15)
 q.box(-9.232,2.715,-4.92,.483,5.43,3.956,peach,M.STUCCO,11)
 q.box(-9.894,2.717,-2.989,.844,5.434,3.794,peach,M.STUCCO,11)
 q.box(9.617,2.712,-5.111,1.242,5.424,3.612,stucco,M.STUCCO,7)
 const roofLine=[-10.589,-.798,-10.589,-7.187,10.525,-7.187,10.525,-.798,9.37,.291,-9.394,.291]
 const h=(x,z)=>5.695+.022*z
 facet(q,roofLine,h,roof,M.SHAKE,.152,offwhite)
 skirt(q,roofLine,h,.155,cap)
 if(l)for(let [x,z] of [[-6,-4.6],[-.252,-2.517],[4.659,-3.718],[8.47,-6.751]])stovepipe(q,l,x,z,5.593,.414,shale,true)
 const end=q.sub(8.999,-1.671,-pi/2),entry=q.sub(10.238,-5.112,-pi/2)
 for(let y of [1.554,4.161]){
  sash(end,l,.022,y,2.144,1.36,3,.497,offwhite)
  sash(entry,l,.662,y,1.574,1.333,2,.532,offwhite)
 }
 const leaf=q.sub(9.62,-3.305)
 cottageDoor(leaf,l,.051,.162,green,.889,offwhite)
 postLight(leaf,l,-.514,1.818)
 const rear=q.sub(0,-6.898,pi)
 for(let x of [-6.331,-2.173,2.173,6.331]){
  for(let y of [1.584,4.268])sash(rear,l,x,y,1.717,1.265,2,.466,offwhite)
 }
 for(let x of [-7.916,-.361,7.9])downpipe(rear,l,x,5.374,.093,cap)
 downpipe(q,l,8.724,5.557,.108,bronze)
 if(!l)return
 q.box(-.429,4.118,.031,1.289,.872,.153,stucco,M.STUCCO,29)
 q.box(-.421,5.256,.357,2.007,.176,.833,cap,M.PLANK)
 for(let k of [-1,1])q.beam([-.427+k*.867,4.376,.136],[-.427+k*.867,5.246,.674],.127,.119,cap,M.PLANK)
}
function house(f,l,g){
 if(g)outline(g,f,shell)
 else body(f,l)
 wicket(f,l,g)
 hedge(f,g,l,-424.827,-108.114,-422.641,-108.146,.793,.933,.137)
 if(l&&!g){
  const r=rng(70420)
  for(let j=0;j<6;j++)bush(f,-425.691+r()*.672,.138,-103.434-.489*r(),.235,.453+.243*r(),0x606e3c,r,l)
 }
}
export const parkEnd=site(44420,house,(f,g)=>house(f,0,g),p)
lot.put(f,[-458.238,-102.152,-453.395,-102.199,-445.899,-102.064,-445.918,-111.835,
 -458.171,-112.286],.143,0x8e7e6e,M.GRAVEL)
lot.slab(-453.197,-446.992,-111.739,-103.435,0x8e857f,M.CONCRETE,.15)
function shed(f,l,g){
 const q=f.sub(-452.345,-107.659,-pi/2-.009846),w=8.368,d=5.795
 if(g){g.rect(q,0,-d/2,w,d,.044);return}
 q.box(0,1.431,-d/2,w,2.862,d,0xc2ab8c,M.STUCCO,15)
 const h=(x,z)=>3.077+z*.025
 const ledge=[-4.302,.353,4.302,.353,4.302,-5.917,-4.302,-5.917]
 facet(q,ledge,h,0x9e8b79,M.SHAKE,.148,bronze)
 skirt(q,ledge,h,.148,bronze)
 q.front(0,2.862,.001,w,.146,0xc2ab8c,M.STUCCO)
 for(let j of [-1,0,1])sectional(q.sub(j*2.653,.024,0,.149),l,2.368,2.286,0xb4997b,offwhite,3,4)
 for(let x of [-3.956,3.953])downpipe(q,l,x,2.928,.124,cap)
}
export const parkStorage=site(65961,shed,(f,g)=>shed(f,0,g),lot)
