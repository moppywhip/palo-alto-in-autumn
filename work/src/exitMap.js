// A destination is fixed for each interior grid. The offline compiler
// stores a direction per reachable cell, with runs of up to ten cells
// in one printable byte. Only expand a room when someone asks to leave.
export function gridKey([x,z,w,h,exit],step,layer=0){
 return [layer,Math.round(x*10000),Math.round(z*10000),w,h,exit,step].join('/')
}
export function readExit(text,[,,w,h,exit]){
 if(!text)return null
 const size=w*h,link=new Int32Array(size)
 const offsets=[0,1,-1,w,-w,w+1,w-1,1-w,-w-1]
 let n=0
 for(let j=0;j<text.length;j++){
  const v=text.charCodeAt(j)-32
  if(v<0||v>=90)return null
  const end=n+1+Math.floor(v/9),d=offsets[v%9]
  if(end>size)return null
  if(!d){n=end;continue}
  for(;n<end;n++)link[n]=n+d
 }
 if(n!==size||exit<=0||exit>=size)return null
 link[exit]=exit
 return link
}
