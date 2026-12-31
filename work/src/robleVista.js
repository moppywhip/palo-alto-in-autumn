// 220 Palo Alto Avenue. The paired gables face the creek. An offset
// link connects them to the flat roof behind the garden terraces.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {chair} from './props.js'
import {pots} from './garden.js'
import {creekLanding,poolLanding,steel,white,wall,first,tier,robleGarden,eastWalk} from './robleCourt.js'

const sand=0xcabf9f,mortar=0xd6ceb5,shade=0x716757,clay=0x815242
const edge=0x526264,aluminum=0xbaa893,rim=0x727a79
const front=-563.274,back=-530.462
const center=70.253
const facade=b=>new Frame(b,center,front,pi)
const garden=b=>new Frame(b,70.292,back)
const bronze=0x514435
const windowPanes=[0x596063,0x6d776d,0x574f45,0x626e74,0x777e7e]
const curtains=[0xd2c7b4,0x998d76,0x899093,0xb3aaa0,0xabb1ae]

// A typical opening has either a slider and a fixed pane or two small
// sliding leaves between fixed lights. Furnishings have a separate
// random stream from the one that controls drapes and blind positions.
function slider(q,x,y,w,h,n,l,seed){
 const r=rng(seed),pane=r.pick(windowPanes),cover=r.pick(curtains)
 const open=r.b(.14,1.16),base=y-h/2,sw=w/n
 q.front(x,y,.016,w+.153,h+.13,shade,M.METAL)
 q.front(x,y,.022,w+.044,h+.059,white,M.METAL)
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)/2)*sw
  const blind=i===0&&open>.651||open>.961
  q.front(u,y,.031,sw-.042,h-.038,blind?cover:pane,blind?M.BLINDS:M.WINDOW)
  if(!l)continue
  const d=h*Math.min(.98,open)
  if(!blind&&d>.32)q.front(u,base+h-d/2,.048,sw-.046,d,cover,M.BLINDS)
  if(l===2&&i)q.box(u-sw*.5,y,.072,.041,h,.049,aluminum,M.METAL,13)
 }
 if(!l)return
 q.box(x,base-.034,.081,w+.182,.067,.168,mortar,M.STUCCO)
 q.box(x,base+h+.061,.079,w+.182,.073,.16,aluminum,M.METAL)
 for(const s of [-1,1])q.box(x+s*(w+.066)*.5,y,.064,.071,h+.039,.119,white,M.METAL,13)
 if(l===2&&h>2){
  const v=x+(n===2?.056:-w*.166)
  q.box(v,base+.984,.131,.026,.262,.062,bronze,M.METAL)
 }
}

// The balcony edge recedes at every other bay. Leave air under the
// projecting slab with true side returns on the deeper sections.
function barrier(f,w,l){
 f.box(0,1.004,0,w,.059,.077,steel,M.METAL)
 f.box(0,.093,0,w,.038,.047,steel,M.METAL)
 const n=Math.ceil(w/1.668)
 for(let j=0;j<=n;j++)f.box((j/n-.5)*w,.498,0,.053,1.001,.053,steel,M.METAL,13)
 const k=Math.ceil(w/(l===2?.129:l?.219:.393))
 for(let i=1;i<k;i++)f.box(w*(i/k-.5),.541,0,l===2?.017:.023,.897,.022,steel,M.IRON,13)
}
function ledge(q,a,b,d,l,opening=false){
 const w=b-a,x=(a+b)*.5
 q.box(x,-.091,d*.5-.026,w,.182,d+.06,mortar,M.CONCRETE)
 q.box(x,-.119,d+.032,w,.194,.068,rim,M.METAL,55)
 if(l)q.box(x,-.034,d+.064,w+.025,.032,.067,edge,M.METAL,31)
 if(opening){
  const i=opening[0],j=opening[1]
  if(i-a>.121)barrier(q.sub((a+i)*.5,d-.054),i-a,l)
  if(b-j>.121)barrier(q.sub((j+b)*.5,d-.054),b-j,l)
 }else barrier(q.sub(x,d-.054),w-.074,l)
}
function light(f,x,l){
 if(!l)return
 f.box(x,2.146,.152,.158,.333,.119,steel,M.METAL)
 f.box(x,2.16,.218,.112,.193,.079,0xffe6b5,M.GLOW)
 if(l===2)for(const y of [2.082,2.218])f.box(x,y,.258,.123,.018,.018,steel,M.METAL)
}
function terrace(f,x,l,seed,d,g=null){
 if(!l)return
 const r=rng(seed)
 if(seed%4){
  const scale=r.b(.661,1.092),z=Math.min(d-.371,1.08)
  if(g)g.post(f,x,z,.347*scale)
  else pots(f,x,z,r,l,scale,seed%5?0:0xc75b50,.01)
 }
 if(l<2||seed%3===2)return
 const q=f.sub(x+(x<0?1.262:-1.268),.684,x<0?-.241:.253)
 if(g){
  g.rect(q,0,0,.424,.447,.036)
  if(d>1.83)g.rect(q,.884,.123,.424,.447,.036)
  return
 }
 const cloth=r.pick([0x435456,0xcab18a,0x7a4c3b,0x60584a,0xd5cbbd])
 chair(q,2,cloth,steel)
 if(d>1.83)chair(q.sub(.884,.123,.46),2,cloth,steel)
}

// The north wall has a narrow central stair and broad end bays.
// The raised front walk meets the western door, to the right of the sign.
function creekFace(b,l){
 const f=facade(b),half=12.093
 for(let i=0;i<3;i++){
  const q=f.sub(0,0,0,first+i*tier)
  q.front(0,i===2?1.084:1.248,-.022,24.192,i===2?2.308:2.568,wall,M.STUCCO)
  for(const s of [-1,1]){
   slider(q,3.983*s,1.161,3.141,2.202,3,l,499+i*5+s)
   if(!(s>0&&!i))slider(q,9.131*s,1.274,2.96,1.383,3,l,287+i*3+s)
   light(q,6.062*s,l)
   const corner=7.024*s,deep=2.184,short=1.312
   const a=1.177*s
   ledge(q,Math.min(a,corner),Math.max(a,corner),deep,l)
   const opening=(s===1&&!i)?[center-creekLanding.x-creekLanding.w*.5,center-creekLanding.x+creekLanding.w*.5]:null
   ledge(q,Math.min(corner,half*s),Math.max(corner,half*s),short,l,opening)
   barrier(q.sub(half*s,(short-.064)*.5,pi/2),short-.05,l)
   barrier(q.sub(corner,(deep+short)*.5-.054,pi/2),deep-short-.035,l)
   q.box(corner,1.273,.971,.149,2.597,1.977,0xb6ad93,M.STUCCO,15)
   terrace(q,5.598*s,l,78+i*4+s,deep)
   if(s<0||i)terrace(q,10.772*s,l,77+i*3+s,short)
   if(l){
    q.box(s*6.991,1.242,deep-.016,.112,2.564,.124,rim,M.METAL,13)
    q.box(s*1.22,1.241,deep-.056,.092,2.548,.105,edge,M.METAL,13)
   }
  }
  const w=2.331
  q.box(0,1.249,.68,w,2.66,1.428,sand,M.STUCCO,13)
  q.box(0,-.108,.688,2.356,.239,1.466,rim,M.CONCRETE)
  const t=q.sub(0,1.414)
  if(i)slider(t,0,1.404,1.718,.887,2,l,103+i)
  else t.front(0,1.237,.024,w-.101,2.521,clay,M.BRICK)
  if(l)for(const s of [-1,1])t.box(s*1.123,1.241,.054,.079,2.56,.11,edge,M.METAL)
 }
 entry(f.sub(center-creekLanding.x,0,0,first),l,true)
}

function entry(f,l,north){
 f.front(0,1.167,.025,2.412,2.372,shade,M.STUCCO)
 f.front(0,1.171,.033,2.122,2.334,bronze,M.METAL)
 f.front(.034,1.158,.057,1.049,2.276,0x35312e,M.PLANK)
 for(const s of [-1,1])f.front(s*.82,1.147,.049,.364,2.167,0x54504a,M.WINDOW)
 if(north)f.front(.036,1.409,.064,.848,1.379,0x343739,M.WINDOW)
 if(!l)return
 for(let x of [-1.057,-.541,.605,1.06])f.box(x,1.15,.107,.066,2.317,.114,edge,M.METAL)
 f.box(.354,1.043,.17,.038,.472,.073,aluminum,M.METAL)
 f.box(0,2.278,.096,2.126,.117,.163,steel,M.METAL)
 light(f,1.478,l)
}

function poolFace(b,l){
 const f=garden(b),door=poolLanding.x-f.x,half=12.765
 for(let i=0;i<3;i++){
  const q=f.sub(0,0,0,first+i*tier)
  q.front(0,i===2?1.423:1.248,-.022,2*half,i===2?2.883:2.568,sand,M.STUCCO)
  for(let s of [-1,1]){
   const offset=s<0?-.27:.127
   slider(q,9.487*s+offset,1.263,3.238,1.482,3,l,11+i*17+s)
   slider(q,3.944*s+offset,1.163,3.096,2.241,3,l,507+i*3+s)
   terrace(q,s*5.422,l,41+i*5+s,2.179)
   if(i===2||s<0)terrace(q,s*10.842,l,3+i*3+s,1.711)
   light(q,6.158*s,l)
   for(const a of [6.843,12.654]){
    const d=i===2?1.763:i===1?2.296:2.891
    q.box(s*a,1.244,.5*d-.031,.157,2.624,d+.043,mortar,M.STUCCO)
    if(l)q.box(s*a,1.259,d-.027,.088,2.623,.089,rim,M.METAL)
   }
  }
  if(!i)entry(q.sub(door,0),l,false)
  else slider(q,0,1.537,1.419,.763,2,l,13+i)
  const d=i===2?2.65:i===1?3.673:4.424
  ledge(q,-half,half,d,l,i===0?[door-poolLanding.w*.5,door+poolLanding.w*.5]:null)
  if(i<2)for(let x of [-6.862,6.831]){
   if(l)q.box(x,1.24,d-.078,.102,2.533,.104,rim,M.METAL,13)
   barrier(q.sub(x,(d+2.942)*.5-.055,pi/2),d-2.992,l)
  }
  for(const s of [-1,1])barrier(q.sub(s*(half-.047),(d-.041)/2,pi/2),d-.107,l)
 }
}

// Finger spaces in the two long elevations carry the escape windows
// and stair landings. The lower level is set back behind brick piers.
const bars=[
 [58.167,82.339,front,-551.024,9.823],
 [59.231,81.263,-551.024,-546.939,10.173],
 [58.263,82.593,-546.939,-542.082,10.392],
 [65.558,75.047,-542.082,-540.735,10.361],
 [57.515,83.082,-540.735,back,10.387]
]
function flanks(b,l){
 const f=new Frame(b)
 for(const [i,[x,X,z,Z,h]]of bars.entries()){
  const u=(x+X)/2,v=(z+Z)/2
  f.box(u,first+(h-first)/2,v,X-x,h-first,Z-z,wall,M.STUCCO,12)
  f.box(u,first/2-.084,v,X-x-.347,first-.121,Z-z-.104,clay,M.BRICK,15)
  f.box(u,first-.079,v,X-x+.153,.186,Z-z+.018,mortar,M.CONCRETE,13)
  if(i){
   const [a,A]=bars[i-1]
   for(const [m,n]of [[a,x],[X,A]]){
    const start=Math.min(m,n),end=Math.max(m,n)
    if(l)f.box((start+end)/2,first-.076,z,end-start,.184,.115,rim,M.STUCCO)
    f.box((start+end)/2,(first+h)*.5,z,end-start,h-first,.044,wall,M.STUCCO,3)
   }
  }
  for(let s of [-1,1]){
   const p=f.sub(s>0?X:x,v,-s*pi/2)
   for(let j=0;j<3;j++){
    const q=p.sub(0,0,0,first+tier*j)
    const base=73+i*13+j*17+s
    if(i===0||i===4){
     const w=(Z-z)/2
     slider(q,s*(w-2.631),1.343,2.451,1.284,3,l,base)
     slider(q,-s*(w-2.184),1.344,1.864,1.157,2,l,base+1054)
     if(l)q.box(0,1.032,.06,.164,2.663,.174,sand,M.STUCCO)
    }else if(i!==3)slider(q,0,1.483,i===1?.892:1.611,1.056,i===1?1:2,l,base)
   }
   if(l&&i!==3){
    const t=(Z-z)*.5-.184
    p.pipe([t,.176,.105],[t,h-.134,.105],.049,edge,M.METAL)
    for(let y of [.474,2.541,5.246,7.81])p.box(t,y,.083,.151,.046,.198,aluminum,M.METAL)
    if(i===0||i===4)for(let x of [-2.073,2.073]){
     p.box(x,1.219,-.131,2.391,1.054,.133,bronze,M.METAL)
     if(l===2)for(let k=0;k<=10;k++)p.front(x,.75+k*.091,-.047,2.213,.046,shade,M.METAL)
    }
   }
  }
 }
 const q=garden(b)
 q.box(0,first*.5,-.61,25.584,first-.062,1.219,wall,M.STUCCO,13)
 for(let x of [-11.61,-7.04,-2.147,2.123,6.906,11.682]){
  q.box(x,.977,1.761,.334,1.968,3.47,mortar,M.STUCCO,13)
  if(l)q.box(x,1.781,2.046,.384,.286,4.126,rim,M.STUCCO)
 }
}

function pitched(f,l){
 // The twin ridges are closer to their outside eaves than to the
 // flat link between the two blocks. The central vent stands proud.
 const y=9.832,h=1.768,w=5.744,d=14.848,trim=0x48585b
 const g=f.b
 const p=f.p(0,y+h,d/2),q=f.p(0,y+h,-d/2)
 for(const s of [-1,1]){
  const a=f.p(w*s,y,d/2),b=f.p(w*s,y,-d/2)
  g.quad(p,q,b,a,tint(0x605952,s>0?1:.928),M.ROOF,[f.u*s*.294,.956,f.v*s*.294])
  f.box(w*s,y-.061,0,.126,.193,d+.017,trim,M.METAL)
  for(const t of [-1,1]){
   const z=t*(d/2-.06)
   f.beam([w*s,y,z],[0,y+h,z],.171,.163,trim,M.METAL)
   if(l)f.beam([w*s,y-.071,z],[0,y+h-.071,z],.076,.168,edge,M.METAL)
  }
 }
 f.flat(0,y-.089,0,w*2,d,0x9a896a,M.PLANK)
 for(const t of [-1,1]){
  const face=f.sub(0,t*(d/2-.582),t>0?0:pi)
  g.tri(face.p(-w,y-.072,0),face.p(w,y-.072,0),face.p(0,y+h,0),sand,M.STUCCO,[-face.v,0,face.u])
  face.box(0,y,.081,w*2,.144,.397,edge,M.METAL)
  if(l){
   face.front(0,y+.484,.035,1.574,.618,shade,M.IRON)
   for(let i=0;i<=8;i++)face.box(0,y+.177+i*.076,.073,1.642,.037,.092,tint(white,.85),M.PLANK,31)
  }
 }
 f.box(0,y+h,.009,.146,.106,d+.053,trim,M.METAL)
}

function roof(b,l){
 const f=new Frame(b)
 for(const x of [63.423,77.219])pitched(f.sub(x,-557.844,pi),l)
 const caps=[
  [70.266,-558.38,4.563,13.095,10.701],[70.262,-548.8,22.587,4.465,10.338],
  [70.431,-544.462,24.688,4.889,10.57],[70.269,-541.423,9.634,1.393,10.538],
  [70.286,-534.55,25.92,12.397,10.585]
 ]
 for(const [x,z,w,d,h]of caps){
  f.box(x,h-.153,z,w,.276,d,0xc5bfb1,M.ROOF)
  for(const s of [-1,1])f.box(x+s*w/2,h-.071,z,.091,.267,d+.091,mortar,M.STUCCO,31)
 }
 f.box(70.268,10.294,-528.293,25.823,.401,.141,edge,M.METAL)
 f.box(70.268,10.185,-529.142,25.795,.143,1.729,sand,M.STUCCO)
 f.box(70.269,10.14,-557.888,3.34,.898,14.318,wall,M.STUCCO)
 f.box(70.278,10.926,-563.748,2.081,1.097,1.96,sand,M.STUCCO)
 f.box(70.278,11.497,-563.748,2.211,.173,2.113,edge,M.METAL)
 if(!l)return
 const r=rng(81219)
 for(let [x,z,y]of [[66.842,-558.835,10.798],[74.011,-559.423,10.986],[65.234,-545.324,10.518],
  [73.113,-545.073,10.512],[61.133,-536.496,10.514],[70.231,-536.134,10.574],[76.366,-536.256,10.572]]){
  const h=r.b(.513,.772)
  f.box(x,y+h/2-.184,z,.983,h+.369,.821,0xb4a997,M.METAL)
  f.pole(x,z,y+h,.162,.317,steel,M.METAL,.312,10)
  f.box(x,y+h+.174,z,.782,.046,.724,white,M.METAL)
 }
}

function draw(b,_,l){
 b.poly([eastWalk],.148,0xb7ad9a,M.AGGREGATE)
 if(l){
  const f=new Frame(b)
  for(let j=0;j<29;j++)f.flat(83.596+.005*j,.151,-570.388+j*1.551,1.199,.017,0x726757,M.MATTE)
 }
 flanks(b,l)
 roof(b,l)
 creekFace(b,l)
 poolFace(b,l)
}

function walls(g){
 const f=new Frame(null)
 for(let [x,X,z,Z]of bars)g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z,.038)
 for(let s of [-1,1])terrace(garden(null),s*5.422,2,41+s,2.179,g)
 robleGarden.walls(g)
}
export const robleVista={id:57454,draw,walls,prepare:robleGarden.prepare,extra:robleGarden.extra,
 grade:robleGarden.grade,extent:[54.812,-579.109,85.622,-508.101]}
