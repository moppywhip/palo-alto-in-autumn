// Three original series for the framed works in the two home stores.
// Textures only occupy the sign atlas while the frame, air gap and
// passe-partout are modelled at the scale of the wall.
import {pic} from '../atlas.js'
import {rng,pi,sin,cos,TAU} from '../palette.js'

export function painting(k){
 return pic('Sand Hill prints '+k,232,292,(g,w,h)=>{
  const R=rng(493*k+263)
  const fill=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)}
  const ellipse=(x,y,a,b,c,angle=0)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function stroke(c,n,...pts){
   g.beginPath();g.lineWidth=n;g.strokeStyle=c;g.lineJoin='round'
   for(let p of pts)g.lineTo(...p)
   g.stroke()
  }
  const chalk='#e8ddc9',ash='#5b5751',coal='#3f3834',bay='#414d4d',clay='#a6563a',reed='#bc934d'
  const mist=k%3===0?'#ddd4c6':k%3===1?'#eee4cf':'#dedcce'
  fill(0,0,w,h,mist)
  if(k<3){
   // Late light over the marsh, with strokes of reflected sky.
   const a=[['#dbcbb4','#bdaf92','#7f897a','#635c4e','#2e3839'],
    ['#c4cec9','#cfb18c','#abad95','#666355','#404944'],
    ['#e7c794','#bf7756','#a07754','#635946','#473c36']][k]
   const water=153-19*k
   for(let i=0;i<4;i++){
    const y=water-(3-i)*19
    for(let j=0;j<146;j++){
     const x=1.64*j,t=y+sin(i*.733-x*.028+k)*14+R.b(-2,3)
     fill(x,t,2.4,h-t,a[i])
    }
   }
   fill(0,water+7,w,h,water===153?'#a29d8a':'#aba491')
   for(let i=0;i<1672;i++)fill(R.b(-19,w),R.b(7,h),R.b(5,47),R.b(.3,3.6),R.pick(a)+(i%2?'3c':'6a'))
   for(let i=0;i<63;i++){
    const x=R.b(0,w),y=water+R.b(16,41)
    if(sin(x*.019+3.1*k)<.021)continue
    fill(x,y-13,1.34,R.b(12,56),a[4]+'aa')
    ellipse(x,y-21,R.b(3,11),R.b(8,43),a[4]+'d0')
   }
   for(let i=0;i<354;i++){
    const x=R.b(-10,w),y=R.b(water+2,h)
    fill(x,y,R.b(1,38),R.b(.7,4.1),i%2?a[0]+'77':a[4]+'55')
   }
  }else if(k<6){
   // Loose ink on warm paper. Each stem forks into two sprays.
   const color=[coal,bay,ash][k-3]
   function leaf(x,y,b,n){
    const d=R.b(23,49),X=x+d*cos(b),Y=y+d*sin(b)
    stroke(color+'cf',n*.462,[x,y],[(x+X)/2+1,(y+Y)/2],[X,Y])
    for(let s of [-1,1]){
     const a=b+s*R.b(.41,.92)
     if(n>1)leaf(X,Y,a*.674+b*.326,n-1)
     else{
      ellipse(X+16*cos(a),Y+16*sin(a),R.b(11,23),R.b(3,8),R.pick([color,ash,reed])+'bc',a)
      stroke(color,.77,[X,Y],[X+29*cos(a),Y+29*sin(a)])
     }
    }
   }
   for(let i=-1;i<=1;i++)leaf(95+10*(k-3),221,-pi/2+i*.716,4)
   ellipse(112,272,72,7,'#76634e5e')
   ellipse(111,238,35+(k-4)*9,38,[clay,ash,bay][k-3])
   fill(87,197,48,31,[clay,ash,bay][k-3])
  }else{
   const n=k%5
   const ink=[coal,clay,bay,'#654841','#7f7860'][n]
   const center=[161,76,124,92,132][n]
   for(let i=-1;i<=1;i++){
    const x=center+i*72,y=79+48*(i+1)
    const c=i===-1?chalk:i===1?ink:[clay,bay,reed,coal,ash][n]
    const radius=R.b(53,102)
    for(let j=-97;j<=97;j++){
     const p=radius*Math.sqrt(1-j*j/9700)
     fill(x+j,y-p+R.b(-3,3),R.b(1.6,6.1),p*2+R.b(-8,8),c+'cd')
    }
   }
   for(let i=0;i<6;i++){
    g.beginPath();g.lineWidth=R.b(.5,2);g.strokeStyle=i%3?'#18171585':'#fff2da81'
    for(let j=-7;j<120;j++){
     const a=j/108*TAU
     g.lineTo(123+89*sin(a+i*.015)+32*cos(a*3),147+(86+13.5*cos(i+a))*cos(a+3.64*k))
    }
    g.stroke()
   }
  }
  for(let i=0;i<1104;i++)fill(R.b(-8,w),R.b(-3,h),R.b(.4,9.1),R.b(.4,2.38),i%2?'#2b231315':'#fef3dd24')
 })
}
