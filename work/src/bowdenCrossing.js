// North California between Alma and High. RoadEdge puts the carriageway
// centre about a metre south of the street graph here. Distances run
// east from the bicycle crossing in the county ortho.
import {Frame} from './mesh.js'
import {M,pi,cos,sin} from './palette.js'
import {pic,textFit} from './atlas.js'
import {stopWord} from './junctions.js'
import {angle} from './calUnderCuts.js'

const pale=0xe7e3d6,yellow=0xe5b74e,half=pi/2,paint=.009
function stripe(f,x,z,X,Z,w=.125,c=pale){
 const q=f.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x))
 q.flat(0,paint,0,Math.hypot(X-x,Z-z),w,c,M.WHITELINE)
}
function word(f,x,z,a,t){
 const uv=t==='STOP'?stopWord():pic('bowden-road-'+t,164,108,(c,w,h)=>{
  textFit(c,t,w*.5,h*.5,w-5,h-9,'Narrow',651,'#fffdf5',3)
 })
 f.sub(x,z,a).flat(0,.011,0,t==='BIKE'?1.79:2.05,2.543,pale,M.SIGN,uv)
}
function turn(f,x,z,s){
 const q=f.sub(x,z)
 const r=.568,halfWidth=.139
 stripe(q,0,0,.926,0,.278)
 const at=(j,w)=>{
  const a=half*j/7
  return q.p(-(r+w)*sin(a),paint,s*(r-(r+w)*cos(a)))
 }
 for(let j=0;j<7;j++){
  const v=s*halfWidth
  q.b.quad(at(j,-v),at(j,v),at(j+1,v),at(j+1,-v),pale,M.WHITELINE)
 }
 const A=q.p(-r,paint,1.091*s),B=q.p(-r+.573*s,paint,.381*s)
 const C=q.p(-r,paint,.568*s),D=q.p(-r-.573*s,paint,.381*s)
 q.b.tri(A,B,C,pale,M.WHITELINE)
 q.b.tri(A,C,D,pale,M.WHITELINE)
}
export function cycleCrossing(b,_,level){
 const q=new Frame(b,-136,2473.46,angle)
 // Leave gaps for the bike crossing in both the yellow gore and
 // the painted buffer beside the park.
 for(const d of [-.094,.094]){
  stripe(q,-25.086,1.203+d,-1.016,1.203+d,.094,yellow)
  stripe(q,-4.915,1.203+d,-.614,-.178+d,.094,yellow)
  stripe(q,1.37,1.203+d,40.49,1.203+d,.094,yellow)
  stripe(q,1.883,-.626+d,4.127,-.626+d,.094,yellow)
  stripe(q,4.127,-.626+d,18.099,1.203+d,.094,yellow)
 }
 for(const x of [4.93,8.309,11.7])stripe(q,x,.26+(x-4.93)*.117,x+.647,1.052,.091,yellow)
 stripe(q,-25.042,-2.145,-7.149,-2.145,.184)
 stripe(q,-25.042,-5.543,-7.36,-5.543,.121)
 stripe(q,-25.038,-6.821,-25.038,1.198,.266)
 for(const z of [4.471,5.723]){
  stripe(q,-25.03,z,-2.082,z)
  stripe(q,.246,z,39.91,z)
 }
 for(let x=-23.57;x<39.41;x+=7.513)if(x< -3||x>.21)stripe(q,x,5.696,x+1.046,4.528,.094)
 for(const d of [0,1.037]){
  stripe(q,3.127,-5.26+d,18.074,-3.959+d)
  stripe(q,18.074,-3.959+d,40.07,-3.959+d)
 }
 for(const x of [10.624,18.44,25.961,33.482])stripe(q,x,x<15?-3.571:-2.943,x+.944,x<15?-4.434:-3.92,.094)
 // The photographed symbols are pairs of chevrons, pointing across
 // the traffic lanes toward the flared entrance to the tunnel.
 for(const [x,z]of [[.638,-.255],[-.204,2.585],[-1.083,5.411]]){
  const f=q.sub(x,z,.278)
  for(const y of [-.138,.138])for(const s of [-1,1])stripe(f,-.028*s,y+.216,.474*s,y-.208,.126)
 }
 if(!level)return
 for(const [z,s]of [[-3.823,-1],[-.478,1]]){
  word(q,-21.509,z,-half,'STOP')
  word(q,-16.708,z,-half,'ONLY')
  turn(q,-10.583,z,s)
 }
 word(q,-18.409,2.846,half,'BIKE')
 word(q,-12.475,2.846,half,'XING')
 word(q,16.878,-.919,-half,'BIKE')
 word(q,11.006,-1.334,-half,'XING')
}
