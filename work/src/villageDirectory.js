// December 2026 directory, checked against the individual merchant listings.
// The public suite number and doorway are independent of the lease outline.
// Corners can have display windows on a second elevation.
import {village} from './villagePlan.js'
import {boichik,manresa} from './bakeryPlan.js'
import {wildseed} from './wildPlan.js'
import {gotts} from './villageRoadsidePlan.js'
import {mamahuhu,peets,forEyes} from './villageCoastalPlan.js'
import {lulus,karas,howie,counter50} from './villageValleyPlan.js'
import {runs} from './villageRoofs.js'
// end position, lettering, business, framing, paint, sign, type, spacing, entry
export const units=[]
function row(run,first,A,reverse=false){
 const [x,z,a,L,d]=runs[run]
 let start=first
 for(let [end,text,scene,trim,field,ink,face,sp,entry,unit] of A){
  const t=(start+end)*.5-first
  let at=reverse?L-t:t
  const q=village(null).sub(x,z,a).sub(at,scene==='gotts'&&run===6?-gotts.setback:0)
  const sign=text.split('|')
  units.push({run,scene,q,text:sign[0],sub:sign[1],at,w:end-start,d,trim,field,ink,face,sp,entry,unit})
  start=end
 }
}
const white=0xf4eee3,milk=0xe1dacc,coal=0x2d302e,blue=0x304f67,iron=0x41403c,coffee=0x563d31,
 brass=0xbb9451,honey=0xce9149,rust=0x9b3424,teal=0x274f52,taupe=0x998771,black=0x211f21,
 salmon=0xcd7973,lemon=0xffcf5d,sage=0xb8bfa7,sea=0x7dada5,red=0xd33226
// Face codes are capital Roman, book, condensed, grotesk, script, and heavy.
export const faces={R:['Fraunces',500],B:['Fraunces',730],C:['Narrow',640],S:['Sans',560],W:['Script',400],H:['Sans',800],L:['Sans',360],N:['Narrow',400]}


// Building 1. Serif signs, recessed former showrooms, narrow food counters.
row(0,1.93,[
 [14,'SERENA & LILY|DESIGN SHOP','linen',white,white,blue,'R',10,-.044],
 [20.9,'18 ∣ 8|FINE MEN’S SALONS','barber',coffee,coal,white,'R',13,.235],
 [27.4,'Lingerie République','silk',iron,black,white,'R',1,-.201],
 [34.7,'27 MILES MALIBU','coat',white,white,coal,'S',7,.18],
 [40.7,'POKÉ HOUSE','poke',black,white,iron,'S',1,-.242],
 [53.4,'GreenRow','home',sage,0xb3b68d,teal,'B',-3,0],
 [57.8,'The UPS Store','parcel',black,coffee,lemon,'H',-2,-.228],
 [62,'EVERYTHING|BUT WATER','swim',milk,white,black,'L',9,.23],
 [66.2,'','unlisted',taupe,milk,coffee,'S',8,0],
 [70.4,'Antoine’s|COOKIE SHOP','cookie',white,white,iron,'W',2,1.24/4.2],
 [75,'MARIGOLD ROW','silk',white,milk,0xa96321,'R',11,0],
 [83.7,'MARINE LAYER','stripe',sea,0x345260,white,'H',3,.14],
 [90.9,'bluemercury','beauty',blue,0x1e354c,white,'L',2,-.18],
 [96.5,'Rowan','glam',0xc0bdb7,0xffeee1,0xeb2260,'H',-6,-.203],
 [101.39,'ASIAN BOX','box',0x39393c,0x3d4a40,white,'H',-1,.3423]
])
// The entire north arcade turns the corner through LuLu’s and Kara’s.
row(3,54.77,[
 [74.1,'ruti','silk',white,white,coal,'L',5,0],
 [78.5,'MARGARET O’LEARY','knit',iron,coal,white,'R',4,.193],
 [92.3,'EVEREVE','coat',iron,white,0x514944,'S',9,-.091],
 [105.8,'ATHLETA','gym',coal,0x413e49,white,'S',7,0],
 [115.4,'Faherty','stripe',blue,0x35516a,milk,'W',6,-.166],
 [119.7,'J.McLAUGHLIN','knit',blue,white,blue,'R',3,.199],
 [129.13,'LaBelle|HAIR SALON','hair',milk,coffee,white,'W',4,0]
],true)
row(4,0,[
 [lulus.hi,lulus.name+'|MEXICAN FOOD','taco',coffee,white,coal,'W',0,lulus.offset/(lulus.hi-lulus.lo)],
 [karas.hi,karas.name,'cake',white,0x69392c,white,'W',0,karas.offset/(karas.hi-karas.lo)]
])
row(5,0,[
 [counter50,karas.name,'cake',white,0x69392c,white,'W',0,null],
 [howie.lo,'Sur La Table','kitchen',coal,black,white,'W',0,0],
 [howie.hi,howie.name,'howie',black,white,coffee,'B',-4,howie.offset/(howie.hi-howie.lo)],
 [47.83,'PAPER SOURCE','gift',teal,0xd7e7df,teal,'B',5,0],
 [runs[5][3],'GOTT’S|ROADSIDE','gotts',iron,white,red,'H',3,null]
])
row(6,62.65,[
 [89.9,'GOTT’S|ROADSIDE','gotts',white,white,red,'H',3,gotts.offset/(gotts.hi-gotts.lo)],
 [99.1,'CHASE','bank',0x53616a,blue,white,'S',7,0],
 [111.9,'BOOKS INC.|THE WEST’S OLDEST INDEPENDENT BOOKSELLER','books',0x285249,teal,white,'B',-1,.045],
 [mamahuhu.hi,mamahuhu.name,'huhu',0x282724,0xfaf1da,0x014949,'H',1,mamahuhu.offset/(mamahuhu.hi-mamahuhu.lo)],
 [129.13,'Peet’s|COFFEE','peet',coffee,0xc49968,black,'B',-3,null]
])
row(7,0,[
 [peets.hi,'Peet’s|COFFEE','peet',coffee,0xc49968,black,'B',-3,peets.offset/(peets.hi-peets.lo)],
 [forEyes.hi,forEyes.name,'eyes',0x704d3a,coffee,white,'H',2,forEyes.offset/(forEyes.hi-forEyes.lo)]
])
row(8,0,[
 [6.62,'diptyque|PARIS','fragrance',black,black,white,'R',5,.17],
 [26.78,'LaBelle|HAIR SALON','hair',milk,coffee,white,'W',4,null]
])
// Building 3. Douce France and its neighbours below the second storey.
row(9,120.21,[
 [125.4,'jamba','juice',0x9f6036,0x4b3d2f,0xffe8bc,'H',-3,-.244],
 [140.4,'FILLMORE & 5TH','coat',coal,white,black,'N',9,.151],
 [165.6,'LaBelle|DAY SPAS & SALONS','spa',milk,coffee,white,'W',5,-.069],
 [169.8,'FRAMEBRIDGE','frame',0x364939,0x284536,white,'S',6,1.056/4.2],
 [174.3,'TENNIS|TOWN & COUNTRY','tennis',teal,0x25584e,lemon,'C',8,.212],
 [183.4,'JOHNNY WAS','silk',coffee,0x593531,white,'R',7,-.076],
 [187.9,'Alexander Daas|OPTICIANS','optical',iron,black,white,'R',3,-.185],
 [196.47,'Douce France|CAFÉ & BAKERY','douce',0x1e433c,0x203732,0xfbd477,'W',1,.178],
 [201.2,'COREPOWER|YOGA','yoga',iron,black,honey,'S',3,0,'105'],
 [205.6,'FASHIONPHILE|COMING SOON','forthcoming',black,coal,white,'H',6,0],
 [210.3,'BRIGGS & RILEY','bag',black,coffee,white,'S',3,.22],
 [218.86,'The Stanford Shop','stanford',white,0x9e6953,white,'B',0,-.128]
])
// Building 4. Services around a high vaulted pharmacy.
row(12,171.56,[
 [178.9,'The Penny|ICE CREAMERY','penny',white,0xf1cdcd,0x623c38,'W',2,.21],
 [185.1,'SWEET55|SWISS CHOCOLATES','swiss',black,black,milk,'L',4,-.216],
 [194.4,'CARDVAULT|BY TOM BRADY','cards',0xb6b2a9,0x141b20,white,'C',3,0],
 [202.5,'LAGREE|FITNESS CLUB','lagree',milk,milk,coal,'L',8,-.652/8.1,'126'],
 [223.82,'KOHLER|SIGNATURE STORE','bath',black,black,white,'H',-4,-.068]
],true)
row(13,17.19,[
 [26.1,'The Penny|ICE CREAMERY','penny',white,0xf1cdcd,0x623c38,'W',2,null],
 [33.21,'BOBA GUYS','boba',black,white,black,'H',5,.191],
 [56.5,'CVS pharmacy','cvs',0x504e4a,white,0xc31524,'H',-2,-.137],
 [64.3,'BOICHIK|BAGELS','bagel',0x3a4741,white,0x30596b,'B',7,boichik.offset/7.8],
 [80.54,'WILDSEED','wild',0x136865,white,0xa06939,'L',5,wildseed.offset/(wildseed.hi-wildseed.lo)]
])
row(14,171.56,[
 [190,'WILDSEED','wild',0x136865,white,0xa06939,'L',5,null],
 [198.6,'MANRESA BREAD','bread',black,white,black,'C',7,manresa.offset/8.6],
 [207.9,'HUDSON GRACE','home',black,black,white,'S',9,0],
 [227.89,'telefèric|BARCELONA','tapas',iron,white,0xa12921,'L',-1,-.112]
])
row(15,0,[[7.6,'HORSEFEATHER','horse',coal,0x39412f,milk,'R',5,.117]])
row(16,0,[[27.31,'HORSEFEATHER','horse',coal,0x39412f,milk,'R',5,null]])
row(17,0,[
 [8.24,'ROOST & ROAST','roast',coffee,0xb03522,white,'C',5,.157],
 [15.33,'SUSHI HOUSE','sushi',black,black,0xeee1c7,'S',9,-.128],
 [19.86,'PALMETTO|SUPERFOODS','bowl',white,white,0x553569,'B',-1,0],
 [25.437,'HATCHED','chicken',black,0xf0b326,black,'H',1,.157]
])
row(18,0,[
 [6.25,'Oren’s Hummus|EXPRESS','oren',teal,teal,white,'W',0,.143],
 [19.75,'ROOST & ROAST','roast',coffee,0xb03522,white,'C',5,null]
])


// Suite plates that appear over the parking bays. Leave missing numbers blank.
const addresses={
 0:[1,3,4,0,9,10,'13A','13B',0,15,16,18,20,'20B',21],
 3:[45,43,40,37,36,35,33],4:[49,50],5:[50,57,60,63,65],
 6:[65,67,74,75,77],7:[77,83],8:[34,33],9:[85,88,95,98,99,102,103,104,105,0,108,109],
 12:[121,123,125,126,127],13:[121,120,116,115,110],14:[110,138,135,130],
 15:[151],16:[151],17:[157,158,160,161],18:[162,157]
}
const index={}
for(let unit of units){
 const k=unit.run,i=index[k]||0
 unit.unit=String(addresses[k][i]||'')
 index[k]=i+1
}


// Rooms sharing an outside corner have a mitred floor and no dividing
// wall. With a straight reveal the end wall sits just behind the adjacent
// display glass. Determine the bevel from the actual change in heading.
for(let [a,b] of [[3,4],[4,5],[5,6],[6,7],[8,3],[12,13],[13,14],[16,15],[17,18]]){
 let u=units.find(q=>q.run===a&&Math.abs(q.at+q.w/2-runs[a][3])<.01)
 let v=units.find(q=>q.run===b&&Math.abs(q.at-q.w/2)<.01)
 let slope=Math.tan((runs[a][2]-runs[b][2])/2)
 if(!u||!v||slope<0||slope>1.1)throw Error('Unmatched corner '+a+'/'+b)
 // LuLu's kitchen has a straight side wall from the door to the
 // back cooler. Ruti ends against that wall along the full turn.
 if(a===3&&b===4){
  u.right=Math.tan(runs[a][2]-runs[b][2]);v.left=0
 }else u.right=v.left=slope
 u.shareRight=v.shareLeft=u.scene===v.scene
}
