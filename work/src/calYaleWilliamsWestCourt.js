// The three low blocks turn around two parallel lawns. The west end of
// each side wing steps forward into the court for an extra apartment.
import {M,pi,rng} from './palette.js'
import {apron,ash,site} from './calAshPlan.js'
import {downpipe,pane} from './calAshMasonry.js'
import {stovepipe} from './calOxfordNorthJoinery.js'
import {facet} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {pic,sign,textFit} from './atlas.js'

const ochre=0xc5af8f,join=0x90734e,eaves=0x604132,pale=0xf1eedc,stool=0xd4c8ac,
 glass=0x62808b,roof=0xb3aa99,bronze=0x654c37,iron=0x434041,leaf=0x475e2a,
 yard=0x798a47,soil=0x644733,paving=0xc0b7a5
const F=ash(null)
const center={x:-427.327,z:-73.296,a:-pi/2-.007142,w:17.644,d:10.565,s:0,seed:571}
const south={x:-436.349,z:-59.822,a:pi+.00168,w:17.26,d:9.107,s:1,extension:3.411,wing:4.466,seed:214}
const north={x:-435.981,z:-86.645,a:.00115,w:17.509,d:9.13,s:-1,extension:2.961,wing:4.52,seed:713}
const frame=(f,b)=>f.sub(b.x,b.z,b.a)

function stoop(q,l,i){
 q.box(0,1.199,.047,1.011,2.028,.132,eaves,M.PLANK,29)
 q.front(0,1.189,.118,.916,1.976,i===9?0xd9d3be:pale,M.PLANK)
 q.box(0,2.221,.293,1.526,.156,.697,eaves,M.PLANK,61)
 const v=(x,y,z)=>q.p(x,y,z)
 for(let k of [-1,1]){
  facet(q,[0,-.053,.81*k,-.053,.81*k,.708,0,.708],x=>2.538-.306*k*x,bronze,M.SHAKE,.062,eaves)
  q.box(.771*k,2.247,.331,.077,.108,.761,join,M.PLANK,29)
  if(l){
   q.box(.562*k,2.023,.077,.102,.351,.13,eaves,M.PLANK)
   q.beam([.562*k,1.894,.141],[.562*k,2.177,.511],.066,.065,bronze,M.PLANK)
  }
 }
 q.b.tri(v(-.787,2.288,.664),v(.787,2.288,.664),v(0,2.517,.664),join,M.PLANK)
 if(!l)return
 q.box(0,2.264,.691,.397,.132,.038,0xf8e9c1,M.METAL,29)
 q.box(.361,1.081,.137,.066,.183,.031,iron,M.METAL)
 q.ball(.361,1.074,.183,.043,0xb9934c,M.METAL)
 if(l===2){
  q.ball(0,1.682,.123,.011,iron,M.METAL)
  q.box(-.535,1.398,.141,.069,.115,.037,pale,M.METAL)
 }
 if(i%6===3){
  for(let j=0;j<11;j++){
   const a=2*pi*j/11
   q.ball(Math.cos(a)*.182,1.619+Math.sin(a)*.181,.171,.061,j%3?0x345728:0x5d7635,M.PLA,.064,.059,5)
  }
  q.box(.007,1.447,.232,.161,.068,.035,0xa43f27,M.PLA)
 }
}
function panel(q,l,width,i,k){
 const blinds=[true,false,false,true,false][i%5]
 pane(q,l,0,4.246,.024,2.216,1.026,pale,i%4?glass:0x7a8a85,1,3,blinds,.042)
 pane(q,l,k*1.209,1.636,.03,1.163,1.066,pale,glass,1,2,i%7===0,.044)
 stoop(q.sub(-.018*k,0),l,i)
 if(l){
  q.box(k*.646,1.811,.138,.172,.214,.141,iron,M.METAL)
  q.front(k*.646,1.811,.212,.127,.138,0xffdf97,M.GLOW)
  if(i%3===1&&i!==1)downpipe(q,l,-k*width*.484,5.255,.103,bronze)
 }
}
function side(q,l,d){
 for(let x of [-d*.477,-.749,.796,d*.476]){
  q.box(x,2.688,.028,.136,5.238,.09,join,M.STUCCO,13)
  if(l&&x===.796)downpipe(q,l,x,5.286,.119,eaves)
 }
 if(l===2){
  q.box(-1.195,1.385,.112,.243,.386,.183,0xa2967b,M.METAL)
  q.box(-1.194,.789,.075,.041,.824,.082,0x7c6f5c,M.METAL)
 }
}
function block(q,l,w,d,h,mask=15){
 q.box(0,h*.5,-d/2,w,h,d,ochre,M.STUCCO,mask)
 q.box(0,h-.006,-d/2,w+.082,.148,d+.112,eaves,M.PLANK,13|2)
 q.box(0,h+.054,-d/2,w+.094,.056,d+.123,roof,M.CONCRETE,31)
}
function row(q,l,b){
 const {w,d,s,wing,extension}=b,r=rng(b.seed),u=w/4
 block(q,l,w,d,5.264)
 const rear=q.sub(0,-d,pi)
 for(let j=0;j<4;j++){
  const k=(j<2?-1:1)*(s||1),x=(j-1.5)*u
  panel(q.sub(x,0),l,u,j+(s===1?4:s===-1?8:0),k)
  const p=rear.sub(-x,0)
  pane(p,l,k*.623,4.314,.022,1.377,.863,pale,glass,1,2,true,.044)
  pane(p,l,-k*.671,1.604,.022,1.955,.982,pale,glass,1,2,r()>.55,.044)
  if(l)stovepipe(q,l,x+r()-.5,-d+.52+r()*2.07,5.334,.196+r()*.292,0x887a68,true)
 }
 if(!s){
  for(let k of [-1,1])side(q.sub(k*w/2,-d/2,-pi*k/2),l,d)
  downpipe(q,l,-.01,5.285,.084,join)
  return
 }
 side(q.sub(-s*w/2,-d/2,pi*s/2),l,d)
 const p=q.sub(s*(w+wing)/2,extension),depth=9.389
 block(p,l,wing,depth,5.257,s===1?7:11)
 panel(p,l,wing,13+s,s)
 const frontEnd=p.sub(-s*wing/2,0,s*pi/2)
 frontEnd.front(extension*s*.5,2.617,0,extension,5.234,ochre,M.STUCCO)
 const out=p.sub(s*wing/2,-depth*.5,-s*pi/2)
 for(let k of [-1,1]){
  pane(out,l,k*2.255,4.242,.03,1.615,1.101,pale,glass,1,2,k===1)
  pane(out,l,k*2.135,1.714,.023,1.127,.797,pale,glass,1,2,k===-1)
 }
 downpipe(out,l,0,5.17,.099,eaves)
 const end=p.sub(0,-depth,pi)
 pane(end,l,0,4.094,.028,1.837,1.11,pale,glass,1,2,true)
 pane(end,l,0,1.639,.028,1.253,1.005,pale,glass,1,2,false)
}
function laundry(f,l,g){
 const q=f.sub(-442.268,-71.004,.0412)
 if(g){g.rect(q,0,-2.014,2.447,4.028,.045);return}
 block(q,l,2.447,4.028,2.546)
 q.box(0,1.229,.036,1.096,2.144,.146,eaves,M.PLANK)
 q.front(0,1.222,.119,.993,2.058,pale,M.PLANK)
 q.front(0,1.658,.125,.754,.804,glass,M.WINDOW)
 q.ball(.373,1.087,.166,.061,bronze,M.METAL)
 const back=q.sub(0,-4.028,pi)
 pane(back,l,-.25,1.98,.013,1.021,.521,pale,glass,1,2,true)
 stovepipe(q,l,.368,-1.516,2.621,.272,0xb9b19f,true)
 if(!l)return
 const e=q.sub(-1.225,-2.014,pi/2)
 e.box(0,1.148,.106,1.53,1.478,.22,0xa49d8d,M.METAL,29)
 for(let x of [-.543,-.195,.176,.54]){
  e.box(x,1.438,.269,.283,.329,.131,0x737567,M.METAL,29)
  e.front(x,1.452,.339,.163,.126,0x95a39a,M.WINDOW)
 }
}
function parkSign(f,l,g){
 const q=f.sub(-423.151,-73.31,-pi/2-.0071)
 if(g){g.rect(q,0,0,2.261,.142,.044);return}
 for(let k of [-1,1]){
  q.box(k*.971,.865,-.08,.092,1.466,.098,join,M.PLANK)
  q.box(k*.971,1.551,-.08,.138,.116,.138,pale,M.PLANK)
 }
 q.box(0,1.115,0,2.222,.941,.095,0xf7f1e8,M.PLANK)
 if(!l)return
 const name=pic('Williams courtyard script',403,171,(c,w,h)=>{
  textFit(c,'Park Williams',w*.5,h*.309,w*.897,h*.392,'"Snell Roundhand","Times New Roman",serif',600,'#372515',1.4,true)
  textFit(c,'2314 – 2340',w*.5,h*.774,w*.708,h*.216,'Serif',500,'#35241c',4.3)
 })
 sign(q,0,1.115,.054,2.212,.932,name)
 for(let x of [-.971,.971])for(let y of [.745,1.486])q.ball(x,y,.057,.019,join,M.METAL,.018,.011,6)
}
function pave(b){
 const p=apron(),q=frame(F,b),{s,w,extension,wing}=b
 if(!s){
  p.put(F,[-450.113,-83.676,-444.951,-85.925,-426.588,-86.351,-420.555,-88.137,
   -420.644,-57.819,-426.477,-59.882,-445.088,-60.022,-450.323,-63.721],.133,yard,M.GRASS)
  p.put(F,[-420.561,-62.546,-445.561,-62.409,-445.549,-61.346,-420.569,-61.349],.146,paving,M.CONCRETE)
  p.put(F,[-420.492,-84.797,-444.371,-84.659,-444.364,-83.475,-420.505,-83.523],.146,paving,M.CONCRETE)
  p.slab(-424.949,-423.785,-83.754,-62.326,paving,M.CONCRETE,.149)
  p.slab(-446.914,-445.739,-83.767,-62.938,paving,M.CONCRETE,.149)
  p.slab(-451.236,-446.759,-69.575,-68.343,paving,M.CONCRETE,.151)
  p.slab(-445.853,-442.722,-69.582,-68.371,paving,M.CONCRETE,.151)
  p.slab(-442.961,-441.633,-71.401,-68.367,paving,M.CONCRETE,.153)
  p.slab(-423.744,-422.449,-73.919,-72.453,soil,M.SOIL,.154)
  p.slab(-427.495,-426.144,-81.504,-64.682,soil,M.SOIL,.142)
 }
 for(let j=0;j<4;j++){
  const x=(j-1.5)*w/4
  p.put(q,[x-.633,-.209,x+.633,-.209,x+.633,2.513,x-.633,2.513],.155,paving,M.CONCRETE)
  p.put(q,[x-.711,-.035,x+.711,-.035,x+.711,.71,x-.711,.71],.194,stool,M.CONCRETE)
 }
 if(s){
  const x=s*(w+wing)*.5
  p.put(q,[x-.652,extension-.022,x+.652,extension-.022,x+.652,extension+2.975,x-.652,extension+2.975],.157,paving,M.CONCRETE)
  p.put(q,[x-.739,extension-.012,x+.739,extension-.012,x+.739,extension+.689,x-.739,extension+.689],.192,stool,M.CONCRETE)
  const v=b.s===1?-65.943:-81.956
  p.slab(-447.304,-445.947,v-.636,v+.613,paving,M.CONCRETE,.159)
 }
 return p
}
function gardens(q,l,g,b){
 const {w,s}=b,r=rng(331+b.seed)
 if(g){
  g.rect(q,0,-b.d/2,w,b.d,.042)
  if(s)g.rect(q,s*(w+b.wing)/2,b.extension-9.389/2,b.wing,9.389,.042)
 }else row(q,l,b)
 for(let i=0;i<4;i++){
  const x=w/4*(i-1.5),a=x-1.592,c=x+1.367
  hedge(q,g,l,a,.684,a+.218,.684,.859,.627+r()*.313,.136,i===3?0xba562d:0)
  if(g)continue
  bush(q,c,.138,.626,.456+r()*.192,.714+r()*.691,leaf,r,l)
  if(l===2)for(let j=0;j<5;j++)tuft(q,a-.424+r()*.841,.141,1.147+r()*.138,.157,.307+r()*.179,0x8a912f,r)
 }
 if(!s)return
 const flank=q.sub(-s*w/2,-b.d/2,pi*s/2)
 hedge(flank,g,l,-3.977,.791,-2.689,.766,1.282,1.564,.116)
 hedge(flank,g,l,.518,.851,3.718,.886,1.326,.757,.116)
 if(!g&&l){
  bush(flank,-1.164,.113,1.498,.727,.947,0x516531,r,l)
  bush(flank,.441,.128,1.413,.612,.756,0x9c5036,r,l)
 }
}
function court(b,id){
 function build(f,l,g){
  gardens(frame(f,b),l,g,b)
  if(b.s)return
  laundry(f,l,g)
  parkSign(f,l,g)
  const q=f.sub(-423.138,-73.17,-pi/2)
  hedge(q,g,l,-1.451,.282,1.306,.285,.738,.428,.157,0xb24c53)
  if(!g&&l){
   const r=rng(75923)
   for(let k=0;k<8;k++)tuft(q,-1.289+.375*k,.154,.577,.17,.33,0x718143,r)
  }
 }
 return site(id,build,(f,g)=>build(f,0,g),pave(b))
}
export const parkFront=court(center,44418),parkSouth=court(south,44400),parkNorth=court(north,44419)
