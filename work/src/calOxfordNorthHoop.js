// A portable hoop set on the narrow grass verge at 560 Oxford.
// The two braces end behind the curb. Only the rim projects over it.
import {M,pi,sin,cos} from './palette.js'

const black=0x292b2c,white=0xe4e6d9,border=0x333f46,net=0xc7c5bc,red=0xb34232
const baseY=.137,boardY=baseY+3.293,rimY=baseY+3.042
function hoop(a,l){
 const q=a.sub(0,.444,0,rimY),n=l===2?16:10
 const point=(i,h,r)=>[r*cos(2*pi*i/n),h,r*sin(2*pi*i/n)]
 q.box(0,.006,-.302,.12,.055,.193,red,M.METAL)
 q.box(0,-.066,-.373,.172,.171,.056,red,M.METAL)
 for(let i=0;i<n;i++){
  q.pipe(point(i,0,.232),point(i+1,0,.232),.014,red,M.METAL,.014,6,false)
  if(!l)continue
  const p=point(i,-.012,.224),b=point(i+.5,-.152,.188),g=point(i+1,-.294,.131)
  q.pipe(p,b,.0063,white,M.MATTE,.0063,4,false)
  q.pipe(b,g,.0061,net,M.MATTE,.0061,4,false)
  q.pipe(g,point(i+.5,-.401,.139),.0057,white,M.MATTE,.0057,4,false)
  if(l===2){
   q.pipe(point(i+1,-.014,.224),b,.0056,net,M.MATTE,.0056,4,false)
   q.pipe(b,point(i,-.294,.131),.0056,white,M.MATTE,.0056,4,false)
   q.pipe(g,point(i+1.5,-.405,.136),.0059,net,M.MATTE,.0059,4,false)
  }
 }
}
function board(a,l){
 const b=a.sub(0,0,0,boardY)
 b.box(0,0,-.004,1.257,.82,.063,black,M.MATTE)
 b.front(0,0,.031,1.194,.749,0x7a8890,M.WINDOW)
 for(let s of [-1,1]){
  b.box(.54*s,0,.04,.041,.693,.018,white,M.MATTE,29)
  b.box(0,.342*s,.043,1.082,.034,.02,white,M.MATTE,29)
  b.box(.316*s,-.008,.042,.036,.664,.018,white,M.MATTE,29)
  b.box(0,.177*s-.084,.041,.598,.037,.02,white,M.MATTE,29)
  if(l)b.beam([0,-.316,-.202],[s*.391,.274,-.049],.044,.061,border,M.METAL)
 }
}
export function mountedBasket(a,l){
 board(a,l)
 hoop(a,l)
}
export function basketball(f,l,g){
 const q=f.sub(-256.619,-316.289,.055)
 if(g){g.rect(q,0,-.113,.728,.934,.079);return}
 q.box(0,.221,-.071,.691,.173,.952,black,M.MATTE,31)
 q.box(0,.295,-.108,.624,.128,.809,0x303133,M.MATTE,31)
 q.pole(0,.296,.211,3.166,.05,black,M.METAL,.045,l?9:6)
 q.pole(0,.296,1.547,.073,.061,border,M.METAL,.059,8)
 q.box(0,2.922,.386,.118,.513,.241,border,M.METAL)
 for(let s of [-1,1])q.beam([s*.285,.271,-.384],[0,1.062,.298],.032,.043,border,M.METAL)
 if(l){
  q.ball(.117,.399,-.337,.141,0x918676,M.STONE,.146,.12,6)
  q.pole(-.2,-.277,.332,.046,.042,border,M.MATTE,.042,8)
 }
 mountedBasket(q.sub(0,.5),l)
}
