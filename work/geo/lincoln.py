"""Fit the roofs around Emerson and Lincoln.

A few short ridge ends and the deep eaves over the recessed entry at
225 Lincoln are missed by the automatic segmentation. Keep the 3DEP
cross sections and choose the ridge and hip lengths explicitly here.
The roof/wall intersection and mitered faces still use roofmodel.py.
No source images or point returns are embedded.
"""
import json
from pathlib import Path
from types import SimpleNamespace
import numpy as np
import shapely as sh
from shapely.geometry import Polygon
from roofmodel import assembly,top

models={}
# Report a separate fit for the visible envelope where components overlap.
# An isolated lower slope can otherwise be compared with returns from an
# overlying dormer or the adjoining main roof.
sections={}
def combined(name,*parts):
    if not Path('build/lincoln.npy').exists():
        return
    faces=[sections[part] for part in parts]
    ring=sh.union_all([e for e,_ in faces])
    pts=np.load('build/lincoln.npy',mmap_mode='r')
    x,z,X,Z=ring.bounds
    pts=pts[(pts[:,0]>x)&(pts[:,0]<X)&(pts[:,1]>z)&(pts[:,1]<Z)
            &(pts[:,2]>2.1)&(pts[:,3]==6)].astype(float)
    pts=pts[sh.contains_xy(ring,pts[:,0],pts[:,1])]
    if not len(pts):
        return
    y=np.maximum.reduce([np.where(sh.contains_xy(e,pts[:,0],pts[:,1]),top(w,pts),-np.inf)
                         for e,w in faces])
    dif=y-pts[:,2]
    print(name,'combined',len(pts),'returns',np.round(np.quantile(abs(dif),[.5,.8,.95]),3),'m')
    np.save('build/fit'+str(name),np.column_stack([pts,dif]))

def section(number,outline,slopes,base=None,offset=.789):
    def pts(a):return np.array(a).reshape((-1,2))
    eaves=Polygon(pts(outline))
    sections[number]=(eaves,slopes)
    if base is None:
        hull=eaves.buffer(-offset,join_style=2)
        base=list(hull.exterior.coords)[:-1]
    walls=pts(base)
    assert Polygon(walls).is_valid and not Polygon(walls).exterior.is_ccw
    # The standard packer expands a city outline 0.322 m beyond its edges.
    # Our outline is already on the fascia line.
    a=SimpleNamespace(record=[number,0],geom=eaves.buffer(-.322,join_style=2),W=walls,origin=[0.,0.])
    geom=assembly(a,slopes)
    assert geom is not None
    models[number]=[np.round(walls.flatten(),3).tolist(),geom]
    if Path('build/lincoln.npy').exists():
        q=np.load('build/lincoln.npy',mmap_mode='r')
        l,u,r,v=eaves.bounds
        q=q[(q[:,0]>l)&(q[:,0]<r)&(q[:,1]>u)&(q[:,1]<v)&(q[:,2]>2.1)&(q[:,3]==6)]
        q=q[sh.contains_xy(eaves,q[:,0],q[:,1])].astype(float)
        if not len(q):
            print(number,len(geom[3]),'surfaces, no returns')
            return
        dif=top(slopes,q)-q[:,2]
        print(number,len(geom[3]),'surfaces',len(q),'returns',np.round(np.quantile(abs(dif),[.5,.8,.95]),3),'m')
        np.save('build/fit'+str(number),np.column_stack([q,dif]))

def along_x(left,right,z,y,k=.4):
    return [(0,k,y-z*k),(0,-k,y+z*k)]+([(k,0,y-left*k)]if left else [])+([(-k,0,y+right*k)]if right else [])
def along_z(x,back,front,y,k=.4):
    return [(k,0,y-x*k),(-k,0,y+x*k)]+([(0,k,y-back*k)]if back else [])+([(0,-k,y+front*k)]if front else [])

# Emerson return and the two ridges set at right angles to the main hip.
# The higher little gable is a separate element above the main roof.
def hip(a,b,h):return (a,b,h-25*a-822*b)
north=[hip(.0103,.4179,6.1058),hip(.0079,-.3969,6.2543),hip(.3967,.0023,7.3424),hip(-.3792,.0416,6.8525)]
dormer=along_z(26.349,None,None,6.381,.4)
section(66874,[
 14.172,815.485, 14.172,829.625, 20.518,829.625,
 20.518,830.117, 24.96,830.117, 24.96,829.071,
 28.079,829.071, 28.079,830.098, 35.024,830.098,
 35.024,826.025, 36.723,826.025, 36.723,819.892,
 33.242,819.892, 33.242,815.485],[
 north,
 along_x(None,16.58,818.721,4.593,.396),
 # Closely spaced gables above the recessed door.
 along_z(22.754,829.553,None,4.273,.381),
 dormer+[(0,-10,6.381+824.798*10),(0,10,6.381-820.906*10)],
 # Alley side
 along_z(31.342,824.579,826.607,5.12,.394),
 along_x(30.601,None,822.995,5.021,.411)
 ],[
 15.035,816.374,15.035,828.724,20.541,828.724,20.541,827.603,
 24.885,827.603,24.885,828.385,28.652,828.385,
 28.652,829.173,34.114,829.173,34.114,825.227,
 35.872,825.227,35.872,820.805,32.362,820.805,32.362,816.374
 ])
# Lower, detached roof behind the house on the alley.
section('225s',[33.342,814.74,33.342,818.399,40.917,818.399,40.917,814.74],
 [along_x(35.191,39.136,816.554,3.085,.329)],offset=.361)

# 1101 Emerson. A through gable pointing across Emerson intersects the
# large back gable facing Lincoln. A second, lower rake covers the enclosed
# porch. Four separate profiles preserve the return from porch to house.
section(50538,[
 16.779,855.073,16.779,863.083,23.708,863.083,23.708,863.698,
 32.312,863.698,32.312,854.626,20.683,854.626,20.683,855.073],[
 along_x(None,24.494,858.955,6.467,.311),
 along_z(26.489,None,None,7.047,.319)
 ],[
 17.494,855.774,17.494,862.507,24.009,862.507,24.009,863.057,
 31.714,863.057,31.714,855.281,21.288,855.281,21.288,855.774])
section('1101porch',[
 13.626,855.001,13.626,861.819,17.565,861.819,17.565,855.001],
 [along_x(None,None,858.504,4.039,.254)],[
 14.392,855.697,14.392,860.052,15.638,861.266,17.512,861.266,
 17.512,855.697])
section('1101south',[
 21.309,862.306,21.309,866.049,27.983,866.049,27.983,862.306],
 [[(0,-.094,3.863+.094*860)]],offset=.424)
section('1101back',[
 31.15,855.789,31.15,863.716,35.49,863.716,35.49,859.483,34.541,859.483,34.541,855.789],
 [[(-.273,0,3.849+31.722*.273),(0,.09,3.028-855.792*.09)],
  along_x(None,None,861.446,3.861,.38)],offset=.314)
# The small building at the end of the Lincoln side fence sits at a
# right angle to the nearby two-car garage on the Ramona parcel.
section(50615,[
 38.663,853.434,38.663,860.459,42.886,860.459,42.886,853.434],
 [along_x(None,None,856.997,3.117,.292)],offset=.328)
section(50616,[
 44.237,855.68,44.237,862.894,50.995,862.894,50.995,855.68],
 [along_z(47.663,None,None,3.82,.374)],offset=.328)


# Start 1102
# 1102 Ramona. The taper of the rear wing is independent of the
# intersecting porch roof. The flat returns at the top of the main
# hip are largely the two roof lights.
section(50617,[
 57.453,855.289,57.453,865.982,68.516,865.982,68.516,855.289],
 [along_z(63.087,860.58,860.6,9.466,.612)],offset=.517)
section('1102wing',[
 53.579,856.148,53.579,866.323,59.381,866.323,59.381,856.148],
 [[(.219,0,5.181-.219*62),(0,-.436,5.903+.436*860),(0,.369,3.342-.369*856.15)]],
 [53.979,856.684,53.979,865.801,58.136,865.801,58.136,856.684])
section('1102corner',[
 64.071,852.893,64.071,856.321,67.328,856.321,67.328,858.846,70.681,858.846,70.681,852.893],
 [along_z(67.203,855.676,855.989,4.529,.354)],
 [64.578,853.399,64.578,856.023,67.748,856.023,67.748,858.421,70.243,858.421,70.243,853.399])


# End 1102
# Start 251
# 251 Lincoln. The hip, west-side hipped extension, square addition,
# open porch at the front and one-storey rear wing are distinct shapes.
def lin(a,b,h):return (a,b,h-68*a-820*b)
section(50567,[
 60.555,815.517,60.555,820.961,62.526,820.961,62.526,826.183,
 73.675,826.183,73.675,815.517],[
 [lin(0,.592,8.689),lin(0,-.586,9.708),lin(-.576,0,9.302),lin(.562,0,9.061)],
 [lin(0,.592,8.689),lin(.564,0,10.139),lin(.063,-.482,7.389),lin(-.47,0,6.19)]
 ],offset=.571)
section('251west',[
 58.403,820.501,58.403,823.81,59.483,825.533,63.711,825.533,
 63.711,824.741,65.891,824.741,65.891,820.501],
 [[lin(.024,0,7.08)]],offset=.106)
section('251rear',[
 60.657,815.428,60.657,817.548,73.588,817.548,73.588,813.022,
 67.522,813.022,67.522,813.778,62.217,813.778,62.217,815.428],[
 [lin(0,.432,5.863),lin(-.409,0,5.464),lin(.438,0,6.842)],
 along_z(69.895,None,816.152,4.355,.427)],offset=.469)
section('251porch',[66.091,825.461,66.091,828.831,73.626,828.831,73.626,825.461],
 [[lin(.559,0,4.436),lin(-.569,.017,6.375)]],offset=.548)
# The alley-side gable is largely under the crown of the oak.
section(50568,[46.951,811.43,46.951,818.138,53.581,818.138,53.581,811.43],
 [along_x(None,None,814.821,3.843,.397)],offset=.314)


# End 251
# Start 1085

# 1085 Emerson. The long, unbroken front eave has a very slight rake
# along the street. The two small flues do not define roof planes.
section(50571,[16.053,797.69,16.145,809.909,27.837,809.792,27.748,797.604],[
 [( .405,.003,7.908-23*.405-805*.003),
  (-.407,.005,7.142+23*.407-805*.005)]
 ],[17.468,798.762,17.468,808.796,26.668,808.796,26.668,798.762])


# End 1085
# Start 189

# The two separate, shingled dwellings west of Emerson. A modest
# rise along the main ridge and a flared rake on the Emerson end.
def planefit(x,z,u,v,h):
    return (u,v,h-u*x-v*z)
pool189=[planefit(-16,825,.03,.402,5.062),planefit(-16,825,.01,-.407,5.276)]
section(67224,[
 -21.409,820.119,-21.409,830.734,-11.722,830.734,
 -10.928,825.203,-11.653,820.119
 ],[pool189],[
 -20.948,820.713,-20.948,830.16,-11.913,830.16,-11.913,820.713])
section('189loft',[-21.47,822.315,-21.47,826.355,-17.074,826.355,-17.074,822.315],[
 [planefit(-16,825,.023,.377,6.111),planefit(-16,825,.001,-.334,5.58)]
 ],[-20.914,822.698,-20.914,825.994,-17.296,825.994,-17.296,822.698])
# The small shed stands in the northern corner of the yard.
section('189shed',[-25.384,819.51,-25.384,822.817,-22.634,822.817,-22.634,819.51],[
 along_x(None,None,821.019,2.578,.284)],offset=.177)
# The upper gable on the west court range sits against the two slopes
# of the low, tar-papered lean-to, which in turn meets an alley gable.
section(50512,[
 -41.124,819.446,-41.124,830.742,-33.232,830.569,-32.838,819.446],[
 [planefit(-26,826,.388,.017,7.958),planefit(-26,826,-.414,.005,-.532),(0,-12,3.659+826.019*12)],
 [planefit(-26,826,.108,.002,3.862),planefit(-26,826,-.043,.011,2.417)]
 ],[
 -40.837,819.929,-40.837,830.344,-33.633,830.344,-33.21,819.929])
section('179loft',[-34.224,819.07,-34.224,822.258,-29.1,822.258,-29.1,819.07],[
 [planefit(-26,826,.323,0,6.935),planefit(-26,826,-.341,.017,3.221)]],
 [-33.696,819.377,-33.696,821.841,-29.539,821.841,-29.539,819.377])
section('179end',[
 -41.052,830.047,-41.052,834.144,-34.644,834.144,-34.644,830.047],[
 [planefit(-26,826,.018,.387,1.232),planefit(-26,826,-.006,-.329,5.279)]
 ],offset=.31)


# End 189
# Start 1090

# 1090 Emerson. Two hips share the same north slope. Separate the
# narrower street-facing end where the front porch steps back.
north=planefit(-23,811,.007,.582,7.048)
rear=planefit(-23,811,.562,.003,8.877)
section(67225,[
 -33.027,804.373,-33.027,817.273,-20.345,817.273,-20.345,814.811,
 -12.887,814.811,-12.887,804.373],[
 [north,rear,planefit(-23,811,-.003,-.571,6.679),planefit(-23,811,-.565,-.002,4.663)],
 [north,rear,planefit(-23,811,0,-.558,5.371),planefit(-23,811,-.535,.018,8.758)]],[
 -32.367,805.004,-32.367,816.549,-21.057,816.549,-21.057,814.164,
 -15.604,814.164,-15.604,810.618,-13.783,810.618,-13.783,805.004])
section(67222,[-40.293,804.581,-40.293,810.497,-34.556,810.497,-34.556,804.581],[
 along_x(None,None,807.493,3.754,.453)],offset=.367)


# End 1090
# Start 1057

# 1057 Ramona. A long front gable, two smaller gables above
# the projecting bays, the upper enclosed room and the low solarium.
rMain=[planefit(108,822,.008,-.566,9.695),planefit(108,822,.002,.584,8.785)]
rSouth=[planefit(108,822,.562,.026,7.065),planefit(108,822,-.534,-.003,8.756)]

section(50608,[
 102.759,817.548,102.759,828.026,106.599,828.026,106.599,828.481,
 112.486,828.481,112.486,828.026,116.227,828.026,116.227,817.548,
 112.795,817.548,112.795,816.417,106.709,816.417,106.709,817.548],
 [rMain,rSouth],[
 103.369,818.162,103.369,827.383,107.141,827.383,107.141,827.934,
 111.879,827.934,111.879,827.383,115.692,827.383,115.692,818.162,
 112.234,818.162,112.234,816.986,107.236,816.986,107.236,818.162])
section('1057porch',[
 100.254,818.362,100.254,827.409,103.461,827.409,103.461,818.362],[
 [planefit(108,822,.296,.005,5.645),planefit(108,822,.019,.303,4.611),planefit(108,822,.075,-.271,5.287)]
 ],[100.89,819.035,100.89,826.717,103.285,826.717,103.285,819.035])
section('1057rear',[115.024,816.853,115.024,822.311,119.812,822.311,119.812,816.853],[
 along_z(117.448,819.21,819.968,7.082,.08)],
 [115.532,817.221,115.532,821.867,119.384,821.867,119.384,817.221])
section('1057garden',[115.178,821.742,115.178,827.904,120.082,827.904,120.082,821.742],[
 along_z(117.519,823.876,825.614,4.186,.204)],
 [115.588,822.022,115.588,827.397,119.554,827.397,119.554,822.022])
section(50607,[
 119.018,803.968,119.018,811.63,116.174,811.63,116.174,816.85,
 119.987,816.85,119.987,823.139,125.844,823.139,125.844,803.968],[
 along_z(122.866,807.191,None,3.338,.328),
 along_x(122.103,122.72,808.297,3.611,.249),
 along_x(None,119.755,814.114,3.039,.256)
 ],[
 119.526,804.445,119.526,812.011,116.591,812.011,116.591,816.397,
 120.411,816.397,120.411,822.667,125.371,822.667,125.371,804.445])


# End 1057
# Start 1103

# 1103 Ramona. Both eaves flare away from a steep original
# gable. The large front dormer is independent of the soffit.
def ramFit(dx,dz,h):
    return planefit(108,860,dx,dz,h)
ramFront=ramFit(.979,0,10.706)
ramBack=ramFit(-.969,-.004,7.951)
ramBase=[ramFront,ramBack]
ramShed=[ramFit(.546,-.005,9.438)]
ramWing=[ramFront,ramFit(-.328,-.003,8.059),ramFit(0,16,8+2.268*16)]
ramTuck=[ramFront,ramFit(-.551,.051,8.098),ramFit(-7,0,6.103+3.407*7)]
section(50660,[
 98.689,854.811,98.689,865.021,114.208,865.021,
 114.208,857.775,112.932,857.775,112.932,854.811],[
 ramBase,[ramFit(.307,.011,5.607),ramBack],ramWing,ramTuck
 ],[
 102.406,855.377,102.406,858.104,99.434,858.104,
 99.434,864.376,113.527,864.376,113.527,858.281,
 112.201,858.281,112.201,855.377])
section('1103dormer',[
 101.056,855.412,101.056,864.379,104.957,864.379,104.957,855.412
 ],[ramShed],[
 101.652,856.067,101.652,863.794,104.429,863.794,104.429,856.067])
section('1103room',[
 113.27,856.566,113.27,862.555,117.392,862.555,117.392,856.566],[
 along_z(115.428,858.459,860.688,3.766,.233)
 ],[
 113.406,856.913,113.406,862.176,116.93,862.176,116.93,856.913])


# End 1103
# 1111 Emerson. Gambrel with a slight kick at the lower eave.
# Two separate dormers over the front openings project well beyond
# the change of slope. Preserve the valley between them.
upper=along_z(22.435,None,None,9.064,.649)
front=planefit(18.352,877,2.983,0,6.414)
back=planefit(26.534,877,-2.958,0,6.404)
kick=planefit(17.163,877,1.921,0,3.133)
section(50613,[
 17.163,872.062,17.163,882.519,27.542,882.519,27.542,872.062],[
 upper+[front,back],upper+[kick,back]
 ],[
 17.862,872.543,17.862,882.044,27.026,882.044,27.026,872.543])
for i,z in enumerate([874.817,879.434]):
    def slope(dx,dz,h):
        return planefit(17.263,z,dx,dz,h)
    section('1111d'+str(i),[
     17.205,z-1.512,17.205,z+1.512,19.359,z+1.512,19.359,z-1.512],[
     [slope(.472,0,6.115),slope(.283,.516,6.834),slope(.283,-.516,6.834)]
     ],[
     17.68,z-1.061,17.68,z+1.061,18.736,z+1.061,18.736,z-1.061])
section('1111rear',[
 26.819,873.69,26.819,883.417,29.59,883.417,29.59,876.826,
 30.923,876.826,30.923,874.1,29.627,874.1,29.627,873.69],[
 [planefit(27.343,877,-.34,-.009,4.47)]
 ],[
 26.898,874.018,26.898,882.996,29.194,882.996,29.194,876.52,
 30.537,876.52,30.537,874.554,29.208,874.554,29.208,874.018])
section('1111entry',[
 16.131,873.079,16.131,876.603,18.019,876.603,18.019,873.079],[
 [planefit(16.632,874.823,.206,.276,3.441),
  planefit(16.632,874.823,.206,-.292,3.441),
  planefit(16.131,874.823,.825,0,3.084)]
 ],offset=.312)
section(50614,[
 33.216,868.227,33.216,873.13,40.732,873.13,40.732,868.227],[
 along_z(36.973,None,None,3.453,.311)
 ],offset=.298)

# 1100 Bryant. The upper gable stops five metres short of the
# sidewalk end. A second, parallel eave returns at first-floor level.
section(50634,[
 139.862,854.242,139.862,864.516,142.353,864.516,142.353,865.864,
 149.139,865.864,149.139,864.868,154.849,864.868,154.849,854.242],[
 along_x(None,None,859.64,5.529,.404)
 ],[
 140.626,855.13,140.626,864.045,142.892,864.045,142.892,865.267,
 148.536,865.267,148.536,863.986,154.281,863.986,154.281,855.206])
section('1100upper',[
 139.925,854.244,139.925,865.096,149.324,865.096,149.324,854.244],[
 along_x(None,None,859.654,7.594,.399)
 ],[
 140.839,855.183,140.839,864.039,148.575,864.039,148.575,855.183])
# Flared hip over the three faces of the projecting sash.
section('1100bay',[
 154.042,859.057,154.042,863.338,154.656,863.338,155.275,862.556,
 155.275,859.844,154.641,859.057],[
 [planefit(155.275,861.2,-.383,0,3.371),
  planefit(154.641,859.057,-.15,.373,3.353),
  planefit(154.656,863.338,-.15,-.373,3.353)]
 ],offset=.129)
section(50635,[
 131.708,861.455,131.708,867.32,136.419,867.32,136.419,861.455],[
 along_z(134.036,None,None,2.757,.286)
 ],offset=.213)

# 1052 Bryant. The frontal part of the house projects 1.76 m on
# Lincoln. The hipped roof returns over both sides of the verandah.
main1052=[
 planefit(145,818,.004,.572,7.945),planefit(145,818,.01,-.566,7.191),
 planefit(145,818,.559,.014,11.061),planefit(145,818,-.554,-.004,11.398)]
turn1052=[main1052[0],planefit(145,818,.018,-.559,8.154),main1052[3],planefit(146.51,825.397,.569,.001,4.084)]
section(50663,[
 132.156,811.24,132.156,823.571,146.454,823.571,
 146.454,825.353,157.998,825.353,157.998,811.24],[
 main1052,turn1052
 ],[
 132.984,812.112,132.984,822.842,147.284,822.842,
 147.284,821.768,154.451,821.768,154.451,812.112])
# Individual crests, all shorter than the ridge above them.
section('1052east',[
 154.583,815.419,154.583,818.544,157.042,818.544,157.042,815.419],[
 along_x(None,155.338,816.931,6.421,.395)
 ],offset=.226)
section('1052south',[
 141.266,819.409,141.266,822.463,144.304,822.463,144.304,819.409],[
 along_z(142.807,None,820.998,6.352,.372)
 ],offset=.265)
section('1052north',[
 146.386,812.076,146.386,814.886,149.341,814.886,149.341,812.076],[
 along_z(147.898,813.556,None,6.326,.393)
 ],offset=.214)
# Garage ridge along the lane. The west eave ends short of the asphalt.
section('1052lane',[
 129.668,823.847,129.668,830.504,137.319,830.504,137.319,823.847],[
 [planefit(145,818,.3037,.0203,7.0798),planefit(145,818,-.3112,.0219,-.1296)]
 ],[130.141,824.219,130.141,830.128,136.822,830.128,136.822,824.219])

# The two houses immediately north of 1085 Emerson. The projections
# at the eave are real changes of slope, even where they share a ridge.
def fit27(dx,dz,h):
    return planefit(25,772,dx,dz,h)
steep27=fit27(.792,-.003,6.822)
lower27=fit27(.365,.005,5.127)
back27=fit27(-.786,.01,9.145)
loft27=[fit27(-.779,.014,10.488),fit27(-.156,.637,8.925),
        fit27(-.113,-.684,8.374),fit27(.005,-.005,7.882)]
section(50531,[
 19.237,766.638,19.237,775.592,31.294,775.592,31.294,768.244,
 29.227,768.244,29.227,766.638],[
 [steep27,back27],[lower27,back27],[steep27,*loft27],
 [fit27(-.011,1.214,9.059),fit27(.012,-1.213,6.984),
  planefit(21.102,771.17,19,0,5.873),back27]
 ],[
 21.432,767.103,21.432,775.112,30.848,775.112,30.848,768.736,
 28.777,768.736,28.777,767.103])
section('1027rear',[
 28.695,766.807,28.695,775.385,33.048,775.385,33.048,768.346,
 31.244,768.346,31.244,766.807],[
 [fit27(-.358,.008,6.115)]
 ],offset=.416)

# The street gable sits over a sheltered space between two projecting
# pediments. The right one comes out farther than the main upper wall.
def fit35(dx,dz,h):
    return planefit(25,787,dx,dz,h)
center35=[fit35(.006,.741,8.451),fit35(.015,-.742,9.229)]
side35=[fit35(.947,.004,6.923),fit35(-.954,.003,6.948)]
low35=[fit35(-.011,.742,9.212),fit35(-.009,-.724,2.597)]
section(50533,[
 20.759,780.532,20.759,794.636,30.512,794.636,30.512,785.939,34.294,785.939,34.294,779.375,
 21.231,779.375,21.231,780.532],[
 center35+[planefit(30.567,787,-19,0,8.739)],
 side35,low35+[planefit(22.35,787,4.9,0,4.835)],
 [fit35(-.02,.341,7.709),fit35(-.954,.003,9.54),side35[0],
  planefit(25,781.754,0,10,5.981),planefit(25,785.65,0,-.75,6.741)]
 ],[
 21.224,780.997,21.224,794.181,30.083,794.181,30.083,785.509,33.819,785.509,33.819,779.841,
 21.722,779.841,21.722,780.997])
for i,(z,x0,x1) in enumerate([(782.939,19.351,21.293),(792.101,19.249,21.276)]):
    section('1035front'+str(i),[
     x0,z-2.415,x0,z+2.415,x1,z+2.415,x1,z-2.415],[
     along_x(None,None,z,5.553 if i==0 else 5.518,.762 if i==0 else .743)
     ],[
     x0+.446,z-1.974,x0+.446,z+1.974,x1-.018,z+1.974,x1-.018,z-1.974])
section('1035entry',[
 19.301,784.825,19.301,790.264,21.306,790.264,21.306,784.825],[
 [fit35(1.116,-.015,9.364),fit35(.388,0,6.377)]
 ],offset=.316)

# West of Emerson. At 1040 the street gable runs uninterrupted from
# the overhang above the steps to near the upper cross ridge. The second
# gable visible in plan is offset towards the drive at the rear.
def bung(x,z,y):
    return planefit(-24,781,x,z,y)
cross40=[bung(-.481,-.002,7.249),bung(.499,.005,6.152)]
entry40=bung(-.004,.495,6.354)
fall40=bung(-.007,-.471,4.329)
break40=bung(.023,-.584,6.96)
section(50511,[
 -12.717,783.141,-12.717,774.145,-29.813,773.98,-29.813,774.573,
 -31.929,774.573,-31.929,779.361,-32.867,779.361,-32.867,783.813,
 -29.764,783.813,-29.764,784.125,-15.923,784.125,-15.923,783.141],[
 cross40,[entry40,fall40,planefit(-21.88,779,2,0,5.967)],
 [entry40,break40,planefit(-29.315,781.47,16,0,5.267),
  planefit(-23.214,781.5,-2,0,6.645)],
 [fall40,bung(-.002,.430,3.872),planefit(-28.968,781,-2,0,4.759)],
 [bung(.075,.008,3.814),planefit(-28.945,780,-4,0,3.612)]],[
 -16.224,783.548,-16.224,774.581,-29.327,774.581,-29.327,775.098,
 -31.483,775.098,-31.483,779.746,-32.368,779.746,-32.368,783.548])
section(50540,[
 -40.924,782.724,-40.924,788.441,-34.075,788.441,-34.075,782.724],[
 [planefit(-38,785,-.010,.403,3.201),planefit(-38,785,-.019,-.375,4)],
 [planefit(-38,785,.126,.105,2.663),planefit(-38,786,-1,0,4.1)]
 ],offset=.315)

# At 1080 a narrow pitched frame sits one step in front of the main
# front wing. A very shallow dormer interrupts the larger rear slope.
def fit80(x,z,y):
    return planefit(-24,796,x,z,y)
wing80=[fit80(.016,.452,5.348),fit80(.004,-.462,3.769)]
north80=fit80(.071,.013,5.738)
section(50543,[
 -15.266,798.549,-15.266,790.12,-18.766,790.12,-18.766,789.429,
 -28.674,789.429,-28.674,789.961,-30.946,789.961,-30.946,794.953,
 -28.671,794.953,-28.671,799.096,-18.839,799.096,-18.839,798.549],[
 [fit80(-.480,.005,7.075),fit80(.489,0,6.929),planefit(-19.197,795,-12,0,4.183)],
 wing80+[planefit(-20.15,794,1.03,0,4.975)],
 [north80,planefit(-26.851,793,-5,0,5.41),
  planefit(-29,790.063,0,8,4.912),planefit(-29,794.775,0,-9,4.893)]
 ],[
 -15.881,797.895,-15.881,790.667,-19.724,790.667,-19.724,789.925,
 -28.019,789.925,-28.019,790.359,-30.428,790.359,-30.428,794.57,
 -28.072,794.57,-28.072,798.496,-19.726,798.496,-19.726,797.895])
section('1080porch',[
 -13.116,794.485,-13.116,790.066,-15.952,790.066,-15.952,794.485],[
 [planefit(-16,792,.018,.456,3.665),planefit(-16,792,-.012,-.39,4.072)]
 ],offset=.418)
section('1080rear',[
 -34.949,788.397,-34.949,791.966,-28.542,791.966,-28.542,788.397],[
 [planefit(-31,790,-.002,.467,3.109),planefit(-31,790,.025,-.441,3.344)]
 ],offset=.381)
# Hipped garage visible in the more recent county aerial, absent in
# the 2020 building returns. Use the later outline and approximate rise.
section(50544,[
 -40.109,798.107,-40.109,803.286,-30.321,803.286,-30.321,798.107],[
 along_x(-37.508,-32.977,800.701,3.652,.388)
 ],offset=.346)

# The upper gable of 1048 faces Ramona. Each side of the through ridge
# has a pair of intersections, with the back two ridges offset from one
# another. The shallow roof over the porch carries a low railing.
def pale(u,v,h):return planefit(66,803,u,v,h)
section(50572,[
 73.271,805.862,73.271,797.594,58.443,797.594,58.443,805.862],[
 [pale(.011,.96,10.084),pale(.014,-.975,7.561)],
 [pale(.956,.012,6.83),pale(-.911,.004,9.882)],
 [planefit(62,802,.944,.008,6.749),planefit(62,802,-.883,.011,9.77),
  planefit(63,802,0,1.21,7.39)],
 [planefit(62,802,.94,.018,7.344),planefit(62,802,-.815,.052,7.882),
  planefit(62,801,0,-1.11,7.29)]
 ],[72.848,805.479,72.848,797.941,58.883,797.941,58.883,805.479])
section('1048porch',[
 75.402,805.332,75.402,798.049,72.693,798.049,72.693,805.332],[
 [pale(-.359,.005,6.755),planefit(75.392,798.031,0,.312,3.289),
  planefit(75.392,805.334,0,-.322,3.332)]
 ],offset=.275)
section('1048bay',[
 63.209,805.226,63.209,806.168,64.019,806.997,68.197,806.997,
 68.944,806.182,68.944,805.226],[
 [planefit(66,806,.01,-.009,3.957)]
 ],offset=.292)

# The low eave of the Doric porch across the street is independent
# of the upper hipped roof.
def buff(u,v,h):return planefit(108,798,u,v,h)
section(50609,[
 102.463,790.468,102.463,803.252,112.999,803.252,112.999,790.468],[
 [buff(.581,0,9.032),buff(-.553,.003,8.688),buff(.001,.572,10.227),
  planefit(108,803.252,0,-.549,5.913)]],
 [103.144,791.218,103.144,802.607,112.302,802.607,112.302,791.218])
section('1047porch',[
 100.467,793.732,100.467,801.489,103.506,801.489,103.506,793.732],[
 [buff(.401,-.008,6.018),planefit(101,793.732,.048,.348,3.013),
  planefit(101,801.489,.033,-.341,3.005)]
 ],offset=.287)
section('1047vent',[
 103.102,795.761,103.102,798.593,105.824,798.593,105.824,795.761],[
 [planefit(104,797,.249,.009,7.343),planefit(104,797,.276,.236,7.396),
  planefit(104,797,.244,-.228,7.448)]
 ],[103.524,796.187,103.524,798.16,105.329,798.16,105.329,796.187])

# The gambrel on the east side of Ramona and the two superimposed
# shed dormers. Their eaves and wall lines are independent. The high
# flat addition leaves both steep gable ends visible from the street.
def gambrel(u,v,h):return planefit(106,880,u,v,h)
section(50661,[
 99.424,873.556,99.424,886.62,109.635,886.62,109.635,882.33,
 113.027,882.33,113.027,878.915,115.231,878.915,115.231,873.714,
 109.627,873.714,109.627,873.556],[
 [gambrel(1.112,.001,10.392),gambrel(.837,-.001,10.022),
  gambrel(-.781,-.002,7.829),planefit(107.487,881,-1.456,.002,6.667)],
 [planefit(100.628,880,1.694,.001,4.42),gambrel(.837,-.001,10.022),
  gambrel(-.781,-.002,7.829),planefit(107.487,881,-1.456,.002,6.667)],
 [gambrel(.011,.79,10.881),gambrel(0,-.771,5.656),
  planefit(108,876.686,3.47,0,7.823)],
 [gambrel(-.237,-.001,7.973),planefit(108.55,881,1.994,0,7.214),
  planefit(110,877,0,1.723,6.183),planefit(110,882.18,0,-4.193,6.858)],
 [gambrel(-.247,-.007,7.487),planefit(108.247,883,1.738,0,6.944)]
 ],[100.018,873.962,100.018,886.119,109.183,886.119,109.183,881.901,
 112.601,881.901,112.601,878.526,114.776,878.526,114.776,874.111,
 109.21,874.111,109.21,873.962])
section('1115shed',[
 99.851,874.257,99.851,885.899,102.467,885.899,102.467,874.257],[
 [gambrel(.319,-.002,8.163)]
 ],[100.573,874.755,100.573,885.388,102.11,885.388,102.11,874.755])
section('1115attic',[
 101.459,875.015,101.459,885.321,109.347,885.321,109.347,875.015],[
 [gambrel(.014,.001,9.176),planefit(101.602,879,.213,0,8.937),
  planefit(109.263,879,-.265,0,8.963),planefit(106,885.213,.02,-.24,8.922),
  planefit(106,875.073,.011,.245,8.963)]
 ],[102.025,875.469,102.025,884.818,108.923,884.818,108.923,875.469])

# The smaller building on Lane 59 East has an L-shaped ridge.
section(50659,[
 116.084,869.097,116.084,874.517,119.021,874.517,119.021,878.849,
 123.781,878.849,123.781,874.483,123.917,874.483,123.917,869.097],[
 [planefit(120,874,.004,-.558,2.66),planefit(120,874,.004,.57,5.094)],
 [planefit(120,874,-.571,-.022,4.499),planefit(120,874,.587,-.036,2.867),
  planefit(121,871.738,0,.94,3.671)]
 ],[116.489,869.471,116.489,874.102,119.471,874.102,119.471,878.418,
 123.34,878.418,123.34,874.142,123.495,874.142,123.495,869.471])

# West side of Ramona. The street gable is unbroken at the end, with
# two shallow sheds and a taller transverse ridge set further back.
def charcoal(u,v,h):return planefit(61,875,u,v,h)
section(50618,[
 68.451,881.669,68.451,868.854,52.41,868.854,52.41,879.708,
 57.416,879.708,57.416,881.669],[
 [charcoal(.001,.525,6.309),charcoal(.015,-.516,6.864),
  charcoal(.809,.013,8.415),planefit(60,881,.558,-.484,3.552)],
 [planefit(60,881,.219,-.028,3.482),charcoal(.015,-.516,6.864),
  charcoal(.001,.525,6.309),planefit(60,881,.558,-.03,4.317)],
 [charcoal(.001,.525,6.309),charcoal(.029,-.467,4.078)],
 [charcoal(.03,.42,3.526),charcoal(.051,-.456,5.594),
  planefit(56,878,-.685,.011,4.312)]
 ],[67.878,881.029,67.878,869.487,53.034,869.487,53.034,879.174,57.867,879.174,57.867,881.029])
section('1106cross',[
 62.624,879.579,62.624,870.827,55.151,870.827,55.151,879.579],[
 [charcoal(.809,.013,8.415),charcoal(-.743,.004,6.151)]
 ],[62.227,879.193,62.227,871.264,55.563,871.264,55.563,879.193])
for signed,label in ((1,'s'),(-1,'n')):
    far=875.595+signed*2.738
    lower,upper=sorted((875.599,far))
    section('1106shed'+label,[66.373,upper,66.373,lower,63.653,lower,63.653,upper],[
      [planefit(65.125,875.594,.009,-.218*signed,6.616)]
    ],offset=.259)

# A low four-sided roof. Independent dormers face the street and yard
# and project towards each of the side yards.
def ramonaHip(u,v,h):return planefit(63,889,u,v,h)
section(50670,[
 71.382,895.185,71.382,883.353,54.865,883.353,54.865,895.185],[
 [ramonaHip(.015,.567,7.098),ramonaHip(.013,-.574,7.335),
  ramonaHip(.571,-.005,8.516),ramonaHip(-.532,.007,8.47)]
 ],[70.796,894.618,70.796,883.898,55.413,883.898,55.413,894.618])
section('1112front',[
 69.33,891.132,69.33,887.355,65.964,887.355,65.964,891.132],[
 [planefit(69,889,-.047,.379,6.548),planefit(69,889,-.042,-.471,6.737)]
 ],offset=.286)
section('1112rear',[
 59.907,891.064,59.907,887.346,55.446,887.346,55.446,891.064],[
 [planefit(57,889,.049,.518,6.537),planefit(57,889,.056,-.455,6.699),
  planefit(57,889,.437,.023,6.597)]
 ],offset=.321)
section('1112north',[
 64.658,888.271,64.658,884.731,61.293,884.731,61.293,888.271],[
 [planefit(63,886,.492,.076,6.575),planefit(63,886,-.425,.109,6.54)]
 ],offset=.307)
section('1112south',[
 64.686,893.887,64.686,890.033,61.386,890.033,61.386,893.887],[
 [planefit(63,892,.462,-.073,6.539),planefit(63,892,-.447,-.092,6.565),
  planefit(63,892,-.006,-.21,6.224)]
 ],offset=.329)

# Two narrow service buildings at the back of the lots.
section(50619,[
 43.731,877.746,43.731,883.144,50.446,883.144,50.446,877.746],[
 [planefit(47,880,.002,-.335,3.323),planefit(47,880,.005,.322,2.949),
  planefit(47,880,.286,.017,3.405)]
 ],offset=.339)
section(50633,[
 43.786,894.456,43.786,898.651,53.987,898.651,53.987,894.456],[
 [planefit(49,897,.02,.41,3.362),planefit(49,897,.013,-.479,2.998)]
 ],offset=.267)

combined('ramona1048',50572,'1048porch','1048bay')
combined('ramona1047',50609,'1047porch','1047vent')
combined('ramona1115',50661,'1115shed','1115attic')

combined('ramona1106',50618,'1106cross','1106sheds','1106shedn')
combined('ramona1112',50670,'1112front','1112rear','1112north','1112south')

# Both sides of Emerson immediately beyond 1111. Longitudinal hips at
# 1118, transverse ridge with a very short flat parapet at 1121.
def portico(dx,dz,y):return planefit(-24,889,dx,dz,y)
section(50443,[
 -15.868,894.138,-15.868,883.364,-32.061,883.364,-32.061,889.554,
 -29.673,889.554,-29.673,894.138,-25.186,894.138,-25.186,895.983,
 -20.294,895.983,-20.294,894.138],[
 [portico(.001,.556,9.125),portico(.004,-.554,8.773),
  portico(-.495,.003,10.167),portico(.52,-.023,8.94)],
 [portico(.001,.556,9.125),portico(-.023,-.332,6.185),
  portico(.459,.007,9.703),portico(-.474,.013,8.428)],
 [planefit(-23,895,.26,-.274,6.42),planefit(-23,895,-.274,-.197,6.7),
  planefit(-23,895,.022,-.72,6.483),planefit(-23,893.9,0,1.52,6.624)]
 ],[-16.932,893.203,-16.932,884.338,-21.181,884.338,-21.181,885.007,
    -24.253,885.007,-24.253,884.056,-31.294,884.056,-31.294,888.964,
    -28.844,888.964,-28.844,893.412,-24.579,893.412,-24.579,895.261,
    -21.013,895.261,-21.013,893.203])
section('1118north',[
 -20.308,885.997,-20.308,883.006,-24.771,883.006,-24.771,885.997],[
 [planefit(-23,884,.466,.056,7.257),planefit(-23,884,-.467,.08,7.662)]
 ],offset=.423)
section('1118sun',[
 -23.847,897.327,-23.847,891.757,-31.254,891.757,-33.198,896.123,-31.338,897.327],[
 [planefit(-25,889,-.007,-.408,6.754),planefit(-25,889,-.013,.41,2.108),
  planefit(-25,889,.417,.252,5.212),planefit(-25,889,.382,-.235,7.732)]
 ],offset=.441)
# Detached workshop and cross-gable deep in the wider parcel. This
# footprint does not have its own row in the municipal outline layer.
section('1118shop',[
 -28.339,879.657,-28.339,873.511,-32.417,873.511,-32.417,875.094,
 -38.651,875.094,-38.651,882.688,-32.163,882.688,-32.163,879.657],[
 [planefit(-29,875,.485,.009,7.876),planefit(-29,875,-.473,.016,1.64)],
 [planefit(-29,875,-.005,-.462,4.987),planefit(-29,875,.003,.496,3.493),
  planefit(-33.052,875,1.972,0,4.36)]
 ],offset=.409)
combined('emerson1118',50443,'1118north','1118sun')

def shingled(dx,dz,y):return planefit(24,893,dx,dz,y)
section(50612,[
 18.974,886.452,18.974,900.874,29.812,900.874,29.812,886.452],[
 [shingled(.399,.001,8.032),shingled(-.412,.004,8.366),
  shingled(.004,-.403,9.223),shingled(.002,.414,8.733)]
 ],[19.742,887.165,19.742,900.154,29.201,900.154,29.201,887.165])
section('1121back',[
 28.565,889.608,28.565,898.648,33.033,898.648,33.033,889.608],[
 [shingled(-.125,.007,6.73)],
 [shingled(0,.036,6.183),planefit(31,893.611,0,1.868,5.801)]
 ],offset=.467)
section('1121garage',[
 31.683,894.485,31.683,902.702,39.721,902.702,39.721,894.485],[
 [planefit(30,894,-.012,-.326,6.098),planefit(30,894,-.008,.322,3.104),
  planefit(30,894,-.303,-.003,6.155)]
 ],offset=.368)
section('1121flat',[
 28.827,887.281,28.827,895.307,38.321,895.307,38.321,889.597,
 33.157,889.597,33.157,887.281],[
 [planefit(30,894,-.017,.004,3.295)]
 ],offset=.284)
section('1121drive',[
 20.132,899.662,20.132,902.798,32.442,902.798,32.442,899.662],[
 [planefit(30,894,-.004,-.149,4.587)]
 ],offset=.303)
# Upper surface enclosed by the shallow square return over the front steps.
section('1121porch',[
 16.541,890.581,16.541,896.656,19.908,896.656,19.908,890.581],[
 [planefit(17,892,-.031,-.003,3.831),planefit(16.541,892,.815,0,3.399),
  planefit(17,890.581,0,.679,3.353),planefit(17,896.656,0,-.684,3.326)]
 ],offset=.269)
combined('emerson1121',50612,'1121back','1121garage','1121flat','1121drive','1121porch')

if __name__=='__main__':
    Path('geo/lincoln.js').write_text('// Generated by geo/lincoln.py from selected roof sections.\nexport const lincolnRoofs='+json.dumps(models,separators=(',',':'))+'\n')
