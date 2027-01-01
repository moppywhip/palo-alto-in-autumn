// The three-car drive on Oxford has a timber gallery above the garage
// doors, with stairs along the face and a second deck turned toward Yale.
import {M,pi,rng} from './palette.js'
import {ash,apron,site,wall} from './calAshPlan.js'
import {lot,row,tarmac,hedge} from './calYaleLots.js'
import {facet,square} from './willowApproachCraft.js'
import {service,pane,downpipe} from './calAshMasonry.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {oxfordStop} from './calYaleEastHomesWire.js'
import {tuft,bush} from './garden.js'

const frame=f=>f.sub(-296.797,-295.611,pi)
const f=ash(null),q=frame(f),p=apron(),w=7.629,d=9.109
const plaster=0xddcdb1,ivory=0xece3ce,shade=0x565047,red=0x814632,rose=0x915842
const glass=0x566264,tile=0x615850,cream=0xe4ded0,trim=0x674739
const east=-3.583,west=1.354,n=16,t=.283,h=2.809,y0=.169,dh=(h-y0)/n,b=west+n*t
const cars=lot(row(-291.654,-299.397,-2.658,.013,pi/2+.007,[[0,2],[2,0],[10,5,true]],5.511,false))
p.put(f,[-298.268,-301.964,-289.746,-301.933,-289.423,-295.325,-298.587,-295.071],tarmac,0x948e86,M.CONCRETE)
p.put(f,[-303.412,-301.986,-298.349,-301.955,-298.511,-295.315,-303.471,-295.294],y0,0xb8aca0,M.CONCRETE)
p.put(f,[-303.008,-301.887,-303.876,-301.892,-308.378,-301.019,-308.641,-295.257,-303.906,-295.288],.154,0x81654b,M.SOIL)
p.slab(-308.664,-304.291,-295.41,-282.153,0x71533b,M.SOIL,.155)
p.slab(-309.302,-304.136,-290.17,-289.024,0xbeb6a7,M.CONCRETE,.171)
p.slab(-304.521,-288.116,-285.97,-282.115,0x8b7863,M.GRAVEL,.151)
p.slab(-289.567,-286.176,-301.938,-295.031,0x73543c,M.SOIL,.15)
p.put(q,square(.5*(east+west),.832,west-east,1.624),h,rose,M.PLANK,h-.163,1)
for(let j=0;j<n;j++){
 const top=y0+dh*(j+1)
 p.put(q,square(b-(j+.5)*t,.858,t,1.496),top,red,M.PLANK,top-dh,3)
}

function hipped(a,l){
 const W=w+.446,F=.423,B=-d-.527,mid=(F+B)/2,V=(F-B)/2,A=W-V
 const eave=5.172,peak=6.585,rate=(peak-eave)/V
 for(let s of [-1,1]){
  const z=mid+s*V
  facet(a,[-W,z,W,z,A,mid,-A,mid],(x,v)=>peak-s*(v-mid)*rate,tile,M.SHAKE,.105,shade)
  facet(a,[W*s,F,W*s,B,A*s,mid],x=>eave+(W-s*x)*rate,tile,M.SHAKE,.106,shade)
  a.box(0,eave-.033,z,W*2+.017,.123,.08,ivory,M.PLANK)
  a.box(s*W,eave-.04,mid,.132,.136,V*2+.066,ivory,M.PLANK)
  for(let v of [F,B])a.beam([s*W,eave+.021,v],[s*A,peak+.017,mid],.083,.091,tile,M.SHAKE)
  if(l){
   for(let j=-8;j<=8;j++)a.box(j*.909,eave-.128,z-.193*s,.087,.089,.481,shade,M.PLANK)
   for(let j=-5;j<=5;j++)a.box(s*(W-.214),eave-.125,mid+.802*j,.487,.097,.085,shade,M.PLANK)
  }
 }
 a.box(0,peak+.023,mid,A*2+.022,.066,.151,tile,M.SHAKE)
 for(let [x,z]of [[-4.413,-1.84],[-.064,-2.641],[3.892,-2.457],[5.17,-5.17]]){
  const y=eave+Math.min(W-Math.abs(x),V-Math.abs(z-mid))*rate
  a.pole(x,z,y-.112,.468,.085,0x928e83,M.METAL,.078,8)
  if(l)a.pole(x,z,y+.284,.089,.147,ivory,M.METAL,.123,9)
 }
}
function timber(a,l,len){
 const y=h+.523,n=Math.ceil(len/1.911)
 for(let j=0;j<=n;j++)a.box((j/n-.5)*len,y,.005,.125,1.201,.128,trim,M.PLANK)
 a.box(0,h+1.105,.029,len+.182,.093,.205,red,M.PLANK)
 if(!l){a.box(0,y,.053,len+.136,1.034,.092,red,M.PLANK);return}
 for(let i=0;i<8;i++)a.box(0,h+.064+i*.138,.085,len+.116,.123,.077,i%3?red:rose,M.PLANK)
}
function gallery(a,l){
 const c=(east+west)/2,L=west-east
 a.box(c,h-.218,.794,L+.126,.142,1.754,trim,M.PLANK,47)
 for(let x of [east+.041,west-.065])a.box(x,1.32,1.361,.143,2.549,.168,trim,M.PLANK,15)
 timber(a.sub(c,1.594),l,L)
 timber(a.sub(east,.693,pi/2),l,1.381)
 a.box(east,h+.538,1.482,.188,1.155,.134,trim,M.PLANK)
 for(let z of [.193,1.536]){
  for(let x of [b,b-t*7,b-t*12,west]){
   const y=y0+dh*(b-x)/t
   a.box(x,Math.max(0,y-.035)+.533,z,.121,1.217,.118,trim,M.PLANK)
  }
  for(let k=1;k<=6;k++){
   const offset=k*.174
   a.beam([b,y0+offset,z+.014],[west,h+offset,z+.014],.134,.073,k%3?red:rose,M.PLANK)
  }
  a.beam([b+.079,y0+1.105,z],[west,h+1.159,z],.093,.184,red,M.PLANK)
  a.beam([b+.048,y0-.026,z],[west,h-.175,z],.191,.102,trim,M.PLANK)
 }
 // No open tunnel beneath the steps. The storage recess is boarded in.
 for(let j=0;j<n;j++){
  const H=j*dh
  if(j)a.box(b-(j+.5)*t,.075+H/2,.852,t,.167+H,1.302,trim,M.VERTICAL_SIDING,3)
 }
 a.box(west+.078,1.348,.821,.199,2.579,1.411,shade,M.VERTICAL_SIDING,8)
 if(l){
  for(let x of [-3.207,-1.06,.753]){
   const t=a.sub(x,.269)
   t.pole(0,0,h-.026,.307,.126,0x995c44,M.GLAZE,.191,7)
   bush(t,0,h+.262,0,.223,.288,0x425a2b,rng(Math.floor((4+x)*135)),l,x<0?0xe2b592:0)
  }
 }
}
function apartment(a,l){
 a.box(0,2.548,-d*.5,w*2,5.245,d,plaster,M.STUCCO,15)
 hipped(a,l)
 for(let j=0;j<3;j++){
  const x=-5.382+2.729*j
  a.box(x,1.26,.024,2.554,2.252,.143,shade,M.METAL,29)
  a.front(x,1.261,.104,2.467,2.162,0x785741,M.VERTICAL_SIDING)
  if(l){
   for(let k=1;k<4;k++)a.box(x,.155+k*.547,.119,2.46,.02,.025,shade,M.METAL,29)
   a.box(x,.976,.142,.223,.054,.053,0xa49477,M.CHROME)
  }
 }
 a.box(-2.632,2.462,.084,8.341,.204,.223,plaster,M.STUCCO)
 for(let x of [-5.283,-3.267,2.17,5.595]){
  const wide=x<-4||x>4
  pane(a,l,x,4.067,.043,wide?1.556:1.152,1.389,cream,glass,wide?2:1,wide?2:1,x>0)
 }
 pane(a,l,-1.451,3.989,.045,2.213,1.486,cream,glass,1,3,true)
 service(a.sub(.454,0,0,h-.116),l,0,.051,shade,.923,2.07)
 pane(a,l,.46,4.321,.139,.552,.791,cream,glass,2,1)
 gallery(a,l)
 const back=a.sub(0,-d,pi),side=a.sub(-w,-d/2,pi/2)
 for(let x of [-5.66,-1.622,2.046,5.362]){
  for(let y of [1.447,4.112])pane(back,l,x,y,.039,2.123,1.427,cream,glass,2,2,x<0)
 }
 for(let x of [-2.102,1.632]){
  pane(side,l,x,4.015,.047,1.372,1.327,cream,glass,1,2,x<0)
  pane(side,l,x,1.619,.041,1.364,.832,cream,glass,1,2,x>0)
 }
 for(let x of [-7.506,7.423])downpipe(a,l,x,5.088)
}
function yaleSide(a,l){
 const b=a.sub(w,-d/2,-pi/2)
 // Looking from Yale, the apartment gate falls left of the pergola.
 pane(b,l,-2.712,1.823,.043,1.389,.807,cream,glass,1,1)
 pane(b,l,.249,4.018,.044,1.482,1.347,cream,glass,1,2,true)
 pane(b,l,2.668,4.062,.052,1.839,1.44,cream,glass,1,2)
 pane(b,l,2.012,1.387,.046,2.482,2.205,cream,glass,1,3,true)
 service(b,l,-.201,.058,shade)
 b.box(1.527,h-.194,.846,5.156,.365,1.782,trim,M.PLANK,63)
 for(let x of [-.863,3.943])b.box(x,1.333,1.414,.126,2.582,.144,ivory,M.PLANK)
 timber(b.sub(1.542,1.706),l,4.949)
 for(let s of [-1,1])timber(b.sub(1.532+s*2.509,.747,-s*pi/2),l,1.494)
 b.box(2.247,2.311,2.191,3.488,.169,.103,cream,M.PLANK)
 for(let j=0;j<14;j++)b.box(.561+j*.258,2.418,1.716,.065,.121,1.447,ivory,M.PLANK,63)
}
function gate(f,l,g){
 const a=f.sub(-308.271,-289.602,pi/2)
 if(g){
  g.rect(a,.092,0,10.715,.167,.056)
  wall(g,f,-308.293,-294.78,-306.434,-296.214,.076)
 }else{
  a.box(0,.747,.017,1.173,1.17,.126,0x7f563c,M.VERTICAL_SIDING,31)
  a.box(.64,1.299,.097,.147,.336,.113,cream,M.METAL)
  a.ball(-.437,1.024,.109,.047,shade,M.METAL,.06,.065,7)
  for(let s of [-1,1]){
   for(let j=0;j<4;j++){
    const x=s*(.631+j*1.552)
    a.box(x,.813,-.069,.113,1.347,.139,trim,M.PLANK)
   }
   for(let j=0;j<=4;j++)a.box(2.971*s,.248+j*.253,.016,4.697,.041,.061,0x987f69,M.PLANK)
   if(l)for(let j=1;j<15;j++)a.box(s*(.634+.311*j),.739,.005,.02,1.04,.016,shade,M.METAL,15)
  }
 }
 woodFence(f,l,g,[-308.204,-284.252],[-303.419,-281.926],1.529)
 woodFence(f,l,g,[-303.488,-281.956],[-287.175,-282.028],1.604)
 woodFence(f,l,g,[-287.134,-282.044],[-287.051,-301.558],1.918)
 hedge(f,g,l,-307.731,-294.713,-307.665,-290.921,.826,1.713,.155)
 hedge(f,g,l,-307.708,-288.342,-307.694,-284.311,.791,1.461,.156)
 hedge(f,g,l,-288.474,-299.869,-288.423,-294.893,1.077,1.794,.145)
 hedge(f,g,l,-307.116,-295.737,-304.257,-298.373,1.166,.817,.153)
 if(!l||g)return
 const r=rng(111)
 for(let i=0;i<=16;i++){
  const x=-308.488+.05*r(),z=-294.545+i*.621
  if(z< -290.266||z> -288.941)tuft(f,x,.156,z,.343,.26+r()*.251,0x7b7f4d,r)
 }
 for(let j=0;j<8;j++){
  bush(f,-304.763+r(),.167,-295.959-r()*4.197,.414,.53+r()*.412,0x5a6636,r,l,0)
  tuft(f,-289.225,.159,-300.999+.73*j,.671,.433,0x8f7740,r)
 }
}
function draw(f,l,g){
 const a=frame(f)
 oxfordStop(f,l,g)
 gate(f,l,g)
 if(g){
  cars.block(g)
  g.rect(a,0,-d/2,2*w,d,.036)
  wall(g,a,east,.033,east,1.611,.078)
  wall(g,a,east,1.6,b,1.6,.065)
  for(let x of [-.859,3.935])g.rect(a,w+1.413,-x-d*.5,.141,.149,.057)
  return
 }
 apartment(a,l)
 yaleSide(a,l)
}
export const galleryHome={...site(44429,draw,(f,g)=>draw(f,0,g),p),extra:cars.add}
