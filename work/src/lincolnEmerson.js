// The short stretch of Emerson where it crosses Lincoln. Local +x in
// the entry and fence frames points right when viewed from the street.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,rng,tint,blend} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {sconce,stairRun,downspout} from './woodwork.js'
import {shell,barge,clipped,cedarFence} from './lincolnDetails.js'
import {strapLeaves} from './straps.js'
import {bush,tuft,pots,greens} from './garden.js'
import {sign} from './atlas.js'
const denim=0x354569,ink=0x222b46,indigo=0x303d5b,ivory=0xefe9dd,almond=0xcfc9ba
const soot=0x3a3332,earth=0x75543c,black=0x282628,clay=0xa05e45,white=0xeee8d6
const walnut=0x845838,ash=0xa49176,bark=0x5e4734
export const emersonTurn={50571:navyHouse}

export function emersonYards(data){
 if(!data.shrub)return
 const rem=[]
 for(let j=0;j<data.shrub.length;j+=3){
  let x=data.shrub[j]/8,z=data.shrub[j+1]/8
  if(x>=-41.196&&x< -8.711&&z>819.074&&z<834.345)continue
  if(x>=-40.32&&x< -9.04&&z>852.383&&z<867.86)continue
  if(x>=9.03&&x<30.31&&z>796.427&&z<814.36)continue
  rem.push(data.shrub[j],data.shrub[j+1],data.shrub[j+2])
 }
 data.shrub=rem
}

// The columns are deep shingled piers with flared shoulders and
// a thin horizontal cream joint immediately beneath the capital.
function capitals(q,x,l){
 const p=q.sub(x,.069)
 p.box(0,1.596,0,.654,2.571,.611,indigo,M.SHAKE)
 p.box(0,.364,0,.714,.558,.674,0x938978,M.STONE)
 p.box(0,.64,0,.707,.075,.663,almond,M.PLANK)
 p.box(0,2.896,0,.803,.163,.796,ivory,M.PLANK)
 p.box(0,3.051,0,.889,.157,.872,ivory,M.PLANK)
 if(!l)return
 p.box(0,2.622,0,.665,.041,.622,0x8b594b,M.PLANK)
 p.box(0,2.801,0,.718,.036,.695,almond,M.PLANK)
 p.box(0,2.968,0,.856,.038,.822,white,M.PLANK)
 p.box(0,.682,0,.678,.069,.638,0x645a4b,M.PLANK)
}
function entryBlue(q,l){
 const wine=0x832b30
 q.box(0,1.754,.02,1.174,2.234,.094,ivory,M.PLANK)
 q.front(0,1.711,.079,1.044,2.136,0x49332d)
 q.front(0,1.71,.091,.974,2.058,wine,M.PLANK)
 q.front(0,1.785,.102,.686,1.464,0x502225)
 q.front(0,1.785,.112,.611,1.391,0x8f9481,M.GLASS,[0,0,1,1])
 q.box(0,.694,.156,1.163,.066,.248,walnut,M.PLANK)
 q.box(0,.724,.236,1.168,.023,.136,0x97815b,M.METAL)
 if(l){
  for(let s of [-1,1]){
   q.box(s*.427,1.742,.115,.021,2.014,.021,0x96393c,M.PLANK)
   q.box(s*.297,1.785,.129,.032,1.424,.041,0x722828,M.PLANK)
   q.box(0,1.785+s*.69,.129,.636,.035,.041,0x913639,M.PLANK)
   q.box(0,1.785+s*.303,.116,.624,.018,.027,0x937f60,M.METAL)
  }
  q.box(-.4,1.626,.127,.093,.283,.036,black,M.METAL)
  q.pipe([-.393,1.721,.166],[-.393,1.573,.191],.019,0xa99363,M.METAL,.019,8)
  q.ball(-.396,1.75,.163,.037,0xb19861,M.METAL)
  q.front(0,.872,.118,.658,.178,0x772228,M.PLANK)
  q.front(0,.859,.127,.597,.132,0x963238,M.PLANK)
 }
}
function blueFront(f,i,w,l){
 if(i!==0)return false
 // The lower storey is cut away on the left. The porch sits behind
 // the main wall line, with the front door just left of the right post.
 const edge=-.833,recess=1.668,W=w*.5,post=-4.572
 f.box((W+edge)/2,1.743,-.082,W-edge,2.791,.164,denim,M.SHAKE,1)
 f.front((W+edge)/2,.178,.006,W-edge,.36,0x978e7b,M.STONE)
 f.box((edge-W)*.5,1.792,-recess-.09,W+edge,2.692,.184,indigo,M.SHAKE,1)
 f.sub(edge,-recess*.5,pi/2).front(0,1.758,0,recess,2.813,indigo,M.SHAKE)
 f.sub(-W+.016,-recess*.5,-pi/2).front(0,1.74,0,recess,2.822,indigo,M.SHAKE)
 f.box((edge-W)/2,.348,-.68,W+edge-.016,.686,2.036,ink,M.SHAKE,29)
 f.box((edge-W)/2,.68,-.67,W+edge+.024,.062,2.041,0x716457,M.PLANK)
 f.box((edge-W)/2,3.126,-.643,W+edge-.013,.168,2.031,ivory,M.PLANK,49)
 entryBlue(f.sub(-1.86,-recess+.024),l)
 sash(f,-3.285,2.347,-recess+.016,1.037,.586,1,ivory,l,-4,0x778183,true)
 capitals(f,post,l);capitals(f,-.811,l)
 const landing=f.sub(-1.88,.362)
 stairRun(landing,1.451,.704,4,.309,clay,ivory,l,false,false)
 f.box(-3.456,.833,.089,1.623,.892,.388,denim,M.SHAKE)
 f.box(-3.457,1.304,.081,1.664,.086,.483,ivory,M.PLANK)
 if(l){
  // A cream Adirondack chair just behind the porch rail.
  let seat=f.sub(-3.559,-.617,.235)
  seat.box(0,1.09,0,.624,.083,.57,ivory,M.PLANK)
  for(let s of [-1,1]){
   seat.box(.362*s,1.303,0,.147,.071,.666,ivory,M.PLANK)
   seat.box(.327*s,.978,.198,.078,.63,.079,almond,M.PLANK)
   seat.beam([.253*s,.718,-.374],[.253*s,1.189,.236],.076,.093,ivory,M.PLANK)
  }
  for(let k=-3;k<=3;k++)seat.beam([k*.072,1.09,-.213],[k*.091,1.691-.016*k*k,-.372],.068,.053,ivory,M.PLANK)
  sconce(f,-1.326,2.397,-recess,l)
 }
 const trim=0xebe5d8
 f.box(-2.71,3.16,.203,4.58,.204,.42,trim,M.PLANK)
 f.box(0,4.481,.049,w+.158,2.431,.159,indigo,M.SHAKE,13)
 // A shallow bellcast and a row of square-ended joists, below the
 // discontinuity between the upstairs and the ground floor.
 for(let [a,b,c,d] of [[3.7,3.404,.128,.156],[3.404,3.174,.156,.213]]){
  const X=W+.081
  f.b.quad(f.p(-X,b,d),f.p(X,b,d),f.p(X,a,c),f.p(-X,a,c),indigo,M.SHAKE,unit(-1,(d-c)/(a-b),0),[0,b/2.22,w/2.22,a/2.22])
 }
 f.box(0,3.153,.145,w+.16,.074,.226,almond,M.PLANK)
 f.box(2.293,.347,.037,5.378,.083,.091,ink,M.PLANK)
 sash(f,1.94,2.031,.019,2.63,1.316,2,ivory,l,5,0x858d81,true)
 for(let x of [-2.763,2.869])sash(f,x,4.473,.165,2.037,1.222,2,ivory,l,3,0x8e978e,true)
 if(!l)return true
 for(let j=0;j<8;j++)f.box(-.066+j*.674,3.066,.164,.198,.128,.204,ink,M.PLANK)
 for(let j=-8;j<=8;j++){
  const u=j*.695
  f.beam([u,5.673,-.082],[u,5.068,1.324],.109,.078,0x78634f,M.PLANK)
  f.box(u,5.074,1.324,.082,.107,.025,ivory,M.PLANK)
 }
 f.box(-.812,1.721,.391,.414,.163,.028,0xf4efe4)
 sign(f,-.812,1.721,.411,.368,.117,'1085',0x292e41,'Sans',670,5)
 for(let s of [-1,1]){
  const u=1.94+s*.652
  for(let k=-3;k<=3;k++)f.box(u+k*.148,2.372,.081,.013,.457,.019,0x9b937d,M.METAL)
  for(let k=-1;k<=1;k++)f.box(u,2.372+k*.139,.083,1.195,.013,.021,0x9b937d,M.METAL)
 }
 return true
}


function navyHouse(b,row,l,nav){
 const f=new Frame(b)
 // The walkway is aligned with the inset entry, slightly to the left
 // of centre when looking from the avenue.
 const gate=f.sub(9.662,801.899,pi/2)
 if(nav){
  nav.rect(gate,0,-6.831,1.56,1.282,.034)
  nav.rect(gate,-1.635,-7.639,1.77,.386,.033)
  nav.rect(gate,-3.081,0,4.517,.133,.054)
  nav.rect(gate,5.584,0,9.53,.133,.054)
  for(let u of [-.827,.827])nav.rect(gate,u,-.395,.142,.882,.061)
  nav.rect(f,16.894,811.431,.158,5.23,.058)
  nav.rect(f,25.333,813.443,17.23,.148,.04)
  return
 }
 const [q,e,back,n]=shell(b,50571,l,denim,ivory,0x6c6258,.35,M.SHAKE,M.ROOF,0x857667,blueFront)
 for(let p of [e,n]){
  for(let x of [-3.373,-.64,2.641]){
   sash(p,x,2.073,.019,1.412,1.229,2,ivory,l,3)
   sash(p,x,4.387,.017,1.312,1.29,2,ivory,l,3)
  }
  p.box(0,3.136,.023,9.239,.098,.19,ink,M.PLANK)
  barge(p.sub(0,1.068),11.688,5.13,2.371,almond,l)
  downspout(p,4.493,.124,5.206,indigo,l)
 }
 for(let x of [-3.419,0,3.358]){
  sash(back,x,2.047,.018,1.311,1.161,2,ivory,l,2)
  sash(back,x,4.573,.017,1.742,1.326,2,ivory,l,3)
 }
 for(let [x,z,y,w] of [[21.791,805.552,8.138,1.006],[23.697,798.916,7.864,.644]]){
  const t=f.sub(x,z,pi/2)
  t.box(0,y-1.1,0,w,2.2,.575,0x884536,M.BRICK)
  t.box(0,y,0,w+.106,.117,.685,0x9d644a,M.BRICK)
  t.box(0,y+.099,0,w+.197,.075,.781,0xb5a393,M.CONCRETE)
  if(l)for(let i of [-.197,.197])t.box(i*w,y+.163,0,w*.294,.136,.357,0x7e543e,M.TILE)
 }
 yardBlue(f,gate,l)
}
function yardBlue(f,q,l){
 // A strip of gravel under the boards, with a continuous brick run
 // to the steps. The two halves return at right angles to the path.
 for(let [x,w,n] of [[-3.081,4.517,2],[5.584,9.53,4]]){
  let t=q.sub(x,0)
  t.flat(0,.126,-.18,w+.076,2.031,0x99856c,M.GRAVEL)
  boardwalk(t,w,l,n)
 }
 for(let s of [-1,1]){
  boardwalk(q.sub(s*.822,-.451,s*pi/2),.897,l,1)
  q.flat(s*1.321,.129,-3.435,.991,5.056,0x72553d,M.SOIL)
  q.flat(s*.629,.135,-2.652,.104,6.976,0x95523f,M.BRICKWALK)
 }
 q.flat(0,.134,-2.652,1.153,6.972,0xaf654b,M.BRICKWALK)
 q.flat(0,.128,-5.189,4.133,2.047,0x6d5038,M.SOIL)
 entryArbor(q.sub(0,-.903),l)
 // Redwoods loom over the spreading shrubs on the north line.
 cedarFence(f.sub(16.894,811.431,pi/2),5.223,2.047,l,null,0x6a4934,.267)
 cedarFence(f.sub(25.333,813.443),17.23,1.95,l,null,0x7d553b,.337)
 cedarFence(f.sub(20.8,796.551,pi),17.86,1.831,l,null,0x805a43,.288)
 q.flat(0,.125,-7.129,7.882,1.316,0x846448,M.SOIL)
 if(!l)return
 const r=rng(1085.83)
 for(let [x,z,R,H,col] of [
   [-3.37,-2.167,1.529,2.213,0x496031],[-4.451,-1.118,1.034,1.712,0x536b32],
   [-1.866,-1.335,1.097,2.349,0x4a6929],[-2.836,-4.646,.636,1.159,0x6d7c41],
   [-3.163,-5.573,.722,.749,0x808334],[1.953,-4.519,.602,.508,0x585945],
   [2.457,-6.775,.633,.689,0x526937],[5.949,-6.332,.579,.849,0x69743e],
   [7.748,-4.856,.751,1.835,0x50733e],[7.966,-3.324,1.371,1.738,0x516333],
   [8.986,-2.421,1.342,2.286,0x52653a],[9.415,-5.227,.927,1.831,0x384a25]
 ])bush(q,x,.124,z,R,H,col,r,l,x===-1.866?0xd36243:0)
 for(let s of [-1,1])for(let j=0;j<8;j++){
  let x=s*r.b(.932,1.212),z=-1.246-j*.604
  bush(q,x,.129,z,r.b(.229,.393),r.b(.237,.479),r.pick(greens),r,l,j===6?0xd99878:0)
 }
 // The lanky rose has gone almost bare over the right side of the
 // cedar fence. Fine canes still stand out against the dark house.
 for(let i=0;i<7;i++){
  const u=q.sub(2.673,-1.294)
  let a=[.06*cos(i),.147,.06*sin(i)]
  const angle=i*2.118
  for(let j=0;j<6;j++){
   const tip=[(j+.54)*.134*cos(angle)+r.b(-.08,.08),a[1]+r.b(.17,.301),r.b(-.14,.14)+sin(angle)*j*.074]
   u.pipe(a,tip,.024-j*.0032,0x785238,M.BARK,.022-.0032*j,5)
   if(j>=3){
    let b=[tip[0]+r.b(-.217,.248),tip[1]+r.b(.19,.337),tip[2]+r.b(-.051,.139)]
    u.pipe(tip,b,.009,0x7a5437,M.BARK,.0036,5)
    if(r()<.48)u.b.spray(u.p(...b),pi/2,.399,.197,.213,r.b(-1,1),r.pick([0x788639,0xc49446,0x965a2e]),M.SHRUB,[-.914,.193,.231])
   }
   a=tip
  }
 }
 if(l===2){
  for(let [x,z,h] of [[4.371,.391,.83],[5.072,.433,.374],[6.976,.422,.783],[-4.437,.307,.472],[7.692,.498,.471],[2.648,-.614,.637]])strapLeaves(q,x,.113,z,h*.565,h,0x738839,r)
  for(let j=0;j<32;j++){
   const x=r.b(-4.78,9.961)
   if(abs(x)>.78)tuft(q,x,.123,r.b(.159,.617),.152,r.b(.094,.286),0x706d40,r)
  }
 }
}


// Vertical western red cedar, age streaks in the lower boards and
// individual caps where the low fence returns into the entrance.
function boardwalk(q,span,l,posts){
 const foot=0x75533d
 q.box(0,.632,0,span,.943,.063,0x59402e,M.PLANK)
 q.box(0,.198,0,span,.172,.121,foot,M.PLANK)
 q.box(0,1.112,0,span+.034,.062,.174,ash,M.PLANK)
 for(let j=0;j<=posts;j++){
  const u=(j/posts-.5)*span
  q.box(u,.645,0,.128,1.133,.156,walnut,M.PLANK)
  if(!l)continue
  q.box(u,1.227,0,.197,.041,.207,0xb8956e,M.PLANK)
  q.box(u,1.265,0,.146,.036,.16,ash,M.PLANK)
  q.box(u,.642,.083,.081,1.088,.012,0x825c47,M.PLANK)
 }
 if(!l)return
 const count=round(span/.169),r=rng(span+88.261)
 for(let j=0;j<count;j++){
  let u=(j+.5)*span/count-span/2,w=span/count-.005
  let hue=r.pick([0x935c38,0x99674a,0x9f6945,0x94603f,0x866549,0xa16843])
  let col=tint(hue,r.b(.88,1.21)),z=r.b(.037,.042)
  q.front(u,.673,z,w,.811,col,M.PLANK,null,[.53,.47,1,.96])
  if(l!==2)continue
  q.box(u+w/2-.008,.659,z+.002,.016,.782,.018,tint(hue,.792),M.PLANK,13)
  for(let y of [.338,1.017]){
   q.box(u+.028,y,z+.007,.011,.011,.009,0x635446,M.METAL)
   q.box(u-.029,y,z+.007,.011,.011,.009,0x544735,M.METAL)
  }
 }
}
function entryArbor(q,l){
 for(let x of [-.835,.835]){
  q.box(x,1.301,0,.127,2.427,.128,0x885736,M.PLANK)
  q.box(x,.364,0,.144,.521,.139,0x624630,M.PLANK)
  q.box(x,2.477,0,.146,.181,.156,0x966d51,M.PLANK)
  if(l){
   q.box(x,2.501,0,.178,.139,.398,0xb18a63,M.PLANK)
   q.box(x,2.296,.068,.038,.071,.014,0x6d5843,M.IRON)
   q.pole(x,.077,2.315,.02,.014,0x988b77,M.METAL)
   q.beam([x,2.214,.038],[x*.713,2.502,.038],.052,.064,0x896a4e,M.PLANK)
  }
 }
 for(let s of [-1,1])q.box(0,2.568,s*.211,2.289,.095,.068,0x998871,M.PLANK)
 for(let k=-4;k<=4;k++)q.box(.237*k,2.644,0,.053,.077,.664,0x948675,M.PLANK)
 if(!l)return
 const r=rng(302)
 // One heavy woody runner forks above the cap. Sparse leaves and
 // smaller stems survive the turn of the season on the outer wires.
 for(let flip of [-1,1]){
  let a=[flip*.921,.166,.111]
  for(let k=1;k<22;k++){
   const n=k/12,h=min(1,n),t=max(0,n-1)
   const c=[flip*(.89+.071*sin(n*15)-1.119*t),.167+h*2.497+r.b(-.041,.077),.113+.083*cos(n*13.57)]
   q.pipe(a,c,.0225-k*.00074,bark,M.BARK,.0219-k*.00074,6)
   if(k>4&&r()<.71){
    let s=[c[0]+flip*r.b(-.21,.205),c[1]+r.b(.064,.213),c[2]+r.b(-.061,.19)]
    q.pipe(c,s,.009,0x796249,M.BARK,.005,5)
    if(r()<.53||flip<0){
     let tone=r.pick([0x697b41,0xc79b48,0xb86a35,0x8b923d,0x91a153])
     q.b.spray(q.p(...s),pi/2,.36,r.b(.208,.424),r.b(.156,.309),r.b(-1,1),tone,M.SHRUB,[-.866,.46,.115])
    }
   }
   a=c
  }
 }
}

