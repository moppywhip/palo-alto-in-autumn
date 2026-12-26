// The blocks between Lytton Ave and University Ave. Distances are local
// survey metres. At the cinema, +x of a Frame points north up Emerson.
import {Frame,edge,segment} from './mesh.js'
import {pi,TAU,cos,sin,hypot,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,smallPrint,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed} from './garden.js'
import {upperWindow} from './shop.js'
import {cafe,chair} from './props.js'

export const lytton={59627:aquarius,59625:pho,59628:dining,1006:baker,1007:ruby,1008:tane,64445:bank}
const blue=0x2c3952, slate=0x35373d, stucco=0xb7afa0, stainless=0xc7c7bd
// Two fictional programmes for a fall evening. The graphic designs are
// original work, printed on the same atlas as the marquees.
function film(i){
 return pic('autumnFilm'+i,170,262,(g,w,h)=>{
  let dark=i?'#4d2946':'#123139',light=i?'#ffc89c':'#ffe9b2'
  g.fillStyle=dark;g.fillRect(0,0,w,h)
  g.fillStyle=i?'#d77b5e':'#d09756';g.beginPath();g.arc(85,105,84,0,TAU);g.fill()
  g.fillStyle=light;g.beginPath();g.arc(109,80,32,0,TAU);g.fill()
  for(let k=0;k<4;k++){
   g.fillStyle=i?['#bd5146','#893d3f','#723a43',dark][k]:['#637871','#455c54','#334645',dark][k]
   g.beginPath();g.moveTo(0,174)
   for(let x=0;x<=w;x+=2)g.lineTo(x,84+k*22+sin(x*.031+k*3)*15+cos(x*.063+k*3)*7+sin(x*.46)*2)
   g.lineTo(w,186);g.lineTo(0,221);g.fill()
  }
  g.fillStyle=dark
  if(!i)for(let a of [23,40,44,53,155]){
   let y=a*.97%57+51
   for(let j=0;j<9;j++){
    g.beginPath();g.moveTo(a,y+j*9);g.lineTo(a-4-j*.91,y+13+j*9);g.lineTo(a+4+j*.91,y+13+j*9);g.fill()
   }
  }
  textFit(g,'SPECIAL PRESENTATION',84,11,127,9,'Narrow',490,light,12)
  textFit(g,i?'STILL':'THE LAST',85,165,121,21,'Fraunces',450,light,16)
  textFit(g,i?'OCTOBER':'RIDGE',85,193,151,31,'Fraunces',700,light,2)
  for(let j=0;j<4;j++)textFit(g,['A FICTION PICTURE     A BAY AREA PRODUCTION','WRITTEN AND DIRECTED FOR THE SCREEN','PALO ALTO   CALIFORNIA     IN COLOR   35MM','LANDMARK  •  AQUARIUS'][j],85,220+8*j,j===3?94:146,6,'Narrow',440,light,7)
 })
}
function aquarius(b,rec,l){
 const body=0xa5a398,frame=0x44464b,alum=0xc5b7a3
 shell(b,rec,l,body,M.STUCCO,'E')
 const f=segment(b,-10.01,-72.41,-10.12,-86.83),W=f.len
 f.box(0,4.714,-.317,W,2.689,.643,body,M.STUCCO)
 f.box(0,6.082,-.135,W+.116,.069,.371,alum,M.METAL)
 f.front(0,1.874,-1.878,W,3.759,slate,M.STUCCO)
 f.flat(0,.145,-.538,W,3.146,0x615c58,M.SLATE)
 let v=reveal(f,0,W-.692,.148,3.489,1.828,frame,M.STUCCO)
 for(let d of [-1,1]){
  let c=f.sub(d*(W/2-1.948),-.209)
  c.box(0,1.767,-.613,3.873,3.493,1.585,d===1?0x595758:0x858077,M.STUCCO)
  c.box(0,1.743,.209,2.823,2.355,.101,alum,M.METAL)
  c.front(0,1.743,.264,2.695,2.238,0x666964,M.GLASS)
  if(l)for(let i of [-1,1]){
   c.front(i*.661,1.74,.271,1.25,1.946,paper,M.LIT,film(d*i>0?0:1))
   c.box(i*1.359,1.751,.267,.056,2.211,.041,alum,M.METAL)
  }
  c.box(0,.288,.039,3.86,.454,.361,slate,M.STONE)
  v.box(d*2.855,1.792,.628,.433,3.519,1.473,frame,M.METAL)
  door(v,d*1.133,.038,2.251,3.318,frame,l,'',true,53,false,.121)
  v.box(d*2.49,1.801,.246,.311,3.412,.622,frame,M.STUCCO)
  if(l){
   v.box(d*2.44,1.095,.65,.521,1.827,.45,0x2a2a2a,M.METAL)
   v.front(d*2.44,1.605,.882,.439,.609,0x6c9496,M.GLASS)
   sign(v,d*2.44,1.692,.895,.372,.108,'TICKETS',cream,'Narrow',740,8,true)
   v.front(d*2.44,1.191,.879,.249,.043,silver)
  }
 }
 sign(f,5.25,3.113,.048,.735,.268,'430',0xe9ca94,'Fraunces',470,12,true,true)
 const lights=[0xefa064,0x5ecbae,0xff6441,0x7e99fa]
 // Clipped return on the right faces diagonally down the block.
 const front=f.sub(-1.27,1.88),D=W-2.585
 const board=(u,w,side=false)=>{
  u.box(0,4.787,-.119,w,2.636,.234,frame,M.METAL)
  u.front(0,4.779,.01,w-.157,2.474,0xc9c9c1,M.GLOW)
  if(!side){
   let print=pic('aquaboard',642,168,(c,W,H)=>{
    c.fillStyle='#fcf9ed';c.fillRect(0,0,W,H)
    c.fillStyle='#e3dfd3';for(let r=0;r<H;r+=21)c.fillRect(0,r,W,1)
    for(let [y,n,sz] of [[29,'THE LAST RIDGE',43],[84,'STILL OCTOBER',43],[141,'TICKETS AT THE BOX OFFICE',28]]){
     textFit(c,n,W*.5,y,W-23,sz,'Narrow',730,'#181b24',10)
    }
   })
   u.front(-.925,4.78,.042,w-2.019,2.481,0xcfcfca,M.LIT,print)
  }else{
   sign(u,0,5.257,.054,w-.081,.47,'STILL',0x15191a,'Narrow',730,4)
   sign(u,0,4.766,.054,w-.082,.415,'OCTOBER',0x161b20,'Narrow',730,4)
  }
 }
 f.box(-.905,3.456,.896,W-1.743,.176,2.094,0x3b3b3b,M.METAL)
 f.box(-1.296,4.676,.799,W-2.566,2.389,1.86,0x393838,M.METAL)
 board(front,D)
 let v1=f.p(D*.5-1.27,0,1.881),v2=f.p(W/2,0,.737)
 const side=segment(b,v1[0],v1[2],v2[0],v2[2])
 board(side,side.len)
 f.box(W/2-.849,4.761,.271,1.675,2.559,.96,frame,M.METAL)
 f.sub(W*.5,.265,-pi*.5).front(0,4.761,.004,1.035,2.386,0xc9c4b3)
 f.sub(-W*.5,.95,pi*.5).front(0,4.789,.004,1.891,2.564,frame,M.METAL)
 let med=front.sub(D/2-.924,.067)
 med.box(0,4.784,0,1.853,2.634,.145,frame,M.METAL)
 med.front(0,4.784,.081,1.693,2.458,0xfff9e9,M.LIT,pic('aquarius',132,200,(g,w,h)=>{
  g.fillStyle='#fffbe9';g.fillRect(0,0,w,h)
  g.fillStyle='#ef6b32';g.beginPath();g.arc(72,76,48,0,TAU);g.fill()
  g.fillStyle='#ffbe4d';g.beginPath();g.arc(51,49,18,0,TAU);g.fill()
  for(let j=0;j<5;j++){
   g.fillStyle=['#277166','#f9e9b8','#3a969b','#faf3d4','#316276'][j];g.beginPath()
   for(let a=0;a<=w;a++)g.lineTo(a,84+j*9+9*cos(a*.097+j*.43))
   g.lineTo(w,146);g.lineTo(0,146);g.fill()
  }
  g.fillStyle='#cc4929';g.fillRect(0,142,w,28)
  textFit(g,'AQUARIUS',66,156,126,19,'Fraunces',590,'#ffffff')
  textFit(g,'THEATRE',66,181,90,13,'Narrow',630,'#b33921',13)
 }))
 for(let [j,c] of [[0,0x4f5058],[1,0x756b64],[2,0x494c52]])front.box(-.713,6.08+j*.041,-.337,8.164-.62*j,.883+.294*j,.202+j*.083,c,M.METAL)
 const top=front.sub(-.728,-.084)
 top.box(0,6.649,0,5.969,1.617,.371,frame,M.METAL)
 top.front(0,6.645,.209,5.797,1.466,0xcacac6,M.GLOW)
 sign(top,0,6.47,.222,5.436,.923,'AQUARIUS',blue,'Fraunces',420,9,false,true)
 sign(top,0,7.085,.224,3.735,.23,'LANDMARK THEATRES',blue,'Sans',730,26,false,true)
 if(l)for(let k=-8;k<=8;k++)for(let i=0;i<4;i++){
  if(k>6&&i>1)continue
  const x=k*.732,z=-1.1+i*.816
  f.pole(x,z,3.325,.061,.087,iron,M.METAL,.092,8)
  f.pole(x,z,3.312,.046,.061,lights[(k+12+i)%4],M.GLOW,.077,8)
 }
}
// A bowed entrance drum, two curving string courses, alternating square wall
// lights and stone at the foot of the windows distinguish 185 University.
function bowl(){
 return pic('pho-bowl',136,136,(g,w,h)=>{
  g.fillStyle='#fff3d2';g.beginPath();g.arc(68,68,67,0,TAU);g.fill()
  g.strokeStyle='#ba702e';g.lineWidth=3;g.stroke()
  g.fillStyle='#a92432';g.beginPath();g.arc(67,69,39,0,pi);g.fill()
  g.fillStyle='#fcdf68';g.beginPath();g.ellipse(67,68,39,11,0,0,TAU);g.fill()
  for(let i=0;i<9;i++){
   g.fillStyle=i%2?'#426025':'#963b24';g.beginPath()
   g.ellipse(44+i*6,68+sin(i*6)*7,6,4,.8,0,TAU);g.fill()
  }
  g.fillStyle='#fff3d2';g.fillRect(31,80,72,3);g.fillRect(31,86,72,3)
  g.strokeStyle='#391814';g.lineWidth=3
  for(let d of [-1,1]){g.beginPath();g.moveTo(25,35+6*d);g.lineTo(73,64+2*d);g.stroke()}
  textFit(g,'HA NOI',69,25,67,14,'Fraunces',700,'#a63424',9)
  textFit(g,'PALO ALTO',68,117,62,10,'Sans',680,'#793927',5)
 })
}
function phoScript(){
 // Write the diacritics separately so the same lettering survives when
 // the browser only has the included Latin brush face.
 return pic('pho-brush',535,143,(g,w,h)=>{
  for(let i=0;i<2;i++){
   let col=i?'#b52740':'#fff6f3'
   g.save();g.translate(5,11);g.scale(1,.951)
   g.font='400 116px Script'
   g.textBaseline='alphabetic';g.lineJoin='round';g.lineCap='round'
   g.strokeStyle=col;g.fillStyle=col
   const a='Pho Ha Noi',sx=511/g.measureText(a).width;g.scale(sx,1)
   g.lineWidth=i?1:7
   if(i)g.fillText(a,0,98);else g.strokeText(a,0,98)
   const pos=(i)=>g.measureText(a.slice(0,i)).width
   function accent(j,x1,y1,...p){
    let u=pos(j+1)-10
    g.beginPath();g.moveTo(u+x1,y1)
    for(let i=0;i<p.length;i+=2)g.lineTo(u+p[i],p[i+1])
    g.stroke()
   }
   g.lineWidth=i?4.38:9.74
   accent(2,1,53,10,50,14,46,15,41)
   accent(2,-16,27,-9,22,-2,23,0,27,-2,31,-10,37)
   accent(5,-9,26,0,39)
   accent(8,-18,40,0,27,6,40)
   accent(8,-22,109,-23,112)
   g.restore()
  }
 })
}
function pho(b,rec,l){
 const e=0x8c8986,ash=0xb2afa6,fog=0xd6d1c6,cream=0xe1d2ad,r=rng(914)
 shell(b,rec,l,ash,M.STUCCO,'EN')
 let center=new Frame(b,-12.28,-15.155),a=center.sub(0,0,-pi/4)
 const R=3.749,A=pi/4
 const facet=(r,u,v)=>{
  let p=a.p(r*sin(u),0,r*cos(u)),q=a.p(r*sin(v),0,r*cos(v))
  return segment(b,p[0],p[2],q[0],q[2])
 }
 const base=(q,W)=>{
  q.box(0,.495,-.051,W,.934,.097,0xba9776,M.STONE)
  if(!l)return
  const n=Math.ceil(W/.42)
  for(let j=0;j<n;j++)q.front(W*((j+.5)/n-.5),.797,.006,W/n-.012,.237,r.pick([0x887766,0x986948,0x827263,0x837365,0x9c7454,0xc7b393]),M.STONE)
 }
 const light=(q,x)=>{
  q.box(x,2.268,.078,.258,.251,.156,slate,M.METAL)
  q.front(x,2.267,.161,.193,.18,0xffe6be,M.GLOW)
 }
 const lettering=phoScript()
 // The upper storey and round name plate can be seen over the trees.
 for(let j=-10;j<10;j++){
  const q=facet(R,A*j/10,A*(j+1)/10),W=q.len+.004
  q.front(0,5.494,.002,W,4.483,e,M.STUCCO)
  if(abs(j+.5)>3){
   q.front(0,1.811,0,W,3.331,e,M.STUCCO)
   base(q,W)
  }
  q.box(0,7.671,0,W+.018,.131,.14,0x706960,M.METAL)
  for(let Y of [3.399,3.736])q.box(0,Y,.095,W+.02,.068,.267,tint(e,.79),M.STONE)
  let p=facet(R+.296,A*j/10,A*(j+1)/10)
  if(j>=-8&&j<8){
   let [x,y,X,Y]=lettering,du=(X-x)/16
   p.front(0,4.064,.007,p.len+.002,1.236,0xffe6e6,M.LIT,[x+du*(j+8),y,x+du*(j+9),Y])
  }
 }
 a.pole(0,0,7.682,.085,R,0x655e54,M.ROOF,R,32)
 let entry=a.sub(0,3.647)
 entry.box(0,1.756,-.22,1.908,3.252,.356,e,M.STONE)
 door(entry,0,-.017,1.803,3.051,stainless,l,'185',true,57,false,.095)
 pane(a,0,1.028,4.54,5.712,1,0x504f4c,M.GLASS,l,3.776,0,.058,0x777978)
 a.disk(0,6.687,3.814,.749,.749,bronze,M.METAL,32)
 a.front(0,6.693,3.841,1.423,1.423,paper,M.LIT,bowl())
 for(let s of [-1,1]){
  let q=facet(R,.384*s,.521*s);if(s<0)q=q.sub(0,0,pi)
  light(q,0)
  if(s<0&&l){
   q.box(0,1.574,.074,.413,.619,.137,silver,M.METAL)
   q.front(0,1.558,.148,.361,.549,0x483e34,M.METAL)
   sign(q,0,1.743,.155,.356,.077,'MENU',paper,'Fraunces')
   for(let j=0;j<9;j++)q.front(0,1.653-.034*j,.156,.26-r()*.05,.008,paper)
  }
 }
 for(let [q,w,n] of [[new Frame(b,-23.803,-11.433),11.549,3],[new Frame(b,-8.589,-15.154,-pi/2),24.265,6]]){
  q.front(w/2,4.666,-.052,w+.048,2.991,ash,M.STUCCO)
  q.box(w/2,6.136,0,w+.073,.104,.204,0x776c5f,M.METAL)
  const L=w/n
  for(let j=0;j<n;j++){
   let f=q.sub(L*(j+.5),0),w2=L-.694
   let mid=j===n-1||n===6&&j===0
   f.box(0,1.692,-.319,L+.02,3.195,.298,e,M.STUCCO)
   if(!mid){
    pane(f,0,w2,.866,3.289,3,stainless,57,l,-.125,2.719,.062,0xdcc8a9)
    base(f,w2)
   }else{
    f.front(0,1.677,.028,w2+.014,3.354,e,M.STUCCO)
    pane(f,0,w2*.753,.515,2.872,2,iron,57,l,.045)
    base(f,w2)
   }
   for(let d of [-1,1]){
    const u=f.sub(d*(L/2-.172),0)
    u.box(0,1.729,-.044,.355,3.416,.178,e,M.STUCCO)
    base(u,.359)
   }
   if(l&&j%2===0)light(f,L*.5)
   if(j===Math.floor(n/2)){
    f.front(0,4.282,.176,3.887,1.029,0xffdddd,M.LIT,lettering)
    f.disk(-2.338,4.243,.161,.512,.512,iron,M.METAL,26)
    f.front(-2.338,4.243,.173,.967,.967,paper,M.LIT,bowl())
   }
  }
  if(n===6){
   let w=16.02,d=2.681
   shade(q,8.306,3.651,w,.041,d,0x6c3228,l,'','Sans',0xc49558,.592,.197)
   if(l)for(let i=0;i<31;i++){
    q.ball(.456+i*.526,2.832,d-.01,.042,0xffd48a,M.GLOW,.064,.042,6)
   }
  }
 }
}
const nut=0x895035, alder=0xae7546, linen=0xf7f0da, clay=0xd19362, cement=0xa39682
const tables=[-90.181,-92.202,-94.121,-98.435]
export function diningWalls(nav){
 nav.rect(new Frame(null,5.107,-49.079),0,0,1.742,11.226)
 for(let z of tables)nav.wall(-7.317,z-.809,-7.317,z+.812,.38)
}
export function diningChairs(q,d){
 const s=rng(q.x*125.3+q.z*7.86+d)
 return q.sub(d*.636,s.b(-.045,.05),d*pi/2+s.b(-.106,.109))
}
export function emersonTables(each){
 for(let z of tables)each(new Frame(null,-7.317,z,-pi/2,.152))
 for(let i=0;i<4;i++)each(new Frame(null,5.107,-49.079+(i-1.5)*11.218/4,pi/2,.171))
}
function evviaTable(q,l,r){
 if(!l)return
 q.box(0,.728,0,.777,.081,.747,nut,M.PLANK)
 q.box(0,.577,0,.833,.407,.788,linen,M.FABRIC)
 q.pole(0,0,.006,.703,.068,iron,M.METAL)
 q.pole(0,0,.04,.028,.233,iron,M.METAL)
 for(let d of [-1,1]){
  chair(diningChairs(q,d),l,alder,nut)
  q.front(.345*d,.562,.403,.032,.369,0xe2d7bf,M.FABRIC)
  if(l===2){
   let c=q.sub(.231*d,0,d*pi/2)
   c.pole(0,0,.787,.018,.127,0xc8bdac,M.STONE,.13,10)
   c.pole(0,0,.806,.007,.12,0xf6eee0,M.STONE,.12,10)
   c.box(.006,.83,0,.18,.027,.074,linen,M.FABRIC)
   for(let u of [-.164,.164])c.box(u,.798,0,.019,.011,.19,silver,M.CHROME)
   c.pole(-.212,.079,.787,.142,.029,0xb2c6c1,M.CHROME,.038,8)
  }
 }
 q.pole(0,.242,.785,.119,.041,0xffc17f,M.GLOW,.047,7)
}
function evSign(){
 return pic('evvia-rust',224,104,(g,w,h)=>{
  g.fillStyle='#624535';g.fillRect(0,0,w,h)
  let r=rng(295)
  for(let j=0;j<350;j++){
   g.fillStyle=r.pick(['#be6a361b','#e6984d1c','#261c1916','#be966e15'])
   g.fillRect(r()*w-5,r()*h-5,5+r()*21,4+r()*15)
  }
  for(let [c,x,y] of [['#38271f',113,45],['#a28b70',112,41],['#322d29',112,43]])
   textFit(g,'EVVIA',x,y,194,41,'Fraunces',510,c,12)
  textFit(g,'ESTIATORIO',112,78,149,12,'Sans',550,'#c59467',12)
 })
}
function dining(b,rec,l){
 shell(b,rec,l,0xc9b393,M.STUCCO,'E')
 const q=segment(b,-9.87,-87.85,-9.58,-102.89),r=rng(420),w=q.len
 q.front(0,2.533,-.62,w,4.997,0x523f35,M.STUCCO)
 q.box(0,4.013,-.209,w,2.001,.431,0xcfa678,M.STUCCO)
 course(q,0,3.288,.012,w+.051,0xffe0ab,[[-.071,.109,.149],[.027,.098,.226],[.147,.157,.136],[1.603,.209,.383],[1.743,.091,.521]])
 const pergola=q.sub(0,.011)
 for(let j=0;j<5;j++){
  const v=q.sub(-w/2+(j+.5)*w/5,0),pitch=w/5
  v.box(0,1.71,-.486,pitch,3.09,.133,clay,M.STUCCO)
  for(let side of [-1,1]){
   v.box(side*(pitch/2-.108),1.684,-.157,.225,3.188,.359,0xd2a87a,M.STUCCO)
   v.box(side*(pitch/2-.108),.379,-.123,.237,.511,.346,0xaa7551,M.STONE)
   v.box(side*(pitch/2-.132),3.127,.137,.197,.151,.439,0xf2ce98,M.STUCCO)
   v.beam([side*(pitch/2-.132),2.855,.025],[side*(pitch/2-.132),3.076,.269],.143,.164,0xe8c598,M.STONE)
  }
  if(j<4){
   let f=reveal(v,0,pitch-.407,.161,3.193,.339,nut,M.PLANK)
   pane(f,0,pitch-.511,.479,3.146,4,nut,53,l,0,2.45,.071,0xdaccbc)
   f.box(0,.373,.075,pitch-.422,.433,.183,alder,M.PLANK)
   for(let d of [-1,1]){
    const t=f.sub(d*(pitch-.53)*.467,.146,d*.599)
    t.box(0,1.667,0,.508,2.984,.084,nut,M.PLANK)
    t.front(0,1.956,.046,.387,2.218,0x928880,M.GLASS)
    for(let a=0;a<3;a++)t.box(0,1.371+.544*a,.051,.411,.053,.035,nut,M.PLANK)
    t.front(0,.508,.047,.394,.559,alder,M.PLANK)
   }
  }else{
   let f=reveal(v,0,1.985,.153,3.223,.352,nut,M.PLANK)
   door(f,0,.004,1.996,3.214,nut,l,420,true,53,true,.531)
   v.box(-1.193,1.693,.121,.574,.809,.124,nut,M.PLANK)
   for(let d of [-1,1])v.front(-1.193+d*.127,1.696,.19,.221,.674,paper)
   if(l===2)for(let j=0;j<26;j++)for(let d of [-1,1])v.front(-1.193+d*.127,1.982-j*.022,.201,.166*r.b(.78,1),.006,0x453c32)
   blade(v,-1.326,2.839,.146,1.302,1.06,.517,0x563724,evSign(),paper,l,'Fraunces',false)
  }
 }
 // The translucent canopy stops short of the overhanging name board.
 let p=pergola.sub(-1.354,0)
 for(let i=0;i<12;i++){
  let f=p.sub(i-.5*11,.099)
  if(i===7||i===8||i===11)continue
  f.box(0,3.627,1.579,.987,.05,3.132,0xb9aa96,M.FABRIC)
  f.box(-.499,3.574,1.581,.065,.092,3.207,0xb8ad98,M.METAL)
  f.box(0,3.599,3.067,1,.157,.158,0xbfb5a2,M.METAL)
 }
 for(let i of [-5.838,0,5.827]){
  p.pole(i,3.178,.139,3.551,.042,bronze,M.METAL,.041,6)
  p.beam([i,2.961,3.178],[i,3.489,2.547],.057,.065,bronze,M.METAL)
 }
 for(let z of tables)evviaTable(new Frame(b,-7.317,z,-pi/2,.152),l,r)
 if(l){
  for(let z of [-88.793,-95.22,-99.62,-102.089]){
   let f=new Frame(b,-7.491,z,-pi/2)
   f.pole(0,0,.139,.51,.177,0x80634a,M.STONE,.283,13)
   f.pole(0,0,.547,.123,.299,0xb99d77,M.STONE,.301,12)
   bush(f,0,.631,0,.628,.618,0x718350,r,l)
  }
 }
 // The Patio has broader reveals, masonry piers and a recessed indoor bar.
 const f=segment(b,-9.17,-103.051,-9.17,-114.51),W=f.len
 f.box(0,4.106,-.403,W,1.647,.876,0xd9c4a0,M.STUCCO)
 f.front(0,1.746,-.73,W,3.464,0x584439,M.BRICK)
 course(f,0,4.774,.021,W+.092,cement,[[-.051,.156,.22],[.138,.101,.32],[.228,.079,.372]])
 for(let i=0;i<4;i++){
  let x=W*(i/3-.5)
  f.box(x,1.744,-.093,.431,3.322,.563,0x97836b,M.STONE)
  f.box(x,.751,.062,.479,1.353,.455,0x827264,M.STONE)
  f.box(x,1.459,.112,.573,.091,.483,0xc3b191,M.STONE)
  f.box(x,3.227,.058,.645,.202,.622,0x998b75,M.STONE)
  if(l)for(let k=0;k<7;k++)f.front(x,.322+.437*k,.202,.418,.014,0x746152)
  if(i===3)break
  let a=f.sub(x+W/6,0)
  if(i!==1){
   let t=reveal(a,0,W/3-.413,.677,3.29,.326,slate)
   pane(t,0,W/3-.425,.689,3.316,4,iron,53,l,0,2.698,.076,0xb2a392)
   a.box(0,.409,-.034,W/3-.38,.522,.273,0x948472,M.STONE)
   a.box(0,.674,.098,W/3-.331,.098,.228,0xc5ae87,M.STONE)
  }else{
   let t=reveal(a,0,3.101,.15,3.29,.691,slate)
   door(t,0,.013,2.224,3.288,iron,l,412,true,53,true,.472)
   a.flat(0,.155,.175,2.221,.896,0x392f2b,M.FABRIC)
  }
 }
 f.box(0,4.141,.134,5.783,1.128,.201,0x382d29,M.PLANK)
 sign(f,0,4.139,.252,5.323,.769,'THE PATIO',0xfce9c2,'Narrow',730,13,true,true)
 for(let i of [-2,0,2])barnLamp(f,i,4.751,.097,l)
 for(let d of [-1,1])if(l)bed(f,d*2.244,.139,.573,.829,.821,l,r)
 if(l){
  let base=f.sub(2.39,.216)
  base.pipe([0,3.388,0],[0,5.611,2.139],.039,silver,M.METAL)
  let k=12,d=1.192
  for(let j=0;j<13;j++)for(let t=0;t<k;t++){
   const p=(x,y)=>base.p(x*1.686,5.582-y*d-.266*x+sin(7*x)*.081,2.134+sin(13*x+y*.464)*.104)
   b.quad(p(t/k,(j+1)/13),p((t+1)/k,(j+1)/13),p((t+1)/k,j/13),p(t/k,j/13),t<5&&j<7?blue:j%2===0?0xa7352a:0xe7e3d8,M.FABRIC)
  }
 }
}
function baker(b,rec,l){
 // Birge Clark's 435–439 building. Recessed ten-light sash bays over a
 // band of translucent square lights. Both retail bays share the cornice.
 let q=new Frame(b,9.155,-64.8,pi/2)
 const w=15.21,p=w/5,sand=0xdfd5bf,trim=0xddd4c4,coffee=0x363733,sash=0x595140
 shell(b,rec,l,sand,M.STUCCO,'W')
 q.box(0,6.591,-.512,w,6.956,.404,sand,M.STUCCO)
 q.box(0,6.564,-.156,w,1.284,.297,trim,M.STUCCO)
 q.box(0,9.748,-.17,w,1.067,.364,sand,M.STUCCO)
 course(q,0,10.021,0,w+.136,0xe8dfcb,[[.173,.153,.421],[-.006,.183,.266],[-.076,.053,.307],[-.781,.096,.127]])
 course(q,0,7.127,0,w+.054,0xcfbda4,[[.061,.152,.225],[-.086,.115,.19],[-.181,.071,.153],[-.995,.127,.247]])
 let r=rng(412)
 for(let i=0;i<5;i++){
  let f=q.sub((i-2)*p,0)
  f.box(0,8.21,-.166,p,2.028,.292,0xd3c7b3,M.STONE)
  let t=f.sub(0,.005)
  pane(t,0,2.033,7.272,9.166,2,sash,M.WINDOW,l,.017,8.552,.069,r.pick([0x87817e,0x97887f,0x99867a]))
  for(let x of [-.507,.506])if(l){
   f.front(x,8.881,.065,.035,.502,sash)
   f.front(x,8.843,.073,.988,.037,sash)
  }
  f.box(0,7.231,.076,2.246,.116,.2,0xcaba9e,M.STONE)
  for(let d of [-1,1]){
   f.box(1.272*d,8.244,.007,.427,2.135,.125,sand,M.STONE)
   f.box(1.451*d,4.576,-.166,.146,2.803,.35,sand,M.STONE)
   f.box(1.23*d,9.23,.052,.36,.1,.179,0xcfc0ac,M.STONE)
   if(i===0&&d<0||i===4&&d>0){
    for(let k=0;k<7;k++)f.box(1.293*d,6.911+k*.455,.079,.41+(k%2)*.213,.213,.156,0xc7b69b,M.STONE)
    f.disk(1.27*d,9.671,.046,.104,.104,0xb5a788,M.STONE)
   }
  }
  f.front(0,4.678,-.169,p-.126,2.596,0xb9bfba,M.GLASS)
  for(let j=0;j<=4;j++)f.box((j-2)*(p-.189)/4,4.681,-.119,.068,2.598,.137,trim,M.PLANK,29)
  for(let j=0;j<=3;j++)f.box(0,3.476+j*.809,-.132,p,.078,.124,trim,M.PLANK,29)
  if(l)for(let k=-2;k<2;k++)for(let j=0;j<3;j++){
   f.front((k+.5)*(p-.19)/4,3.882+j*.809,-.15,.629,.714,r.pick([0x9ba19c,0xa6a6a2,0xb9b5aa]),M.GLASS)
  }
 }
 for(let x of [-7.431,-2.175,-.32,7.404]){
  q.box(x,3.047,-.137,.357,5.992,.481,sand,M.STUCCO)
  q.box(x,.485,-.114,.41,.747,.547,0xa79f8e,M.STONE)
 }
 let f=q.sub(-4.818,0)
 f.front(0,1.813,-.736,5.082,3.389,coffee,M.STONE)
 pane(f,-1.525,1.719,.384,3.412,2,stainless,54,l,-.272,2.749)
 pane(f,1.531,1.724,.384,3.412,2,stainless,54,l,-.273,2.749)
 door(reveal(f,0,1.447,.154,3.386,.503,coffee),0,0,1.402,3.385,stainless,l,435,false,54)
 f.box(0,3.813,.507,5.069,.783,1.25,coffee,M.FABRIC)
 f.b.quad(f.p(-2.534,4.202,1.142),f.p(2.534,4.202,1.142),f.p(2.534,5.059,.026),f.p(-2.534,5.059,.026),0x343432,M.FABRIC)
 sign(f,0,3.895,1.139,4.372,.686,'Caffè Stellato',paper,'Script',400,2,false,true)
 sign(f,0,3.58,1.151,2.29,.136,'GELATO   •   ESPRESSO',paper,'Narrow',460,9)
 for(let d of [-1,1]){
  let g=f.sub(d*2.508,.542,-pi/2*d)
  g.front(0,4.122,.032,1.154,1.427,coffee,M.FABRIC)
  sign(g,0,4.008,.041,1.04,.282,'Stellato',paper,'Script',400)
 }
 // Stair to the hotel and the former pizza space at 441.
 let stair=reveal(q,-1.179,1.712,.155,3.425,.686,sand)
 door(stair,0,.036,1.507,3.413,0x685345,l,439,false,M.GLASS,true,.729)
 sign(q,-1.216,3.684,.083,1.409,.263,'BAKER',bronze,'Fraunces',580,14)
 let v=q.sub(3.534,0)
 v.box(0,.376,-.067,7.661,.631,.341,0xa04531,M.TILE)
 v.front(0,2.142,-1.067,7.683,3.078,0x393c38,M.STUCCO)
 pane(v,-2.626,2.373,.697,3.471,2,iron,M.GLASS,l,-.142,2.894,.086,0x8e8476)
 pane(v,2.479,2.483,.697,3.471,2,iron,M.GLASS,l,-.141,2.894,.086,0x93897a)
 v.box(0,.437,-.093,2.683,.658,.464,0x564638,M.STONE)
 door(reveal(v,0,2.772,.158,3.458,.91,iron,M.METAL,.167),0,.031,2.705,3.409,iron,l,441,true,M.GLASS)
 if(l){
  for(let i=0;i<39;i++)v.front(-3.796+i*.199,.393,.109,.009,.569,0x78402d)
  for(let j=0;j<3;j++)v.front(0,.165+j*.193,.11,7.628,.012,0x76422f)
 }
 shade(v,0,3.622,7.53,.041,.853,0x25272c,l,'','Narrow',0,.406,.181)
 for(let j of [-1,1]){
  v.front(j*2.478,1.786,-.12,.937,1.078,0xeddebf,M.FABRIC)
  sign(v,j*2.478,1.989,-.113,.824,.221,'FOR LEASE',0x293d54,'Narrow',710)
  sign(v,j*2.478,1.745,-.108,.781,.124,'441 EMERSON',0x854436,'Narrow',590)
  v.front(j*2.478,1.531,-.099,.626,.024,0x383e4f)
 }
}
function ruby(b,rec,l){
 const q=new Frame(b,9.15,-49.545,pi/2)
 const wheat=0xd2b67f,sand=0xe1ca98,wood=0x8f5835,r=rng(445),red=0xb43121
 shell(b,rec,l,wheat,M.STUCCO,'W')
 const w=15.31
 q.box(0,5.317,-.126,w,2.824,.274,sand,M.STUCCO)
 q.box(0,3.859,.193,w,.319,.563,0xd8bd83,M.STUCCO)
 q.front(0,2.302,-.533,w,4.412,0x4c3b2b,M.STUCCO)
 course(q,0,6.667,.019,w,wheat,[[.143,.183,.244],[-.042,.173,.124],[-.37,.423,.109,.851]])
 for(let x of [-7.479,0,7.479]){
  q.box(x,3.434,-.029,.386,6.78,.368,wheat,M.STUCCO)
  for(let i=-1;i<=1;i++){
   q.box(x+.128*i,5.215,.197,.087,2.579-abs(i)*.351,.12,0xdcbd80,M.STONE)
  }
 }
 let f=q.sub(-3.852,0)
 f.box(0,2.159,-.312,7.268,4.081,.169,0xb35129,M.STUCCO)
 for(let d of [-1,1]){
  f.box(d*2.433,.426,-.057,2.456,.66,.199,0x573733,M.STONE)
  pane(f,d*2.37,2.351,.771,3.374,2,iron,57,l,-.061,2.889,.051)
  f.front(d*2.382,1.389,.026,1.018,1.072,0x79241d,M.PLANK)
  for(let j=0;j<4;j++){
   let a=f.sub(d*2.382+(j%2-.5)*.487,.036,0,1.128+.486*(j>>1))
   a.front(0,0,.002,.452,.458,0xeecdae)
   a.disk(0,.04,.006,.176,.167,r.pick([0x694835,0xb56934,0x784730]),M.FABRIC,16)
   if(l===2)for(let k=0;k<15;k++)a.disk(r.b(-.112,.112),.04+r.b(-.107,.114),.009,.028,.032,r.pick([0xd98549,0xe9ce8e,0x778642,0xb34629]),M.FABRIC,6)
  }
 }
 door(f,0,-.107,2.18,3.411,iron,l,443,true,57)
 f.box(0,3.496,.123,7.089,.743,.392,0x352e29,M.PLANK)
 sign(f,0,3.443,.331,3.553,.549,'TASTY POT',0xffeac5,'Sans',820,4,true,true)
 f.disk(-2.037,3.486,.352,.287,.287,red,M.STONE,22)
 f.disk(-2.036,3.508,.361,.168,.138,paper,M.GLOW)
 for(let x of [-2.893,2.897]){
  f.pole(x,.368,2.496,.729,.214,red,M.FABRIC,.186,16)
  f.pole(x,.368,3.192,.078,.129,0xeeba66,M.METAL)
  f.pole(x,.368,2.434,.069,.126,gold,M.METAL)
  for(let j=0;j<5;j++)f.pole(x,.368,2.607+j*.12,.012,.207,0xcb5131,M.METAL)
 }
 // The Burmese restaurant has a timber frame and a narrow projecting sign.
 let t=q.sub(3.799,0)
 t.box(0,2.381,-.338,7.321,4.582,.371,0xd4cca6,M.STUCCO)
 t.box(0,4.371,1.197,7.71,.143,2.574,0xe2cea3,M.STONE)
 t.box(0,4.419,2.421,7.79,.238,.152,0xb78a5a,M.STONE)
 for(let i=0;i<4;i++){
  t.pole(-2.739+i*1.824,1.66,4.279,.031,.094,0xffdfac,M.GLOW)
 }
 let bay=t.sub(-.994,0)
 pane(bay,0,4.511,.597,3.051,4,wood,53,l,.023,0,.103)
 pane(bay,0,4.593,3.071,4.198,5,wood,M.GLASS,l,.021,3.622,.093,0x908477)
 bay.box(0,.328,.018,4.584,.563,.139,wood,M.PLANK)
 for(let i=0;i<4;i++){
  bay.ring((i-1.5)*1.127,2.418,.111,.465,.538,.09,wood,M.PLANK,14)
 }
 let doorframe=t.sub(2.381,0)
 door(doorframe,0,-.127,1.837,3.183,nut,l,445,true,53,true,.486)
 doorframe.box(0,3.537,-.009,2.016,.741,.207,0xd4cca6,M.STUCCO)
 sign(doorframe,0,3.371,.101,.721,.205,'445',iron,'Sans',420,14)
 let hanging=pic('ruby',191,64,(g,w,h)=>{
  g.fillStyle='#252a2d';g.fillRect(0,0,w,h)
  g.strokeStyle='#e7dbc3';g.lineWidth=1.3;g.strokeRect(3,3,w-6,h-6)
  textFit(g,'R',27,32,28,39,'Script',400,'#efebe3')
  textFit(g,'Rangoon Ruby',113,24,134,20,'Fraunces',590,'#fffaf1')
  textFit(g,'BURMESE CUISINE',111,45,109,11,'Narrow',475,'#fffaf2',7)
 })
 blade(t,3.219,3.031,.071,1.333,1.007,.376,silver,hanging,paper,l)
 t.box(3.246,1.736,.095,.501,.735,.151,stainless,M.METAL)
 t.front(3.246,1.742,.176,.44,.671,paper)
 if(l===2)for(let j=0;j<16;j++)t.front(3.25,2.025-.038*j,.186,.369*r.b(.6,1),.01,iron)
 // Parklet in the two end parking spaces. Keep the walking line open.
 const y=new Frame(b,5.107,-49.079,pi/2,.141)
 const L=11.218
 y.box(0,-.061,0,L,.179,1.864,wood,M.PLANK)
 y.box(0,.544,.853,L,.953,.07,0x74502d,M.PLANK)
 y.box(0,1.024,.849,L+.026,.064,.148,nut,M.PLANK)
 for(let i=0;i<=4;i++){
  let x=L*(i/4-.5)
  for(let d of [-1,1])y.box(x,1.391,d*.84,.089,2.819,.081,wood,M.PLANK)
  y.box(x,2.749,0,.073,.099,1.987,nut,M.PLANK)
  if(!i)continue
  let p=y.sub(x-L/8,0)
  p.box(0,2.745,0,L/4-.097,.039,1.781,0xd7c4a0,M.FABRIC)
  evviaTable(p,l,r)
  if(l){
   y.pipe([x-L/4,2.702,.842],[x,2.702,.842],.012,iron,M.METAL)
   for(let j=0;j<5;j++)y.ball(x-.219-j*.588,2.636,.842,.036,0xffaf50,M.GLOW,.052,.036,5)
  }
 }
 for(let d of [-1,1]){
  y.box(0,2.801,d*.839,L,.143,.089,nut,M.PLANK)
  y.box(d*L/2,.518,0,.091,.983,1.829,wood,M.PLANK)
 }
}
function arcRoof(f,x,w,y,h,d,l){
 for(let j=0;j<18;j++){
  let u=j/9-1,v=(j+1)/9-1,lo=y+h*(1-u*u),hi=y+h*(1-v*v)
  f.b.quad(f.p(x+u*w/2,lo,d),f.p(x+v*w/2,hi,d),f.p(x+v*w/2,hi,0),f.p(x+u*w/2,lo,0),0x8c9999,M.METAL)
  f.beam([x+u*w/2,lo,d],[x+v*w/2,hi,d],.047,.058,0x56625f,M.METAL)
  if(l&&j%3===0)f.beam([x+u*w/2,lo,.002],[x+u*w/2,lo,d+.03],.042,.064,0x5a605b,M.METAL)
 }
 if(l)for(let d1 of [-1,1])f.beam([x+d1*w*.248,y-.52,.009],[x+d1*w*.248,y+.219,d*.863],.057,.071,0x6e7674,M.METAL)
}
function tane(b,rec,l){
 const q=new Frame(b,9.15,-34.115,pi/2),stone=0xe4dfd0,white=0xeeeae0,al=0x9b9d97
 shell(b,rec,l,stone,M.STUCCO,'W')
 let width=15.566
 q.front(0,4.211,-1.067,width,8.443,0x524847,M.STUCCO)
 q.box(0,7.868,-.511,width,1.376,1.025,stone,M.STUCCO)
 q.box(0,4.315,-.511,width,1.771,1.025,stone,M.STUCCO)
 let stop=-width/2
 for(let x of [-6.444,-5.343,-4.242,-1.093,.059,1.21,4.637,5.852]){
  let X=x-.426,w=X-stop
  q.box((X+stop)/2,6.129,-.197,w,2.309,.398,stone,M.STUCCO)
  let u=reveal(q,x,.841,5.087,7.253,.185,0xb3aea2,M.STONE)
  pane(u,0,.814,5.081,7.247,1,al,M.WINDOW,l,0,6.792,.049,0x938f84)
  q.box(x,7.025,-.105,.041,.431,.061,al,M.METAL,29)
  q.box(x,5.087,.063,.966,.092,.174,white,M.STONE)
  stop=x+.424
 }
 q.box((width/2+stop)/2,6.137,-.197,width/2-stop,2.284,.397,stone,M.STUCCO)
 q.box(0,8.443,.681,width+.189,.081,1.537,0x807d72,M.METAL)
 for(let j=0;j<=18;j++){
  let x=.849*(j-9)
  q.beam([x,7.644,.074],[x,8.433,1.369],.046,.061,al,M.METAL)
  q.box(x,8.047,.052,.067,.751,.112,al,M.METAL)
 }
 for(let [x,w] of [[-7.56,.465],[-1.219,.574],[4.692,6.343]]){
  q.box(x,1.829,-.169,w,3.579,.354,stone,M.STUCCO)
  q.box(x,.364,-.129,w,.676,.334,0x73685b,M.STONE)
 }
 let e=q.sub(.289,0)
 let lobby=reveal(e,0,2.938,.151,3.506,.961,stone)
 door(lobby,0,.035,2.871,3.469,0x474b4c,l,471,true,M.GLASS,false,.164)
 arcRoof(e,0,3.929,4.029,.428,1.105,l)
 l&&e.box(-1.691,1.183,.247,.381,2.256,.513,0xb9b7aa,M.METAL)
 e.box(3.793,.924,.052,.351,.166,.053,0xa1341c,M.METAL)
 e.box(4.031,.383,.106,.063,.447,.179,0x815b47,M.METAL)
 e.box(4.019,.642,.126,.232,.085,.259,0xad3927,M.METAL)
 // Small Japanese dining room. Matte charcoal boards, warm timber in the
 // reveal and a split curtain contrast with the adjacent pale office entrance.
 let t=q.sub(-4.448,0)
 const cedar=0x98673b
 t.box(0,1.754,-.539,6.013,3.489,.208,iron,M.STUCCO)
 let p=reveal(t,0,5.986,.155,3.428,.298,cedar,M.PLANK)
 door(p,1.684,.009,1.537,2.995,nut,l,461,false,57,true,.37)
 pane(p,-1.025,3.697,.658,3.223,3,iron,57,l,.133,2.693,.057,0xdacaad)
 t.box(-1.017,.368,-.034,3.975,.597,.123,0x3a3933,M.STONE)
 t.box(0,3.453,.098,6.028,.883,.369,0x32342f,M.PLANK)
 sign(t,-.145,3.481,.301,1.723,.429,'TANE',0xffefd0,'Sans',510,16,true,true)
 t.front(.135,3.686,.313,.186,.017,0xffddb3,M.GLOW)
 sign(t,1.742,3.456,.301,1.942,.193,'VEGAN IZAKAYA',paper,'Narrow',530,13)
 for(let j=0;j<5;j++)t.box(1.112+j*.282,2.691,.065,.273,.604,.025,0x43443b,M.FABRIC)
 for(let i=0;i<8;i++)t.box(-2.907+i*.097,1.603,-.045,.056,2.906,.166,cedar,M.PLANK,29)
 for(let z of [-.04,.097])t.pole(2.619,z,.665,2.291,.119,cedar,M.PLANK)
 if(l){
  t.pole(.584,.22,2.209,.699,.194,0xf7d798,M.GLOW,.183,13)
  for(let j=0;j<=6;j++)t.pole(.584,.22,2.209+.116*j,.016,.195,bronze,M.METAL,.195,13)
  pots(t,-2.465,.388,rng(461),l,.84,0x516342,.139)
 }
}
function bank(b,rec,l){
 // Approximate bays on the original Lytton/Emerson footprint. Laser returns
 // show a tall hipped ridge along Lytton and a lower two-storey rear wing.
 const q=new Frame(b,-19.83,-122.751,pi),sand=0xe2d3b9,taupe=0x9b8c7a,trim=0x696258,glass=0x868c87
 q.box(0,4.388,0,21.366,8.564,16.825,sand,M.STUCCO)
 q.box(-2.243,10.69,3.347,16.835,4.266,10.303,sand,M.STUCCO)
 q.box(-8.01,10.677,-4.546,5.295,4.147,7.744,sand,M.STUCCO)
 for(let [f,w,n] of [[q.sub(0,8.47),21.381,6],[q.sub(-10.711,0,pi/2),16.855,5]]){
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5),a=f.sub(x,0),pitch=w/n
   let tall=n===5||i<5
   for(let k=0;k<(tall?3:2);k++){
    let low=k*4.147+.672
    pane(a,0,pitch-.789,low,low+3.195,k?2:3,trim,k===0?M.GLASS:M.WINDOW,l,.023,low+2.548,.068,glass)
    a.box(0,low-.048,.079,pitch-.527,.142,.257,sand,M.STONE)
    a.box(pitch/2,low+1.152,.129,.417,4.275,.346,taupe,M.STONE)
    a.box(0,low+3.628,.179,pitch,.24,.467,sand,M.STONE)
   }
  }
  f.box(0,8.446,.283,w+.914,.287,.721,taupe,M.STONE)
  f.box(0,4.264,.326,w+.984,.279,.783,0x7a6a58,M.STONE)
 }
 let e=q.sub(-5.302,8.612)
 door(e,0,.033,2.792,3.918,trim,l,192,true,M.GLASS)
 canopy(e,0,3.904,4.633,.026,2.116,0x566753,l)
 const roof=(x,z,w,d,y,h)=>{
  const f=q.sub(x,z,0,y),W=w/2,L=d/2
  f.box(0,-.086,0,w,.253,d,0x625344,M.PLANK)
  if(l)for(let i=0;i<=18;i++)f.box(W*(i/9-1),-.259,L-.731,.112,.151,1.154,0x654c3b,M.PLANK)
  for(let i of [-1,1]){
   let A=f.p(-W+h,h,0),B=f.p(W-h,h,0)
   b.quad(f.p(-W,0,i*L),f.p(W,0,i*L),B,A,0x905942,M.TILE,[0,.877,i*.476])
   b.tri(f.p(i*W,0,-L),f.p(i*W,0,L),i<0?A:B,0x905942,M.TILE,[i*.687,.722,0])
  }
 }
 roof(-2.197,3.413,18.878,12.539,12.817,3.417)
 roof(-8.207,-4.585,7.971,9.549,12.717,1.627)
}
