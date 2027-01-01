// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,cos,sin} from './palette.js'
import {scales} from './mesh.js'
import {archFrame} from './lowellTudorWindows.js'
import {plaster,trim,metal,shadow,iron,roof,door,spring,sill,ra,face,browHalf,lip,join,lowRoof,fall} from './lowellScarletPlan.js'

const scarlet=0xb62026,wine=0x78171b,ruby=0xc23934,gold=0xad8142
const inner=-.392,lintel=3.969
/** @param {Frame} f @param {Detail} l */
function eyebrow(f,l){
 const w=browHalf,n=l?16:8
 /** @param {number} x */
 const h=x=>4.022+.413*(1+cos(pi*x/w))*.5
 // The rising nose meets the shoulder along a straight row of
 // shingles. Match the scale and phase of the adjoining course.
 const back=join-face,rear=lowRoof(join),scale=scales[M.ROOF]||1
 const v=-Math.hypot(1,fall)/scale
 for(let i=0;i<n;i++){
  const x=w*(2*i/n-1),X=x+2*w/n,y=h(x),Y=h(X)
  f.b.quad(f.p(x,y,lip),f.p(X,Y,lip),f.p(X,rear,back),f.p(x,rear,back),
   roof,M.ROOF,null,[-(door+x)/scale,v*(face+lip),-(door+X)/scale,v*join])
  f.b.quad(f.p(x,rear-.121,back),f.p(X,rear-.121,back),f.p(X,Y-.121,lip),f.p(x,y-.121,lip),trim,M.PLANK)
  // Vertical joins give the bent fascia an uninterrupted leading edge.
  f.b.quad(f.p(x,y-.18,.392),f.p(X,Y-.18,.392),f.p(X,Y-.014,.392),f.p(x,y-.014,.392),trim,M.PLANK)
  f.b.quad(f.p(x,y-.18,.016),f.p(X,Y-.18,.016),f.p(X,Y-.18,.392),f.p(x,y-.18,.392),trim,M.PLANK)
  f.b.quad(f.p(x,y-.014,.392),f.p(X,Y-.014,.392),f.p(X,Y,lip),f.p(x,y,lip),metal,M.METAL)
  if(l)f.b.quad(f.p(x,y-.041,.396),f.p(X,Y-.041,.396),f.p(X,Y+.008,.396),f.p(x,y+.008,.396),metal,M.METAL)
  f.b.quad(f.p(x,3.741,.016),f.p(X,3.741,.016),f.p(X,Y-.071,.016),f.p(x,y-.071,.016),plaster,M.STUCCO)
 }
}
/** @param {Frame} q @param {Detail} l */
function portal(q,l){
 const n=l===2?16:10
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  const x=ra*cos(a),X=ra*cos(b),y=spring+ra*sin(a),Y=spring+ra*sin(b)
  q.b.quad(q.p(X,Y,0),q.p(x,y,0),q.p(x,lintel,0),q.p(X,lintel,0),plaster,M.STUCCO)
  q.b.quad(q.p(X,Y,0),q.p(X,Y,inner),q.p(x,y,inner),q.p(x,y,0),0xbda789,M.STUCCO)
  q.b.tri(q.p(0,spring,inner),q.p(x,y,inner),q.p(X,Y,inner),scarlet,M.PLANK)
 }
 for(const s of [-1,1]){
  const w=s<0?.904:.883
  q.box(s*(ra+w/2),2.005,inner/2,w,lintel-.041,-inner,plaster,M.STUCCO,s<0?5:9)
  q.box(s*ra,(spring+sill)/2,inner+.044,.081,spring-sill+.047,.085,wine,M.PLANK,13)
 }
 q.front(0,(sill+spring)/2,inner,2*ra,spring-sill,scarlet,M.PLANK)
 archFrame(q,l,spring,ra,.082,inner+.046,wine)
 // A second, slender stone surround defines the open edge of the arch.
 archFrame(q,l,spring,ra+.07,.113,.017,trim)
 for(const s of [-1,1]){
  q.box(s*(ra+.07),(spring+sill)/2,.021,.113,spring-sill,.076,trim,M.CUT_STONE,13)
 }
 if(!l)return
 // Narrow rebates below a pair of taller raised panels.
 for(const x of [-.278,.278])for(const [y,h] of [[1.393,.667],[2.322,1.014]]){
  q.front(x,y,inner+.006,.471,h,wine,M.PLANK)
  q.box(x,y,inner+.019,.426,h-.055,.023,ruby,M.PLANK,61)
  q.front(x,y,inner+.037,.362,h-.124,scarlet,M.PLANK)
 }
 archFrame(q,l,spring,.484,.039,inner+.034,ruby)
 q.box(.514,1.844,inner+.041,.103,.348,.046,0x7f5a30,M.METAL,61)
 q.pipe([.514,1.927,inner+.034],[.514,1.927,inner+.149],.022,gold,M.METAL,.053,10)
 q.pipe([.514,1.902,inner+.13],[.514,1.745,inner+.102],.021,gold,M.METAL,.016,8)
 // A narrow fixture next to the return casts a warm patch on the wall.
 const p=q.sub(1.089,.135)
 p.box(0,2.588,-.076,.124,.232,.184,iron,M.METAL,31)
 p.pole(0,.044,2.424,.072,.052,iron,M.METAL,.107,6)
 p.pole(0,.044,2.495,.251,.092,0xffdda4,M.GLOW,.121,6)
 p.pole(0,.044,2.74,.117,.162,iron,M.METAL,.021,6)
 p.pole(0,.044,2.852,.073,.028,metal,M.METAL,.012,7)
 for(const s of [-1,1])p.pipe([s*.069,2.491,.109],[s*.092,2.744,.133],.011,iron,M.METAL,.011,5)
}
/** @param {Frame} f @param {Detail} l */
export function entrance(f,l){
 const q=f.sub(door,face)
 eyebrow(q,l)
 portal(q,l)
 q.box(0,sill-.034,-.186,1.419,.08,.529,shadow,M.PLANK,61)
}
