// The footpath to 425, garage undercrofts and fenced pool court between
// the two buildings. The community pool is behind the wooden gates.
import {M,pi,rng,cos,sin,tint} from './palette.js'
import {ring,span} from './willowApproachCraft.js'
import {guard} from './calBirchJoinery.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {globe} from './calBirchAshCorners.js'
import {sign} from './atlas.js'
import {yard,control} from './calGrantSouthPaving.js'
import {eastCourtDrive,westCourtDrive} from './calGrantSouthDrives.js'

const lawn=0x76883e,cast=0xb5a58f,wood=0x876044,post=0x70523f,metal=0xb8ad9a
const edge425=[-48.705,209.371,-7.809,209.452,-7.193,210.186,-7.224,230.812,-15.424,230.812,
 -15.424,236.237,-7.221,236.237,-7.248,251.595,-48.705,251.612]
const edge455=[-99.088,209.294,-82.281,209.322,-82.281,216.867,-76.808,216.867,-76.808,209.326,-48.691,209.371,-48.691,251.603,-99.088,251.525]
const gate425=[-27.678,209.288,-24.565,209.288,-24.565,217.016,-24.853,219.308,-27.484,219.308,-27.678,217.095]
const side425=[-12.128,247.216,-7.205,247.216,-7.205,248.555,-10.427,248.555,-10.427,251.628,-12.128,251.628]
const poolDeck=[-61.913,217.603,-48.919,217.603,-48.919,248.035,-61.913,248.035]
const path455=[-94.476,209.338,-92.981,209.338,-92.981,217.467,-95.595,217.509,-95.595,216.056,-94.476,215.531]
const entries425=[[edge425,.143,lawn,M.GRASS],[gate425,.155,cast,M.CONCRETE],
 [side425,.155,cast,M.CONCRETE],[[-7.988,230.816,-6.319,230.816,-6.319,236.225,-7.988,236.225],.147,cast,M.CONCRETE]]
const entries455=[[edge455,.144,0x7e8b44,M.GRASS],[poolDeck,.157,0xb5a389,M.STONE],[path455,.151,cast,M.CONCRETE],
 [[-82.291,208.503,-76.806,208.503,-76.806,210.251,-82.291,210.251],.147,cast,M.CONCRETE]]
function hedge(f,g,l,r,x,z,X,Z,height,radius=.447){
 if(g)return guard(g,f,x,z,X,Z,radius*.819)
 const p=span(f,x,z,X,Z)
 const n=Math.ceil(p.len/(radius*1.39))
 for(let i=0;i<n;i++){
  const a=p.len*((i+.5)/n-.5)
  bush(p,a,.123,r.b(-.087,.084),radius,r.b(.868,1.091)*height,r.pick([0x475734,0x455229,0x505c32,0x50663d]),r,l)
  if(l===2)tuft(p,a+.114,.151,radius*.83,.344,.158,0x57673f,r)
 }
}
function fence(f,g,l,x,z,X,Z,h){
 if(g)return guard(g,f,x,z,X,Z,.072)
 const p=span(f,x,z,X,Z),w=p.len
 p.box(0,.153+h/2,0,w,h,.072,wood,M.VERTICAL_SIDING,15)
 p.box(0,.153+h,0,w+.068,.068,.129,0x644b34,M.PLANK,31)
 const n=Math.ceil(w/1.866)
 for(let j=0;j<=n;j++){
  const a=(j/n-.5)*w
  p.box(a,.123+h/2,0,.091,h+.116,.123,post,M.PLANK,13)
 }
 if(l===2)for(let x=-w*.5+.077;x<w*.5;x+=.167)p.front(x,.146+h/2,.041,.011,h-.053,0x5a3f2b,M.PLANK)
}
function table(f,l,x,z){
 const p=f.sub(x,z,.696,.164)
 p.pole(0,0,0,.695,.065,post,M.METAL,.068,6)
 p.pole(0,0,.683,.061,.588,0xddd5c3,M.METAL,.587,10)
 if(!l)return
 for(let s of [-1,1]){
  const a=p.sub(.931*s,0,pi/2*s)
  a.box(0,.427,0,.472,.054,.483,metal,M.FABRIC)
  a.box(0,.679,-.197,.485,.503,.061,metal,M.FABRIC)
  for(let j of [-1,1])a.box(j*.19,.207,0,.029,.419,.342,post,M.METAL,15)
 }
}
function pool(f,l,g){
 fence(f,g,l,-49.207,217.705,-61.924,217.705,1.927)
 fence(f,g,l,-61.923,217.916,-61.923,246.393,1.736)
 fence(f,g,l,-49.143,246.653,-49.143,218.05,1.794)
 fence(f,g,l,-49.331,246.581,-61.617,246.581,1.819)
 if(g)return g.poly(ring(f,poolDeck))
 const q=f.sub(-54.633,227.141,.011),w=3.143,d=5.741
 const loop=(v)=>{
  const a=[]
  for(let i=0;i<4;i++)for(let j=0;j<=3;j++){
   const t=(i+j/3)*pi*.5
   a.push((i===0||i===3?w:-w)+(.378+v)*cos(t),(i<2?d:-d)+(.378+v)*sin(t))
  }
  return ring(q,a)
 }
 q.b.poly([loop(.183)],.203,0xe8d2b5,M.STONE)
 q.b.poly([loop(.012)],.208,0x366367,M.TILE)
 q.b.poly([loop(-.077)],.213,0x448d89,M.MILLPOND)
 for(let x of [-2.499,-1.944]){
  q.box(x,.51,6.337,.049,.717,.049,metal,M.CHROME,31)
  q.pipe([x,.861,6.373],[x,.781,5.758],.029,metal,M.CHROME)
  q.pole(x,5.758,.189,.61,.027,metal,M.CHROME)
 }
 for(let [x,z]of [[-52.83,237.125],[-57.71,241.977]])table(f,l,x,z)
}
function bed(f,l,g,r,x,z,n,dist,dir,h){
 const q=f.sub(x,z,dir,.146)
 if(g)return guard(g,q,0,0,(n-1)*dist,0,.388)
 for(let i=0;i<n;i++){
  const a=i*dist,b=r.b(-.177,.131)
  flax(q,l,r,a,b,h*r.b(.833,1.182),false)
  tuft(q,a+.079,-.024,b+.183,.537,.218,0x7f7b46,r)
 }
}
function littleSign(f,l,g,x,z,label){
 if(g)return g.post(f,x,z,.146)
 const q=f.sub(x,z,pi,.147)
 for(let s of [-1,1])q.box(s*.231,.213,.019,.022,.422,.032,post,M.METAL,15)
 q.box(0,.324,.036,.622,.247,.059,0xe1d2b5,M.STONE)
 sign(q,0,.318,.072,.428,.138,label,0x33302d,'Sans',690,2)
}
function east(f,l,g){
 const r=rng(42532)
 control(f,l,g,false)
 hedge(f,g,l,r,-8.282,230.322,-14.828,230.276,.638)
 hedge(f,g,l,r,-8.367,236.908,-14.851,236.871,.683)
 hedge(f,g,l,r,-7.644,246.579,-12.778,246.428,.977)
 hedge(f,g,l,r,-7.831,249.639,-10.066,249.657,.916)
 hedge(f,g,l,r,-12.947,247.039,-12.968,251.251,.968)
 hedge(f,g,l,r,-28.766,217.96,-38.268,217.902,.644)
 hedge(f,g,l,r,-48.406,216.09,-41.306,216.027,.783,.693)
 bed(f,l,g,r,-24.301,215.883,8,.489,0,1.421)
 bed(f,l,g,r,-44.734,215.284,4,.553,0,1.186)
 littleSign(f,l,g,-29.672,210.773,'425')
}
function west(f,l,g){
 const r=rng(45532)
 pool(f,l,g)
 hedge(f,g,l,r,-82.909,210.271,-82.981,216.422,.791)
 hedge(f,g,l,r,-76.021,210.375,-75.981,216.022,.825)
 hedge(f,g,l,r,-92.514,211.653,-83.187,211.571,.844)
 hedge(f,g,l,r,-75.412,211.612,-69.844,211.825,.744)
 hedge(f,g,l,r,-54.349,215.489,-63.251,215.407,.962,.696)
 bed(f,l,g,r,-63.008,216.082,7,.438,pi,1.051)
 if(g)g.post(f,-64.996,207.497,.207)
 else globe(f.sub(-64.996,207.497),l)
}
export const yards={
 43211:yard(entries425,east,eastCourtDrive),
 43210:yard(entries455,west,westCourtDrive)
}
