// Clear bud vases on Ramona. Blown lip, shoulder, water and stems.
// Work in metres. Each open petal cups around the dry centre.
import {M,pi,TAU,cos,sin,tint,mix,rng,blend} from './palette.js'
import {lathe,surface} from './tableware.js'
import {glassWall} from './stemware.js'
const calyx=0x608033,leaf=0x426421
function blossom(f,l,c,daisy,r){
 const petals=daisy?15:10
 const layers=l===1?1:daisy?2:3
 for(let row=0;row<layers;row++){
  const count=petals-2*row
  for(let j=0;j<count;j++){
   const start=TAU*(j+r.b(-.09,.09))/count+row*3.469
   const reach=r.b(.922,1.146)*(daisy?.027:.021)*(1-row*.271)
   const curl=r.b(.91,1.079)*(.96+.449*row)
   const q=f.sub(0,0,start)
   const dye=tint(c,r.b(.89,1.108))
   surface(q,l===1?2:daisy?3:5,l===1?2:4,(s,v)=>{
    const t=2*s-1,a=.258+.714*sin(pi*(v*.804+.07))
    const x=reach*(v*(1-.157*t*t)+(daisy?.163:.019))
    const y=daisy?.01*v*(1.214-v)*curl+.0038*t*t*v+.00093*row:
      -.011+.019*v*curl+.0026*sin(13*s+.74*start)*v*v+.0029*t*t*v
    const z=t*a*(daisy?.0051:.0096)*(.65+.471*v)
    return [x,y,z,blend(dye,0xffdfcb,.217*v),.59+.398*v]
   },M.MATTE,false,true)
  }
 }
 f.ball(0,daisy?.002:.012,0,daisy?.0083:.0085,daisy?0xa66711:tint(c,1.187),M.MATTE,.006,.0077,8)
 if(daisy&&l===2)for(let j=0;j<12;j++){
  const a=TAU*j/12
  f.ball(.006*cos(a),.006,.006*sin(a),.00186,0xffcf40,M.MATTE,.0014,.00154,5)
 }
}
export function budVase(f,l,k){
 const n=l===2?18:9
 const lip=0x94a59d
 lathe(f,[[.005,.001],[.024,.003],[.03,.009],[.032,.021],[.032,.061],
  [.028,.071],[.018,.078],[.016,.091],[.017,.112],[.02,.116],[.019,.119],[.016,.12]],glassWall(2.36),78,n)
 f.pole(0,0,.003,.002,.026,lip,M.CHROME,.028,n,false)
 f.pole(0,0,.118,.0012,.0196,lip,M.CHROME,.019,n,false)
 f.pole(0,0,.054,.003,.03,0x99b6b1,M.GLAZE,.03,n)
 const daisy=k%3===0,r=rng(430+k)
 const colors=daisy?[0xf69b25,0xd45015,0xdf721c]:
  k%3===1?[0xf7ebcc,0xcf3133,0xeb7864,0xffe8de]:[0xfdc632,0xe64f8d,0xee5245,0xc84684,0xfae690]
 for(let i=0;i<colors.length;i++){
  const u=TAU*i/colors.length+r.b(-.25,.25)+k*2.211,v=f.sub(0,0,u)
  const x=r.b(.029,.048),y=(daisy?.129:.156)+r.b(.016,.039)+.023*sin(i*3.46+k)
  const root=[r.b(-.018,.018),.006,r.b(-.013,.013)]
  const a=[.004,.092,0],b=[.011,.118,0],c=[x*.74,mix(.119,y,.62),.002],d=[x,y,0]
  for(let [s,t]of [[root,a],[a,b],[b,c],[c,d]])v.pipe(s,t,.00137,leaf,M.MATTE,.00154,5)
  v.pole(x,0,y-.014,.014,.004,calyx,M.MATTE,.012,6)
  if(l===2){
   for(let j=0;j<2;j++){
    const q=v.sub(.011,0,j?-.365:2.745,.112+j*.009)
    surface(q,2,4,(s,t)=>[.034*t,.031*t-.022*t*t-.002*sin(s*pi),.016*(s-.5)*sin(t*pi),
     s===0?0x385d21:t<.5?leaf:calyx],M.MATTE,false,true)
   }
  }
  blossom(v.sub(x,0,r.b(-.912,.912),y),l,colors[i],daisy,r)
 }
}
