"""Roof and wall intersections on the two sides of Emerson at Hawthorne.

Dimensions are in the individual front-edge frames of geo/streetside.py.
The page for each house includes the hidden returns, so the eaves and
the entrance stay aligned when viewed from the adjacent driveway.
"""
from streetRoofs import include,xridge,ends,sides,geometry
from streetside import export

# The front gable of 206 sits over a partly recessed porch.
include(51542,[xridge(.06,5.801,.487)],
        [-4.338,-.013,4.351,-.013,4.351,-13.819,-4.338,-13.819],.619)

# 210–216. Tall apartment block with a low hipped dormer over the balcony.
include(51497,[
    xridge(-1.195,9.971,.585)+[(0,-.583,7.011),(0,.592,16.015)],
    xridge(-1.327,8.785,.301)+[(0,-.354,8.332)]+sides(-2.993,.397)+ends(-.606,3.489),
    [(0,0,5.881)]
],[-5.377,-.131,4.875,-.131,4.875,-16.556,2.838,-16.556,2.838,-18.728,-2.912,-18.728,-2.912,-16.563,-5.375,-16.563],.703)

# A low hip all the way across the porch at 220. The tall ridge moves
# across the centre of the narrow upper storey and turns at the side bay.
include(51498,[
    xridge(-.661,5.074,.314)+[(0,-.29,3.561),(0,.347,10.317)],
    xridge(-.442,7.044,.312)+[(0,-.35,5.886)]+sides(-2.986,2.177)+ends(2.405,20.862),
    [(0,-.361,3.394),(0,.36,10.761),(-.257,0,7.465)]+ends(8.069,13.461)+sides(-.862,4.72),
    [(0,0,3.335)]
],[-4.918,-.371,4.809,-.371,4.809,-7.139,8.041,-7.139,8.051,-13.788,5.039,-13.788,5.04,-20.772,-4.692,-20.772],.497)

# On the other side of the street a shallow right-hand wing at 205
# encloses a sleeping porch below a flat roof.
include(57535,[
    xridge(-1.142,9.402,.577)+[(0,-.608,6.77),(0,.59,13.32)],
    [(0,0,6.797)],
    [(0,-.668,3.837),(0,.681,14.975),(-.47,0,9.014)]+sides(-1,4.87)
],[-5.505,-.132,5.268,-.132,5.268,-5.779,4.151,-5.779,4.151,-12.247,-1.69,-12.247,-1.69,-11.269,-5.505,-11.269],.53)

# 213. Crossing gables with the main ridge offset to the left. The
# lower roof on the right covers the building at the back of the drive.
include(51493,[
    xridge(-.709,8.02,.763)+ends(-.691,12.105)+sides(-4.431,4.217),
    [(0,-.87,3.329),(0,.807,12.212)]+sides(-5.015,4.486),
    [(0,0,4.336)]+sides(-4.547,4.289),
    xridge(5.473,5.627,.764)+ends(7.857,19),
    [(0,0,3.42)]
],[-4.166,-.19,4.054,-.19,4.054,-8.237,8.243,-8.237,8.243,-17.874,2.705,-17.874,2.705,-11.936,-4.166,-11.936],.396)

# Original street-facing cottage at 225. The raised volume behind it
# begins over four metres back and to the right of the projecting gable.
include(51494,[
    xridge(.002,6.129,.629)+sides(-2.684,2.497),
    [(0,-.65,3.311),(0,.668,9.689)],
    [(0,0,3.754)],
    xridge(2.589,8.022,.312)+ends(4.155,16)+sides(-1.734,7.4)
],[-2.244,-.246,2.275,-.246,2.275,-2.464,6.979,-2.464,6.979,-14.809,-2.242,-14.809],.402)

export('emersonRoofs',geometry,'Emerson at Hawthorne. Frame angle, wall outline, measured roof facets.')
