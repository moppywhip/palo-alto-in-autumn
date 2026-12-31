import {M,pi} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {shellMark} from './calOxfordShellPrint.js'

const pillar=0xeeeeeb,off=0xe4e2dd,stainless=0x898c8a,screen=0x343534
// The October ride passes the high white cabinet just after
// leaving the north pump island. There are four price fields.
const fuels=['Regular','Plus','V-Power','Diesel']
const prices=['5.19','5.39','5.49','4.91']
function figures(i){
 return pic('2200 pylon '+i,194,72,(g,w,h)=>{
  g.fillStyle='#2d2c2c';g.fillRect(0,0,w,h)
  g.fillStyle=i===3?'#5adc6f':'#fa6463'
  let x=18
  for(let s of prices[i]){
   if(s==='.'){g.fillRect(x-4,58,7,6);x+=11;continue}
   const segments=[[4,6,29,6],[32,11,6,21],[32,39,6,22],[4,59,29,6],
    [0,39,6,21],[0,11,6,21],[4,32,29,6]]
   const v=[126,48,109,121,51,91,95,112,127,123][+s]
   for(let k=0;k<7;k++)if(v&(64>>k)){
    const [u,y,w,h]=segments[k]
    g.fillRect(x+u,y,w,h)
   }
   x+=44
  }
  textFit(g,'9',171,24,23,29,'Narrow',739,i===3?'#62dc78':'#fa6565')
  g.fillRect(161,46,21,3)
 })
}
function face(q,l){
 q.front(0,3.934,.027,1.759,1.691,pillar,M.SIGN,shellMark())
 q.front(0,.49,.026,2.084,.416,screen,M.METAL)
 if(!l)return
 for(let i=0;i<4;i++){
  const y=2.751-.563*i
  q.box(.451,y,.023,1.129,.474,.041,stainless,M.METAL)
  q.front(.45,y,.049,1.033,.387,pillar,M.LIT,figures(i))
  sign(q,-.606,y,.047,.753,.139,fuels[i],i===3?0x237947:0x6f6d6b,'Sans',601)
 }
 for(let i=0;i<4;i++)q.front(0,.366+.09*i,.031,2.074,.019,stainless,M.MATTE)
}
export function pylon(f,l,g){
 const q=f.sub(-191.006,-187.778,.481)
 if(g)return g.rect(q,0,0,2.116,.433,.024)
 q.box(0,.214,0,2.353,.204,.748,0xbdb5a3,M.CONCRETE,31)
 q.box(0,2.622,0,2.123,4.712,.413,off,M.METAL,47)
 for(let s of [-1,1]){
  q.box(1.061*s,2.608,0,.066,4.719,.447,pillar,M.METAL)
  face(q.sub(0,.201*s,s===1?0:pi),l)
  q.box(0,2.651,.204*s,2.108,4.641,.026,pillar,M.METAL,3)
 }
}
export function news(f,l,g){
 const q=f.sub(-206.348,-192.691,pi,.139)
 if(g){
  g.rect(q,0,0,1.293,.418,.041)
  g.rect(q,1.435,0,.193,.228,.051)
  return
 }
 const green=0x395747
 q.box(0,.273,.013,.197,.546,.157,green,M.METAL,15)
 q.box(0,.031,0,.379,.073,.318,stainless,M.METAL,31)
 q.box(0,.991,.002,1.281,.903,.439,green,M.METAL)
 q.box(.326,1.242,.017,.613,.462,.46,0x226eaa,M.METAL)
 q.box(1.435,.811,0,.184,1.656,.212,stainless,M.METAL,31)
 q.box(1.435,1.37,.011,.217,.542,.241,0xbebcb1,M.METAL)
 if(!l)return
 q.front(-.326,1.22,.229,.603,.364,0x993d3a,M.MATTE)
 sign(q,-.325,1.218,.236,.546,.123,'DAILY NEWS',pillar,'Serif',607,1)
 q.front(-.324,.794,.228,.507,.274,screen,M.WINDOW)
 q.front(.324,.796,.228,.523,.302,0x2b4943,M.MATTE)
 sign(q,.324,.795,.238,.419,.083,'Palo Alto',pillar,'Serif',630)
 q.box(.331,1.401,.269,.176,.023,.064,screen,M.METAL)
 q.front(1.435,1.441,.144,.141,.172,screen,M.MATTE)
 q.front(1.427,1.268,.146,.089,.028,screen,M.MATTE)
}
