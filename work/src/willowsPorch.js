// Middlefield sidewalk sign, umbrellas, lunch tables and baskets.
import {M,pi,TAU,cos,sin,rng,abs,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {trolley} from './wholeFoodsShell.js'
import {pumpkin} from './wholeFoodsHarvest.js'
import {pots} from './garden.js'
import {breaks,shopSign,carts} from './willowsPlan.js'
const iron=0x253e36,sage=0x7ea34c,leaf=0x214635,cream=0xffedbd
const creamSign=0xf5dfaa
function wordmark(){
 return pic('Willows bent sign',832,209,(g,w,h)=>{
  textFit(g,'THE',152,27,144,42,'Serif',780,'#283124',2)
  textFit(g,'MARKET',615,172,323,46,'Serif',790,'#2a342b',5)
  const letters='WILLOWS'
  let x=116
  for(let j=0;j<letters.length;j++){
   const widths=[112,44,76,78,93,113,78]
   const a=x+widths[j]/2
   const s=(a-147)/581
   g.save();g.translate(a,99+26*Math.sin(2*pi*s-.19));g.rotate(.272*cos(2*pi*s-.19))
   g.scale(widths[j]/98,1)
   for(let [dx,dy,c] of [[-9,16,'#3f2d20'],[-8,11,'#723622'],[-5,8,'#be5021'],[0,0,'#e5b344'],[0,-3,'#29462c']]){
    textFit(g,letters[j],dx,dy,dy===-3?104:109,dy===-3?80:84,'Sans',900,c)
   }
   g.restore()
   x+=widths[j]
  }
 })
}
function arrowSign(s,l,reverse){
 const D=reverse?-1:1
 const pt=(x,y,d=.127)=>s.p(x*D,y,d)
 const quad=(x,y,w,h,c,z)=>s.front(x*D,y,z,w,h,c,M.METAL)
 const chevron=(d,w,y,h,t,c)=>{
  s.b.quad(pt(-w,y-h,d),pt(w,y-h,d),pt(w+t,y+h,d),pt(-w-t,y+h,d),c,M.METAL)
 }
 chevron(.097,1.79,3.608,.533,.196,0xc86333)
 chevron(.109,1.772,3.608,.502,.176,creamSign)
 sign(s,0,3.62,.132,3.49,.885,wordmark())
 quad(-.173,4.326,2.723,.448,0x385839,.142)
 quad(-.154,4.326,2.704,.397,sage,.154)
 for(let i=0;i<2;i++)s.b.tri(pt(1.127+i*.021,3.946+i*.04,.146+i*.012),pt(1.657-i*.038,4.326,.146+i*.012),
   pt(1.127+i*.021,4.706-i*.04,.146+i*.012),i?sage:leaf,M.METAL)
 s.disk(0,4.568,.168,.737,.737,0x6f9244,M.METAL,38)
 s.disk(0,4.568,.174,.692,.695,leaf,M.METAL,38)
 const q=pic('Willows shop local',251,246,(g,w,h)=>{
  g.translate(123,123);g.rotate(-.231)
  textFit(g,'Shop',-8,-36,133,61,'Script',680,'#fff4cf',2,true)
  textFit(g,'Local',3,35,149,59,'Script',620,'#fff4cf',2,true)
 })
 sign(s,.005,4.592,.184,1.267,1.241,q)
 sign(s,0,1.142,.145,.224,.27,'60',iron,'Serif',900)
 if(!l)return
 const rivet=(x,y,z,r=.017)=>s.ball(x,y,z,r,0x313932,M.IRON,r,r*.866,5)
 for(let j=-10;j<=10;j++)if(abs(j)>5)for(let y of [4.215,4.401])rivet(j*.128,y,.169)
 for(let j=0;j<16;j++){
  let a=j*TAU/16
  rivet(.711*cos(a),4.568+.71*sin(a),.193,.016)
 }
 for(let x of [-1.668,1.668])rivet(x,3.236,.117,.033)
 s.box(0,5.267,0,.055,.161,.041,leaf,M.IRON)
}
function roadside(f,l){
 const q=f.sub(...shopSign,-pi*.5+.089)
 q.box(0,1.533,0,.303,2.963,.271,0x70904c,M.METAL)
 q.box(0,.255,0,.427,.231,.436,0xb5b2a3,M.CONCRETE)
 for(let x of [-.113,.113])q.box(x,1.581,.116,.019,2.852,.046,0x51723c,M.METAL)
 q.box(0,3.61,0,3.568,1.04,.191,creamSign,M.METAL)
 q.box(0,4.279,0,2.79,.392,.177,sage,M.METAL)
 q.pipe([0,4.572,-.167],[0,4.572,.167],.721,leaf,M.METAL,.721,36,false)
 arrowSign(q,l,false);arrowSign(q.sub(0,0,pi),l,true)
}
function lunch(q,l,i){
 const wood=0x945037,r=rng(66.407+i)
 q.pole(0,0,0,2.783,.027,iron,M.METAL)
 q.pole(0,0,.012,.037,.228,iron,M.IRON)
 q.pole(0,0,.695,.054,.523,wood,M.PLANK,.524,18)
 q.pole(0,0,.655,.038,.494,iron,M.METAL,.502,18)
 q.pole(0,0,2.671,.179,.046,wood,M.PLANK,.037,8)
 const R=1.184+(i%3)*.047
 const point=(j,k,y)=>q.p(k*R*cos(j*pi/4),y,k*R*sin(j*pi/4))
 for(let j=0;j<8;j++){
  const c=tint(j%2?0xc14c43:0xeee0bf,r.b(.953,1.037))
  const A=point(j,.214,2.716),B=point(j+1,.214,2.716)
  const C=point(j+1,1,2.307),D=point(j,1,2.307),V=point(j+.5,.889,2.32)
  q.b.tri(A,B,q.p(0,2.782,0),c,M.FABRIC)
  q.b.tri(D,A,V,c,M.FABRIC);q.b.tri(B,C,V,c,M.FABRIC)
  q.b.tri(A,B,V,c,M.FABRIC)
  if(l){
   const v=point(j+.5,.889,2.169)
   q.b.quad(D,V,v,point(j,1,2.203),c,M.FABRIC)
   q.b.quad(C,V,v,point(j+1,1,2.203),c,M.FABRIC)
   q.b.tube(D,q.p(0,2.727,0),.012,.016,iron,M.METAL,5)
   q.pipe([.4*cos(j*pi/4),2.539,.4*sin(j*pi/4)],[0,2.266,0],.012,iron,M.IRON)
  }
 }
 for(let s of [-1,1]){
  const a=q.sub(s*.894,0,s*pi*.5)
  a.box(0,.42,0,.44,.046,.423,iron,M.IRON)
  for(let u of [-1,1])for(let v of [-1,1])a.pipe([.224*u,.014,.221*v],[.184*u,v<0?.839:.424,.187*v],.016,iron,M.METAL)
  a.box(0,.737,-.19,.427,.148,.034,iron,M.METAL)
  if(l){
   for(let j=0;j<6;j++)a.box(0,.458,.067*j-.167,.461,.025,.057,wood,M.PLANK)
   for(let j of [-1,1])a.box(0,.749+j*.045,-.161,.419,.068,.027,wood,M.PLANK)
   if(i!==3&&!(i===4&&s===1||i===1&&s<0)){
    q.pole(s*.226,.153,.754,.128,.032,0xf9eed5,M.MATTE,.044)
    q.pole(s*.226,.153,.883,.013,.047,leaf,M.MATTE)
    q.box(s*.254,.76,-.072,.265,.011,.187,0xe7cc99,M.MATTE)
    q.ball(s*.248,.797,-.071,.102,0xd7994c,M.STUCCO,.037,.061)
   }
  }
 }
}

// Portable barbecue behind the sign. The small stack and hatch hardware
// are picked out separately because you can walk up to the wagon.
function smokehouse(f,l){
 const q=f.sub(13.357,-2.948,-pi*.5,.143)
 const rust=0x713e27,fire=0x392f29,coal=0x271f1c
 q.box(0,.389,0,6.544,.118,1.286,coal,M.IRON)
 q.box(0,.776,0,6.411,.739,1.255,fire,M.METAL)
 for(let s of [-1,1]){
  q.box(3.081*s,.238,0,.105,.444,1.184,fire,M.IRON)
  q.box(0,.119,s*.508,6.304,.093,.101,rust,M.IRON)
  q.box(0,1.166,s*.553,6.484,.115,.193,coal,M.IRON)
  for(let x of [-2.214,2.214]){
   q.pipe([x,.318,s*.532],[x,.318,s*.733],.326,coal,M.VINYL,.326,14)
   q.pipe([x,.318,s*.697],[x,.318,s*.749],.146,rust,M.METAL,.179,10)
  }
 }
 for(let i=0;i<3;i++){
  const x=2.095*(i-1)
  q.pipe([x-1.041,1.169,0],[x+1.041,1.169,0],.561,rust,M.IRON,.561,16)
  for(let s of [-1,1]){
   q.pipe([x-.874,1.407,.53*s],[x+.874,1.407,.53*s],.029,coal,M.IRON)
   for(let r of [-1,1])q.pipe([x+.818*r,1.379,.343*s],[x+.818*r,1.407,.541*s],.022,coal,M.IRON)
  }
  if(!l)continue
  q.pole(x-.893,-.335,1.405,.726,.117,coal,M.IRON,.112,9)
  q.pole(x-.893,-.335,2.092,.073,.171,rust,M.METAL,.137)
  q.disk(x+.481,1.54,.457,.067,.068,cream,M.METAL,10)
  for(let j=-7;j<=7;j++)q.box(x+.123*j,.801,.633,.021,.498,.021,coal,M.METAL)
 }
}
export function porch(f,l){
 roadside(f,l);smokehouse(f,l)
 const r=rng(227)
 for(let [i,x] of breaks.entries())lunch(f.sub(x,1.664,0,.166),l,i)
 for(let [x,z,a] of carts)trolley(f.sub(x,z,a,.166),l,true)
 for(let [i,x] of [-9.704,-2.069,2.11,9.843].entries())pots(f,x,.476,r,l,i===0||i===3?1.19:.967,r.pick([0xffc54e,0xf98135,0xefddd5]),.166)
 for(let x of [-9.991,-5.931,6.036,10.064]){
  f.pole(x,3.085,.162,.906,.071,0xfbd26d,M.METAL)
  f.pole(x,3.085,.906,.074,.073,cream,M.METAL)
 }
 for(let s of [-1,1]){
  const q=f.sub(s*4.116,-.555,0,.166)
  q.box(0,.224,0,1.865,.426,.666,leaf,M.PLANK)
  q.box(0,.467,0,1.947,.089,.688,0xb97841,M.PLANK)
  for(let i=-2;i<=2;i++)q.box(i*.431,.531,.017,.042,.207,.69,0xbd8759,M.PLANK)
  for(let i of [-1,1])for(let j=0;j<3;j++)q.box(0,.158+j*.191,i*.343,1.989,.117,.04,0xb67e55,M.PLANK)
  q.box(0,.362,.375,1.162,.194,.033,leaf,M.PLANK)
  sign(q,0,.359,.399,1.035,.124,'PUMPKINS',cream,'Narrow',719,3)
  if(!l)continue
  for(let i=-3;i<=3;i++)for(let j of [-1,1])pumpkin(q,i*.261,.574,.152*j,r.b(.108,.151),r.pick([0xdf6926,0xe98c2b,0xc15313,0xe9c97c]),1,r)
  for(let i=-2;i<=2;i++)pumpkin(q,i*.277+.091,r.b(.713,.761),0,.147,r.pick([0xe67126,0xc95111]),l,r)
 }
}
