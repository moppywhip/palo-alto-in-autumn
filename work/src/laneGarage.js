import {Frame} from './mesh.js'
import {pi,TAU,ceil,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver} from './millwork.js'
import {bush} from './garden.js'
import {emblem} from './laneDetails.js'

import {ivy} from './eastBank.js'
import {bryantRows,garageDeck,bryantCars} from './laneCars.js'
// 445 Bryant. Ground level and arcade on Florence, including the two
// angled staircases, stepped photovoltaic array, public lifts and
// the narrower north deck backing the community center. Sources and
// limits of the walkable garage are in references/lanes.md.
const frame=0xd5c3b0,column=0xb05b43,blue=0x476683,mullion=0x293740,
 rail=0x8a9392,flint=0x88827b,stone=0xb9afa1,yellow=0xf4b735,
 navy=0x22496a,slate=0x36454f,china=0xf8f5e6,parking=0x125085
const span=9.344,start=-82.279,story=3.376,deck=i=>3.549+i*story
const W=183.478,E=248.167,S=-46.835,N=-87.513,L=190.946,R=210.122
const west=(b)=>new Frame(b,W,start,pi/2)
const east=(b)=>new Frame(b,E,start+span*3,-pi/2)
function occupancy(){
 // APGS matrix as in the March 2025 drawings. Values are a snapshot,
 // not connected to the actual occupied parking counts.
 return pic('lane-bryant-spaces',115,229,(c,w,h)=>{
  c.fillStyle='#185476';c.fillRect(0,0,w,h)
  c.fillStyle='#eaf4f5';c.fillRect(0,17,w,5)
  c.beginPath();c.arc(w/2,20,20,0,TAU);c.fill()
  textFit(c,'P',w/2,20,24,25,'Sans',770,'#13667c')
  for(let i=0;i<7;i++){
   let y=54+i*25.1
   c.fillStyle='#0d2c36';c.fillRect(52,y-8,56,16)
   textFit(c,['ROOF','LVL 4','LVL 3','LVL 2','LVL 1','LVL B','LVL C'][i],26,y,43,11,'Narrow',640,'#fff')
   textFit(c,['89','55','38','17','23','76','99'][i],78,y,35,12,'Sans',791,'#a4ed96',8)
  }
 })
}
export function arrowMark(q,x,y,z,w=1,c=china){
 q.flat(x-.372*w,y,z,1.156*w,.197*w,c,M.WHITELINE)
 q.b.tri(q.p(x+.198*w,y,z+.541*w),q.p(x+1.149*w,y,z),q.p(x+.198*w,y,z-.541*w),c,M.WHITELINE)
}
function entrySign(q,l,bryant){
 const high=3.092,board=3.341
 q.box(0,board,.261,8.318,.337,.565,slate,M.METAL)
 q.box(2.051,board,.545,4.139,.332,.026,parking,M.METAL)
 if(!l)return
 sign(q,2.198,board,.562,3.187,.216,'PUBLIC PARKING',china,'Sans',720,11,true)
 sign(q,-2.084,board,.547,2.13,.228,'EXIT ONLY',china,'Sans',582,11)
 q.disk(.381,board,.564,.125,.125,china)
 sign(q,.381,board,.566,.129,.169,'P',parking,'Sans',790)
 for(let x of [-3.335,-.82]){
  q.disk(x,board,.55,.116,.116,china)
  q.disk(x,board,.552,.104,.104,0x9d2a33)
  q.front(x,board,.554,.178,.028,china)
 }
 for(let s of [-1,1]){
  let v=q.sub(s*2.044,.421)
  v.box(0,high-.301,0,4.016,.143,.127,s<0?0x9c2c27:navy,M.METAL)
  if(s>0)sign(v,0,high-.302,.067,2.336,.113,'CLEARANCE   8′  2″',china,'Narrow',610,6)
  for(let i of [-1,1])v.box(i*1.73,high,.016,.023,.474,.033,iron,M.METAL)
 }
 let m=q.sub(0,bryant?1.691:.16,bryant?pi/2:0)
 if(bryant)for(let y of [4.131,5.99])q.box(0,y,.799,.103,.105,1.553,mullion,M.METAL)
 m.box(0,5.064,0,1.156,2.356,.192,slate,M.METAL)
 for(let a of bryant?[0,pi]:[0])m.sub(0,0,a).front(0,5.064,.099,1.115,2.323,china,M.SIGN,occupancy())
 for(let s of [-1,1]){
  let v=q.sub(s*4.659,.273)
  if(bryant&&s<0){
   sign(v,0,3.043,.032,.803,.335,'445',0x353027,'Sans',703,11)
   for(let [y,txt] of [[2.76,'Bryant'],[2.592,'Street']])sign(v,0,y,.032,.771,.199,txt,0x353027,'Sans',652,8)
   v.box(0,2.136,.04,.873,.353,.071,mullion,M.METAL)
   sign(v,0,2.14,.078,.803,.151,'WELCOME',china,'Sans',646,18)
   v.disk(.232,1.405,.035,.195,.278,china)
   v.disk(.232,1.405,.037,.184,.265,mullion)
   sign(v,.232,1.445,.039,.292,.217,'PAY',china,'Sans',654)
   sign(v,.232,1.28,.039,.29,.139,'↓',china)
  }else if(s>0){
   v.box(0,1.36,.041,.684,1.104,.07,navy,M.METAL)
   v.front(0,1.36,.079,.633,1.047,china,M.SIGN,emblem('sl-regs',112,165,[
    ['3 Hour',56,22,93,21,'Sans',691],['and Permit',56,43,92,18],['Parking',56,62,92,20],['8 am – 5 pm',56,88,92,13],['Mon – Fri',56,103,93,12],['NO RE-PARKING',56,131,96,10],['IN SAME ZONE',56,145,96,10]
   ]))
  }
 }
}
function fence(q,l,w,y,h=.798){
 q.box(0,y+h,0,w,.054,.074,rail,M.METAL)
 if(!l)return
 q.box(0,y+.077,.004,w,.051,.063,rail,M.METAL)
 let n=ceil(w/.133)
 for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  if(l===2||i===n||i%3===0)q.box(x,y+h*.5,0,i===0||i===n?.049:.022,h,.028,rail,M.METAL,15)
 }
}
function bodyFace(q,l,bryant,g){
 for(let j=0;j<4;j++){
  let x=j*span,v=q.sub(x,0)
  if(g){g.rect(q,x,0,1.054,.723);continue}
  v.box(0,6.479,-.071,1.031,12.705,.723,column,M.STUCCO)
  v.box(0,.315,-.056,1.092,.437,.795,stone,M.CONCRETE)
  v.box(0,12.824,-.06,1.104,.139,.81,tint(column,.809),M.STONE)
  v.box(0,13.784,-.151,1.056,1.915,.798,frame,M.STUCCO)
  if(l)for(let k=1;k<9;k++)v.front(0,.362+k*1.371,.293,1.039,.015,0x94513b,M.CONCRETE)
 }
 if(g)return
 for(let j=0;j<3;j++){
  let f=q.sub((j+.5)*span,-.188),entry=j===(bryant?0:2)
  for(let k=0;k<=3;k++){
   let y=deck(k)
   f.box(0,y-.112,-.036,span-.977,.924,.425,frame,M.STUCCO)
   if(k===3){
    f.box(0,y+1.317,-.031,span-.916,.298,.376,frame,M.STUCCO)
    f.box(0,y+.625,-.242,.376,1.368,.404,frame,M.STUCCO)
   }else f.box(0,y+1.562,-.116,.678,3.302,.54,frame,M.STUCCO)
   for(let s of [-1,1]){
    let u=s*2.25
    f.box(u,y+1.605,-.544,.234,3.215,.251,blue,M.METAL)
    if(k===3&&!l)continue
    for(let t of [-1,1])fence(f.sub(u+t*.943,.083),l,1.79,y+.31,k===3?.696:.722)
   }
   if(l){
    f.box(0,y+2.22,-.602,8.363,.133,.176,blue,M.METAL)
    if(k<3)f.box(0,y+2.785,-.023,8.317,.077,.628,tint(frame,.791),M.CONCRETE)
   }
  }
  if(entry)entrySign(f.sub(0,.187),l,bryant)
  else{
   f.box(0,1.503,-.118,.666,2.914,.551,frame,M.STUCCO)
   for(let s of [-1,1]){
    f.box(s*2.246,.335,-.132,3.838,.461,.296,stone,M.CONCRETE)
    fence(f.sub(s*2.246,.014),l,3.791,.527,.695)
   }
  }
 }
}
function photoArray(q,l){
 // 26 banks following the setbacks at both stairs and the upper ramp.
 for(let j=0;j<26;j++){
  const x=184.806+2.466*j,z0=j<13?-70.64:j<24?-87.652:-82.463,
   z1=j<2||j>=24?-55.345:-48.83,
   d=z1-z0,v=q.sub(x,(z0+z1)*.5)
  const h=17.17+.031*(z1+70)
  v.beam([0,h-.031*d,-d/2],[0,h,d/2],.142,.162,0x8d918e,M.METAL)
  v.b.quad(v.p(-1.181,h,d/2),v.p(1.181,h,d/2),v.p(1.181,h-.031*d,-d/2),v.p(-1.181,h-.031*d,-d/2),0x37414a,M.METAL)
  v.b.quad(v.p(-1.181,h-.055,d/2),v.p(-1.181,h-.031*d-.055,-d/2),v.p(1.181,h-.031*d-.055,-d/2),v.p(1.181,h-.055,d/2),0xa3a5a4,M.METAL)
  for(let s of [-1,1]){
   v.box(0,h+.031*(s-1)*d*.5-.04,s*d/2,2.417,.153,.083,0xc7c9c8,M.METAL)
   if(l)v.beam([s*1.178,h-.031*d,-d/2],[s*1.178,h,d/2],.132,.047,0xb6bab9,M.METAL)
  }
  if(j%2===1||!l)continue
  for(let z=z0+1.653;z<z1;z+=6.98){
   let H=h-.031*(z1-z)
   q.box(x,(H+13.803)/2,z,.147,H-13.817,.184,rail,M.METAL)
   q.box(x+1.187,H-.188,z,4.791,.177,.221,rail,M.METAL)
   if(l===2)for(let t of [-1,1])q.beam([x,H-1.173,z],[x+t*.964,H-.216,z],.113,.096,rail,M.METAL)
  }
 }
}

export function parkingBays(Q,l,rows){
 if(!l)return
 const access=pic('lane445-blue',82,82,(c,w,h)=>{
  c.fillStyle='#1366ab';c.fillRect(0,0,w,h);c.fillStyle=c.strokeStyle='#fff'
  c.beginPath();c.arc(33,12,7,0,TAU);c.fill()
  c.lineWidth=5
  c.beginPath();c.arc(35,48,21,.18,4.478);c.stroke()
  c.beginPath();c.moveTo(33,21);c.lineTo(38,43);c.lineTo(56,43);c.lineTo(66,62);c.lineTo(73,58);c.stroke()
  c.beginPath();c.moveTo(35,32);c.lineTo(51,32);c.stroke()
 })
 for(let [x,z,a,pitch,n,blue] of rows){
  let q=Q.sub(x,z,a,garageDeck)
  let step=a===pi||a===pi/2?-pitch:pitch
  let c=blue?0x367abe:0xe1ddce
  for(let i=0;i<=n;i++){
   q.flat(.051,.006,step*(i-.5),5.23,.104,c,M.WHITELINE)
   if(i===n)break
   if(l===2)q.box(2.284,.061,step*i,.202,.119,1.776,blue?c:0xc2bcb0,M.CONCRETE)
   if(blue)q.flat(-1.609,.009,step*i,1.203,1.203,0xffffff,M.SIGN,access)
  }
 }
}
function stripes(Q,l){
 if(!l)return
 parkingBays(Q,l,bryantRows)
 for(let x of [190,198,218,234.6,242]){
  for(let i of [-1,1])arrowMark(Q.sub(x,-77.642+i*1.826,i<0?pi:0),0,.17,0,1.027)
 }
 for(let [x,z,a] of [[236.2,-56.4,0],[224.278,-58.171,pi],[215.591,-54.66,0],[199.961,-93.551,-pi/2],[201.9,-105.354,pi/2],[194.957,-69.718,pi/2],[239.764,-69.715,-pi/2]])arrowMark(Q.sub(x,z,a),0,.17,0)
 for(let x of [186.33,245.124]){
  const q=Q.sub(x,-77.632,x<200?pi:0)
  q.flat(0,.168,.015,5.275,.122,yellow,M.WHITELINE)
  q.flat(.711,.169,2.055,.311,3.815,china,M.WHITELINE)
  q.flat(-1.034,.169,2.044,2.124,2.623,china,M.SIGN,emblem('bryant-stop',98,95,[['STOP',49,47,89,80,'Narrow',740]]))
 }
 for(let i=0;i<11;i++)Q.sub(192.711+i*.58,-50.094,pi/4).flat(0,.169,0,1.62,.103,0xdfdacc,M.WHITELINE)
}
export function fixtures(q,l,long,high=2.74){
 q.box(0,high,0,long,.107,.319,0xbbb2a9,M.METAL)
 q.box(0,high-.053,0,long-.109,.067,.196,0xfff7d8,M.GLOW)
 if(l===2)for(let i of [-1,1])q.box(i*long*.355,high+.281,0,.023,.541,.023,iron,M.METAL)
}
export function meter(q,l){
 q.box(0,1.054,0,.529,1.772,.536,0x414d56,M.METAL)
 q.box(0,1.728,.071,.542,.572,.551,navy,M.METAL)
 q.front(0,1.403,.351,.363,.262,0x94bcc5,M.GLOW)
 q.box(0,2.023,.068,.686,.089,.731,slate,M.METAL)
 sign(q,0,1.848,.352,.412,.259,'P',china,'Sans',747)
 sign(q,0,1.022,.274,.431,.124,'DAILY PERMITS',china,'Narrow',643)
 if(l===2){
  for(let i=-1;i<=1;i++)for(let j=0;j<5;j++)q.front(i*.04,1.136+j*.032,.272,.029,.021,0xa9b3bb)
  q.box(.159,1.208,.289,.127,.115,.061,iron,M.METAL)
  q.front(0,.751,.271,.376,.059,0x161a19)
 }
}
function service(Q,l,g){
 for(let [x,z,w,d,h] of [[188.195,-86.41,2.418,3.731,3.23],[207.545,-119.546,4.966,3.514,3.181],[241.1,-49.806,3.319,5.211,3.213],[189.58,-49.608,1.524,4.779,3.19],[192.772,-91.39,3.621,3.427,13.88]]){
  if(g){g.rect(Q,x,z,w,d);continue}
  Q.box(x,h/2+.119,z,w,h,d,0xb3aaa1,M.CONCRETE)
  let q=Q.sub(x,z-d/2,pi)
  q.front(0,1.352,.005,1.429,2.398,mullion,M.METAL)
  q.front(0,1.334,.017,1.292,2.331,0x838585,M.METAL)
  if(l){
   q.box(.492,1.224,.054,.189,.036,.08,silver,M.METAL)
   for(let v=0;v<12;v++)q.front(0,.422+.057*v,.019,.926,.018,slate)
   sign(q,0,1.733,.02,.912,.153,'STAFF ONLY',china,'Narrow',710,10)
  }
 }
 if(g){g.rect(Q,189.871,-84.581,.788,.683);return}
 meter(Q.sub(189.878,-84.577,-pi/2),l)
 if(!l)return
 for(let z of [-77.633,-56.768]){
  for(let t of [-1,1])Q.box(215.622,3.082,z+t*2.345,64.169,.095,.098,t===1?0x833e2e:0x686563,M.METAL)
  for(let j=0;j<=9;j++){
   const x=188.383+j*6.329
   fixtures(Q.sub(x,z),l,1.682)
   if(l===2){
    Q.box(x,3.028,z+.442,.048,.07,4.318,0xc3bbb2,M.METAL)
    Q.box(x+.118,3.028,z-1.012,.046,.079,2.574,0x989390,M.METAL)
    let v=Q.sub(x,z,0,2.841)
    v.box(.392,.071,0,.091,.136,.631,0x544f44,M.METAL)
    v.ball(.392,-.073,.271,.073,0x353d3d,M.GLASS,.071,.073,6)
    v.ball(.392,-.073,-.271,.073,0x353d3d,M.GLASS,.071,.073,6)
    v.box(.392,.039,0,.089,.106,.137,j%3?0xcb4143:0x55924f,M.GLOW)
   }
  }
 }
 for(let z of [-91,-98,-106,-114,-119])fixtures(Q.sub(200.334,z,pi/2),l,1.743)
 for(let [x,z,a,words] of [[196.127,-77.649,pi/2,'ADDITIONAL PARKING  ←'],[238.484,-77.645,-pi/2,'→  ADDITIONAL PARKING'],[201,-89.3,0,'PARKING   ↑'],[192.431,-57.102,-pi/2,'←   EXIT'],[239.668,-57.012,pi/2,'EXIT   ←']]){
  const f=Q.sub(x,z,a)
  f.box(0,2.748,0,2.479,.423,.089,navy,M.METAL)
  for(let t of [-1,1])f.box(t,3.095,0,.028,.421,.027,silver,M.METAL)
  sign(f,0,2.749,.046,2.281,.238,words,china,'Narrow',641,6)
 }
}
function concrete(Q,l,g){
 if(!g){
  Q.flat((W+E)/2,garageDeck,(S+N)/2,E-W+.209,S-N+.132,flint,M.CONCRETE)
  Q.flat((L+R)/2,garageDeck,(-121.824+N)/2,R-L,121.824+N-.003,flint,M.CONCRETE)
  stripes(Q,l)
  for(let k=0;k<4;k++){
   const y=deck(k)
   Q.box((W+E)/2,y-.133,(S+N)/2,E-W-.262,.276,S-N-.162,k===3?stone:flint,M.CONCRETE)
   if(k<3)Q.box((L+R)/2,y-.136,(-121.84+N)/2,R-L,.284,121.87+N,k===2?stone:flint,M.CONCRETE)
  }
  Q.box(L+.052,5.834,-106.174,.347,11.419,31.354,frame,M.CONCRETE)
  Q.box(R-.098,5.813,-104.666,.28,11.372,34.207,stone,M.CONCRETE)
  Q.box((L+R)/2,5.771,-121.824,R-L,11.332,.23,stone,M.CONCRETE)
  Q.box(L+1.382,7.935,-120.036,3.17,15.458,3.746,column,M.STUCCO)
  if(l)for(let x of [192.67,208.575])for(let z=-94;z>=-118;z-=2.58)Q.flat(x,10.342,z,4.031,.099,china,M.WHITELINE)
 }else{
  g.rect(Q,L+.052,-106.174,.347,31.354)
  g.rect(Q,R-.098,-104.666,.28,34.207)
  g.rect(Q,(L+R)/2,-121.824,R-L,.23)
  g.rect(Q,L+1.382,-120.036,3.17,3.746)
 }
 // Two slender column lines in the median. The circulation aisles
 // compress to a single, level grade on this walkable deck.
 for(let x of [199.812,205.12,210.413,215.868,221.34,226.648,232.182]){
  if(!g){
   Q.box(x,3.111,-67.162,.339,.369,40.032,stone,M.CONCRETE)
   for(let k=0;k<4;k++)Q.box(x,deck(k)-.221,-66.91,.641,.276,39.984,flint,M.CONCRETE)
  }
  for(let z of [-67.744,-66.221]){
   if(g)g.rect(Q,x,z,.711,.563)
   else{
    Q.box(x,6.886,z,.711,13.672,.563,stone,M.CONCRETE)
    if(l)Q.box(x,.463,z,.718,.566,.583,yellow,M.METAL)
   }
  }
 }
 for(let [x,z,a,n,w] of [[R,-87.548,0,6,32.916],[189.198,S,0,10,53.655]]){
  let q=Q.sub(x,z,a)
  if(g)g.rect(q,w/2,0,w,.313)
  else{
   for(let i=0;i<=n;i++){
    q.box(i*w/n,6.947,0,.458,13.727,.425,stone,M.CONCRETE)
    if(l&&i%2===0)q.box(i*w/n,7.15,z===S?.185:-.185,.763,14.129,.368,column,M.STUCCO)
   }
   for(let k=0;k<=4;k++)q.box(w/2,(k?deck(k-1):0)+.393,0,w,1.139,.294,frame,M.CONCRETE)
  }
 }
 // Side gates continue past the first structural bay.
 for(let q of [west(Q.b),east(Q.b)]){
  let a=q.a<0
  for(let j=0;j<3;j++){
   let v=q.sub(j*span+span/2,0)
   if(j===(a?2:0))continue
   if(g)g.rect(v,0,-.131,8.629,.382)
  }
  if(g){if(a)g.rect(q,span*3+2.559,-2.711,5.22,5.642)}
  else if(a){
   q.box(span*3+2.559,6.792,-2.725,5.237,13.55,5.34,stone,M.STUCCO)
   q.box(span*3+2.548,1.762,-.045,3.891,3.316,.133,0x777c74,M.METAL)
  }
 }
}

function flights(q,l){
 // Local X points along the arcade. Exterior doglegs read through
 // the open ends. Only the lobby landing has a collision walk.
 q.box(0,7.126,-2.014,4.683,14.175,.493,stone,M.CONCRETE)
 for(let s of [-1,1])q.box(s*2.365,7.33,-1.443,.456,14.54,1.524,s>0?column:frame,M.STUCCO)
 for(let k=0;k<4;k++){
  let base=k?deck(k-1):garageDeck,H=(deck(k)-base)/2
  for(let i=0;i<2;i++){
   let z=i*1.197+.131,y=base+H*i,t=i?-1:1
   q.box(1.744*t,y+H-.089,.725,1.097,.19,2.545,stone,M.CONCRETE)
   q.beam([-1.253*t,y-.083,z],[1.238*t,y+H-.083,z],.157,1.103,0xaca99e,M.CONCRETE)
   if(l===2)for(let j=0;j<10;j++)q.box(t*(j*.249-1.117),y+H*(j+1)/10-.112,z,.254,.228,1.091,stone,M.CONCRETE)
   if(l){
    q.beam([-1.234*t,y+.971,z+.518],[1.239*t,y+H+.971,z+.518],.053,.057,rail,M.METAL)
    for(let j=0;j<=12;j++)q.box(t*(j*.206-1.235),y+H*j/12+.453,z+.518,j%6?.023:.048,1.016,.04,rail,M.METAL,15)
    fence(q.sub(1.767*t,1.909),l,1.044,y+H,.978)
    fence(q.sub(t*2.28,.727,-t*pi/2),l,2.425,y+H,.978)
   }
  }
 }
 q.box(0,14.958,-.012,5.167,.308,4.681,0x627281,M.METAL)
 for(let i=0;i<4;i++){
  let a=q.sub(0,0,i*pi/2)
  a.b.tri(a.p(-2.59,15.112,2.59),a.p(2.59,15.112,2.59),a.p(0,16.41,0),0x516778,M.METAL)
  a.box(0,15.003,2.48,5.191,.21,.197,0x6f808c,M.METAL)
  if(l)for(let x=-2.31;x<2.4;x+=.319)a.beam([x,15.139,2.587],[x*.072,16.372,.148],.029,.035,0x7a8586,M.METAL)
 }
}
function lift(q,l){
 // Glass hoistway with visible counterweight track, crosspieces,
 // recessed steel doors at the public level and louvred machine head.
 q.box(0,9.773,-3.961,2.436,19.583,7.524,0x28393b,M.METAL)
 q.box(0,18.903,-3.618,2.538,1.396,7.863,0x354459,M.METAL)
 for(let k=0;k<8;k++)q.box(0,18.307+k*.145,.361,2.324,.078,.186,iron,M.METAL)
 for(let x of [-1,1])q.box(x*1.164,9.852,.168,.157,19.66,.387,mullion,M.METAL)
 for(let k=0;k<=5;k++){
  let b=k?deck(k-1):.361,h=k===5?1.299:story
  q.box(0,b,.17,2.426,.137,.244,mullion,M.METAL)
  if(k===5)continue
  q.front(0,b+h*.501,.067,2.248,h-.077,0x69909a,M.GLASS)
  q.front(0,b+h*.558,.069,2.166,h*.694,0x46656b,M.GLASS)
  let v=q.sub(-1.231,-3.69,pi/2)
  v.front(0,b+h*.502,0,7.392,h-.071,0x456773,M.GLASS)
  for(let i=0;i<4;i++)v.box(i*2.37-3.451,b+h*.51,.057,.134,h,.135,mullion,M.METAL)
  v.box(0,b,.059,7.51,.114,.141,mullion,M.METAL)
  if(!l)continue
  q.beam([-.972,b+.04,.1],[.955,b+h-.114,.1],.049,.076,0x669599,M.METAL)
  q.beam([.972,b+.04,.113],[-.955,b+h-.113,.113],.049,.053,0x5c868b,M.METAL)
  for(let i of [-1,1])q.box(i*.773,b+h*.5,.128,.061,h,.039,0x708585,M.METAL)
 }
 for(let k=0;k<2;k++){
  let v=q.sub(1.218,-2.191-3.239*k,-pi/2)
  v.box(0,1.306,.018,1.81,2.313,.093,slate,M.METAL)
  for(let t of [-1,1])v.front(t*.395,1.265,.066,.771,2.173,0xb5b4ac,M.METAL)
  v.front(0,2.596,.07,.477,.192,iron)
  sign(v,0,2.604,.073,.245,.137,'1',0x84e975,'Narrow',670,0,true)
  if(l){
   v.box(1.177,1.222,.05,.157,.407,.048,silver,M.METAL)
   for(let j of [-1,1])v.disk(1.177,1.21+j*.081,.078,.041,.041,mullion)
  }
 }
}
function park(q,l){
 q.box(0,2.229,0,1.13,4.212,.683,0x242c34,M.METAL)
 // Perched roofline silhouettes echo the garage's bird scheme.
 if(l)for(let [x,y,s] of [[-.628,4.558,.62],[.283,4.352,.434],[.773,3.649,.713]]){
  q.ball(x,y,.059,s*.151,0xeeeeea,M.METAL,s*.103,.041,7)
  q.ball(x+s*.161,y+s*.099,.044,s*.056,0xeeeeea,M.METAL,s*.053,.045,6)
  for(let t of [-1,1])q.beam([x,y,.026],[x+s*.307*t,y+s*(t>0?.151:.391),.034],s*.098,.036,china,M.METAL)
  q.beam([x-s*.329,y-.113,.047],[x,y,.039],.051,.043,china,M.METAL)
 }
 for(let s of [-1,1]){
  let f=q.sub(0,0,s>0?0:pi)
  f.front(-s*.25,3.816,.346,.134,.833,0x3d967c)
  f.front(s*.168,3.816,.346,.442,.164,china)
  f.b.tri(f.p(s*.176,3.561,.347),f.p(s*.453,3.818,.347),f.p(s*.176,4.071,.347),china)
  f.b.tri(f.p(s*.176,4.071,.347),f.p(s*.453,3.818,.347),f.p(s*.176,3.561,.347),china)
  for(let i=0;i<4;i++)sign(f,0,2.964-i*.737,.349,.691,.688,'PARK'[i],china,'Sans',837,0)
 }
}
function plaza(Q,l,g){
 let Rn=rng(445),liftQ=Q.sub(181.978,-86.365,pi/2),parkQ=Q.sub(178.611,-89.841,pi/2)
 let boxes=[[184.491,-89.846,6.01,3.257,.737],[182.681,-86.228,1.497,3.594,.541],[181.718,-67.116,2.144,11.14,.395]]
 if(g){
  g.rect(liftQ,0,-3.591,2.675,8.48)
  g.rect(parkQ,0,0,1.238,.817)
  for(let [x,z,w,d] of boxes)g.rect(Q,x,z,w,d)
  for(let x of [184.736,188.637])for(let z of [-95.317,-98.614])g.rect(Q,x,z,1.149,1.125,.048)
  return
 }
 lift(liftQ,l)
 park(parkQ,l)
 Q.flat(185.017,.151,-94.618,10.996,14.326,0xd3c9b7,M.CONCRETE)
 for(let i=0;i<boxes.length;i++){
  let [x,z,w,d,h]=boxes[i]
  Q.box(x,h/2+.11,z,w,h,d,stone,M.CONCRETE)
  Q.flat(x,h+.115,z,w-.207,d-.206,0x584739,M.SOIL)
  for(let a=x-w/2+.47;a<x+w/2;a+=.794)for(let b=z-d/2+.516;b<z+d/2;b+=.753){
   bush(Q,i===2?a+.247:a,h+.093,b,i===2?.586:.568,i===2?Rn.b(1.316,2.24):Rn.b(.347,.724),Rn.pick([0x54703b,0x527345,0x618144,0x42652d]),Rn,l)
  }
 }
 fence(Q.sub(180.684,-67.139,pi/2),l,11.107,.296,.716)
 let f=Q.sub(L-.135,-111.707,pi/2)
 ivy(f,l,20.811,11.613,x=>x<9.81?7.89:.453,445.175)
 if(!l)return
 for(let x of [184.736,188.637])for(let z of [-95.317,-98.614]){
  let p=Q.sub(x,z)
  p.box(0,.196,0,1.312,.092,1.312,0x98876e,M.STONE)
  p.flat(0,.244,0,1.149,1.149,0x60402e,M.SOIL)
  bush(p,0,.246,0,.594,Rn.b(.515,.833),Rn.pick([0x5f8245,0x80914d,0x857a45]),Rn,l)
 }
 for(let k=0;k<5;k++)Q.flat(184.836,.154,-100.034+k*1.767,11.258,.034,0x918476,M.CONCRETE)
 for(let x of [180.735,182.582,184.429,186.276,188.123])Q.flat(x,.155,-95.78,.029,10.959,0xa19387,M.CONCRETE)
}
export function garageGrade(x,z){
 if(x<179.51||x>E+.129||z<-121.834||z>S+.089)return null
 if(x>W-.103&&z>N-.057||x>L&&x<R&&z<=N-.057)return garageDeck
 if(x>179.519&&x<L&&z<-87.44&&z>-101.769)return .151
 return null
}
function parkingLevel(b,l,g){
 let Q=new Frame(b)
 concrete(Q,l,g)
 service(Q,l,g)
 bodyFace(west(b),l,true,g)
 bodyFace(east(b),l,false,g)
 plaza(Q,l,g)
 for(let s of [-1,1]){
  let x=s<0?186.108:245.462,z=-51.264
  if(g)g.rect(Q,x,z,5.232,6.349)
  else flights(Q.sub(x,z,-s*pi/2),l)
 }
 if(g){bryantCars(g);return}
 photoArray(Q,l)
}
export function garage(b,r,l){parkingLevel(b,l)}
export function garageWalls(g){parkingLevel(null,0,g);return true}

