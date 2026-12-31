import {clearUnderstory} from './sitePlants.js'
import {Garden} from './palySouthGarden.js'
import {westYards} from './palySouthWestYards.js'
import {middleYards} from './palySouthMiddleYards.js'
import {eastYards} from './palySouthEastYards.js'

const plans={...westYards,...middleYards,...eastYards}

// Replace the low returns only where the border itself is laid out or
// the old plant clumps would cover the new walks, drives and terraces.
// Retain all of the city's street trees, including the curbside strips.
function replant(data){
 clearUnderstory(data,(x,z)=>{
  if(z<=1413.05||z>1452.98||x< -584.5||x> -204.98)return false
  if(x< -444.302)return z<1421.1||x> -576.77&&x< -565.4&&z<1443.482||x< -544.268&&x> -555.56||
   x> -529.66&&x< -521.613||x> -509.533&&x< -502.232||
   x> -491.637&&x< -484.941||x> -473.235&&x< -466.81||
   x> -466.683&&(x> -454.897||z>1439&&z<1448.283)
  if(x< -332.756)return z<1422.512||x< -401.532||x> -390.023
  if(x> -315.219&&x< -256.238)return z<1420.257||x< -307.843||
   x> -293.971&&x< -287.382||x> -278.529
  return x> -238.727
 })
 data.t=data.t.filter(([x,z])=>!(x===-425.5&&z===1420))
 data.t.push([-305.883,1416.807,7,7.683,2.225,.297,3,0,[7,-11,9,-4,11,3,7],'Syagrus romanzoffiana'])
 for(const t of data.t){
  // Keep the small trees beside the paved court and clear of the
  // new rear pavilion. The large maple remains next to the Tudor.
  if(t[0]===-551.2&&t[1]===1429.1)t.splice(0,2,-554.894,1427.839)
  if(t[0]===-384.5&&t[1]===1432)t.splice(0,2,-385.428,1429.811)
 }
}

export function streetscape(y){
 const plan=plans[y.site.id]
 if(!plan)return
 if(y.site.id===49840)y.plant=replant
 const garden=new Garden(y)
 plan(garden)
 garden.install()
}
