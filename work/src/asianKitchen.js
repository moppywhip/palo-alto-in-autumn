import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {abMark} from './asianInk.js'

const husk=0xd6bd95,carton=0xf6edd6,milk=0xe7d8ba,white=0xffffff,steel=0xb3b6b8,chrome=0x8e9093,black=0x272422,
 pan=0x45464c,slate=0x313137,ceramic=0xf0ebe3,wall=0xebdfcd,honey=0xa55d2e,red=0xa22f19,leaf=0x67932a

// Molded bagasse tray. Trace the lip and press rounded corners into the
// shell. Every side is visible from above and through the glass case.
function tray(q,n){
 const profile=[
  [.105,.054,.004,.012],[.119,.072,.046,.019],[.123,.076,.048,.022],
  [.123,.076,.052,.022],[.117,.07,.052,.017],[.102,.053,.008,.011]
 ]
 const point=(i,[X,Z,y,r])=>{
  const k=Math.floor(i/(n+1)),a=(k+(i%(n+1))/n)*pi/2
  return q.p((k===3||k===0?1:-1)*(X-r)+cos(a)*r,y,(k<2?1:-1)*(Z-r)+sin(a)*r)
 }
 for(let i=0;i<4*(n+1);i++)for(let j=0;j+1<profile.length;j++){
  const I=(i+1)%(4*(n+1)),a=profile[j],b=profile[j+1]
  q.b.quad(point(i,a),point(i,b),point(I,b),point(I,a),j<2?milk:carton,M.MATTE)
 }
 q.flat(0,.009,0,.2,.098,milk,M.MATTE)
}
export function mealBox(q,l,k=0){
 const r=rng(2986+k)
 tray(q,l===2?4:2)
 q.box(0,.024,0,.206,.026,.103,0xf0dfb8,M.MATTE)
 // Rice, charred protein, fresh greens, herbs and sliced chilis.
 for(let i=0;i<28;i++){
  const x=r.b(-.083,.087),z=r.b(-.042,.04)
  q.ball(x,.041,z,.018,r.pick([0xf5e4bf,0xd49c50,milk]),M.MATTE,.014,.018,4)
 }
 const base=[0xab5027,0xe5a149,0x9d4024][k%3]
 for(let i=0;i<8;i++){
  const x=(i%4-1.54)*.032,z=(i<4?-.028:.026)+r.b(-.011,.011)
  const p=q.sub(x,z,r.b(-.7,.8),.043)
  p.ball(0,.012,0,.019,tint(base,r.b(.78,1.28)),M.GLAZE,.016,.026,l===2?6:4)
  if(l===2)for(let j=0;j<3;j++)p.box(0,.026,(j-1)*.009,.018,.001,.003,0x813519,M.MATTE)
 }
 for(let i=0;i<8;i++){
  const x=r.b(-.095,-.067),z=r.b(-.053,.046)
  q.ball(x,.058,z,.016,r.pick([0x729842,0x4a672a,0xa1b849]),M.MATTE,.017,.021,5)
 }
 const lime=q.sub(.077,.025,.13,.047)
 lime.pole(0,0,0,.018,.027,0x527c1d,M.MATTE,.026,10)
 lime.pole(0,0,.017,.005,.022,0xd0d75b,M.GLAZE,.023,10)
 if(l!==2)return
 for(let j=0;j<45;j++){
  const u=q.sub(r.b(-.064,.066),r.b(-.042,.04),r.b(-3,3),r.b(.064,.073))
  if(j%5===2)u.pole(0,0,0,.003,.009,red,M.GLAZE,.009,8)
  else u.box(0,0,0,.004,.003,j%3?.014:.023,r.pick([0x6f992d,0xf0962f,0xe7ca8c,0x426d2b]),M.MATTE)
 }
}
export function sticks(q){
 q.flat(0,.002,0,.152,.131,0xdbc597,M.MATTE)
 for(let s of [-1,1])q.pipe([s*.009,.009,-.111],[s*.004,.009,.109],.0039,husk,M.MATTE,.002,6)
 q.box(0,.009,-.056,.028,.009,.081,0xeee4d1,M.MATTE)
}
export function tea(q,l){
 q.pole(0,0,0,.146,.036,0xc57730,M.GLAZE,.048,13)
 q.pole(0,0,.145,.008,.052,0xc0c7c2,M.CHROME,.05,13)
 q.pole(0,0,.153,.002,.046,0x984321,M.GLAZE,.045,13)
 q.pipe([0,.137,0],[-.016,.239,.026],.004,black,M.MATTE,.004,7)
 for(let j=0;j<3;j++)q.box(.024*cos(j*2),.154,.021*sin(j*2),.021,.009,.018,0xebd5ad,M.GLAZE)
 if(l===2)q.front(0,.084,.046,.054,.05,carton,M.SIGN,abMark(0))
}
export function bag(q,l){
 q.box(0,.167,0,.27,.334,.151,0xc19661,M.MATTE)
 q.box(0,.334,0,.26,.003,.144,0x7f522e,M.MATTE)
 for(let s of [-1,1]){
  q.ring(0,.333,s*.047,.063,.069,.004,husk,M.FABRIC,13,0,pi)
  q.box(0,.337,s*.074,.272,.014,.005,husk,M.MATTE)
 }
 if(l===2)q.front(0,.171,.078,.164,.149,pan,M.SIGN,abMark(0))
}
function metalCabinet(q,w,l){
 q.box(0,.449,0,w,.841,.676,steel,M.METAL)
 q.box(0,.895,0,w+.013,.058,.717,chrome,M.CHROME)
 if(!l)return
 const n=Math.max(1,Math.round(w/.622))
 for(let i=0;i<n;i++){
  const t=q.sub(((i+.5)/n-.5)*w,.326)
  t.box(0,.472,0,w/n-.021,.774,.084,0x959694,M.METAL)
  t.box(0,.686,.082,.331,.036,.09,steel,M.CHROME)
  t.box(0,.652,.046,.359,.029,.006,0x333136,M.MATTE)
 }
}
function tileWall(q,w,h,l){
 q.box(0,h*.5,-.06,w,h,.106,ceramic,M.EGGSHELL)
 if(l!==2)return
 const n=Math.ceil(w/.294)
 for(let j=0;j<Math.floor(h/.152);j++){
  const y=j*.152
  q.box(0,y,-.005,w,.004,.007,steel,M.MATTE)
  for(let i=0;i<n;i++){
   const x=(i-n*.5+(j%2?.52:.023))*(w/n)
   q.box(x,y+.075,-.004,.004,.152,.006,steel,M.MATTE)
  }
 }
}

// Four wok burners and their backsplash, mounted along the side run.
function rangeLine(p,l){
 metalCabinet(p,2.438,l)
 p.box(0,1.499,-.318,2.441,1.128,.075,steel,M.METAL)
 p.box(0,2.431,.087,2.721,.381,1.01,chrome,M.METAL)
 p.box(0,2.123,.174,2.704,.246,1.115,steel,M.CHROME)
 p.box(0,2.002,.194,2.639,.059,1.012,slate,M.METAL)
 p.box(0,2.28,.612,2.727,.026,.039,pan,M.METAL)
 for(let i=-1;i<=1;i++)p.box(i*.798,1.965,.32,.478,.018,.15,0xffefc9,M.GLOW)
 if(l!==2)return
 for(let i=0;i<47;i++)p.box(-1.296+i*.056,1.971,-.088,.021,.036,.401,chrome,M.CHROME)
 for(let i=0;i<4;i++){
  const q=p.sub((i-1.5)*.552,.036)
  q.pole(0,0,.921,.081,.236,pan,M.METAL,.236,10)
  q.pole(0,0,.962,.13,.081,black,M.METAL,.226,16,false)
  q.pole(0,0,1.091,.011,.23,steel,M.METAL,.23,16,false)
  q.pole(0,0,1.087,.012,.223,slate,M.METAL,.225,16)
  q.pipe([.068,1.05,.132],[.139,1.131,.338],.018,black,M.MATTE,.027,6)
  q.disk(.148,.797,.379,.037,.037,black,M.METAL)
  q.disk(-.148,.803,.379,.023,.023,red,M.GLOW)
  if(i%2===1){
   q.pipe([0,1.325,-.26],[0,1.467,-.26],.013,steel,M.CHROME)
   q.pipe([0,1.462,-.261],[0,1.461,-.047],.013,steel,M.CHROME)
   q.pipe([0,1.464,-.05],[0,1.417,-.05],.012,chrome,M.CHROME)
  }
 }
}
function cooker(p,l){
 p.pole(0,0,0,.061,.171,black,M.METAL,.191,13)
 p.pole(0,0,.061,.306,.192,steel,M.CHROME,.191,13)
 p.pole(0,0,.363,.022,.201,pan,M.METAL,.199,13)
 p.pole(0,0,.381,.067,.193,steel,M.CHROME,.077,13)
 p.box(0,.454,0,.133,.047,.03,black,M.METAL)
 if(l===2){
  p.box(0,.131,.185,.103,.121,.055,wall,M.MATTE)
  p.box(0,.133,.217,.082,.094,.013,black,M.METAL)
  p.box(0,.103,.222,.043,.022,.013,red,M.GLOW)
  for(let a of [-1,1])p.box(.219*a,.321,0,.104,.039,.125,black,M.METAL)
 }
}
function coldDrinks(q,l){
 q.box(0,.114,0,.696,.228,.391,pan,M.METAL)
 q.box(0,.261,.004,.729,.083,.411,steel,M.CHROME)
 q.box(0,.027,.22,.721,.036,.199,chrome,M.METAL)
 for(let i=-1;i<=1;i++){
  const p=q.sub(i*.228,.017)
  p.pole(0,0,.292,.426,.107,[0xfdc947,0x803813,0xd27736][i+1],M.GLAZE,.109,12)
  p.pole(0,0,.719,.036,.109,steel,M.CHROME,.107,12)
  p.pole(0,0,.752,.021,.057,pan,M.METAL,.03,10)
  p.box(0,.278,.167,.048,.055,.187,slate,M.METAL)
  p.box(0,.31,.234,.045,.126,.014,slate,M.METAL)
  p.pole(0,.234,.184,.073,.018,steel,M.CHROME,.021,8)
  if(l===2){
   p.box(0,.5,.11,.164,.074,.009,carton,M.MATTE)
   sign(p,0,.501,.119,.147,.038,['LEMONADE','ICED TEA','THAI TEA'][i+1],pan,'Narrow',785)
   for(let j=-2;j<=2;j++)p.box(j*.04,.049,.199,.021,.009,.124,slate,M.METAL)
  }
 }
}
// High orange cubbies just behind the right-hand register. Shallow bays
// leave room for a steel prep bench beneath the pass.
function cubbies(p,l){
 const r=rng(26195)
 p.box(0,1.772,-.018,3.818,1.588,.061,0xed8333,M.PLANK)
 for(let i=0;i<=8;i++)p.box(-1.881+i*.47,1.792,.175,.041,1.576,.342,honey,M.MAPLE)
 for(let j=0;j<=4;j++){
  p.box(0,1.021+j*.385,.171,3.823,.037,.376,0xeaa058,M.MAPLE)
  if(!j)continue
  for(let i=0;i<8;i++){
   if((i+j)%7===0)continue
   const q=p.sub((i-3.5)*.47,.151,.06*sin(i+j),1.041+(j-1)*.385)
   const kind=(i+j*3)%5
   if(kind===0){
    q.box(0,.135,0,.293,.27,.198,husk,M.MATTE)
    q.box(0,.17,.101,.172,.063,.006,milk,M.MATTE)
   }else if(kind===1){
    for(let s of [-1,1])for(let h=0;h<4;h++)q.pole(.079*s,0,h*.042,.109,.047,carton,M.MATTE,.059,8)
   }else if(kind===2){
    for(let s=-1;s<=1;s++){
     const t=q.sub(.119*s,.047)
     t.pole(0,0,0,.209,.05,s===0?red:0x623826,M.GLAZE,.051,9)
     t.pole(0,0,.208,.037,.05,slate,M.MATTE,.023,7)
     t.pole(0,0,.245,.047,.019,leaf,M.MATTE,.007,7)
     t.pole(0,0,.083,.093,.053,carton,M.MATTE,.053,9,false)
    }
   }else{
    const n=Math.floor(r.b(3,7))
    for(let h=0;h<n;h++){
     const b=q.sub(r.b(-.013,.013),.02,r.b(-.097,.097),h*.046)
     b.box(0,.027,0,.288,.05,.182,kind===4?husk:carton,M.MATTE)
     if(l===2)b.box(0,.049,0,.292,.008,.186,milk,M.MATTE)
    }
   }
  }
 }
}
function cooler(q,l){
 q.box(0,1.08,0,1.673,2.121,.692,chrome,M.METAL)
 for(let s of [-1,1]){
  const p=q.sub(s*.406,.348)
  p.box(0,.94,0,.798,1.755,.07,steel,M.METAL)
  p.box(-.306*s,.969,.066,.041,.544,.093,pan,M.METAL)
  p.box(0,1.398,.044,.198,.269,.011,milk,M.MATTE)
  if(l===2){
   for(let j=0;j<12;j++)p.front(0,1.481-.017*j,.051,.162,.004,chrome)
  }
 }
 for(let j=0;j<7;j++)q.box(0,1.881+j*.031,.368,1.586,.013,.019,black,M.METAL)
 q.box(0,2.059,.393,.179,.074,.037,0x242625,M.METAL)
 q.front(0,2.063,.416,.093,.031,0x76b978,M.GLOW)
}
export function kitchen(f,l){
 const left=f.sub(-2.351,-9.046,-pi/2),right=f.sub(2.354,-9.046,pi/2)
 for(let p of [left,right])tileWall(p,6.39,2.6,l)
 tileWall(f.sub(0,-12.311),4.693,2.6,l)
 f.box(0,2.652,-9.068,4.71,.145,6.425,0xe3dbce,M.EGGSHELL)
 for(let j=0;j<4;j++){
  const z=-6.816-j*1.491
  for(let s of [-1,1])f.box(s*.983,2.564,z,1.107,.041,.31,0xfff4da,M.GLOW)
  if(l===2)for(let s of [-1,1])f.box(s*.983,2.564,z,1.154,.022,.352,steel,M.CHROME)
 }
 rangeLine(left.sub(.251,.33),l)
 metalCabinet(left.sub(-1.782,.326),1.574,l)
 coldDrinks(left.sub(-1.748,.37,1.272,.926),l)
 metalCabinet(right.sub(.731,.342),3.749,l)
 cubbies(right.sub(.736,0),l)
 for(let j=0;j<2;j++)cooker(right.sub(.068-j*.508,.316,.12,.928),l)
 cooler(f.sub(1.051,-11.837),l)
 metalCabinet(f.sub(-.928,-11.763),2.181,l)
 const shelf=f.sub(-1.034,-12.104)
 for(let j=0;j<2;j++){
  shelf.box(0,1.531+.432*j,.109,2.332,.046,.459,steel,M.METAL)
  for(let i=0;i<7;i++){
   const p=shelf.sub((i-3)*.301,.146,0,1.558+j*.432)
   p.box(0,.131,0,.267,.258,.263,(j+i)%3===0?husk:ceramic,M.MATTE)
   p.box(0,.259,0,.274,.02,.266,chrome,M.METAL)
   if(l===2)p.front(0,.148,.134,.112,.067,white)
  }
 }
 // Stainless prep island with a deeper landing for bagged pickup.
 const island=f.sub(.368,-8.776)
 metalCabinet(island,.801,l)
 island.box(0,.945,0,.669,.038,.471,milk,M.MATTE)
 for(let i=-1;i<=1;i++){
  const t=island.sub(i*.203,-.131)
  t.pole(0,0,.968,.127,.091,chrome,M.METAL,.097,9)
  t.pole(0,0,1.095,.01,.082,[leaf,red,husk][i+1],M.MATTE,.082,9)
 }
 for(let j=0;j<2;j++)bag(f.sub(2.007,-7.592-j*.35,(-j-.214)*.8,.929),l)
}

// Pickup cooler has the perforated rear liner, two lines of plated
// boxes in the lighted well, and a grille below the glazing.
export function showcase(q,l){
 q.box(0,.437,0,.998,.829,.914,black,M.METAL)
 q.box(0,.812,0,.988,.048,.927,chrome,M.METAL)
 q.box(0,1.123,-.429,.981,.585,.048,steel,M.METAL)
 q.box(0,1.433,-.022,1.017,.041,.936,black,M.METAL)
 q.box(0,1.406,.341,.972,.019,.091,0xd9f5ff,M.GLOW)
 for(let s of [-1,1]){
  const p=q.sub(.484*s,0,-pi/2*s)
  p.box(0,.819,-.003,.905,.026,.023,pan,M.METAL)
  p.box(-s*.44,1.123,0,.026,.584,.029,black,M.METAL)
  glass(p,0,.853,.832,1.411,-.008,.17)
 }
 glass(q,0,.949,.834,1.41,.439,.174)
 const colors=[0x28a047,0xac1716,0x7b5d38,0xe69a32]
 for(let j=0;j<3;j++){
  const y=.844+j*.202
  q.box(0,y,0,.953,.021,.861,steel,M.METAL)
  q.box(0,y-.013,.419,.969,.028,.033,slate,M.METAL)
  q.box(0,y-.018,.363,.911,.011,.013,0xd3f4fb,M.GLOW)
  if(l!==2)continue
  if(j===0){
   for(let i=0;i<12;i++){
    const a=q.sub((i-5.5)*.076,.321,0,y+.013),ink=colors[Math.floor(i/3)]
    a.pole(0,0,0,.147,.033,ink,M.GLAZE,.033,9)
    a.pole(0,0,.146,.011,.033,steel,M.CHROME,.027,9)
    a.pole(0,0,.049,.078,.034,milk,M.MATTE,.034,9,false)
    a.disk(0,.075,.034,.021,.027,ink,M.MATTE,8)
   }
  }else for(let i=-1;i<=1;i++){
   const a=q.sub(i*.289,.211,-i*.071,y+.013)
   mealBox(a,1,i+j)
   a.box(0,.059,0,.241,.009,.151,ceramic,M.MATTE)
   a.box(0,.042,.078,.071,.062,.004,0xe9b942,M.MATTE)
   a.front(0,.04,.081,.052,.04,black,M.SIGN,abMark(0))
  }
 }
 for(let i=0;i<12;i++)q.box(0,.106+i*.024,.463,.859,.011,.017,chrome,M.METAL)
 q.front(0,.598,.465,.362,.309,white,M.SIGN,abMark(1))
}
export function bamboo(q,w,h){
 const n=Math.max(2,Math.floor(w/.039))
 q.box(0,h*.5,-.011,w,h,.02,0x88633e,M.MAPLE)
 for(let i=0;i<n;i++){
  const x=(i+.5)*w/n-w/2
  q.pole(x,0,.022,h-.051,.019,tint(0xc39a62,1+.099*cos(32*i)),M.MAPLE,.017,5,false)
 }
 for(let i=0;i<4;i++){
  const y=(i+1)*h/5
  for(let sign of [-1,1])q.box(0,y+sign*.006,.021,w,.005,.009,honey,M.FABRIC)
 }
 for(let y of [.023,h-.023])q.box(0,y,.002,w,.046,.061,0x774825,M.MAPLE)
}
export function rail(q,l,w,d,h){
 q.box(0,h/2,0,w-.024,h-.081,d-.069,husk,M.MAPLE)
 q.box(0,.057,0,w-.036,.114,d-.063,black,M.METAL)
 q.box(0,h-.046,0,w,.089,d,slate,M.GLAZE)
 const p=q.sub(0,d*.5-.03,0,.098)
 if(l===2)bamboo(p,w-.023,h-.187)
 else p.box(0,(h-.187)*.5,0,w-.023,h-.187,.018,husk,M.MAPLE)
}
export function placeSetting(q,l,i){
 mealBox(q,l,i)
 sticks(q.sub(.193,-.026,.071))
 tea(q.sub(-.156,-.177,.031),l)
}
