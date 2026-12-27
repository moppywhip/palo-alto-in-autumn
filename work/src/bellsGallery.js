// The white gallery spans the central aisle under the pressed tin ceiling.
// Both ends are accessible from the landing at the top of the stair.
import {M,pi,TAU,rng,cos,sin,tint} from './palette.js'
import {low,high,balcony,foot,head,nTreads,ladders} from './bellsPlan.js'
import {cases,pile,displayBook} from './bellsBindings.js'
import {pic,sign,textFit} from './atlas.js'
import {glass} from './display.js'
const chalk=0xf1ead8,oak=0x9d6c40,parchment=0xceb895,old=0x643b26,
 green=0x214841,marine=0x25534f,brass=0xc49343,black=0x38291c,copper=0x915a29
const half=pi*.5

function lamp(f,l){
 // Red marine lantern with brass visor, spiral fresnel glass and a bail.
 let y=3.441
 f.pole(0,0,y+.524,2.364,.009,black,M.METAL,.01,6)
 f.pole(0,0,y,.081,.217,copper,M.METAL,.232,16)
 f.pole(0,0,y+.062,.332,.217,0xfc2913,M.GLOW,.214,18)
 f.pole(0,0,y+.394,.141,.346,brass,M.METAL,.174,18)
 f.pole(0,0,y+.526,.104,.103,copper,M.METAL,.094,14)
 f.pole(0,0,y+.631,.031,.114,brass,M.METAL,.097,14)
 if(!l)return
 f.ring(0,y+.656,0,.098,.095,.015,brass,M.METAL,16)
 for(let j=0;j<9;j++)f.pole(0,0,y+.064+j*.036,.013,.22,j===4?0xff8e44:0x9e1d12,j===4?M.GLOW:M.MATTE,.22,17,false)
 for(let a=0;a<7;a++){
  const t=TAU*a/7
  f.pole(.221*cos(t),.221*sin(t),y+.055,.358,.007,0x491d16,M.METAL,.006,4,false)
 }
 for(let [h,r]of [[0,.227],[.064,.242],[.391,.357],[.531,.188],[.612,.122]]){
  f.pole(0,0,y+h,.014,r,brass,M.METAL,r,18)
 }
 if(l===2)for(let j=0;j<15;j++){
  let p=f.sub(0,0,j%2===0?0:half)
  p.ring(0,4.197+j*.145,0,.042,.092,.008,0x534732,M.METAL,11,0,TAU)
 }
}
function rail(f,l){
 const y=high,H=1.054
 f.box(0,y-.154,0,6.602,.311,.221,chalk,M.PLANK)
 f.box(0,y-.032,.005,6.632,.084,.284,0xfff2df,M.PLANK)
 f.box(0,y-.311,.049,6.601,.037,.204,0xc5b79d,M.MAPLE)
 f.box(0,y+H,.029,6.597,.083,.151,chalk,M.PLANK)
 f.box(0,y+H+.053,.026,6.581,.027,.172,0xfff6e6,M.MAPLE)
 for(let j=-22;j<=22;j++){
  const wide=j%7===0
  f.box(j*.141,y+H*.497,.026,wide?.066:.039,H,.064,chalk,M.PLANK,15)
 }
 if(!l)return
 let banner=pic('bells-anniversary',792,41,(c,w,h)=>{
  c.fillStyle='#ede5d5';c.fillRect(0,0,w,h)
  textFit(c,'Bell’s Books   •   Established 1935   •   Celebrating 90 Years',396,21,762,26,'Fraunces',540,'#25231f')
 })
 f.front(0,y-.181,.113,4.474,.218,0xfff6e9,M.SIGN,banner)
 sign(f,-2.779,y-.182,.116,.497,.104,'FICTION',black,'Narrow',520,7)
 sign(f,2.784,y-.181,.116,.819,.103,'HISTORY',black,'Narrow',520,7)
 for(let s of [-1,1]){
  const q=f.sub(s*.949,-.313)
  q.box(0,4.775,.028,.529,3.148,.516,green,M.STUCCO)
  q.box(.082*s,1.511,.004,.511,2.764,.603,green,M.STUCCO)
  let directory=q.sub(.079*s,.327)
  directory.box(0,2.476,0,.363,.447,.022,brass,M.METAL)
  directory.front(0,2.471,.015,.341,.424,0xe8d9b8,M.MATTE)
  let text=s>0?['HISTORY','California','Stanford','Americana']:['UPSTAIRS','Philosophy','Religion','Science']
  for(let [j,label]of text.entries()){
   sign(directory,0,2.613-.094*j,.019,.303,j?.066:.079,label,j?black:0x872a1b,j?'Fraunces':'Narrow',j?487:703,5)
  }
  q.box(0,6.192,.064,.611,.247,.551,marine,M.STUCCO)
  q.box(0,6.274,.032,.691,.106,.682,chalk,M.PLANK)
  if(s<0){
   q.box(0,5.113,.304,.112,.943,.044,0x944431,M.PLANK)
   for(let [i,c]of [...'WELCOME'].entries())sign(q,0,5.428-.104*i,.331,.093,.092,c,chalk,'Narrow',639)
  }else{
   q.box(0,5.361,.297,.209,.201,.026,chalk)
   sign(q,0,5.377,.315,.185,.117,'90',0xa72f2d,'Fraunces',660)
  }
  if(l===2){
   // Small strings of bulbs in front of the opening over the stairs.
   const r=rng(536+s)
   for(let x=.055;x<.703;x+=.107){
    const n=r.b(4.437,5.148)
    f.pole(x*s,-.224,n,6.317-n,.005,0x98804b,M.METAL,.005,4,false)
    for(let h=n;h<6.24;h+=r.b(.093,.199)){
     f.box(x*s+r.b(-.016,.016),h,-.228,.031,.043,.027,r.pick([0xe9b34a,0xffecbf,0xffd689]),M.GLOW,15)
    }
   }
   for(let j=0;j<16;j++){
    const xy=t=>[s*(1.03+t*1.956),4.336-.325*sin(pi*t),.117]
    f.pipe(xy(j/16),xy((j+1)/16),.029,0x273e22,M.MATTE,.029,5,false)
    for(let k=0;k<3;k++){
     let [x,y,z]=xy((j+r())/16)
     f.b.tri(f.p(x,y-.077,z),f.p(x+r.b(-.12,.147),y+r.b(-.13,.13),z+.049),f.p(x+.076,y+.062,z+.044),r.pick([0x315135,0x27412c,0x3e6338]))
    }
   }
   const bow=f.sub(s*1.04,.151)
   for(let k of [-1,1]){
    bow.ball(k*.075,4.329,0,.108,0x982a25,M.FABRIC,.067,.041,7)
    bow.beam([0,4.325,.016],[k*.087,4.066,.077],.047,.017,0xb72f29,M.FABRIC)
   }
   bow.ball(0,4.329,.031,.052,0x7e2523,M.FABRIC)
  }
 }
 lamp(f.sub(0,.392),l)
}
function stairs(f,l){
 const span=head-foot,h=(high-low)/nTreads,d=span/nTreads
 for(let i=1;i<=nTreads;i++){
  let t=i===nTreads?d*.5:d,y=i*h+low,z=-foot-(i-.5)*d
  f.box(0,y-h/2,z-t/2,1.643,h+.013,t,i%3?0x744e33:0x845437,M.MAPLE,17)
  f.box(0,y-.017,z-t/2+.009,1.649,.034,t+.019,old,M.PLANK,17)
  if(l){
   f.front(0,y-.023,z+.023,1.592,.021,0xb58548,M.METAL)
   f.flat(0,y+.003,z-.042,1.531,.027,0x3c2c23,M.FABRIC)
   if(i%3===1)for(let x of [-.505,0,.505])f.front(x,y-.113,z+.008,.071,.021,0xe2bd73,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const q=f.sub(s*.826,-foot)
  const angled=(u,x=0,y=0)=>[x*s,low+y+u*(high-low),-u*span]
  q.box(.157*s,(low+high)*.5,-2.012,.384,high-low,5.031,0x7a4b2b,M.MAPLE,15)
  q.beam(angled(0,-.129,.096),angled(1,-.129,.096),.187,.092,old,M.MAPLE)
  q.beam(angled(0,-.179,.922),angled(1,-.179,.922),.111,.096,old,M.PLANK)
  q.pipe(angled(0,-.179,1.0),angled(1,-.179,1.0),.061,oak,M.MAPLE,.055,10)
  q.box(.069*s,high+.543,-span/2,.23,1.092,span+.197,old,M.PLANK)
  q.box(.096*s,high+1.027,-span*.49,.331,.084,span+.381,oak,M.MAPLE)
  for(let t of [0,1]){
   let x=-.139*s,z=-span*t
   q.box(x,low+t*(high-low)+.537,z,.147,1.071,.154,old,M.PLANK)
   q.pole(x,z,low+t*(high-low)+1.052,.042,.111,copper,M.METAL,.106,10)
   q.ball(x,low+t*(high-low)+1.158,z,.113,oak,M.MAPLE,.127,.117,9)
  }
  if(!l)continue
  for(let j=0;j<12;j++){
   let d=(.5+j)/12
   let [x,y,z]=angled(d,-.154)
   q.box(x,y+.451,z,.058,.922,.051,tint(0x814c2b,j%4===1?1.12:.847),M.PLANK,15)
   q.pole(x,z,y+.482,.201,.051,old,M.MAPLE,.032,6)
  }
  for(let j=0;j<3;j++){
   const u=.172+j*.265
   let x=foot+u*(head-foot),y=low+u*(high-low)+1.484
   const t=f.sub(.777*s,-x,s*half,y)
   const plate=pic('bells-etching-'+s+'-'+j,183,118,(c,w,h)=>{
    let r=rng(1425+s*211+j*71)
    c.fillStyle='#d7c591';c.fillRect(0,0,w,h)
    c.strokeStyle='#5c4428';c.strokeRect(4,4,174,109)
    c.fillStyle='#8f7d5e';c.fillRect(12,11,159,77)
    c.fillStyle='#aca182';c.beginPath();c.arc(112,35,19,0,TAU);c.fill()
    for(let k=0;k<3;k++){
     c.beginPath();c.moveTo(12,88)
     for(let i=0;i<=20;i++)c.lineTo(12+7.9*i,42+k*14+r.b(-13,8))
     c.lineTo(170,88);c.fillStyle=['#867758','#6c583b','#4c402a'][k];c.fill()
    }
    for(let i=0;i<22;i++){
     let x=r.b(13,168),d=r.b(18,57)
     c.beginPath();c.moveTo(x-4,88);c.lineTo(x,88-d);c.lineTo(x+3,88)
     c.fillStyle=r.pick(['#4a3927','#393225','#55442d']);c.fill()
    }
    textFit(c,(s>0?['PALO ALTO','REDWOOD CITY','SAN MATEO']:['MENLO PARK','WOODSIDE','PORTOLA VALLEY'])[j],91,102,144,10,'Fraunces',620,'#3c311d',8)
   })
   t.box(0,0,0,.581,.391,.125,old,M.MAPLE)
   t.front(0,0,.064,.541,.359,brass,M.METAL)
   t.front(0,0,.067,.528,.343,0xf4dab5,M.SIGN,plate)
  }
  let rack=f.sub(s*1.317,-13.284,-s*half,high)
  cases(rack,4.388,1.131,4,3,871+s,l,s>0?['PACIFIC','GOLD RUSH','THE WEST']:['ATLASES','MAPS','TRAVEL'])
  for(let j=-3;j<=3;j++){
   const c=rack.sub(j*.541,-.094,.004+.036*sin(j),1.138)
   if((s+j)%2)pile(c,43+s+5*j,.194,3,l)
   else displayBook(c,18+j*3+s,.179,.234,l,.051)
  }
 }
}
function ladder(f,l){
 const d=.553
 for(let s of [-1,1]){
  let p=f.sub(.228*s,0)
  p.beam([0,.038,d],[0,5.393,-.032],.063,.059,0xb9a583,M.METAL)
  if(l){
   p.box(0,.144,d,.081,.154,.057,0x474435,M.METAL)
   p.sub(-.038,.536,half*s).disk(0,.104,0,.091,.089,0x242823,M.METAL)
   p.pipe([0,5.31,-.021],[0,5.31,-.167],.034,0xb09774,M.METAL)
   p.disk(0,5.311,0,.084,.081,brass,M.METAL,8)
  }
 }
 for(let i=0;i<17;i++)f.box(0,.381+i*.294,d-.051-.0317*i,.419,.043,.142,0xbfb9a0,M.METAL,51)
}
function fluorescent(f,l){
 f.box(0,.074,0,.234,.082,2.433,parchment,M.METAL)
 f.box(0,.003,0,.184,.081,2.379,0xffe9c9,M.GLOW)
 if(l)for(let s of [-1,1]){
  f.pole(0,.982*s,.112,.237,.011,0x4c4335,M.METAL,.012,4)
  f.box(0,-.01,1.184*s,.218,.099,.056,0xd3be96,M.METAL)
 }
}
function cornice(f,l){
 f.box(0,6.403,-15.362,6.681,.071,30.741,chalk,M.TIN,32)
 for(let s of [-1,1]){
  let p=f.sub(s*3.264,0)
  for(let [w,y]of [[.177,6.097],[.246,6.242],[.386,6.317]])p.box(0,y,-15.379,w,.078,30.721,parchment,M.PLANK)
  p.box(0,6.152,-15.369,.147,.371,30.69,chalk,M.PLANK)
  for(let d of [1.927,4.761,7.595,10.429,13.263,16.097,18.931,21.765,24.599,27.433]){
   fluorescent(f.sub(s*(d<11?2.313:1.519),-d,0,6.028),l)
  }
  for(let d of [3.066,6.175,9.284])fluorescent(f.sub(.903*s,-d,0,6.025),l)
 }
 for(let d of [1.243,10.518,15.681,22.308,28.937]){
  f.box(0,6.182,-d,6.568,.23,.187,0xe0d1ba,M.PLANK)
  f.box(0,6.074,-d,6.631,.072,.243,chalk,M.PLANK)
 }
}
export function bellGallery(f,l){
 // First floor. The narrow wood strip joints run from the door to the stair.
 f.box(0,low-.041,-8.417,6.672,.082,16.88,0x714831,M.STAINED,17)
 f.box(0,high-.107,-23.046,6.665,.214,15.116,0x995c39,M.STAINED)
 for(let s of [-1,1]){
  f.box(s*2.041,high-.107,-(head+balcony)/2,2.594,.214,head-balcony,0x905736,M.STAINED)
  f.box(s*3.382,3.321,-15.389,.131,6.423,30.663,0xe8d6b4,M.STUCCO)
  let p=f.sub(2.989*s,-5.926,s*half,low)
  let tag=s<0?['ART','ARCHITECTURE','DESIGN','MUSIC','GARDEN','NATURE','COOKING','TRAVEL']:
   ['PICTURE BOOKS','CHILDREN','FABLES','VERSES','POETRY','FICTION','LETTERS','ESSAYS']
  cases(p,8.683,5.887,8,19,253+s*27,l,tag)
  // Rail for the rolling library ladders.
  p.box(0,5.271,.073,8.667,.039,.039,0x765333,M.METAL)
  for(let x of [-4.213,-2.172,0,2.172,4.213])p.box(x,5.261,.026,.058,.059,.193,brass,M.METAL)
  let q=f.sub(2.992*s,-19.847,s*half,high)
  let upper=s>0?['RELIGION','PHILOSOPHY','TECHNOLOGY','SCIENCE','AMERICANA','CALIFORNIA']:
   ['HISTORY','EXPLORERS','BIOGRAPHY','THE WEST','MOUNTAINS','PACIFIC']
  cases(q,19.195,2.827,18,9,421+s*61,l,upper)
  const under=f.sub(2.984*s,-13.607,s*half,low)
  cases(under,6.442,2.663,6,8,36+s*13,l,['POLITICS','LITERATURE'],false)
  fluorescent(f.sub(s*2.217,-12.035,0,2.737),l)
 }
 f.box(0,1.544,-16.988,6.673,2.973,.116,0xcbb991,M.STUCCO)
 f.box(0,4.816,-29.517,6.681,3.38,.113,0xd7cbb2,M.STUCCO)
 for(let [s,d]of ladders)ladder(f.sub(s*2.865,-d,s*half,low),l)
 if(l===2){
  for(let j=-27;j<=27;j++)f.flat(j*.111,low+.003,-5.624,.003,11.212,0x372217)
  for(let x of [-2.229,2.229]){
   f.box(x,.234,-13.567,1.511,.741,5.196,0x734834,M.STAINED)
   cases(f.sub(x,-11.193,0,low),1.52,1.478,2,4,x>0?26:82,l,[],false)
  }
 }
 stairs(f,l)
 rail(f.sub(0,-balcony),l)
 cornice(f,l)
}

