import {atGalvez} from './galvezPlan.js'
// Small details with a pedestrian-scale point of view. The registration
// routine keeps separate geometry, ground contacts and clear walking space.
import {Frame,segment,up,unit,projectToSegment} from './mesh.js'
import {M,pi,TAU,cos,sin,atan2,floor,hypot,max,min,round,mix,clamp,abs,rng,tint,blend,coal,cream,gold,rail} from './palette.js'
import {seatRow} from './benches.js'
import {pic,sign,textFit} from './atlas.js'
import {lantern,bench,cafe,bin,hoop,cycle,iron,amber} from './props.js'
import {pots,bush,tuft,blooms,greens} from './garden.js'
import {protectedSite} from './junctions.js'
import {railZone,platformGrade} from './track.js'
import {passageAt} from './under.js'
import {patio,village} from './villagePlan.js'
const black=0x26322d,pole=0x899087,dark=0x21362f,alum=0xbcbcb2,tape=0xf1ebd6,silver=0xbabcc0,paint=0x0d4c40
const letters=0xfffae9
export function hydrant(f,l,variant){
 const atAlma=variant===9
 let yellow=atAlma?0xc25336:0xf3b122,edge=atAlma?0xde7e4b:0xffca31,steel=atAlma?0x8a4b3a:0xa68131
 f.pole(0,0,0,.662,.145,yellow,M.METAL,.138,l===2?15:8)
 for(let [y,w,k,c] of [[.036,.178,.069,steel],[.105,.16,.022,edge],[.614,.168,.049,steel],[.67,.164,.023,yellow]]){
  f.pole(0,0,y,k,w,c,M.METAL,w,13)
 }
 f.ball(0,.676,0,.149,edge,M.METAL,.126,.149,l===2?12:7)
 f.pole(0,0,.793,.052,.042,steel,M.METAL,.042,5)
 for(let a of [-1,0,1]){
  const q=f.sub(0,0,pi/2*a),w=a?.069:.105,h=a?.54:.391
  q.pipe([0,h,.051],[0,h,.206],w,yellow,M.METAL,w,10)
  q.pipe([0,h,.187],[0,h,.234],w+.017,steel,M.METAL,w+.014,10)
  q.pipe([0,h,.214],[0,h,.26],w+.003,edge,M.METAL,w*.72,10)
  q.pipe([0,h,.247],[0,h,.293],.032,steel,M.METAL,.031,5)
 }
 if(l===2){
  for(let j=0;j<8;j++)f.pole(.144*cos(j*pi/4),.144*sin(j*pi/4),.666,.026,.014,edge,M.METAL,.014,5)
  for(let j=0;j<11;j++){
   let u=j/10
   const p=t=>[.263*(1-t),.517-.193*t-.145*sin(t*pi),t*.267]
   f.pipe(p(u),p(u+.07),.011,steel,M.METAL,.008,4)
  }
 }
}
function drinking(f,l){
 let c=0x355a51
 f.pole(0,0,0,.123,.229,c,M.METAL,.198,10)
 f.pole(0,0,0,.969,.157,c,M.METAL,.157,12)
 f.pole(0,0,.952,.08,.176,silver,M.METAL,.189,14)
 for(let i=0;i<2;i++){
  let q=f.sub(0,0,i*pi),y=i?.709:.93
  q.box(.195,y-.089,0,.373,.087,.208,c,M.METAL)
  q.pole(.372,0,y-.134,.104,.122,c,M.METAL,.177,12)
  q.pole(.372,0,y-.038,.037,.179,silver,M.CHROME,.181,12)
  q.pole(.372,0,y-.002,.005,.056,0x485856,M.METAL,.054,10)
  q.pipe([.504,y,0],[.481,y+.057,0],.026,silver,M.CHROME,.019)
  q.disk(.399,y-.067,.167,.026,.026,silver,M.CHROME,7)
 }
}
function mail(f,l){
 const c=0x254164
 for(let i of [-.26,.26])for(let j of [-.227,.227])f.box(i,.24,j,.077,.456,.082,c,M.METAL)
 f.box(0,.769,0,.618,.912,.56,c,M.METAL)
 f.pipe([-.309,1.208,0],[.309,1.208,0],.28,c,M.METAL,.28,16)
 if(l===2){
  f.front(0,.753,.282,.524,.706,0x1b3351)
  f.front(0,.753,.284,.509,.688,c)
  f.front(0,.742,.286,.362,.271,0xefeee8)
  sign(f,0,.809,.29,.313,.105,'U.S. MAIL',0x23436b,'Narrow',700)
  sign(f,0,.699,.29,.291,.051,'COLLECTION TIMES',0x23436b,'Narrow')
  f.front(0,.634,.29,.308,.013,0xb03e3e)
  f.front(0,1.238,.286,.418,.126,0x142133)
  f.box(0,1.221,.314,.476,.043,.1,0x57728c,M.METAL)
  f.pipe([-.174,1.235,.389],[.174,1.235,.389],.018,silver,M.METAL)
  for(let i of [-.154,.154])f.pipe([i,1.221,.311],[i,1.235,.389],.019,silver,M.METAL)
 }
}
function schedule(f,l){
 const color=0x176fb4
 f.pole(0,0,0,3.035,.032,pole,M.METAL,.038,7)
 f.box(0,2.71,0,.486,.696,.041,silver,M.METAL)
 const panel=pic('vtabus',147,223,(c,w,h)=>{
  c.fillStyle='#f1f3f3';c.fillRect(0,0,w,h)
  c.fillStyle='#11539b';c.fillRect(0,0,w,78)
  textFit(c,'VTA',74,38,114,44,'Sans',800,'#fff',4,true)
  c.fillStyle='#8fbc5a';c.fillRect(0,78,w,7)
  textFit(c,'BUS STOP',74,117,116,31,'Narrow',600,'#155884')
  c.fillStyle='#17355c';c.fillRect(33,146,78,47);c.fillRect(41,191,9,10);c.fillRect(94,191,9,10)
  c.fillStyle='#fffded';c.fillRect(42,154,60,19);c.fillRect(42,181,11,7);c.fillRect(90,181,11,7)
 })
 for(let q of [f,f.sub(0,0,pi)])q.front(0,2.71,.022,.465,.674,0xffffff,M.SIGN,panel)
 if(l===2){
  f.box(0,1.466,.041,.374,.49,.071,color,M.METAL)
  f.front(0,1.465,.082,.331,.443,0xedefde)
  sign(f,0,1.627,.085,.275,.043,'PALO ALTO',color,'Narrow')
  for(let j=0;j<11;j++)f.front(-.008,1.561-j*.027,.085,.29,.009,j===0?0x79a853:0x96a0a0)
 }
}
function news(f,l,k){
 const colors=[0x38515e,0x35634b,0x9d3429,0x445669],c=colors[k%4]
 f.box(0,.093,0,.406,.164,.384,c,M.METAL)
 f.box(0,.372,0,.287,.475,.326,c,M.METAL)
 f.box(0,.897,0,.496,.603,.453,c,M.METAL)
 f.box(0,1.219,.013,.538,.063,.495,c,M.METAL)
 if(!l)return
 f.front(0,.902,.232,.447,.536,0x353a35)
 f.front(0,.858,.234,.379,.378,0xefecde)
 for(let x of [-.164,.164])f.box(x,1.105,.251,.049,.063,.099,silver,M.METAL)
 f.box(0,1.126,.301,.342,.024,.027,silver,M.METAL)
 const label=['DAILY POST','Palo Alto Weekly','Stanford Daily','Local News'][k%4]
 sign(f,0,.998,.237,.341,.054,label,k%4===1?0x1f493c:0x242628,'Fraunces',740,1)
 if(l===2){
  f.front(0,.941,.236,.326,.009,c)
  f.front(-.083,.846,.236,.158,.149,k===1?0x98a78c:0x747d83)
  for(let j=0;j<12;j++)f.front(j<9?.085:0,.916-.019*j,.236,j<9?.147:.317,.008,0xa1998b)
  f.front(0,.44,.164,.211,.126,tape);sign(f,0,.442,.17,.191,.067,'FREE',c,'Narrow',620)
 }
}
function parking(f,l,k){
 f.pole(0,0,0,2.806,.031,pole,M.METAL,.033,7)
 // Bolt both aluminium plates to the street face of the support.
 // With the post centred in the plate it ran through the lettering.
 const face=f.sub(0,.034)
 face.box(0,2.525,.005,.405,.633,.01,alum,M.METAL)
 if(!l)return
 const art=pic('parking'+k,124,188,(c,w,h)=>{
  let primary=k===2?'#a22724':'#145442'
  c.fillStyle='#efefe7';c.fillRect(0,0,w,h)
  c.lineWidth=3;c.strokeStyle=primary;c.strokeRect(4,4,w-8,h-8)
  textFit(c,k===2?'NO':'2',62,32,65,40,'Sans',740,primary)
  textFit(c,k===2?'PARKING':'HOUR',62,69,102,25,'Narrow',660,primary)
  textFit(c,k===2?'ANY':'PARKING',62,99,105,23,'Narrow',660,primary)
  textFit(c,k===2?'TIME':'8 AM – 5 PM',62,126,100,16,'Narrow',620,primary)
  textFit(c,k===2?'':'EXCEPT SUNDAY',62,147,98,12,'Narrow',580,primary)
  c.fillStyle=primary;c.fillRect(23,167,78,5);c.beginPath()
  for(let i of [-1,1]){c.moveTo(62+i*49,169);c.lineTo(62+i*34,160);c.lineTo(62+i*34,178);c.closePath()}c.fill()
 })
 face.front(0,2.528,.012,.399,.605,0xffffff,M.SIGN,art)
 if(k===1){
  face.box(0,2.047,.005,.321,.282,.01,0x41678d,M.METAL)
  sign(face,0,2.05,.012,.2,.188,'P',0xffffff,'Sans',770)
 }
 if(l===2)for(let y of [2.276,2.792])face.disk(0,y,.014,.008,.008,silver,M.METAL,6)
}
function banner(f,l,col){
 const red=col===1||col===4,flag=red?0x9b402e:0x285049
 for(let y of [2.88,4.393])f.pipe([0,y,0],[.873,y,0],.022,silver,M.METAL,.021,6)
 f.box(.475,3.628,0,.683,1.496,.02,flag,M.FABRIC)
 const face=pic('banner'+red,153,339,(c,w,h)=>{
  let bg=red?'#a4432e':'#214941'
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  c.fillStyle=red?'#ffb156':'#dfa348';c.beginPath();c.arc(77,79,55,0,TAU);c.fill()
  c.fillStyle=red?'#793732':'#19372e'
  for(let j=0;j<5;j++){
   let x=20+j*34,d=[51,84,128,73,96][j]
   for(let i=0;i<4;i++){
    let y=151-d*.91+.172*d*i,s=16+5*i
    c.beginPath();c.moveTo(x,y);c.lineTo(x-s,y+.361*d);c.lineTo(x+s,y+.361*d);c.closePath();c.fill()
   }
  }
  c.fillRect(0,144,w,26)
  textFit(c,'Palo',77,207,117,43,'Fraunces',530,'#ffeed2')
  textFit(c,'Alto',77,261,117,43,'Fraunces',530,'#ffeed2')
  textFit(c,'DOWNTOWN',77,310,121,15,'Sans',630,'#f4bf79',7)
 })
 f.front(.475,3.63,.013,.681,1.45,0xffffff,M.SIGN,face)
 f.sub(.475,0,pi).front(0,3.63,.013,.681,1.45,0xffffff,M.SIGN,face)
}
function roadLamp(f,l){
 f.pole(0,0,0,7.026,.119,pole,M.METAL,.061,l===2?10:6)
 f.pole(0,0,0,.267,.193,pole,M.METAL,.167,8)
 const curve=[[0,6.651,0],[0,7.228,.07],[0,7.642,.334],[0,7.911,.78],[0,8.138,1.613],[0,8.271,2.721],[0,8.287,3.056]]
 for(let i=1;i<curve.length;i++)f.pipe(curve[i-1],curve[i],.067,pole,M.METAL,.063,l===2?8:5)
 f.ball(0,8.303,3.341,.273,silver,M.METAL,.108,.58,8)
 f.box(0,8.196,3.41,.388,.051,.692,0xffdda3,M.GLOW)
 if(l===2)f.box(0,8.151,3.41,.336,.033,.633,0xffeac4,M.GLOW)
}
function menu(f,l,i){
 if(!l)return
 const wood=0x925839
 for(let d of [-1,1]){
  for(let u of [-.244,.244])f.beam([u,0,d*.296],[u,1.101,d*.019],.047,.051,wood,M.PLANK)
  let q=f.sub(0,0,d===1?0:pi),p=(x,y)=>q.p(x,y,.317-.249*y)
  for(let [y,z]of [[.194,.275],[1.061,.041]])q.box(0,y,z,.472,.059,.036,wood,M.PLANK)
  const [name,address,items,color,heading,paper,accent]=[
   ['Oklava','205 UNIVERSITY',['Baklava','Börek','Turkish Coffee'],'#ffefce','Serif','#19483f','#9d5d2e'],
   ['S T E A M','209 UNIVERSITY',['Har Gow','Siu Mai','Pork Buns'],'#fbf1d8','Sans','#462b1c','#852725'],
   ['PHỞ','405 UNIVERSITY',['Bánh Mì','Noodle Soup','Iced Coffee'],'#602019','Sans','#fffae7','#ffcb75'],
   ['Venetia','417 UNIVERSITY',['Espresso','Cappuccino','Macchiato'],'#192920','Script','#fff9e0','#fad692']
  ][i]
  const art=pic('a-frame/'+address,216,376,(c,w,h)=>{
   c.fillStyle=color;c.fillRect(0,0,w,h)
   c.lineWidth=2;c.strokeStyle=accent;c.strokeRect(9,10,w-18,h-20)
   textFit(c,name,w/2,62,163,61,heading,i===3?400:600,paper,i===1?1:0)
   textFit(c,address,w/2,115,156,14,'Sans',600,accent,1.3)
   c.fillStyle=accent;c.fillRect(38,146,140,1.8)
   for(let [j,item] of items.entries())textFit(c,item,w/2,186+j*49,162,26,'Fraunces',500,paper)
   c.fillStyle=accent;c.fillRect(38,322,140,1.8)
   c.beginPath();c.arc(108,342,5,0,2*pi);c.fill()
  })
  q.b.quad(p(-.234,.217),p(.234,.217),p(.234,1.039),p(-.234,1.039),letters,M.SIGN,null,art)
 }
 f.pipe([-.289,1.078,0],[.286,1.078,0],.022,silver,M.METAL)
}
function windowBox(f,l,j){
 const wood=[0x77412e,0x9c6543,0x4e5b4c][j%3],r=rng(f.x*29.7+f.z*9.38)
 f.box(0,.283,0,1.421,.456,.572,wood,M.PLANK)
 f.flat(0,.518,0,1.374,.531,0x5d4431,M.SOIL)
 for(let d of [-1,1]){
  f.box(0,.479,d*.29,1.468,.111,.041,tint(wood,1.12),M.PLANK)
  f.box(d*.682,.286,0,.07,.564,.591,tint(wood,.912),M.PLANK)
 }
 for(let x of [-.462,0,.462])bush(f,x,.456,0,.421,.477,r.pick(greens),r,l,r.pick(blooms))
}
const furniture={
 post_box:[mail,.68,.57],bus_stop:[schedule,.089,.088],drinking_water:[drinking,.889,.286],
 bench:[(f,l,k)=>bench(f,1.884,l,k%2?0x946342:0x876142),1.884,.631],
 waste_basket:[bin,.62,.622],bicycle_parking:[(f,l,k)=>hoop(f,l,k%4===0?0:[0x295655,0xad5632,0x4a5c68,0x983c2a,0x61583c,0x385578][k%6]),1.763,.662],
 street_lamp:[roadLamp,.342,.342],lamp:[(f,l,k)=>{lantern(f,l,false,4.562);if(l&&k<5)banner(f,l,k)},.426,.421],
 hydrant:[hydrant,.52,.524],paper:[news,.553,.493],parking:[parking,.09,.09],
 bistro:[menu,.575,.616],planter:[windowBox,1.46,.631],
 flower:[(f,l,k)=>pots(f,0,0,rng(f.x+f.z*25),l,1.364,blooms[k%blooms.length],.002),.845,.842],
 cafe:[(f,l,k)=>cafe(f,l,rng(f.x*8+f.z*22),2,k%4===0?0:[0x2d5447,0xe7c48a,0x9c432a,0x275562][k%4]),1.96,1.775]
}
function fixture(b,v,l){
 const [x,y,z,a,name,k]=v
 if(!l&&!['street_lamp','lamp','cafe','bus_stop'].includes(name))return
 furniture[name][0](new Frame(b,x,z,a,y),l,k)
}
export function furniturePlan(world,insert){
 const {nav,data,light}=world
 const count={}
 const adjacent=(x,z)=>{
  let best=18,nearest=null
  for(let r of nav.paths.get(floor(x/12)*1000+floor(z/12))||[]){
   if(r.kind===4)continue
   let [u,v]=projectToSegment(x,z,r.x,r.z,r.a,r.b)
   let d=hypot(x-u,z-v)
   if(d>=best)continue
   let a=atan2(r.b-r.z,r.a-r.x)
   let side=(z-v)*cos(a)-(x-u)*sin(a)>0?1:-1
   nearest=new Frame(null,u,v,side>0?a+pi:a)
   nearest.w=r.hw
   nearest.dist=d
   best=d
  }
  return nearest
 }
 const reserve=(name,q,variant=0,fitted=false)=>{
  let {x,z,a}=q
  // At 20 and 30 Churchill the small lanterns sit by the gates.
  if(name==='street_lamp'&&z>1409&&z<1411&&(x> -495&&x< -485||x> -422&&x< -411))return false
  // The surveyed Byron benches are recessed by the entrance, outside
  // the porte-cochere aisle. The original POI landed inside the drive.
  if(name==='bench'&&x>776.94&&x<783.02&&z>73.48&&z<117.69)return false
  if(x>708.946&&x<759.52&&z>88.18&&z<133.899)return false
  // The north gate bench faces the shared path. The generic
  // curb alignment left it directly across the lateral arch.
  if(name==='bench'&&abs(x+476.1)<.723&&abs(z-32.5)<.717){
   x=-478.878;z=33.601;q=new Frame(null,x,z,-.4)
  }
  // The Nobu valet curb is clear between the ramp and the four low bike rings.
  if(name==='waste_basket'&&x> -32&&x< -9&&z>148&&z<150.5)return false
  // The basket above the curved stairs belongs on the landing.
  if(name==='waste_basket'&&abs(x+216.4)<.1&&abs(z-410.3)<.1){q=new Frame(null,-222.164,409.995,a);x=q.x;z=q.z}
  if(name==='street_lamp'&&x>79.54&&x<81.06&&z>460.12&&z<478.241&&abs(z-472.953)>.029)return false
  // 260 Homer has its own slatted benches set against the two arcs.
  if(name==='bench'&&x>132&&x<163&&z>430.5&&z<451.94)return false
  // Lamps on the north curb here are beside the brick piers. The
  // automatic rhythm put the middle post across the entrance to 355.
  if(name==='lamp'&&z<0&&z>-11.43&&x> -39.567&&x< -24.325&&abs(x+34.748)>.041)return false
  if(x< -39.565&&x> -77.936&&z<0&&z> -11.42&&(name==='cafe'||name==='lamp'&&abs(x+52.721)>.035))return false
  if(x>92&&x<164&&z<0&&z>-11.43&&name==='cafe')return false
  if(x>226&&x<244.23&&z<0&&z>-11.43&&name!=='lamp')return false
  if(z<0&&z>-11.43&&x>318.3&&x<326&&name==='planter')return false
  if(z<0&&z>-11.43&&x>280.1&&x<318.3){
   if(name==='cafe'||name==='lamp'&&abs(x-303.281)>.05&&abs(x-290.453)>.05)return false
  }
  if(atGalvez(x,z))return false
  if(x<-602||x>915||z<-902||z>1476||passageAt(x,z)||x>-203&&x<-160&&abs(z)<21)return false
  if(abs(x-435.996)<4.924&&z>11.72&&z<38.28)return false
  // At Kipling the streetlamp shares the signal post west of the
  // marquee. Reserve the observed bicycle row beneath 448–452, and
  // keep the projection of the two changeboards clear of banner poles.
  // At 508 University the lamp is east of the entrance, by the
  // next stone pier. The evenly spaced post hid the shop lettering.
  if(name==='lamp'&&x>539.8&&x<552.062&&z>6&&z<10.722&&abs(x-549.366)>.037)return false
  // M2.1 places a pair of light standards by the meters and gas boxes.
  if(name==='lamp'&&x>565.37&&x<598.02&&z>6&&z<10.822&&
     abs(x-578.649)>.031&&abs(x-596.454)>.031)return false
  if(name==='bicycle_parking'&&x>583.68&&x<591.96&&z>4.874&&z<11)return false
  if(name==='lamp'&&x>431.01&&x<441.501&&z>6&&z<10.93)return false
  if(name==='bicycle_parking'&&x>422.62&&x<430.392&&z>6&&z<10.67)return false
  if(x>7.8&&x<33&&z>10.34&&z<38.42)return false
  if(name==='hydrant'&&x>351&&x<359.34&&abs(z-697.1)<.78)return false
  if(name==='parking'&&x>5.5&&x<8.81&&z<0&&z>-18.132)return false
  if(railZone(x,z,1.17)||platformGrade(x,z))return false
  if(z< -457&&(nav.stream?.depth(x,z)>.003||nav.stream?.distance(x,z)<1.383||x> -209&&x< -181&&z< -579&&z> -625))return false
  let [fn,w,d]=furniture[name]
  if(nav.acrossLanding(x,z,max(w,d)*.563))return false
  let skin=nav.skin(x,z),y=nav.height(x,z)
  if(skin===1)return false
  // A park driveway or a paved bike path can be level with the sidewalk.
  // Let the spacing search try the next station off the travelled strip.
  if(name==='street_lamp'&&(skin===5||skin===6))return false
  if(protectedSite(x,z,max(w,d)*.55))return false
  if(fitted&&name==='bicycle_parking'){
   // A single circle wide enough for both wheels would also cover
   // the side of a car legally parked at the curb. Test five discs
   // along the frame, including the full width of the handlebars.
   for(let i=-2;i<=2;i++){
    const [u,,v]=q.p(i*w/5,0,0)
    if(nav.occupied(u,v,hypot(w/10,d/2)+.187))return false
   }
  }else if(nav.occupied(x,z,max(w,d)*.531+.187))return false
  for(let dx of [-.5,.5])for(let dz of [-.5,.5]){
   let [u,,v]=q.p(dx*w,0,dz*d)
   if(abs(nav.height(u,v)-y)>.061||nav.occupied(u,v,.2))return false
  }
  if(w>1.2)nav.rect(q,0,0,w,d,.06)
  else nav.disc(x,z,.526*max(w,d),0,['lamp','street_lamp','waste_basket','hydrant','paper','parking'].includes(name))
  insert(x,z,fixture,[x,y,z,a,name,abs(round(variant))%72])
  if(name==='bench')seatRow(nav,new Frame(null,x,z,a,y),'Street')
  if(name==='lamp')light.add(x,z,5.165,.911)
  if(name==='street_lamp'){
   const [u,,v]=q.p(0,0,3.355)
   light.add(u,v,11.062,.788)
  }
  count[name]=(count[name]||0)+1
  return true
 }
 // Reserve distinctive landmarks along the busiest blocks before automatic
 // placement. Local positive Z for a fixture is its face, toward the street.
 for(let [x,z,t,angle,k]of [
  // On the High Street corner between the two aprons.
  [-91.702,-410.213,'hydrant',-1.57,8],
  [92.683,-429.218,'hydrant',.019,0],
  // The pole at 820 Ramona is left of both the tree and the lobby.
  [80.297,472.953,'street_lamp',-1.198,6],
  // At 999 Alma the fixture by the curb is a low red hydrant.
  [-160.344,696.253,'hydrant',-.08,9],
  [-52.721,-8.27,'lamp',0,4],
  [26.628,837.223,'parking',.074,0],
  [56.118,837.036,'parking',-.116,0],[66.654,849.799,'parking',3.11,0],
  [-34.748,-8.423,'lamp',0,5],
  [235.351,-8.113,'lamp',0,5],
  [332.658,-9.002,'hydrant',.436,0],
  [549.366,8.337,'lamp',pi,5],
  [578.649,8.619,'lamp',pi,4],[596.454,8.586,'lamp',pi,6],
  [320.441,-8.274,'bicycle_parking',0,0],
  [303.281,-8.243,'lamp',0,6],[290.453,-8.221,'lamp',0,7],
  [150.189,7.87,'lamp',0,6],[20.39,7.829,'lamp',0,6],[-20.74,-8.223,'lamp',0,5],
  [40,-8.696,'lamp',0,5],[45.95,-8.717,'parking',.44,1],[31.79,-8.862,'lamp',0,2],
  [66.58,-8.706,'waste_basket'],[69.82,-8.68,'lamp',0,1],[7.862,-8.326,'hydrant',1.47],
  [53.497,-8.489,'bicycle_parking',0,5],[55.45,-8.573,'bicycle_parking',0,3],
  [57.476,-8.697,'bicycle_parking',0,2],[59.675,-8.636,'bicycle_parking',0,0],
  [49.456,-8.846,'planter',0,1],[61.582,-8.641,'planter',0,2],
  [40.874,8.771,'paper',0,0],[39.976,8.771,'paper',0,1],[51.922,8.918,'lamp',0,0],
  [32.583,8.999,'flower',0,2],[63.754,8.783,'lamp',0,1],[74.913,8.721,'hydrant'],
  [29.138,-8.746,'waste_basket'],[21.716,-7.992,'lamp',0,6],[22.06,-8.111,'parking',.36,0],
  [30.426,-8.807,'bistro',-.895,1],[24.898,-8.877,'bistro',.963,0],
  [62.731,-10.622,'flower',.68,3],
  [79.772,18.11,'lamp',-pi/2,0],[91.61,19.474,'lamp',pi/2,1],
  // Centre the hoops on the brick strip alongside Phở Hà Nội. A
  // parked handlebar must leave room to pass the outside café chairs.
  [-12.51,-8.446,'bicycle_parking',0,0],[-15.14,-8.459,'bicycle_parking',0,2],
  [-17.05,-8.431,'bicycle_parking',0,3],[-19.2,-8.458,'bicycle_parking',0,4]
 ])reserve(t,new Frame(null,x,z,(z>0&&abs(z)<13?pi:0)+(angle||0)),k||0,true)
 // Retain surveyed OSM points. Several are on the former parklet edge, in the
 // centre of what is now a parking bay. Snap those fixtures to this curb.
 for(let type of ['bus_stop','drinking_water','post_box','bench','bicycle_parking','waste_basket','street_lamp']){
  let seen=new Set
  for(let [x,z] of data.features[type]){
   // Both benches, their seated commuters and the pair of bins
   // now have a single local coordinate system in depotShelter.
   if(x>-202.297&&x< -197.746&&z>-72.813&&z< -55.615)continue
   if((type==='bench'||type==='waste_basket')&&x> -235.668&&x< -231.036&&z> -94&&z< -53)continue
   let key=round(x*2)*1e5+round(z*2)
   if(seen.has(key))continue
   seen.add(key)
   let q=adjacent(x,z)
   let a=q?q.a:0
   // Turn the rack beside Gott's along the outside of the bench.
   // Without a named road to snap to it crosses both seats.
   if(type==='bicycle_parking'&&x===-443.3&&z===677.1){
    reserve(type,patio(null).sub(4.766,-5.312,pi/2),43)
    continue
   }
   // At Peet’s, the mapped rack overlaps a square post. Follow the
   // curb into the adjacent bay and keep both wheels off the aisle.
   if(type==='bicycle_parking'&&x===-392.2&&z===708.8){
    reserve(type,village(null).sub(126.79,87.003),21)
    continue
   }
   if(type==='bench'&&x===-174.5&&z===-658.7){x=-173.98;a=1.682-pi}
   // Addison at Emerson. Align the back of the box with the
   // east edge of the walk, keeping the through lane clear.
   if(type==='post_box'&&x===8.1&&z===713.5)x=8.428
   if(type==='bus_stop')a+=pi/2
   let angle=type==='bench'?a+pi:a,k=abs(round(x*18+z*8))
   if(!q||q.dist>q.w+.284){
    if(reserve(type,new Frame(null,x,z,angle),k))continue
   }
   if(q&&q.dist<q.w+3.6){
    for(let u of [0,1.365,-1.365,2.436,-2.436]){
     let t=q.sub(u,-q.w-.768,angle-q.a)
     if(reserve(type,t,k))break
    }
   }
  }
 }
 for(let [name,hw,strip,sw,kind,paint,line] of data.r){
  if(kind===4)continue
  for(let k=0;k<line.length-2;k+=2){
   const f=segment(null,...line.slice(k,k+4))
   const r=rng(f.x*71+f.z*51)
   const main=name==='University Avenue'&&f.x>-95&&f.x<682
   const lane=kind===2&&abs(f.z)<308
   const arch=name==='Ramona Street'&&f.z>0&&f.z<145
   if(f.len<23.79)continue
   for(let s of [-1,1]){
    const at=(dist,off,turn=0)=>f.sub(dist-f.len/2,s*(hw+off),(s===1?pi:0)+turn)
    const tryAt=(t,off,type,k,turn=0)=>{
     if(type==='street_lamp'&&name==='Alma Street'){
      let q=at(t,off)
      if(abs(q.x+164.959)<1.8&&abs(q.z-691.885)<4.27)return false
     }
     // At 87 Encina the frontage and low address plaque are clear.
     if(type==='street_lamp'&&name==='Encina Avenue'){
      const p=at(t,off)
      if(abs(p.x+263.722)<2.801&&abs(p.z-588.725)<2.19)return false
     }
     if(arch&&type!=='lamp'&&at(t,off).z>44&&at(t,off).z<136)return false
     for(let j of [0,.844,-1.113,1.797,-2.389,3.712]){
      if(reserve(type,at(t+j,off,turn),k))return true
     }
     return false
    }
    if(main&&f.x>0&&f.x<83)continue
    if(main||arch){
     let n=round(f.len/(main?24:28))
     for(let j=0;j<n;j++)tryAt(f.len*(j+.5)/n,.872,'lamp',r()*8)
     tryAt(12,.618,'hydrant',1)
     for(let i=18.89;i<f.len-9;i+=25.94)tryAt(i,.564,'parking',r.pick([0,1,1,2]),s*.602)
     if(r()>.417)tryAt(14.75,.733,'waste_basket',1)
     if(r()>.48)tryAt(53.912,.72,'bench',r()*5,pi)
     for(let i=22.68;i<f.len-9;i+=21.72){
      let opt=r.pick(['bicycle_parking','bicycle_parking','planter','flower','bench','planter'])
      tryAt(i,.916,opt,r()*5,opt==='bench'?pi:0)
     }
     // Patios now belong to their dining establishments. Keep the old
     // sampling cadence for the other side's lamps and bike racks.
     if(r()<.46&&main){r();r()}
    }else{
     let step=lane?34.18:kind===3?51:73
     for(let i=step*(s>0?.63:1.135);i<f.len-9;i+=step){
      tryAt(i,max(.591,min(1.593,.57*strip)),lane?'lamp':'street_lamp',7)
     }
     if(f.len>49&&(lane||r()>.672))tryAt(13.65,.635,'hydrant',0)
     if(lane&&f.len>34)tryAt(f.len-13,.632,'parking',r()*3,-s*.521)
     if(lane&&r()<.58)tryAt(19.73,.692,'waste_basket',0)
    }
   }
  }
 }
 for(let [x,k] of [[361.4,2],[375.54,3]]){
  const y=rng(x+765)
  reserve('bistro',new Frame(null,x,-12.299,y.b(-1.08,1.08)),k)
 }
 for(let [x,z,r,k] of [[18,-12,6,.579],[33,-12,6,.592],[71,-12,7,.39],[37.86,13,6,.5]])light.add(x,z,r,k)
 // Warm bounce light from low storefront windows.
 for(let [id,kind,h,,p,,,s] of data.b){
  if(kind!==2||!s?.length)continue
  for(let j of s){
   let f=segment(null,p[j*2],p[j*2+1],p[(j*2+2)%p.length],p[(j*2+3)%p.length])
   if(f.len<3||abs(f.x)>790||f.z>482||f.z<-243)continue
   const n=max(1,round(f.len/6.362))
   for(let i=0;i<n;i++){
    const [X,,Z]=f.p(((i+.5)/n-.5)*f.len,0,1.193)
    light.add(X,Z,5.128,.337)
   }
  }
 }
 world.furnishings=count
}
