// Estimate the pool of light on the sales floor separately from the
// 3D radiant volume. Add it to the unused blue channel of the ground
// texture, so rasterized glass and reflected views see the same shop.
import {units} from '../src/villageDirectory.js'
import {suiteByName,suiteBands} from '../src/villageSuitePlan.js'

const values={
  frame:.66,bag:.51,parcel:.57,cards:.468,glam:.391,cookie:.371,poke:.272,
  fragrance:.263,beauty:.35,bank:.491,kitchen:.412,bath:.55,stanford:.381,
  linen:.542,books:.431,yoga:.361,lagree:.456,juice:.428,howie:.315,horse:.242,tapas:.278
}
export function paintShopLight(pen){
 pen.save()
 pen.globalCompositeOperation='lighter'
 for(const v of units){
  if(!v.text||v.scene==='forthcoming'||v.scene==='cvs'||v.text==='GreenRow')continue
  const suite=suiteByName.get(v.text),d=suite?suite.depth:3.361
  const {left=0,right=0,w,q}=v,a=w*.5
  const level=values[v.scene]??.398
  pen.save();pen.translate(q.x,q.z);pen.rotate(q.a)
  pen.beginPath()
  pen.moveTo(-a,-.035);pen.lineTo(a,-.035)
  const bands=suite&&suiteBands(suite)
  if(bands?.length>1){
   const [[,elbow],[,,x0,x1]]=bands
   pen.lineTo(a,-elbow);pen.lineTo(x1,-elbow);pen.lineTo(x1,-d)
   pen.lineTo(x0,-d);pen.lineTo(x0,-elbow);pen.lineTo(-a,-elbow)
  }else{pen.lineTo(a-right*d,-d);pen.lineTo(-a+left*d,-d)}
  pen.closePath();pen.clip()
  pen.globalAlpha=level
  pen.fillStyle='#0000ff'
  if(bands)for(const [z,end,L,R] of bands)pen.fillRect(L,-end,R-L,end-z)
  else pen.fillRect(-a,-d,w,d)
  // A broad wash near the glass and separate pools along the tracks.
  const rows=Math.max(1,Math.round(d/2.045))
  for(let i=0;i<rows;i++){
   const z=d*((i+.5)/rows)
   const L=bands?.length>1&&z>=bands[0][1]?bands[1][2]:-a+left*z
   const R=bands?.length>1&&z>=bands[0][1]?bands[1][3]:a-right*z
   const width=R-L,list=Math.max(1,Math.round(width/1.873))
   for(let j=0;j<list;j++){
    const x=L+width*(j+.5)/list
    const g=pen.createRadialGradient(x,-z,.119,x,-z,1.385)
    g.addColorStop(0,'#0000ff');g.addColorStop(.483,'#000076');g.addColorStop(1,'#000000')
    pen.globalAlpha=level*.637;pen.fillStyle=g
    pen.fillRect(x-1.4,-z-1.4,2.8,2.8)
   }
  }
  pen.restore()
 }
 pen.restore()
}
