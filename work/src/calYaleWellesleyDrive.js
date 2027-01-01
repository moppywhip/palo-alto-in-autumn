// West of Park Williams a pair of narrow paved approaches runs
// between the two ochre apartment buildings and the blue corner site.
import {M,pi} from './palette.js'
import {ash,apron,site} from './calAshPlan.js'
import {sectional} from './calYaleSouthRear.js'
import {gable} from './calYaleSouthRakes.js'
import {fence} from './calCollegeWestYards.js'
import {hedge} from './calYaleLots.js'

export const blueYard=apron(),eastYard=apron(),tanYard=apron()
const shed=apron(),f=ash(null),tarmac=0x58524f,wear=0x766961,
 dark=0x744c32,cedar=0x986746
blueYard.put(f,[-479.203,-10.184,-478.987,-14.613,-480.777,-18.152,-480.99,-32.506,
 -481.504,-34.086,-481.257,-54.516,-478.216,-56.164,-473.888,-55.816,-473.591,-37.476,
 -474.346,-31.706,-474.853,-20.028,-475.11,-10.148],.147,tarmac,M.ROAD)
blueYard.put(f,[-479.243,-10.208,-479.187,-12.673,-475.066,-12.648,-475.038,-10.169],.15,wear,M.ROAD)
eastYard.put(f,[-454.089,-10.13,-454.191,-14.766,-456.13,-21.218,-458.404,-24.05,
 -458.223,-40.473,-454.128,-42.181,-450.891,-43.247,-450.224,-40.993,-450.127,-10.113],
 .146,tarmac,M.ROAD)
eastYard.put(f,[-454.096,-10.165,-454.257,-12.693,-450.115,-12.691,-450.071,-10.128],.152,wear,M.ROAD)
tanYard.slab(-474.378,-472.941,-36.529,-17.217,0x927552,M.SOIL,.141)
tanYard.put(f,[-472.633,-49.681,-462.623,-50.314,-460.14,-46.206,-460.211,-40.425,
 -464.051,-40.352,-464.252,-47.685,-472.486,-47.815],.14,0xa89072,M.GRAVEL)
shed.put(f,[-459.826,-46.256,-453.704,-46.135,-453.763,-41.676,-459.389,-41.594],.153,0xac9d89,M.CONCRETE)
shed.put(f,[-454.089,-45.962,-450.713,-45.641,-450.569,-40.601,-454.124,-40.54],.156,0x968475,M.CONCRETE)

export function timber(f,l,g){
 fence(f,l,g,[-475.146,-10.824],[-474.886,-19.497],cedar,.933)
 fence(f,l,g,[-474.886,-19.52],[-474.025,-39.553],dark,1.684)
 hedge(f,g,l,-473.174,-20.778,-473.378,-28.876,.836,1.817,.137)
}
function workshop(f,l,g){
 const q=f.sub(-454.004,-43.947,-pi/2+.0148)
 if(g){
  g.rect(q,0,-2.759,4.259,5.518,.041)
  return
 }
 q.box(0,1.336,-2.759,4.259,2.672,5.518,0xb19878,M.STUCCO,15)
 gable(q,l,4.259,5.518,2.673,3.466,{over:.117,rake:.172,c:0x806757,side:0xcfab80,trim:0xc8ae8f,m:M.STUCCO})
 sectional(q.sub(0,.037,0,.144),l,3.691,2.138,0xae8a69,0xc5ad90,6,4)
}
export const sideGarage=site(44417,workshop,(f,g)=>workshop(f,0,g),shed)
