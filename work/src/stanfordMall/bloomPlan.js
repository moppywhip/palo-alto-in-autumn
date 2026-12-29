import {pi} from '../palette.js'
import {site,room,range,point,footprint,local} from './axis.js'

// The building runs about 0.7° off Garden Walk. The low black tile
// plinth, upper panels and a 6-bay recess at each centreline are each
// distinct surfaces in the street-level laser sections.
export const bw=56.442,bd=68.604,ba=-.01222
export const bloom=(b,y=.162)=>site(b,y).sub(5.761,107.277,ba)
export const sides=[
 [0,0,0,bw],           // Quarry side
 [0,-bd,pi/2,bd],      // west, facing the row of restaurants
 [bw,-bd,pi,bw],       // north, facing Shopping Center Way
 [bw,0,-pi/2,bd]       // east, facing El Camino
]
export function face(b,index,y=.162){
 const [x,z,a,L]=sides[index]
 const f=bloom(b,y).sub(x,z,a)
 f.len=L;f.mid=L*.5
 return f
}
export const doors=[0,1,2,3].map(i=>face(null,i).mid)
const base=bloom(null)
export const bb=(x,z)=>local(...point(base,x,z))
export const bloomOutline=range(0,-bd,bw,0).map(v=>bb(...v))
const entry=face(null,1)
export const bloomRoom=room('Bloomingdale’s',footprint(base,range(.322,.322-bd,bw-.322,-.322)),point(entry,entry.mid,-1.628))
bloomRoom.address='1 Stanford Shopping Center'
bloomRoom.arrival=[...point(entry,entry.mid,4.211),entry.a-pi/2]
