import {M,pi,rng} from './palette.js'
import {pots} from './garden.js'
import {sign} from './atlas.js'
import {glazing,glass,tracklights} from './display.js'
import {swingPair} from './doors.js'
import {letters} from './eastMasonry.js'
import {at508,width508,height508,juiceHalf,juiceDeep,juiceDoor} from './university508Plan.js'
import {stamp508} from './juicePrint.js'
import {lounge508} from './juiceWorks.js'
import {bar508} from './juiceBar.js'

const black=0x252525,anthracite=0x413e3e,paper=0xebddce,metal=0x7a7168,cream=0xdcc5a7,glassTrim=0x4d5151
const sides=[-1,1],upper=3.613,step=6.973
function windows(f,l){
 const half=juiceHalf
 for(let s of sides){
  // Glazing passes behind each street column. Place the central
  // entrance against a single piece of head glass and two side lights.
  const left=width508/2+.062,w=half-left
  const bar=9,v=f.sub(s*(left+w/2),0)
  glass(v,0,w,.035,upper,0,.362)
  for(let h of [.052,2.567,upper-.021])v.box(0,h,0,w,.067,.114,glassTrim,M.METAL)
  for(let j=1;j<=bar;j++){
   const u=s*(w*(j/bar-.5)-.017)
   v.box(u,upper/2,0,.044,upper,.126,glassTrim,M.METAL)
   if(l===2)v.front(u,1.337,.065,.017,2.438,0x777573,M.CHROME)
  }
  const p=f.sub(s*half,-juiceDeep/2,-s*pi/2)
  glazing(p,0,juiceDeep-.082,.032,upper,5,glassTrim,l,.006,2.55,.058,.322)
  if(l){
   p.box(0,3.382,-.181,juiceDeep+.103,.43,.445,paper,M.STUCCO)
   for(let i=-3;i<=3;i++)p.pole(i*1.161,-.235,3.159,.035,.043,0xffdda4,M.GLOW,.041,7)
   f.box(s*(step*2-.121),1.782,-.236,.069,3.544,.463,metal,M.METAL)
  }
 }
 const q=juiceDoor(f.b)
 swingPair(q,l,null,width508,height508,black)
 glass(q,0,width508+.064,height508+.035,upper,.001,.328)
 sign(q,0,2.733,.042,.447,.152,'508',0xfaf2e6,'Sans',583,8)
 if(l){
  for(let s of sides){
   q.box(s*(width508/2+.014),3.067,0,.043,1.055,.091,glassTrim,M.METAL)
   q.pole(s*1.489,1.013,3.157,.398,.013,black,M.METAL,.013,7)
   q.box(s*1.511,3.204,.563,.032,.047,1.052,black,M.METAL)
  }
  q.box(0,2.978,.057,.326,.073,.091,black,M.METAL)
  q.front(0,2.966,.106,.041,.014,0xa8c989,M.GLOW)
  q.box(0,2.726,-.106,.424,.194,.044,black,M.METAL)
  sign(q.sub(0,0,pi),0,2.726,.132,.34,.123,'EXIT',0xff7868,'Sans',677,4,true)
 }
 q.box(0,3.199,1.012,3.784,.077,.071,black,M.METAL)
 letters(q,0,3.229,1.083,3.479,.339,'JOE & THE JUICE',0xffebec,'Sans',522,1,true)
 pots(f,-2.799,.727,rng(508),l,.908,0,.007)
 sign(f,-2.106,1.463,.017,.362,.362,stamp508())
 sign(f,2.149,1.478,.018,.352,.352,stamp508())
}
function highCeiling(f,l){
 f.box(0,3.602,-juiceDeep*.5,juiceHalf*2+.39,.164,juiceDeep+.293,0x282728,M.METAL)
 f.box(0,3.392,-.409,juiceHalf*2+.233,.27,.937,paper,M.STUCCO)
 if(!l)return
 for(let i=0;i<=24;i++){
  const x=32.45*(i/24-.5)
  f.box(x,3.463,-4.723,.085,.167,8.417,black,M.METAL)
  f.beam([x,3.349,-.795],[x,3.45,-2.735],.078,.118,black,M.METAL)
  f.box(x,3.36,-.405,.094,.207,.27,black,M.METAL)
  f.pole(x-.331,-.425,3.247,.021,.061,0xffddae,M.GLOW,.053,7)
 }
 tracklights(f,.047,-3.683,3.232,32.622,22,l,black)
 const q=f.sub(0,-2.127)
 q.pipe([-16.544,3.259,0],[16.609,3.259,0],.158,0x373535,M.METAL,.158,11)
 for(let j=-6;j<=6;j++){
  let u=2.513*j
  q.pipe([u-.02,3.259,0],[u+.02,3.259,0],.167,0x585450,M.METAL,.167,11)
  if(j%2===0)q.pipe([u,3.25,0],[u,3.295,-1.36],.097,black,M.METAL,.097,9)
 }
 for(let s of sides){
  const p=f.sub(s*10.34,-6.346)
  tracklights(p,s*1.04,-.028,3.311,9.642,9,l)
  p.pipe([s*5.684,3.271,-2.497],[s*5.684,3.259,4.218],.154,anthracite,M.METAL,.154,10)
 }
}
function envelope(f,l){
 const h=juiceHalf,d=juiceDeep
 f.box(0,-.034,-d/2,h*2+.606,.068,d+.537,0xd6c5b2,M.TERRAZZO)
 f.box(0,1.843,-d-.073,h*2+.151,3.82,.146,paper,M.STUCCO)
 f.box(0,.085,-d+.024,h*2,.156,.068,metal,M.METAL)
 if(l){
  for(let i=-4;i<=4;i++)f.flat(i*3.395,.001,-d/2,.005,d,0xa99983,M.TERRAZZO)
  for(let i=1;i<3;i++)f.flat(0,.0017,-i*d/3,h*2,.008,0x96897c,M.TERRAZZO)
 }
 for(let s of sides){
  const q=f.sub(s*11.951,-d)
  q.box(0,1.744,.069,9.424,3.486,.127,s>0?0xe0c9ae:0x5f5148,s>0?M.LIMESTONE:M.MAPLE)
  if(l)for(let j=0;j<7;j++)q.front(j*1.316-3.963,1.733,.136,.017,3.436,s>0?0xbca68e:0x473c37,M.METAL)
  // Recessed return-air grilles and the narrow cone lights on the
  // far portion of the bar wall. No staff passage is playable.
  if(l){
   for(let j=-1;j<=1;j++){
    const t=q.sub(j*2.867,.149)
    t.box(0,3.066,0,1.919,.204,.063,s>0?0xa58f77:0x382e26,M.METAL)
    if(l===2)for(let k=0;k<4;k++)t.front(0,3.014+.036*k,.036,1.811,.018,0x554842,M.METAL)
   }
   for(let j of sides){
    const t=q.sub(j*2.546,.242)
    t.box(0,2.213,-.072,.088,.171,.122,black,M.METAL)
    t.pole(0,0,2.04,.257,.064,black,M.METAL,.082,10)
    t.pole(0,0,2.035,.013,.059,0xffdb9a,M.GLOW,.063,10)
    t.pole(0,0,2.287,.012,.073,0xffe9be,M.GLOW,.072,10)
   }
  }
  const v=f.sub(s>0?6.547:-7.169,-7.419)
  v.box(0,1.789,0,.156,3.581,3.671,s>0?paper:anthracite,M.STUCCO)
  if(l){
   const a=v.sub(s*.083,-.041,-s*pi/2)
   a.front(0,1.049,0,.984,2.088,s>0?0xc8bfb4:0x353435,M.METAL)
   a.box(.354,1.01,.017,.036,.178,.063,metal,M.CHROME)
   for(let k=-1;k<=1;k++){
    const x=1.204*k
    a.pole(x,.103,2.471,1.011,.01,black,M.METAL,.01,6)
    a.ball(x,2.463,.103,.061,0xffdda7,M.GLOW,.086,.061,7)
   }
  }
 }
}
export function room508(b,l){
 const f=at508(b)
 envelope(f,l)
 highCeiling(f,l)
 windows(f,l)
 bar508(f,l)
 lounge508(f,l)
}
