// Both transparent openings on Bryant look into the same shoe store.
// The next bay carries an applied graphic in a yellow frame. The
// screened bay and the separate door at the alley end are beyond it.
import {M,sin,cos} from './palette.js'
import {glazing} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {keenMark} from './keenFootwear.js'
const frame=0x3e3831,base=0x443d33,screen=0x9fadaa,bronze=0x877e70,light=0xe0dbce
const exhibit=()=>pic('garagePrint',473,339,(g,w,h)=>{
 const fade=g.createLinearGradient(0,0,0,h)
 fade.addColorStop(0,'#adc2be');fade.addColorStop(.53,'#f9e2b9');fade.addColorStop(1,'#9c8361')
 g.fillStyle=fade;g.fillRect(0,0,w,h)
 // Layers of the foothills behind a cut line of conifers.
 for(let i=0;i<5;i++){
  g.fillStyle=['#b8b497','#788577','#455f56','#26453e','#22392d'][i]
  const y=x=>(.337+.12*i+.099*cos(.014*x-i*2)+.034*sin(.028*x+i*.1)+.011*cos(x*.152))*h
  g.beginPath();g.moveTo(0,h)
  for(let x=0;x<=w;x++)g.lineTo(x,y(x))
  g.lineTo(w,h);g.fill()
  if(i<2)continue
  for(let j=0;j<117;j++){
   const x=j*4.21,H=(1.6+i*.604)*(6+5*sin(j*.44)*sin(j*1.4)),p=y(x)+4
   g.beginPath();g.moveTo(x-H*.197,p);g.lineTo(x,p-H);g.lineTo(x+H*.191,p);g.fill()
  }
 }
 textFit(g,'CLEANEST SHOES',w/2,h*.48,w*.798,h*.077,'Sans',748,'#fff9dd',5)
})
function officeLeaf(a,x,w,l){
 const d=a.sub(x,-.222)
 glazing(d,0,w,.173,2.784,1,frame,l,0,0,.079)
 d.box(0,.337,.014,w,.336,.119,frame,M.METAL)
 d.box(0,2.695,.016,w,.132,.104,frame,M.METAL)
 d.box(0,1.454,-.148,w,2.543,.024,0x556766,M.EGGSHELL)
 if(l){
  d.pole(-w*.32,.157,.916,.396,.016,bronze,M.CHROME)
  for(let y of [.958,1.283])d.pipe([-w*.32,y,0],[-w*.32,y,.157],.013,bronze,M.METAL)
  d.box(w*.35,2.511,.048,.19,.036,.117,bronze,M.METAL)
  d.box(-w*.327,.769,.023,.099,.159,.091,bronze,M.METAL)
  d.disk(-w*.327,.763,.072,.027,.027,frame,M.METAL)
 }
}
export function side278(a,j,w,l){
 if(j>=3){
  glazing(a,0,w,.177,3.683,2,frame,l,-.154,0,.073,.322)
  return
 }
 a.box(0,1.996,-.46,w,3.758,.042,0x746959,M.EGGSHELL)
 if(j===2){
  glazing(a,0,w,.196,3.685,2,frame,l,-.152,0,.067,.416)
  a.box(0,1.911,-.325,w,3.493,.046,0xe4a323,M.METAL)
  a.front(0,1.932,-.299,w-.547,3.087,0xffffff,M.SIGN,exhibit())
  sign(a,0,.912,-.291,.881,.268,keenMark())
  a.box(0,.191,-.163,w,.084,.335,base,M.STONE)
 }else{
  const offset=j===1?0:.647
  const open=w-offset*2
  glazing(a,offset,open,.246,3.673,2,frame,l,-.146,0,.076,.539)
  a.box(offset,.217,-.171,open,.157,.377,base,M.STONE)
  a.front(offset,1.978,-.315,open,3.454,screen,M.FABRIC)
  if(l){
   for(let x of [-1,1])a.box(offset+x*.244*open,1.986,-.302,.029,3.442,.035,0x899894,M.FABRIC)
   a.box(offset,.366,-.284,open,.048,.057,frame,M.METAL)
  }
  if(!j){
   const x=-w/2+.647
   officeLeaf(a,x,1.294,l)
   glazing(a,x,1.29,2.788,3.68,1,frame,l,-.213)
   a.box(-w/2-.164,1.393,.022,.146,.292,.076,frame,M.METAL)
  }
 }
}
// Set the glass, screens, jambs and head flashing inside the ashlar.
// The footprints leave only the narrow rear alley here.
export function rear278(q,i,l){
 let w=2.415
 q.box(0,2.012,-.453,w,3.768,.024,0x6e6561,M.EGGSHELL)
 if(i===-2){
  officeLeaf(q,-.541,1.329,l)
  glazing(q,.668,1.085,.231,2.786,1,frame,l,-.198)
  glazing(q,0,w,2.791,3.674,2,frame,l,-.198)
  q.box(.643,1.456,-.286,1.049,2.437,.016,screen,M.FABRIC)
  q.box(0,3.192,-.34,w,.933,.11,0x6b746f,M.FABRIC)
 }else{
  const split=i===2?.741:.567
  glazing(q,0,w,split,3.652,2,frame,l,-.218,2.746,.071,.517)
  q.box(0,(split+.156)/2,-.216,w,split-.156,.421,base,M.STONE)
  q.box(0,split,-.15,w,.057,.348,bronze,M.METAL)
  q.front(0,1.491+split/2,-.351,w,2.936-split,screen,M.FABRIC)
  q.box(0,split+.14,-.34,w,.034,.053,frame,M.METAL)
  if(l&&i===1){
   q.box(.429,1.186,-.046,.371,.41,.17,0x74675a,M.METAL)
   for(let k=0;k<8;k++)q.box(.43,1.047+k*.041,.041,.325,.014,.049,base,M.METAL)
   q.pipe([.46,.96,.058],[.46,.147,.058],.023,bronze,M.METAL)
  }
 }
}
