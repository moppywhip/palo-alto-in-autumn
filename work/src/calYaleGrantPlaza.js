// The two public approaches climb a low plinth. The narrow sloped
// strips here and on the rear walk share a height function with nav.
import {M,mix,rng} from './palette.js'
import {ash,atAsh,apron,wall,solids} from './calAshPlan.js'
import {span,square} from './willowApproachCraft.js'
import {tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {podium} from './calYaleGrantBank.js'
import {limestone,bronze} from './calYaleGrantCurtain.js'
import {glassLine,rearLine} from './calYaleGrantLobby.js'

const f=ash(null),stone=0xc6bbab,cream=0xd2beaa,rust=0x795239
export const plaza=apron()
const p=plaza
// Wide runs of concrete joining the city sidewalk. Keep the driveway
// mouths open to their full grade, including the short flares.
p.put(f,[-215.914,132.347,-220.206,132.356,-220.206,137.336,-215.944,137.34],.152,stone)
p.put(f,[-215.959,143.779,-236.404,143.779,-236.424,199.296,-221.465,199.37,
 -221.284,199.551,-216.103,199.553],.154,stone)
p.put(f,[-216.118,205.683,-220.083,205.683,-220.074,210.781,-216.131,210.798],.153,stone)
p.slab(-258.86,-232.483,143.818,147.973,0xb9ad9f,M.CONCRETE,.159)
p.slab(-260.079,-232.201,196.112,199.283,0xc6b6a2,M.CONCRETE,.166)
p.slab(-262.543,-253.237,145.163,195.773,0xbaada1,M.CONCRETE,.171)
p.slab(-261.594,-254.098,161.061,182.176,0xb9a795,M.HERRINGBONE,.18)

const ramps=[],rails=[]
function ramp(a,b,c,d,w,h=.154){
 const q=span(f,a,b,c,d)
 ramps.push({q,a,b,c,d,w,h})
}
function stairs(a,b,c,d,w,h=.154,n=3){
 const q=span(f,a,b,c,d),width=q.len/n
 for(let i=0;i<n;i++){
  const x=width*(.5+i)-q.len*.5
  p.put(q,square(x,0,width+.019,w-i*.0073),mix(h,podium-.007,(1+i)/n),i%2?stone:0xc6bbae,M.AGGREGATE)
 }
}
function rail(a,b,c,d,y,h=y,tall=.88){
 rails.push({a,b,c,d,y,h,tall})
}
// Recessed main door, staircase and adjacent ramp.
p.slab(glassLine-.191,-218.151,170.445,177.257,stone,M.AGGREGATE,podium)
p.slab(glassLine-.142,-221.34,168.543,170.456,cream,M.AGGREGATE,podium-.006)
stairs(-216.832,173.827,-218.161,173.827,6.712)
ramp(-216.677,169.624,-221.356,169.624,1.576)
for(let v of [168.796,170.462])rail(-216.675,v,-221.366,v,.154,podium,.941)
rail(-221.366,168.796,-224.978,168.801,podium)
rail(-216.678,177.198,-218.324,177.198,.167,podium)
rail(-216.689,170.592,-218.378,170.592,.174,podium)
// The ATM and glass doors on the north side share the long landing.
p.slab(-232.218,-221.751,144.565,147.881,cream,M.AGGREGATE,podium-.003)
p.slab(-221.857,-217.092,147.394,168.216,stone,M.AGGREGATE,podium)
ramp(-217.063,145.958,-221.774,145.958,2.73)
stairs(-234.184,146.188,-232.207,146.188,2.974,.154)
rail(-217.139,144.549,-221.763,144.549,.152,podium)
rail(-221.763,144.549,-228.224,144.559,podium)
rail(-217.161,147.368,-221.417,147.368,.146,podium)
// A secondary three-tread return behind the long low planter.
p.slab(-222.751,-218.766,196.399,198.53,stone,M.AGGREGATE,podium)
stairs(-217.358,197.482,-218.792,197.482,2.024)
rail(-217.259,196.528,-218.996,196.528,.154,podium)
rail(-217.246,198.509,-219.02,198.509,.154,podium)
rail(-219.02,198.509,-222.486,198.523,podium)
// Office door facing the garage.
p.slab(-256.698,rearLine+.137,168.619,177.229,cream,M.AGGREGATE,podium)
ramp(-255.592,164.061,-255.592,168.641,1.937,.18)
stairs(-258.006,172.903,-256.684,172.903,5.233,.18)
rail(-256.657,164.042,-256.657,168.929,.18,podium)
rail(-257.981,170.264,-256.643,170.264,.18,podium)
rail(-257.996,175.576,-256.635,175.576,.18,podium)

export function plazaGrade(x,z){
 const h=p.grade(x,z)
 if(h===null||h>=podium)return h
 const [u,v]=atAsh(x,z)
 for(let {a,b,c,d,w,h:y}of ramps){
  const t=a===c?(v-b)/(d-b):(u-a)/(c-a)
  if(t>=0&&t<=1&&Math.abs(a===c?u-a:v-b)<=w/2)return Math.max(h,mix(y,podium,t))
 }
 return h
}
function access(f,l,g){
 for(let {a,b,c,d,w,h}of ramps){
  if(g)continue
  const q=span(f,a,b,c,d),pt=(s,y,i)=>q.p(q.len*s*.5,y,w*i*.5)
  q.b.quad(pt(-1,h,1),pt(1,podium,1),pt(1,podium,-1),pt(-1,h,-1),stone,M.AGGREGATE)
  for(let i of [-1,1]){
   const y=i>0?h:podium,Y=i>0?podium:h
   q.b.quad(pt(-i,.049,i),pt(i,.049,i),pt(i,Y,i),pt(-i,y,i),limestone,M.CONCRETE)
  }
 }
 for(let {a,b,c,d,y,h,tall}of rails){
  if(g){wall(g,f,a,b,c,d);continue}
  const q=span(f,a,b,c,d),w=q.len/2,n=Math.ceil(q.len/1.359)
  q.pipe([-w,y+tall,0],[w,h+tall,0],.025,bronze,M.METAL,.025,l?7:4,false)
  if(y===h)q.pipe([-w,y+.328,0],[w,y+.328,0],.019,bronze,M.METAL,.019,5,false)
  for(let i=y===h?1:0;i<=n;i++){
   const t=i/n,x=mix(-w,w,t)
   q.pole(x,0,.137,mix(y,h,t)+tall-.129,.021,bronze,M.METAL,.021,6,false)
   if(l)q.pole(x,0,mix(y,h,t)-.019,.064,.045,bronze,M.METAL,.044,6,'end')
  }
 }
 if(g){
  wall(g,f,-216.79,168.521,-221.346,168.539)
  wall(g,f,-218.96,177.194,-221.699,177.216)
  wall(g,f,-256.712,168.756,-256.716,170.24)
  wall(g,f,-256.698,175.575,-256.71,177.202)
  wall(g,f,-256.656,177.232,-254.545,177.232)
  wall(g,f,-221.793,144.559,-232.24,144.569)
 }
}
// Low travertine planter beside the glass arcade and the recessed
// pin lights facing the sidewalk. One silver ribbon turns in the shade.
function planting(f,l,g){
 if(g){
  solids(g,f,[[-220.355,-216.769,177.249,185.147],[-221.924,-216.755,185.116,196.435]])
  return
 }
 f.box(-218.411,.476,186.813,3.347,.718,19.23,limestone,M.TRAVERTINE,31)
 f.box(-220.996,.438,190.872,2.104,.646,11.103,stone,M.CONCRETE,31)
 f.box(-217.005,.739,187.94,.552,1.18,16.885,limestone,M.TRAVERTINE,31)
 f.box(-218.125,.697,196.173,2.789,1.112,.548,limestone,M.TRAVERTINE,31)
 f.box(-217.014,1.356,187.94,.592,.089,16.945,rust,M.METAL,31)
 f.box(-218.634,1.316,196.166,2.617,.078,.581,rust,M.METAL,31)
 f.box(-218.186,1.019,188.252,1.832,.608,15.297,0x654932,M.SOIL,31)
 f.box(-218.197,.842,178.952,2.709,.086,3.111,0x715038,M.SOIL,17)
 for(let i=0;i<4;i++){
  const v=181.431+4.294*i
  f.box(-216.698,.821,v,.094,.151,.238,bronze,M.METAL)
  f.box(-216.636,.821,v,.022,.094,.167,0xffda85,M.GLOW,61)
 }
 hedge(f,null,l,-217.603,178.017,-217.731,180.211,.833,.881,.889)
 if(!l)return
 const r=rng(65650)
 for(let j=0;j<(l===1?26:68);j++)tuft(f,r.b(-218.771,-217.411),1.27,r.b(180.76,195.603),
  r.b(.581,.878),r.b(.361,.643),r.pick([0x96994d,0x78924f,0x494830]),r)
 const v=f.sub(-219.526,178.179)
 v.box(0,1.109,0,.877,.649,.854,0x57483f,M.STONE,31)
 const a=t=>[.415*Math.sin(2*t),2.085+.715*Math.sin(t),.446*Math.cos(t)]
 for(let j=0;j<18;j++)v.pipe(a(j*Math.PI/9),a((j+1)*Math.PI/9),.092,champ,M.CHROME,.121,7,false)
}
const champ=0xbabdbc
export function portico(f,l,g){
 access(f,l,g)
 planting(f,l,g)
}
