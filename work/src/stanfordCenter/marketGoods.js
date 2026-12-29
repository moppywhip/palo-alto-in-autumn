// Small-format goods for the two grocers in Street Market Plaza.
import {M,pi,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {sides} from './promenade.js'
const metal=0x9b9a8b,ebony=0x292824,paper=0xf6ead0,red=0xbc2921,sage=0x3f4e26,brown=0x693516
const packing=[0xd6ad5f,0x93352c,0xbfddc4,0xcc8252,0xeddca1,0xe5cfb6,0x7d8f45,0xf1e0d0]
const caps=[0x2b2a26,0xccbb90,0xd55234,0xe1aa6b,0x336042]
export function bottle(q,l,kind,seed){
 const c=[sage,0x593726,0xa62413,0xbd7c25,0xa65638,0xb69c27,0x433c24][kind]
 const r=kind===0?.042:.039,r1=r*.466
 const h=[.212,.174,.174,.169,.172,.146,.159][kind]
 q.pole(0,0,0,h,r,c,M.GLAZE,r,l===2?8:5)
 q.pole(0,0,h,.042,r,c,M.GLAZE,r1,6)
 q.pole(0,0,h+.042,.062,r1,c,M.GLAZE,r1,6)
 if(!l)return
 q.pole(0,0,h+.094,.023,.023,caps[seed%5],M.METAL,.024,6)
 q.pole(0,0,h*.218,h*.467,r+.0027,packing[seed%8],M.MATTE,r+.003,7)
 if(l===2)q.front(0,h*.43,r+.006,.044,.009,ebony)
}
function driedBag(f,l,seed){
 const c=packing[seed%8]
 f.box(0,.093,0,.124,.178,.079,c,M.MATTE)
 f.box(0,.196,-.006,.137,.028,.033,c,M.MATTE)
 f.front(0,.073,.041,.085,.094,seed%3?brown:0xc8a973,M.GLAZE)
 f.front(0,.137,.042,.11,.046,paper)
 f.disk(0,.141,.046,.024,.018,seed%3?red:sage,M.MATTE,7)
}
export function dryGoods(f,l,w,d,[k,c,n=4]){
 const pitch=.388,base=.215,H=n*pitch+base
 f.box(0,H*.5,-d*.443,w,H,d*.104,0x58432a,M.MAPLE)
 f.box(0,.104,0,w,.204,d,c,M.MAPLE)
 for(let i of sides)f.box(i*(w*.5-.029),H*.5,0,.056,H,d,c,M.MAPLE)
 const R=rng(9321+k+w)
 for(let j=0;j<=n;j++){
  const y=base+j*pitch
  f.box(0,y,0,w,.043,d,c,M.MAPLE)
  f.box(0,y-.022,d*.5,w,.027,.019,0xe1c895,M.METAL)
  if(j===n)continue
  const bag=k===1||k===2&&j<2,bottles=k===0||k===3&&j<3
  const count=Math.max(2,Math.floor((w-.14)/(bag?.152:bottles?.116:.205)))
  if(!l){
   for(let i=0;i<4;i++)f.box((i-1.5)*w*.231,y+.152,.064,w*.221,.25,d*.565,packing[(k*6+i+j)%8])
   continue
  }
  for(let i=0;i<count;i++){
   const x=(i+.5-count*.5)*(w-.131)/count
   const seed=Math.floor(i/3)+j*3+k
   const a=f.sub(x,d*.273,R.b(-.082,.082),y+.023)
   if(bag)driedBag(a,l,seed)
   else if(bottles)bottle(a,l,k===0?0:1+seed%6,seed)
   else{
    a.box(0,.137,0,.16,.275,.125,packing[seed%8],M.MATTE)
    a.front(0,.159,.065,.142,.104,seed%2?paper:brown)
    a.front(0,.187,.067,.107,.013,seed%2?sage:paper)
   }
   if(i%3===0)f.front(x,y,d*.5+.014,.103,.036,paper)
  }
 }
}
// Brushed steel chiller. Lights and placards face the customer, with a
// second work surface on the staff side. The angled section at Schaub’s
// shares the same case profile as the straight runs.
export function chiller(f,l,w,d,[cut,names]){
 const h=1.352,ledge=.511
 f.box(0,.146,0,w-.143,.274,d-.114,ebony,M.METAL)
 f.box(0,.353,0,w,.371,d,metal,M.METAL)
 f.box(0,.852,-d*.445,w,.686,d*.095,metal,M.METAL)
 f.box(0,1.214,-d*.43,w,.056,.341,paper,M.TERRAZZO)
 f.box(0,.527,0,w,.053,d,0xc3c3b9,M.METAL)
 f.box(0,h,-.021,w,.034,d-.037,metal,M.METAL)
 f.box(0,h-.052,d*.279,w-.092,.036,.081,cut?0xffd6bf:0xffedce,M.GLOW)
 glass(f,0,w,ledge,h,d*.502,.173)
 for(let x of sides){
  glass(f.sub(x*w*.5,0,-x*pi/2),0,d,ledge,h,0,.19)
  f.box(x*(w*.5-.014),.936,d*.49,.026,.864,.043,metal,M.CHROME)
 }
 f.box(0,.329,d*.503,w,.049,.034,ebony,M.METAL)
 if(!l)return
 for(let k=0;k<5;k++)f.box(0,.158+k*.029,d*.51,w-.122,.012,.024,0x5d5147,M.METAL)
 const R=rng(888+cut*7)
 for(let j=0;j<2;j++){
  const y=.569+.316*j
  if(j)f.box(0,y-.017,-.044,w-.041,.032,d-.168,metal,M.METAL)
  const count=names.length
  for(let i=0;i<count;i++){
   const span=(w-.095)/count,t=f.sub((i+.5-count*.5)*span,0,0,y)
   t.box(0,.028,-.044,span-.026,.066,d-.187,cut?0x2b241f:0xdad4c7,M.METAL)
   const label=names[(i+j)%count]
   if(cut){
    const dark=label.includes('Fred'),fish=cut===2,shrimp=label==='Prawns'
    const c=dark?0x3b251f:label==='Salmon'?0xf9905b:fish?shrimp?0xe68962:0xf7e2bc:label==='Chicken'?0xf5bb93:label==='Sausages'?0xc96245:[0xb63831,0x982622,0xc34437,0xc07d65][(i+j)%4]
    const N=Math.max(2,Math.round(span/(dark?.27:shrimp?.147:fish?.311:.232)))
    for(let a=0;a<N;a++)for(let b=0;b<(l===2?3:1);b++){
     const p=t.sub((a+.5-N/2)*span/N+R.b(-.018,.018),.214-b*.261,R.b(-.44,.44))
     const color=tint(c,R.b(.831,1.113)),x=span/N*R.b(.375,.491),h=R.b(.038,.073)
     if(fish&&!shrimp){
      p.box(0,.097,0,.435*x+.073,.069,.233,color,M.MATTE)
      if(l===2)for(let k=0;k<4;k++)p.box(0,.133,.072-.054*k,.11,.006,.007,0xf5dec1,M.MATTE)
     }else if(label==='Sausages'){
      for(let s of sides)p.ball(.049*s,.096,0,.049,color,M.MATTE,.047,.154,7)
     }else{
      p.ball(0,.092,0,x,color,M.MATTE,h,.149,7)
      if(l===2&&!dark&&!fish){
       p.ball(-.026,.083+h,.012,.017,0xe6b097,M.MATTE,.014,.096,5)
       p.ball(.039,.067+h,-.015,.048,tint(color,1.162),M.MATTE,.036,.086,5)
      }
     }
    }
   }else{
    const c=[0x837940,0x422620,0x678731,0x948437,0xa13e24,0xd78639][(i+j)%6]
    t.box(0,.084,-.044,span-.067,.048,d-.249,c,M.GLAZE)
    if(l===2)for(let n=0;n<56;n++)t.ball(R.b(-.436,.436)*span,.109,R.b(-.381,.318),.027,tint(c,R.b(.827,1.13)),M.GLAZE,.022,.025,5)
   }
   t.box(0,.098,d*.414,.298,.109,.017,cut?paper:ebony,M.MATTE)
   sign(t,0,.105,d*.414+.014,.264,.042,label,cut?ebony:paper,'Georgia',634,1)
  }
 }
}
