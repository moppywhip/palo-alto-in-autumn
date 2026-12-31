// The passenger loop ends at the north crosswalk. Road paint here sits
// below the separate Caltrain parking slab, which is 124 mm above it.
import {segment,Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {pic} from './atlas.js'
import {entryPoint,entryLip} from './caltrainPlan.js'
const paint=0xe1dbcb,blue=0x3766a5
function crosswalk(b,_,l){
 const f=segment(b,-214.146,2498.628,-208.582,2510.083)
 const n=14
 for(let i=1;i<entryLip.length;i++){
  const a=entryLip[i-1],c=entryLip[i]
  const p=t=>entryPoint(a,t),q=t=>entryPoint(c,t)
  b.quad(p(0),q(0),q(1),p(1),0xbeb5a5,M.CONCRETE)
  if(l){
   const hi=([x,y,z])=>[x,y+.003,z]
   b.quad(hi(p(.521)),hi(q(.521)),hi(q(.909)),hi(p(.909)),0xc5a147,M.STONE)
  }
 }
 for(const s of [-1,1])f.flat(0,.004,1.546*s,f.len,.102,paint,M.WHITELINE)
 for(let i=0;i<n;i++)f.flat(((i+.5)/n-.5)*f.len,.004,0,.383,2.99,paint,M.WHITELINE)
 if(!l)return
 f.flat(-.46,.005,2.217,3.608,.216,paint,M.WHITELINE)
}
function accessible(){
 return pic('cal-avenue-accessible',96,96,c=>{
  c.fillStyle='#356599';c.fillRect(0,0,96,96)
  c.strokeStyle='#fbf7e6';c.fillStyle='#fbf7e6';c.lineWidth=6;c.lineCap='round'
  c.beginPath();c.arc(35,16,8,0,2*pi);c.fill()
  c.beginPath();c.moveTo(36,26);c.lineTo(41,51);c.lineTo(62,51);c.lineTo(73,72);c.lineTo(80,69);c.stroke()
  c.beginPath();c.moveTo(39,36);c.lineTo(58,36);c.stroke()
  c.beginPath();c.arc(38,60,21,.216,4.464);c.stroke()
 })
}
function parking(b,z,l){
 const line=(x,a,X,A,w=.082,c=paint)=>{
  const q=segment(b,x,a,X,A)
  q.flat(0,.13,0,q.len,w,c,M.WHITELINE)
 }
 if(z<2540){
  line(-214.491,2527.874,-214.425,2543.123)
  line(-214.425,2543.123,-221.183,2543.155)
  for(let i=0;i<8;i++){
   const t=2527.899+i*.951
   line(-214.473,t,-220.938,t+5.886,.093)
  }
  for(let i=0;i<5;i++)line(-214.478,2536.21+i*.803,-216.992,2538.691+i*.803)
  for(let i=0;i<5;i++)line(-209.231+i*.81,2529.471,-209.231+i*.81,2533.933,.113)
  line(-209.518,2533.908,-205.319,2533.908)
  line(-209.604,2534.819,-209.582,2556.524)
  line(-205.028,2534.904,-205.018,2556.742,.143,blue)
  for(let i=0;i<4;i++){
   const a=2536.23+5.537*i
   line(-209.271,a,-205.378,a-3.503,.108)
   const q=new Frame(b,-207.786,a+1.486,-.798)
   q.flat(0,.135,0,.845,.845,0xffffff,M.SIGN,accessible())
  }
  line(-213.09,2537.613,-213.017,2554.824,.097)
  line(-211.597,2512.157,-211.514,2524.799,.094,0xffdfa0)
 }else if(z===2576){
  for(let i=0;i<=12;i++)line(-221.108,2540.62+4.87*i,-214.233,2547.528+4.87*i)
  line(-220.412,2544.802,-220.266,2603.443)
  for(let i=0;i<10;i++)line(-231.877,2545.433+5.078*i,-226.686,2540.231+5.078*i)
  line(-207.688,2572.553,-207.687,2605.139)
  for(let i=0;i<5;i++)line(-207.67,2572.743+i*1.048,-209.985,2575.082+i*1.048)
 }else{
  const start=z===2654?0:7,end=z===2654?7:14
  for(let i=start;i<end;i++){
   line(-221.099,2638.542+4.87*i,-214.227,2645.501+4.87*i)
   if(i<11)line(-231.92,2638.739+4.87*i,-227.094,2633.967+4.87*i)
  }
  line(-220.183,2640.712+start*4.87,-220.118,2640.712+end*4.87)
  for(let i=start;i<end;i++){
   if(i===4||i===5||i>10)continue
   const a=2649.486+4.875*i,x=i===0?-206.093:-204.532
   line(-210.092,a+3.18,x,a+3.18-(x+210.092))
  }
  if(!start){
   line(-210.066,2651.674,-210.078,2677.128)
   for(let i=0;i<7;i++)line(-209.773,2667.306+1.1*i,-208.022,2665.581+1.1*i)
  }
 }
}
export function calMarkings(insert){
 insert(-210.831,2504.084,crosswalk,0,9)
 for(const z of [2533,2576,2654,2685])insert(-218.241,z,parking,z,35)
}
