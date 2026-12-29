// Objects common to the juice, coffee and bakery counters. No menu
// prices or ordering actions are attached to the wall boards.
import {M,pi,rng,tint,TAU,cos,sin} from '../palette.js'
import {tablet} from '../display.js'
import {sign} from '../atlas.js'
import {bottle} from './merch.js'
import {glow,black,brass,chrome,milk} from './shopfront.js'
import {casework,globe} from './retail.js'
import {ring,leafPot} from './salon.js'
const fruit=[0x6f8837,0xb9894d,0x8d3642,0xe47331,0x928e2e,0xf2c86d],glass=0xcad0c2,cream=0xe8d9bb

export function cold(q,l,w,h,c=black,n=6,palette=fruit){
 q.box(0,h*.5,0,w,h,.613,c,M.METAL)
 if(!l)return
 const H=h-.389
 q.box(0,H*.5+.245,.265,w-.102,H,.161,0xf0e8cd,M.GLOW)
 for(let i=0;i<n;i++){
  const y=.243+i*H/n
  q.box(0,y,.427,w-.145,.028,.214,chrome,M.METAL)
  q.box(0,y+.016,.528,w-.158,.012,.033,glow,M.GLOW)
  let cols=Math.floor((w-.172)/.124)
  for(let j=0;j<cols;j++){
   const x=(j+.5-cols*.5)*(w-.173)/cols,c=palette[(i*2+(j>>2))%palette.length]
   if(l===2&&h>1.91){
    const p=q.sub(x,.438,0,y+.021)
    p.pole(0,0,.002,.173,.045,c,M.MATTE,.045,6)
    p.pole(0,0,.169,.034,.045,c,M.PLA,.021,6)
    p.pole(0,0,.193,.034,.024,0x403e38,M.MATTE,.024,5)
    p.front(0,.098,.041,.056,.082,cream,M.MATTE)
   }else q.box(x,y+H/n*.439,.423,.097,H/n*.733,.094,c,M.MATTE,29)
  }
 }
 const m=Math.max(1,Math.round(w/.836))
 for(let i=0;i<=m;i++)q.box(w*(i/m-.5)*.968,.245+H*.503,.539,.041,H+.043,.042,chrome,M.CHROME)
}
export function menu(q,l,w,h,c,ink,words,split=2){
 q.box(0,0,0,w,h,.071,tint(c,.68),M.METAL)
 q.box(0,0,.022,w-.03,h-.037,.061,c,M.MATTE,1)
 if(!l)return
 const R=rng(q.x+q.z),n=words.length,d=(w-.046)/n
 for(let i=0;i<n;i++){
  const u=d*(i+.5-n*.5)
  let p=q.sub(u,.061)
  if(i)p.box(-d*.5,0,0,.012,h-.137,.012,tint(ink,.81),M.MATTE)
  sign(p,0,h*.319,.008,d*.824,Math.min(.127,h*.177),words[i],ink,'Sans',719,2)
  if(l===2){
   let rows=Math.min(8,Math.floor(h/.124))
   for(let j=0;j<rows;j++){
    let y=h*(.145-.528*j/rows),W=R.b(.403,.597)*d
    p.box(W*.5-d*.383,y,.003,W,.014,.009,ink,M.MATTE,1)
    p.box(d*.297,y,.003,d*.128,.014,.009,ink,M.MATTE,1)
   }
  }
 }
}
export function prep(q,l,w,c,m,trim,back=chrome,h=.956){
 casework(q,w,h,.757,c,m,trim)
 if(l===2){
  let n=Math.round(w/.593)
  for(let i=0;i<n;i++){
   let x=w*(i+.5-n*.5)/n
   q.box(x,.467,-.377,w/n-.023,.633,.026,back,M.METAL)
   q.box(x,.714,-.423,w/n*.517,.041,.057,c,M.METAL)
  }
 }
}
export function kiosk(q,l,w,label,c=black,trim=chrome){
 q.box(0,.067,0,w*.734,.139,.353,trim,M.METAL)
 q.box(0,.588,0,w*.472,1.142,.181,c,M.METAL)
 q.box(0,1.322,0,w,1.184,.125,trim,M.METAL)
 q.box(0,1.326,.051,w-.042,1.056,.066,black,M.MATTE)
 q.box(0,1.414,.084,w-.097,.802,.014,0xf2eae1,M.GLOW)
 if(!l)return
 sign(q,0,1.733,.097,w*.751,.067,label,c,'Sans',643,4)
 for(let k=0;k<6;k++){
  let u=(k%2-.5)*(w-.108)*.471,y=1.541-.177*(k>>1)
  q.disk(u,y,.101,.059,.039,[0x9f5233,0xd98837,0xe2b557][k%3],M.PLA,7)
  q.box(u,y-.066,.098,w*.307,.008,.008,0x44372b,M.MATTE,1)
 }
 q.box(0,.967,.143,w*.455,.127,.117,0x575451,M.METAL)
}
export function takeout(q,l,c=milk,a=black,s=1,tall=true){
 q.pole(0,0,.001,.149*s,.037*s,c,M.MATTE,.049*s,l===2?10:6)
 q.pole(0,0,.148*s,.013*s,.052*s,a,M.MATTE,.053*s,8)
 if(l===2){
  q.pole(0,0,.164*s,.011*s,.048*s,a,M.MATTE,.045*s,9)
  q.disk(0,.094*s,.046*s,.027*s,.027*s,a,M.MATTE,7)
  if(tall)q.pipe([.012,.159*s,0],[.026,.251*s,0],.005,milk,M.MATTE,.005,5,false)
 }
}
export function mixer(q,l,k=0,c=black){
 q.box(0,.084,0,.226,.165,.229,c,M.METAL)
 q.box(0,.094,.11,.167,.061,.021,chrome,M.METAL)
 q.pole(0,0,.172,.236,.072,fruit[k%fruit.length],M.MATTE,.099,8)
 q.pole(0,0,.402,.031,.103,c,M.METAL,.101,8)
 if(l===2){
  ring(q,.097,.295,0,.064,chrome,M.CHROME,.011,7)
  q.disk(0,.089,.123,.018,.018,black,M.METAL,6)
 }
}
export function espresso(q,l,w=.679,metal=chrome){
 q.box(0,.068,0,w,.137,.443,black,M.METAL)
 q.box(0,.226,-.159,w,.279,.161,metal,M.METAL)
 q.box(0,.412,0,w,.174,.427,metal,M.METAL)
 if(l===2)for(let x of [-w*.211,0,w*.211]){
  q.pole(x,.12,.273,.065,.048,chrome,M.CHROME)
  q.pipe([x,.296,.141],[x-.064,.306,.299],.016,black,M.PLA)
  q.pole(x,.126,.138,.08,.036,milk,M.MATTE,.051,7)
  for(let i=0;i<3;i++)q.pole(x,.115,.499+.024*i,.059,.047,milk,M.MATTE,.041,7)
 }
}
export function mixing(q,l,w,h,metal=chrome,colors=fruit,n=2){
 q.box(0,h*.5,0,w,h,.844,metal,M.METAL)
 q.box(0,h-.097,.017,w-.039,.218,.784,chrome,M.METAL)
 if(!l)return
 const m=Math.round(w/.318)
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const x=(i+.5-m*.5)*(w-.092)/m,z=(j+.5-n*.5)*.718/n,c=colors[(i+j*3)%colors.length]
  q.box(x,h+.018,z,(w-.131)/m-.047,.035,.627/n,c,M.PLA,31)
  if(l===2)q.pipe([x-.083,h+.014,z-.042],[x+.042,h+.124,z-.128],.009,chrome,M.CHROME,.012,5)
 }
 for(let s of [-1,1])q.pipe([s*w*.457,h,.253],[s*w*.457,h+.417,.231],.022,metal,M.METAL)
 q.box(0,h+.377,.228,w,.063,.127,metal,M.METAL)
 q.box(0,h+.344,.228,w-.043,.018,.073,glow,M.GLOW)
 q.front(0,h+.165,.25,w-.033,.31,0xb4d4db,M.GLASS)
}
export function toast(q,l,drink,food){
 q.box(0,.012,0,.307,.021,.221,0xc4a277,M.MAPLE)
 q.box(.009,.023,0,.298,.009,.212,milk,M.MATTE)
 q.box(0,.047,0,.231,.041,.121,food,M.PLA)
 q.box(0,.077,0,.227,.026,.134,0x6e863b,M.PLA)
 q.box(0,.105,0,.232,.036,.117,0xdaa762,M.PLA)
 if(l===2)for(let i=0;i<7;i++)q.box(-.098+i*.032,.126,0,.009,.007,.101,0x895f35,M.PLA)
 takeout(q.sub(.204,.079),l,drink,black,1.14)
}
export const drinkDish=(p,l,k,guest)=>{if(l===2&&guest)toast(p.sub(0,0,.167,.776),l,0xf2b5c1,0x9e5c39)}
