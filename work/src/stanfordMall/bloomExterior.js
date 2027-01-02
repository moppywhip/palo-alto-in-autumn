import {M,pi,TAU,sin,cos,rng,ceil,floor,max,min,tint} from '../palette.js'
import {glazing,glass} from '../display.js'
import {pic,sign,textFit} from '../atlas.js'
import {bush} from '../garden.js'
import {point,local,site,along} from './axis.js'
import {brass,chrome,black,milk,glow,span,wall,rail,boards,canopy,openPair,vents,soffitLamp} from './shopfront.js'
import {handbag,form,shoe,necklace,silk,suede} from './merch.js'
import {bw,bd,bloom,face,bloomOutline} from './bloomPlan.js'

const bone=0xf1efe7,ink=0x222326,bluestone=0x353639,ivory=0xf8f7f0,salt=0xdeeff4
const frame=0x706e67,metal=0x908d84,lin=0xcbbaa6,bronze=0xbbae92,umber=0x93553b
const panelBase=2.892,top=15.068,seam=.033,halfDoor=2.742
// Thin circular lettering with the two linked bowls. The midnight face
// stands just proud of a separate rear glow and mounting rail.
function bloomMark(inset){
 return pic('ssc.bloom.'+(inset?'halo':'face'),666,108,(g,w,h)=>{
  g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=inset?10.7:7.9;g.lineJoin='round'
  const arc=(x,y,r,a=0,b=TAU)=>{g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
  const bar=(x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
  g.save();g.translate(9,2)
  // b, l, linked o’s, m, i, n
  arc(25,55,23);bar(2,9,2,54);bar(64,9,64,79)
  arc(105,55,23);arc(133,55,23)
  for(let x of [169,200,231])bar(x,47,x,79)
  arc(184.5,47,15.5,pi,TAU);arc(215.5,47,15.5,pi,TAU)
  bar(246,32,246,79);g.beginPath();g.arc(246,19,5.3,0,TAU);g.fill()
  for(let x of [262,300])bar(x,50,x,79)
  arc(281,50,19,pi,TAU)
  // g d a l e s
  arc(336,55,23);bar(359,54,359,78);arc(336,77,23,0,pi*.911)
  arc(395,55,23);bar(418,9,418,78)
  arc(454,55,23);bar(477,54,477,79);bar(493,9,493,79)
  arc(530,55,23,.293,TAU-.069);bar(508,54,556,54)
  g.beginPath();g.moveTo(599,42);g.bezierCurveTo(593,23,560,31,569,46);g.bezierCurveTo(573,55,601,53,600,66);g.bezierCurveTo(599,81,570,83,565,67);g.stroke()
  g.restore()
 })
}
function word(f,x,y,z,w,small=false){
 const h=w*.159
 const q=f.sub(x+.041*w,z)
 if(small){
  q.front(0,y,0,w,h,milk,M.LIT,bloomMark(false),1.36)
 }else{
  q.front(0,y,0,w,h,0xf9eddb,M.LIT,bloomMark(true),1.065)
  q.front(0,y,.034,w,h,0x1b1c20,M.SIGN,bloomMark(false))
  q.front(0,y,.078,w,h,0x1d1c1d,M.SIGN,bloomMark(false))
 }
}
// Five courses of sand-finished mineral panels are staggered by the
// width of an upper window bay. The occasional punch has a deep reveal.
function plates(f,x,X,i,right,l){
 const w=X-x,d=(top-panelBase)/5
 const seed=i*49+(right?213:39),R=rng(seed)
 const pattern=[
  [[.117,1],[.259,2],[.839,1],[.556,3],[.254,1]],
  [[.641,2],[.302,3],[.692,1],[.527,2],[.268,0]],
  [[.384,1],[.671,3],[.512,1],[.234,3],[.923,1]],
  [[.584,1],[.741,3],[.899,1],[.739,2],[.239,2]]][i]
 const portal=i===3||i===0&&!right
 const reversed=right&&(i===2||i===0)
 // Ends of the backing wall sit behind the perpendicular cladding.
 // A flush end face shows through the limestone around each corner.
 const inset=.092
 wall(f,x+(x===0?inset:0),X-(X===f.len?inset:0),panelBase,top-panelBase,0x76736f,M.MATTE,.339,-.081)
 for(let j=0;j<5;j++){
  const [u,k]=pattern[j],a=x+(reversed?1-u:u)*w,v=panelBase+d*j
  const course=(b,e)=>{
   if(e-b<.053)return
   let r=b
   for(let k=0;k<10&&r<e-.056;k++){
    let next=min(e,r+(k===0?R.b(2.087,6.106):R.b(3.771,6.63)))
    if(e-next<2.057)next=e
    const width=next-r-.016
    wall(f,r+.007,next-.009,v+.013,d-seam,tint(bone,R.b(.964,1.013)),M.LIMESTONE,.103)
    if(l===2)f.front(r+.011,v+d*.491,.002,.012,d-.038,0xf7f6ed,M.LIMESTONE)
    r=next
   }
  }
  let width=k*.913
  if(!k||(j===4&&portal&&u>.434)){
   course(x,X)
   continue
  }
  const b=a-width*.5,e=a+width*.5
  if(b<x+.093||e>X-.098){course(x,X);continue}
  course(x,b-.018);course(e+.018,X)
  const q=f.sub(a,-.015)
  q.front(0,v+d*.496,-.021,width,d-.041,R()<.32?0xfadfba:0x709198,M.WINDOW)
  if(l){
   glazing(q,0,width,v+.013,v+d-.031,k,frame,l,.011,0,.039,.478)
   q.box(0,v+.039,.021,width+.062,.036,.182,0xbabdb7,M.METAL)
   if(j<=1)q.front(0,v+.107,.05,width,.053,ink,M.METAL)
  }
 }
 rail(f,x,X,top,.245,.084,metal,-.073)
 const label=(i===3&&!right)||(i===0&&right)||(i===2&&right)||(i===1&&!right)
 if(label)word(f,right?x+min(8.119,w*.57):X-min(8.119,w*.57),top-d*.423,.021,12.221)
}
function gallery(f,x,X,i,center,l){
 const y=panelBase,H=center?13.713:top
 const W=X-x,a=(x+X)*.5,n=Math.round(W/.915)
 const q=f.sub(a,center?-.729:0)
 const bars=[y,5.354,7.733,10.111,12.58,H]
 wall(q,-W*.5+(x===0?.14:0),W*.5-(X===f.len?.14:0),y,H-y,0x394141,M.MATTE,.171,-1.746)
 if(l){
  // Pale glass frit alternates with the clear strips. The shop floor
  // lights and display rails recede behind the continuous outer glass.
  for(let j of [0,1,2,3,4]){
   const h=bars[j+1]-bars[j],v=bars[j]+h*.5
   const frit=j%2===0&&!center
   if(frit){
    q.front(0,v,-.114,W,h,tint(0xaebfc1,j===2?1.035:.976),M.WINDOW)
    for(let k=0;k<5;k++)q.front(0,bars[j]+.136+(h-.254)*k/4,-.086,W,.042,0xcbd5d3,M.GLINT)
   }else{
    const R=rng(x*31+y*57+j)
    q.front(0,v,-1.684,W,h,R()<.6?0xc6aa8b:0xe7c292,M.WINDOW)
    q.box(0,bars[j+1]-.109,-.863,W,.127,1.642,0xbab5a9,M.MATTE)
    for(let u=-W*.5+.461;u<W*.5;u+=1.807){
     q.box(u,v+h*.376,-.513,.544,.021,.081,0xffedc9,M.GLOW)
     if(l===2)q.pole(u,-.94,bars[j+1]-.237,.053,.037,0xffe8b6,M.GLOW,.059,6,false)
     if(!center&&j!==4&&R()<.282){
      q.box(u,v,-1.124,.214,h,.31,0xd2cabd,M.STUCCO,15)
      q.box(u+.481,v-.508,-.883,.734,.262,.433,R.pick(silk),M.FABRIC,19)
     }
    }
   }
  }
  for(let j of bars)q.box(0,j,-.055,W,.059,.186,metal,M.METAL)
  glazing(q,0,W,y,H,n,0x6b7371,l,-.015,0,.044,.532)
  for(let j=1;j<n;j+=3)q.box(-.5*W+j*W/n,(H+y)/2,-.171,.091,H-y,.284,0xa8a393,M.METAL)
 }else q.front(0,(H+y)*.5,-.016,W,H-y,0xc2cbc6,M.GLASS)
 q.box(0,H+.038,-.006,W,.081,.195,0x7a8182,M.METAL)
 if(center)for(let s of [-1,1]){
  f.box(a+s*(W*.5+.003),(H+y)/2,-.431,.077,H-y,.789,0x757978,M.METAL)
  f.box(a+s*(W*.5+.007),14.414,-.427,.083,1.362,.826,0xa8b2b3,M.METAL)
 }
}
function crown(b,i,l){
 const q=face(b,i),L=q.len,a=q.mid-halfDoor,d=q.mid+halfDoor
 if(i===2)gallery(q,0,a,i,false,l)
 else plates(q,0,a,i,false,l)
 gallery(q,a,d,i,true,l)
 if(i===3)gallery(q,d,L,i,false,l)
 else plates(q,d,L,i,true,l)
 const blackBand=0x353937
 for(let [x,X]of [[.048,a],[d,L-.041]]){
  const r=q.sub((x+X)*.5,-.011)
  r.box(0,2.817,.031,X-x,.171,.909,0x979494,M.METAL)
  r.box(0,2.751,-.068,X-x,.042,.995,blackBand,M.METAL)
  if(l)for(let u=x+.23;u<X-.139;u+=1.214)q.front(u,2.829,.477,.013,.141,0x545458,M.METAL)
 }
}
function portal(f,l,i){
 const q=f.sub(f.mid,0),L=halfDoor
 wall(q,-L,L,2.646,.192,0x8e8580,M.METAL,.866,.174)
 openPair(q,0,-.588,2.277,2.661,0x958e84,l,{split:2.218,silver:chrome,sliding:true})
 for(let s of [-1,1]){
  let x=s*(1.13+L)*.5
  glazing(q,x,L-1.117,.046,2.663,2,chrome,l,-.524,2.242,.047,.348)
  q.box(s*L,1.364,-.473,.128,2.731,.34,chrome,M.METAL)
  if(l){
   q.box(s*1.084,1.175,-.429,.156,.143,.027,ink,M.METAL)
   q.disk(s*1.084,1.182,-.412,.042,.042,0x52728d,M.MATTE,9)
   q.pole(s*1.417,-.344,.064,1.101,.049,chrome,M.CHROME,.041,8)
  }
 }
 for(let s of [-1,1])q.box(s*.307,.006,-.342,.211,.014,1.71,0x96968d,M.METAL,17)
 const awning=i===3?[15.523,45.437]:i===2?[17.871,49.178]:i===1?[8.739,58.878]:[7.46,40.339]
 const [x,X]=awning
 const span=X-x
 f.box((x+X)*.5,2.858,.607,span,.184,.799,0xaea99f,M.METAL)
 if(l){
  f.box((x+X)*.5,2.945,.612,span,.028,.867,0xbfbeb9,M.METAL)
  for(let u=x+.475;u<X-.123;u+=1.611)soffitLamp(f,u,2.762,.617,l,ink,.057)
  for(let u=x+.013;u<X;u+=1.813)f.front(u,2.858,1.007,.012,.139,metal,M.METAL)
  q.box(0,2.569,-.539,.188,.073,.089,0x424644,M.METAL)
  q.flat(0,.017,-1.412,3.251,1.629,0x524e4c,M.FABRIC)
 }
 if(i===1||i===3)word(f,f.mid-4.783,2.359,-.266,3.962,true)
 if(i===2)word(f,f.mid+4.78,2.353,-.266,3.964,true)
}
const apertures=[
 [[10.288,1.818],[17.914,1.891],[43.729,2.121],[47.751,2.241]],
 [[4.384,1.953],[11.412,2.687],[17.808,2.33],[23.622,2.446],[43.635,2.392],[49.786,2.911],[57.834,2.375],[64.277,2.239]],
 [[3.63,2.151],[9.814,2.037],[16.272,2.391],[21.033,2.118],[38.054,2.226],[45.467,2.076],[52.545,2.497]],
 [[13.177,2.108],[19.759,2.058],[26.481,2.224],[41.528,2.231],[47.734,2.011],[53.49,2.431],[59.643,2.298],[65.673,2.265]]]
function display(q,w,j,l){
 const gold=0xc4a56c
 const k=j%4
 // Cream curtain behind the display case. At street level these are
 // punched openings in a dark polished base, not one long glass wall.
 const bg=[0xd3bca1,0x88684f,0xe9e2d5,0x58605d][k]
 q.box(0,1.454,-.916,w,2.607,.136,bg,M.FABRIC,3)
 for(let s of [-1,1])q.box(s*(w*.5-.022),1.49,-.36,.052,2.612,1.103,frame,M.METAL)
 q.box(0,.203,-.396,w,.406,1.031,ink,M.STONE)
 q.box(0,.448,-.482,w,.069,.92,bg,M.MAPLE)
 q.box(0,2.625,-.469,w,.228,.932,0xc9bfb1,M.LIMESTONE)
 glass(q,0,w-.038,.347,2.647,.113,.316)
 if(!l)return
 q.box(0,2.504,-.496,w*.726,.031,.096,glow,M.GLOW)
 for(let u=-w*.5+.114;u<w*.5;u+=.157)q.front(u,1.457,-.833,.038,2.036,tint(bg,.881),M.FABRIC)
 if(k===0){
  form(q.sub(0,-.401,.071,.483),l,tint(silk[j%silk.length],.793),true,.968)
 }else if(k===1){
  for(let [u,y]of [[-.519,.236],[.467,.429],[.065,.132]]){
   q.box(u,y*.5+.475,-.348,.437,y,.447,0xc59f75,M.MAPLE)
   handbag(q.sub(u,-.358,.124-u*.73,y+.475),suede[(j*2)%suede.length],l,1.184,u<0?1:2)
  }
 }else if(k===2){
  for(let i of [-1,0,1]){
   q.box(i*.535,.696-i*.141,-.36,.397,.435-i*.282,.431,bg,M.STONE)
   necklace(q.sub(i*.535,-.36,i*.214,.914-i*.282),i?ink:milk,l,1.282)
  }
 }else{
  q.box(0,.688,-.353,w*.76,.414,.395,0x7b6958,M.MAPLE)
  for(let a of [-1,0,1])shoe(q.sub(.476*a,-.311,.786,.902),a?0xa1684c:0xc4ab89,l,1.411,a!==0)
 }
 for(let u of [-.564,.564])soffitLamp(q,u,2.518,-.244,l,gold)
}
function lower(b,i,l){
 const f=face(b,i)
 const west=i===1
 const data=apertures[i]
 portal(f,l,i)
 function blackStone(a,d){
  const service=i===0&&a>49
  const c=service?0xe3e0d8:ink,z=-.281
  wall(f,a,d,0,2.744,c,service?M.LIMESTONE:M.BLACK_TERRAZZO,.226,z)
  if(l){
   if(!service){
    let p=2.472
    for(let v=.646;v<2.713;v+=.666){
     f.front((a+d)/2,v,z+.002,d-a,.009,0x515250,M.METAL)
    }
    let n=ceil((d-a)/p)
    for(let j=1;j<n;j++)f.front(a+(d-a)*j/n,1.364,z+.003,.009,2.728,0x5e5953,M.METAL)
   }
   const q=f.sub((a+d)*.5,-.527,pi)
   q.front(0,1.369,0,d-a,2.721,ivory,M.STUCCO)
   q.box(0,2.689,.069,d-a,.078,.167,ink,M.METAL)
   q.box(0,.107,.024,d-a,.214,.071,metal,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const a=s<0?0:f.mid+halfDoor,X=s<0?f.mid-halfDoor:f.len
  let prev=a
  for(let j=0;j<data.length;j++){
   let [u,w]=data[j]
   if(u<a||u>X)continue
   blackStone(prev,u-w*.5)
   display(f.sub(u,-.378),w,j+i*2,l)
   prev=u+w*.5
  }
  blackStone(prev,X)
 }
 if(i===0||i===3){
  // Finish the service enclosure just inside the El Camino corner.
  const L=i===0?7.525-.109:6.72,d=i===0?bw-7.525:4.328
  f.box(d+L/2,2.202,-.318,L,4.379,.699,0xe6e0d2,M.LIMESTONE)
  if(i===3){
   f.box(7.693,2.247,.151,6.783,4.482,.329,0xe7e2d7,M.LIMESTONE)
   wall(f,5.133,10.226,0,3.613,0x827e73,M.METAL,.109,.35)
   for(let t=.083;t<3.503;t+=.135)f.front(7.676,t,.354,5.091,.013,0x535955,M.METAL)
   f.box(7.69,4.302,.673,6.923,.164,1.241,metal,M.METAL)
  }
 }
}
function roof(b,p,l){
 const f=bloom(b)
 f.box(bw/2,14.739,-bd/2,bw-.398,.358,bd-.314,0xc9c5bc,M.ROOF,31)
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const q=f.sub(bw*.5,-bd*.5+i*29.041-14.519)
  for(let u of [-8.109,.123,8.231])vents(q,u,-3.261+j*6.522,3.971,2.621,l)
 }
 if(l)for(let [u,v,w,d]of [[15.54,-34.302,.197,48.334],[40.907,-34.302,.175,48.338],[28.228,-10.14,25.521,.183],[28.22,-58.558,25.553,.197]])f.box(u,16.041,v,w,2.453,d,0xb5ada2,M.METAL)
}
export function bloomFacade(plan){
 plan.envelope(bloomOutline,'#e1cbb0')
 const f=bloom(null)
 plan.add(...local(...point(f,bw*.5,-bd*.5)),46,roof,null)
 for(let i=0;i<4;i++){
  const q=face(null,i)
  const [x,z]=local(...point(q,q.mid,0))
  plan.add(x,z,q.mid+1.716,crown,i)
  plan.add(x,z,q.mid+1.716,lower,i)
  for(let [u,w]of apertures[i]){
   plan.nav.push(g=>g.rect(q,u,-.821,w,.947))
  }
  plan.nav.push(g=>{
   span(g,q,.231,q.mid-1.066,-.396,.298)
   span(g,q,q.mid+1.066,q.len-.226,-.396,.298)
  })
  const [X,Z]=local(...point(q,q.mid,-.439))
  plan.light(X,Z,5.772,1.022)
 }
}
