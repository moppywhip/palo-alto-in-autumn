// The Blue Bottle entry is a GFRC portal. Each horizontal course
// changes depth and folds back to the soffit. Make the joints physical
// at walking distance so the tips cast shadows across the next course.
import {M,pi,min,max,tint,rng} from '../palette.js'
import {glazing,glass} from '../display.js'
import {sign} from '../atlas.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {beech} from '../stanfordMall/table.js'
import {espresso,takeout} from '../stanfordMall/counter.js'
import {entryPair} from '../stanfordMall/lease.js'
import {cover} from './via.js'
import {meals} from './dining.js'
import {shell,lamps,furnishing,visit,pane,sides} from './promenade.js'
import {install} from './structures.js'
import {blue as u} from './circlePlan.js'
const C=0x019aca,cream=0xf7f3eb,snow=0xfcfaf3,cement=0xdcdad2,metal=0xb0b3b2
const ink=0x2b2a28,ash=0xdcb886,slate=0x5a5a53,grey=0x8e8983
const H=6.734,peak=7.965,w=u.w
function bottle(f,x,y,z,r){
 const outline=[[-.154,.958],[-.121,.907],[-.121,.597],[-.311,.461],[-.349,.318],
  [-.326,-.432],[-.25,-.528],[.255,-.528],[.327,-.44],[.348,.323],[.31,.463],
  [.122,.596],[.122,.909],[.152,.958],[.152,1.018],[-.154,1.018]]
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length]
  const p=(v,d)=>f.p(x+v[0]*r,y+v[1]*r,z+d)
  const B=p(a,.029),D=p(b,.029)
  f.b.quad(p(a,0),p(b,0),D,B,0x076f9a,M.METAL)
  // The centre of each strip is on the stem.
  f.b.quad(B,D,p([0,b[1]],.029),p([0,a[1]],.029),C,M.GLAZE)
 }
}
const A=.938,B=5.334,G=2.717
function portal(f,_,l){
 const s=G/16,N=l?47:24
 const step=l?s:2*s
 const topDepth=t=>.994*max(0,1-(t-G)/(peak-G))
 for(let i=0;i<N;i++){
  let y=i*step,under=y<G-.01
  for(let a of sides){
   let x=a===-1?0:w,b=a===-1?A:B
   // The cheek of the opening folds toward one side as it rises.
   const val=t=>t>=G?topDepth(t):a===-1?t*.366:min(.994,max(.015,(t-.876)*.541))
   const d=val(y),D=val(y+step),k=(i%2?.016:-.016)
   const c=l?tint(cement,1+(.986-(i*13%7)*.011)*.046+k):cream
   const face=(x,y,z)=>f.p(x,y,z)
   let dx=.013
   const first=face(x,y,-.011),last=face(x,y+step-.003,-.011)
   const far=face(b,y,d+.007),far2=face(b,y+step-.003,D+k)
   const dark=0x847e76
   function patch(v,n,p,o,c){if(a===1)f.b.quad(n,v,o,p,c,M.CUT_STONE);else f.b.quad(v,n,p,o,c,M.CUT_STONE)}
   patch(first,far,far2,last,c)
   if(!under)patch(face(b,y,-.121),far,far2,face(b,y+step,-.121),cream)
   if(l){
    patch(first,face(x,y,-.092),face(b,y,d-.115),far,dark)
    patch(last,far2,face(b,y+step-.006,D-.122),face(x,y+step-.006,-.099),cream)
   }
   if(under){
    patch(far,face(b,y,-1.503),face(b,y+step-.003,-1.503),far2,c)
    if(l)patch(far2,face(b,y+step-.006,-1.51),face(b+a*dx,y+step,-1.51),face(b+a*dx,y+step,D-.122),slate)
   }
  }
  if(under)continue
  const d=topDepth
  const z=d(y),Z=d(y+step)
  const base=x=>f.p(x,y,z+.023*(x-A)/(B-A)),top=x=>f.p(x,y+step-.003,Z)
  f.b.quad(base(A),base(B),top(B),top(A),snow,M.CUT_STONE)
  if(l){
   f.b.quad(top(A),top(B),f.p(B,y+step,Z-.217),f.p(A,y+step,Z-.217),cream,M.CONCRETE)
   let x=A+.274+((i*13)%19)*.205
   f.beam([x,y+.02,z+.017],[x,y+step-.023,Z+.017],.008,.012,0x7b7971,M.METAL)
  }
 }
 // Shade inside the joints, even at grazing angles.
 for(let [a,b]of [[0,A-.019],[B+.019,w]])pane(f,a,b,peak,0x968f86,-.081,0,1.508,M.CONCRETE)
 pane(f,A-.024,B+.024,peak,0xb4b0a6,-.082,G+.04,1.597,M.CONCRETE)
 f.box((A+B)/2,G+.033,-.188,B-A+.014,.067,2.523,snow,M.STUCCO)
 for(let x of [1.259,2.876,4.651])soffitLamp(f,x,G,-.584,l,grey,.035)
 const left=u.entry-u.width/2,right=u.entry+u.width/2
 glazing(f,(A+left)/2,left-A,.076,G,2,metal,l,-1.448,0,.019,.194)
 entryPair(f,l,u,G-.026,metal,-1.452,metal,false,2.39)
 glass(f,(B+right)/2,B-right,0,G,-1.449,.25)
 f.box((A+left)/2,.076,-1.426,left-A,.152,.085,metal,M.METAL)
 bottle(f,5.948,1.468,.432,.466)
 f.box(5.951,1.558,.301,.022,.449,.253,metal,M.METAL)
}
function facets(f,_,l){
 // Light wells up into the tall room, with folded returns. The
 // indirect light strips sit above the wood ledge and slotted panels.
 for(let i=0;i<3;i++){
  const z=-1.571-i*4.799
  for(let a of sides){
   const x=a>0?w-.173:.173
   const p=(y,Z,d=0)=>f.p(x-d*a,y,z+Z)
   const r=p(3.474,-4.795),q=p(3.474,0),t=p(H-.097,-4.795),s=p(H-.084,0)
   const edge=p(H-.061,-3.42,1.134),valley=p(4.092,-3.531,.144)
   f.b.quad(r,q,valley,valley,cream,M.MATTE)
   f.b.quad(r,valley,edge,t,0xfaf6f0,M.MATTE)
   f.b.quad(q,s,edge,valley,snow,M.MATTE)
   f.b.quad(r,p(4.999,-4.187,.579),p(6.511,-4.067,.787),t,0xffebcd,M.GLOW)
   f.b.quad(t,edge,s,s,0xfff8ea,M.GLOW)
   if(l)for(let k=0;k<5;k++)soffitLamp(f,x-.783*a,6.492,z-2.817-k*.201,l,snow,.057)
  }
 }
 f.box(w-.241,1.68,-8.387,.187,3.36,13.707,snow,M.MATTE)
 f.box(w-.243,.22,-8.722,.668,.431,13.371,ash,M.MAPLE)
 const q=f.sub(.173,-1.626,-pi/2)
 q.box(8.378,2.545,.016,10.183,1.643,.341,cream,M.LIMESTONE)
 q.box(8.378,3.361,.06,10.184,.013,.324,ink,M.METAL)
 q.box(8.378,1.722,.09,10.17,.023,.201,0xffddab,M.GLOW)
 bottle(q,4.196,2.422,.196,.52)
 for(let [i,title]of ['ESPRESSO','COFFEE','MORE'].entries()){
  let p=q.sub(5.282+i*.906,.219)
  p.box(0,2.543,0,.778,.907,.044,ash,M.MAPLE)
  if(l){
   sign(p,0,2.788,.026,.614,.083,title,ink,'Sans',650,3)
   for(let j=0;j<6;j++){
    p.box(-.101,2.646-j*.074,.027,.337+.092*(j%3),.012,.012,0x836140,M.METAL)
    p.box(.251,2.646-j*.074,.027,.059,.012,.012,ink,M.METAL)
   }
  }
 }
 const back=f.sub(0,-15.962)
 back.box(w/2,H/2,0,w,H,.272,cream,M.MATTE)
 for(let x of [1.054,4.889]){
  back.box(x,1.259,.132,1.18,2.518,.121,slate,M.MATTE)
  back.box(x,1.219,.201,1.077,2.438,.038,grey,M.MAPLE)
  back.box(x+.436,1.12,.266,.038,.291,.11,metal,M.METAL)
 }
}
function merchandise(p,l,w,d){
 const rand=rng(825)
 for(let i=0;i<14;i++)p.box(0,.153+i*.229,-.174,w,.225,.072,grey,M.CUT_STONE)
 for(let i=0;i<4;i++){
  const h=.784+.432*i
  p.box(0,h,0,w,.047,d,ash,M.MAPLE)
  if(!l)continue
  for(let j=0;j<11;j++){
   const x=w*(j-5)/11.694,h1=h+.025
   if((i+j)%4===0)takeout(p.sub(x,0,0,h1),l,cream,ink,1.147,false)
   else{
    const a=rand.b(.142,.256)
    p.box(x,h1+a*.5,.012,.157,a,.116,j%4===3?ink:cream,M.MATTE)
    if(l>1)p.box(x,h1+.094,.071,.083,.046,.006,j%4===3?cement:C,M.MATTE)
   }
  }
 }
}
function bar(f,l,w,d){
 f.box(0,.456,0,w,.907,d,snow,M.MATTE)
 f.box(0,.942,0,w+.009,.074,d+.017,metal,M.METAL)
 const top=f.sub(0,0,0,.981)
 if(!l)return
 for(let x of [.524,2.636])espresso(top.sub(x,0,pi),l,1.007,snow)
 for(let x of [.524,2.636]){
  const back=top.sub(x,.226)
  for(let j=-2;j<=2;j++){
   back.box(j*.172,.184,.008,.106,.021,.025,metal,M.METAL)
   back.box(j*.172,.348,.006,.009,.075,.019,grey,M.METAL)
  }
  back.box(0,.211,.008,.167,.041,.022,ink,M.METAL)
 }
 f.box(-1.926,.762,.377,1.955,.292,.046,ink,M.MATTE)
 for(let i=0;i<6;i++){
  let x=-2.662+i*.298
  f.box(x,.751,.401,.165,.196,.071,cream,M.MATTE)
  let t=top.sub(x,.091)
  t.pole(0,0,.001,.138,.057,0x474441,M.GLAZE,.074,7)
  t.pole(0,0,.139,.083,.028,cream,M.GLAZE,.091,9)
  t.pole(0,0,.222,.019,.083,metal,M.CHROME,.083,8)
 }
 for(let i=0;i<6;i++)takeout(top.sub(-3.576+.155*(i%3),i>2?.12:-.02),l,snow,C,1,false)
 top.box(-3.84,.183,.047,.316,.241,.087,ink,M.MATTE)
 top.box(-3.84,.063,0,.039,.118,.107,metal,M.METAL)
}
function coffee(f,l,guest,k){
 if(!guest&&k>65)return
 if(k<57)return takeout(f,l,cream,C,1,false)
 f.pole(0,0,0,.016,.094,snow,M.GLAZE,.101,12)
 f.pole(0,0,.016,.079,.047,snow,M.GLAZE,.061,12)
 f.pole(0,0,.095,.002,.053,0x824523,M.GLAZE,.052,12)
 for(let s of sides)f.ball(.013*s,.098,0,.019,0xffddb0,M.MATTE,.001,.034,8)
 f.pipe([.049,.076,0],[.077,.066,0],.007,snow,M.GLAZE,.009,6)
 f.pipe([.077,.066,0],[.059,.033,0],.009,snow,M.GLAZE,.007,6)
}

export function blueBottle(plan){
 cover(plan,u,H,peak,cement,M.CUT_STONE)
 shell(plan,u,{height:H,ceiling:snow,paving:M.TERRAZZO,finish:0x968f84,wallColor:snow,wallMat:M.MATTE,door:-1.43})
 install(plan,u.q,portal,null,7)
 install(plan,u.q.sub(0,-8),(f,k,l)=>facets(f.sub(0,8),k,l),null,11)
 plan.nav.push(g=>{
  g.rect(u.q,.473,-.768,.954,1.539)
  g.rect(u.q,5.869,-.768,1.076,1.539)
  g.rect(u.q,3.224,-17.991,6.421,4.33)
  g.rect(u.q,w-.321,-8.722,.668,13.371)
 })
 furnishing(plan,u,2.691,-9.422,-pi/2,8.526,.752,bar)
 furnishing(plan,u,.552,-3.362,-pi/2,3.104,.453,merchandise)
 furnishing(plan,u,.621,-9.431,-pi/2,8.745,.758,(p,l,w,d)=>{
  p.box(0,.456,0,w,.917,d,cream,M.LIMESTONE)
  p.box(0,.93,0,w,.04,d,metal,M.METAL)
  if(l)for(let x of [-1,1.548,1.986,2.443])takeout(p.sub(x,0,0,.954),l,cream,ink,1.132,false)
 })
 meals(plan,u,[
  [2.033,-.364,.005,.661,[32,0]],
  [5.172,-4.674,0,.814,[37,29]],[5.146,-7.476,0,.808,[0,23]],
  [5.131,-10.392,0,.835],[5.157,-13.241,0,.791,[30,34]]
 ],{dish:coffee,style:beech,seatColor:snow,wood:ash})
 lamps(plan,u,[[2.004,-3.371,2.004,-14.147,7],[4.634,-2.092,4.634,-14.644,8]],6.591,.081)
 visit(plan,u,[[1.583,-6.042,.095,44],[1.602,-11.713,-.153,45],[3.653,-6.114,3.113,31],[1.364,-3.992,3.094,28]])
}
