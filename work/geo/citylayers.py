"""Read a single city GIS layer without extracting files in the user's temp folder."""
from contextlib import ExitStack, contextmanager
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

import shapefile


@contextmanager
def city_layer(path):
    # PyShp expands ZIPs into named temp files and caches its readers. A short
    # survey can exit with those files still on disk. Keep one layer in memory
    # and close its buffers even on a partial scan or a malformed record.
    with ExitStack() as cleanup:
        with ZipFile(path) as archive:
            members = {}
            for name in archive.namelist():
                key = Path(name)
                if key.suffix.lower() not in ('.shp', '.shx', '.cpg', '.dbf'):
                    continue
                parts = members.setdefault(key.with_suffix(''), {})
                ext = key.suffix[1:].lower()
                if ext in parts:
                    raise ValueError(f'Duplicate {ext} component in {path}')
                parts[ext] = name
            if len(members) != 1:
                raise ValueError(f'Expected one shapefile in {path}')
            names = next(iter(members.values()))
            if not {'shp', 'dbf'}.issubset(names):
                raise ValueError(f'Missing geometry or records in {path}')
            streams = {k: cleanup.enter_context(BytesIO(archive.read(n))) for k, n in names.items()}
        with shapefile.Reader(**streams) as reader:
            yield reader
