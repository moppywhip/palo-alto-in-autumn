// Original botanical studies for the wall over the oak skirt and for
// the tiger print beside the green tile. All cuts in the leaves reveal
// the colours of the petals and stems painted underneath.
import {pic} from './atlas.js'
import {sin,cos,pi,TAU,rng,hex,blend} from './palette.js'

function garden(g,seed){
 const r=rng(seed)
 const ellipse=(x,y,w,h,c,a=0)=>{
  g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()
 }
 const arc=(x,y,u,v,a,b,c,w)=>{
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,a,b)
  g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 const grad=(a,b,c,d,...stops)=>{
  const p=g.createLinearGradient(a,b,c,d)
  stops.forEach((s,i)=>p.addColorStop(i/(stops.length-1),s))
  return p
 }
 function leaf(x,y,h,w,a,low,high,split=true){
  g.save()
  g.translate(x,y);g.rotate(a);g.scale(w/230,h/300)
  const dark=hex(low),light=hex(high),middle=hex(blend(low,high,.46))
  const rib=hex(blend(0xe8edaf,high,.14))
  const bend=r.b(-24,32)
  // The two halves don't mirror one another. Narrow cuts open to the
  // margin, with a second group of small holes beside the mid-vein.
  for(let side of [-1,1]){
   g.save();g.scale(side,1)
   const curl=bend*side
   const width=t=>4+(split?107:78)*Math.pow(Math.sin(t*pi),.68)*(1.21-.41*t)
   const cx=t=>curl*t*(2-t)
   const Y=t=>133-277*t
   const n=split?7:9
   g.beginPath();g.moveTo(-1,79)
   g.bezierCurveTo(22,103,33,157,width(.139),Y(.037))
   for(let i=0;i<n;i++){
    const u=.037+.963*i/n,t=.037+.963*(i+1)/n
    const x=width(u)+cx(u),X=width(t)+cx(t)
    const y=Y(u),T=Y(t),L=(x+X)/2
    g.bezierCurveTo((i?x:width(.179))+8,y-12,L+r.b(7,14),T+9,X,T)
    if(split&&i<n-1){
     const stop=cx(t)+r.b(8,25),gap=r.b(3,10),dy=28-64*t
     g.bezierCurveTo(.74*X+.26*stop,T+2,.59*X+.41*stop,T+dy-gap,stop,T+dy)
     g.bezierCurveTo(.52*X+.48*stop,T+dy-gap-4,X-18,T-5-gap,X-1,T-gap-3)
    }
   }
   g.bezierCurveTo(curl,-88,curl*.69,-5,-1,79)
   g.closePath()
   if(split)for(let i=0;i<6;i++){
    const t=.128+i*.12
    if(r()<.12)continue
    const d=cx(t)+r.b(12,23),Y0=Y(t)-12
    g.moveTo(d+5,Y0);g.ellipse(d,Y0,r.b(4,8),r.b(2,3.55),.164-.76*t,0,TAU)
   }
   g.fillStyle=grad(curl,-147,side*87,123,dark,middle,light)
   g.fill('evenodd');g.clip('evenodd')
   for(let j=0;j<112;j++){
    const t=j/111,X=width(t),T=Y(t),bend=59*t-33
    arc(cx(t),T,51,T+bend-17,X+24,T+bend+4,r.pick(['#fffed525','#05141030','#ffffff14','#112e2b19']),r.b(.41,1.86))
   }
   for(let j=0;j<7;j++){
    const t=.103+.126*j,y=Y(t)
    arc(cx(t),y,width(t)*.7,y-38,width(t)+12,y+44*t-47,rib,r.b(.81,2.26))
   }
   g.restore()
  }
  arc(-8,161,2,34,bend,-143,rib,2.67)
  arc(-8,163,1,32,bend-2,-130,'#184b2e68',1.21)
  g.restore()
 }
 // Nested, folded petals. Each has translucent striations following its
 // own radial gradient and a pale rim along the uneven top edge.
 function flower(x,y,radius,a,tilt=.92){
  g.save();g.translate(x,y);g.rotate(a);g.scale(radius/100,radius/100*tilt)
  for(let tier=0;tier<2;tier++){
   let n=tier?5:7
   for(let j=0;j<n;j++){
    g.save();g.rotate((j+.3*tier)*TAU/n+r.b(-.23,.23))
    const W=r.b(.87,1.14),H=r.b(.771,1.171)
    g.scale(W*(tier?.801:1),H*(tier?.747:1))
    g.beginPath();g.moveTo(0,2)
    g.bezierCurveTo(-9,-18,-65,-40,-45,-76)
    g.bezierCurveTo(-34,-93,-36,-91,-15,-93)
    g.bezierCurveTo(-1,-96,0,-109,13,-101)
    g.bezierCurveTo(23,-98,31,-102,39,-84)
    g.bezierCurveTo(61,-55,21,-24,0,2)
    g.closePath()
    const blush=r.pick(['#fb7caa','#fa96b8','#fd508f','#eb5687'])
    g.fillStyle=grad(-8,-104,5,1,'#f7abc7',blush,'#e9025c','#b60941','#fdbcac')
    g.fill();g.lineWidth=2.64;g.strokeStyle='#ffe1e2ae';g.stroke();g.clip()
    for(let i=0;i<43;i++){
     const u=r.b(-53,53)
     arc(u,-107,u*r.b(.652,1.61),-65,u*.22,r.b(-28,-4),r.pick(['#a5013873','#ffcddd76','#e43f9563','#b7003a48']),r.b(.65,2.95))
    }
    g.restore()
   }
  }
  ellipse(0,0,27,24,'#d35717')
  for(let i=0;i<104;i++){
   const u=i*2.39172,d=r.b(16,36)
   const a=d*cos(u),b=d*sin(u)
   arc(0,0,a*.45-3,b*.45,a,b,'#f8a010',1.142)
   ellipse(a,b,r.b(1.53,3.14),r.b(2.29,4.78),r.pick(['#fff3ae','#ffc216','#ffe351','#e98515']),u)
  }
  ellipse(0,0,11,9,'#5d2336')
  for(let j=0;j<8;j++)ellipse(6*cos(j*pi/4),6*sin(j*pi/4),4,1.85,'#818042',j*pi/4)
  g.restore()
 }
 function calla(x,y,r,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(r/61,r/61)
  g.beginPath()
  g.moveTo(1,-87);g.bezierCurveTo(5,-71,47,-54,57,-8)
  g.bezierCurveTo(75,52,25,75,2,40)
  g.bezierCurveTo(-27,68,-67,44,-49,-16)
  g.bezierCurveTo(-37,-61,-7,-67,1,-87)
  g.fillStyle=grad(-51,-47,61,37,'#732038','#320c16','#3c0a1d','#21091a')
  g.fill();g.clip()
  for(let side of [-1,1])for(let i=0;i<13;i++){
   const y=-73+i*11
   arc(0,y,37*side,y+44,56*side,y-31,i%2?'#db82a8bb':'#ae275788',1.452)
  }
  ellipse(1,1,6,35,'#ac4517',-.15)
  ellipse(-1,1,4,35,'#f9bb40',-.15)
  ellipse(-2,-11,2.37,22,'#fada62',-.16)
  g.restore()
 }
 return {leaf,flower,calla,ellipse,arc,grad}
}

export const mural=()=>pic('wildseed • poppies',1192,796,(g,w,h)=>{
 g.lineJoin='round';g.lineCap='round'
 const {leaf,flower,calla,arc,grad}=garden(g,11085)
 g.fillStyle=grad(0,0,0,h,'#fbf9ee','#ecece5','#fbf8ec')
 g.fillRect(0,0,w,h)
 for(const [x,y,u,v]of [[97,228,149,94],[273,358,324,118],[541,373,525,137],[733,541,952,253],[862,554,873,238],[891,603,1128,369]])
  arc(x,y,x-12,(y+v)/2,u,v,'#216040',8)
 leaf(291,527,542,353,-1.535,0x043132,0x1d818a,false)
 leaf(498,543,558,389,2.139,0x32533b,0x798c4c)
 leaf(728,522,532,296,2.374,0x042c39,0x128c83,false)
 leaf(890,389,558,332,1.826,0x006263,0x48b5ac,false)
 leaf(160,260,386,235,-.634,0x052827,0x3b5e47)
 leaf(405,220,296,347,2.776,0x0a2923,0x457046)
 leaf(170,564,276,296,-1.307,0x67752d,0xc8c747)
 leaf(546,278,272,251,.422,0x193427,0x778642)
 leaf(818,445,292,325,2.559,0x041f18,0x37735a)
 leaf(697,413,282,316,-2.927,0x214e2d,0x8eb548)
 leaf(1087,494,337,288,.406,0x063830,0x6d964a)
 leaf(1105,703,304,291,2.984,0x193d2e,0x5c7d3d)
 flower(355,316,113,.079)
 flower(266,413,86,-.46)
 flower(703,244,84,-.235)
 arc(699,198,678,152,631,142,'#27583b',8)
 flower(618,131,41,-.735,.842)
 flower(954,287,77,.669)
 flower(625,523,87,-.513)
 flower(1018,482,93,-.384)
 flower(912,589,104,.423)
 calla(469,396,79,-.551)
 calla(861,244,61,.092)
 calla(802,325,53,-.996)
 const r=rng(225)
 for(let i=0;i<6400;i++){
  g.fillStyle=i%3?'#fff7e918':'#0b131f14'
  g.fillRect(r()*w,r()*h,r.b(.2,1.947),r.b(.42,2.581))
 }
})

export const tiger=()=>pic('wildseed • tiger and greens',352,493,(g,w,h)=>{
 const a=garden(g,17388),r=rng(699)
 const {ellipse,arc,grad,leaf,flower}=a
 g.fillStyle='#273040';g.fillRect(0,0,w,h)
 g.lineCap='round'
 for(const [x,y,c]of [[21,62,0x7191ac],[74,134,0x599b84],[124,29,0x6d8269],[221,63,0x947ab2],[266,25,0xc82172],[322,114,0x398e88]]){
  arc(181,294,137,y+36,x,y,hex(c),4)
  for(let i=0;i<10;i++){
   const t=i/12
   const v=(1-t)*x+182*t,y0=y+(256-y)*t*t
   ellipse(v+(i%2?1:-1)*13,y0,12*(t+.61),19,hex(blend(c,0x2e2037,r()*.34)),i%2?.807:-.831)
  }
 }
 leaf(187,158,126,102,-.613,0x175355,0x7bb685)
 leaf(238,177,164,68,.633,0x607188,0xb66bbb)
 leaf(105,181,155,91,-1.45,0x1d5f67,0x91dbcc)
 g.beginPath();g.moveTo(66,323);g.lineTo(104,301)
 g.bezierCurveTo(122,198,299,201,314,356)
 g.lineTo(358,493);g.lineTo(131,493)
 g.bezierCurveTo(135,462,159,433,154,403)
 g.bezierCurveTo(101,411,69,382,66,323)
 g.fillStyle=grad(189,487,233,222,'#f2bb7b','#eba258','#d57533','#e49235')
 g.fill()
 ellipse(144,366,59,46,'#fff0d9',.51)
 ellipse(104,355,35,31,'#ffe8d0',.49)
 ellipse(216,388,46,123,'#f9ebda',.485)
 for(let i=0;i<6;i++){
  const y=292+i*34
  arc(283+i*8,y,256,y+39,217+i*7,y+41,'#211e2a',10)
  arc(270,y+19,266,y+43,237+i*7,y+51,'#33202a',5)
 }
 ellipse(243,253,31,42,'#1e1e28',.823)
 ellipse(247,247,20,28,'#fcc69c',.621)
 ellipse(143,307,28,14,'#2a1d17',.037)
 ellipse(142,305,14,10,'#a58948');ellipse(142,305,8,9,'#15171c')
 ellipse(147,302,4,3,'#fff')
 for(const [x,y,u,v,A,B,s]of [[125,265,143,265,168,277,10],[207,251,180,269,175,295,14],[196,285,179,322,167,330,9],[214,310,176,344,187,386,7],[221,294,218,354,199,365,8],[65,341,60,349,79,352,10],[79,352,124,386,154,371,6],[125,402,189,408,198,379,5]]){
  arc(x,y,u,v,A,B,'#1f1c1a',s)
 }
 for(let j=0;j<21;j++)ellipse(r.b(98,136),r.b(341,364),1.4,1.4,'#492c23')
 for(let j=0;j<13;j++)arc(111,r.b(345,378),49,337+j*4,21,351+j*6,'#fff7da',.81)
 flower(285,221,36,.487);flower(122,205,24,-.257);flower(158,105,39,.621)
})

export function shibori(i){
 return pic('wildseed • shibori '+i,388,106,(g,w,h)=>{
  // Bound indigo folds, alternating with a pale horizontal resist.
  // Keep the white ridges irregular along the grain rather than painting
  // repeated bars all the way along the bench.
  const r=rng(10*i+7561),navy=[0x183451,0x0f2233,0x335a70,0x183e58][i]
  const sample=(x,y)=>{
   const u=x/w,v=y/h,fold=i===0
   const a=fold?3.36*v:6.2*u,b=fold?12*u:3.59*v
   const drift=.041*sin(3*b+.611*a)+.034*cos(9.61*b+2*a)+.048*sin(2.81*a)
   const edge=.014*sin(37*b+a)+.031*cos(12*b+17*a)+r.b(-.024,.023)
   const t=Math.abs(sin(pi*(a+drift+edge)))
   const cloud=sin(12*u+7*v)*.042+cos(24*v+2*u)*.063+sin(72*u+31*v)*.022
   const dye=fold?1-Math.pow(1-t,2.519):Math.pow(1-t,2.295)
   const thread=(x%3-1)*.012+(y%2-.5)*.035
   return hex(blend(navy,0xfff8e7,Math.max(0,Math.min(1,.045+1.186*dye+cloud+thread+r.b(-.087,.049)))))
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   g.fillStyle=sample(x,y)
   g.fillRect(x,y,1,1)
  }
 })
}

export function rattan(){
 return pic('wildseed • reed',213,54,(g,w,h)=>{
  const r=rng(557)
  g.fillStyle='#9f7441';g.fillRect(0,0,w,h)
  for(const a of [-.671,.671,0,pi/2]){
   g.save();g.translate(w/2,h/2);g.rotate(a)
   for(let j=-22;j<=22;j++){
    g.fillStyle=r.pick(['#ecd3a1','#dfc28e','#d4b17c','#e1c89d'])
    g.fillRect(j*5.935,-150,2.774,300)
    g.fillStyle='#916035b9';g.fillRect(j*5.935+2.774,-150,.463,300)
   }
   g.restore()
  }
 })
}

export const cotton=i=>pic('wildseed • patio cotton '+i,148,148,(g,w,h)=>{
 const a=garden(g,336+i*163),r=rng(i+2016)
 g.fillStyle=i?'#e6e7dd':'#2f5d6a';g.fillRect(0,0,w,h)
 for(let j=-1;j<4;j++)for(let k=-1;k<3;k++){
  const x=j*55+r.b(-8,8),y=43+k*77+r.b(-11,11),c=i?0x386575:0x568e90
  a.leaf(x,y,r.b(65,106),r.b(43,59),r.b(-1.771,1.922),c,i?0x0c3645:0xa5c4af,false)
  if(k%2===0)a.ellipse(x+22,y+19,6,7,i?'#81918a':'#d1c8aa')
 }
})
