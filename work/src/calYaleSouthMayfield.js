// The Mayfield exit near Yale. A low square utility cabinet breaks
// the crescent of white blooms on the clipped hedge side.
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {sign,pic,textFit} from './atlas.js'
import {tuft,bush} from './garden.js'
import {hedge} from './calYaleLots.js'

const olive=0x677364,sky=0x346798,silver=0xc4c1aa,white=0xe6e4d5
export function entryVerge(p){
 const f=ash(null)
 const rim=[-306.634,9.032,-305.063,8.556,-302.801,8.447,-301.275,8.539,
  -300.299,8.984,-300.345,10.775,-304.825,10.929,-306.429,10.144]
 p.put(f,rim,.138,0x705138,M.SOIL)
 p.slab(-304.031,-302.364,8.951,9.878,0x9d9986,M.CONCRETE,.174)
 p.slab(-305.88,-300.162,11.667,12.994,0x7d6249,M.SOIL,.149)
}
function boxwood(f,l,g){
 hedge(f,g,l,-300.868,12.279,-305.671,12.286,1.269,1.451,.149)
 hedge(f,g,l,-306.71,13.527,-311.257,14.397,1.201,1.294,.115)
 hedge(f,g,l,-288.613,13.708,-292.464,15.916,1.309,.871,.124)
}
function cabinet(q,l){
 q.box(0,.528,0,1.451,.697,.729,olive,M.METAL,31)
 q.box(0,.889,.003,1.49,.052,.768,0x87927d,M.METAL,31)
 q.box(.108,.514,.372,1.163,.607,.041,0x78806c,M.METAL,15)
 q.box(-.575,.511,.377,.164,.61,.038,0x5b6655,M.METAL,15)
 if(!l)return
 for(let s of [-1,1]){
  q.box(.673*s,.51,.377,.032,.433,.049,0x5a5544,M.METAL,63)
  for(let j=0;j<7;j++)q.front(s*.288,.714-j*.028,.402,.346,.013,0x515544,M.METAL)
 }
 q.front(.273,.427,.405,.137,.12,0xd98632,M.METAL)
 q.front(.277,.389,.407,.122,.047,white,M.MATTE)
}
function signpost(f,l){
 f.pole(0,0,.098,2.313,.032,0x747c73,M.METAL,.031,7)
 f.box(0,1.997,.058,.742,.767,.03,silver,M.METAL,63)
 f.front(0,2.173,.076,.714,.389,sky,M.MATTE)
 f.front(0,1.816,.076,.716,.309,white,M.MATTE)
 if(!l)return
 sign(f,0,2.248,.079,.619,.104,'PARKING',white,'Narrow',642,2)
 sign(f,0,2.084,.079,.547,.087,'VISITORS',white,'Narrow',664,1)
 for(let j=0;j<6;j++)f.front(0,1.924-j*.042,.081,.544-.071*(j%2),.014,sky,M.MATTE)
}
function flowers(f,l){
 if(!l)return
 const r=rng(25003)
 for(let i=0;i<30;i++){
  const a=pi*(i+.45)/30
  const x=-303.528+2.619*cos(a)+r.b(-.071,.127),z=9.936-1.126*sin(a)+r.b(-.131,.144)
  const leaf=r.pick([0x617831,0x47632f,0x7e8a3f])
  tuft(f,x,.126,z,.577,r.b(.382,.572),leaf,r)
  if(i%3===1)bush(f,x,.125,z,.377,.443,leaf,r,1)
  if(l===1&&i%2)continue
  for(let j=0;j<3;j++){
   const u=x+r.b(-.13,.131),v=z+r.b(-.071,.071),h=r.b(.436,.664)
   if(l===2)f.pipe([u+.057,.261,v-.027],[u,h,v],.011,0x759151,M.MATTE,.007,4,false)
   f.ball(u,h,v,.078,tint(0xf0ede0,r.b(.839,1.049)),M.FLOWER,.062,.066,5)
  }
 }
}
export function entryPlants(f,l,g){
 boxwood(f,l,g)
 const q=f.sub(-301.354,9.634,pi+.118)
 if(g){
  g.rect(f,-303.164,9.412,1.47,.773,.038)
  bollard(g,q,0,0,.049)
  return
 }
 cabinet(f.sub(-303.164,9.412,pi),l)
 signpost(q,l)
 flowers(f,l)
 for(let k of [-1,1])f.flat(-296.96+k*.103,.15,14.997,.091,8.137,0xc5a252,M.WHITELINE)
 f.flat(-295.377,.153,11.069,2.93,.226,white,M.WHITELINE)
 if(l){
  const uv=pic('Mayfield drive limit',170,181,(c,w,h)=>textFit(c,'STOP',w/2,h/2,w-8,h-12,'Narrow',642,'#fffcf5',4))
  f.flat(-295.428,.154,13.463,2.07,2.499,white,M.SIGN,uv)
 }
}
