"""Capture the native Mac renderer at a map stop or a group of fixed views."""
import argparse
import json
import math
import os
from pathlib import Path
import re
import subprocess

from build import BUILD, WORK
from native_tools import snapshot
from journal_view import read_photo

# x, z in street metres, yaw and pitch in radians. Keep these constant when
# comparing geometry, light, history stability and GPU timing across revisions.
STUDIES = {
    'college-terrace': {
        'west-loop': (-1145, 2358, 3.04495, -0.23233, 3.65),
        'wellesley': (-1135, 2555, 3.01327, -0.33639, 11),
        'college': (-1133, 2356, 3.02040, -0.02593, 1.64),
        'cornell': (-1217, 2147, 1.47113, -0.04011, 2),
        'amherst': (-1968.3, 2229, 1.46124, -0.08495, 2.75),
        'bowdoin': (-1875, 2204, 1.51530, -0.20774, 4.5),
        'dogs': (-1685.12, 2260.45, 1.03394, -0.06119, 2.03),
        'werry2': (-1672.87, 2285.36, -0.44147, -0.02802, 2.4),
        'timber': (-1659, 2281.94, -0.73680, -0.04291, 1.7),
        'end': (-1676.75, 2321, -1.46185, -0.07133, 2.1),
        'swings': (-1645, 2280.73, -2.60763, -0.04623, 1.63),
        'weisshaar2': (-1665.1, 2471.17, 1.39820, -0.07093, 2.61),
        'courtEntry': (-1658.58, 2505, -0.89780, -0.08802, 1.69),
        'court1': (-1621.85, 2483, 2.16373, -0.05011, 2.44),
        'court2': (-1651.13, 2514, -1.35134, -0.04495, 1.63),
        'lightPole': (-1217.04, 2145.64, -1.46398, -0.11286, 2.43),
    },
    'castilleja-south': {
        'front': (-323.591, 1529.773, -.01701, .07899, 1.63),
        'north': (-323.46, 1514.53, -0.16128, 0.05909, 1.63),
        'walk': (-316.95, 1515.73, -0.00302, -0.00262, 1.769),
        'gate': (-317.176, 1518.961, 0.0828, -0.02129, 1.769),
        'hedge': (-317.195, 1521.462, 0.76245, 0.04634, 1.769),
        'double': (-323.918, 1535.213, -0.23777, 0.07136, 1.63),
        'garage': (-317.179, 1534.916, -0.08229, 0.08837, 1.769),
        'porch': (-313.216, 1532.922, -0.87303, 0.03418, 1.763),
        'white': (-323.884, 1546.914, -0.03777, 0.03579, 1.63),
        'arch': (-317.02, 1551.882, -0.03293, -0.05842, 1.769),
        'lane': (-317.02, 1556.761, -0.30605, -0.02781, 1.769),
        'return': (-309.829, 1555.216, 0.29015, -0.13803, 1.763),
    },
    'churchill-gate': {
        'curb': (-328.07212, 1368.08058, -1.53498, -0.01724, 1.6),
        'hansen': (-328.01244, 1212.89903, 1.55591, -0.00918, 1.71),
        'approach': (-323.01219, 1275.07112, 1.54961, -0.01552, 2.75),
        'churchill': (-329.60646, 1399.57122, -1.38212, -0.05799, 2.05),
        'entry': (-324.79315, 1372.36783, 1.84925, -0.06555, 2.5),
        'axis': (-363.47903, 1344.9464, -0.86544, -0.82476, 64),
        'corner': (-322.35922, 1329.01667, -1.7999, -0.05277, 2.1),
        'front': (-340.82571, 1296.72252, -0.75442, -0.22483, 4),
        'slope': (-320.18632, 1396.01944, -1.71408, -0.03963, 0.538),
        'branch': (-318.49138, 1397.61133, -1.32116, -0.19414, 2.04),
        'track': (-303.32363, 1392.92652, -3.12551, -0.09513, 1.69),
        'player': (-328.52923, 1386.04477, -1.55113, -0.01253, 2.413),
    },
    'yale': {
        'to-stanford': (-932.78, 2154.1, -1.63668, -0.17811, 3.45),
        'west': (-926.8, 2140.36, 3.03411, -0.17797, 3.65),
        'north-return': (-935, 2110, 1.52432, -0.01452, 1.5),
        'cross': (-934.25, 2145.5, -1.61452, -0.09738, 2.2),
        'williams': (-1020.5, 2158, -1.60782, -0.15421, 4),
        'left': (-901, 2121.2, 2.98185, -0.04905, 2.5),
        'wellesley': (-1135, 2555, 3.01327, -0.33639, 11),
        'el-camino': (-693.3, 1760, 2.95931, -0.13513, 3.25),
        'turn-ramp': (-943.88, 2133.6, -0.8701, -0.28606, 1.9),
        'west-turn': (-1040.1, 2131.73, 3.00055, -0.05926, 1.8),
        'college': (-1133, 2356, 3.0204, -0.02593, 1.64),
    },
    'escobita': {
        'two-storey': (-378.392146, 1564.839976, -2.812423, 0.019825, 2.24),
        'long-drive': (-383.362005, 1553.955905, 3.113655, 0.008859, 1.7),
        'lawn': (-382.620167, 1577.264277, -3.121758, -0.03199, 2.24),
        'carport': (-386.937725, 1584.868413, -2.926454, -0.033173, 1.781),
        'palms': (-404.170184, 1575.561717, -3.048163, 0.010475, 3.436),
        'low-eave': (-384.110861, 1581.9004, -2.608105, -0.005463, 1.61),
        'brick': (-375.1901, 1529.8911, 0.70419, -0.00494, 2.366),
        'entry': (-373.1362, 1548.2443, -0.0406, -0.0452, 1.85),
        'drive': (-374.46137, 1533.62163, -2.99208, 0.02307, 1.63),
        'lane': (-381.51201, 1535.33792, -2.73652, -0.01256, 1.769),
        'north': (-379.02359, 1520.21627, -2.78004, 0.01602, 1.769),
        'tan': (-376.98578, 1549.83621, -3.03968, 0.00807, 1.63),
        'side': (-383.92158, 1554.18714, -2.73926, -0.02246, 1.7677),
        'east': (-372.53406, 1519.50142, 0.25068, 0.00855, 1.63),
        'garden': (-366.71297, 1522.92296, -0.03271, -0.04822, 1.769),
        'garage': (-373.34146, 1529.64152, 0.21669, 0.00402, 1.63),
        'south': (-372.59443, 1557.66781, 0.04847, -0.00973, 1.769),
    },
    'miramonte': {
        'red-door': (-380.500, 1568.007, 0.159, 0.068, 1.790),
        'trellis': (-374.304, 1560.350, 0.250, 0.019, 1.674),
        'paired-drives': (-383.469, 1584.128, 0.155, -0.034, 1.859),
        'grilles': (-376.557, 1578.381, 0.631, -0.011, 1.680),
        'copper': (-385.197, 1598.175, 0.163, 0.065, 1.770),
        'urns': (-380.854, 1602.709, 0.157, 0.014, 1.776),
        'gallery': (-369.513, 1624.578, -1.303, 0.090, 2.162),
        'gate': (-359.485, 1618.514, -2.301, 0.035, 1.664),
        'verge': (-343.572, 1628.660, -2.122, -0.066, 2.183),
        'garage': (-352.758, 1625.161, -1.201, 0.105, 1.874),
        'clay': (-327.515, 1622.138, -2.404, 0.066, 1.736),
        'arch': (-322.149, 1611.293, -3.063, 0.053, 2.368),
        'steps': (-328.971, 1613.180, -2.895, 0.043, 1.711),
    },
    'packard': {
        'pin': (-1913.0522, 333.34391, -2.45312, 0.22152, 8.16),
        'stair': (-1916.19154, 333.2378, -2.6967, 0.22288, 8.18),
        'entrance': (-1922.17266, 324.92368, -2.35173, 0.08001, 8.58),
        'cafe': (-1915.37713, 321.23125, -1.71955, -0.04785, 8.43),
        'ramp': (-1921.12152, 312.45559, 2.82247, 0.02082, 8.57),
        'south': (-1961.26119, 342.64834, -0.94916, 0.1668, 8.57),
        'olives': (-1946.02415, 355.25034, -1.47301, -0.02456, 8.42),
        'plaza': (-1921.39999, 354.00141, -2.02911, 0.17757, 8.09),
    },
    'hewlett': {
        'pin': (-1891.28652, 366.82315, 2.20092, 0.22021, 8.16167),
        'east': (-1888.2449, 387.16685, -3.08692, 0.14449, 7.78215),
        'upper': (-1896.089, 391.25692, -2.57727, 0.17917, 8.822),
        'ramp': (-1891.91058, 370.9592, 1.45594, 0.03636, 8.297),
        'plaza': (-1909.96644, 351.6425, 1.67563, 0.21516, 8.31807),
        'rear': (-1942.9544, 365.604, 0.34487, 0.20085, 8.67257),
        'tower': (-1950.01293, 363.73462, 0.1536, 0.13671, 8.5805),
        'full': (-1884.28521, 360.52573, 2.24447, 0.19643, 7.85188),
        'approach': (-1886.49428, 375.63897, 3.11587, 0.2009, 7.9814),
    },
    'coleridge': {
        'garden': (201.89, 1526.81, -1.5741, 0.16825, 1.716),
        'fan': (201.364, 1516.889, -1.48553, 0.08247, 1.729),
        'portal': (202.656, 1540.827, -1.68511, 0.01543, 1.713),
        'bryant': (173.14, 1477.11, -0.01618, -0.04272, 1.778),
        'wings': (196.64, 1488.243, -0.41046, 0.0179, 1.757),
        'east': (220.398, 1511.494, -2.48835, 0.32229, 1.732),
        'palm': (211.649, 1546.04, -1.91646, 0.18422, 1.736),
        'corner': (176.35, 1539.58, -0.82494, 0.04359, 1.744),
        'threshold': (202.469, 1535.966, -1.59576, 0.04685, 1.72),
    },
    'lomita': {
        'mall': (-1801.93818, 455.08278, 2.41209, 0.03435, 6.49522),
        'coda': (-1822.533, 471.2606, -0.979, 0.06181, 6.62554),
        'turn': (-1806.00845, 450.29106, -1.17906, 0.11642, 6.5221),
        'gate': (-1824.65063, 480.72457, 1.15876, -0.02349, 6.7186),
        'bike': (-1821.94889, 488.55725, 2.20904, -0.0718, 6.84899),
        'bay': (-1835.36524, 497.76215, -0.37559, -0.01977, 6.96126),
        'grove': (-1834.57988, 436.9025, 2.81198, 0.03453, 7.04493),
    },
    'sequoia': {
        'entrance': (-1862.89272, 446.32114, -2.69788, 0.14397, 6.96),
        'ramp': (-1871.10284, 451.81081, -1.68366, 0.13106, 7.07),
        'jacaranda': (-1907.38839, 420.20205, 0.63417, 0.07425, 7.52),
        'rear': (-1904.79022, 457.63186, -0.68853, 0.13697, 7.8),
        'bench': (-1868.54163, 443.02703, -1.8718, -0.13532, 7.07),
        'seated': (-1870.25351, 439.31427, 0.37913, 0.00088, 6.744),
        'approach': (-1871.9903, 438.87359, 0.41178, -0.02001, 6.749),
        'tree': (-1865.41309, 440.3492, -2.77727, -0.07813, 6.971),
    },
    'varian': {
        'court': (-1956.02592, 446.80401, -1.42665, 0.071, 9.896),
        'lomita': (-1937.0331, 480.19341, -2.06167, 0.042, 8.61577),
        'ramp': (-1913.22552, 463.45826, 2.73332, 0.115, 8.15723),
        'door': (-1925.14376, 417.01892, 2.7483, 0.058, 8.0809),
        'physics': (-1995.63115, 452.84549, 0.07083, 0.047, 9.70872),
        'tables': (-1951.35769, 457.17652, -1.65853, -0.062, 9.896),
    },
    'spilker': {
        'entry': (-2021.0226, 326.90188, -0.22898, -0.055, 11.7415),
        'oak': (-2031.1173, 345.73095, -0.58378, -0.202, 11.67282),
        'ring': (-2024.97133, 339.90035, -0.99229, 0.086, 10.22266),
        'benches': (-2034.31068, 314.22208, -1.31246, -0.012, 11.76088),
        'west': (-2005.30471, 344.38355, -1.82059, 0.013, 11.4316),
        'east': (-2029.52044, 287.78929, 1.16372, 0.032, 11.87505),
        'front': (-2024.7118, 327.01106, -0.07754, 0.118, 11.74152),
    },
    'portico': {
        'gate': (178.46252, 1428.16956, 0.0152, 0.09462, 1.777),
        'walk': (183.56993, 1428.24722, 0.0152, 0.12086, 1.777),
        'wing': (185.45648, 1417.63567, 0.75431, 0.09066, 1.748),
        'porch': (192.48531, 1428.42178, -3.1223, -0.03073, 2.057),
        'corner': (186.16062, 1411.51467, 0.86291, 0.17441, 1.775),
        'south': (185.64005, 1439.17395, -0.75926, 0.10037, 1.756),
        'churchill': (217.186, 1412.612, 1.50828, 0.02933, 1.748),
        'garage': (217.208, 1416.341, 1.48915, -0.01105, 1.767),
    },
    'shriram': {
        'steps': (-2072.95647, 244.06788, -0.407073, -0.24, 11.906),
        'sitting': (-2069.98997, 238.99812, -1.684502, 0.069, 6.348),
        'garden': (-2062.12019, 230.42, -2.977328, 0.126, 6.348),
        'ascent': (-2056.53188, 236.88829, 2.73452, 0.282, 6.348),
        'landing': (-2067.11455, 241.5491, 2.73452, 0.201, 9.607),
        'west': (-2115.02066, 186.17152, 1.163724, 0.122, 11.718),
        'quad': (-2084.76322, 256.5765, -1.75704, 0.181, 11.804),
    },
    'huang': {
        'entry': (-2040.90445, 389.3504, -1.97787, -0.14355, 10.9966),
        'risers': (-2052.00921, 360.5881, 1.47168, 0.1012, 6.385),
        'terrace': (-2052.08269, 387.12224, -1.75759, -0.0821, 10.08),
        'tables': (-2049.61482, 362.51862, -1.65358, -0.05979, 6.385),
        'south': (-2082.08634, 367.14008, 1.07096, -0.03056, 11.976),
        'court': (-2057.43683, 361.67774, 2.42006, -0.03281, 6.385),
        'rotunda': (-2064.53954, 368.94259, -1.58586, 0.27898, 6.385),
        'bridge': (-2076.19483, 380.43823, -0.79258, -0.13205, 11.94),
        'climb': (-2053.64324, 359.93101, 1.16707, 0.14903, 6.4),
    },
    'north-service': {
        'gates': (-1813.90547, 248.83285, 1.12193, -0.0574, 7.5363),
        'ramp': (-1804.56010, 254.38930, 1.17076, -0.0573, 3.3623),
        'landing': (-1783.13395, 269.49697, 2.14387, -0.3181, 6.9101),
    },
    'coda-courts': {
        'arrival': (-1807.7558, 394.6736, -0.214456, 0.031, 6.6139),
        'forecourt': (-1799.97575, 391.31919, -0.20885, 0.15, 5.533),
        'terrace': (-1783.61834, 390.07253, 3.13786, -0.09, 5.479),
        'hive': (-1779.5496, 388.19845, -0.93347, 0.365, 5.479),
        'voyager': (-1780.72821, 378.77228, -1.42937, 0.032, 5.479),
        'register': (-1780.024, 381.911, -1.5329, -0.003, 5.43),
        'gallery': (-1775.88, 377.172, 1.4971, -0.0884, 9.32),
        'stair': (-1775.89515, 377.51634, 1.11211, 0.18, 5.479),
        'north': (-1757.53687, 378.91451, 2.64513, 0.094, 5.479),
    },
    'skyline': {
        'auditorium': (-1704.401, 879.9598, -0.4152, -0.205, 67.2),
        'oval': (-1711.7039, 872.9787, -1.2006, -0.205, 67.2),
        'quad': (-1721.8042, 873.2063, -1.986, -0.205, 67.2),
        'church': (-1728.7852, 880.5092, -2.7714, -0.205, 67.2),
        'library': (-1728.5577, 890.6094, -3.5568, -0.205, 67.2),
        'meyer': (-1721.2548, 897.5905, -4.3422, -0.205, 67.2),
        'fountain': (-1711.1545, 897.363, -5.1276, -0.205, 67.2),
        'stadium': (-1704.1734, 890.0601, -5.913, -0.205, 67.2),
    },
    'quad-gardens': {
        'Bower': (-1899.0163, 688.4094, 2.75220, 0.157, 8.6),
        'Hollow': (-1885.3313, 683.3216, -1.53778, -0.198, 8.053),
        'AcrossLamp': (-1926.3116, 609.0632, -0.91894, 0.143, 8.49),
        'MosaicFromNorth': (-1902.5010, 663.7441, 2.76818, -0.331, 8.521),
        'GardenWest': (-1934.8498, 593.9951, 0.17360, -0.151, 8.534),
        'ByChurch': (-1932.4267, 690.0678, 0.15472, -0.016, 8.69),
        'FrontEntrance': (-1931.0012, 675.8147, -0.40863, 0.031, 8.66),
        'FromRose': (-1908.2095, 662.3250, -1.98624, 0.086, 8.6),
    },
    'quad-aisles': {
        'WestDrain': (-1952.3525, 565.8194, -1.82086, -0.391, 8.609),
        'GuestW': (-1957.8058, 545.8200, -0.01282, -0.161, 8.36),
        'WestDoor': (-1960.7853, 542.5113, 1.17935, 0.04, 8.68),
        'EastDoor': (-1855.7332, 786.2135, -2.01096, 0.085, 8.559),
        'SouthE': (-1860.0064, 766.8256, 2.26152, 0.08, 8.616),
        'EastCross': (-1862.4219, 771.7177, -0.41358, 0.04, 8.59),
        'Through': (-1884.5007, 781.6560, -0.42141, 0.034, 8.63),
        'NEnd': (-1926.7367, 548.1172, -0.41351, 0.031, 8.47),
        'SEnd': (-1906.9105, 791.5851, -0.41063, 0.07, 8.44),
        'ClockSide': (-1863.1602, 770.8931, -1.93255, 0.312, 8.429),
        'ExitEast': (-1855.1095, 788.3843, 1.11789, 0.042, 8.45),
        'ExitWest': (-1960.5832, 543.5571, -1.99969, 0.045, 8.67),
    },
    'quad-gallery': {
        'WestRun': (-1955.5878, 654.1313, -1.97265, -0.185, 8.69),
        'Corner': (-1975.3796, 607.2999, -1.98699, -0.189, 8.67),
        'Later': (-1955.5315, 589.8920, -1.98387, -0.652, 8.46),
        'Pass': (-1943.6209, 582.8197, -0.42045, 0.054, 8.62),
        'NorthArcade': (-1934.6193, 578.9451, 2.77122, 0.067, 8.61),
        'Outward': (-1945.2212, 578.5436, -2.05805, -0.088, 8.64),
        'GateOver': (-1944.8946, 581.7148, -1.65206, -0.91, 8.7),
        'ViewGate': (-1943.6245, 588.7272, -1.70685, -0.153, 8.32),
        'EastExit': (-1870.6481, 752.8641, 1.15622, -0.21, 8.639),
    },
    'bing': {
        'entry': (-1308.84321, 584.94197, 1.12163, 0.169, 3.14),
        'office': (-1277.65867, 593.98933, 1.43963, 0.062, 3.402),
        'pass': (-1302.71117, 612.76981, 0.90057, 0.13, 3.578),
        'reception': (-1318.26176, 621.1422, 1.38163, 0.012, 3.461),
        'signs': (-1310.92541, 632.31296, -0.01843, 0.048, 3.435),
        'service': (-1300.57175, 659.7892, -0.80143, -0.023, 3.399),
        'overture': (-1292.39244, 625.80014, 0.95157, -0.133, 5.36),
        'concert': (-1278.51969, 649.82999, -1.74943, 0.063, 0.198),
        'front': (-1278.44468, 641.18786, 2.08157, -0.16, -0.776),
        'choir': (-1273.3805, 660.14178, -1.86643, 0.113, 2.75),
    },
    'tower': {
        'stairs': (-1683.3962, 869.4068, 2.7264, .233),
        'stone': (-1690.3222, 871.8919, 2.7714, .459),
        'doors': (-1693.4716, 874.5153, 2.5504, .146),
        'landing': (-1695.8768, 875.5866, 5.868, -.298),
    },
    'hoover': {
        'rotunda': (-1698.2761, 876.1383, 2.7514, 0.257, 7.683),
        'doors': (-1703.0647, 877.9685, 5.868, 0.234, 7.69),
        'west': (-1704.1808, 878.3273, 1.1556, 0.1, 7.682),
        'east': (-1703.9922, 879.2758, 4.2972, 0.07, 7.711),
        'herbert': (-1702.0928, 883.9858, 1.0226, -0.048, 7.682),
        'lou': (-1706.7946, 873.3355, 4.1992, -0.013, 7.682),
        'fellows': (-1708.6718, 867.2059, 4.4362, -0.048, 7.668),
        'radio': (-1697.0385, 890.5792, 5.96, -0.514, 7.65),
        'wall': (-1699.856, 891.8781, 1.1556, -0.273, 7.642),
        'lift': (-1711.4954, 884.9486, 2.6234, 0.021, 7.679),
        'car': (-1715.8934, 887.2459, 5.868, 0.31, 7.678),
    },
    'cases': {
        'marble': (-1706.918, 879.9842, 5.8064, -0.302, 7.589),
        'capital': (-1705.0155, 878.6253, 2.6604, 0.64, 7.7),
        'paper': (-1707.8928, 869.3236, 5.8752, -0.582, 7.615),
        'liberty': (-1709.1515, 868.3004, 5.9782, -0.27, 7.67),
        'lange': (-1706.3112, 870.4372, 5.8632, 0.167, 7.695),
        'entrancew': (-1701.5645, 879.9038, 1.1364, 0.061, 7.642),
        'entrancee': (-1703.5308, 875.5009, 4.2914, 0.022, 7.665),
    },
    'bells': {
        'glassroom': (-1718.3651, 880.7096, 1.1556, -0.045, 67.1693),
        'desk': (-1719.7094, 881.6268, 1.3356, -0.144, 67.1733),
        'chime': (-1710.8164, 882.681, 2.6934, 0.29, 67.0203),
        'circle': (-1715.1479, 880.4464, 3.2864, 0.076, 67.0793),
        'brass': (-1712.7701, 882.3347, 2.8114, 0.711, 67.1493),
        'bays': (-1677.8497, 868.2545, 2.7264, -0.082, 72),
    },
    'drive': {
        'roth': (-1467.8877, 473.4083, 2.733089, -0.11),
        'rothturn': (-1479.1743, 475.0247, 3.113089, -0.09),
        'frost': (-1497.0203, 497.5917, 0.021496, -0.106),
        'walksign': (-1369.1936, 426.9931, 2.964089, 0.015),
        'walk': (-1356.7448, 425.5721, 2.733089, -0.08),
        'long': (-1316.5441, 410.1978, 2.733089, 0.03),
        'stop': (-1145.0196, 330.6756, 2.901089, 0),
        'welcome': (-1151.6685, 335.2022, 2.873089, -0.021),
    },
    'glass': {
        'entrance': (-1685.2343, 870.1953, 2.6604, .261),
        'cross': (-1692.1547, 872.4156, 2.7634, .174),
        'lawn': (-1674.1626, 863.6531, 5.7864, .053),
        'reflection': (-1694.113, 874.5576, 2.5344, .083),
    },
    'village-valley': {
        'lulus': (-419.1048, 607.2496, 1.3807, .011),
        'karas': (-424.004, 607.37, 2.4923, -.012),
        'frosting': (-437.7324, 611.4705, .0975, -.01),
        'bakery': (-417.2862, 610.6251, 3.184, -.028),
        'valley': (-435.3634, 617.7182, 5.1148, -.019),
        'dough': (-439.672, 635.3973, 1.0693, -.015),
        'howie': (-443.6843, 639.4142, .0258, -.054),
        'patio': (-448.0752, 644.8272, 5.394, -.037),
        'red': (-447.9535, 637.3463, .1191, -.026),
        'meal': (-442.7105, 642.0569, 4.5234, -.184),
        'facade': (-415.2221, 606.3057, 2.0061, -.017),
        'lettering': (-428.0747, 605.6297, 1.8869, .019),
        'spring': (-438.7737, 637.737, 1.2425, .073),
        'takeout': (-439.2289, 643.7099, 5.1615, -.063),
    },
    'village-counter': {
        'order': (-416.4673, 610.6772, 1.7691, -.058),
        'collection': (-420.3456, 610.1136, 1.7066, -.12),
        'star': (-416.2165, 613.1822, 2.5262, .048),
        'mosaic': (-416.6344, 610.7164, 3.8669, -.16),
        'shop50': (-429.0232, 606.3894, 1.7125, -.027),
        'cream': (-429.7901, 611.0844, 1.5987, -.17),
        'boxes': (-430.5213, 612.9015, .8322, -.232),
        'pastry': (-429.9574, 612.8553, .5427, -.569),
        'bar50': (-431.2801, 616.083, 4.787, -.066),
        'pizza': (-438.5345, 639.7804, .0491, -.013),
        'over': (-435.0264, 639.3012, .8912, -.086),
        'wall': (-434.46, 639.369, 6.1676, -.155),
        'saucers': (-429.7125, 640.0447, 3.4841, .011),
        'booth': (-428.1586, 640.0088, .4216, -.136),
        'pass': (-430.7323, 639.8408, .7766, -.062),
        'plates': (-432.0513, 639.6085, 5.4149, -.293),
    },
    'village-inside': {
        'clay': (-396.8951, 698.9176, 4.8583, -.501),
        'floor': (-385.7307, 703.5797, 4.3978, -.408),
        'address': (-373.3089, 700.1453, 4.1326, .058),
        'roasts': (-385.3880, 700.4776, 5.6640, -.168),
        'espresso': (-385.9448, 700.6601, 4.7306, -.054),
        'eye-door': (-376.0494, 696.0122, 4.1100, -.043),
        'rice': (-399.0478, 697.8319, 5.6306, -.016),
        'kiosk': (-397.0044, 698.8798, 4.0207, -.022),
        'booth': (-393.6926, 700.6532, 5.2954, -.034),
        'banquette': (-397.2338, 695.3992, 1.0898, -.057),
        'pickup': (-396.2784, 695.2509, 5.5304, .024),
        'cafe': (-386.1297, 705.5677, 4.4974, -.033),
        'pastry': (-385.987, 701.4579, 3.8522, -.077),
        'beans': (-384.6675, 699.0343, 5.5684, -.081),
        'glass': (-387.6889, 703.4957, 1.2158, -.117),
        'optical': (-378.2731, 692.4477, 4.5096, -.059),
        'samples': (-376.7778, 690.4156, 4.0059, -.227),
        'desk': (-380.0644, 690.5769, 3.2886, -.201),
    },
    'village-corner': {
        'rack': (-388.0171, 709.6968, 3.1712, -.388),
        'posts': (-387.6348, 710.5674, 3.6856, -.197),
        'bays': (-389.8472, 719.3251, 3.7455, -.063),
        'coffee-return': (-396.0294, 715.1494, 5.0042, -.013),
        'lot': (-395.2225, 733.0647, 3.7010, -.077),
        'mamahuhu': (-400.0652, 706.6734, 4.942, .024),
        'books': (-402.7665, 701.1775, 6.2319, .020),
        'peets': (-386.1504, 711.9837, 4.1896, .06),
        'corner': (-384.1153, 708.2107, 4.9837, .012),
        'for-eyes': (-367.97, 693.0586, 3.4472, .056),
        'bend': (-376.6111, 703.1817, 3.0306, .016),
    },
    'meze-room': {
        'entrance': (-10.62, 204.70, 2.478, .082),
        'counter': (-15.0, 206.31, 4.137, .061),
        'dining': (-14.67, 205.246, 2.103, .101),
        'grill': (-22.7, 205.49, 3.535, .014),
        'greeter': (-10.431, 205.356, 4.329, -.052),
    },
    'meyhouse-room': {
        'entrance': (-10.81, 217.454, 2.555, .114),
        'bar': (-16.54, 217.315, 2.069, .144),
        'kitchen': (-10.39, 218.037, 4.091, -.028),
        'counter': (-15.856, 222.81, 2.517, .109),
        'hearth': (-17.684, 217.332, 4.702, .015),
    },
    'emerson': {
        'meze': (-6.54, 206.19, 2.881, .077),
        'meyhouse': (-5.92, 219.631, 3.04, .115),
        'opposite': (7.467, 217.22, 3.392, .143),
        'sidewalk': (-6.893, 201.1, 1.933, .033),
    },
}


def stops():
    source = """globalThis.stanfordDistrict = true
    const {places} = await import('./src/places.js')
    console.log(JSON.stringify(Object.fromEntries(places.map(p=>[p.id,[p.x,p.z,p.a,p.b]]))))"""
    data = subprocess.check_output(['node', '--input-type=module', '-e', source])
    return json.loads(data)


def frontages(ids, folder, *, third=False, heights=None, neighbors=None):
    """Make the CPU drawings and derive the three street-level poses."""
    result = subprocess.check_output([
        'node', 'mac/frontage.mjs', str(folder),
        *(['--heights', str(heights)] if heights else []),
        *(['--neighbors', str(neighbors)] if neighbors else []), *map(str, dict.fromkeys(ids))
    ], text=True)
    views = json.loads(result)
    if third:
        return {key: pose[:4] for key, pose in views.items()}
    return views


def arguments(views, args):
    frames = 12 + (args.pan or 120) if args.benchmark or args.pan else 14
    options = ['-q', args.quality, '-size', *args.size, '-frames', frames, '-mode', args.light,
               '-time', args.time, '-third' if args.third else '-first']
    if getattr(args, 'jpeg', False):
        options.append('-jpeg')
    if args.pan:
        options.extend(['-pan', .004])
    if args.benchmark:
        options.append('-benchmark')
    for name, pose in views.items():
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]*', name):
            raise ValueError('Invalid capture name')
        if len(pose) not in (4, 5) or not all(math.isfinite(x) for x in pose):
            raise ValueError(f'Invalid camera for {name}')
        options.extend(['-view', *pose[:4]])
        if len(pose) == 5:
            if args.third:
                raise ValueError('Fixed camera height requires a first person view')
            options.extend(['-y', pose[4]])
        options.extend(['-fov', args.fov])
        options.extend(getattr(args, 'photo_flags', ()))
        options.append(name)
    return options


def main():
    os.chdir(WORK)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('views', nargs='*', help='Stop IDs or view groups')
    parser.add_argument('--front', nargs='+', type=int, metavar='ID',
                        help='Draw the current building and find street, walk and side views')
    parser.add_argument('--neighbors', type=float, metavar='METRES',
                        help='Include both sides of the same street within this distance of --front')
    parser.add_argument('--heights', type=Path, metavar='GRID',
                        help='Compare --front roof geometry with a local countygrid.py export')
    parser.add_argument('--plan-only', action='store_true',
                        help='Only write the CPU drawings and measurements for --front')
    parser.add_argument('--jpeg', action='store_true', help='Save native shots in JPEG format')
    parser.add_argument('--list', action='store_true', help='List all named views')
    parser.add_argument('--photo', type=Path, metavar='FILE',
                        help='Use a local journal JPEG and its .plist to revisit the saved camera')
    parser.add_argument('--at', nargs=4, type=float, metavar=('X', 'Z', 'YAW', 'PITCH'))
    parser.add_argument('--height', type=float, help='Absolute camera height for --at, in metres')
    parser.add_argument('--out', type=Path, default=BUILD / 'views')
    parser.add_argument('--app', type=Path, help='Use resources from this .app without staging assets')
    parser.add_argument('--pan', type=int, default=0, help='Turn for this many frames after warming history')
    parser.add_argument('--benchmark', action='store_true',
                        help='Measure GPU time without copying images. Defaults to 120 still frames.')
    parser.add_argument('--size', nargs=2, type=int, metavar=('WIDTH', 'HEIGHT'))
    parser.add_argument('--light', type=int, choices=range(4))
    parser.add_argument('--quality', type=int, choices=range(4))
    parser.add_argument('--time', type=float, help='Fixed simulation time in seconds')
    parser.add_argument('--third', action='store_true', help='Include the player and follow camera')
    parser.add_argument('--fov', type=float)
    args = parser.parse_args()
    if args.photo:
        if args.views or args.front or args.at or args.height is not None or args.third or args.list:
            parser.error('--photo uses one saved camera. Pick a single photo without other views.')
        try:
            args.at, args.photo_flags = read_photo(args.photo, args)
        except ValueError as error:
            parser.error(str(error))
    for key, value in dict(size=[1648, 1030], light=1, quality=3, time=93, fov=62).items():
        if getattr(args, key) is None:
            setattr(args, key, value)
    if args.pan < 0 or min(args.size) < 1 or not 1 <= args.fov < 179:
        parser.error('Check the frame count, dimensions and field of view')
    if args.height is not None and not args.at:
        parser.error('--height needs an --at view')
    if args.app and not (args.app / 'Contents/Resources/scene.js').is_file():
        parser.error('Expected a Palo Alto in Autumn .app')
    if args.neighbors is not None and (not args.front or not 0 < args.neighbors < float('inf')):
        parser.error('--neighbors needs --front and a positive distance in metres')
    if args.heights and (not args.front or not args.heights.is_file()):
        parser.error('--heights needs --front and a local height grid')
    if args.front and (args.app or any(i <= 0 for i in args.front)):
        parser.error('--front needs positive building IDs and the current workspace')
    if args.plan_only and (not args.front or args.views or args.at or args.benchmark or args.pan):
        parser.error('Use --plan-only with --front by itself')
    if args.list or not (args.views or args.at or args.front):
        print('Groups  ', *STUDIES)
        print('Map     ', *stops())
        return
    views = {}
    places = stops() if any(v not in STUDIES for v in args.views) else {}
    for name in args.views:
        if name in STUDIES:
            views.update({name + '-' + k: pose for k, pose in STUDIES[name].items()})
        elif name in places:
            views[name] = places[name]
        else:
            parser.error(f'Unknown view {name}. Use --list for available names.')
    if args.at:
        views['journal' if args.photo else 'custom'] = args.at if args.height is None else [*args.at, args.height]
    if args.front:
        views.update(frontages(args.front, args.out, third=args.third, heights=args.heights, neighbors=args.neighbors))
        print('Plans and measurements in', args.out.resolve())
        if args.plan_only:
            return
        if not views:
            parser.error('No clear cameras on this frontage. Pick --at using the site plan.')
    try:
        options = arguments(views, args)
    except ValueError as error:
        parser.error(str(error))
    if not args.benchmark:
        args.out.mkdir(parents=True, exist_ok=True)
    with snapshot(['render'], args.app) as execute:
        execute('render', *options, AUTUMN_SCREENSHOTS=str(args.out.resolve()))
    if not args.benchmark:
        print('Saved to', args.out.resolve())


if __name__ == '__main__':
    main()
