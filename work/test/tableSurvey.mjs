import assert from 'node:assert/strict'
import {TableSurvey} from '../mac/tableSurvey.mjs'
import {seated,stool,walk} from '../src/pose.js'

// Place triangles in world coordinates, including a negative grid seam,
// an upstairs table, rotated patrons and several body sizes.
for(const s of [.882,1,1.119])for(const a of [0,Math.PI/4,-1.35,Math.PI]){
 const g={x:-3.047,z:.957,y:2.731,a,s,index:11,act:seated}
 const mirror={...g,index:21,x:g.x+4,act:stool}
 const survey=new TableSurvey({
  static:[g,{...g,act:walk}],patrons:[mirror,{...g,support:{raise:0}}]
 })
 const cell={x:-1,z:0,extra:0}
 // The first table spans two source tiles. One has its triangle
 // winding reversed. Both must contribute to the same seat.
 function top(actor,x0,x1,d0,d1,y,flip=false){
  const point=(x,z)=>[actor.x+s*(x*Math.cos(a)-z*Math.sin(a)),actor.y+y*s,actor.z+s*(x*Math.sin(a)+z*Math.cos(a)),0,0]
  const v=[...point(x0,d0),...point(x1,d0),...point(x0,d1),...point(x1,d1)]
  const i=[0,1,2,1,3,2]
  survey.gather({...cell},{v,i:flip?i.reverse():i,ii:i.length})
 }
 assert.deepEqual(survey.result().map(row=>row.slice(3)),[[null,null],[null,null]])
 top(g,.231,.655,-.411,0,.751)
 top(g,.231,.655,0,.411,.751,true)
 top(mirror,.231,.655,-.411,.411,.728)
 let [both,stools]=survey.result()
 assert.deepEqual(both.slice(0,3),[11,-3047,957])
 assert.deepEqual(stools.slice(0,3),[21,953,957])
 for(const i of [3,4]){
  const [x,y,z]=both[i]
  assert.ok(x>.16&&x<.38&&Math.sign(z)===(i===3?-1:1))
  assert.equal(y,.751)
  assert.equal(stools[i][1],.728)
 }
 // An item between the elbow and the table prevents that contact.
 top(g,.144,.254,.021,.349,.954)
 top(mirror,.083,.155,-.359,.362,.899)
 // High awnings and the floor do not count as cutlery or tableware.
 top(g,.021,.63,-.349,0,1.45)
 top(g,.021,.63,-.349,0,.06)
 const [left,blocked]=survey.result()
 assert.deepEqual(left[3],both[3])
 assert.equal(left[4],null)
 assert.deepEqual(blocked.slice(3),[null,null])
}
console.log('Measured wrist supports on split tables and obstructed settings at 12 transforms')
