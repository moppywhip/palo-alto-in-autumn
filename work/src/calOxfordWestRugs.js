// The narrow shop between the papered corner and Sleepworld has
// its own red parapet, a dark squared valance and lettering across
// the end panel. There is no surviving copy in the old light box.
import {pi,M,cos,sin,tint} from './palette.js'
import {sign,pic} from './atlas.js'
import {room,entry,glazing} from './display.js'
import {canopy,entryCheeks} from './calOxfordWestCanvas.js'
import {front,face,cuts,block,lid,chalk,bronze,ledge} from './calOxfordWestPlan.js'

const claret=0x442e2c,brown=0x412925,clay=0xb26850,brick=0xb6775c,
 parchment=0xeaddbe,olive=0x77674e
function medallion(i){
 return pic('2086 runner '+i,123,218,(c,w,h)=>{
  const [wine,sea,gold,cream]=i?['#953d38','#243143','#ba7b45','#dbceb2']:
   ['#722523','#42575d','#d5a568','#e9dbc4']
  for(let [r,color]of [[0,wine],[3,cream],[5,sea],[12,gold],[13,wine],[16,cream],[18,i?sea:wine]]){
   c.fillStyle=color;c.fillRect(r,r,w-r*2,h-r*2)
  }
  const petal=(x,y,r,color)=>{
   c.fillStyle=color;c.beginPath()
   for(let j=0;j<16;j++){
    const u=x+cos(pi*j/8)*r*(j%2?.59:1),v=y+sin(pi*j/8)*r*(j%2?.59:1)
    if(j)c.lineTo(u,v)
    else c.moveTo(u,v)
   }
   c.closePath();c.fill()
  }
  for(let j=0;j<20;j++)for(let x of [8.5,w-8.5]){
   petal(x,9+j*10.51,3.41,j%2?gold:cream)
  }
  for(let j=0;j<10;j++)for(let y of [9,h-9])petal(14+j*10.5,y,3.2,cream)
  for(let j=0;j<12;j++)for(let k=0;k<6;k++)
   petal(26+k*14.13,26+j*15.13,4.3,(j+k)%2?gold:cream)
  for(let y of i?[63,155]:[109]){
   for(let [r,color]of [[43,gold],[39,i?wine:sea],[25,cream],[21,wine],[11,gold],[5,sea]])
    petal(w*.5,y,r,color)
  }
 })
}
function rear(q,l){
 room(q,9.562,3.217,5.316,0x87715c,0x857264,0xae9e89,.163)
 if(!l)return
 // Only a narrow strip of the hangings reads above the screens.
 for(let [i,x]of [-3.636,-1.952,2.134,3.864].entries()){
  const r=q.sub(x,-2.331,.021*sin(x))
  r.pipe([-.806,2.823,0],[.806,2.823,0],.029,olive,M.METAL,.029,6)
  r.front(0,1.654,.018,1.357,2.328,0xfff9ef,M.SIGN,medallion(i%2))
  if(l===2)for(let j=0;j<23;j++)r.front(-.649+j*.0587,.466,.02,.022,.051,parchment,M.FABRIC)
 }
}
function pane(q,l,a,b,n){
 const w=b-a,x=(a+b)/2
 glazing(q,x,w,.504,3.172,n,bronze,l,-.059,0,.057,.387)
 q.box(x,.244,-.111,w+.068,.511,.249,brick,M.BRICK,13)
 q.box(x,.487,.015,w+.093,.061,.147,0xb08972,M.STONE,61)
 for(let j=0;j<n;j++){
  const u=a+w*(j+.5)/n
  q.front(u,1.471,-.127,w/n-.024,2.006,tint(0xabb5b3,.913+.084*cos(4*j)),M.MATTE)
  if(!l)continue
  q.front(u,2.461,-.119,w/n-.042,.017,0xc3c3b8,M.MATTE)
  q.front(u,1.226,-.108,w/n-.052,.011,0x99a3a0,M.MATTE)
 }
}
export function rugShop(f,l,g){
 const x=.521,w=1.616
 if(g)return block(g,f,1,x,w,.373)
 const q=front(f,1),e=q.len/2
 lid(f,l,1)
 rear(q,l)
 for(const [u,v]of [[-e+.012,-4.557],[-.677,-.279],[1.319,1.698],[4.45,e-.012]])
  q.box((u+v)/2,1.611,-.167,v-u,3.262,.375,brick,M.BRICK,13)
 pane(q,l,-4.559,-.679,3)
 pane(q,l,1.695,4.461,2)
 entryCheeks(q,l,x,w,.387,3.18,brick,M.BRICK)
 entry(q,x,-.389,1.474,3.17,bronze,l,'2086',false,2.507,ledge)
 q.front(x,1.345,-.468,1.406,2.181,0xb6bcb7,M.MATTE)
 q.box(0,4.984,-.197,q.len-.014,3.708,.408,clay,M.STUCCO,15)
 q.box(0,6.892,-.194,q.len-.027,.138,.548,0x7a6052,M.METAL,61)
 // The rectangular cabinet is still visible above the valance.
 q.box(.115,5.984,.143,5.314,.799,.291,brown,M.METAL,61)
 q.front(.115,5.985,.296,5.085,.611,0xb0a38b,M.MATTE)
 if(l)for(let j=0;j<7;j++)
  q.front(.115+(j-3)*.711,5.972,.297,.012,.481,0x9c907e,M.MATTE)
 const path=[face(cuts[1]-.042),face(cuts[2]+.161)]
 canopy(f,l,path,3.138,4.507,.698,1.518,claret,true)
 sign(q,-.009,3.871,1.528,7.269,1.112,'JALILI RUG GALLERY',chalk,'Times New Roman',600,1,false,true)
 const r=q.sub(e-.16,.753,-pi/2)
 sign(r,0,3.916,.009,1.336,.448,'RUGS',chalk,'Times New Roman',600,2)
 if(!l)return
 for(let x of [-3.227,-.091,3.242]){
  q.pole(x,.568,3.107,.036,.113,bronze,M.METAL,.118,9)
  q.pole(x,.568,3.101,.011,.093,0xffe7b8,M.MATTE,.099,8)
 }
}
