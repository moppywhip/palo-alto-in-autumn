// The products in the 230 University displays are little freestanding
// meshes. Lofted chamfered profiles let the pockets, handles and straps
// follow the cloth without turning the pack wall into a grid of bricks.
import {pi,TAU,M,tint,cos,sin} from './palette.js'
import {pic} from './atlas.js'
import {paper,silver} from './millwork.js'

export const pine=0xd3ad7c,moss=0x566049,sky=0x589799,deep=0x28394a,brick=0x883738,gold=0xbf8436
export const hues=[0x3d6967,0xca6929,0xb44c3e,0x715b43,0xe1d7c3,0x424242,0x6e754e,0x705669,0x242e38,0x95aa93,0x24677f,0xaf8835]
// The smaller display bags have the same detachable handles and patches.
export function scaled(f,scale,draw){
 const first=f.b.vi
 draw(f)
 const data=f.b.v
 for(let i=first*5;i<f.b.vi*5;i+=5){
  data[i]=f.x+(data[i]-f.x)*scale
  data[i+1]=f.y+(data[i+1]-f.y)*scale
  data[i+2]=f.z+(data[i+2]-f.z)*scale
 }
}
const brass=0xbf9663,black=0x26252a,shadow=0x191a1c
export function crest(){
 return pic('fox 230',168,168,(g,w,h)=>{
  g.scale(1.2,1.2)
  g.fillStyle='#cb2731';g.beginPath();g.arc(70,70,67,0,TAU);g.fill()
  g.beginPath();g.moveTo(23,77);g.quadraticCurveTo(14,14,84,16);g.bezierCurveTo(134,21,141,101,82,120)
  g.bezierCurveTo(52,129,41,114,52,89);g.lineTo(64,91);g.bezierCurveTo(57,132,119,84,86,62)
  g.lineTo(69,43);g.lineTo(68,62);g.lineTo(61,61);g.lineTo(43,46);g.lineTo(46,64);g.quadraticCurveTo(38,78,23,77)
  g.fillStyle='#fff5eb';g.fill();g.fillStyle='#cd252c';g.beginPath();g.arc(62,76,5,0,TAU);g.fill()
 })
}
function form(f,p,c,mat=M.FABRIC,cut=.242){
 let prev
 for(let [y,w,d,z=0,k=1]of p){
  let a=w*(1-cut),b=d*(1-cut)
  let next=[[-a,d],[a,d],[w,b],[w,-b],[a,-d],[-a,-d],[-w,-b],[-w,b]].map(([x,q])=>f.p(x,y,z+q))
  if(prev)for(let j=0;j<8;j++){
   let t=(j+1)%8
   f.b.quad(prev[j],prev[t],next[t],next[j],tint(c,k),mat)
  }
  else f.flat(0,y+.0005,z,w*1.67,d*1.584,tint(c,.722),mat)
  prev=next
 }
 f.b.quad(prev[0],prev[1],prev[4],prev[5],tint(c,1.054),mat)
 f.b.tri(prev[1],prev[2],prev[3],c,mat)
 f.b.tri(prev[1],prev[3],prev[4],c,mat)
 f.b.tri(prev[5],prev[6],prev[7],c,mat)
 f.b.tri(prev[5],prev[7],prev[0],c,mat)
}
export function pack(f,c,l,hero=false){
 const seam=tint(c,.747),handle=tint(c,.824),web=tint(c,1.087)
 if(!l){
  f.box(0,.204,0,.295,.407,.167,c,M.FABRIC)
  f.disk(0,.282,.089,.044,.043,paper,M.MATTE,7)
  return
 }
 form(f,[[0,.12,.062],[.027,.146,.08],[.318,.147,.078],[.369,.129,.072],[.384,.102,.061]],c)
 form(f,[[.026,.098,.032,.098],[.044,.119,.036,.098],[.151,.119,.032,.099],[.169,.112,.026,.099]],tint(c,1.093))
 f.front(0,.147,.134,.173,.008,seam)
 if(l===2)for(let i=0;i<9;i++)f.front(-.073+i*.018,.156,.135,.01,.002,web)
 f.box(.075,.133,.14,.012,.029,.009,brass,M.METAL)
 for(let z of hero?[-.046,.046]:[.006]){
  f.box(0,.437,z,.111,.023,.014,handle,M.FABRIC)
  for(let k of [-1,1]){
   f.beam([k*.076,.357,z],[k*.046,.437,z],.018,.011,handle,M.FABRIC)
   if(l===2&&hero)f.beam([k*.061,.412,z+.006],[k*.042,.431,z+.006],.008,.003,web,M.FABRIC)
  }
 }
 for(let k of [-1,1]){
  f.box(k*.144,.127,0,.023,.189,.117,seam,M.FABRIC,31)
  if(l===2){
   f.box(k*.152,.222,0,.022,.011,.115,web,M.FABRIC)
   f.beam([k*.106,.17,.082],[k*.09,.352,.079],.011,.009,seam,M.FABRIC)
   if(hero){
    f.beam([k*.069,.351,.076],[k*.066,.262,.083],.022,.012,handle,M.FABRIC)
    f.beam([k*.099,.054,-.073],[k*.123,.141,-.113],.035,.017,handle,M.FABRIC)
    f.beam([k*.123,.141,-.113],[k*.083,.344,-.087],.038,.017,handle,M.FABRIC)
    f.box(k*.107,.324,.083,.012,.039,.011,brass,M.METAL)
   }
  }
 }
 if(hero&&l===2)f.box(.003,.436,.001,.048,.026,.12,seam,M.FABRIC)
 if(l===2){
  f.front(.018,.321,.082,.151,.004,web,M.FABRIC)
  for(let s of [-1,1]){
   f.beam([s*.135,.076,.076],[s*.134,.309,.075],.008,.011,web,M.FABRIC)
   f.beam([s*.134,.31,.075],[s*.112,.361,.069],.008,.011,web,M.FABRIC)
  }
 }
 f.disk(0,.275,.083,.04,.04,0xfff7ed,M.MATTE,hero?17:12)
 if(l===2)f.front(0,.274,.085,.057,.056,0xffffff,M.SIGN,crest())
}
export function trekking(f,c,l){
 const detail=tint(c,.716),tr=tint(c,1.149)
 form(f,[[0,.12,.09],[.093,.161,.121],[.412,.149,.134,-.012],[.521,.12,.091,-.033]],c)
 f.box(0,.046,.023,.241,.072,.201,detail,M.FABRIC,31)
 if(l===2){
  form(f,[[.159,.096,.026,.133],[.362,.101,.034,.135],[.409,.085,.024,.13]],tr)
  form(f,[[.395,.136,.126],[.463,.158,.142],[.539,.119,.117,-.026]],detail)
  f.front(0,.308,.171,.052,.032,brass)
  for(let s of [-1,1]){
   let x=.081*s
   f.beam([x,.106,.132],[x,.453,.148],.016,.018,shadow,M.FABRIC)
   f.box(x,.375,.155,.032,.041,.019,black,M.METAL)
   f.box(x,.367,.163,.026,.023,.01,silver,M.METAL)
   f.pole(s*.153,.002,.056,.179,.046,detail,M.FABRIC,.059,7)
  }
 }else f.box(0,.436,0,.298,.131,.204,detail,M.FABRIC)
}
export function folded(f,c,l,n){
 for(let i=0;i<n;i++){
  let q=f.sub(cos(i*4)*.016,sin(i*4.07)*.007,cos(i*7)*.055,i*.061)
  let k=tint(c,.963+i*.026)
  q.box(0,.031,0,.318,.058,.316,k,M.FABRIC,31)
  if(l===2){
   q.pipe([-.157,.032,.154],[.159,.032,.154],.032,tint(k,.931),M.FABRIC,.03,6)
   if(i===n-1){
    q.box(.09,.066,.017,.116,.018,.27,tint(c,.872),M.FABRIC,31)
    q.box(-.008,.064,.159,.067,.007,.071,0xe4d2bd,M.MATTE,31)
    q.front(.002,.039,.189,.041,.03,paper)
   }
  }
 }
}
// A slim hanging profile for the shirts on long rails and substantial
// down-filled sleeves and a folded hood for the outward-facing samples.
export function jacket(f,c,l,hood=false,packed=false){
 let d=packed?.053:.106,sleeve=packed?.055:.081,detail=tint(c,.786),trim=tint(c,1.096)
 if(l===2||!packed){
  form(f,[[.033,.199,d*.838],[.201,.177,d,0,.937],[.514,.206,d],[.602,.206,d*.931],[.668,.098,d*.727]],c)
  f.pole(0,0,.631,.09,hood?.107:.088,detail,M.FABRIC,.097,8)
  if(hood)f.ball(0,.625,-d*.667,.132,trim,M.FABRIC,.113,d*.86,7)
 }else f.box(0,.333,0,.388,.599,d*2,c,M.FABRIC)
 for(let s of [-1,1]){
  let a=[s*.181,.566,0],b=[s*.243,.308,.009],t=[s*.26,.038,.027]
  if(packed)f.pipe(a,t,sleeve*1.16,c,M.FABRIC,sleeve*.766,6)
  else{
   f.pipe(a,b,sleeve*1.092,c,M.FABRIC,sleeve,9)
   f.pipe(b,t,sleeve,c,M.FABRIC,sleeve*.748,8)
   f.pipe([s*.261,.061,.025],[s*.261,.007,.029],sleeve*.798,detail,M.FABRIC,sleeve*.73,8)
   f.ball(a[0],a[1],a[2],.078,c,M.FABRIC,.074,.084,8)
   f.beam([s*.067,.151,d+.005],[s*.137,.274,d+.005],.012,.006,detail,M.FABRIC)
   if(l===2){
    f.box(s*.093,.443,d+.002,.094,.106,.011,trim,M.FABRIC)
    f.box(s*.093,.481,d+.011,.107,.031,.013,detail,M.FABRIC)
   }
  }
 }
 if(l===2||!packed){
  f.box(.001,.393,d+.003,.015,.53,.012,detail,M.FABRIC)
  f.front(.001,.318,d+.011,.007,.491,black,M.METAL)
  f.front(.068,.533,d+.008,.043,.031,0xc79152)
 }
 f.pole(0,0,.689,.106,.008,silver,M.METAL,.008,5)
}
function checked(){
 return pic('230 plaid',126,126,(g,w,h)=>{
  g.fillStyle='#963e28';g.fillRect(0,0,w,h)
  g.fillStyle='#512c30'
  for(let j=0;j<3;j++){
   let d=j*42
   for(let i=0;i<2;i++){
    g.fillStyle=i?'#44232a':'#613234'
    g.fillRect(d+3+6*i,0,7,w);g.fillRect(0,d+3+6*i,w,6)
   }
   g.fillStyle='#d18751';g.fillRect(d+26,0,1,w);g.fillRect(0,d+26,w,2)
   g.fillStyle='#361f29'
   for(let i=0;i<3;i++)g.fillRect(d+3,3+i*42,12,11)
  }
 })
}
export function mannequin(f,l,style){
 const check=style===0,cap=style===1,c=check?0xaa452b:cap?0x4771a0:0xb68042
 const pants=check?0x303642:cap?0x424749:0x434E41,shoe=cap?0x453834:0x212529
 f.box(0,.023,0,.421,.041,.389,trimSteel,M.METAL)
 for(let s of [-1,1]){
  let x=.126*s,z=s*.029
  const foot=f.sub(x,z,-s*.153)
  foot.ball(0,.092,.065,.082,shoe,M.FABRIC,.055,.171,9)
  foot.ball(0,.078,.069,.084,black,M.FABRIC,.039,.176,8)
  foot.pole(0,.003,.089,.128,.079,shoe,M.FABRIC,.078,7)
  if(l===2)for(let j=0;j<3;j++)foot.box(0,.132+j*.016,.112-j*.017,.103,.011,.014,brass,M.FABRIC)
  f.pipe([x,.151,z],[s*.119,.495,z*.963],.065,pants,M.FABRIC,.084,9)
  f.pipe([s*.119,.474,z*.963],[s*.083,.942,0],.087,pants,M.FABRIC,.114,9)
 }
 f.ball(0,.932,0,.199,pants,M.FABRIC,.133,.124,8)
 jacket(f.sub(0,0,0,.914),c,l,!check)
 f.pole(0,0,1.482,.207,.062,paper,M.MATTE,.064,9)
 f.ball(0,1.725,.041,.093,paper,M.MATTE,.126,.101,12)
 f.ball(0,1.666,.059,.074,0xeae4dd,M.MATTE,.078,.086,10)
 for(let s of [-1,1]){
  f.ball(s*.073,1.712,.041,.03,0xe9e2da,M.MATTE,.043,.033,8)
  f.ball(s*.254,.871,.053,.04,paper,M.MATTE,.088,.043,8)
 }
 if(check){
  f.front(0,1.242,.118,.301,.538,paper,M.SIGN,checked())
  f.box(0,1.247,.124,.016,.561,.011,0x543233)
  if(l===2)for(let s of [-1,1]){
   f.beam([0,1.471,.124],[s*.071,1.573,.112],.031,.025,0x593932,M.FABRIC)
   for(let i=0;i<6;i++){
    const y=1.472-.083*i,x=s*(.19+.013*i)
    f.pole(x,.014,y-.054,.033,.081-i*.002,0x673332,M.FABRIC,.082-i*.002,8)
   }
  }
  for(let s of [-1,1])f.front(s*.096,1.343,.126,.071,.073,paper,M.SIGN,checked())
  for(let j=0;j<6;j++)f.disk(0,1.028+j*.089,.133,.005,.005,brass,M.METAL,6)
  f.ball(0,1.829,.012,.122,0xd0913d,M.FABRIC,.104,.13,12)
  f.pole(0,.016,1.772,.071,.128,0xae7128,M.FABRIC,.127,14)
  if(l===2)for(let j=0;j<23;j++){
   let a=TAU*j/23
   f.pole(.127*cos(a),.016+.127*sin(a),1.776,.063,.006,0x986223,M.FABRIC,.006,4)
  }
 }else{
  let lid=cap?0xb29165:0x2b3a36
  f.ball(0,1.834,.009,.119,lid,M.FABRIC,.084,.123,10)
  f.ball(0,1.793,.143,.137,lid,M.FABRIC,.013,.092,11)
  f.front(0,1.829,.136,.061,.042,0x412a23)
  f.front(0,1.829,.137,.042,.036,paper,M.SIGN,crest())
  if(cap){
   trekking(f.sub(.007,-.192,pi,1.021),0x4b5156,l)
   for(let s of [-1,1]){
    let x=.152*s
    f.beam([x*.862,1.556,-.178],[x,1.581,.069],.052,.048,0x44494c,M.FABRIC)
    f.beam([x,1.581,.083],[x*.893,1.354,.132],.056,.044,0x474d52,M.FABRIC)
    f.beam([x*.893,1.36,.135],[x*1.419,1.152,.069],.036,.026,0x4c5255,M.FABRIC)
    f.box(x,1.429,.151,.038,.06,.031,black,M.METAL)
   }
   for(let [y,w]of [[1.393,.287],[1.089,.42]]){
    f.box(0,y,.142,w,.039,.016,0x50565d,M.FABRIC)
    f.box(0,y,.151,.063,.041,.022,black,M.METAL)
   }
  }
 }
}
const trimSteel=0x666664
