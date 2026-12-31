// Soft cubes with a cut-through opening, a sprung tunnel, scratch
// posts and separate perches. Dimensions are in metres above the floor.
import {M,TAU,sin,cos,pi,tint,abs} from './palette.js'
import {pic} from './atlas.js'
import {basket,sisal} from './calAshCatWindow.js'

export const white=0xf3eddf,camel=0xd2ab76,beech=0xcaa26f,rope=0xb78c57,navy=0x343949
export const tangerine=0xe89242,teal=0x46888b,rose=0xde8585,sage=0x809c7f
function blanket(blue){
 return pic('429 carpet '+blue,652,408,(g,w,h)=>{
  const ink=blue?'#315970':'#35333a',color=blue?'#d3d9cb':'#e7dfd1'
  g.fillStyle=color;g.fillRect(0,0,w,h)
  g.strokeStyle=ink
  for(let d of [8,18,31]){
   g.lineWidth=d===18?5:2;g.strokeRect(d,d,w-2*d,h-2*d)
  }
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){
   const x=74+i*72,y=66+j*69
   const a=(j+i)%2
   g.lineWidth=a?4:6
   g.beginPath()
   g.moveTo(x-30,y);g.lineTo(x,y-27);g.lineTo(x+30,y);g.lineTo(x,y+27);g.closePath()
   g.stroke()
   g.lineWidth=3
   g.beginPath()
   if(a)for(let t of [-7,7]){
    g.moveTo(x+t-9,y);g.lineTo(x+t+4,y)
    g.moveTo(x+t-2,y-6);g.lineTo(x+t-2,y+6)
   }else g.rect(x-7,y-7,14,14)
   g.stroke()
  }
 })
}
export function carpet(q,l,w,d,blue){
 q.box(0,.006,0,w,.012,d,0xb8ae9e,M.FABRIC,15)
 q.flat(0,.013,0,w,d,0xeee9dc,M.SIGN,blanket(blue))
 if(l===2)for(let i=0;i<24;i++)for(let s of [-1,1])
  q.flat(w*((i+.5)/24-.5),.006,s*(d/2+.018),w*.024,.049,0xe2d8c8,M.FABRIC)
}
export function cave(f,l){
 const side=.25,H=.413,z=.238,y=H*.516,n=l===2?24:12
 f.box(0,H/2,0,2*side,H,2*z,0xd6b990,M.FABRIC,62)
 f.front(0,H/2,-z+.011,.479,.389,0x534439,M.FABRIC)
 const P=(i,r,d)=>{
  const a=TAU*i/n,c=cos(a),s=sin(a)
  const t=r||Math.min(side/(abs(c)+1e-6),(s>0?H-y:y)/(abs(s)+1e-6))
  return f.p(c*t,y+s*t,d)
 }
 for(let i=0;i<n;i++){
  f.b.quad(P(i,.141,z),P(i,0,z),P(i+1,0,z),P(i+1,.141,z),0xe0c69e,M.FABRIC)
  f.b.quad(P(i,.141,z),P(i+1,.141,z),P(i+1,.141,z-.031),P(i,.141,z-.031),0x987751,M.FABRIC)
 }
 f.ring(0,y,z+.006,.136,.136,.022,white,M.FUR,n,0,TAU)
 f.box(0,H+.017,0,.514,.046,.497,white,M.FUR,31)
 f.box(0,.028,0,.454,.051,.458,0xa38567,M.FABRIC,31)
 const s=f.sub(-.252,0,pi/2)
 s.box(0,.191,.013,.246,.318,.032,camel,M.FABRIC,31)
 if(l===2){
  for(let j=0;j<12;j++)s.front(0,.046+.026*j,.037,.231,.01,0xe5d198,M.FABRIC)
  f.pole(.046,.217,.259,.144,.004,rope,M.MATTE,.004,4,false)
  f.ball(.046,.239,.21,.023,white,M.FUR,.025,.025,5)
 }
}
export function tunnel(q,l,length,c=teal){
 const n=l===2?14:9,m=l===2?12:8
 const p=(i,j,r=.17)=>{
  const t=TAU*i/n
  return q.p((j/m-.5)*length,.177+cos(t)*r,sin(t)*r)
 }
 for(let j=0;j<m;j++){
  const a=.171+(j%2)*.009,b=.171+((j+1)%2)*.009
  const hue=j===0||j===m-1?tangerine:tint(c,j%2?1:1.117)
  for(let i=0;i<n;i++)
   q.b.quad(p(i,j,a),p(i+1,j,a),p(i+1,j+1,b),p(i,j+1,b),hue,M.FABRIC)
 }
 for(let s of [-1,1]){
  const f=q.sub(s*(length/2),0,-s*pi/2)
  f.ring(0,.177,.008,.154,.154,.024,tangerine,M.FABRIC,n,0,TAU)
  f.ring(0,.177,.011,.17,.17,.005,navy,M.MATTE,n,0,TAU)
 }
}
export function discToy(q,l){
 for(let [i,c]of [0xe29243,0xea955c,0xeeb588].entries()){
  const r=.193-.019*i,y=.045*i
  q.pole(0,0,y,.011,r,c,M.MATTE,r,l===2?12:7,'end')
  q.pole(0,0,y+.009,.038,r-.034,0xb76139,M.MATTE,r-.031,9,false)
  q.ball((r-.014)*cos(i*1.314),y+.024,(r-.014)*sin(i*1.314),.019,[rose,teal,white][i],M.MATTE,.019,.019,5)
 }
 q.pole(0,0,.128,.012,.136,tangerine,M.MATTE,.12,12,'end')
}
function shelf(f,x,y,z,w,d,c=white){
 f.box(x,y,z,w,.065,d,beech,M.MAPLE,31)
 f.box(x,y+.031,z,w+.009,.048,d+.019,c,M.FABRIC,31)
}
export function tower(f,l){
 shelf(f,0,.033,0,1.219,.819,camel)
 sisal(f,l,.341,-.137,.083,1.458)
 sisal(f,l,-.334,.039,.082,1.139)
 shelf(f,.161,.536,.018,.811,.596)
 shelf(f,-.06,.937,-.203,.806,.389)
 shelf(f,-.312,1.214,.067,.551,.623)
 shelf(f,.321,1.547,-.091,.644,.573)
 basket(f.sub(-.32,.059,0,1.271),l,.237,.109)
 if(l===2){
  f.pole(.552,.108,1.234,.306,.0042,rope,M.MATTE,.004,4,false)
  f.ball(.552,1.227,.108,.047,rose,M.FUR,.048,.047,6)
 }
 for(let s of [-1,1])f.beam([-.573,.063+s*.019,.248],[.028,.528+s*.019,.242],.036,.227,s===1?camel:beech,M.FABRIC)
}
export function walkways(q,l){
 // Plank runs next to a hanging canvas sling. Clear the wall supports
 // below each platform so the paw route reads from the opposite seat.
 for(let [x,y,len]of [[-2.814,.692,.829],[-2.03,1.071,.784],[-1.282,1.461,.773],[-.316,1.845,1.143],
  [1.921,1.844,1.039],[2.577,1.426,.874],[3.021,.941,.621]]){
  const deep=y>1.8
  shelf(q,x,y,deep?.224:.179,len,deep?.443:.353,0xdabc8a)
  for(let s of [-1,1])q.beam([x+s*len*.329,y-.289,.031],[x+s*len*.329,y-.031,.281],.041,.048,beech,M.MAPLE)
 }
 const z=.222,P=(t,s)=>[.238+1.186*t,1.873-.784*t*(1-t),z+s*.195]
 for(let i=0;i<10;i++){
  const t=i/10,u=(i+1)/10
  q.b.quad(q.p(...P(t,1)),q.p(...P(u,1)),q.p(...P(u,-1)),q.p(...P(t,-1)),0xb69067,M.FABRIC)
  if(l===2)for(let s of [-1,1])q.pipe(P(t,s),P(u,s),.014,rope,M.FABRIC,.014,4,false)
 }
 for(let [x,y,w]of [[-.641,2.414,.146],[2.05,2.418,.188],[-2.333,2.117,.232]]){
  q.disk(x,y,.044,w,w,teal,M.MATTE,18)
  q.ring(x,y,.05,w+.013,w+.013,.029,white,M.MATTE,18,0,TAU)
 }
}
