// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {PatioStyle} from '../types/patios.js' */
// Local origin at the table surface, facing away from the person eating.
// Keep every item in its own wedge so adjacent place settings can coexist.
import {M,pi,tint} from './palette.js'

const ivory=0xebe7d8,steel=0xb8bbb7,linen=0xe8dcc6,leaf=0x68813d,ink=0x372f2c

/** @param {Frame} q @param {number} seed */
function coffee(q,seed){
 const c=seed%4?ivory:0x587078
 q.pole(0,0,0,.009,.064,c,M.GLAZE,.072,9,'end')
 q.pole(0,0,.009,.086,.031,c,M.GLAZE,.048,9,'end')
 q.pole(0,0,.095,.001,.043,seed%3?0x5d3a26:0xb88763,M.MATTE,.043,9,'end')
 if(!(seed%3))q.pole(.007,.003,.096,.001,.021,linen,M.MATTE,.021,7,'end')
 q.box(.067,.06,0,.008,.042,.016,c,M.GLAZE)
 for(let side of [-1,1])q.box(.054,.06+.021*side,0,.032,.009,.014,c,M.GLAZE)
}

/** @param {Frame} q @param {number} seed */
function breakfast(q,seed){
 // Glazed plate, shallow stack, butter and berries. Mug handle to the right.
 q.pole(-.042,0,0,.016,.089,ivory,M.GLAZE,.116,11,'end')
 for(let i=0;i<3;i++){
  q.pole(-.042+.003*i,.002*i,.016+i*.016,.016,.079,0xba7334,M.MATTE,.078,9,'end')
 }
 q.box(-.056,.071,0,.038,.014,.029,0xf3ce72,M.MATTE,31)
 for(let i=0;i<4;i++)q.pole(.011+i*.012,-.046+i*.021,.017,.018,.013,i%3?0x332e48:0xbf3831,M.MATTE,.009,5,'end')
 coffee(q.sub(.157,-.025,.018),seed)
}

/** @param {Frame} q @param {number} seed */
function sushi(q,seed){
 // Three pieces on a dark rectangular tray. The parallel sticks sit
 // across the near edge, separate from the tray and dipping bowl.
 q.box(-.036,.012,.006,.237,.024,.121,ink,M.GLAZE,31)
 for(let i=0;i<3;i++){
  const a=q.sub(-.111+.075*i,.009,-.174+.09*i)
  a.box(0,.035,0,.041,.024,.064,ivory,M.MATTE,31)
  const c=[0xe88056,0xc64a39,0xe6c983][(seed+i)%3]
  a.box(0,.052,0,.053,.012,.084,c,M.MATTE,31)
  if(c===0xe88056)for(let j of [-1,0,1])a.sub(.001,j*.017,.247).flat(0,.059,0,.049,.004,0xf9c594,M.MATTE)
 }
 q.pole(.132,-.024,0,.028,.031,ivory,M.GLAZE,.042,8,'end')
 q.pole(.132,-.024,.028,.001,.035,0x47211a,M.MATTE,.035,8,'end')
 q.box(-.087,.005,-.093,.024,.01,.043,0x734136,M.GLAZE,31)
 for(let z of [-.101,-.085])q.box(.001,.013,z,.228,.006,.006,0xe3c290,M.PLANK,31)
}

/** @param {Frame} q @param {PatioStyle} style @param {number} seed */
function plate(q,style,seed){
 const c=style.meal||0xd88b3b
 q.pole(0,0,0,.018,.084,ivory,M.GLAZE,.126,11,'end')
 if(style.course==='pizza'){
  q.pole(0,0,.018,.019,.117,0xb96932,M.MATTE,.11,12,'end')
  q.pole(0,0,.037,.004,.094,c,M.MATTE,.095,11,'end')
  for(let i=0;i<5;i++){
   const d=q.sub(0,0,i*1.256+.303*seed)
   d.pole(0,.062,.041,.006,.024,ivory,M.MATTE,.021,6,'end')
   d.box(.029,.046,.034,.015,.011,.032,leaf,M.MATTE,31)
  }
 }else{
  q.pole(-.026,.016,.018,.026,.066,tint(c,.941+.02*(seed%6)),M.MATTE,.059,8,'end')
  for(let i=0;i<4;i++){
   const d=q.sub(.052,.017,i*1.78+seed)
   d.box(0,.03+.003*i,.027,.032,.022,.037,[leaf,0xbac567,0xc73f2e,0x547527][i],M.MATTE,31)
  }
 }
 q.flat(-.155,.002,0,.048,.17,linen,M.FABRIC)
 q.box(-.154,.006,0,.012,.006,.158,steel,M.CHROME,31)
 q.box(.151,.004,0,.014,.007,.169,steel,M.CHROME,31)
}

/** @param {Frame} q @param {PatioStyle} style @param {number} seed */
export function serve(q,style,seed){
 if(style.course==='sushi')sushi(q,seed)
 else if(style.course==='breakfast')breakfast(q,seed)
 else if(style.coffee)coffee(q.sub(.032,0,seed*.285),seed)
 else plate(q,style,seed)
}

/** @param {Frame} f @param {number} table @param {PatioStyle} style @param {number} occupied */
export function service(f,table,style,occupied){
 for(let i=0;i<4;i++)if(occupied&(1<<i)){
  const q=f.sub(0,0,i*pi/2,.761)
  serve(q.sub(0,-.254),style,table*4+i)
 }
}
