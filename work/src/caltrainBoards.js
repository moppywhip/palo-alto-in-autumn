// The two amber rows are separate from the fixed route strip. At night
// only the lettering is luminous. The station clock advances with the train
// when a player asks for the next service, including from the other stop.
import {M,pi} from './palette.js'
import {pic,textFit} from './atlas.js'

const casing=0x363638,edge=0x54575a,inside=0x221f1d
const states=['3 MIN','2 MIN','1 MIN','DUE','ARRIVING','BOARDING','CLOSING','DEPARTING']
const row=80,inset=7

// The letterpress prints these artwork cells at 110 px on a 4096 px sheet.
// The tiny negative V offset identifies the board and its direction.
// Keep the page coordinate intact across the entire sign and both faces.
export function boardInk(d){
 const [u,v,U,V]=pic('cal-amber-board-'+d,376,row*states.length,(c,w)=>{
  const label=(s,x,y,width,height)=>textFit(c,s,x,y,width,height,'Narrow',680,'#ffc04d',4)
  for(const [i,status] of states.entries()){
   const y=i*row
   label(d>0?'SOUTHBOUND':'NORTHBOUND',92,y+23,154,18)
   label(d>0&&i===5?'STOPPED':status,280,y+23,158,18)
   label(d>0?'SAN JOSE':'SAN FRANCISCO',92,y+56,154,18)
   label('LOCAL',280,y+56,98,18)
   // Leave the unlit spaces between columns and LED rows transparent.
   c.save()
   c.globalCompositeOperation='destination-out'
   c.fillStyle='rgba(0,0,0,.26)'
   for(let j=1;j<w;j+=3)c.fillRect(j,y,.73,row)
   for(let j=1;j<row;j+=3)c.fillRect(0,y+j,w,.68)
   c.restore()
  }
 })
 const delta=(V-v)/(row*states.length)
 const tag=d>0?2:4
 return [u,V-(row-inset)*delta-tag,U,V-inset*delta-tag]
}

export function mountedBoard(q,l,d){
 const h=2.903
 q.box(0,h,0,2.451,.659,.189,casing,M.METAL)
 for(const x of [-.921,.921])q.box(x,3.29,0,.055,.179,.084,edge,M.METAL)
 const uv=boardInk(d)
 for(const side of [q,q.sub(0,0,pi)]){
  side.front(0,h,.097,2.335,.497,inside)
  side.front(0,h,.104,2.279,.468,0xffffff,M.LIT,uv)
  if(!l)continue
  side.box(0,3.167,.13,2.36,.027,.106,edge,M.METAL)
  side.box(0,2.642,.104,2.334,.021,.038,edge,M.METAL)
  if(l===2)for(const x of [-1.19,1.19])for(const y of [2.62,3.19])
   side.disk(x,y,.098,.014,.014,0x858785,M.METAL,6)
 }
}
