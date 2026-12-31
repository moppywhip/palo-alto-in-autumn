// A separate entry room interrupts the direct route from the street
// to the rescue floor. The central passage stays clear as both doors open.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {tablet} from './display.js'
import {checkIn,pawPrint,skyline} from './calAshCatArt.js'

const maple=0xd0a574,ink=0x354355,teal=0x53898a,mint=0xa1c8ba,ivory=0xf0e7d8,paper=0xf2ecdc
const singles=0x5db4cf,pink=0xe98596
function pump(q){
 q.box(0,.091,0,.111,.183,.081,0xb8d8cc,M.MATTE,31)
 q.box(0,.106,.044,.077,.083,.009,0x4c8282,M.MATTE,29)
 q.pole(0,0,.181,.047,.037,ivory,M.MATTE,.024,7,'end')
 q.pole(0,0,.227,.04,.013,ivory,M.MATTE,.013,5,false)
 q.box(.017,.268,.014,.09,.014,.04,ivory,M.MATTE,31)
 q.box(.053,.26,.017,.016,.017,.021,ivory,M.MATTE,31)
}
function slips(q,l){
 q.box(0,.224,0,.857,.448,.475,maple,M.MAPLE,31)
 q.box(0,.468,0,.879,.052,.483,ivory,M.MATTE,31)
 q.box(0,.507,0,.672,.031,.32,teal,M.PLANK,31)
 for(let s of [-1,1]){
  q.box(.338*s,.643,0,.042,.276,.372,mint,M.PLANK,31)
  q.box(0,.643,.175*s,.676,.276,.022,mint,M.PLANK,31)
 }
 sign(q,0,.633,.194,.545,.101,'SHOE COVERS',ink,'Sans',750,3)
 if(l!==2)return
 for(let i=-2;i<=2;i++){
  q.ball(i*.116,.76,.023*(i%2),.079,tint(singles,1+i*.064),M.MATTE,.055+.036*(i%3===0),.136,5)
 }
}
function waivers(q,l){
 q.box(0,.814,0,.353,.039,.223,ivory,M.PLANK,31)
 q.box(0,.421,.013,.324,.798,.176,maple,M.MAPLE,31)
 q.box(0,.532,.126,.287,.471,.044,teal,M.MATTE,31)
 q.front(0,.536,.151,.241,.315,paper,M.SIGN,pawPrint('ink'))
 pump(q.sub(0,0,.441,.843))
}
export function desk(q,l,g){
 const block=(x,d,w,h)=>g.rect(q,x,-d,w,h,.04)
 if(g){
  block(3.745,4.413,1.657,2.163)
  block(3.894,2.021,.534,.953)
  block(1.056,3.139,.363,.301)
  return
 }
 const p=q.sub(3.754,-3.662)
 p.box(0,.511,0,1.654,1.013,.653,teal,M.MATTE,31)
 p.box(0,.128,0,1.603,.239,.624,ink,M.PLANK,15)
 p.box(0,1.036,0,1.711,.053,.698,maple,M.MAPLE,31)
 p.box(0,.579,.329,1.473,.717,.013,ivory,M.MATTE,31)
 p.front(0,.721,.344,.221,.212,paper,M.SIGN,pawPrint())
 sign(p,0,.469,.344,1.116,.214,'MINI CAT TOWN',ink,'Fraunces',680,4)
 if(l===2)for(let s of [-1,1])p.box(.731*s,.572,.356,.052,.713,.029,maple,M.PLANK,31)
 tablet(p,.388,-.025,1.065,l)
 const book=p.sub(-.373,.081,.126)
 book.box(0,1.075,0,.269,.019,.393,0xa28063,M.PLANK,31)
 book.flat(0,1.089,-.008,.241,.344,paper,M.MATTE)
 book.box(0,1.098,-.171,.106,.018,.044,0xa5a89f,M.CHROME,31)
 book.pipe([.142,1.081,-.087],[.137,1.091,.121],.009,ink,M.MATTE,.009,5,false)
 for(let k=0;k<7;k++)book.flat(0,1.091,-.111+k*.037,.196,.004,0x807768,M.MATTE)
 p.box(-.614,1.139,.197,.237,.137,.119,ink,M.METAL,31)
 sign(p,-.614,1.144,.261,.211,.067,'CHECK IN',ivory,'Sans',640,4)
 const side=q.sub(4.55,-3.41,pi/2)
 side.box(0,1.736,0,.917,1.157,.063,maple,M.MAPLE,31)
 side.front(0,1.737,.043,.865,1.091,paper,M.SIGN,checkIn())
 slips(q.sub(3.954,-2.021,pi/2),l)
 waivers(q.sub(1.056,-3.139,-.233),l)
 // House rules on the clear panel between the receiving room and lounge.
 const r=q.sub(.598,-4.636,-pi/2)
 r.box(0,1.576,0,.761,.534,.028,ivory,M.MATTE,31)
 r.front(0,1.721,.021,.114,.111,paper,M.SIGN,pawPrint())
 sign(r,0,1.589,.021,.633,.086,'Quiet voices',ink,'Sans',640)
 sign(r,0,1.468,.021,.623,.081,'Gentle hands',ink,'Sans',640)
 const s=q.sub(0,-7.216,pi)
 s.front(0,4.157,.017,9.143,2.286,paper,M.SIGN,skyline())
 for(let y of [3.014,5.281])s.box(0,y,.024,9.17,.064,.123,ivory,M.PLANK,63)
}
