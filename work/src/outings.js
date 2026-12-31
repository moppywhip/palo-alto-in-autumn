import {connected} from './campusBoundary.js'

// These are outdoor approaches. They share the guide and the map with
// walk-in doors, but don't open a room or renumber the photo journal.
// A point on the public walk leaves room for the third-person camera.
const view=(key,name,street,x,z,a,b,aliases='')=>({id:'walk:'+key,name,short:name,street,x,z,a,b,aliases})
const stop=(key,name,street,x,z,yaw,pitch,aliases)=>view(key,name,street,x,z,yaw*Math.PI/180,pitch*Math.PI/180,aliases)
export const outings=[
 stop('addison','Addison Elementary School','Webster Street · Addison Avenue',688.35,756.07,16,7,'650 Addison Avenue Addison school library'),
 stop('playground','Magical Bridge Playground','Addison Elementary · Middlefield Road',836.233,793.8,168,0,'Addison swings'),
 stop('scott','Scott Park','Channing Avenue',261.945,571.38,92,2,'Scott street park'),
 stop('court','Emerson bungalow court','934–944 Emerson Street',-7.48,648.24,180,4,'934 emerson 936 emerson 938 emerson 944 emerson'),
 stop('castilleja','Castilleja School','Embarcadero Road · Bryant Street',122.788,1121.82,90,4,'1310 Bryant Street Gunn administration building Circle'),
 stop('churchill','Churchill Avenue','Across from Palo Alto High School',-416,1412.06,106.2,6,'Paly 30 Churchill'),
 stop('woodmark','Woodmark at University Park','325 Channing Avenue',214.821,555.29,-88,8),
 stop('bryant','Palo Alto Post Acute','911 Bryant Street',179.793,600.962,1,5),
 stop('hawthorne','Hawthorne Apartments','275 Hawthorne Avenue',110.434,-430.674,-84,5,'Downtown North'),
 stop('roble','Roble Vista','220 Palo Alto Avenue',73.104,-578.052,91,7,'Downtown North'),
 stop('alma','The Palo Alto','101 Alma Street',-96.45,-503.038,-89,17,'Downtown North'),
 stop('el-camino','El Camino Park','El Camino Real · Lytton Avenue',-245.669,-310.61,-108,2,'El Camino park grove')
]

if(connected)outings.push(
 stop('anderson','Anderson Collection','Lomita Drive · Stanford',-1375.692,260.518,-99.5,3.67,'art museum galleries'),
 stop('green','Green Library','Bing Wing · Stanford',-1842.793,817.174,66.52,7.22,'Lane Reading Room'),
 view('green-east','Green Library East','Hohbach Hall · Stanford',-1825.15732,942.85319,-.41375,.12193,'East Wing Stanford Libraries'),
 view('coupa','Coupa Café','Green Library · Stanford',-1845.78518,978.11219,.63935,.04014,'Coupa Green Library terrace'),
 view('old-union','Old Union','White Plaza · Stanford',-2088.065,879.240,-2.0005,.0365,'Old Union courtyard fountain'),
 view('tresidder','Tresidder patios','Tresidder Memorial Union · Stanford',-2235.702,823.387,1.2795,.0416,'CoHo coffee house Tresidder patio')
)

// Include familiar names and useful street numbers that aren't on the
// short map label. A search still leads to the original journal stop.
const names={
 theatre:'221 University Avenue Stanford Theater marquee',
 varsity:'456 University Avenue Varsity Theater',
 garage:'367 Addison Avenue Hewlett Packard',
 paly:'Paly Embarcadero Road',
 stadium:'Paly football Viking stadium track arch',
 village:'T&C Town and Country',
 lincoln:'225 Lincoln Avenue',
 alma:'El Palo Alto redwood bridge',
 creek:'San Francisquito Creek bed Alma bridge',
 willow:'Willow Place footbridge',
 whole:'774 Emerson Street',
 station:'Caltrain Palo Alto train station',
 path:'Caltrain bicycle path Town and Country rail trail',
 tunnel:'Homer Avenue underpass Caltrain',
 quad:'Stanford Memorial Church MemChu',
 'stanford-oval':'Stanford Oval',
 palm:'Stanford Palm Drive',
 'stanford-stadium':'Stanford football',
 'shopping-center':'Stanford mall',
 'circle-p':'Marguerite shuttle Caltrain',
 'oval-p':'Marguerite shuttle Oval',
 flomo:'FloMo'
}
export const mapLandmarks=places=>places.map(p=>names[p.id]?{...p,aliases:names[p.id]}:p)
