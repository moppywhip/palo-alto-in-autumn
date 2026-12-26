set -e
$PY geo/terrain.py && $PY geo/prepare.py && $PY geo/roofplan.py && $PY geo/detail.py
$PY geo/storefronts.py
if [ ! -s geo/roofs.npy ]; then "$PY" geo/returns.py; fi
"$PY" geo/roofmodel.py
"$PY" geo/lots.py
"$PY" geo/yards.py
