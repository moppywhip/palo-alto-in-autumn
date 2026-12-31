// Small lettering in millimetres on the curved bottle and the tapered
// paperboard. The moving meal meshes have no dependency on the sign atlas.
import {M} from './palette.js'

// Coordinates on a seven-unit cap height. Individual strokes lean with
// the printed carton and follow the arc of the bottle.
const type={
 A:'0710203047 0545',B:'07003041423303 033344463707',D:'07002041463007',
 E:'40000747 0333',G:'41301001061737464323',H:'0007 4047 0343',
 M:'0700234047',O:'103041463717060110',R:'07003041423303 2347',
 S:'413010010213334446371706',U:'000617374640',V:'0016273640',
 '-':'0343',a:'4333130406173746 4347',b:'0007 0413334446371706',
 d:'4047 4433130406173746',i:'2021 2327',r:'0307 04133343',t:'10163747 0343'
}
export function printed(q,point,text,x,y,w,h,thick,c){
 const advance=w/(6*text.length-2)
 for(let i=0;i<text.length;i++){
  const left=x-.5*w+i*6*advance
  const strokes=type[text[i]].split(' ')
  for(let curve of strokes){
   for(let j=2;j<curve.length;j+=2){
    const a=left+advance*Number(curve[j-2]),b=y+h*(.5-Number(curve[j-1])/7)
    const x1=left+advance*Number(curve[j]),y1=y+h*(.5-Number(curve[j+1])/7)
    const d=Math.hypot(x1-a,y1-b)
    const ux=(x1-a)/d*thick*.51,uy=(y1-b)/d*thick*.51
    q.b.quad(point(a+uy-.52*ux,b-ux-.52*uy),point(x1+uy+.52*ux,y1-ux+.52*uy),
     point(x1-uy+.52*ux,y1+ux+.52*uy),point(a-uy-.52*ux,b+ux-.52*uy),c,M.MATTE)
   }
  }
 }
}
