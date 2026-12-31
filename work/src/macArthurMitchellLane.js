// Caltrain side of 400 Mitchell, the small parking lot behind it and
// the short road that narrows into the existing shared trail.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {specs} from './motors.js'
import {bush,tuft} from './garden.js'
import {accessible,space} from './macArthurLot.js'
import {post,signPanel,signboard} from './macArthurStreet.js'
import {box,curve,rev,surf,curb,slabJoints,paint,striped,grate,concrete,cream,walk,top} from './macArthurPaving.js'
import {quarryPaving,quarryApproach} from './macArthurParkTrail.js'
const fast=[
 [-276.663,-130.351],[-276.712,-138.799],[-276.77,-147.448],[-276.711,-169.326],
 ...curve([-276.683,-172.031],[-276.681,-174.701],[-276.98,-175.043],[-279.515,-175.042],6)
]
const apron=[
 fast.at(-1),[-290.37,-175.007],[-297.429,-175.154],[-305.186,-175.332],[-305.213,-177.733],[-314.012,-177.778],
 [-314.872,-178.538],[-314.984,-184.383],[-315.089,-193.417],[-315.072,-198.289],[-313.84,-198.728],
 [-288.991,-198.727],[-288.285,-198.142],[-288.154,-193.734],[-287.634,-192.512],
 [-286.463,-191.983],[-285.441,-191.205],[-285.231,-187.486],[-286.578,-186.498],
 [-286.477,-184.911],[-285.329,-183.641],[-279.563,-183.518]
]
const shared=[
 ...curve(apron.at(-1),[-277.737,-183.318],[-276.738,-185.732],[-276.672,-188.418]),
 [-276.63,-194.771],[-276.232,-198.422],[-275.45,-202.063]
]
const east=[
 [-270.413,-130.37],[-270.386,-146.208],[-270.394,-158.499],[-270.419,-176.48],
 [-270.72,-183.493],[-271.082,-190.349],[-271.181,-196.663],[-271.578,-202.063]
]
const ring=[...fast,...apron.slice(1),...shared.slice(1),...rev(east)]
const front=[
 [-278.394,-138.842],[-278.887,-141.611],[-278.91,-155.37],[-285.502,-155.421],
 [-285.528,-157.041],[-278.956,-157.074],[-278.937,-171.919],[-279.218,-172.674],[-279.515,-172.827]
]
// Splayed stalls, access aisle and sidewalk at the northeast service door.
const angle=pi*.5+.145
const rowX=-314.76,stall=2.592,entry=3.197
const nearer=new Frame(null,-298.032,-180.696,.145)
export const northBays=[],northCars=[]
for(let j=0;j<10;j++){
 const x=rowX+stall*(j+.5)
 northBays.push([x,-195.548,-pi/2,stall,5.447,false,j===9])
 if(j===0)northCars.push([x-.042,-195.486,-pi/2+.032,4,0xd0d3ca,.127])
 if(j===4)northCars.push([x+.058,-195.336,pi/2-.022,2,0xe5e3d7,.127])
 if(j===7)northCars.push([x-.021,-195.274,-pi/2+.009,6,0xb8c1c6,.127])
}
const access=nearer.sub(-3.029,0)
northBays.push([access.x,access.z,angle,entry,5.872,true,true])
for(let j=0;j<2;j++){
 const a=nearer.sub(j*2.761,0)
 northBays.push([a.x,a.z,angle,2.761,5.872,false,false])
 if(j===1)northCars.push([a.x+.079,a.z-.156,angle+.016,7,0xe2e2de,.127])
}
const moves={
 '-285,-183':[-284.259,-187.647],'-278,-181.5':[-278.49,-186.331],
 '-274.25,-205.25':[-278.35,-204.493],'-279.5,-196.5':[-280.312,-195.233]
}
export function mitchellSurvey(data){
 if(data.mitchell400)return
 data.mitchell400=true
 // Replace the approximate five-point lot before procedural placement.
 data.lots=data.lots.filter(([,p])=>!(p[0]===-289.02&&p[1]===-198.02))
 // Road crossings and curb cuts refer to the original surface indices.
 // Splicing this lot would move later sidewalks out from under their cuts.
 const index=data.s.findIndex(([k,p])=>k===6&&p[0]===-288.85&&p[1]===-192.27)
 if(index<0)surf(data,6,ring)
 else data.s[index]=[6,ring.flat()]
 surf(data,2,[...fast.slice(1),...rev(front)])
 surf(data,2,box(-304.831,-176.946,-288.243,-171.941))
 surf(data,2,box(-313.824,-177.789,-305.232,-174.947))
 surf(data,2,box(-314.251,-169.711,-312.253,-150.42))
 surf(data,2,box(-313.115,-140.604,-305.489,-137.324))
 for(let t of data.t){
  const p=moves[t[0]+','+t[1]]
  if(p)[t[0],t[1]]=p
 }
 // Two trees inside the open court, confirmed in ground-normalized returns.
 data.t.push([-297.459,-151.675,5,9.654,3.17,.233,3,0,[5,0,0,0,0,0,0],''])
 data.t.push([-297.217,-160.691,3,10.844,3.105,.244,3,0,[3,0,0,0,0,0,0],''])
 quarryPaving(data)
}
function sharrow(f){
 const c=0xe3dec9,h=.133
 const stripe=(points,w)=>{
  const line=points.map(([x,z])=>{const [X,,Z]=f.p(x,0,z);return [X,Z]})
  paint(f.b,line,c,w,h)
 }
 for(let z of [-1.35,-.985])stripe([[-.536,z+.362],[0,z],[.536,z+.362]],.125)
 for(let s of [-1,1]){
  const dot=x=>[s*.397+.274*cos(x),.638+.274*sin(x)]
  stripe(Array.from({length:18},(_,j)=>dot(2*pi*j/17)),.046)
 }
 stripe([[-.397,.638],[-.204,.213],[.217,.213],[-.079,.638],[-.397,.638]],.048)
 stripe([[-.08,.638],[-.203,.057]],.048)
 stripe([[-.311,.052],[-.087,.052]],.049)
 stripe([[.397,.638],[.176,.02],[.286,.02],[.35,.095],[.325,.167]],.048)
}
function pavement(b,_,l){
 const f=new Frame(b)
 curb(b,fast,concrete,.151)
 curb(b,east,concrete,.146,([x,z])=>z< -192?.142:top)
 curb(b,apron.slice(1,6),concrete,.136,([x])=>x> -304?.145:.181)
 curb(b,apron.slice(5,9),concrete,.144)
 curb(b,apron.slice(11),concrete,.153)
 curb(b,shared,concrete,.142,([x,z])=>z< -192?.142:top)
 striped(nearFrame(b,-5.776,.056),2.223,5.744,8,0xdab242,.1316)
 paint(b,[[-304.134,-184.515],[-304.47,-177.403],[-302.546,-177.039],[-299.958,-177.234]],0xebc646,.122)
 paint(b,[[-292.453,-177.399],[-290.332,-178.867],[-289.368,-181.279]],cream,.107)
 const e=new Frame(b,-301.456,-177.131,pi-.084,walk)
 accessible(e,l)
 sharrow(f.sub(-272.027,-133.624))
 sharrow(f.sub(-275.032,-175.085,pi))
 if(!l)return
 slabJoints(b,[[-276.712,-138.799],[-276.771,-155.228]],-2.097,2.251)
 slabJoints(b,[[-276.728,-157.267],[-276.685,-174.452]],-2.047,2.251)
 slabJoints(b,[[-285.342,-155.436],[-277.981,-155.366]],-1.619,1.513)
 slabJoints(b,[[-304.79,-176.804],[-288.517,-176.834]],4.16,2.008)
 for(const [x,z]of [[-277.801,-166.256],[-277.84,-159.985]]){
  f.pole(x,z,.139,.012,.205,0x7c7768,M.METAL,.202,15)
  f.pole(x,z,.149,.009,.177,0x958c78,M.METAL,.175,15)
 }
 for(const z of [-148.484,-173.891,-196.373])grate(f.sub(-271.422,z,-pi/2),l)
 const R=rng(1773)
 for(let i=0;i<18;i++){
  tuft(f,R.b(-287.01,-285.437),.107,R.b(-191.25,-185.825),R.b(.229,.447),R.b(.2,.497),R.pick([0x7d7821,0x788452,0xada264]),R)
 }
 for(let i=0;i<9;i++)bush(f,-314.26-i*.132,.104,-145.801+i*.672,R.b(.453,.869),R.b(.51,1.033),R.pick([0x536b34,0x53684c,0x58834d]),R,l)
}
function nearFrame(b,x,z){
 const p=nearer.sub(x,z)
 return new Frame(b,p.x,p.z,p.a)
}
function notice(q,l){
 post(q,2.258,.03,l)
 signPanel(q,1.914,.337,.518,null,0xe0dec9)
 q.front(0,2.076,.078,.301,.145,0x9a3930,M.METAL)
 if(l){
  for(let i=0;i<6;i++)q.front(0,1.942-i*.031,.079,.204+.041*sin(i),.011,0x4d5647)
  q.front(0,2.072,.079,.201,.046,0xf1e3cc)
 }
}
export function mitchellGrounds(world,insert){
 const g=world.nav
 insert(-292,-166,pavement,null,47)
 for(let v of northBays)insert(v[0],v[1],space,v,3.776)
 world.lotCars.push(...northCars)
 for(let [x,z,a,k]of northCars){
  const [w,d]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,w-.119,d-.07,.081)
 }
 g.disc(-301.456,-177.131,.05)
 signboard(world,insert,[[notice,-276.826,-153.367,-pi*.5],[notice,-277.005,-164.582,-pi*.5]])
 quarryApproach(world,insert)
}
