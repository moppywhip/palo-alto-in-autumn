// Service court behind the sidewalk on Alma. Bay pitch is measured
// along the fence. The cars are oblique to it by just under 60 degrees.
import {M,pi,sin,cos} from './palette.js'
import {Frame} from './mesh.js'
import {surveyAprons} from './surveyAprons.js'
import {specs} from './motors.js'
import {space,accessible} from './macArthurLot.js'
import {cart} from './eastHomeParts.js'
import {almaFrame,half,clinicDoor,wingStart,clinicOutline} from './almaClinic.js'

const chalk=0xe1e0dc,bar=0x989b98,shade=0x757675,slate=0x313132
const mat=M.METAL,dusk=0x454447,safety=0xe2ac3b,bone=0xe4decb,sill=0xb5ac9e,trim=0xa7a9a6
const pair=[-1,1],court=b=>almaFrame(b).sub(half,0,-pi/2)
const go=1.012,pitch=3.052,base=-159.004
const bay=i=>[base+pitch*i,-365.507+i*.019]
const width=pitch*sin(go),length=5.506
const sideDoors=[14.936,23.341]
const vehicles=[
 [0,1,0xd9d8cf,-.021],[1,4,0x333333,.017],[2,2,0x2e6590,-.008],
 [3,6,0x822224,.017],[7,1,0xe0ddd4,.004]
]
const bins=[
 [10.391,.468,.036,0x303331],[11.103,.476,-.113,0x2477a1],
 [11.84,.464,.076,0x216384],[13.336,1.317,-.07,0x383835],
 [14.109,1.329,.12,0x363935],[20.765,.471,-.052,0x3c403c]
]
const bollards=[12.411,16.428,19.948]
export function almaCourt(data,record){
 data.almaCourt=true
 record[1]=3;record[2]=6.679;record[3]=0;record[11]=null
 record[4]=clinicOutline()
 const match=p=>p.length===16&&Math.abs(p[0]+162.96)<.1&&Math.abs(p[1]+372.61)<.1
 // The city parking outline includes the neighbouring cottage. The
 // court ends at its fence, with a clear drive back to the pharmacy.
 const asphalt=[-163.237,-372.635,-163.227,-361.924,-134.763,-361.795,-134.705,-372.592]
 for(const p of data.s)if(p[0]===6&&match(p[1]))p[1]=asphalt
 data.lots=data.lots.filter(([,p])=>!match(p))
 // Sidewalk up to the aluminium sill and the return at the gate.
 data.s.push([3,[-163.275,-391.606,-156.347,-391.613,-156.342,-372.493,-163.243,-372.463]])
 data.s.push([3,[-135.962,-372.47,-128.27,-372.391,-128.263,-360.564,-135.917,-360.588]])
 data.s.push([3,[-163.233,-362.104,-135.811,-361.871,-135.834,-361.278,-163.23,-361.399]])
 surveyAprons(data,[[-165.55,-368.912,-pi/2,2.526,1.441,.437]],59464)
 const a=data.shrub
 if(!a)return
 let k=0
 for(let j=0;j<a.length;j+=3){
  const x=a[j]/8,z=a[j+1]/8
  if(x> -165.56&&x< -127.15&&z> -391.391&&z< -360.84)continue
  a[k++]=a[j];a[k++]=a[j+1];a[k++]=a[j+2]
 }
 a.length=k
}
function asphalt(b,_,l){
 // All bay stripes are parallel. The hatched aisle, painted from both
 // ends, leaves the two opposing doorways clear.
 for(let i=0;i<8;i++){
  if(i===4)continue
  const [x,z]=bay(i)
  space(b,[x,z,go,width,length,i===5,i===0||i===5],l)
 }
 const [x,z]=bay(4),q=new Frame(b,x,z,go-pi/2)
 for(let i=0;i<13;i++){
  const j=i*.589-3.409,a=Math.max(-width/2,-length/2-j),u=Math.min(width/2,length/2-j)
  if(a<u)q.sub((a+u)/2,(a+u)/2+j,pi/4).flat(0,.132,0,(u-a)*Math.SQRT2,.076,bone,M.WHITELINE)
 }
 const f=court(b)
 if(l)accessible(new Frame(b,-142.05,-362.895,go+pi/2,.128),l)
 const gate=f.sub(clinicDoor,0)
 gate.flat(0,.002,1.159,4.663,2.383,0xbcbdaf,M.CONCRETE)
 gate.flat(0,.004,2.189,4.688,.473,safety,M.MATTE)
 for(let d of pair)gate.flat(d*2.206,.004,.946,.282,1.995,safety,M.MATTE)
 f.flat(25.513,.003,1.772,2.087,3.436,safety,M.MATTE)
 if(l===2){
  for(let i=-39;i<=39;i++)for(let j=0;j<7;j++){
   const t=gate.sub(i*.057,2.021+j*.056)
   t.pole(0,0,.004,.006,.012,0xd49a2c,M.MATTE,.009,6)
  }
 }
 const s=new Frame(b,-138.097,-361.946,pi+.0043)
 s.box(0,.172,.125,9.532,.089,.129,0xaea895,M.CONCRETE)
}
function vents(f,x,l){
 f.box(x,1.378,.457,1.475,2.668,.803,0xb6b9ba,mat)
 f.box(x,2.731,.458,1.557,.094,.824,bar,mat)
 f.flat(x,.056,.433,1.632,.901,sill,M.CONCRETE)
 if(!l)return
 for(let d of pair){
  const t=f.sub(x+d*.358,.862)
  t.box(0,1.403,.016,.674,2.461,.033,0xbfc1bd,mat)
  t.box(d*.249,1.303,.067,.03,.303,.068,shade,mat)
  t.front(0,1.791,.034,.118,.084,slate,M.PLA)
  t.box(0,1.765,.047,.102,.05,.026,safety,M.MATTE)
  if(l===2)for(let i=0;i<7;i++)t.box(0,2.193+i*.043,.035,.463,.018,.042,shade,mat)
 }
}
function ladder(q,l){
 // Roof access ladder with round hoops and a narrow aluminium cage.
 const f=q.sub(12.115,.298),r=.391
 for(let d of pair){
  f.pole(d*.263,0,.13,6.948,.026,chalk,mat)
  for(let y of [.464,2.829,5.876])f.pipe([d*.259,y,0],[d*.259,y,-.269],.027,bar,mat)
 }
 for(let y=.238;y<7.011;y+=.298)f.pipe([-.265,y,0],[.265,y,0],.017,bar,mat)
 if(!l)return
 for(let y of [2.407,3.633,4.835,5.988,7.066]){
  for(let i=0;i<12;i++){
   const p=a=>[r*cos(pi*a/12),y,.155+r*sin(pi*a/12)]
   f.pipe(p(i),p(i+1),.018,chalk,mat)
  }
  for(let d of pair)f.pipe([d*.391,y,.155],[d*.264,y,0],.016,chalk,mat)
 }
 for(let i=0;i<=6;i++)f.pole(r*cos(pi*i/6),.155+r*sin(pi*i/6),2.403,4.659,.012,trim,mat)
}
function utilities(b,_,l){
 const f=court(b)
 ladder(f,l)
 vents(f,13.715,l)
 for(let [x,z,a,c]of bins)cart(f.sub(x,z,a,-.142),l,c)
 for(let x of bollards){
  f.pole(x,.919,0,.923,.067,0x9c3733,mat,.069,12)
  f.ball(x,.917,.919,.068,0xb54b47,mat,.048)
  f.pole(x,.919,.769,.075,.072,chalk,mat)
 }
 for(let [i,x]of sideDoors.entries()){
  let t=f.sub(x+.723,.018)
  const W=i?1.049:2.303
  t.box(0,1.31,.022,W,2.612,.089,sill,mat)
  t.front(0,1.291,.071,W-.123,2.511,0xece9df,mat)
  t.box(0,2.723,.107,W+.164,.146,.239,trim,mat)
  if(!l)continue
  t.box(.421,1.12,.129,.167,.042,.113,dusk,mat)
  if(!i)t.box(0,1.29,.084,.018,2.511,.036,bar,mat)
  for(let j=0;j<3;j++)t.box(-W/2+.062,.494+j*.892,.071,.077,.146,.091,bar,mat)
 }
 for(let x of [9.879,17.373,22.967]){
  f.box(x,3.973,.083,.181,.316,.158,bar,mat)
  f.pipe([x,4.012,.103],[x,3.934,.333],.064,shade,mat,.107,9)
  f.ball(x,3.93,.336,.081,0xfff4dc,M.GLOW,.073,.054)
 }
}
export function almaParking(w,insert){
 if(!w.data.almaCourt)return
 const g=w.nav,f=court(null)
 insert(-149.164,-366.59,asphalt,null,17)
 insert(-145.89,-372.12,utilities,null,12)
 for(const [i,k,c,jitter]of vehicles){
  const [x,z]=bay(i),a=go+jitter,[L,B]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.16,B-.062,.097)
  w.lotCars.push([x,z,a,k,c,.127])
 }
 for(let [x,z,a]of bins)g.rect(f.sub(x,z,a),0,0,.619,.684,.077)
 g.rect(f,13.715,.47,1.48,.889,.061)
 g.rect(f,12.115,.133,.636,.297,.067)
 for(let x of bollards){
  const [u,,v]=f.p(x,0,.919)
  g.disc(u,v,.079)
 }
 g.disc(-142.05,-362.895,.063)
 g.rect(f,wingStart-.873,8.903,1.718,5.404,.047)
}
