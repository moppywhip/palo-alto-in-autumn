import {atan2,abs,cos,sin,hypot,pi} from './palette.js'
import {connected} from './campusBoundary.js'
import {southernPhotos} from './outings.js'
import {odoriRoom,odoriArrival} from './calOxfordOdoriPlan.js'
import {cohoArrival} from './cohoPlan.js'
import {starRoom,starArrival} from './calWestGrantStarPlan.js'
const stop=(id,name,short,street,x,z,a,b,fx,fz,h,range,note)=>({id,name,short,street,x,z,a,b,fx,fz,h,range,note})
export const places=[
 stop('theatre','Stanford Theatre','Stanford Theatre','University Avenue',36.22,-10.21,.114,.161,51.08,-9.094,4.84,40,'Catch the glow of the marquee beneath the plane trees.'),
 stop('plaza','Lytton Plaza','Lytton Plaza','University & Emerson',8.838,16.551,.149,-.041,13.088,14.919,.997,22,'Look across the water toward the red pizzeria sign.'),
 stop('ramona','Ramona Street','Ramona Street','Historic district',79.892,27.87,.59,.258,99.74,41.57,5,61,'Look for the arch beside the stairs. Walk through to Bryant Street.'),
 stop('university','University Avenue','The avenue','University & Florence',264.374,-8.627,1.932,.136,257,11.47,4.11,48,'Cross to the glass doors at 340 and walk beneath the steel arches.'),
 stop('varsity','Varsity Theatre','The Varsity','University & Kipling',424.017,-10.155,1.122,.158,435.1,11.04,5.41,40,'Walk beneath the sign and into the arcade.'),
 stop('park','Heritage Park','Heritage Park','Homer Avenue',286.146,446.12,2.514,.202,256.313,470.432,10.614,80,'Find the tall redwood and the circular path at its feet.'),
 stop('prof','Professorville','Professorville','Bryant Street',173.913,762.894,.183,.117,187.63,763.14,3.31,42,'Frame a front porch in the autumn canopy.'),
 stop('garage','The HP Garage','HP Garage','Addison Avenue',294.751,696.543,-1.114,.146,295.91,669.85,1.83,46,'Spot the green doors up the driveway.'),
 stop('paly','Palo Alto High School','Paly','Tower Drive',-472.882,953.237,.074,.403,-444.815,948.2,11.912,82,'Cross the brick walk to the Tower Building. Turn left inside for the old library, or go through to the quad.'),
 stop('village','Town & Country Village','Town & Country','El Camino & Embarcadero',-472.984,698.819,-1.356,.313,-471.948,693.494,3.711,42,'Frame the lantern between the palms, then follow the arcade to the bookshop.'),
 stop('lincoln','Lincoln Avenue','Lincoln Avenue','Emerson to Ramona',22.087,835.984,-1.722,.278,23.031,828.879,3.398,57,'Look through the break in the hedge at the lower gable. Follow the sidewalk toward Ramona Street.'),
 stop('stadium','Earl Hansen Viking Stadium','Viking Stadium','Palo Alto High School',-324.733,1229.322,-.043,.137,-316.567,1225.627,4.524,72,'Frame the longship above the gate or walk under the clay-tiled tower.'),
 stop('homer','Homer Avenue','Homer Avenue','Emerson to Ramona',22.464,429.966,2.48,.056,19.961,432.62,2.81,35,'Step through the green doors at Cassis or follow the hanging lights into the bakery courtyard.'),
 stop('alma','El Palo Alto Park','El Palo Alto','Alma footbridge',-174.31,-681.24,-1.355,.062,-181.24,-687.64,9.23,55,'Find the namesake redwood beside the railway, then cross the footbridge.'),
 {...stop('creek','San Francisquito Creek','Creek bed','Below the footbridges',-155.02,-692,-2.691,.192,-170.56,-699.96,.276,69,'Look up for the two bridges. Dotted paths are descents in the game only.'),lower:true},
 stop('willow','Willow Place Bridge','Willow Place','Palo Alto Avenue',303.74,-722.12,-.199,.062,322.82,-725.87,1.69,58,'Follow the steel rails across the bend, or take the bank path beside the bridge.'),
 stop('whole','Whole Foods Market','Whole Foods','Emerson & Homer',-28.561,430.278,-1.561,.151,-28.566,413.634,5.342,42,'Look across the crossing toward the tall fanlight over the grocery entrance.'),
 stop('station','Palo Alto Station','The station','Southbound platform',-227.346,-80.931,2.475,.105,-231.001,-74.436,4.273,58,'Look for the metal lettering. The stairs beside the ticket machines lead under the tracks.'),
 stop('path','Embarcadero Bike Path','Bike path','South end of the station',-230.652,78.78,1.558,.007,-230.264,99.517,1.78,50,'Follow the railroad fence toward Homer. Press B while exploring to ride a bicycle.'),
 {...stop('tunnel','Homer Tunnel','Homer Tunnel','Below the railroad',-205.21,415.094,.201,.033,-191.285,417.81,.466,29,'Look up at the daylight coming through the glass, then follow either ramp back to the street.'),under:true},
 stop('gates','Palm Drive Gates','Palm Drive','Stanford entrance',-464.204,33.106,2.848,.256,-474.618,36.643,4.525,65,'Pass through the sandstone arch for a view down the rows of palms.'),
 stop('bells','Bell’s Books','Bell’s Books','536 Emerson Street',-6.871,83.32,3.141,.078,-11.628,83.32,2.462,24,'Step inside and take the center staircase to the gallery and map cabinet.'),
 stop('macarthur','MacArthur Park','MacArthur Park','27 University Avenue',-292.658,-56.779,-1.623,.179,-293.625,-69.884,4.592,41,'Cross the veranda of Julia Morgan’s former Hostess House and walk through to the terrace.'),
 stop('webster','Webster Street','Webster','South of Hamilton',690.738,194.513,-.475,.181,700.572,188.626,3.217,45,'Look for the paired porches under one dormer. Follow the curved walk next door to see the diamond panes.'),
 stop('methodist','First Methodist Church','First Methodist','625 Hamilton Avenue',691.768,150.357,-1.042,.372,700.971,127.139,11.623,56,'Follow the folds of the sanctuary roof around to the stained glass on Webster. The garden court opens off Hamilton.'),
 stop('inn','The Cowper Inn','Cowper Inn','705 and 711 Cowper Street',519.802,312.951,.332,.264,527.642,316.079,4.049,44,'Find the tower between the redwoods. The brick path beside the sign leads to the guest court.'),
 stop('greenrow','GreenRow','GreenRow','Town & Country · Suite 10',-407.48,590.993,-.89,-.041,-405.861,589.12,1.619,23,'Go inside for the fabric wall. Turn right along the walk for The UPS Store, Antoine’s and Rowan, or left for Poké House.'),
 stop('cardvault','CardVault','CardVault','Town & Country · Suite 125',-297.947,684.576,2.157,-.052,-303.407,692.801,1.575,27,'Look through the round vault into the lounge. Cross the drive for Briggs & Riley and Framebridge.'),
 stop('eyerly','Fred Eyerly Tower Well Park','Tower Well Park','201 Alma Street',-160,-406.15,.031,.448,-135,-402.294,9.431,47,'Follow the granite path to the two benches. Look for the iron hand wheel and the water tower behind it.'),
 stop('local271','Local Union 271','Local Union 271','271 University Avenue',134.93,-10.178,-1.571,.013,134.93,-12.423,2.242,14,'Press Q near a table to order. Try the open doors, the parklet or a high-top by the bar.'),
 stop('wildseed','Wildseed','Wildseed','Town & Country · Suite 110',-350.52665,725.4146,.586,-.032,-347.77487,726.75146,1.828,19,'Walk through the teal doors. Look for a seat by the blue banquette or out on the patio. Press Q to sit.'),
 stop('zola','Zola + BarZola','Zola','585 Bryant Street',179.84,126.301,-.438,.043,183.881,124.621,1.656,16,'Walk past the window lounge. Turn left through the curtains for the dining room, or take a seat by the bar. Press Q to sit.')
]
if(connected)places.push(
 stop('quad','Main Quad','Main Quad','Memorial Church',-1887,657,2.713,.121,-1950,684,17.34,118,'Step through the middle bronze doors below the mosaic. Press Q beside a pew to sit under the dome.'),
 stop('stanford-oval','The Oval','The Oval','End of Palm Drive',-1643,565.1,2.75,.034,-1659,559,2.57,114,'Follow the path beside the lawn up toward the arches of Memorial Court.'),
 stop('palm','Palm Drive','Palm Drive','Stanford Arboretum',-1073,290.77,2.745,.031,-1108,307.32,5.62,112,'The shared paths on both sides lead back through the gates to University Avenue. Press B to ride.'),
 stop('hoover','Hoover Tower','Hoover Tower','Serra Mall',-1649,834,2.507,.487,-1715,882,57.8,220,'Walk through the bronze doors past the galleries. Take the elevator on the left to see the Quad from the bells.'),
 stop('court','Memorial Court','Memorial Court','Main entrance to the Quad',-1804,620,2.723,.068,-1835,635,12.34,51,'Stand between the two arcades and turn back to see the line of palms beyond the Oval.'),
 stop('stanford-stadium','Stanford Stadium','Stanford Stadium','Gate 2 · Nelson Road',-878.365,982.257,-.763,.084,-790,820,26,199,'Walk through Gate 2. Turn right behind the ticket office and take the stairs down to the field tunnel.'),
 stop('cantor','Cantor Arts Center','Cantor','Lomita Drive',-1442.528,293.423,-1.6473,.33,-1442,257,14,77,'Circle Deborah Kass’s yellow OY/YO to read it both ways. Climb the stone steps and look back through the columns.'),
 stop('bookstore','Stanford Bookstore','Bookstore','White Plaza',-2062.3514,920.0995,1.16164,.08,-2054,956,16.5,57,'Take the stairs to the café or turn around for the Claw. Press Q at a free chair or a stone bench.'),
 stop('bing','Bing Concert Hall','Bing Concert Hall','Lasuen Street',-1310,577.9,1.098,.194,-1281,630,13.7,95,'Enter through the glass doors, follow the bamboo gardens to the concert hall, then take the stairs to the stage.'),
 stop('shopping-center','Stanford Shopping Center','Garden Walk','Stanford Shopping Center',-471.9218,-487.8522,3.073,.079,-501.13,-494.451,3.41,90,'Follow Garden Walk past the windows and turn toward the outdoor tables. Find individual shops under Walk-ins.'),
 stop('circle-p','Marguerite at Caltrain','University Circle','Platform South',-276.82,45.729,-2.494,.062,-278.338,44.512,2.64,17,'Press Q by the Stanford sign to take Line P up Palm Drive to the Oval. E changes your view.'),
 stop('oval-p','Marguerite at the Oval','Campus Oval','Shuttle to Caltrain',-1669.263,632.897,-2.88,.067,-1671.425,632.183,6.893,17,'Look for the red P beside the shelter. Press Q to ride down Palm Drive to University Circle.'),
 stop('frost','Frost Amphitheater','Frost','Across the lawn from the stage',-1372.84,743.239,2.69727,.109,-1412.32,761.37,1.24,91,'Walk down the terraces toward the stage. Take either set of stairs beside the stone wall and look back at the bowl.'),
 stop('earth-garden','Green Earth Sciences garden','Garden bridge','Green Earth Sciences Building',-2160.124,448.147,-.40621,-.247,-2146.34,442.22,10.57,36,'Walk across the bridge, then turn down the ramp. The garden path passes beneath the bridge.'),
 stop('flomo','Florence Moore Hall','FloMo','Dining terrace',-2460.335,935.134,-.456,-.086,-2450.31,929.582,18.538,49,'Follow the brick terrace to the curved stairs. The path through the double doors leads back to the dorms.'),
 stop('rodin','Rodin Sculpture Garden','Rodin','Lomita Drive · Cantor Arts Center',-1514.751,290.1,-.3007,.136,-1501.08,285.86,6.192,38,'Climb the four curved steps for a close look at The Gates of Hell. The bridge to your left leads between the cypresses.')
)
export const start=places[0],paly=places.find(p=>p.id==='paly')
// Preserve the original 32 town and 16 campus journal IDs. Only offer
// southern photos after both the campus and street survey are installed.
const southern=connected?places.concat(southernPhotos,
 stop('starbird',starRoom.name,starRoom.name,'2515 El Camino Real · Suite 102',...starArrival,.024,
  starRoom.x,starRoom.z,2.124,15,'Enter from Sherman Avenue. Press Q at a window table or under the yellow umbrella to order.'),
 stop('odori',odoriRoom.name,odoriRoom.name,'2111 El Camino Real',...odoriArrival,.033,
  odoriRoom.x,odoriRoom.z,2.047,14,'Inside the glass doors, turn left for a booth by the wave mural or right for the sushi counter. Press Q to sit and order.'),
 stop('coho','CoHo','CoHo','The Coffee House · Tresidder Memorial Union',...cohoArrival,
  -2232.708,859.21,14.955,14,'The aisle runs from patio to patio. Take a seat by the counter for coffee or a panini, or walk over to the piano by the east windows.')
):places
export const placesFor=data=>data?.oldPaloAlto?southern:places
export function closest(p,aim=false,landmarks=places){
 let found=null,best=Infinity
 for(let l of landmarks){
  let dx=l.fx-p.x,dz=l.fz-p.z,y=l.h-p.y
  if(l.id==='stadium'&&p.z<1200){
   dx=-313.5675-p.x;dz=1177.157-p.z;y=5.584-p.y
  }
  let d=hypot(dx,dz),dist=d/l.range
  let score=dist
  if(l.id==='prof'&&p.x>=148&&p.x<392&&p.z>559&&p.z<967){score*=.52;dist=.59}
  if(l.id==='park'&&p.x>=182&&p.x<338&&p.z>=427&&p.z<=498){score*=.4;dist=.36}
  if(l.id==='garage'&&p.z>671&&p.z<713&&abs(p.x-298)<10)score*=.44
  if(l.id==='varsity'&&p.z>10&&p.z<38&&abs(p.x-435)<6)score=.19
  if(l.id==='plaza'&&p.z>7&&p.z<42&&p.x>6&&p.x<34){score*=.35;dist=.6}
  if(dist>1||score>=best)continue
  if(aim&&l.id!=='park'&&l.id!=='prof'&&l.id!=='plaza'&&!(l.id==='varsity'&&score<.2)){
   const dot=((dx*cos(p.a)+dz*sin(p.a))*cos(p.b)+y*sin(p.b))/(hypot(dx,dz,y)||1)
   if(dot<cos(Math.min(1.136,p.fov*pi/180*.854)))continue
  }
  found=l;best=score
 }
 return found
}

// Theatre to the Paly tower. Streetlights and parked cars keep the
// waypoints clear even when a scene is loaded without the route planner.
export const scenicStops=[
 [77.41,-10.088],[77.68,125.92],[180.25,158.25],[178.67,433.284],[282.34,457.11],
 [333.735,571.105],[333.62,695.437],[295.62,695.458],[163.017,711.39],
 [162.823,975.977],[-20,974.38],[-83.502,980.051],[-306.421,837.021],
 [-374.046,801.453],[-384.571,810.186],[-388.099,870.378],[-412.551,894.813],
 [-431.9,892.815],[-451.997,895.511],[-457.987,912.667],[-464.793,935.49],[-468.889,950.399]
]
