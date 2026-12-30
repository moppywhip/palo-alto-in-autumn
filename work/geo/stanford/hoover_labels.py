"""Lettering for the two exhibits. Photographs are separate textures so
the 35 mm borders can be concealed by the mounts rather than painted out.
See references/stanford.md for sources and the scope of reconstruction.
"""
from pathlib import Path
from PIL import Image, ImageDraw
from pieces import print_word

root = Path(__file__).resolve().parents[2]/'assets/stanford/print'
ivory = (242,236,222)
ink = (44,37,42)
blue = (30,80,99)
plum = (92,62,91)
teal = (43,91,97)
red = (168,66,51)
metal = 'gallery print'

# Original captions on the evidence illustrated in the cases. The two
# rooms are represented as seen in 2026, not a continuous chronology.
history = [
    ('1917', 'Saving wheat', ('Wheat was bound for Europe.', 'An illustrated appeal asks', 'families to save flour at home.')),
    ('1919', 'A new archive', ('Herbert Hoover begins a', 'wartime collection at his', 'alma mater, Stanford.')),
    ('1938', 'Building a tower', ('Plans for the new home', 'of the Hoover Library are', 'announced on campus.')),
    ('1940', 'The listening post', ('On campus, people listen', 'to news from abroad over', 'shortwave radio.')),
    ('1941', 'The dedication', ('The tower opens to the', 'sound of bells above', 'the Stanford campus.')),
    ('1957', 'Opening the files', ('Unmarked wooden crates', 'yield the records of the', 'Russian secret police.')),
    ('RADIO', 'Across borders', ('Radio Free Europe and', 'Radio Liberty send news', 'past the Iron Curtain.')),
    ('1989', 'The Berlin Wall', ('Crossings open in Berlin.', 'Pieces of the barrier enter', 'the collections at Stanford.')),
]
freedom = [
    ('JAPAN', 'The printed word', ('Exiled writers take up', 'the fight against censorship', 'from San Francisco.')),
    ('PRESS', 'Across the Pacific', ('Readers bring papers such', 'as Shin Nippon into Japan', 'despite government bans.')),
    ('CUBA', 'The Bay of Pigs', ('Over a thousand prisoners', 'are held in Cuba after the', 'failed invasion in 1961.')),
    ('1962', 'The negotiations', ('James B. Donovan travels', 'to Cuba to negotiate the', 'release of the captives.')),
    ('HAVANA', 'December 21', ('An agreement exchanges', 'food and medicine for the', 'release of 1,113 prisoners.')),
    ('CHINA', 'Sent away', ('Young people leave the', 'cities for rural China in', 'the Cultural Revolution.')),
    ('IRAQ', 'Exile', ('Interviews tell the stories', 'of those who found a way', 'out of Iraq.')),
    ('STANFORD', 'Oral history', ('An interview preserves', 'more than the words on', 'the printed page.')),
]


# Title, date, cropped print area and frame aspect ratio. Crop only
# the scanner bed and black borders. A print is mounted once per wall.
prints = (
    ('2017668081','The soup kitchen','Italy, 1918',(.076,.055,.937,.939),1.36),
    ('2017673910','A meal in Paris','June 1918',(.055,.035,.918,.924),1.342),
    ('2002699980','New boots in Rimini','Italy, 1918',(.02,.04,.976,.977),1.521),
    ('2016843245','Inauguration Day','Washington, 1929',(.068,.104,.932,.902),1.385),
    ('2016889328','Farm relief','June 15, 1929',(.061,.027,.955,.868),1.371),
    ('2014710992','A wireless broadcast','June 1920',(.038,.03,.946,.958),.698),
    ('2012649424','The radio listener','1920s',(.046,.015,.944,.985),.731),
)


# Hoji Shinbun Digital Collection, first pages displayed in the section
# on censorship. Each mount preserves the proportions of its own issue.
issues = (
    ('snh_18871118','Shin Nippon','18 November 1887',1047/1386),
    ('akk_18920909','Ai Koku','9 September 1892',1363/1962),
    ('jiy_18901212','The Liberty','12 December 1890',1252/1737),
    ('djk_18881228','The Nineteenth Century','28 December 1888',1126/1570),
)

# The four War Relocation Authority photographs in the same exhibit.
lange = (
    ('538162','The camp',('Rows of barracks stretch','across the valley below','the Sierra Nevada.'),1000/696),
    ('538128','The flag',('Manzanar held people of','Japanese ancestry behind','barbed wire. Many were US citizens.'),1000/569),
    ('528167','A newspaper',('The Manzanar Free Press','appeared twice a week.','The paper was free.'),900/754),
    ('538174','A library',('One of the barracks held','a library for people','incarcerated at Manzanar.'),900/754),
)


def print_map(p, key, file):
    p.maps[key] = dict(name=metal,sheet=(root/(file+'.jpg')).read_bytes(),
                       pbrMetallicRoughness={'roughnessFactor':.68})


def poster_captions(p):
    for i,(code,title,date,_,_) in enumerate(prints):
        print_map(p,'archive%d'%i,code)
        mat = Image.new('RGB',(720,187),plum)
        print_word(mat,title,(21,9,min(678,len(title)*35),61),ivory)
        print_word(mat,date,(22,104,len(date)*24,38),(233,212,195))
        p.palette('date%d'%i,mat,metal)


def label(text, w, h, color=ink, paper=ivory):
    im = Image.new('RGB',(w,h),paper)
    print_word(im,text,(6,4,w-12,h-8),color)
    return im


def caption(event, accent):
    when, title, lines = event
    im = Image.new('RGB',(553,425),ivory)
    d = ImageDraw.Draw(im)
    d.rectangle((0,0,553,81),fill=accent)
    print_word(im,when,(32,20,25*len(when),41),ivory)
    print_word(im,title,(32,121,min(487,len(title)*26),43),ink)
    for i,line in enumerate(lines):
        print_word(im,line,(33,219+55*i,17*len(line),32),ink)
    return im


def introduce(p, west):
    title = 'Herbert Hoover Room' if west else 'Lou Henry Hoover Room'
    p.palette('entrance',label(title,952,79,ink,(229,220,201)),metal)
    icon = Image.new('RGB',(638,1110),plum if west else teal)
    draw = ImageDraw.Draw(icon)
    gold = (231,189,119) if west else ivory
    draw.line((57,117,581,117),gold,5)
    print_word(icon,'HOOVER' if west else 'CHOOSING',(52,219,533,88),ivory)
    print_word(icon,'@100' if west else 'FREEDOM',(51,342,538,156 if west else 103),gold)
    draw.line((53,566,565,566),gold,3)
    lines = ('Ideas Defining','a Century') if west else ('Lives That','Defied Tyranny')
    for i,s in enumerate(lines):
        print_word(icon,s,(53,643+i*80,len(s)*30,55),ivory)
    print_word(icon,'LIBRARY & ARCHIVES',(55,992,336,26),ivory)
    p.palette('title',icon,metal)
    for i,item in enumerate(history if west else freedom):
        p.palette('story%d'%i,caption(item,plum if west else teal),metal)
    if west:
        poster_captions(p)
        for id,name in [('wheat','food1917'),('ration','meatless')]+[
                ('view%d'%i,'HABS-CA-2172-%d'%i) for i in (1,20,22)]:
            print_map(p,id,name)
        for key,a,b,bg,fg in [('dissent','DISSIDENT','LISTENER',ink,(214,74,50)),
                              ('news','COLD WAR','RADIO',blue,ivory),
                              ('relay','RADIO','LIBERTY',ink,ivory)]:
            im = Image.new('RGB',(300,216),bg)
            for i,s in enumerate([a,b]):
                print_word(im,s,(13,12+99*i,274,88),fg)
            p.palette(key,im,metal)
    else:
        head = Image.new('RGB',(996,414),ivory)
        for i,(s,c,w) in enumerate([('Hoover Fellows',blue,893),
                                    ('Choosing',red,557),('Freedom',blue,545)]):
            print_word(head,s,((996-w)//2,23+i*127,w,109),c)
        p.palette('fellows',head,metal)
        p.palette('board',label('YOUR STORIES OF FREEDOM',837,67,blue,ivory),metal)
        p.palette('war',label('MANZANAR  /  1942',710,72,ivory,teal),metal)
        for i,(file,name,date,_) in enumerate(issues):
            print_map(p,'paper%d'%i,file)
            sign = Image.new('RGB',(637,241),ivory)
            print_word(sign,name,(27,32,min(581,len(name)*37),61),ink)
            print_word(sign,date,(29,139,len(date)*24,44),blue)
            p.palette('issue%d'%i,sign,metal)
        for i,(number,name,lines,_) in enumerate(lange):
            print_map(p,'lange%d'%i,'nara'+number)
            story = ('DOROTHEA LANGE',name,lines)
            p.palette('camp%d'%i,caption(story,teal),metal)
