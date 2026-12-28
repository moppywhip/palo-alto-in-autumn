// Glass is written to the same depth-tested interface as a storefront,
// but the middle byte distinguishes turned glass from flat architectural
// glass and the high byte encodes its wall thickness in tenths of a mm.
// The opaque foot, lip and contents survive in mirrors and on the far
// side of a shop window, even though the buffer holds only one interface.
import {M} from './palette.js'
import {vessel} from './ceramic.js'
export const glassWall=(mm,rose=0)=>(Math.round(mm*10)<<16)|(77<<8)|rose
const lip=0xc7c3aa
export function goblet(q,l,liquid=0,H=.212){
 if(!l)return
 const k=H/.212,n=l===2?14:8
 const foot=q.sub(0,0,0,.001)
 foot.pole(0,0,0,.004,.038*k,glassWall(5.9),78,.035*k,n,true)
 foot.pole(0,0,.001,.003,.037*k,lip,M.CHROME,.038*k,n,false)
 foot.pole(0,0,.005,.018*k,.014*k,glassWall(6.6),78,.004*k,8,false)
 foot.pole(0,0,.005,.089*k,.0036*k,glassWall(7.4),78,.0037*k,7,false)
 const y=.091*k
 if(liquid){
  vessel(q,0,y+.004,0,.084*k,.068*k,.084*k,liquid,M.GLAZE,
   [[.247,0,.717],[.762,.192],[.94,.419],[1,.746],[.984,1],[.91,.971]],n)
 }
 if(l===2){
  // No triangle across the mouth. The changing derivative of the curve
  // gives the grazing reflection at the foot and the inflection at the lip.
  const profile=[[.102,0],[.543,.061],[.803,.154],[.956,.284],[1,.412],[.995,.574],[.917,.818],[.79,1]]
  vessel(q,0,y,0,.093*k,.119*k,.093*k,glassWall(1.17),78,profile,n,1,false)
 }else{
  q.pole(0,0,y,.046*k,.012*k,glassWall(1.4),78,.046*k,n,false)
  q.pole(0,0,y+.046*k,.073*k,.046*k,glassWall(1.3),78,.037*k,n,false)
 }
 q.pole(0,0,.209*k,.002*k,.0371*k,lip,M.CHROME,.0364*k,n,false)
}
export function rocks(q,l,h=.104,r=.037,R=.041,liquid=0){
 const n=l===2?12:8
 q.pole(0,0,.001,.009,r,glassWall(7.2),78,r+.001,n)
 q.pole(0,0,.002,.002,r,lip,M.CHROME,r,n,false)
 q.pole(0,0,.011,h-.012,r+.001,glassWall(2.1),78,R,n,false)
 q.pole(0,0,h-.002,.002,R,lip,M.CHROME,R,n,false)
 if(liquid)q.pole(0,0,.01,h*.68,r-.001,liquid,M.GLAZE,R-.003,n)
}
