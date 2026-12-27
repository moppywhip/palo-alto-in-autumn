// Suite 116, along Coastal Oak. The painted letters sit above the first
// eave. A second, much steeper plane of clay tile hides most of the vault.
import {pi,M,abs,round,rng,tint} from './palette.js'
import {glazing} from './display.js'
import {village,arcadeGrade} from './villagePlan.js'
import {sign,pic,textFit} from './atlas.js'
import {cart} from './marketPorch.js'
import {hoop} from './props.js'
const silver=0xbab9b4,white=0xfffcf4,red=0xb62323,milk=0xe4dac9,trim=0x463a2e,
 walnut=0x926d4c,metal=0x655d52,gray=0x857663,coal=0x392d28
function logo(){
 return pic('village 116 pharmacy',482,61,(c,w,h)=>{
  textFit(c,'CVS',84,31,153,60,'Sans',800,'#ffffff',-3)
  textFit(c,'/pharmacy',318,32,318,54,'Sans',580,'#ffffff',-4)
 })
}
export function upperStore(q,l){
 const f=q.sub(176.341,0,pi/2)
 const a=31.49,b=66.867,x=(a+b)/2,w=b-a
 f.box(x,4.885,-.083,w,1.871,.222,0x987754,M.PLANK)
 f.box(x,5.688,.36,w+.151,.156,.812,0x513b2e,M.PLANK)
 f.box(x,5.539,.638,w+.038,.203,.191,trim,M.PLANK)
 f.box(x,4.147,.022,w,.155,.158,metal,M.METAL)
 if(l){
  const n=round(w/.233),r=rng(5143)
  for(let j=0;j<n;j++){
   let X=a+(j+.5)*w/n
   f.box(X,4.911,.044,w/n-.007,1.438,.043,tint(0x98795b,r.b(.84,1.098)),M.PLANK,13)
   if(!(j%4)){
    f.box(X,5.55,.424,.108,.216,.89,0x5c4734,M.PLANK)
    f.beam([X,5.226,.093],[X,5.584,.707],.074,.081,0x624432,M.PLANK)
    f.box(X,5.55,.877,.087,.161,.018,walnut,M.PLANK)
   }
  }
  for(let i=0;i<6;i++){
   const X=39.306+i*.932
   f.pipe([X,4.778,.036],[X,4.778,.148],.02,coal,M.METAL)
  }
 }
 f.front(41.662,4.776,.136,5.748,.792,coal,M.SIGN,logo())
 f.front(41.634,4.812,.198,5.748,.792,white,M.LIT,logo())
}
function slidingPair(f,l){
 f.box(0,2.298,-.184,3.487,.225,.395,metal,M.METAL)
 f.box(0,2.193,.003,3.446,.089,.162,silver,M.METAL)
 f.box(0,.024,-.19,3.417,.052,.698,0xbebab4,M.METAL)
 f.box(0,.017,.517,3.521,.027,.95,0x635648,M.FABRIC)
 for(let j=-2;j<=2;j++)f.box(j*.694,.033,.547,.018,.005,.875,coal,M.FABRIC)
 for(let s of [-1,1]){
  const x=s*1.208
  glazing(f,x,.844,.089,2.154,1,silver,l,-.146,0,.061,.266)
  glazing(f,s*.393,.771,.082,2.155,1,silver,l,-.289,0,.048,.219)
  f.box(s*1.699,1.206,-.131,.118,2.414,.586,gray,M.METAL)
  for(let [X,Z] of [[x,-.086],[s*.393,-.219]]){
   f.box(X,.167,Z,.773,.171,.046,silver,M.METAL)
   f.box(X,1.104,Z,.774,.037,.026,silver,M.METAL)
   if(l===2){
    f.disk(X,1.508,Z,.068,.068,0xe6cb50,M.MATTE,12)
    sign(f,X,1.509,Z+.006,.118,.031,'SLIDING',coal,'Narrow',764)
    for(let j=0;j<3;j++)f.box(X,1.059-.231*j,Z,.776,.012,.006,white,M.MATTE)
   }
  }
  if(l){
   f.front(x,1.699,-.074,.33,.449,milk)
   f.front(x,1.892,-.066,.33,.066,red)
   sign(f,x,1.891,-.059,.311,.046,'STORE HOURS',white,'Narrow',672)
   for(let i=0;i<8;i++)f.front(x,1.787-.036*i,-.062,.177+.073*(i%2),.008,metal)
  }
 }
 f.box(0,2.278,.011,.238,.082,.096,coal,M.METAL)
 sign(f,0,2.302,.07,.472,.136,'116',white,'Sans',699,4)
}
function notices(f,w,l,r){
 f.box(0,1.225,.011,w,2.493,.115,0xbba98e,M.STUCCO)
 f.box(0,.143,.067,w,.281,.166,gray,M.CONCRETE)
 if(!l)return
 for(let j of [-1,1]){
  let x=j*w*.214
  f.box(x,1.287,.098,w*.423,1.829,.114,0x9f5736,M.PLANK)
  f.front(x,1.288,.157,w*.356,1.608,0xebdcc4,M.FABRIC)
  for(let i of [0,1]){
   let y=.932+i*.739
   f.front(x,y,.165,w*.328,.676,r.pick([0x958f75,0x9cb2b2,0xb08d89,0xb5a17a]))
   f.front(x,y,.17,w*.289,.637,0xeee2cf,M.SIGN,photoCard(i+(j>0?2:0)))
  }
  f.box(x,1.31,.181,w*.392,.087,.063,0x955430,M.PLANK)
  f.box(x-j*w*.149,1.081,.214,.033,.354,.043,metal,M.CHROME)
 }
}
export function pharmacyFront(f,v,l){
 const x=v.entry*v.w,w=v.w,left=x-1.749,right=x+1.749,r=rng(8917)
 slidingPair(f.sub(x,0),l)
 // The two tall timber cases nearest the entrance are backed with paper.
 // The outermost windows have a low kickplate and the bands above the glass.
 for(let [a,b] of [[-w*.5+.124,left-4.547],[right+3.612,w*.5-.118]]){
  const X=(a+b)/2,W=b-a,n=round(W/1.519)
  f.box(X,.351,-.028,W,.731,.211,0x736755,M.PLANK)
  f.box(X,.671,.042,W,.112,.214,metal,M.METAL)
  glazing(f,X,W-.087,.712,2.389,n,trim,l,-.039,2.077,.089,.479)
  if(l){
   f.front(X,2.259,-.096,W-.108,.267,0xece2cf,M.MATTE)
   for(let i=0;i<n;i++){
    let s=a+(i+.5)*W/n
    if(i%2===1){
     f.front(s,1.443,-.144,W/n*.69,.956,0xf4ebde,M.MATTE)
     f.front(s,1.657,-.14,W/n*.69,.529,i%3===1?0x518785:red)
     sign(f,s,1.711,-.136,W/n*.619,.183,i%3===1?'photo':'CVS',white,'Sans',800,-3)
     for(let j of [0,1,2])f.front(s,1.305-j*.079,-.137,.66-.036*j,.019,metal)
    }
   }
  }
 }
 notices(f.sub(left-2.274,0),4.547,l,r)
 notices(f.sub(right+1.806,0),3.612,l,r)
}
const bikeSpots=[[46.449,4.602,.033,0x2b4848],[48.752,4.637,-.126,0x746b58],[51.179,4.67,.064,0]]
function outFront(b,_,l){
 const f=village(b,arcadeGrade).sub(171.56,0,pi/2)
 for(let [x,d,a,k] of bikeSpots)hoop(f.sub(x,d,a),l,k)
 for(let i=0;i<5;i++)cart(f.sub(38.549-i*.269,.597),l,i>0)
 for(let x of [40.741,44.693]){
  f.pole(x,5.162,.006,1.993,.026,silver,M.METAL,.031,6)
  let q=f.sub(x,5.162,.426)
  q.box(0,1.781,0,.319,.481,.068,silver,M.METAL)
  q.front(0,1.782,.038,.296,.461,0x245b83,M.MATTE)
  sign(q,0,1.942,.044,.266,.058,'RESERVED',white,'Narrow',683)
  q.front(0,1.569,.043,.275,.047,white)
  let p=q.sub(-.036,.048,0,1.817)
  p.disk(0,.026,0,.023,.023,white,M.MATTE,9)
  p.ring(0,-.085,0,.059,.059,.015,white,M.MATTE,16,.349,4.391)
  for(let [a,b] of [[[0,-.006,0],[.015,-.084,0]],[[0,-.084,0],[.078,-.084,0]],[[.067,-.084,0],[.098,-.14,0]]])p.pipe(a,b,.011,white,M.MATTE,.011,5)
 }
}
export function pharmacySetup(world,insert){
 const f=village(null).sub(171.56,0,pi/2),g=world.nav,p=f.sub(44.247,2.144)
 insert(p.x,p.z,outFront,0,10.27)
 for(let [x,z,a,k] of bikeSpots)g.rect(f.sub(x,z,a),0,.042,k?1.779:.691,k?.499:.093,.037)
 g.rect(f,37.987,.594,2.147,.586,.082)
 for(let x of [40.741,44.693])g.post(f,x,5.162,.081)
}

function photoCard(k){
 // Two dappled engravings on each of the paired window frames.
 return pic('tc window etching '+k,272,164,(c,w,h)=>{
  const r=rng(34+k)
  c.fillStyle=['#b0bbb5','#c3bfb4','#beb6a9','#bec6c4'][k];c.fillRect(0,0,w,h)
  c.strokeStyle='#677065';c.lineWidth=1.9
  for(let t=0;t<2;t++){
   let y=t*32+82
   c.fillStyle=t?'#87937d':'#98a596'
   c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=293;x+=7)c.lineTo(x,y+8*Math.sin(x/42+k+t*9)+r.b(-2,2))
   c.lineTo(w,h);c.fill()
  }
  for(let x=-18;x<292;x+=30){
   const u=x+r.b(-9,9),y=r.b(36,104)
   c.beginPath();c.moveTo(u,143);c.lineTo(x,y);c.stroke()
   for(let i=0;i<34;i++){
    c.fillStyle=r.pick(['#877d62','#76806a','#646e62','#a08e6f','#64776a'])
    c.beginPath();c.arc(x+r.b(-19,19),y+r.b(-29,9),r.b(1,9),0,2*pi);c.fill()
   }
  }
  c.fillStyle='#c7b9a1';c.fillRect(0,142,w,22)
  c.strokeStyle='#d6cebd';c.lineWidth=.76
  for(let j=0;j<32;j++){c.beginPath();c.moveTo(j*8.5,0);c.lineTo(j*8.5+r.b(-4,4),164);c.stroke()}
 })
}
const cartons=[0xf5f2e9,0xe5e0cc,0xf4ede4,0xdfebe7,0xefe3ca,0xeee8dc]
const accents=[0xc84439,0x2c7771,0x366798,0x745792,0xe18941,0x5b895c]
function shelf(q,l,order,r){
 const W=1.588
 q.box(0,.916,0,W,1.826,.122,milk,M.METAL)
 for(let j=0;j<5;j++){
  const h=.145+j*.314
  q.box(0,h,.187,W,.057,.471,white,M.METAL,31)
  q.front(0,h-.007,.425,W-.014,.059,0x978e7e)
  const n=9+order%5,slip=W/n
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*slip,c=cartons[(j+Math.floor(i/4))%6],accent=accents[(j+order+Math.floor(i/3))%6]
   const w=slip-.019,H=.179+(j%2===0?.049:0)+.013*(i%2)
   if((j+order)%3===0&&l===2){
    q.pole(x,.318,h+.027,H,.047,c,M.MATTE,.044,8)
    q.pole(x,.318,h+.024+H,.033,.04,accent,M.MATTE,.041,8)
   }else q.box(x,h+.03+H*.5,.306,w,H,.136,c,M.MATTE,29)
   q.front(x,h+H*.612,.377,w*.908,.063,accent)
   if(l===2){
    q.front(x,h+H*.616,.381,w*.621,.009,white)
    if(i%2===0)q.front(x,h-.012,.43,.077,.042,j%2===0?0xffdb7b:white)
   }
  }
 }
}
const departments=['beauty','hair care','personal care','photo','grocery','skin care','household','snacks']
export function pharmacyGoods(f,v,l){
 const x=v.entry*v.w,r=rng(116)
 // Keep sight lines to the aisle open all the way from the doors.
 f.box(x,1.334,-3.285,3.638,2.67,.081,0xe2dfd8,M.STUCCO)
 f.front(x,1.402,-3.237,3.416,2.365,0xddd4bc,M.BLINDS,[0,0,1,1])
 f.box(x,2.083,-2.929,3.18,.326,.214,red,M.METAL)
 sign(f,x,2.078,-2.812,2.61,.253,'pharmacy',white,'Sans',748,0,true,true)
 for(let j of [-1,1])f.box(x+j*1.324,2.395,-2.968,.025,.466,.032,silver,M.METAL)
 const n=12,w=v.w/n
 for(let j=0;j<n;j++){
  let X=w*(j+.5-n/2)
  f.box(X,2.622,-1.32,1.429,.035,.277,0xffefdc,M.GLOW)
  if(!l||abs(X-x)<2.067)continue
  const Q=f.sub(X,-2.648)
  shelf(Q,l,j,r)
  Q.box(0,1.858,.163,1.569,.242,.318,j%2?red:0x686358,M.METAL)
  sign(Q,0,1.862,.334,1.35,.166,departments[j%8],white,'Sans',642,1)
  if(abs(X-x)>5.491&&j%2){
   const aisle=f.sub(X,-1.051,pi*.38)
   shelf(aisle,l,j+2,r)
  }
 }
 for(let j of [-1,1]){
  const q=f.sub(x+j*1.989,-1.011)
  q.box(0,.498,0,.789,.996,.883,gray,M.METAL)
  q.box(0,1.046,0,.827,.096,.887,silver,M.METAL)
  q.box(0,1.307,0,.362,.41,.132,coal,M.METAL)
  q.front(0,1.307,.072,.293,.33,0x677e89,M.GLOW)
  q.front(0,.589,.455,.56,.215,red)
  sign(q,0,.592,.461,.418,.139,'CVS',white,'Sans',786)
 }
}
