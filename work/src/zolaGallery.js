import {M,pi,TAU,cos,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {bottle} from './unionBar.js'
import {glazing} from './display.js'
import {gallery,side,stools585,divide} from './zolaPlan.js'
import {ink,brass,stem,votive,pedestal} from './zolaTables.js'
import {ivory,reed,dusk,books,can,panels,storeWine,curtain} from './zolaWood.js'
import {printFrame} from './zolaArt.js'

const maple=0x91603c,oiled=0x765039,grey=0x655e5e
function libraryRoom(f,l){
 // Three round high tops and the long counter facing Hamilton.
 const v=f.sub(7.961,-2.757,pi/2)
 v.box(0,1.028,0,4.851,.078,.554,0x96684a,M.MAPLE)
 for(let x of [-2.281,0,2.281]){
  v.box(x,.501,.071,.077,1.014,.077,ink,M.METAL)
  v.beam([x,.693,.077],[x,.974,.232],.038,.043,ink,M.METAL)
 }
 for(let [i,[x,d]] of [[3.852,.904],[7.137,.924],[4.271,4.577]].entries()){
  let q=f.sub(x,-d)
  pedestal(q,l,true)
  q.pole(0,0,1.013,.055,i===2?.493:.366,0x302e2d,M.BLACK_TERRAZZO,i===2?.494:.362,l?22:11)
  votive(q.sub(0,0,0,1.069),l,.039,.021)
 }
 if(!l)return
 for(let i of [1,3])votive(f.sub(8.068,-stools585[i]+.203,0,1.068),l)
 books(f.sub(5.612,-.494,pi,2.949),5.2,.811,l,2)
 books(f.sub(8.164,-2.828,pi/2,2.948),4.655,.817,l,2,593)
 printFrame(f.sub(3.021,-.949,-pi/2),l,0,1.687,.837,.737,4)
 for(let d of [1.443,3.671])for(let x of [4.031,6.568]){
  f.pole(x,-d,3.774,.031,.082,ink,M.METAL,.09,9)
  f.pole(x,-d,3.77,.007,.056,0xffebca,M.GLOW,.058,9)
 }
}
function entry(f,l){
 const S=6.362,E=7.981,h=2.656
 for(let [u,U] of [[divide,S],[E,side+.027]])f.box((u+U)*.5,1.405,-gallery,U-u,2.846,.181,dusk,M.EGGSHELL)
 f.box(7.168,2.784,-gallery,E-S,.268,.176,dusk,M.EGGSHELL)
 const q=f.sub((divide+side)*.5,-gallery,pi)
 glazing(q,0,side-divide,2.867,3.527,3,dusk,l,.004,0,.053,.26)
 q.box(0,3.676,0,side-divide,.312,.185,dusk,M.MAPLE)
 for(let s of [S,E])f.box(s,1.337,-gallery,.123,h,.286,dusk,M.MAPLE)
 q.box(-1.611,2.729,.121,.456,.197,.11,ink,M.METAL)
 sign(q,-1.611,2.731,.182,.394,.174,'EXIT',0x39e071,'Sans',621,9,true)
 if(l){
  const p=f.sub(4.581,-5.398)
  panels(p,l,3.367,.86,reed,.125)
  printFrame(p,l,0,1.743,1.052,.713,3)
  printFrame(q,l,.005,1.781,1.077,1.348,2)
  printFrame(q,l,1.469,2.038,.868,.636,1)
  printFrame(q,l,1.47,1.233,.718,.604,0)
  q.box(1.419,.862,.261,1.33,.089,.299,maple,M.MAPLE)
  for(let s of [-1,1])q.pole(1.419+.562*s,.324,.022,.816,.029,brass,M.METAL,.046,7)
 }
}
function backlit(q,l){
 const c=0x734125,R=rng(592)
 panels(q.sub(0,.169),l,2.936,.884,c,.317,5)
 q.box(0,.932,.186,2.956,.092,.567,maple,M.MAPLE)
 q.box(0,2.094,.073,2.917,2.249,.108,c,M.MAPLE)
 if(!l)return
 for(let s of [-1,0,1])q.box(s*1.416,2.067,.225,.078,2.366,.404,c,M.MAPLE)
 for(let j=0;j<=4;j++){
  const y=1.453+.424*j
  q.box(0,y,.243,2.842,.037,.309,c,M.MAPLE)
  q.box(0,y-.024,.122,2.788,.018,.046,0xffbc60,M.GLOW)
  if(j===0)continue
  q.front(0,y-.089,.131,2.741,.083,0xe69631,M.GLOW)
  if(l===2)for(let s of [-1,1]){
   for(let i=0;i<8;i++){
    let x=s*(.133+.164*i)
    if(j===1&&s===1)bottle(q,x,y-.405,.251,R,l,8+i)
    else stem(q.sub(x,.301,0,y-.41),l,0,0)
   }
  }
 }
 for(let j=0;j<3;j++)printFrame(q.sub(-.411+j*.478,.168),l,0,1.181,.423,.328,j+14)
 for(let s of [-1,1])bottle(q,s*1.14,.98,.219,R,l,s+5)
}
function spiral(f,l){
 // The Gallery light is a series of oblique hoops strung from
 // fine cables, spanning the long axis of the table.
 const p=f.sub(5.306,-10.971,-pi/2)
 for(let j=0;j<4;j++){
  const v=p.sub((j-1.5)*1.362,0,0,2.729)
  for(let s of [-1,1])v.pipe([s*.223,1.057,0],[s*.781,.163,s*.119],.004,ink,M.METAL,.004,5)
  const at=t=>[.981*cos(t),.239*sin(t)+.116*cos(t+j*1.656),.362*sin(t+.288*j)]
  const n=l===2?32:12
  for(let i=0;i<n;i++){
   let t=i*TAU/n
   v.pipe(at(t),at((i+1)*TAU/n),.012,brass,M.METAL,.011,5,false)
   if(i%(n/4)===0&&l===2)v.ball(...at(t),.042,0xffd5a2,M.GLOW,.053,.042,9)
  }
 }
}
export function eastRoom(f,l){
 libraryRoom(f,l)
 entry(f,l)
 const q=f.sub(3.045,-11.026,-pi/2)
 q.box(0,1.885,0,10.924,3.87,.217,dusk,M.EGGSHELL)
 panels(q.sub(0,.113),l,10.78,.793,dusk,.067,14)
 const v=f.sub(8.195,-11.861,pi/2)
 backlit(v,l)
 storeWine(v.sub(4.871,.119),l,.788,2.61,5,oiled)
 panels(v.sub(4.83,.129,0,2.654),l,2.572,.982,oiled,.397,4)
 for(let x of [3.962,5.766])panels(v.sub(x,.123),l,.941,2.623,oiled,.419,2)
 if(!l)return
 // The roller shades stop at different heights in the two brick returns. The
 // offset floor-length curtain hangs just beyond the second window.
 for(let d of [9.344,14.377]){
  const a=f.sub(8.153,-d,pi/2)
  a.pipe([-1.072,2.803,0],[1.072,2.803,0],.055,ivory,M.FABRIC,.055,10)
  let reach=d<11?1.379:.735
  a.box(0,2.793-reach*.5,0,2.017,reach,.013,0xb2a697,M.FABRIC)
  a.box(0,2.791-reach,0,2.024,.024,.029,grey,M.METAL)
  a.pole(.952,.021,1.079,1.705,.004,0xc8bba6,M.METAL,.004,5)
  a.ball(.951,1.065,.022,.019,brass,M.METAL,.039,.018,6)
  a.box(0,2.87,.018,2.029,.095,.278,ink,M.METAL)
 }
 curtain(f.sub(8.033,-15.819,pi/2),l,.968,3.286,grey,.066)
 curtain(f.sub(8.033,-13.657,pi/2),l,.572,3.286,grey,-.083)
 // Three small gilt frames by the door, a pair over the long rail,
 // then two narrow figures next to the drape.
 for(let [i,[d,w,h]] of [[6.737,.505,.647],[7.524,.604,.579],[8.303,.571,.467],
  [9.866,1.328,1.627],[12.102,1.433,1.593],[14.167,.755,1.214],[15.359,.731,1.123]].entries())
  printFrame(q.sub(0,.109),l,d-11.026,1.822,w,h,i+6)
 printFrame(f.sub(6.413,-16.529),l,0,1.831,1.124,.891,13)
 f.box(7.478,.487,-16.215,1.106,.976,.483,oiled,M.MAPLE)
 f.box(7.472,.969,-16.216,1.223,.039,.549,maple,M.MAPLE)
 spiral(f,l)
 for(let d of [8.232,11.441,13.822])can(f,l,6.697,d,3.79,.438)
}
