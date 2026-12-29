// Two bronze cases on the folding-door piers. Each has a top lamp,
// a shallow glass door and four separately pinned sheets. The lettering
// and illustrations are original. The ordering menu is separate.
import {M,pi,cos,sin} from './palette.js'
import {pic,textFit} from './atlas.js'
import {bronze,iron,paper} from './millwork.js'

const olive='#596142',claret='#852d29',ink='#332c27',cream='#f7f1de'
// Short kitchen notes in the window, including what you can see on
// other people's plates. Prices and schedules change, so leave them off.
const menus=[
 ['Brunch',[
  ['Avocado toast','Radish, arugula & a pair of eggs'],
  ['Chilaquiles','Red salsa, avocado & queso fresco'],
  ['Breakfast wrap','Eggs, bacon & roast potatoes'],
  ['Hangover cure','Salsa verde, eggs & avocado']]],
 ['For the table',[
  ['Roast cauliflower','Golden raisins & pumpkin seeds'],
  ['Brussels sprouts','Honey & candied walnuts'],
  ['Chicken Toscana','Sausage, cream & kale'],
  ['Little gem Caesar','Shaved parmesan & croutons']]],
 ['Lunch',[
  ['Duck Fat 271 Burger','Brioche, Gruyère & sweet onions'],
  ['Chicken pesto panini','With greens or potatoes'],
  ['Lemongrass curry','Garden vegetables & turmeric rice'],
  ['Roasted beets','Goat cheese, walnuts & citrus']]],
 ['Happy hour',[
  ['Truffle mac & cheese'],
  ['Margherita flatbread'],
  ['Salmon tacos'],
  ['Chips & salsa']]]
]
function sheet(i){
 const [name,lines]=menus[i],dark=i===3
 return pic('271 list '+i,354,464,(c,w,h)=>{
  const base=dark?'#273933':i===1?'#ede8da':'#fffef8',accent=dark?'#ebbc6e':i?olive:claret
  c.fillStyle=base;c.fillRect(0,0,w,h)
  c.strokeStyle=accent;c.lineWidth=1.55;c.strokeRect(12,13,w-24,h-26)
  const blit=(t,y,width,H,face='Serif',weight=500,dye=dark?cream:ink,space=0)=>
   textFit(c,t,177,y,width,H,face,weight,dye,space)
  blit('LOCAL UNION   271',48,214,21,'Narrow',700,accent,9)
  blit(name,98,271,41,'Fraunces',660)
  c.fillStyle=accent
  for(let s of [-1,1])c.fillRect(177+s*67-47,141,94,1.8)
  c.save();c.translate(177,141);c.rotate(pi/4);c.fillRect(-5,-5,10,10);c.restore()
  lines.forEach(([t,description],j)=>{
   const y=172+61*j
   blit(t,y+(dark?11:0),293,dark?24:18,'Serif',700)
   if(description)blit(description,y+24,292,14,'Sans',500)
  })
  blit('PALO ALTO     •     CALIFORNIA',422,213,13,'Narrow',730,accent,9)
 })
}
// A small woodcut-style print on the fourth leaf, above the greens.
function roots(){
 return pic('271 roots',268,328,(c,w,h)=>{
  c.fillStyle='#253f38';c.fillRect(0,0,w,h)
  const oval=(x,y,a,b,r,color)=>{
   c.beginPath();c.ellipse(x,y,a,b,r,0,pi*2);c.fillStyle=color;c.fill()
  }
  textFit(c,'LOCAL UNION',134,41,211,23,'Narrow',730,cream,7)
  for(let k=0;k<2;k++){
   c.save();c.translate(k?166:94,k?215:182);c.rotate(k?.42:-.327)
   const rind=k?'#ab3445':'#e49429',ring=k?'#e66759':'#ffce63'
   for(let j=-2;j<=2;j++){
    c.save();c.rotate(j*.383)
    oval(0,-77,14,35,.067,(j+k)%2?'#8fa367':'#a9b672')
    c.fillStyle='#dbcf9c';c.fillRect(-1.21,-97,2.42,78)
    for(let i=0;i<4;i++)for(let s of [-1,1])oval(6*s,-65-i*7,5,.67,-s*.79,'#647e56')
    c.restore()
   }
   c.beginPath();c.moveTo(-17,18);c.quadraticCurveTo(0,43,11,57)
   c.quadraticCurveTo(6,33,24,17);c.fillStyle=rind;c.fill()
   oval(0,0,43,35,0,rind)
   for(let i=0;i<3;i++){
    c.strokeStyle=ring;c.lineWidth=2.4
    c.beginPath();c.ellipse(0,0,13+10*i,8+10*i,-.18,.26,5.74);c.stroke()
   }
   c.restore()
  }
  textFit(c,'From the farm',134,301,227,26,'Serif',600,cream,0,true)
 })
}
function page(q,id,x,y,angle,w,h,l){
 const [a,b]=[w/2,h/2],z=.116
 const at=(u,v,d=z)=>q.p(x+cos(angle)*u-sin(angle)*v,y+sin(angle)*u+cos(angle)*v,d)
 q.b.quad(at(-a,-b),at(a,-b),at(a,b),at(-a,b),paper,M.SIGN,null,id===4?roots():sheet(id))
 if(l===2)for(let side of [-1,1]){
  const u=side*(a-.011),v=b-.011
  q.b.tube(at(u,v),at(u,v,z+.005),.0039,.0048,0xc49a61,M.METAL,7,true)
 }
}
export function displayCase(q,l,right){
 const brass=0x987752,bronzed=0x60472c,wood=0x62452d
 q.box(0,0,.058,.482,.807,.078,wood,M.PLANK)
 q.box(0,0,.094,.442,.767,.038,0x312b29,M.MATTE)
 // Recessed backboard with four pages behind a single sheet of glass.
 if(l){
  const d=right?1:-1
  page(q,right?4:0,-.11*d,.181,.021,.182,.259,l)
  page(q,right?3:2,-.11*d,-.132,-.013,.196,.258,l)
  page(q,right?1:4,.107*d,.167,-.008,.201,.266,l)
  page(q,right?2:1,.107*d,-.16,.016,.199,.263,l)
  q.front(0,.004,.161,.436,.741,0x210000,78)
 }
 for(let s of [-1,1]){
  q.box(.237*s,0,.115,.039,.824,.17,brass,M.METAL)
  q.box(0,.39*s,.129,.447,.041,.138,brass,M.METAL)
  q.box(.218*s,0,.185,.016,.747,.034,bronzed,M.METAL)
  q.box(0,s*.373,.187,.431,.014,.032,bronzed,M.METAL)
  if(l){
   q.box(.243*s,0,.196,.006,.805,.019,bronze,M.METAL)
   q.box(0,s*.396,.193,.43,.007,.015,bronze,M.METAL)
   q.pole(-.261,.131,s*.262-.042,.084,.013,bronze,M.METAL,.013,9)
   for(let u of [-1,1])q.ball(s*.233,u*.314,.199,.0041,bronze,M.METAL,.0041,.005,7)
  }
 }
 if(l){
  q.pipe([.228,0,.2],[.228,0,.216],.011,iron,M.METAL,.011,10)
  q.box(.228,0,.216,.002,.012,.003,brass,M.METAL)
 }
 q.box(0,.409,.151,.523,.057,.261,bronzed,M.METAL)
 q.box(0,.439,.16,.536,.016,.282,brass,M.METAL)
 q.box(0,.38,.232,.416,.013,.067,0xffbc57,M.GLOW)
}
