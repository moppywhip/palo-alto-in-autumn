// Kohler, Suite 127, beside the Lagree studio. The arrangement of
// working displays is inferred from examples of the Signature Store.
import {M,pi,cos,sin,min,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {kohler} from './villageSuitePlan.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {glass,tracklights} from './display.js'
import {cushion} from './upholstery.js'
import {sprig} from './villageParlor.js'
import {vessel,bath} from './ceramic.js'

const snow=0xf5f4ee,marble=0xe3e0d9,coal=0x232528,walnut=0x885738,ash=0xbb8f65,
 silver=0xc3c5c4,brass=0xc59453,white=0xfff8ec,slate=0x445b65,navy=0x1a334d,
 stone=0x9c9795,taupe=0xc2ae94,graphite=0x464442,pearl=0xd7e2de,
 colors=[silver,brass,coal,0xa2a19a,0xa57559,silver]
export function kohlerFront(f,v,l){
 shopDoor(f,v,l,kohler,{spacing:2.141,h:2.241,b:.148,hardware:silver,bar:0,material:M.METAL})
}


function card(key){
 return pic('kohler-'+key,268,382,(c,w,h)=>{
  const rect=(x,y,u,v,col)=>{c.fillStyle=col;c.fillRect(x,y,u,v)}
  const oval=(x,y,u,v,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,u,v,0,0,pi*2);c.fill()}
  const txt=(s,y,u,v,col,font='Sans',weight=700,space=0)=>textFit(c,s,134,y,u,v,font,weight,col,space)
  const bone='#fbf8f2',char='#181b1d'
  rect(0,0,w,h,bone)
  if(key==='design'){
   rect(0,0,w,283,'#72828a')
   for(let i=0;i<8;i++)for(let j=0;j<7;j++)rect(i*39,j*38,37,36,['#5d7d81','#6d9094','#556e74'][(i*5+j)%3])
   rect(0,204,w,79,'#c6b097');rect(11,126,244,119,'#e3c198')
   for(let j of [20,116,163,204])rect(j,138,32,86,'#b98658')
   for(let x of [69,196]){
    oval(x,70,43,57,'#b7884f');oval(x,70,39,53,'#d5e1e0')
    rect(x-5,111,9,31,'#916936');rect(x-31,124,64,33,'#ebe9e7')
    oval(x,124,35,10,'#f7f7f5');oval(x,126,29,6,'#c8c4bb')
   }
   txt('Design services',313,207,28,char,'Fraunces',430)
   txt('KOHLER',358,95,16,char,'Sans',870,-5)
  }else if(key==='finish'){
   txt('KOHLER',36,126,26,char,'Sans',850,-5)
   txt('FINISHES',85,135,13,char,'Sans',550,23)
   let i=0
   for(let h of ['#9a9e9e','#af8d52','#263132','#d5ad6c','#6a5046','#796b58','#ba9c8a','#713d23','#c49873']){
    let x=57+i%3*77,y=151+Math.floor(i/3)*82;i++
    oval(x,y,32,32,h);oval(x-6,y-7,18,17,'#ffffff42')
    rect(x-15,y+37,31,2,'#94765b')
   }
  }else{
   rect(0,0,w,h,'#263237');rect(0,195,w,94,'#847969')
   for(let i=0;i<16;i++)rect(118+i*10,0,6,195,'#6b4f31')
   rect(65,112,6,112,'#d9ae6f');rect(69,112,43,5,'#f4d491')
   oval(134,223,101,16,'#403b38')
   oval(135,189,117,49,'#d4d4cc');rect(16,166,239,26,'#d8d8d1')
   oval(135,166,120,21,'#fffdf6');oval(135,165,110,17,'#8a8d89')
   txt('The art of bathing',323,219,27,bone,'Fraunces',498)
   txt('KOHLER',358,93,16,bone,'Sans',850,-5)
  }
 })
}
// Wide neck, flat lever, small cartridge cylinder and aerator. The
// centres of the bends sit forward of the connection to the deck.
function tap(f,x,y,z,c,l,kind=0,t=1){
 const q=f.sub(x,z,0,y),mat=c===coal?M.METAL:M.CHROME
 const pole=(a,b,h,d,r,R=r)=>q.pole(a*t,b*t,h*t,d*t,r*t,c,mat,R*t,l===2?12:7)
 const pipe=(a,b,r,m=mat)=>q.pipe(a.map(k=>k*t),b.map(k=>k*t),r*t,c,m,r*t,l===2?10:6,false)
 const H=[.196,.246,.294,.159][kind%4]
 pole(0,0,0,.021,.046,.039)
 pole(0,0,.016,H-.013,.026,.024)
 if(kind%2){
  let a=[0,H,0],n=l===2?10:5
  for(let j=1;j<=n;j++){
   const p=j*pi/n,b=[0,H+sin(p)*.106,.106*(1-cos(p))]
   pipe(a,b,.0175);a=b
  }
  pole(0,0,H-.033,.073,.027,.021)
  pole(0,.212,H-.056,.061,.019,.018)
  if(l)pole(0,.212,H-.061,.017,.021)
 }else{
  pipe([0,H-.018,0],[0,H-.032,.184],.021)
  pole(0,.181,H-.053,.036,.019)
 }
 if(!l)return
 if(kind===2){
  for(let s of [-1,1]){
   pole(s*.121,0,.003,.016,.037)
   pole(s*.121,0,.018,.085,.019,.015)
   pipe([s*.121,.101,0],[s*.203,.103,0],.009)
  }
 }else{
  pipe([0,H-.075,0],[.046,H-.075,0],.018)
  q.box(.046*t,(H-.024)*t,.009*t,.009*t,.093*t,.019*t,c,mat)
 }
}
function soaking(q,l,k,s=0){
 const w=k?1.697:1.831,h=k?.583:.604,d=k?.843:.871
 const ink=s?0x37383b:snow
 vessel(q,0,0,0,w,h,d,ink,M.GLAZE,s?bath.map((v,i)=>i>7?[...v.slice(0,2),v[2]??1,snow]:v):bath,l===2?44:20,k?.617:1)
 const m=k?brass:silver
 q.pole(0,0,h*.164,.009,.041,m,M.CHROME,.043,16)
 if(l){
  q.pole(0,0,h*.164+.008,.002,.016,graphite,M.METAL)
  q.pipe([-.126,.482,-.352],[.126,.482,-.352],.009,m,M.CHROME)
 }
 const x=k?.324:-.289,z=-d*.5-.081
 q.pole(x,z,.002,.021,.085,m,M.CHROME,.072,16)
 q.pole(x,z,.022,.642,.032,m,M.CHROME,.025,12)
 tap(q,x,.652,z,m,l,1,1.115)
 if(l){
  const points=[[x,.715,z],[x+.08,.244,z+.012],[x+.153,.203,z+.015],[x+.203,.283,z+.016],[x+.192,.744,z+.015]]
  for(let i=1;i<points.length;i++)q.pipe(points[i-1],points[i],.008,m,M.CHROME)
  q.pipe(points.at(-1),[x+.235,.951,z+.021],.021,m,M.CHROME)
  q.pipe([x,.832,z],[x+.22,.832,z+.015],.016,m,M.CHROME)
 }
}
function basin(q,l,k,m=brass){
 const w=k?.55:.438,d=k?.375:.429,H=k?.17:.152
 vessel(q,0,0,.017,w,H,d,snow,M.GLAZE,undefined,l===2?26:14,k?.563:1)
 q.pole(0,.017,H*.122,.012,.027,m,M.CHROME)
 tap(q,0,0,-.229,m,l,k?2:1,.978)
}


function tileWall(q,width,z,h,c,l,step=.164){
 q.box(0,h/2,z-.036,width,h,.072,c,M.MATTE)
 if(!l)return
 const n=Math.round(width/step),rows=Math.round(h/step)
 for(let k=1;k<n;k++)q.front(width*(k/n-.5),h/2,z+.002,.003,h-.02,tint(c,.607))
 for(let i=1;i<rows;i++)q.front(0,h*i/rows,z+.003,width-.02,.004,tint(c,.737))
 // Some of the hand-set tiles catch slightly different light.
 if(l===2)for(let j=0;j<n;j++)for(let r=0;r<rows;r++)if((j*13+r*7)%11<4){
  q.front(width*((j+.5)/n-.5),h*(r+.5)/rows,z+.004,width/n-.006,h/rows-.006,tint(c,(r+j)%2?.901:1.091),M.GLAZE)
 }
}
function cabinet(q,w,l,c=walnut,y=.714,H=.597,d=.608,top=marble){
 q.box(0,y-H/2,0,w-.06,H,d-.056,c,M.PLANK)
 q.box(0,y+.034,0,w+.031,.065,d+.034,top,M.TRAVERTINE)
 if(l){
  const N=Math.max(2,2*Math.round(w/1.037))
  for(let j=0;j<N;j++){
   const x=w*((j+.5)/N-.5),s=j%2?1:-1
   q.box(x,y-H*.495,d*.5-.016,w/N-.014,H-.033,.041,tint(c,.973+(j%3)*.034),M.PLANK,31)
   q.box(x-s*w/N*.372,y-H*.323,d*.5+.022,.011,.183,.037,brass,M.METAL)
  }
 }
}
function mirror(f,x,y,z,w,h,shape,l,m=brass){
 const q=f.sub(x,z,0,y)
 q.box(0,0,-.057,w*.285,h*.614,.104,graphite,M.METAL)
 if(!shape){
  const r=w*.5
  q.disk(0,0,.006,r+.027,h*.5+.027,m,M.METAL,36)
  q.disk(0,0,.018,r,h*.5,silver,M.CHROME,36)
  if(l)q.ring(0,0,.022,r-.015,h*.5-.015,.007,white,M.GLOW,42,0,pi*2)
 }else if(shape===1){
  q.arch(0,-h*.5-.027,.002,w+.049,h+.051,m,M.METAL,24)
  q.arch(0,-h*.5,.012,w,h,silver,M.CHROME,24)
 }else{
  q.box(0,0,-.013,w+.04,h+.043,.057,m,M.METAL)
  q.front(0,0,.024,w,h,silver,M.CHROME)
  if(l)for(let s of [-1,1])q.front(s*(w*.5-.025),0,.029,.011,h-.052,snow,M.GLOW)
 }
}
function lamp(f,x,z,y,m,l){
 f.pipe([x,y,z],[x,y,z+.141],.012,m,M.METAL)
 f.pipe([x,y,z],[x,y,z+.028],.079,m,M.METAL)
 f.pole(x,z+.133,y-.066,.144,.051,m,M.METAL)
 for(let s of [-1,1]){
  f.pole(x,z+.133,y+s*.164-.091,.182,.045,white,M.GLOW,.046,l?12:7)
  f.pole(x,z+.133,y+s*.26-.007,.014,.047,m,M.METAL)
 }
}
function vanity(q,w,l,i,back=-.423){
 const n=w>=2.08?2:1,c=[walnut,navy,ash,0x254e46,0x665958][i%5],m=colors[(i+1)%colors.length]
 tileWall(q,w,back,2.519,[slate,taupe,pearl,snow,0x396267][i%5],l,i%2?.183:.214)
 cabinet(q.sub(0,back+.36),w-.16,l,c)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*w*.455
  basin(q.sub(x,back+.361,0,.784),l,(j+i)%2,m)
  mirror(q,x,1.698,back+.091,min(w*.32+.051,.762),i%3?1.086:.951,i%3,l,m)
  if(l)for(let k=0;k<2;k++){
   const y=.782,X=x+(k?.399:.331),Z=back+.458
   q.pole(X,Z,y,k?.112:.163,.029,k?0xa06439:snow,M.GLAZE)
   q.pole(X,Z,y+(k?.112:.163),.021,.017,coal,M.METAL)
  }
 }
 for(let k of [-1,1])lamp(q,k*(w*.5-.176),back+.009,1.71,m,l)
 if(n>1)sprig(q,0,.788,back+.207,l,.423)
}
function mixerWall(q,w,l,mode=0){
 q.box(0,1.253,-.049,w,2.509,.098,marble,M.PLANK)
 const h=1.187,step=w/4
 for(let j=0;j<4;j++){
  const x=(j-1.5)*step,m=colors[(j+mode)%colors.length]
  if(j)q.front(x-step/2,1.2,.003,.006,2.4,stone)
  for(let k=0;k<2;k++){
   let a=h+k*.471
   q.pipe([x,a,.017],[x,a,.041],.083,m,M.METAL)
   q.pipe([x,a,.014],[x,a,.098],.037,m,M.CHROME)
   q.pipe([x,a,.093],[x+.057,a+.088,.099],.012,m,M.METAL)
   q.pipe([x,a-.223,.002],[x,a-.223,.18],.022,m,M.CHROME)
   q.pipe([x,a-.22,.176],[x,a-.259,.172],.016,m,M.METAL)
   if(l)q.front(x,a+.144,.016,.159,.012,stone)
  }
  q.pipe([x,2.18,0],[x,2.18,.202],.014,m,M.METAL)
  q.pipe([x,2.19,.201],[x,2.135,.218],.028,m,M.CHROME)
  q.pole(x,.212,2.088,.048,.127,m,M.METAL,.067,l?15:9)
  if(l===2)for(let n=0;n<8;n++)q.pole(x+.088*cos(n*.7854),.212+.088*sin(n*.7854),2.079,.009,.01,coal,M.MATTE,.008,5)
 }
 q.box(0,.312,.095,w-.017,.544,.187,ash,M.PLANK)
 q.box(0,.591,.116,w,.051,.258,snow,M.TRAVERTINE)
}
function stool(q,l){
 // Padded leather over a turned plywood shell, set back from a brass foot rail.
 cushion(q,l,0,.551,0,.459,.067,.447,walnut,-1,0,0,.032,.003,M.PLANK)
 cushion(q,l,0,.594,.018,.455,.078,.407,0xd2b892,-1,-.018,0,.038,.003)
 cushion(q,l,0,.714,-.206,.454,.332,.084,0xccae84,-1,-.152,0,.039,.002)
 for(let x of [-.175,.175]){
  for(let z of [-.151,.151]){
   q.pipe([x,.005,z*1.19],[x*.918,.54,z*.965],.014,brass,M.METAL,.02,9)
   if(l)q.pole(x,z*1.19,.002,.027,.016,coal,M.METAL,.016,7)
  }
  q.pipe([x,.186,-.174],[x,.186,.194],.009,brass,M.METAL)
  if(l)q.pipe([x,.186,.168],[x,.177,.406],.011,brass,M.METAL)
 }
 q.pipe([-.175,.178,.405],[.175,.178,.405],.013,brass,M.METAL)
}
function worktable(f,l,w,k=0){
 const q=f
 q.box(0,.842,0,w,.084,1.071,marble,M.TRAVERTINE)
 for(let s of [-1,1]){
  q.box(s*(w/2-.134),.424,0,.222,.833,1.04,walnut,M.PLANK)
  q.box(s*(w/2-.133),.061,0,.187,.112,.985,coal,M.METAL)
 }
 q.box(0,.662,0,w-.218,.277,.145,ash,M.PLANK)
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  q.box(-.342+i*.231,.906,-.181+j*.199,.222,.031,.189,[0x844632,snow,ash,slate,navy,silver,pearl][(3*i+j+k)%7],i===0?M.TRAVERTINE:j===1?M.GLAZE:M.PLANK)
 }
 q.box(.917,.915,.094,.426,.053,.329,snow,M.MATTE)
 q.flat(.917,.947,.094,.394,.307,slate,M.PLANK)
 placard(q,-w*.5+.455,1.058,-.117,.208,.297,card('design'))
 placard(q.sub(0,-.189,pi),w*.5-.455,1.058,-.019,.208,.297,card('finish'))
 if(l)sprig(q,w*.5-.377,.885,-.193,l,.408)
}


function wet(q,l,i){
 const c=[slate,taupe,0x27464d,pearl][i],m=[brass,coal,silver,brass][i]
 q.box(0,.082,0,2.664,.162,2.567,marble,M.TRAVERTINE)
 tileWall(q,2.609,-1.183,2.732,c,l,.296)
 for(let k of [-1,1]){
  q.box(k*1.318,1.327,0,.063,2.656,2.446,stone,M.PLANK)
  if(k===1)continue
  q.pipe([k*1.02,.619,-1.184],[k*1.02,.619,-1.089],.061,m,M.METAL)
  q.pipe([k*1.02,.618,-1.089],[k*1.02,1.824,-1.089],.012,m,M.CHROME)
  q.pipe([k*1.02,1.777,-1.109],[k*1.02,2.044,-.984],.022,m,M.CHROME)
  q.pipe([k*1.02,1.993,-1.013],[k*1.02,1.98,-.962],.094,m,M.CHROME)
 }
 for(let z of [-.868,-.235]){
  q.pipe([-.066,2.713,z],[-.066,2.386,z],.016,m,M.METAL)
  q.pole(-.066,z,2.358,.041,.215,m,M.CHROME,.175,24)
 }
 for(let j=0;j<3;j++){
  let y=1.573-j*.176
  q.pipe([-.154,y,-1.18],[-.154,y,-1.125],.072,m,M.METAL)
  q.pipe([-.154,y,-1.125],[-.154,y,-1.041],.029,m,M.CHROME)
 }
 q.box(.846,.351,-.039,.826,.514,2.294,tint(c,.842),M.STONE)
 q.box(.846,.62,-.039,.869,.054,2.27,marble,M.TRAVERTINE)
 for(let j=0;j<3;j++)q.box(.91,.687+j*.093,.488,.527,.091,.378,j%2?taupe:snow,M.FABRIC)
 glass(q,-.649,1.239,.165,2.278,1.218,.147)
 for(let x of [-1.267,-.033]){
  q.box(x,1.24,1.219,.019,2.166,.043,m,M.CHROME)
  for(let y of [.329,1.968])q.box(x,y,1.224,.133,.062,.077,m,M.METAL)
 }
 q.box(-.649,2.261,1.219,1.247,.036,.048,m,M.CHROME)
 q.pipe([-.169,1.061,1.278],[-.169,1.462,1.278],.014,m,M.CHROME)
 for(let y of [1.097,1.426])q.pipe([-.169,y,1.294],[-.169,y,1.19],.012,m,M.CHROME)
}
function batch(q,l,w,sinks=false){
 q.box(0,.482,0,w-.161,.861,1.056,ash,M.PLANK)
 q.box(0,.946,0,w,.074,1.151,snow,M.TRAVERTINE)
 q.box(0,.07,0,w-.22,.117,.978,graphite,M.METAL)
 q.box(0,1.453,0,w-.067,.954,.065,marble,M.MATTE)
 q.box(0,1.938,0,w,.038,.178,snow,M.PLANK)
 for(let side=0;side<2;side++){
  const p=q.sub(0,0,side*pi)
  p.box(0,1.901,.079,w-.067,.022,.063,white,M.GLOW)
  p.box(0,.872,.535,w-.184,.026,.031,white,M.GLOW)
  const N=sinks?4:6
  for(let j=0;j<N;j++){
   const x=(j-(N-1)*.5)*(w-.078)/N,m=colors[side?5-j:j]
   if(sinks)basin(p.sub(x,.296,0,.993),l,j%2,m)
   else{
    tap(p,x,.985,.111,m,l,(j+side*2)%4,1.164)
    if(l)tap(p,x,1.476,.121,colors[(j+2)%6],l,(j+2+side)%4,.957)
   }
   if(l){
    p.box(x,.999,.474,.163,.021,.091,stone,M.METAL)
    p.flat(x,1.011,.474,.15,.08,0xfff6e6,M.MATTE)
   }
  }
  if(!sinks)p.box(0,1.448,.158,w,.051,.293,snow,M.PLANK)
  else p.box(0,1.652,.054,w-.115,.388,.018,silver,M.CHROME)
 }
}
function island(q,w,c,m){
 q.box(0,.071,0,w,.132,1.414,c,M.TRAVERTINE)
 q.box(0,.028,0,w+.027,.036,1.451,m,M.METAL)
}
function samples(q,l,w){
 q.box(0,.436,0,w,.872,.814,ash,M.PLANK)
 q.box(0,.892,0,w+.037,.063,.854,snow,M.TRAVERTINE)
 let r=rng(169)
 for(let i=0;i<12;i++){
  const x=(i-5.5)*w*.078,c=r.pick([graphite,slate,pearl,marble,snow,brass,navy,ash])
  q.box(x,1.101,-.14,.143,.398,.342,c,M.GLAZE)
  q.box(x,.949,.232,.141,.066,.219,tint(c,1.1),M.STONE)
  if(l)q.front(x,1.028,.034,.064,.009,white)
 }
}
function kitchen(q,l){
 q.box(0,1.336,-.916,6.526,2.664,.11,navy,M.PLANK)
 tileWall(q,4.65,-.812,1.732,0xe1d7c4,l,.09)
 cabinet(q.sub(0,-.387),6.471,l,navy,.856,.737,.841)
 for(let j of [-1,1]){
  const x=j*2.734
  q.box(x,1.786,-.497,.986,1.671,.714,navy,M.PLANK)
  for(let k of [-1,1]){
   q.box(x+k*.232,1.784,-.11,.451,1.588,.062,slate,M.MATTE)
   q.box(x+k*.063,1.461,-.055,.018,.307,.056,brass,M.METAL)
  }
  q.box(j*1.102,2.12,-.588,2.199,.972,.401,navy,M.PLANK)
  q.box(j*1.106,1.631,-.4,2.182,.018,.038,white,M.GLOW)
  for(let k of [-1,1]){
   q.box(j*1.102+k*.538,2.119,-.372,1.049,.939,.046,0x233955,M.PLANK)
   q.box(j*1.102+k*.091,1.832,-.328,.018,.176,.058,brass,M.METAL)
  }
  if(l)sprig(q,j*1.889,.924,-.514,l,.562)
 }
 q.box(0,.942,-.32,.974,.036,.539,snow,M.GLAZE)
 q.flat(0,.964,-.319,.883,.437,stone,M.METAL)
 tap(q,0,.921,-.699,silver,l,1,1.668)
 sign(q,0,2.168,-.29,1.316,.272,'KOHLER',snow,'Sans',850,-5,true,true)
}
function pendant(f,x,z,size,l){
 f.pole(x,z,2.372,.39,.008,silver,M.METAL)
 f.pole(x,z,2.319,.068,.047,brass,M.METAL)
 f.pole(x,z,2.079,.246,size,0xc4aa7e,M.METAL,size*.461,24)
 f.pole(x,z,2.073,.014,size*.94,white,M.GLOW,size*.875,17)
}
export function kohlerStock(f,l){
 envelope(f,kohler,0x898687,0xf2efe8,0x575450,0x343332,0x292929)
 for(let x of [-9.181,-5.617,-2.271,1.529,5.783,9.183]){
  tracklights(f.sub(x,-8.201,pi*.5),0,0,2.68,16.111,10,l,coal)
 }
 for(let z of [-7.907,-13.063]){
  f.pipe([-10.624,2.554,z],[10.589,2.554,z],.099,0x5a5553,M.METAL,.099,11)
  if(l)for(let i=-9;i<=9;i+=1.5)f.pipe([i,2.554,z],[i+.033,2.554,z],.111,graphite,M.METAL,.111,11)
 }
 for(let x of [-8.351,5.138]){
  const q=f.sub(x,-1.276)
  island(q,x<0?4.065:2.975,taupe,graphite)
  soaking(q.sub(x<0?-.11:.193,-.053,pi,.137),l,x>0,x<0)
  if(l){
   sprig(q,-1.177,.143,.025,l,x<0?1.17:.685)
   placard(q,1.191,.702,.066,.278,.394,card('bath'))
   q.box(1.191,.346,.046,.032,.421,.038,brass,M.METAL)
   q.box(1.191,.512,.057,.451,.053,.446,walnut,M.PLANK)
  }
 }
 for(const [x,z,w,i] of [[-4.425,-1.158,2.137,1],[1.547,-1.202,2.532,3],[8.84,-1.175,3.064,2]]){
  vanity(f.sub(x,z,pi),w,l,i,.078)
  vanity(f.sub(x,z),w,l,i+2,.085)
 }
 for(let s of [-1,1])for(let j=0;j<4;j++){
  const q=f.sub(s*10.349,-4.172-j*3.016,s*pi*.5)
  if((j===1&&s>0)||(j===2&&s<0))mixerWall(q,2.937,l,j)
  else vanity(q,2.99,l,(j+2+s)%5,.004)
 }
 batch(f.sub(-6.962,-5.496,-pi*.5),l,3.806,true)
 batch(f.sub(-3.878,-5.674,pi*.5),l,4.028)
 batch(f.sub(5.874,-8.394),l,3.565)
 for(let j of [0,1]){
  const q=j?f.sub(-4.133,-11.079):f.sub(1.467,-5.71,pi*.5)
  worktable(q,l,j?5.295:4.098,j)
  for(let i of [-1,0,1]){
   pendant(q,i*1.24,0,.202,l)
   if(j===1)for(let k of [-1,1])stool(q.sub(i*1.074,-k*1.018,k<0?pi:0),l)
  }
  if(!j)for(let k of [-1,1])stool(q.sub(.193+k*.053,-k*.946,k<0?pi:0),l)
 }
 const suite=f.sub(5.874,-4.868)
 tileWall(suite,3.58,-.814,2.538,0xd1d7cf,l,.31)
 vanity(suite.sub(0,-.918,pi),3.568,l,1,.051)
 island(suite,3.495,slate,silver)
 soaking(suite.sub(0,.157,-.114,.136),l,1)
 sprig(suite,-1.316,.141,.207,l,1.139)
 placard(suite,.524,1.721,-.798,.711,1.014,card('bath'))
 lamp(suite,-.584,-.793,1.757,brass,l)
 samples(f.sub(2.268,-11.231),l,2.967)
 samples(f.sub(-8.264,-9.131),l,2.278)
 placard(f,2.196,1.752,-11.312,.572,.818,card('finish'))
 for(let s of [-1,1])f.pole(2.196+s*.163,-11.384,.941,.783,.012,coal,M.METAL)
 const tub=f.sub(6.594,-11.231)
 island(tub,3.063,marble,stone)
 soaking(tub.sub(0,0,.074,.136),l,0)
 for(let i=0;i<4;i++)wet(f.sub(1.019+i*2.706,-15.014),l,i)
 kitchen(f.sub(-3.738,-15.333),l)
 vanity(f.sub(-8.954,-16.128),3.218,l,0,0)
}
