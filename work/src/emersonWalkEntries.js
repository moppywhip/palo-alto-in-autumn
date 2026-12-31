// Joinery on the Emerson walk just north of Lincoln. The porch and
// projecting gables use the frames of the corresponding measured walls.
import {M,pi,rng,tint} from './palette.js'
import {spindles} from './carpentry.js'
import {downspout} from './woodwork.js'
import {pots} from './garden.js'
import {blossom} from './emersonWalkGardens.js'
import {sign} from './atlas.js'
import {wood} from './porchFrame.js'
import {topLights,curtains} from './emersonWalkLights.js'

const white=0xeeeae0,cream=0xe5decd,metal=0x3b3936,brass=0xc19a57
const iron=0x333736,grip=0xae8247,clay=0x955e48

function bench(q,w,l){
 const seat=0x966141
 for(let s of [-1,1]){
  for(let a of [-1,1])wood(q,s*(w/2-.029),.214,a*.192,.052,.434,.051,seat)
  wood(q,s*(w/2-.029),.625,-.207,.05,.776,.05,seat)
  wood(q,s*(w/2-.029),.521,.184,.05,.231,.05,seat)
  wood(q,s*(w/2-.029),.659,.005,.071,.046,.513,seat)
 }
 wood(q,0,.402,.007,w,.082,.455,tint(seat,.79))
 wood(q,0,.966,-.213,w,.073,.061,seat)
 if(l<2)return
 const count=Math.round(w/.092)
 for(let i=0;i<count;i++)wood(q,w*((i+.5)/count-.5),.694,-.207,.059,.512,.028,seat)
 for(let j=-2;j<=2;j++)wood(q,0,.453,.009+.091*j,w,.029,.082,tint(seat,1.11))
}

// A panel with five tall lights. The cafe curtains reach the lower
// meeting bar, leaving the small row of upper panes in the shade.
function enclosure(q,w,n,l){
 q.box(0,1.652,-.045,w,2.125,.112,0xb0b496,M.CLAP)
 wood(q,0,1.316,.063,w,.084,.156,white)
 wood(q,0,2.673,.037,w,.081,.14,white)
 for(let s of [-1,1])wood(q,w*.5*s,1.973,.044,.091,1.385,.135,white)
 const pitch=w/n
 for(let j=0;j<n;j++){
  const x=pitch*(j+.5)-w/2
  q.front(x,2.442,.043,pitch,.431,0x919b99,M.WINDOW)
  q.front(x,1.779,.039,pitch,.874,0xc4c7b8,M.BLINDS)
  curtains(q.sub(x,0),pitch-.011,1.339,2.204,.048,l)
  if(!l)continue
  if(j)wood(q,x-pitch/2,1.933,.062,.041,1.509,.096,white)
  wood(q,x,2.226,.074,pitch,.047,.092,cream)
  wood(q,x,1.79,.074,pitch,.035,.065,white)
 }
 if(l)wood(q,0,1.278,.073,w+.096,.046,.193,white)
}

function door27(q,l){
 const charcoal=0x3c4343,screen=0x777c72
 wood(q,0,1.057,.051,1.186,2.149,.116,white)
 wood(q,0,1.029,.124,.987,2.077,.078,charcoal)
 q.front(0,1.451,.171,.657,.724,0xb0b49f,M.BLINDS)
 q.front(0,.573,.171,.877,.947,0x5c625b,M.PLANK)
 wood(q,0,2.146,.068,1.277,.079,.144,white)
 wood(q,0,.025,.176,1.137,.057,.233,0x534e43)
 q.flat(0,.011,.517,.92,.532,0xa04e34,M.FABRIC)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,.574*s,1.072,.152,.073,2.156,.065,white)
  wood(q,.461*s,1.03,.183,.051,2.038,.049,screen)
  wood(q,0,1.451+s*.359,.187,.676,.035,.028,charcoal)
  for(let [y,h]of [[.453,.493],[.878,.203]]){
   const x=s*.193
   q.front(x,y,.184,.322,h,0x414742,M.PLANK)
   q.front(x,y,.186,.279,h-.052,0x565b56,M.PLANK)
  }
 }
 wood(q,0,1.057,.19,.983,.06,.036,screen)
 wood(q,0,.083,.19,.98,.099,.041,screen)
 q.box(0,.248,.19,.376,.084,.035,grip,M.METAL)
 q.front(0,.253,.209,.329,.037,brass,M.METAL)
 q.ball(-.416,.932,.219,.039,grip,M.METAL,.034,.062)
 // Wall box to the left. Brass numerals and dated bronze oval to the right.
 q.box(-.914,1.242,.092,.272,.368,.162,iron,M.IRON)
 q.box(-.914,1.44,.107,.289,.041,.21,metal,M.METAL)
 q.front(-.914,1.286,.178,.134,.062,brass,M.METAL)
 sign(q,.943,1.612,.039,.488,.177,'1027',0x67472b,'Serif',570,8)
 sign(q,.943,1.621,.046,.488,.177,'1027',brass,'Serif',570,8)
 q.disk(.944,1.382,.051,.132,.091,grip,M.METAL)
 q.disk(.944,1.382,.055,.123,.084,0x40362e,M.METAL)
 if(l===2)sign(q,.944,1.382,.059,.179,.079,'1904',0xe3c485,'Serif',600,5)
}

export const porch27Center=-.14
export function porch27(q,top,l){
 const mid=porch27Center,treads=0x989783
 wood(q,0,top-.057,1.02,8.051,.116,2.061,treads)
 wood(q,0,2.961,1.023,8.041,.059,2.057,0xccc8b3)
 for(let s of [-1,1]){
  wood(q,s*3.937,1.746,.067,.113,2.173,.112,cream)
  wood(q,s*3.923,2.803,.995,.154,.294,1.98,white)
  downspout(q,s*3.989,1.904,2.926,0xd6d1bf,l)
 }
 // Broad square posts, with the north bay closed up as a sun porch.
 for(let x of [-3.899,-1.42,1.205,3.862]){
  wood(q,x,1.698,1.936,.164,2.105,.174,white)
  if(l){
   wood(q,x,.744,1.936,.217,.193,.217,cream)
   wood(q,x,2.596,1.936,.196,.064,.196,white)
   wood(q,x,2.658,1.936,.227,.059,.231,white)
  }
 }
 enclosure(q.sub(-2.667,1.89),2.389,5,l)
 enclosure(q.sub(-3.89,.963,pi/2),1.852,4,l)
 const end=q.sub(-1.463,.952,-pi/2)
 end.box(0,1.681,-.039,1.912,2.111,.117,0x9fa895,M.CLAP)
 spindles(q,2.529,1.936,top,2.518,.791,white,l,false)
 spindles(q.sub(3.868,.952,pi/2),0,0,top,1.819,.791,white,l,false)
 door27(q.sub(mid,0,0,top),l)
 topLights(q,2.083,1.955,1.226,1.478,1,l,white,0x4d4841)
 if(l){
  bench(q.sub(1.952,.578,-.011,top),1.19,l)
  bench(q.sub(3.369,.6,.168,top),.565,l)
 }
 const r=rng(81027),pitch=.269
 for(let j=0;j<4;j++){
  const H=top-j*(top-.123)/4,z=2.036+(j+.5)*pitch
  q.box(mid,(H+.098)/2,z,2.501,H-.098,pitch,tint(treads,.881),M.PLANK,31)
  wood(q,mid,H-.018,z+.019,2.517,.041,pitch+.043,treads)
 }
 // Brick stair cheeks with the two geraniums. One runs back into the
 // enclosed bay and one under the short end of the porch railing.
 for(let s of [-1,1]){
  const x=mid+1.371*s
  q.box(x,.451,2.546,.287,.668,1.123,clay,M.BRICK)
  q.box(x,.809,2.55,.336,.077,1.182,0x9e6449,M.BRICK)
  if(l){
   pots(q,x,2.852,r,l,.414,0xc33421,.848)
   if(l===2)for(let j=0;j<4;j++){
    const dx=r.b(-.123,.117),z=2.852+r.b(-.076,.123),y=r.b(1.243,1.383)
    q.pipe([x,1.062,2.852],[x+dx,y,z],.004,0x4a6328,M.PLANK,.003,4,false)
    blossom(q,x+dx,y,z,.041,0xd94128,r)
   }
  }
  const a=mid+s*1.511,b=s*3.979
  q.box((a+b)/2,.202,3.009,Math.abs(a-b),.169,.145,clay,M.BRICK)
  q.flat((a+b)/2,.147,2.485,Math.abs(a-b),.931,0x6a4e3a,M.SOIL)
 }
}

function porchArch(q,l,c){
 const w=5.225,d=.245,segments=l?20:8
 // A shallow arch ties into the walls of the two projecting gables.
 const x=i=>w*(i/segments-.5),h=i=>2.817-.259*(2*i/segments-1)**2
 const p=(i,v,y=h(i))=>q.p(x(i),y,v)
 for(let i=0;i<segments;i++){
  const j=i+1
  q.b.quad(p(i,0),p(j,0),p(j,0,2.964),p(i,0,2.964),c,M.PLANK)
  if(!l)continue
  q.b.quad(p(i,-d),p(j,-d),p(j,0),p(i,0),tint(c,.756),M.PLANK)
  q.b.quad(p(j,-d),p(i,-d),p(i,-d,2.971),p(j,-d,2.971),tint(c,.865),M.PLANK)
  q.b.quad(p(i,.012),p(j,.012),p(j,.012,h(j)+.044),p(i,.012,h(i)+.044),tint(c,1.166),M.PLANK)
 }
 for(let s of [-1,1]){
  wood(q,s*2.544,1.766,-.18,.148,2.138,.218,c)
  wood(q,s*2.527,2.515,-.165,.214,.115,.254,c)
 }
}

function door35(q,l,c){
 const mahogany=0x553827
 wood(q,0,.998,.068,1.211,2.042,.149,c)
 wood(q,0,.947,.142,1.032,1.917,.061,cream)
 wood(q,0,.936,.18,.94,1.879,.078,mahogany)
 wood(q,0,2.015,.112,1.29,.123,.13,c)
 q.front(0,1.384,.222,.732,.791,0x7f8481,M.WINDOW)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,.382*s,1.391,.224,.037,.837,.044,0x77533d)
  wood(q,0,1.382+s*.41,.222,.813,.055,.051,0x75503d)
  wood(q,.193*s,.531,.222,.327,.621,.023,0x392c23)
  wood(q,.193*s,.531,.247,.278,.551,.048,0x70452e)
 }
 wood(q,0,1.668,.232,.732,.029,.033,mahogany)
 for(let i of [-1,1])wood(q,.136*i,1.727,.231,.031,.109,.029,mahogany)
 q.box(.386,.906,.235,.08,.219,.042,grip,M.METAL)
 q.ball(.388,.929,.272,.044,brass,M.METAL,.044,.059)
 q.flat(0,.009,.576,.981,.582,0x7d5542,M.FABRIC)
}

function porchLamp(q){
 q.pole(0,0,2.84,.089,.056,iron,M.METAL,.096)
 q.pole(0,0,2.704,.161,.012,grip,M.METAL)
 q.pole(0,0,2.618,.095,.145,metal,M.METAL,.034,6)
 q.pole(0,0,2.449,.174,.099,0xffe2ab,M.GLOW,.133,6)
 q.pole(0,0,2.412,.051,.042,metal,M.METAL,.109,6)
 q.ball(0,2.397,0,.028,grip,M.METAL,.039,.028,6)
 for(let i=0;i<6;i++){
  const u=q.sub(0,0,i*pi/3)
  u.pipe([0,2.446,.102],[0,2.641,.14],.009,metal,M.METAL,.009,5)
 }
}

function stair35(q,top,l){
 const rise=(top-.137)/5,pitch=.269
 for(let j=0;j<5;j++){
  const y=top-j*rise,z=1.819+pitch*(j+.5)
  q.box(0,(y+.112)*.5,z,1.977,y-.112,pitch,0xad765c,M.BRICK,15)
  q.box(0,y-.019,z+.021,2.001,.044,pitch+.044,0x96604b,M.BRICKWALK,31)
  if(l)q.front(0,y-.107,z+pitch/2+.003,1.938,.013,0xb59b7a,M.CONCRETE)
 }
 for(let s of [-1,1]){
  const x=1.029*s
  wood(q,x,.568,2.553,.088,.91,1.249,white)
  // Solid white cheek cut to the slope under the handrail.
  const a=1.86,b=3.172
  for(let j of [-1,1]){
   const p=(y,z)=>q.p(x+j*.044,y,z)
   const tri=j>0?[p(1.015,a),p(1.507,a),p(1.046,b)]:[p(1.015,a),p(1.046,b),p(1.507,a)]
   q.b.tri(...tri,white,M.PLANK)
  }
  wood(q,x,.839,a,.126,1.462,.13,white)
  wood(q,x,.619,b,.126,1.006,.134,white)
  q.beam([x,1.53,a],[x,1.071,b],.079,.124,white,M.PLANK)
  if(l){
   wood(q,x,1.576,a,.151,.04,.161,white)
   wood(q,x,1.122,b,.145,.047,.149,white)
  }
 }
}

export function porch35(q,top,l,c){
 wood(q,0,top-.043,.936,5.281,.096,1.887,0x9d8e7b)
 wood(q,0,2.963,.897,5.193,.079,1.789,cream)
 porchArch(q.sub(0,1.872),l,c)
 door35(q.sub(-1.719,0,0,top),l,c)
 topLights(q,.823,1.909,2.28,1.458,3,l,c,white,true)
 stair35(q,top,l)
 for(let s of [-1,1]){
  q.box(s*1.846,.954,1.671,1.507,.523,.213,white,M.CLAP)
  wood(q,s*1.846,1.217,1.671,1.548,.085,.26,c)
  wood(q,s*1.846,.758,1.683,1.528,.099,.273,white)
  if(l){
   wood(q,s*1.846,1.148,1.719,1.561,.054,.153,tint(cream,.885))
   wood(q,s*1.846,1.263,1.668,1.572,.03,.301,tint(c,1.174))
  }
 }
 if(!l)return
 porchLamp(q.sub(.012,1.254))
 wood(q,-.81,2.437,.039,.539,.244,.067,0x7b4e38)
 wood(q,-.81,2.437,.081,.487,.194,.035,white)
 sign(q,-.81,2.437,.106,.468,.179,'1035',0x5b4233,'Serif',640,7)
 q.disk(-.801,1.946,.04,.093,.088,grip,M.METAL)
 q.disk(-.801,1.946,.046,.083,.079,0x3f3b32,M.METAL)
 pots(q,2.282,.933,rng(1535),l,.722,0xe0932d,top)
}

export function gallery35(q,l,c){
 // Short railing above the porch roof. The sill sits just in front
 // of the upper pair, partly embedded in the break of the roof.
 wood(q,0,4.794,.344,3.037,.32,.735,white)
 wood(q,0,4.978,.398,3.151,.079,.778,white)
 wood(q,0,4.636,.388,3.118,.061,.724,cream)
 wood(q,0,5.288,.607,2.93,.077,.143,c)
 for(let s of [-1,1]){
  wood(q,s*1.387,5.136,.604,.1,.286,.103,c)
  wood(q,s*1.387,5.29,.339,.089,.079,.654,c)
 }
 if(!l)return
 wood(q,0,4.918,.711,3.057,.059,.11,tint(white,.864))
 for(let i=-9;i<=9;i++){
  wood(q,i*.138,5.132,.61,.041,.256,.052,white)
  if(l===2)wood(q,i*.138,5.169,.611,.058,.04,.069,cream)
 }
}
