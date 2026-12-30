import {readExit} from '../src/exitMap.js'

// A linked cell is either the goal itself or points to a neighbour
// on the same fine grid. Zero also encodes inaccessible cells.
export function writeExit(link,grid){
 const [,,w,h,exit]=grid
 if(link.length!==w*h||link[exit]!==exit)throw Error('unexpected exit grid')
 const v=new Map([0,1,-1,w,-w,w+1,w-1,1-w,-w-1].map((d,i)=>[d,i]))
 const bytes=new Uint8Array(link.length)
 let n=0,last=-1,run=0
 for(let i=0;i<link.length;i++){
  const d=link[i]?v.get(link[i]-i):0
  if(d===undefined)throw Error('non-adjacent step at '+i)
  if(d===last&&run<10){run++;continue}
  if(run)bytes[n++]=32+last+(run-1)*9
  last=d;run=1
 }
 bytes[n++]=32+last+(run-1)*9
 const text=Buffer.from(bytes.buffer,0,n).toString('ascii')
 const read=readExit(text,grid)
 if(!read||!Buffer.from(read.buffer).equals(Buffer.from(link.buffer)))throw Error('exit field changed during compression')
 return text
}
