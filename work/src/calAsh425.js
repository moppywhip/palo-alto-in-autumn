// A very narrow restaurant frontage next to the cinema, with a red
// canopy and paired white flowers on the dark sign.
import {pi,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet} from './display.js'
import {cap,shutter,enamel,aluminum,cedar} from './calAshMasonry.js'
import {patio,chair} from './calAshPatios.js'
import {pendant,slope,bay} from './calAshShop.js'
const gold=0xc69b56,paper=0xffedcb,sage=0x4d7167,red=0x8b3429,navy=0x292d32,cream=0xe7dbc1,teak=0x835035
export const lotus=[{
 name:'Lotus Thai Bistro',base:.139,
 style:{table:0xb39372,chairs:[0x604936,0x584331],seat:'weave',round:true,meal:0xb8862f},
 rows:[[-49.946,9.577,.049,5,0],[-48.379,9.498,-.037,5,5]],
 parasols:[[-50.762,9.441,0x28568a,-1.413],[-47.529,9.68,0x427591,-1.316]],
 flowers:[[-51.381,9.472,.687,0x7b4441,0,1,0xf4835c,true],[-48.157,12.447,.631,navy,0,0,0xd17c39,true]]
}]
function card(q,l){
 q.box(0,0,0,.556,.743,.062,teak,M.PLANK,29)
 q.front(0,0,.036,.483,.663,0xfaecd6,M.MATTE)
 sign(q,0,.221,.049,.438,.091,'LOTUS',red,'Serif',680,4)
 if(l===2)for(let j=-1;j<8;j++){
  q.front(-.051,.096-j*.051,.044,.243+.073*(j%2),.009,0x6a4b36,M.MATTE)
  q.front(.148,.096-j*.051,.044,.042,.009,0x8d5635,M.MATTE)
 }
}
function blossoms(q,l){
 q.box(0,3.837,.136,2.729,.929,.196,0x1f2b32,M.METAL,29)
 if(!l)return
 const p=q.sub(-.873,.239)
 for(let s of [-1,1]){
  const x=s*.158
  p.pipe([x,3.665,0],[x*.271,3.526,0],.013,sage,M.METAL,.012,4,false)
  for(let v of [-1,1]){
   p.pipe([x,3.654,.014],[x+v*.139,3.916,.013],.072,0xede2dc,M.MATTE,.005,6,false)
   p.disk(x+v*.104,3.582,.011,.107,.028,sage,M.MATTE,8)
  }
  p.disk(x,3.833,.028,.072,.178,enamel,M.MATTE,9)
 }
 sign(q,.373,3.986,.246,1.668,.402,'LOTUS',paper,'Serif',630,4)
 sign(q,.291,3.587,.246,1.784,.183,'THAI BISTRO',0x96b4a1,'Serif',540,5)
}
function tables(q,l){
 for(let i=0;i<4;i++){
  const x=i===0?-.883:.818
  const u=q.sub(x,-1.749-i*1.794)
  u.box(0,.928,0,1.084,.075,.76,0xb28959,M.PLANK,31)
  u.pole(0,0,.159,.728,.071,navy,M.METAL,.068,6,false)
  for(let s of [-1,1])chair(u.sub(.074,s*.713,s>0?pi:0,.162),1,0x4d372f,'weave')
  if(l===2){
   u.pole(-.289,0,.981,.126,.049,red,M.GLAZE,.027,6,'end')
   u.pole(-.289,0,1.093,.224,.009,sage,M.METAL,.008,5,false)
   u.ball(-.289,1.332,0,.068,0xf1898d,M.MATTE,.078,.069,5)
   for(let s of [-1,1]){
    u.pole(.066,.213*s,.967,.022,.126,enamel,M.GLAZE,.137,8,'end')
    u.box(.288,.971,.231*s,.079,.014,.161,0xd6ba8b,M.FABRIC,31)
   }
  }
  pendant(u,0,-.011,3.371,2.049,0xa67b48,.196)
 }
}
export function thai(q,l){
 const w=q.len
 q.box(0,5.257,-.826,w,4.621,1.677,cream,M.STUCCO,61)
 cap(q,w+.032,7.633,1.721,0xf1e5d2,.077,-.829)
 for(let s of [-1,1])q.box(s*(w/2-.111),1.561,-.121,.23,3.16,.303,cream,M.STUCCO,13)
 q.box(-w/2+.067,5.546,-2.823,.187,4.041,2.448,cream,M.STUCCO,61)
 const p=bay(q,l,w-.442,3.023,.194,teak,0x343432,.858,1.106,1,1,2.391,'425',M.PLANK)
 slope(q,l,w+.073,3.286,1.499,.349,red,'',paper,'Serif',.226,.161)
 blossoms(q,l)
 if(!l)return
 room(p,w-.526,3.409,11.937,0xdbb883,0x9f7053,0xceb191)
 tables(p,l)
 for(let s of [-1,1]){
  const r=p.sub(s*(w/2-.28),-5.647,s*pi/2)
  r.box(0,.598,.038,10.828,.899,.071,teak,M.PLANK,31)
  for(let i=-2;i<=2;i++){
   const x=i*1.936,y=2.032
   r.box(x,y,.083,.972,1.386,.061,0x694532,M.PLANK,31)
   r.front(x,y,.119,.867,1.289,i%2===0?sage:0x923f34,M.MATTE)
   r.ring(x,y,.127,.319,.511,.032,gold,M.METAL,16,0,pi*2)
   r.disk(x,y,.127,.119,.327,gold,M.METAL,10)
  }
 }
 counter(p.sub(.153,-9.411),2.847,1.162,.822,teak,cream)
 tablet(p,.932,-9.297,1.187,l)
 card(q.sub(-1.077,-.061,0,1.733),l)
 q.front(-.482,1.587,-.018,.417,.146,paper,M.MATTE)
 sign(q,-.482,1.581,-.011,.392,.104,'OPEN',red,'Sans',670,3)
}
