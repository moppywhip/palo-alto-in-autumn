// Fine dark ironwork on 2275 El Camino Real. The upper doors each
// have a shallow projecting rail. A chamfer on the corner carries
// the entrance canopy and the large bronze sign band.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {entry,glazing,room} from './display.js'
import {pane} from './calAshMasonry.js'
import {panels,station,planter,bench} from './calYaleDesk.js'

export const bronze=0x54473d,base=0xc6a888,sand=0xe0ceb1,trim=0xcab599
const black=0x382f26,copper=0x845c41,glass=0x587379,paper=0xede3ce
export function lantern(q,l,x){
 if(!l)return
 const a=q.sub(x,.127,0,2.617)
 a.box(0,0,0,.117,.289,.058,black,M.METAL)
 a.pipe([0,.206,.018],[0,.284,.189],.016,black,M.METAL)
 a.pipe([0,.284,.189],[0,.181,.289],.016,black,M.METAL)
 a.pole(0,.289,.081,.136,.131,black,M.METAL,.022,6)
 a.pole(0,.289,-.167,.259,.084,0xffda9b,M.GLOW,.096,6)
 a.pole(0,.289,-.201,.042,.084,black,M.METAL,.108,6)
 if(l===2)for(let i=0;i<6;i++){
  const u=a.sub(0,.289,i*pi/3)
  u.pipe([0,.082,.108],[0,-.179,.091],.009,black,M.METAL,.009,3,false)
 }
}
export function railing(q,l,x,w,h){
 const a=q.sub(x,.059,0,h)
 a.box(0,0,.141,w+.087,.124,.553,black,M.METAL,63)
 for(let s of [-1,1]){
  a.box(s*.5*w,.328,.193,.026,.676,.411,black,M.METAL,31)
  a.box(s*.5*w,.689,.185,.039,.046,.446,black,M.METAL)
 }
 a.box(0,.692,.409,w+.122,.048,.068,black,M.METAL)
 const n=Math.ceil(w/.436)
 for(let i=0;i<=n;i++){
  const u=w*(i/n-.5)
  a.box(u,.314,.387,.027,.634,.031,black,M.METAL,15)
  if(l&&i)for(let s of [-1,1])for(let k of [-1,1]){
   const v=u-w/(2*n)
   a.pipe([v,.339+s*.269,.392],[v+k*w/(2*n),.339,.392],.014,black,M.METAL,.014,4,false)
  }
 }
 if(l===2)for(let s of [-1,1])
  a.box(0,.353+s*.242,.399,w,.021,.023,black,M.METAL,15)
}
export function moulding(q,l,h,compact=false){
 const w=q.len
 for(let [y,b,z,c]of [[h-.149,.293,.073,sand],[h-.293,.124,.146,trim],[h-.483,.158,.084,sand],
   [h-.604,.068,.049,trim],[3.873,.182,.084,trim],[3.755,.084,.111,sand]]){
  if(compact&&y<4.167)continue
  q.box(0,y,z/2-.044,w+z*.214,b,z+.119,c,M.STUCCO,61)
 }
 if(l)q.box(0,h-.041,.027,w+.099,.084,.287,0xe4d8c6,M.CONCRETE,61)
}
export function tallWindow(q,l,x,w,upper=7.101){
 pane(q,l,x,1.941,.035,w,2.478,bronze,0x819a9d,1,1,true)
 q.box(x,2.551,.112,w,.052,.047,bronze,M.METAL)
 const top=upper-4.124
 pane(q,l,x,4.061+top/2,.045,w,top,bronze,glass,1,1)
 q.box(x,upper-.769,.126,w,.048,.052,bronze,M.METAL)
 railing(q,l,x,w+.206,4.069)
}
function canopy(q,l,w){
 const z=1.617,n=6
 q.box(0,3.081,z/2,w,.061,z,0x8bb8a4,M.GLASS)
 q.box(0,3.07,z,w+.099,.124,.087,bronze,M.METAL)
 for(let i=0;i<=n;i++){
  const x=w*(i/n-.5)
  q.box(x,3.061,z*.5,.084,.129,z,bronze,M.METAL)
  q.pipe([x,3.848,.069],[x,3.109,z-.022],.018,bronze,M.METAL,.018,6)
  if(l)q.box(x,3.798,.072,.072,.108,.054,copper,M.METAL)
 }
}
function mainRoom(q,l){
 const a=q.sub(0,-.766)
 room(a,5.544,3.185,7.973,0xbbac97,0xb8a487,0xe1cfb3,.158)
 if(!l)return
 panels(a,l,0,-2.895,2.276,2,3.042)
 panels(a,l,0,-6.252,2.331,2,3.042)
 station(a.sub(-.974,-4.522,-.296),l,2.492,0x504034,0x986e4f)
 planter(a.sub(1.477,-.817),l,0x867663)
 planter(a.sub(-2.183,-2.484),l,0x867663)
 bench(a.sub(2.069,-2.789,pi/2),l,0x7f827b)
}
export function entrance(q,l,h){
 const w=q.len,u=3.25
 for(let s of [-1,1]){
  const x=s*(w+u)/4
  q.box(x,1.867,-.421,(w-u)/2,3.777,.928,base,M.TRAVERTINE,13)
  q.box(x,3.586,-.006,(w-u)/2+.029,.267,.162,sand,M.STUCCO,61)
  if(l){
   q.box(s*(w/2-.553),h-1.191,.168,.417,.386,.288,bronze,M.METAL)
   q.box(s*(w/2-.553),h-1.037,.216,.511,.067,.457,copper,M.METAL)
  }
 }
 q.box(0,(h+3.691)/2,-.369,w-.027,h-3.691,.794,sand,M.STUCCO,61)
 q.box(0,3.398,-.393,u+.028,.845,.868,base,M.TRAVERTINE,45)
 q.box(0,3.805,.032,w-.053,.138,.117,trim,M.STUCCO,61)
 moulding(q,l,h)
 pane(q,l,0,5.437,.062,u,3.009,bronze,glass,1,1,false,.078)
 q.box(0,5.842,.139,u,.073,.038,bronze,M.METAL)
 for(let s of [-1,1])q.box(0,5.437+s*1.521,.101,u+.198,.067,.221,sand,M.STONE,61)
 q.box(0,7.761,.105,u-.058,.782,.141,0x5e4038,M.METAL,61)
 if(l){
  sign(q,0,7.744,.193,3.014,.537,'J.P.Morgan',paper,'Serif',545,1)
  sign(q,0,6.493,.166,.516,.146,'2275',paper,'Sans',681,8)
  sign(q,0,6.312,.165,.941,.108,'El Camino Real',paper,'Serif',631,4)
  q.box(-1.943,1.681,.127,.364,.436,.092,bronze,M.METAL)
  sign(q,-1.943,1.661,.186,.331,.088,'J.P.Morgan',paper,'Serif',542,1)
  q.box(1.943,1.519,.131,.171,.236,.068,bronze,M.METAL)
 }
 canopy(q.sub(0,0,0,.296),l,u+.117)
 entry(q,0,-.676,2.269,2.991,bronze,l,'',true,2.538,.159,true)
 for(let s of [-1,1])glazing(q,s*(u+2.269)/4,(u-2.269)/2,.161,2.991,1,bronze,l,-.656,2.541,.051,.639)
 mainRoom(q,l)
}
