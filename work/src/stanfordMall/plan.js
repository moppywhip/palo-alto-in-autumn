// Private side of the walk around the main Stanford Shopping Center block.
// Measured against 2025 County photography, the City's RoadEdge and
// existing public footways. Drive mouths meet the *inside* edge of each
// sidewalk and stay open clear across it. All coordinates in game metres.
// See references/stanfordMall.md for sources and registration.
export const mallBoundary=[
 // Quarry at El Camino to Pear Lane, Sweet Olive and Arboretum
 [-369.84,-273.20],[-374.48,-270.21],[-388.71,-270.96],[-393.63,-272.51],
 [-504.73,-280.38],[-511.71,-284.03],[-540.83,-285.56],[-546.22,-284.16],
 [-567.29,-285.67],[-620.92,-291.54],[-630.18,-292.31],[-680.56,-297.13],
 [-697.72,-297.89],[-716.25,-297.11],[-733.39,-295.26],[-766.28,-284.29],
 [-891.21,-241.49],[-896.72,-241.2],[-900.49,-243.04],[-902.55,-246.81],
 // Arboretum Road
 [-905.97,-269.83],[-916.72,-319.97],[-927.84,-353.91],[-927.03,-359.37],
 [-932.09,-378.71],[-936.1,-384.96],[-939.58,-411.54],[-953.43,-470.33],
 [-965.31,-507.06],[-965.09,-511.87],[-962.48,-515.78],
 // Sand Hill Road
 [-923.39,-536.05],[-819.08,-592.96],[-800.05,-603.57],[-725.34,-645.83],
 [-696.71,-660.21],[-684.97,-668.34],[-668.9,-675.11],[-644.25,-686.37],
 [-638.04,-689.46],[-623.65,-693.82],[-596.79,-700.53],[-580.24,-703.28],
 [-548.71,-705.56],[-533.91,-705.56],[-508.05,-703.86],[-449.81,-693.49],
 [-429.34,-690.26],[-422.28,-688.85],[-404.91,-681.13],[-380.94,-676.96],
 [-333.8,-672.93],[-330.46,-671.39],[-328.77,-668.44],
 // El Camino Real to Quarry
 [-335.56,-600.64],[-337.26,-576.73],[-339.64,-542.3],[-340.89,-539.88],
 [-346.07,-493.68],[-348.57,-489.83],[-349.99,-473.26],[-349.04,-468.5],
 [-360.14,-343.31],[-367.68,-281.44]]
export const mallOutline=mallBoundary.flat()

// [name, x, z, width, inbound heading]. Width across sidewalk interface.
// The median is included in the width of a split carriageway. The stripe
// crossing the mouth itself belongs to the public street geometry.
export const mallDrives=[
 ['Pear Lane',-525.55,-284.76,19.48,-1.475],
 ['Quarry service',-625.42,-291.91,7.37,-1.475],
 ['Sweet Olive Way',-749.73,-289.81,20.3,-1.522],
 ['Orchard Lane',-929.51,-368.84,15.12,-.337],
 ['Plum Lane',-809.32,-598.4,13.05,1.104],
 ['London Plane Way',-655.34,-681.3,12.8,1.422],
 ['Sand Hill west',-523.32,-704.86,8.12,1.661],
 ['Sand Hill east',-440.97,-692.1,12.68,1.681],
 ['Pistache Place',-336.34,-589.53,13.18,-3.05],
 ['Shopping Center Way',-349.36,-480.55,10.26,-3.054]]
export const mallWalks=[
 ['El Camino / Quarry',-369.84,-273.2,5.41,-2.304],
 ['Quarry gardens',-398.65,-272.87,3.48,-1.475],
 ['Arboretum / Sand Hill',-962.48,-515.78,2.36,.416],
 ['RH west',-506.89,-703.65,3.17,2.228],
 ['El Camino north',-332.88,-627.41,2.15,-3.059]]
