// The public stair at 800. Each tread, its stringers, the rails, the
// walkable curve and the cut in the next floor share one radius table.
import {M,pi,sin,cos,smooth} from '../palette.js'
import {arc,footprint,point} from '../stanfordMall/axis.js'
import {galleries} from '../stanfordMall/storeys.js'
import {tread,fraction} from '../stanfordMall/flight.js'
import {rotunda,sweep,barnBase,pottery} from './sandPlan.js'
import {install} from './structures.js'

const ivory=0xebe5d8,white=0xf9efdc,ash=0xd5c9af,moss=0x988357,bronze=0x645039
const oak=0x735334,linen=0xede7dc,edge=0x899a89
const {width,turn:{start,radius:R,rest},run}=sweep
const end=start+run/R,inside=R-width*.5,outside=R+width*.5
const rise=barnBase[1]-barnBase[0],soffit=rise-.621
const stations=[0],going=(run-rest)/32
for(let j=1;j<=16;j++)stations.push(going*j)
for(let j=0;j<=5;j++)stations.push(going*16+rest*(j+1)/6)
for(let j=1;j<=16;j++)stations.push(going*(16+j)+rest)
const openingStart=start-.787
const cut=arc(0,0,outside,openingStart,end,52)
const mouth=cut.length-1
// Leave the stair opening in the balcony, then sweep the inner rail
// back into the round well on a diminishing radius.
for(let j=0;j<25;j++){
 const k=j/25,a=end+(2*pi+openingStart-end)*k
 const r=inside+(outside-inside)*smooth(.248,.943,k)
 cut.push([r*cos(a),r*sin(a)])
}
const skylight=arc(0,0,4.136,0,pi*2,48).slice(0,-1)
function polar(r,s,h){
 const a=start+s/R
 return [r*cos(a),h,r*sin(a)]
}
function glass(f,a,b,c,d){
 f.b.quad(f.p(...a),f.p(...b),f.p(...c),f.p(...d),0x350000,78,null,[0,0,1,1])
}
function steps(f,_,l){
 const v=(r,s,h)=>f.p(...polar(r,s,h))
 for(let i=1;i<stations.length;i++){
  const a=stations[i-1],b=stations[i]
  const A=fraction(sweep,a)*rise,B=fraction(sweep,b)*rise
  const top=(A+B)*.5
  const u=inside-.039,w=outside+.039
  f.b.quad(v(w,a,top),v(u,a,top),v(u,b,top),v(w,b,top),ivory,M.TRAVERTINE)
  const prev=i===1?0:(fraction(sweep,stations[i-2])*rise+A)*.5
  if(top>prev+.001){
   f.b.quad(v(w,a,prev),v(u,a,prev),v(u,a,top),v(w,a,top),ash,M.LIMESTONE)
   if(l)f.beam(polar(u,a,top-.006),polar(w,a,top-.006),.022,.027,white,M.LIMESTONE)
  }
  if(i===stations.length-1)
   f.b.quad(v(w,b,top),v(u,b,top),v(u,b,rise),v(w,b,rise),ash,M.LIMESTONE)
  f.b.quad(v(u,a,A-.46),v(w,a,A-.46),v(w,b,B-.46),v(u,b,B-.46),linen,M.STUCCO)
  for(let r of [inside,outside]){
   const e=r===inside?u:w
   const p=[v(e,a,A-.46),v(e,b,B-.46),v(e,b,top),v(e,a,top)]
   if(r===outside)p.reverse()
   f.b.quad(...p,white,M.STUCCO)
   f.pipe(polar(r,a,A+.997),polar(r,b,B+.997),.034,oak,M.MAPLE,.034,9,l!==2)
   if(!l)continue
   glass(f,polar(r,a,A+.084),polar(r,b,B+.084),polar(r,b,B+.946),polar(r,a,A+.946))
   for(let y of [.093,.928,.624])
    f.pipe(polar(r,a,A+y),polar(r,b,B+y),y===.624?.015:.01,y===.624?moss:edge,M.METAL,.013,6,false)
   if(i===1||i%3===0||i===17||i===23){
    f.pipe(polar(r,a,A-.14),polar(r,a,A+1),.024,bronze,M.METAL,.021,7)
    f.pipe(polar(r,a,A-.032),polar(r,a,A+.132),.038,moss,M.CHROME,.034,7)
   }
  }
 }
 for(let r of [inside,outside])f.pipe(polar(r,run,rise-.157),polar(r,run,rise+.98),.031,bronze,M.METAL,.036,8)
}
function fascia(f,p,h,y,c,guards,l){
 for(let i=0;i<p.length;i++){
  if(guards&&i===mouth)continue
  const [x,z]=p[i],[X,Z]=p[(i+1)%p.length]
  const a=s=>[x,s,z],b=s=>[X,s,Z]
  f.b.quad(f.p(...a(h)),f.p(...b(h)),f.p(...b(y)),f.p(...a(y)),c,M.STUCCO)
  if(!guards)continue
  f.pipe(a(y+.987),b(y+.987),.034,oak,M.MAPLE,.035,8,false)
  if(!l)continue
  f.pipe(a(y+.031),b(y+.031),.042,moss,M.METAL,.042,6,false)
  glass(f,a(y+.033),b(y+.033),b(y+.966),a(y+.966))
  if(i%4===0||i===mouth+1)f.pipe(a(y-.033),a(y+.99),.022,bronze,M.METAL,.021,7)
 }
}
function plates(f,_,l){
 const b=f.b,p=pottery.r.outline
 const prism=(ring,y,h,c,m,scale=0)=>{
  const edges=[p,footprint(f,ring)]
  b.poly(edges,h+f.y,c,m,1,scale)
  let i=b.ii,v=b.vi
  b.poly(edges,y+f.y,white,M.MATTE)
  for(;i<b.ii;i+=3){let j=b.i[i];b.i[i]=b.i[i+2];b.i[i+2]=j}
  for(;v<b.vi;v++)b.n[4*v+1]=-126
 }
 prism(cut,soffit,rise,0xd6b98a,M.STRIP_OAK,4.23)
 fascia(f,cut,soffit,rise,ivory,true,l)
 prism(skylight,10.059,10.873,0xb6ad9e,M.ROOF)
 fascia(f,skylight,10.059,10.903,ivory,false,l)
 // The ridge runs over the opening in both ceilings. Keep the pane
 // divisions at every distance and reserve the caps for the close view.
 for(let j=0;j<skylight.length;j++){
  const [x,z]=skylight[j],[X,Z]=skylight[(j+1)%skylight.length]
  const a=[x,10.899,z],b=[X,10.899,Z],u=[x*.123,12.125,z*.123],v=[X*.123,12.125,Z*.123]
  glass(f,b,a,u,v)
  f.pipe(a,b,.074,moss,M.METAL,.074,7,false)
  if(j%3===0)f.pipe(a,u,.04,bronze,M.METAL,.036,6)
  if(l)f.pipe([x*.58,11.491,z*.58],[X*.58,11.491,Z*.58],.023,moss,M.METAL,.023,6,false)
 }
 f.pole(0,0,12.065,.099,.543,moss,M.METAL,.467,16)
}
export function barnGallery(plan){
 const decks=galleries(plan,pottery.r,barnBase,[sweep])
 for(let [level,deck]of decks.entries())deck.nav.push(g=>{
  // Use the true arc on both collision layers, including the landing.
  for(let i=1;i<stations.length;i++)for(let offset of [-width/2,width/2])
   g.wall(...tread(sweep,stations[i-1],offset),...tread(sweep,stations[i],offset),.046)
  if(level){
   for(let i=0;i<cut.length;i++)if(i!==mouth)
    g.wall(...point(rotunda,...cut[i]),...point(rotunda,...cut[(i+1)%cut.length]),.048)
   const p=pottery.p
   for(let i=0;i<p.length;i++)
    g.wall(...point(pottery.q,...p[i]),...point(pottery.q,...p[(i+1)%p.length]),.228)
  }else g.wall(...tread(sweep,run,-width/2),...tread(sweep,run,width/2),.047)
 })
 install(plan,rotunda,plates,null,29.427)
 install(plan,rotunda,steps,null,4.7)
 return decks
}
