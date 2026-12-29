import {M,pi,max,sin,cos,ceil,TAU,tint} from '../palette.js'
import {glass} from '../display.js'
import {necklace} from '../stanfordMall/merch.js'
import {rounded} from '../stanfordMall/retail.js'
import {brass,black,milk,chrome,glow} from '../stanfordMall/shopfront.js'
import {gold,bronze,paper,bone,sides} from './promenade.js'

// Small curved watch bands over padded stands. The hands and dial are
// separate from the bezel so the case catches the light from the edge.
export function wrist(p,l,c,trim=gold,k=1){
 p.box(0,.013*k,0,.111*k,.027*k,.128*k,c,M.MAPLE)
 p.box(0,.074*k,-.006*k,.06*k,.11*k,.071*k,tint(c,.818),M.FABRIC)
 p.box(0,.096*k,.041*k,.029*k,.113*k,.031*k,trim,M.CHROME)
 if(l<2)return
 p.pipe([0,.101*k,.041*k],[0,.112*k,.066*k],.029*k,trim,M.CHROME,.032*k,10)
 p.pipe([0,.112*k,.066*k],[0,.113*k,.068*k],.025*k,c,M.GLAZE,.026*k,9)
 for(let end of [[.013,.121,.066],[-.011,.127,.064]])p.pipe([0,.113*k,.069*k],end.map(v=>v*k),.002*k,milk,M.PLA,.0018*k,4)
 for(let h of [.058,.068,.149])p.box(0,h*k,.057*k,.027*k,.003*k,.004*k,bronze,M.METAL)
}
export function jewelry(p,l,w,d,[wood,trim,cover,kind=0,top=.829]){
 rounded(p,.038,.126,w-.093,d-.12,.068,trim,M.METAL,5)
 rounded(p,.154,top-.174,w-.028,d-.052,.071,wood,M.MAPLE,5)
 p.box(0,top-.01,0,w,.044,d,trim,M.METAL)
 p.box(0,top+.033,0,w-.036,.044,d-.036,cover,M.FABRIC)
 const h=.404,n=max(1,ceil(w/.436))
 for(let s of sides){
  const f=p.sub(0,0,s<0?pi:0)
  glass(f,0,w,top,top+h,d*.5,.294)
  glass(f.sub(0,0,pi*.5),0,d,top,top+h,w*.5,.278)
  f.box(0,top+h,d*.5,w,.019,.022,trim,M.METAL)
  f.box(-w*.5,top+.5*h,d*.5,.019,h,.022,trim,M.METAL)
  f.box(0,top+h-.021,d*.434,w-.036,.011,.015,glow,M.GLOW)
  if(l)f.box(0,top-.161,d*.5-.028,w-.086,.007,.009,trim,M.METAL)
 }
 p.flat(0,top+h,0,w,d,0x3f0000,78,[0,0,1,1])
 for(let j=0;j<n;j++){
  let q=p.sub(w*((j+.5)/n-.5),0,0,top+.059)
  if(!l){q.box(0,.088,0,.129,.178,.117,trim);continue}
  if(kind===0&&j%3!==1){
   necklace(q.sub(0,-.061,.169*sin(j*7)),j%2?paper:0x79474a,l,1.093)
   necklace(q.sub(0,.166,-.214),bone,l,.636)
  }else if(kind===2){
   q.box(0,.042,0,.214,.082,d*.492,0x9b2924,M.FABRIC)
   q.pole(0,0,.085,.041,.061,trim,M.CHROME,.063,8)
   q.ball(.038,.133,.031,.025,chrome,M.CHROME)
  }else{
   for(let i=0;i<2;i++){
    let t=q.sub((i-.5)*.131,(i-.5)*.311,(j%3-1)*.213)
    t.box(0,.028,0,.164,.052,.177,tint(cover,.874),M.FABRIC)
    wrist(t.sub(0,0,0,.055),l,(i+j)%2?0x224238:0x253349,i?chrome:gold,1.331)
   }
  }
 }
}
export function dial(q,r,trim=gold,face=milk,hands=black){
 q.pipe([0,0,-.097],[0,0,0],r,trim,M.CHROME,r,24)
 q.pipe([0,0,.001],[0,0,.014],r*.896,face,M.MATTE,r*.886,28)
 for(let j=0;j<12;j++){
  let a=j*pi/6
  q.beam([sin(a)*r*.657,cos(a)*r*.657,.022],[sin(a)*r*.793,cos(a)*r*.793,.022],j%3?.013:.023,.016,hands,M.METAL)
 }
 q.beam([0,0,.031],[r*.584,r*.346,.031],.018,.018,hands,M.METAL)
 q.beam([0,0,.039],[-r*.4,r*.343,.039],.029,.019,hands,M.METAL)
 q.ball(0,0,.039,.024,trim,M.CHROME)
}
export function flowerLight(q,l,h,n=3){
 q.pole(0,0,h-.047,.046,.257,gold,M.CHROME,.237,15)
 q.pole(0,0,2.402,h-2.353,.029,gold,M.CHROME,.029,7)
 const petals=l?14:7
 for(let j=0;j<n;j++){
  const w=.76-j*.18,y=2.916-j*.261
  q.pole(0,0,y,.033,w,gold,M.CHROME,w,l?26:13)
  for(let i=0;i<petals;i++){
   let p=q.sub(0,0,i*TAU/petals+j*.074)
   p.pipe([w,y,0],[w+.135,y+.094,0],.012,gold,M.METAL,.013,5)
   p.ball(w+.128,y+.132,0,.059,glow,M.GLOW,.126,.059,6)
   if(l===2){
    p.pole(w,0,y-.197,.203,.006,brass,M.METAL,.006,4)
    p.pole(w,0,y-.253,.137,.007,chrome,M.CHROME,.057,6)
    p.pole(w,0,y-.116,.051,.057,glow,M.GLOW,.017,6)
   }
  }
 }
}
