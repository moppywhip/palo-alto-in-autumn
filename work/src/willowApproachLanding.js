// The north end of the footbridge separates into two paths around a
// mature conifer. Keep the original deck, channel walls and through path.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {fallen} from './leaf.js'
import {tuft} from './garden.js'
import {span,planting} from './willowApproachCraft.js'

const at=b=>new Frame(b,363,-740,-.51),f=at(null)
const branch=[-10.34,.036,-8.175,-.143,-5.167,-1.217,-3.707,-1.685,-2.122,-1.988,.164,-1.916,
 2.647,-1.577,6.278,-.764,10.463,-.048,13.48,.128,14.81,-.551,9.161,-2.135,4.283,-3.431,
 1.119,-4.072,-1.338,-4.378,-3.311,-4.086,-6.381,-2.938,-8.594,-1.496,-10.34,-.471]
const verge=[-6.421,.183,-3.223,-1.311,-1.331,-1.722,.615,-1.472,3.664,-.738,6.101,-.081,5.768,.278,-1.346,.796,-4.543,.528]
const bollards=[[14.53,2.399],[14.579,-.869]]
const arrow=p=>p.sub(.592,-.422,-pi/2)
const metal=0x615b51,white=0xeee9d8,ink=0x3d3e38
export function landingBed(paving){
 paving.put(f,branch,.152,0x686760,M.ROAD)
 paving.put(f,verge,.143,0x835f3d,M.SOIL)
}
export function landingWalls(g){
 g.post(arrow(f),0,0,.082)
 for(let [x,z] of bollards)g.post(f,x,z,.103)
}
export function landing(b,rec,l){
 const p=at(b),r=rng(313419)
 // A low concrete lip protects the trunk. Each face shares its corners
 // with the next even where the sides of the bed turn sharply.
 const x=-1.67,z=-.37
 const lip=(i,h,t)=>p.p(x+t*(verge[i]-x),h,z+t*(verge[i+1]-z))
 for(let i=0,j=verge.length-2;i<verge.length;j=i,i+=2){
  const a=lip(j,.191,1),b1=lip(i,.191,1),c=lip(i,.191,.963),d=lip(j,.191,.963)
  b.quad(d,c,b1,a,0xb7a890,M.CONCRETE)
  b.quad(a,b1,lip(i,.143,1),lip(j,.143,1),0x807362,M.CONCRETE)
  b.quad(c,d,lip(j,.143,.963),lip(i,.143,.963),0x756657,M.CONCRETE)
 }
 const q=arrow(p)
 q.pole(0,0,.08,1.877,.037,0x8e8c83,M.METAL,.037,7,false)
 q.box(0,1.639,0,.515,.664,.043,0x78766e,M.METAL)
 q.front(0,1.639,.027,.498,.647,white)
 q.front(0,1.639,.032,.481,.63,ink)
 q.front(0,1.639,.036,.457,.605,white)
 sign(q,0,1.839,.043,.324,.096,'KEEP',ink,'Sans',790,2)
 sign(q,0,1.714,.043,.373,.099,'RIGHT',ink,'Sans',790,2)
 q.front(-.038,1.492,.046,.257,.042,ink)
 b.tri(q.p(.052,1.382,.048),q.p(.191,1.49,.048),q.p(.052,1.595,.048),ink)
 if(l===2)for(let y of [1.351,1.918])q.pipe([0,y,.008],[0,y,.066],.011,metal,M.METAL,.011,6,'end')
 for(let [x,z]of bollards){
  p.pole(x,z,.069,.155,.146,0x847864,M.CONCRETE,.111,9,'end')
  p.pole(x,z,.209,.927,.071,0x986347,M.METAL,.071,10,'end')
  if(l){
   p.pole(x,z,.823,.089,.074,white,M.METAL,.074,10,false)
   p.pole(x,z,1.109,.046,.081,metal,M.METAL,.081,10,'end')
  }
 }
 // A short yellow taper leads into the island. The other end rejoins
 // the split beside the existing wire fence and avoids its last post.
 for(let [x,z,X,Z]of [[-17.977,-.603,-10.057,1.311],[-10.052,1.291,-6.444,.811],[6.734,.298,11.856,.867],[12.185,.868,14.489,.761]]){
  const stripe=span(p,x,z,X,Z)
  stripe.flat(0,.156,0,stripe.len-.038,.081,0xe0aa43,M.WHITELINE)
 }
 planting(p,l,-17.372,-3.553,-14.352,-3.136,5,.604,.677,0x57713c,372)
 planting(p,l,-20.236,1.726,-17.806,2.462,4,.601,.661,0x617834,737)
 planting(p,l,-10.067,3.948,-3.145,5.501,9,.578,.652,0x586c3a,308)
 planting(p,l,-4.792,-4.288,.835,-5.607,7,.974,1.138,0x536238,945)
 planting(p,l,1.332,-5.664,8.357,-3.659,9,.649,1.019,0x4e723e,653)
 planting(p,l,10.013,-3.017,15.867,-1.662,8,.619,.696,0x4a6938,174,0xcc9347)
 if(!l)return
 for(let i=0;i<27;i++){
  const u=r.b(-4.649,3.788),v=r.b(-.783,.004)
  if((u+1.651)**2+(v+.63)**2<.658)continue
  tuft(p,u,.136,v,r.b(.44,.867),r.b(.147,.391),r.pick([0xa78a53,0x8c9349,0x987c43]),r)
 }
 if(l===2)for(let j=0;j<46;j++){
  const [x,,z]=p.p(r.b(-6.056,3.924),0,r.b(1.051,1.707))
  fallen(b,x,.151+r()*.002,z,0,r,0xb8743a,r.b(.085,.164),false)
 }
}
