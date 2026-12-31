// Three grooming shops on the south side. The mirror stations are set
// individually because their arrangements are visible from the sidewalk.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {aluminum,sash,enamel} from './calAshMasonry.js'

const glass=0xbab6ad,steel=0xabaea9,wood=0x744836
export function barberPole(q,l){
 const s=l===2?12:6,r=.109
 for(let y of [1.373,2.276]){
  q.box(0,y,-.129,.114,.087,.291,steel,M.CHROME,31)
  q.pole(0,0,y-.076,.151,.138,aluminum,M.CHROME,.138,s)
  if(l===2)q.pole(0,0,y-.024,.048,.144,0x45423c,M.CHROME,.144,s,false)
 }
 q.ball(0,2.444,0,.136,enamel,M.GLOW,.145,.136,l===2?9:5)
 const h=.774
 if(l!==2)return q.pole(0,0,1.442,h,r,enamel,M.METAL,r,s,false)
 const pt=(i,y)=>q.p(r*sin(i*pi*2/s),1.442+y*h,r*cos(i*pi*2/s))
 for(let i=0;i<s;i++)for(let j=-2;j<8;j++){
  const y=(i,t)=>Math.min(1,Math.max(0,(t+i*2/s)/8))
  const a=y(i,j),b=y(i+1,j),c=y(i+1,j+1),d=y(i,j+1)
  if(c-a<.001)continue
  const color=[0xb32a34,enamel,0x285985,enamel][(j+4)%4]
  if(c===b)q.b.tri(pt(i,a),pt(i+1,c),pt(i,d),color,M.METAL)
  else if(a===d)q.b.tri(pt(i,a),pt(i+1,b),pt(i+1,c),color,M.METAL)
  else q.b.quad(pt(i,a),pt(i+1,b),pt(i+1,c),pt(i,d),color,M.METAL)
 }
}
export function stylingChair(q,l,c,retro=false){
 const leather=M.MATTE
 q.pole(0,0,0,.072,.293,steel,M.CHROME,.249,l===2?9:6,'end')
 q.pole(0,0,.062,.409,.082,aluminum,M.CHROME,.067,6,false)
 q.box(0,.505,0,.546,.142,.539,c,leather,31)
 q.beam([0,.543,-.206],[0,1.003,-.277],.133,.511,c,leather)
 for(let s of [-1,1]){
  q.box(s*.282,.751,-.027,.079,.075,.462,retro?steel:c,M.METAL,31)
  if(l===2)q.box(s*.277,.622,.031,.036,.261,.253,steel,M.CHROME,15)
 }
 if(l<2)return
 q.pipe([0,.413,.207],[0,.243,.456],.034,aluminum,M.CHROME,.038,5,false)
 q.box(0,.239,.468,.399,.048,.199,sash,M.METAL,31)
 if(retro){
  q.box(0,1.051,-.321,.138,.212,.052,steel,M.CHROME,31)
  q.box(0,1.16,-.286,.283,.161,.157,c,leather,31)
 }
}
export function station(q,l,c,retro=false,round=false,turn=0){
 const finish=retro?wood:steel
 if(round){
  q.arch(0,.384,.046,1.203,2.027,finish,M.METAL,16)
  q.arch(0,.426,.049,1.104,1.928,glass,M.MIRROR,16)
 }else{
  q.box(0,1.671,.061,1.121,1.353,.078,finish,M.METAL,29)
  q.front(0,1.671,.104,1.046,1.297,glass,M.MIRROR)
 }
 q.box(0,.993,.194,1.288,.079,.364,finish,M.PLANK,31)
 if(retro)q.box(0,.573,.183,1.214,.797,.339,wood,M.PLANK,31)
 const chair=q.sub(.019,1.181,pi+turn,.157)
 stylingChair(chair,l,c,retro)
 q.box(0,2.398,.118,1.041,.062,.101,0xffecd6,M.GLOW,47)
 if(l<2)return
 if(retro)for(let i=0;i<3;i++)for(let s of [-1,1]){
  const x=s*.296,y=.327+.246*i
  q.front(x,y,.356,.569,.222,tint(wood,1.192),M.PLANK)
  q.box(x,y+.013,.379,.168,.036,.033,steel,M.CHROME,31)
 }
 const R=rng(q.x*19)
 for(let i=0;i<4;i++){
  const x=(i<2?-.49:.25)+i*.072,y=R.b(.117,.249)
  const bottle=R.pick([0xe9caab,0x3d767b,0x9b5039,0xb79853])
  q.pole(x,.237,1.033,y,.034,bottle,M.METAL,.031,5,'end')
  q.pole(x,.237,1.033+y,.041,.016,steel,M.CHROME,.014,5,'end')
 }
 for(let s of [-1,1])q.box(.618*s,1.767,.129,.061,1.063,.097,0xffdfa3,M.GLOW,31)
}
export function waiting(q,l,w,c){
 q.box(0,.376,0,w,.425,.473,c,M.MATTE,31)
 q.box(0,.719,-.199,w,.402,.139,c,M.MATTE,31)
 if(l===2)for(let x of [-w/2,0,w/2]){
  q.box(x,.577,.017,.067,.461,.472,steel,M.METAL,31)
  q.box(x,.829,.014,.078,.064,.496,wood,M.PLANK,31)
 }
}
