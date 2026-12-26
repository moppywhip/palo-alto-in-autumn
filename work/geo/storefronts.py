"""Separate the ground floor from projecting eaves in the roof survey.
Replace the clipped corner at the entrance to No.185 with the corner drum.
"""
from base import *
data=get('world')
b={v[0]:v for v in data['b']}
b[59628][4:8]=[[-31.71,-114.48,-30.88,-87.63,-9.87,-87.85,-9.58,-102.89,-9.17,-103.13,-9.17,-114.49],2,3.61,[2,4]]
b[64445][4:8]=[[-9.19,-131.19,-30.61,-130.86,-31.8,-114.54,-9.16,-114.54],3,3.09,[3,0]]
arc=[(round(-12.28+math.sin(a)*3.749,3),round(-15.155+math.cos(a)*3.749,3)) for a in np.linspace(0,math.pi/2,13)]
b[59625][4:8]=[[-8.59,-39.42,-23.68,-39.66,-23.81,-11.43]+[v for t in arc for v in t],2,3.81,[2,15]]
save('world',data)
