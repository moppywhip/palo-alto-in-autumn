// Commercial properties where the use on the building footprint differs
// from the street frontage. Surveys and dates in references/commerce.md.
import {homerRow,rowWalls,rowHeight} from './homerRow.js'
import {homer260,homerWalls,homerHeight} from './homer260.js'
import {ramona820,officeWalls,officeHeight} from './ramona820.js'
import {ramona819,zionWalls,zionHeight} from './ramona819.js'
import {almaClinic,redWalls,redGrade} from './alma999.js'
import {almaStudios,almaWalls,almaGrade} from './almaStudios.js'

export const commerce={
 51571:almaStudios,
 51634:almaClinic,
 51711:homerRow,
 51714:ramona819,
 64486:ramona820,
 64495:homer260
}

export function commerceWalls(g,rec){
 const id=rec[0]
 if(id===64486){officeWalls(g);return true}
 if(id===51711){rowWalls(g);return true}
 if(id===64495){homerWalls(g);return true}
 if(id===51714){zionWalls(g);return true}
 if(id===51634){redWalls(g);return true}
 if(id===51571){almaWalls(g);return true}
 return false
}
export function commerceHeight(x,z){
 if(x>47.102&&x<80.825&&z>=462.527&&z<479.799)return officeHeight(x,z)
 if(x>6.92&&x<79.851&&z>430.141&&z<470.016)return rowHeight(x,z)
 if(x>92.81&&x<112.155&&z>460.66&&z<480.534)return zionHeight(x,z)
 if(x>92.82&&x<163&&z>430.33&&z<474.1)return homerHeight(x,z)
 if(x< -129&&x> -166&&z>663&&z<698)return redGrade(x,z)
 if(x< -129&&x> -162&&z>712&&z<774)return almaGrade(x,z)
 return null
}
