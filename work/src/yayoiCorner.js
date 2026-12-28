// University and Waverley both have a timber sign, each bridging the
// walk-in porch. The actual door swings from the diagonal corner glazing.
import {M,cos,sin,pi,tint} from './palette.js'
import {iron,door} from './millwork.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {wall,grille} from './eastMasonry.js'
import {kana,lunch} from './university403Prints.js'
import {cutD,cutLen,cornerGlass,woodenDoor,doorHeight,woodenWidth,flyers,west} from './university403Plan.js'

const paint=0xf5ead2,trim=0x272421,slate=0x51565f,honey=0xd4a775
const maple=M.MAPLE,metal=M.METAL
const high=3.924
const sideAngle=Math.atan2(1,-west),length=Math.hypot(west,1)

// Simple raised brass letter strokes remain attached to the moving leaf.
function leafWord(q){
 const mark=0x39201a
 function stroke(x,y,u,v){
  q.beam([x,y,.054],[u,v,.054],.006,.005,mark,M.MATTE)
 }
 const r=q.sub(-.237,.003,0,1.235)
 function pair(a,b,c,d){r.beam([a,b,.052],[c,d,.052],.006,.004,mark)}
 for(let x of [0,.193]){
  pair(x,.086,x+.039,.039);pair(x+.078,.086,x+.039,.039);pair(x+.039,.04,x+.039,0)
 }
 pair(.096,0,.131,.086);pair(.131,.086,.171,0);pair(.114,.031,.156,.031)
 r.ring(.335,.042,.052,.039,.046,.006,mark,M.MATTE,14,0,2*pi)
 pair(.413,0,.413,.086)
 for(let y of [.004,.083])pair(.397,y,.429,y)
 r.box(.46,.015,.052,.022,.025,.005,0xa4281d)
 for(let i=0;i<2;i++){
  let w=[.483,.31][i]
  for(let j=0;j<4;j++){
   let u=-w/2+.25*w*j
   stroke(u,1.197-i*.032,u+w*.203,1.197-i*.032)
  }
 }
}
function entrance(f,l){
 const q=woodenDoor(f),w=woodenWidth,h=doorHeight,c=q.sub(w/2,0)
 const edge=cornerGlass(f)
 q.box(0,.014,0,w+.139,.032,.282,0x887569,metal)
 q.box(0,h+.065,0,w+.103,.135,.145,paint,M.STUCCO)
 for(let s of [-1,1])q.box(s*w*.5,h/2,0,.079,h,.127,trim,metal)
 const first=q.b.vi
 q.box(0,h/2,0,w-.091,h-.052,.082,0xe0b886,maple)
 q.box(0,.061,-.046,w-.122,.073,.023,trim,metal)
 if(l){
  for(let s of [-1,1]){
   q.pole(-.472,.133*s,.744,1.16,.019,trim,metal,.017,11)
   for(let y of [.789,1.863])q.pipe([-.471,y,.032*s],[-.472,y,.133*s],.019,trim,metal,.022,7)
  }
  // A dark narrow edge shows even when the leaf is open against the sun.
  for(let x of [-.569,.569])q.box(x,1.297,0,.021,h-.086,.089,0x654932,maple)
  if(l===2){
   for(let i=0;i<17;i++)q.box((i-8)*.065,1.306,.042,.0054,2.427,.002,tint(0xe2bb8b,.956+.044*cos(i)),maple,1)
   leafWord(q)
  }
 }
 for(let j=first;j<f.b.vi;j++){
  f.b.v[j*5+3]=4096+c.x
  f.b.v[j*5+4]=4096+c.z
 }
 q.flat(0,.004,-.516,1.289,.927,0x513e31,M.FABRIC)
 q.box(.753,1.376,.125,.106,.169,.036,0x473b31,metal)
 q.front(.753,1.394,.147,.085,.074,0x2b2523,M.GLASS)
 const end=cutLen-w-.221,start=end-.631
 glazing(edge,(end+start)*.5,.629,.028,h,1,trim,l,0,0,.046,.26)
 if(l){
  let r=edge.sub((end+start)*.5,0)
  r.front(0,1.558,.018,.46,.217,0xf8f3ed)
  sign(r,0,1.561,.023,.399,.113,'403',iron,'Fraunces',500,15)
  for(let i=0;i<2;i++){
   r.front(-.051,.905+i*.185,.016,.31,.138,0xfaf2e0)
   sign(r,-.051,.914+i*.185,.022,.27,.064,i?'DINE  IN':'TO  GO',iron,'Sans',600,3)
  }
 }
 return start-.076
}
function shades(q,w,base,top,tone,l){
 if(!l)return
 const h=top-base,n=Math.max(5,Math.floor(h/(l===2?.057:.128)))
 const z=-.146
 q.box(0,top+.022,z,w,.062,.073,0x89532f,maple)
 for(let i=0;i<n;i++){
  const y=top-h*(i+.5)/n,t=.511*h/n
  if(l===1)q.box(0,y,z,w,t*.677,.077,tone,maple,51)
  else{
   const v=(s,d)=>q.p(s*w*.5,y+d*t*.513,z+d*.038)
   q.b.quad(v(-1,-1),v(1,-1),v(1,1),v(-1,1),tint(tone,.931+.073*sin(i*6.13)),maple)
   q.box(0,y+t*.513,z+.038,w,.005,.006,tint(tone,.68),metal,1)
  }
 }
 if(l===2)for(let s of [-1,1])q.pole(s*(w/2-.225),z,base-.034,h+.067,.006,0xd2af78,M.FABRIC,.006,5)
}
function light(q,w,n,l,shade=0,left=false){
 const b=.731,h=doorHeight
 const p=q.sub(w/2,0)
 p.box(0,b/2,-.016,w,b,.197,slate,M.STUCCO,31)
 p.box(0,b-.016,-.023,w+.018,.044,.247,0x383837,metal)
 p.box(0,b-.083,-.143,w,.196,.111,0xf1ede5,M.STUCCO,19)
 glazing(p,0,w-.063,b+.018,h,n,trim,l,-.005,0,.051,.385)
 if(shade)shades(p,w-.047,shade,h-.094,left?0xa0734f:0x93613d,l)
}
function transoms(q,w,n,l){
 const y=doorHeight+.228,h=high-y
 const a=q.sub(w*.5,0)
 a.box(0,y-.124,-.008,w,.246,.192,paint,M.STUCCO)
 glazing(a,0,w-.051,y-.009,y+h-.042,n,trim,l,0,0,.078,.422)
}
function fins(q,w,l){
 q.front(w/2,4.941,.008,w,2.142,0x282725,metal)
 q.box(w/2,3.856,.022,w,.071,.139,0x312c29,metal)
 if(!l)return
 let n=Math.round(w*(l===2?12.4:4.1))
 for(let i=0;i<n;i++)q.box(w*(i+.5)/n,4.954,.052,.037,2.141,.094,i%2?0x46413d:0x3c3735,metal,13)
}
function signBridge(q,w,l){
 const p=q.sub(w*.5,.05,0,3.118)
 p.box(0,0,0,w,.688,.18,honey,maple)
 p.box(0,-.317,-.081,w-.028,.049,.126,0x9b6747,maple)
 const k=w/5.513,uv=kana()
 for(let i of l?[0,1]:[1]){
  const x=.022*(1-i),y=-.019*(1-i),z=.097+i*.028,c=i?0x29211f:0x896543
  sign(p,x-.08*k,y,z,k*1.877,.513,'YAYOI',c,'Fraunces',555,2,false,true)
  sign(p,x+1.742*k,y+.023,z,k*1.401,.38,uv,c)
 }
 sign(p,-1.876*k,.093,.099,1.493*k,.144,'JAPANESE  TEISHOKU',0x402a22,'Fraunces',540,1,false,true)
 sign(p,-1.876*k,-.097,.099,1.386*k,.144,'RESTAURANT',0x402a22,'Fraunces',540,3,false,true)
 p.box(.864*k,-.128,.103,.1,.099,.023,0xab2b18,metal)
 if(l){
  for(let a of [-2.242,1.607])p.box(a*k,.595,-.049,.044,.521,.041,trim,metal)
  for(let i=0;i<4;i++)p.box(k*(.843+.044*(i%2)),i<2?-.101:-.142,.116,.026,.023,.005,0xe69a69)
 }
}
function column(q,x,w,top=high){
 q.box(x,top*.5,-.047,w,top,.296,paint,M.STUCCO,31)
}
function vestibule(f,l){
 const end=entrance(f,l),q=cornerGlass(f)
 column(q,.019,.172)
 column(q,end+.025,.166)
 column(q,cutLen-.037,.199)
 light(q.sub(.097,0),end-.116,4,l)
 transoms(q.sub(.08,.002),cutLen-.163,4,l)
 q.box((end-.019)*.5,1.323,.064,.149,2.615,.16,0x383737,metal)
 f.box(.245,1.941,-.232,.493,3.882,.523,paint,M.STUCCO,31)
 f.box(2.172,3.967,-2.211,4.283,.083,4.316,paint,M.STUCCO,32)
 if(!l)return
 q.box((end-.019)*.5,1.357,.187,.049,.176,.143,0x3a3931,metal)
 for(let x of [1.495,2.738])f.pole(x,-.908,3.903,.029,.07,0x302926,metal,.065,9)
 const v=flyers(f)
 for(let i of [-1,1]){
  const t=v.sub(.279*i,0,.057*i)
  t.box(0,1.048,0,.542,.866,.049,0x35231d,metal)
  sign(t,0,1.08,.031,.514,.752,lunch(+(i>0)))
  for(let a of [-1,1]){
   t.beam([a*.241,0,.146],[a*.207,.848,-.013],.03,.026,0x36211b,metal)
   t.beam([a*.221,0,-.185],[a*.192,.687,-.009],.027,.021,0x633326,maple)
   t.box(a*.235,.064,-.005,.043,.041,.357,0x271b16,metal)
  }
 }
}

export function front403(f,l){
 const d=cutD*length,w=12.602
 // Brick paving continues back through the recessed corner and the
 // Phở alcove. Stop at the ramp apron and leave the white gutter bare.
 const Y=-.014,p=f.p.bind(f),brick=0xb5755a
 f.flat(6.37,Y,.994,13.472,2.06,brick,M.BRICKWALK)
 f.flat(10.847,Y,-.526,1.52,.976,brick,M.BRICKWALK)
 f.b.tri(p(-.366,Y,-.038),p(4.233,Y,-.038),p(.248,Y,-4.414),brick,M.BRICKWALK)
 f.b.quad(p(-.366,Y,-.038),p(.248,Y,-4.414),p(.639,Y,-13.227),p(-.213,Y,-13.227),brick,M.BRICKWALK)
 const v=f.sub(0,0,sideAngle),edge=27.46*length
 // The 2020 survey has one long, slightly skewed west return.
 wall(v,-edge,0,high,6.067,paint)
 wall(v,-edge,-w,-.162,high,paint)
 wall(f,0,9.997,high,6.056,paint)
 // Do not extend the original straight window fronts into the porch.
 column(f,4.208,.323);column(f,7.711,.351);column(f,9.859,.255)
 light(f.sub(4.341,-.134),3.196,2,l,1.124)
 light(f.sub(7.88,-.128),1.866,1,l,.837)
 transoms(f.sub(4.338,-.121),3.233,2,l)
 transoms(f.sub(7.871,-.119),1.869,1,l)
 for(let [a,b]of [[-12.435,-9.361],[-8.88,-7.392],[-6.979,-4.415]]){
  light(v.sub(a,-.115),b-a,2,l,a<-9.9?1.415:a<-8?1.982:1.826,true)
  transoms(v.sub(a,-.109),b-a,2,l)
 }
 for(let [x,n]of [[-12.57,.367],[-9.111,.507],[-7.176,.431],[-d,.351]])column(v,x,n)
 fins(v.sub(-w,0),w-.199,l)
 fins(f.sub(.221,0),9.604,l)
 vestibule(f,l)
 signBridge(f.sub(.067,.102),5.631,l)
 signBridge(v.sub(-5.946,.083),5.778,l)
 if(l){
  for(let u of [3.18,6.475,13.23])grille(v,u-edge,4.411-.16,.027,1.763,.746,0xd2bfa4,l)
  for(let u of [7.433,10.708])door(v,u-edge,.012,1.169,2.509,0x8d826d,l,'',false,41,false,1.926)
  for(let u of [2.188,9.787])v.pole(u-edge,.082,-.045,6.144,.073,0xb5aa91,metal,.071,8)
 }
}
