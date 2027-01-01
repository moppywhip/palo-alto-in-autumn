import {site} from './calAshPlan.js'
import {upper} from './calYaleGrantUpper.js'
import {bank} from './calYaleGrantBank.js'
import {offices} from './calYaleGrantLobby.js'
import {plaza,plazaGrade,portico} from './calYaleGrantPlaza.js'
import {drive,outsideCars} from './calYaleGrantDrive.js'

function office(f,l,g){
 if(!g)upper(f,l)
 bank(f,l,g)
 offices(f,l,g)
 portico(f,l,g)
 drive(f,l,g)
}
export const grantOffice={
 ...site(65650,office,(f,g)=>office(f,0,g),plaza),
 grade:plazaGrade,
 extra:outsideCars.add
}
