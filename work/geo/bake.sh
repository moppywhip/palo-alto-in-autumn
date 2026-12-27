set -e
if [ ! -s geo/roofs.npy ] || [ ! -s geo/heights.npz ]; then "$PY" geo/scan.py; fi
$PY geo/terrain.py && $PY geo/prepare.py && $PY geo/roofplan.py && $PY geo/detail.py
$PY geo/storefronts.py
"$PY" geo/roofmodel.py
"$PY" geo/lots.py
"$PY" geo/yards.py
"$PY" geo/markings.py
"$PY" geo/ramps.py
"$PY" geo/canopy.py --reset
"$PY" geo/verge.py
