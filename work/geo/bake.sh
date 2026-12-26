set -e
$PY geo/terrain.py && $PY geo/prepare.py && $PY geo/roofplan.py && $PY geo/detail.py
$PY geo/storefronts.py
