// The illuminated workrooms are visible from opposite sides of
// Cambridge 576. West-edge lounge chairs, east-edge blinds, pairs
// of red paper lanterns suspended just behind the two front sashes.
import {M,pi,cos,sin,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,room} from './display.js'
import {chair} from './calAshPatios.js'

const white=0xe4e1d5,pale=0xb5ad9c,frame=0xbdb5a6,red=0xa32925,wood=0x684632,
 ink=0x292829,pen=0xd48336,drawer=0x91573e
export function lettering(q,x,y,back){
 const uv=pic('Cambridge agency lettering',288,64,(c,w,h)=>{
  textFit(c,'State Farm',w/2,h/2,.99*w,.921*h,'Sans',722,'#fff',-2.4,true)
 })
 sign(q,x,y,.041,back?2.863:1.484,back?.65:.342,uv,white)
 const u=back?x-1.996:x,v=back?y-.006:y-.486,r=back?.235:.154
 for(let [i,j]of [[-1.084,-.779],[1.084,-.779],[0,.815]]){
  q.disk(u+r*i,v+r*j,.047,r,r*.692,white,M.MATTE,12)
  q.disk(u+r*i,v+r*j,.052,r*.797,r*.508,0x495054,M.MATTE,12)
  q.disk(u+r*i,v+r*j,.057,r*.634,r*.391,frame,M.MATTE,12)
 }
}
function desk(q,l,id){
 const c=id%2?drawer:wood
 q.box(0,.884,0,1.517,.069,.741,c,M.PLANK)
 q.box(-.443,.527,-.017,.517,.689,.699,c,M.PLANK)
 q.box(.561,.512,-.024,.083,.698,.667,c,M.PLANK,15)
 q.box(.188,.613,-.209,.709,.428,.043,c,M.PLANK,15)
 q.box(.168,1.198,.013,.079,.531,.063,ink,M.PLA,15)
 q.box(.153,1.364,.022,.61,.376,.084,ink,M.PLA)
 q.front(.153,1.362,.069,.569,.335,id%3?0x5a716e:0x3c5e67,M.MATTE)
 if(l===2){
  for(let j=0;j<3;j++){
   const y=.306+j*.219
   q.box(-.445,y,.351,.438,.193,.044,tint(c,1.26),M.PLANK,29)
   q.box(-.445,y+.012,.376,.139,.024,.032,pale,M.METAL,29)
  }
  q.box(.179,.935,.271,.494,.033,.138,ink,M.PLA,31)
  q.sub(-.395,.139,.168).box(0,.953,0,.326,.068,.222,white,M.PLA)
  q.pole(-.548,-.147,.915,.139,.061,red,M.MATTE,.061,7)
  q.pipe([-.534,1.031,-.158],[-.57,1.149,-.186],.011,pen,M.MATTE,.011,4)
 }
}
function lantern(q,l,x,y,z,c){
 q.pole(x,z,y+.08,2.11-y,.006,wood,M.MATTE,.006,4,false)
 q.ball(x,y,z,.107,c,M.PLA,.148,.109,8)
 q.pole(x,z,y+.123,.04,.042,pen,M.METAL,.046,7)
 q.pole(x,z,y-.156,.032,.051,pen,M.METAL,.045,7)
 if(l===2)for(let j=0;j<5;j++){
  const a=j*pi*.4,t=.107*cos(a),s=.109*sin(a)
  q.pipe([x,y+.138,z],[x+t,y,z+s],.006,pen,M.PLA,.008,4,false)
  q.pipe([x+t,y,z+s],[x,y-.144,z],.008,pen,M.PLA,.006,4,false)
 }
}
function fitOut(q,l,id){
 const near=id<3
 const side=id%2?1:-1
 room(q,3.542,2.473,2.851,0xb9ac95,0x706150,0xcbbea9,.182,.059)
 q.box(.261,2.432,-1.367,.597,.044,1.234,frame,M.METAL)
 q.box(.261,2.405,-1.367,.51,.012,1.158,0xffdeac,M.GLOW,32)
 q.box(.921,.718,-2.561,1.088,1.042,.53,wood,M.PLANK)
 for(let i=0;i<3;i++){
  q.front(.926,.354+i*.339,-2.288,1.043,.316,drawer,M.PLANK)
  q.box(.928,.372+i*.339,-2.267,.136,.041,.053,pale,M.METAL,29)
 }
 q.front(-.563,1.734,-2.89,1.203,.779,0x4e352d,M.PLANK)
 q.front(-.563,1.734,-2.879,1.131,.7,0xd1c5a6,M.MATTE)
 for(let i=0;i<4;i++)q.front(-.92+i*.24,1.708,-2.868,.202,.199+i*.089,i%2?red:wood,M.MATTE)
 if(id===0){
  for(let s of [-1,1])chair(q.sub(.548*s,-1.36,pi-.293*s,.186),l,0x8b473b,'weave',wood)
  q.pole(0,-1.982,.18,.537,.041,ink,M.PLA,.041,9,false)
  q.pole(0,-1.982,.711,.061,.457,drawer,M.PLANK,.451,12)
 }else{
  desk(q.sub(.151*side,-1.32,-.213*side),l,id)
  chair(q.sub(-.294*side,-.571,pi+.421*side,.184),l,0x413f3a,'weave')
 }
 if(near&&id>0){
  lantern(q,l,-.35*side,1.743,-.189,0xcb392e)
  lantern(q,l,-.104*side,1.966,-.216,0xa92e28)
 }
}
export function officeWindow(q,l,x,w,id){
 const a=q.sub(x,0),b=.436,t=2.105,y=(b+t)/2
 const color=id>2?pale:white
 if(l)fitOut(a,l,id)
 else a.front(0,y,-.065,w,t-b,0x3a4744,M.WINDOW)
 // Fixed centre pane and sliding sidelights. The slats sit well
 // inside the reveal, leaving room for the lanterns and their wires.
 const edge=w/2
 a.box(0,t+.014,.039,w+.119,.087,.161,color,M.METAL)
 a.box(0,b-.024,.043,w+.147,.1,.203,color,M.METAL)
 for(let s of [-1,1]){
  a.box(s*edge,y,.024,.055,t-b,.139,color,M.METAL,15)
  a.box(s*w*.237,y,.031,.051,t-b,.093,color,M.METAL,15)
 }
 if(!l)return
 glass(a,0,w,b,t,.023,.437)
 const n=id===0?3:id===2||id===3?16:9
 for(let i=0;i<n;i++){
  const h=2.049-i*.059,x=id===2?.056:0
  a.box(x,h,-.298,w-.096,.027,.055,tint(pale,i%2?.861:1),M.PLA,47)
 }
 if(l===2)for(let s of [-1,1])a.pole(s*w*.347,-.293,2.06-n*.059,n*.059,.005,pale,M.MATTE,.005,4,false)
}
