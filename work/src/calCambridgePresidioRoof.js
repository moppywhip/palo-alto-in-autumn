// The 2023 drawing distinguishes planted roof panels from the long
// photovoltaic rows. The spring 2025 aerial shows two service frames.
import {M,pi,rng} from './palette.js'
import {panel,ventilator} from './calBirchJoinery.js'
import {ring} from './willowApproachCraft.js'
import {tuft} from './garden.js'

const roof=10.237,green=0x798153,pebble=0xb9b4a8
const outline=[
 .146,-27.062,53.294,-27.062,53.294,-19.102,50.18,-19.102,
 50.18,-.218,27.154,-.218,27.154,-2.237,21.172,-2.237,21.172,-.179,
 13.14,-.179,13.14,-2.102,8.261,-2.102,8.261,-.218,.146,-.218,
 .146,-3.127,3.27,-3.127,3.27,-8.976,.146,-8.976,.146,-15.158,
 3.27,-15.158,3.27,-21.242,.146,-21.242]
function solar(f,l,x,z,w,d,n,m){
 f.box(x,10.364,z,w,.205,d,0x929692,M.METAL,31)
 if(!l)return f.flat(x,10.472,z,w-.032,d-.028,0x2d363d,M.MATTE)
 const q=f.sub(x-w*.5,z-d*.5),a=w/n,b=d/m
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=(i+.5)*a,v=(j+.5)*b
  q.flat(u,10.474,v,a-.029,b-.037,[0x2d363d,0x273747,0x333942][(i+j)%3],M.METAL)
  if(l===2)q.flat(u,10.479,v,a-.067,.017,0x91949d,M.METAL)
 }
}
function service(f,l,x,z,low){
 const dim=low?5.711:6.679,h=low?1.621:2.409
 const q=f.sub(x,z,0,roof)
 for(let i=0;i<4;i++){
  const b=q.sub(0,0,i*pi*.5)
  b.box(0,h*.5,dim/2,dim,h,.145,0x948f84,M.FLUTED_METAL,3)
  b.box(0,h-.034,dim/2,dim-.144,.067,.194,0x696863,M.METAL,3)
  if(l)for(let j=-1;j<=1;j++){
   b.box(j*dim*.25,h*.5,dim/2+.065,.051,h+.016,.06,0x72736b,M.METAL,13)
  }
 }
 if(l){
  ventilator(q,l,-1.13,0,.047,1.928,dim-.78,h-.284)
  ventilator(q,l,1.165,0,.219,1.826,dim-1.618,h-.542)
 }
}
export function roof388(f,l){
 f.b.poly([ring(f,outline)],roof,pebble,M.GRAVEL)
 f.box(26.734,10.538,-26.997,53.147,.593,.151,0xa39987,M.STONE,17)
 f.box(51.72,10.533,-19.411,3.131,.604,.143,0xa39987,M.STONE,19)
 f.box(50.037,10.543,-9.924,.159,.611,18.914,0x55534f,M.METAL,20)
 for(let x of [5.896,22.593,28.017,40.113,46.396])
  solar(f,l,x,x<40?-14.241:-13.84,4.531,x<40?20.842:23.246,4,12)
 for(let x of [14.108,33.984]){
  solar(f,l,x,-22.873,6.739,5.225,6,3)
  solar(f,l,x,-6.091,6.739,4.929,6,3)
 }
 service(f,l,14.149,-14.34,false)
 service(f,l,33.777,-14.423,true)
 f.box(26.373,11.18,-10.078,2.383,1.963,2.742,0xbdafa0,M.STUCCO,31)
 f.box(26.37,12.198,-10.074,2.431,.094,2.804,0x837d74,M.METAL,31)
 const r=rng(388)
 for(let [x,z,w,d]of [[1.772,-11.915,2.955,5.995],[51.672,-23.204,2.968,6.813],
  [4.398,-1.698,7.758,2.483],[17.047,-1.473,7.302,2.092]]){
  f.box(x,10.397,z,w,.314,d,0x736f5a,M.METAL,31)
  f.flat(x,10.561,z,w-.138,d-.187,green,M.GRASS)
  if(l===2)for(let i=0;i<11;i++)tuft(f,x+r.b(-w,w)*.404,10.558,z+r.b(-d,d)*.42,.577,.222,green,r)
 }
 // Low continuous bed along the back of the second floor, visible
 // from the taller office roof and across the shared back lot.
 const n=f.sub(53.35,-30.435,pi)
 panel(n,0,53.35,.04,3.704,0,0xc1b5a5)
 for(let [x,a]of [[0,-pi/2],[53.322,pi/2]])panel(n.sub(x,a<0?0:-3.398,a),0,3.398,.038,3.71,.003,0xc4b8a6)
 n.flat(26.669,3.596,-1.704,53.336,3.414,0x696240,M.GRASS)
 n.box(26.68,3.693,-.062,53.36,.115,.203,0xb6aea1,M.STONE,31)
 if(l)for(let j=0;j<40;j++){
  n.ball(.625+j*1.324,3.682,-.764,.807,green,M.MATTE,r.b(.222,.597),.591,6)
 }
}
