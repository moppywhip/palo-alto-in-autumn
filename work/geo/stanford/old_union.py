"""Old Union, the Clubhouse, Nitery and both patios at Tresidder.

Keep the survey buildings and grounds. The two openings at balcony
level are cut by retain(). See references/oldUnion.md.
"""
from old_union_site import Joinery
from old_union_court import court
from old_union_carvings import sculpture
from old_union_entry import building, survey, entrance
from old_union_paving import terrace
from old_union_lounge import lounge, floor
from old_union_fountain import fountain, bronze, retain_pool
from old_union_print import charts
from old_union_seating import furniture
from old_union_stair import hall, retain, landing, guard
from old_union_tresidder import storefronts, garden, bikes
from tresidder_site import floors, frontage
import coho
from tresidder_shops import stores
from tresidder_dining import food_windows
from coho_piano import grand
from coho_counter import counters


def walk():
    p = Joinery()
    terrace(p)
    floor(p)
    floors(p)
    coho.floor(p)
    landing(p)
    yield from p.finish()


def fittings():
    p = Joinery()
    charts(p)
    court(p)
    entrance(p)
    lounge(p)
    fountain(p)
    furniture(p)
    frontage(p)
    coho.shell(p)
    coho.lighting(p)
    coho.tables(p)
    coho.lounge(p)
    grand(p)
    counters(p)
    storefronts(p)
    yield from stores(p)
    food_windows(p)
    garden(p)
    guard(p)
    yield from p.finish()
    yield from bronze()
    yield from sculpture()
    yield from bikes()
