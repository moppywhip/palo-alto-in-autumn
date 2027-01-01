// Narrow takeout counter and the four bar-height seats along the
// El Camino window. The central shutters come right down to the sill.
import {M,pi} from './palette.js'
import {glass} from './display.js'
import {pic,sign} from './atlas.js'
import {diningSeat} from './benches.js'
import {steel,edge,silver,soot,milk,clad} from './calOxfordNorthSaladPlan.js'

const pink=0xd70e59,green=0x007c58,walnut=0x735140,alum=0xd9d9d1
const counter=10.842,stools=[-1.047,-.349,.349,1.047]
// Hand drawn strokes on each transom. Keep the end panes and the
// aluminum glazing bars between the individual words free of type.
const strokes={
 T:[[0,0,1,0],[.51,.01,.51,1]],
 H:[[0,0,0,1],[1,0,1,1],[0,.528,1,.528]],
 E:[[.98,.014,.062,0,.032,.985,.976,.977],[.044,.51,.771,.509]],
 G:[[.971,.292,.829,.121,.603,0,.434,0,.213,.084,.062,.215,
    0,.444,.024,.652,.163,.877,.438,1,.632,.975,.843,.873,.98,.674,.971,.549,.566,.546]],
 O:[[.404,.007,.69,.023,.908,.175,1,.429,.978,.714,.803,.923,
    .574,1,.329,.963,.138,.827,.019,.579,.044,.314,.15,.102,.404,.007]],
 D:[[.053,.013,.05,.985,.294,.992,.596,.943,.866,.788,.977,.603,
    .968,.355,.759,.151,.495,.027,.053,.013]],
 S:[[.958,.168,.76,.032,.522,.005,.276,.056,.117,.169,.124,.277,.249,.365,.79,.611,
    .911,.74,.899,.821,.762,.937,.477,.996,.241,.972,.028,.899]],
 A:[[0,1,.321,.148,.502,0,.672,.142,1,1],[.156,.628,.843,.625]],
 L:[[.038,0,.044,.97,.968,.971]]
}
function fascia(word){
 return pic('Good Salad fascia '+word,word.length*45,72,g=>{
  g.strokeStyle='#fff';g.lineJoin='round';g.lineCap='round';g.lineWidth=6
  for(let i=0;i<word.length;i++)for(const points of strokes[word[i]]){
   g.beginPath()
   for(let j=0;j<points.length;j+=2){
    const x=i*45+8+29*points[j],y=10+52*points[j+1]
    if(j===0)g.moveTo(x,y)
    else g.lineTo(x,y)
   }
   g.stroke()
  }
 })
}
function notices(){
 return pic('2051 menu notices',228,157,(g,w,h)=>{
  for(let i=0;i<4;i++){
   const x=(i%2)*117,y=Math.floor(i/2)*81
   g.fillStyle='#f7f4e7';g.fillRect(x,y,110,76)
   g.fillStyle=['#006951','#007b58','#406247','#bc235d'][i];g.fillRect(x+3,y+4,104,7)
   const n=i===3?2:3,spacing=98/n
   for(let j=0;j<n;j++){
    const u=x+6+spacing*(.5+j)
    g.fillStyle='#324937';g.fillRect(u-12,y+14,24,3)
    if(i!==2){
     for(let k=0;k<9;k++){
      const dir=(k+1)*2.4,r=k===0||k===1?0:9
      g.fillStyle=['#9b8c54','#57853f','#dc7f32','#557840','#c0b668','#47754c','#b64d31','#869749','#f7c986'][(j+i+k)%9]
      g.beginPath();g.arc(u+r*Math.sin(dir),y+34+r*Math.cos(dir),k===0?14:k===1?11:5,0,pi*2);g.fill()
     }
    }
    g.fillStyle='#868c77'
    for(let k=0;k<3;k++)g.fillRect(u-11,y+52+k*5,23-k*3,2)
    if(i===2)for(let k=0;k<5;k++)g.fillRect(u-11,y+23+k*5,25-3*(k%3),2)
   }
  }
 })
}
function frontRoom(q,l){
 // Behind the door, beyond the vertical pull. A lit pickup shelf
 // faces the entrance with bags, labelled boxes and bowls to one side.
 const p=q.sub(8.537,0)
 p.box(0,1.587,-3.111,1.506,2.966,.078,0xb29476,M.CLAP,1)
 p.box(0,.14,-1.501,1.532,.038,3.122,0xaf9b83,M.PEBBLE,16)
 for(let s of [-1,1])p.box(.692*s,1.458,-1.578,.054,2.739,3.178,0xf3eed9,M.TILE,s<0?4:8)
 p.box(0,1.042,-2.516,1.466,.089,.509,walnut,M.PLANK)
 p.box(0,.589,-2.624,1.461,.82,.27,0xf3ebd2,M.VERTICAL_SIDING,29)
 p.box(0,1.924,-2.801,1.366,.629,.077,0x3d463b,M.MATTE,29)
 if(!l)return
 sign(p,0,1.927,-2.746,.874,.199,'PICK UP',milk,'Sans',564)
 for(let i of [-1,0,1]){
  const a=p.sub(i*.314,-2.426,i*.34)
  if(i===1){
   a.pole(0,0,1.095,.091,.077,0xc09a68,M.MATTE,.102,10)
   a.pole(0,0,1.187,.028,.108,0x799743,M.GLAZE,.107,10)
   a.pole(0,0,1.217,.018,.112,milk,M.GLAZE,.109,10)
   continue
  }
  a.box(0,1.249,0,.231,.329,.157,0xb79362,M.MATTE,31)
  for(let s of [-1,1])a.pipe([s*.037,1.393,0],[s*.03,1.471,0],.006,walnut,M.MATTE,.007,4,false)
  a.pipe([-.033,1.471,0],[.033,1.471,0],.008,walnut,M.MATTE,.008,4)
  a.disk(0,1.292,.081,.042,.042,pink,M.MATTE,9)
 }
 p.box(0,.169,-.721,1.154,.013,.884,0x403934,M.FABRIC,16)
 p.pole(0,-1.498,2.558,.18,.149,milk,M.GLOW,.126,9)
 p.box(0,2.768,-1.547,1.504,.086,3.128,0xeee2d5,M.TILE,32)
}
function leaf(q,x,y,z,w,h,c,a){
 const X=x+a,Y=y+h
 q.b.tri(q.p(x,y,z),q.p(X+w,Y+.025,z),q.p(X,Y+.08,z),c,M.MATTE)
 q.b.tri(q.p(x,y,z),q.p(X,Y+.08,z),q.p(X-w,Y-.033,z),c,M.MATTE)
}
function blade(q,l){
 const p=q.sub(7.246,.422,pi/2,2.535)
 for(let s of [-1,1]){
  p.box(-.24,s*.128,0,.453,.038,.081,silver,M.METAL)
  const a=p.sub(0,.038*s,s>0?0:pi)
  a.disk(0,0,0,.279,.279,milk,M.MATTE,l===2?20:10)
  a.disk(0,-.058,.004,.082,.087,pink,M.MATTE,10)
  if(!l)continue
  for(let j=-1;j<=1;j++)leaf(a,0,.028,.01+j*.002,.022,.108-j*j*.02,green,.084*j)
 }
 p.pipe([0,0,-.034],[0,0,.034],.288,steel,M.METAL,.288,l===2?20:10,false)
}
function stool(q,l){
 const n=l===2?12:7
 q.pole(0,0,.727,.039,.183,walnut,M.PLANK,.181,n)
 q.pole(0,0,.704,.023,.158,alum,M.METAL,.154,n,'start')
 for(let i=0;i<4;i++){
  const a=q.sub(0,0,pi*i/2)
  a.pipe([.181,.009,.154],[.108,.715,.104],.018,alum,M.METAL,.015,6,false)
  a.pipe([.152,.292,.135],[.135,.292,-.152],.012,alum,M.METAL,.012,5,false)
  if(l===2){
   a.pipe([.118,.641,.113],[.113,.641,-.118],.013,alum,M.METAL,.013,5,false)
   a.pole(.182,.155,.001,.044,.021,soot,M.METAL,.02,6,false)
  }
 }
}
// A flush well in the continuous pavement. Reserve a solid seat
// for the outer border and leave the narrow central ring to the tree.
function well(q,l){
 const p=q.sub(10.868,2.217)
 p.flat(0,.142,0,.942,.766,0x4b493c,M.MATTE)
 p.pole(0,0,.141,.003,.277,0x6c5540,M.SOIL,.276,16,'end')
 if(!l)return
 for(let s of [-1,1]){
  p.flat(s*.451,.145,0,.034,.761,soot,M.METAL)
  p.flat(0,.145,s*.367,.862,.032,soot,M.METAL)
  for(let j=0;j<6;j++){
   const x=j*.037+.233
   p.flat(s*x,.145,0,.019,.687,edge,M.METAL)
  }
  for(let j=-5;j<6;j++){
   const x=j*.037,z=Math.sqrt(.219*.219-x*x)
   p.flat(x,.145,s*(z+.348)*.5,.019,.348-z,edge,M.METAL)
  }
  if(l===2)for(let j of [-1,1])p.pole(s*.447,j*.339,.144,.004,.013,silver,M.METAL,.013,7,'end')
 }
}
function sidewalk(q,l,g){
 const p=q.sub(counter,0,0,.14)
 // A kiosk guest can step back behind each stool without entering
 // the roadway, even with the tree and light standards present.
 for(let dx of stools){
  const a=p.sub(dx,.649,pi)
  if(g){
   g.rect(a,0,0,.335,.352,.017)
   diningSeat(g,a,'The Good Salad',dx>0?1:-1,.766,.289)
   const s=g.seatRows.at(-1)
   s.walkBehind=true
   s.packOffset=.35
  }else stool(a,l)
 }
 if(g){
  g.rect(p,0,.199,2.626,.291,.018)
  return
 }
 p.box(0,1.038,.199,2.652,.049,.291,walnut,M.MAPLE)
 p.box(0,1.005,.068,2.646,.064,.034,0x8c7860,M.METAL,61)
 for(let x of [-1.271,1.271])for(let z of [.094,.302]){
  p.box(x,.508,z,.047,1.002,.046,alum,M.METAL,15)
  if(l)p.box(x,.977,(z+.199)/2,.048,.069,.191,steel,M.METAL)
 }
}
export function takeout(q,l,g){
 sidewalk(q,l,g)
 if(g)return
 well(q,l)
 frontRoom(q,l)
 blade(q,l)
 q.box(9.928,1.657,-.127,5.216,3.103,.135,clad,M.STUCCO,14)
 const bars=[7.431,7.955,9.103,10.304,11.491,12.429]
 for(let i=0;i<5;i++){
  const x=(bars[i]+bars[i+1])/2,w=bars[i+1]-bars[i]
  q.front(x,2.807,.028,w,.681,i===0?0xeb397b:pink,M.MATTE)
  if(i!==0&&i!==4)q.front(x,2.803,.034,[0,.772,.992,1.106][i],.436,
    milk,M.LIT,fascia(['','THE','GOOD','SALAD'][i]))
  if(i>=2){
   // Keep the lowered blind opaque. Only the outer pane reflects
   // the street, so the slats are still visible behind the sill.
   q.front(x,1.29,.027,w,2.215,0xe6e4d6,M.MATTE)
   if(l){
    for(let j=0;j<43;j++)q.front(x,.214+.051*j,.036,w-.033,.016,0xbebeb2,M.MATTE)
    for(let s of [-1,1])q.front(x+s*w*.364,1.291,.045,.011,2.153,0xc8cabb,M.MATTE)
   }
   glass(q,x,w,.1835,2.3945,.057,.295)
  }
 }
 q.front(7.691,1.298,.037,.517,2.24,0xf8f4e9,M.MATTE)
 q.front(7.68,1.961,.044,.21,.47,soot,M.MATTE)
 if(l)for(let [i,v]of [...'OPEN'].entries())sign(q,7.679,2.124-i*.106,.049,.096,.101,v,0xfd4996,'Sans',711,1,true)
 if(l===2){
  for(let [y,v]of [[1.612,'Take out only'],[1.501,'Order online or'],[1.397,'in store']])
   sign(q,7.697,y,.046,.417,.089,v,soot,'Narrow',671)
  q.front(7.697,1.162,.045,.191,.189,0x8d9a94,M.MATTE)
  for(let i=0;i<6;i++)q.front(7.68,.995-i*.055,.045,.334-.102*(i%2),.023,edge,M.MATTE)
 }
 for(let x of bars)q.box(x,1.654,.036,.059,3.04,.119,silver,M.METAL,29)
 for(let [y,h]of [[.192,.054],[2.427,.071],[3.165,.089]])q.box(9.929,y,.046,5.041,h,.117,alum,M.METAL,61)
 glass(q,8.525,1.054,.3715,2.3645,.037,.398)
 q.box(8.525,.306,.045,1.073,.241,.104,steel,M.METAL,29)
 for(let x of [8.026,9.036])q.box(x,1.362,.049,.082,2.058,.119,steel,M.METAL,13)
 q.box(8.523,2.344,.049,1.071,.087,.124,steel,M.METAL,61)
 q.disk(8.525,1.677,.079,.146,.131,pink,M.MATTE,12)
 q.disk(8.467,1.725,.082,.021,.018,milk,M.MATTE,6)
 for(let i=-1;i<=1;i++)leaf(q,8.527,1.813,.086+.003*i,.037,.208-.077*i*i,green,.177*i)
 q.pipe([8.936,.941,.208],[8.936,1.461,.208],.021,silver,M.CHROME,.021,8)
 for(let y of [.973,1.432])q.pipe([8.938,y,.075],[8.938,y,.208],.019,silver,M.METAL,.019,7)
 if(l){
  const camera=q.sub(12.302,.143,.659)
  camera.box(0,3.098,0,.121,.144,.132,silver,M.METAL)
  camera.pipe([0,3.06,0],[0,3.012,.141],.078,clad,M.METAL,.081,7)
  camera.disk(0,3.007,.152,.053,.051,soot,M.GLAZE,9)
  q.front(9.582,1.414,.073,.728,.469,milk,M.SIGN,notices())
  q.front(9.32,.741,.074,.293,.377,0x2a72a7,M.MATTE)
  if(l===2){
   q.disk(9.32,.782,.084,.086,.092,0xeff1e4,M.MATTE,8)
  }
 }
}
