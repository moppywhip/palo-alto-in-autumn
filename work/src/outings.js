// @ts-check

import {connected} from './campusBoundary.js'

// These are outdoor approaches. They share the guide and the map with
// walk-in doors, but don't open a room or renumber the photo journal.
// A point on the public walk leaves room for the third-person camera.
/**
 * @template {string} Key @param {Key} key @param {string} name @param {string} street @param {number} x
 * @param {number} z @param {number} a @param {number} b @param {string} [aliases]
 */
const view=(key,name,street,x,z,a,b,aliases='')=>({id:/** @type {const} */ (`walk:${key}`),name,short:name,street,x,z,a,b,aliases})
/**
 * @template {string} Key @param {Key} key @param {string} name @param {string} street @param {number} x
 * @param {number} z @param {number} yaw @param {number} pitch @param {string} [aliases]
 */
const stop=(key,name,street,x,z,yaw,pitch,aliases)=>view(key,name,street,x,z,yaw*Math.PI/180,pitch*Math.PI/180,aliases)
/** @type {ReturnType<typeof view>[]} */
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
 view('tresidder','Tresidder patios','Tresidder Memorial Union · Stanford',-2235.702,823.387,1.2795,.0416,'Tresidder patio'),
 view('coda','CoDa','389 Jane Stanford Way · Stanford',-1807.7558,394.6736,-.214456,.031,
  'Computing and Data Science The Hive Voyager Craft Coffee CoDa courtyard'),
 view('huang','Huang Engineering Center','475 Via Ortega · Stanford',-2040.90445,389.35040,-1.977869,-.143,
  'Jen-Hsun Huang Science and Engineering Quad SEQ ICME steps terrace courtyard'),
 view('shriram','Shriram Center','443 Via Ortega · Stanford',-2072.95647,244.06788,-.407073,-.24,
  'Bioengineering Chemical Engineering Science and Engineering Quad SEQ Via Pueblo sunken garden'),
 view('spilker','Spilker Engineering','348 Via Pueblo · Stanford',-2021.0226,326.90188,-.22898,-.055,
  'James and Anna Marie Spilker Engineering and Applied Sciences Science and Engineering Quad SEQ Nano Building oak'),
 view('varian','Varian courtyard','382 Via Pueblo · Stanford',-1956.02592,446.80401,-1.42665,.071,
  'Varian Physics Laboratory Physics and Astrophysics P&A Lomita Mall'),
 view('sequoia','Sequoia Hall','390 Jane Stanford Way · Stanford',-1862.89272,446.32114,-2.69788,.14397,
  'Department of Statistics Jacaranda Courtyard'),
 view('hewlett','Hewlett Teaching Center','370 Jane Stanford Way · Stanford',-1891.28652,366.82315,2.20092,.22021,
  'William R Hewlett Teaching Center Regional Teaching Center RTC Hewlett 200 auditorium SEQ Plaza'),
 view('packard','Packard Electrical Engineering','350 Jane Stanford Way · Stanford',-1913.05220,333.34391,-2.45312,.23058,
  'David Packard Electrical Engineering EE Bytes Cafe SEQ Plaza Packard 101')
)

// These walks require the California Avenue survey. Choose them for
// each scene independently so a legacy world keeps its original targets.
export const southernOutings=[
 view('bryant2257','2257 Bryant Street','Old Palo Alto',178.146,2481.186,-.068,.097,
  '2257 Bryant St'),
 view('bryant-cross','Bryant & N California','North California Avenue · Old Palo Alto',
  159.56,2437.366,Math.atan2(2444.4-2437.366,170.4-159.56),.016,
  'Bryant at North California Avenue Bryant and California Ave crossing'),
 view('bikeway','Bryant Street Bikeway','Bryant Street · Old Palo Alto',170.155,2458.26,-1.57,.012,
  'Bryant bike path bike boulevard bicycle boulevard cycle route'),
 view('cal-ave','California Avenue','Pedestrian district · Birch to Ash',-542.10,2506.644,3.053,.035,
  'Cal Ave pedestrian plaza shops promenade'),
 view('cal-station','California Avenue Station','Caltrain · Southbound platform',-206.17,2523.06,-1.137,.026,
  'California Ave Caltrain Cal Ave Station Park Boulevard train platform pedestrian underpass'),
 view('bowden','Jerry Bowden Park','California Avenue · East of the tracks',-134.05,2487.18,.76,.014,
  'Bowden Park playground Caltrain east underpass bike trail'),
 view('rail-palo','Caltrain to California Ave','Palo Alto Station · Southbound',-225.5958,-26.9734,.0044,-.025,
  'Ride train from downtown Palo Alto Caltrain San Jose'),
 view('rail-cal','Caltrain to Palo Alto','California Avenue Station · Northbound',-188.0391,2595.9511,3.1419,-.025,
  'Ride train from California Ave to downtown Caltrain San Francisco'),
 stop('college-terrace','College Terrace','Yale Street · Cambridge Avenue',-899.8064,2451.6822,165.646,5.91,
  'Yale Street and Cambridge Avenue College Ave'),
 stop('mayfield-fields','Mayfield Soccer Complex','2700 El Camino Real · Page Mill Road',-837.05956,2815.61238,-126.054,2,
  'Stanford Palo Alto Community Playing Fields turf football soccer picnic tables'),
 stop('lowell658','658 Lowell Avenue','Old Palo Alto · Near Middlefield Road',805.13,1692.426,86.5,8.7,
  '658 Lowell Ave Lowell at Middlefield'),
 view('cambridge','Cambridge Avenue','Ted Thompson Garage · Cambridge Post Office',
  -357.44035,2381.84036,2.07543,.102,
  'Cambridge Ave 250 Cambridge Wheatley 265 Cambridge postal mail USPS 275 Cambridge Ave Ted Thompson parking garage New Mayfield Lane'),
 view('birch-shops','Birch Street','Naschmarkt · Between California and Cambridge',
  -468.13376,2432.42346,-1.639,.071,
  '2323 Birch St Naschmarkt Austrian 2307 Birch Cambridge Optometry 2343 Birch Julian Chase Salon'),
 view('cambridge-park','Cambridge at Park','240 Cambridge Avenue · Lot 1',
  -320.62338,2378.02662,-3.012,.052,
  "240B Cambridge Ave 240 B Domino's Dominos Pizza Lot 1 Park Boulevard"),
 view('college-park','College at Park','College Avenue · Park Boulevard',
  -279.95808,2299.70639,2.07895,.058,
  'College Ave 211 College 221 College 231 College Park Boulevard 2248 Park'),
 view('peers','Peers Park','1899 Park Boulevard · Field House',-305.184,1924.198,1.915,.017,
  'Peers Park tennis basketball playground dog park Challenger Memorial Grove Southgate')
]

export const southgateOutings=[
 view('escobita','Escobita Avenue','Southgate · between Manzanita and Miramonte',-378.177,1515.505,1.538,-.026,
  'Southgate Escobita Ave Manzanita Avenue Miramonte Avenue')
]

export const terraceOutings=[
 view('werry','Werry Park','Dartmouth Street · College Terrace',-1684.33,2276.11,.087,.046,
  'William C Werry Park Dartmouth playground dog run'),
 view('weisshaar','Weisshaar Park','Dartmouth Street · College Terrace',-1656.29,2498.67,-.084,.042,
  'Dartmouth tennis courts California Avenue')
]
export const senecaOutings=[
 view('seneca','Seneca & Forest','Crescent Park · Forest Avenue',1204.397,295.175,1.151,.044,
  'Forest Ave Seneca St 701 Seneca Street Guinda Boyce Homer')
]

// These four views keep the same Explore IDs and standing points when
// they also appear in the photo journal. The focus can sit across the street
// from the public sidewalk where each visit begins.
/** @type {Partial<Record<typeof southernOutings[number]['id'],[x:number,z:number,height:number,range:number,note:string]>>} */
const subjects={
 'walk:cal-ave':[-566.74,2508.82,2.71,52,'Face west along the trees and café tables toward Ash Street.'],
 'walk:cal-station':[-200.22,2510.21,2.678,37,'Frame the southbound platform. The ramp beside the plaza leads under the tracks.'],
 'walk:bowden':[-120.91,2499.45,1.91,40,'Walk past the playground toward the bike path and the train underpass.'],
 'walk:bryant2257':[187.41,2480.56,2.57,28,'Look across the garden wall from the east sidewalk on Bryant.']
}
export const southernPhotos=Object.entries(subjects).map(([key,[fx,fz,h,range,note]])=>{
 const t=southernOutings.find(row=>row.id===key)
 if(!t)throw new Error('Missing Explore stop '+key)
 return Object.assign(t,{fx,fz,h,range,note})
})

// Include familiar names and useful street numbers that aren't on the
// short map label. A search still leads to the original journal stop.
/** @type {Record<string,string>} */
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
/** @template {{id:string}} Place @param {Place[]} places */
export const mapLandmarks=places=>places.map(p=>names[p.id]?{...p,aliases:names[p.id]}:p)
