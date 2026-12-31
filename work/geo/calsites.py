"""Public building outlines missing from the older city roof release.

Coordinates in metres along California Avenue. The aerial and public
map agree on the main block. A former storage footprint east of the
building was replaced with the setback and return facing Park Boulevard.
"""
from shapely.geometry.polygon import orient
from southstreets import cal_polygon
from northhomes import outline

# The small historic roof in BuildingRoof predates Acacia. Keeping both
# closes a planted courtyard and merges two different roof generations.
retired = {43246}

public_safety = [
    (133.03,62.42),(138.42,62.39),(138.41,60.73),(140.03,60.71),
    (139.99,56.99),(144.96,56.96),(149.12,56.93),(149.16,60.63),
    (191.12,60.38),(191.30,79.35),(196.40,79.31),(196.50,89.53),
    (192.45,89.55),(192.48,92.58),(139.00,92.89),(138.85,77.31),
    (133.18,77.34)]
park_return = [
    (210,57),(230,57),(230,90),(203,90),(203,89),(210,89),
    (210,77.28),(218.7,77.28),(218.7,61),(210,61)]
central = [
    (254.75,85.62),(262.72,85.62),(262.72,87.03),(271.78,87.03),
    (271.78,87.91),(284.38,87.91),(284.38,100.8),(283.6,101.29),(255.45,101.29),(254.75,100.8)]
acacia = [
    (128.57,219.45),(138.36,219.45),(138.36,220.29),(142.1,220.29),
    (142.1,212.82),(177.23,212.82),(177.23,221.37),(187.27,221.37),
    (187.27,215.4),(192.32,215.4),(192.32,212.93),(219.48,212.93),
    (219.48,220.34),(224.88,220.34),(224.88,219.59),(235.12,219.59),
    (235.12,253.72),(213.78,253.72),(213.78,226.42),(208.22,226.42),
    (208.22,249.06),(186.44,249.06),(186.44,228.24),(180.93,228.24),
    (180.93,249.06),(159.31,249.06),(159.31,226.43),(149.36,226.43),
    (149.36,253.62),(128.57,253.62)]
corners = {2200231:(acacia,15.24),2200250:(public_safety,14.935),
           2200251:(park_return,6.11),2200149:(central,13.09)}


def returns():
    for key,(points,height) in corners.items():
        ring = outline(orient(cal_polygon(points),-1))
        yield [key,3,height,0,ring,0,6,[],'',None,None]
