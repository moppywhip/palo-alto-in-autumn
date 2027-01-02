// Interpretive plaque at the turn of the path behind the courts.
import {Frame} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {M,pi,sin,cos} from './palette.js'

const stone=[-235.48,1986.71,-.838,.105]
const bronze=0x69604b,forest=0x155643
function marker(c,w,h){
 c.fillStyle='#343c31'
 c.fillRect(0,0,w,h)
 c.strokeStyle='#d6bc80'
 c.lineWidth=3
 c.strokeRect(11,10,w-22,h-20)
 c.fillStyle='#d6bc80'
 c.beginPath()
 for(const s of [-1,1])for(let j=0;j<6;j++){
  const i=s<0?j:5-j
  c.lineTo(220+s*(i%2?i+3:i*3.68),26+i*7)
 }
 c.fill()
 c.fillRect(218,57,4,15)
 const line=(text,y,size,spacing=1)=>textFit(c,text,220,y,382,size,'Serif',670,'#ead398',spacing)
 line('CHALLENGER',98,29,3)
 line('MEMORIAL GROVE',132,23,2)
 line('El Palo Alto',177,18)
 line('STS-51F   ·   1985',211,16)
}
function grove(b,point,l){
 const q=new Frame(b,...point)
 q.ball(0,.24,0,.826,0x8c8172,M.AGGREGATE,.517,.59,l?11:7)
 q.ball(-.247,.171,-.298,.543,0x7c7166,M.AGGREGATE,.435,.591,l?9:6)
 q.box(0,.433,.494,.717,.401,.104,bronze,M.METAL)
 if(l){
  sign(q,0,.433,.551,.698,.389,pic('peers-grove',440,240,marker))
  for(const x of [-.322,.322])for(const y of [.267,.6])
   q.pipe([x,y,.552],[x,y,.561],.012,0xcfb16b,M.METAL)
 }
}
// Enamel age signs are at the approaches, outside the play surfaces.
function ages(b,[x,z,a,small],l){
 const q=new Frame(b,x,z,a,.106)
 for(const u of [-.226,.226])q.pole(u,0,.001,.937,.023,forest,M.METAL)
 q.box(0,.714,0,.429,.421,.039,forest,M.METAL)
 q.disk(0,.913,.021,.211,.147,forest,M.METAL)
 if(l){
  for(let j=0;j<8;j++){
   const p=t=>[.222*cos(t*pi/8),.93+.147*sin(t*pi/8),.008]
   q.pipe(p(j),p(j+1),.022,forest,M.METAL)
  }
  sign(q,0,.922,.026,.336,.076,'PLAY AREA',0xf3dfba,'Sans',700,2)
  sign(q,0,.781,.025,.375,.054,small?'Ages 2 through 5':'Ages 5 through 12',0xf8efde,'Sans',700,1)
 }
}
export function groveFittings(park,g,insert){
 if(g)g.disc(stone[0],stone[1],.791)
 else insert(stone[0],stone[1],grove,stone,1.362)
 for(const [u,v,a,small] of [[4.571,-10.374,0,true],[20.86,-17.84,.544,false]]){
  const f=park.sub(u,v,a)
  if(g)g.rect(f,0,0,.483,.061)
  else insert(f.x,f.z,ages,[f.x,f.z,f.a,small],1.132)
 }
}
