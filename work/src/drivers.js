import {upper} from './person.js'
import {streetFace} from './faces.js'
import {M} from './palette.js'
// Local coordinates at eye height in the left seat. Only the transparent
// cabins have an occupant. The dashboard hides the lower half of the pose.
const seats=[
 [.165,1.153,-.371,0xb47b57,0x211918,'crop','glasses',0x486075],
 [.099,1.209,-.351,0xe9b698,0x331d12,'bob','',0x703d36],
 [.177,1.347,-.398,0xe2a071,0x452c1d,'crop','beard',0x335049],
 [.126,1.166,-.383,0xbb805a,0x181818,'crop','shades',0x292d37],
 [.763,1.591,-.411,0xd49063,0x68442e,'crop','shades',0x405342],
 null,null,null,null,
 [.227,1.464,-.403,0xc08669,0x29221f,'ponytail','',0x727684],
 null,[.037,1.111,-.358,0xebbc98,0x996753,'bob','glasses',0x314564]
]
export function driver(b,id,level){
 if(!seats[id]||!level)return
 seatedDriver(b,level,...seats[id])
}
export function seatedDriver(b,level,x,y,z,tone,hair,cut,extra,jacket){
 const start=b.vi
 // Occupants use a fixed pose behind the glass and the same proportions
 // on both sides of the distance threshold.
 streetFace(b,level-1,tone,hair,cut,extra,1,(tone&255)+100,false,true)
 upper(b,0,tone,'sweater','',1)
 for(let d of [-1,1]){
  const elbow=[.135,1.163,d*.218],wrist=[.428,1.352,d*.148]
  b.tube([0,1.405,d*.17],elbow,.074,.057,jacket,M.MATTE,8,false)
  b.tube(elbow,wrist,.058,.045,jacket,M.MATTE,8,false)
  b.ball(wrist,.051,.058,.044,tone,M.MATTE,8,5)
 }
 // The shoulder belt crosses the front of the sweater.
 b.tube([.079,1.455,-.173],[.151,1.069,.171],.018,.019,0x292931,M.MATTE,6,false)
 for(let i=start;i<b.vi;i++){
  const k=i*5,m=i*4,t=b.v[k+1]-1.633
  b.v[k]+=x-t*.146;b.v[k+1]=t+y;b.v[k+2]+=z
  b.v[k+3]=-12;b.v[k+4]=0
  if(b.n[m+3]===75){b.c[m]=jacket>>16;b.c[m+1]=jacket>>8;b.c[m+2]=jacket}
  b.n[m+3]=M.MATTE
 }
}
