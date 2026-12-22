"""Builds the one "Dress Code" font family: nine text fonts and a code font in a single family, in three weights.

An app setting can only name one font, so all of them share that name. The size of the text picks which one is drawn:
the look asks for 15.1, 15.2 ... 15.9 points, a difference nobody sees, and the font's optical size axis turns that into
a different set of letters. At any other size, such as a code block's, the code font is drawn. Geist Mono is that font, so the look asks for a plain 16.

Run: uv run --with fonttools python tools/build-fonts.py <folder with the source fonts> <output folder> [family name] [own regular.ttf] [own bold.ttf]
The last two add a font of your own, asked for at 14.9 points. Such a build is for your computer alone unless the font's licence says otherwise.
Every source is under the SIL Open Font License 1.1, which asks a changed copy to drop the reserved name and keep the licence.
"""
import shutil
import sys
from io import BytesIO
from pathlib import Path

from fontTools import subset
from fontTools.merge import Merger
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
from fontTools.ttLib.tables._f_v_a_r import Axis
from fontTools.varLib import instancer
from fontTools.varLib.featureVars import addFeatureVariations

src, out = Path(sys.argv[1]), Path(sys.argv[2])
FAMILY = sys.argv[3] if len(sys.argv) > 3 else 'Dress Code'
OWN = [Path(p).expanduser() for p in sys.argv[4:6]]
WEIGHTS = {'Regular': 400, 'SemiBold': 600, 'Bold': 700}
# The first is the code font. The order of the rest is the order of the sizes, so never reorder them, only add.
FONTS = [
    ('geist-mono', 'geistmono', {}),
    ('mona-sans-expanded', 'monasans-expanded', None),
    ('inter', 'inter', {'opsz': 14}),
    ('geist', 'geist', {}),
    ('figtree', 'figtree', {}),
    ('hanken-grotesk', 'hankengrotesk', {}),
    ('instrument-sans', 'instrumentsans', {'wdth': 100}),
    ('lexend', 'lexend', {}),
    ('atkinson-hyperlegible-next', 'atkinsonhyperlegiblenext', {}),
    ('jetbrains-mono', 'jetbrainsmono', {}),
]
# Body text and headings; mod/hooks/fonts.ts asks for the same sizes.
SIZES, STEP, LOW, HIGH = (15, 18), .1, 6, 72
UNICODES = [*range(0x20, 0x7F), *range(0xA0, 0x180), 0x18F, 0x192, 0x1A0, 0x1A1, 0x1AF, 0x1B0, *range(0x1CD, 0x1DD), 0x218, 0x219, 0x21A, 0x21B,
            0x259, *range(0x2C6, 0x2DE), *range(0x300, 0x305), 0x306, 0x307, 0x308, 0x30A, 0x30B, 0x30C, 0x323, 0x327, 0x328, *range(0x1E00, 0x1F00),
            *range(0x2010, 0x2040), 0x2044, *range(0x2070, 0x208F), *range(0x20A0, 0x20C1), 0x2116, 0x2122, 0x2126, *range(0x2150, 0x215F),
            *range(0x2190, 0x219A), 0x2202, 0x2206, 0x220F, 0x2211, 0x2212, 0x2215, 0x2219, 0x221A, 0x221E, 0x222B, 0x2248, 0x2260, 0x2264, 0x2265, 0x25CA, 0x25CF, 0x2713]
MARKS = [0x300, 0x301, 0x302, 0x303, 0x304, 0x308, 0x30C, 0x323]
NO_ANCHORS = {'own', 'figtree', 'instrument-sans', 'atkinson-hyperlegible-next'}
PRIVATE = 0xF0000


def cmap_table(form, platform, encoding, letters):
    table = CmapSubtable.newSubtable(form)
    table.platformID, table.platEncID, table.language, table.cmap = platform, encoding, 0, letters
    return table


def to_quadratic(font):
    glyphs, order = font.getGlyphSet(), font.getGlyphOrder()
    glyf, loca = newTable('glyf'), newTable('loca')
    glyf.glyphs, glyf.glyphOrder = {}, order
    for name in order:
        pen = TTGlyphPen(None)
        glyphs[name].draw(Cu2QuPen(pen, 1, reverse_direction=True))
        glyf.glyphs[name] = pen.glyph()
    font['loca'], font['glyf'] = loca, glyf
    del font['CFF ']
    maxp = font['maxp'] = newTable('maxp')
    maxp.tableVersion = 0x00010000
    for key in ('maxZones', 'maxTwilightPoints', 'maxStorage', 'maxFunctionDefs', 'maxInstructionDefs', 'maxStackElements', 'maxSizeOfInstructions', 'maxComponentElements', 'maxPoints', 'maxContours', 'maxCompositePoints', 'maxCompositeContours', 'maxComponentDepth'):
        setattr(maxp, key, 1 if key == 'maxZones' else 0)
    maxp.numGlyphs = len(order)
    font['post'].formatType = 2.0
    font['post'].extraNames, font['post'].mapping = [], {}
    font.sfntVersion = '\x00\x01\x00\x00'


def load(folder, pins, style, weight):
    if pins is None:
        font = TTFont(next((src / folder).glob(f'*-{style}.*')))
        to_quadratic(font)
    else:
        font = TTFont(next((src / folder).glob('*.ttf')))
        axes = {a.axisTag: a.defaultValue for a in font['fvar'].axes}
        font = instancer.instantiateVariableFont(font, {**axes, **pins, 'wght': weight})
    return trim(font)


def trim(font):
    options = subset.Options(layout_features=['kern', 'mark', 'mkmk', 'ccmp', 'locl'], hinting=False, notdef_outline=True, glyph_names=True)
    options.drop_tables += ['STAT', 'DSIG', 'MVAR', 'HVAR', 'avar', 'gasp', 'prep', 'fpgm', 'cvt ', 'meta', 'VDMX', 'hdmx', 'LTSH']
    worker = subset.Subsetter(options)
    worker.populate(unicodes=UNICODES)
    worker.subset(font)
    if 'GDEF' in font and getattr(font['GDEF'].table, 'VarStore', None) is not None:
        font['GDEF'].table.VarStore = None
        font['GDEF'].table.Version = 0x00010002
    if font['head'].unitsPerEm != 1000:
        scale_upem(font, 1000)
    return font


def build(style, weight):
    parts, maps = [], []
    loaded = [load(folder, pins, style, weight) for _, folder, pins in FONTS]
    if OWN:
        loaded.append(trim(TTFont(OWN[0] if style == 'Regular' else OWN[-1])))
    for i, font in enumerate(loaded):
        cmap = dict(font.getBestCmap())
        maps.append(cmap)
        # Each set gets its own private codes, so the merge keeps every letter of every font apart.
        font['cmap'].tables = [cmap_table(12, 3, 10, {PRIVATE + i * 0x2000 + n: g for n, (u, g) in enumerate(sorted(cmap.items()))})]
        path = out / f'.part-{style}-{i}.ttf'
        font.save(path)
        parts.append(path)
    font = Merger().merge([str(p) for p in parts])
    merged = font.getBestCmap()
    sets = [{u: merged[PRIVATE + i * 0x2000 + n] for n, (u, _) in enumerate(sorted(cmap.items()))} for i, cmap in enumerate(maps)]
    spare = sets[2]  # Inter has the widest reach, so it fills any gap in the others.
    # Three of the fonts don't know where an accent goes on a dotted letter (Yoruba ọ̀, ẹ́). A copy moved back over the letter does it.
    glyphs, moved = font.getGlyphSet(), {}
    for u in MARKS:
        shape = font['glyf'][spare[u]]
        pen = TTGlyphPen(glyphs)
        back = round(-285 - (shape.xMin + shape.xMax) / 2)
        glyphs[spare[u]].draw(TransformPen(pen, (1, 0, 0, 1, back, 0)))
        moved[u] = f'{spare[u]}.back'
        font['glyf'][moved[u]] = pen.glyph()
        font['hmtx'][moved[u]] = (0, shape.xMin + back)
    font.setGlyphOrder(font['glyf'].glyphOrder)
    base = {**spare, **sets[0]}
    font['cmap'].tables = [cmap_table(4, 0, 3, dict(base)), cmap_table(4, 3, 1, dict(base))]
    fvar = font['fvar'] = newTable('fvar')
    axis = Axis()
    axis.axisTag, axis.minValue, axis.defaultValue, axis.maxValue, axis.axisNameID = 'opsz', LOW, LOW, HIGH, 256
    fvar.axes = [axis]
    font['name'] = newTable('name')
    font['name'].names = []
    basic = style in ('Regular', 'Bold')
    texts = {0: 'Built from fonts under the SIL Open Font License 1.1. The full list and every copyright line are in fonts/LICENCES.txt.',
             1: FAMILY if basic else f'{FAMILY} {style}', 2: style if basic else 'Regular', 3: f'{FAMILY} {style} 1', 4: f'{FAMILY} {style}', 5: 'Version 1.000',
             6: f'{FAMILY.replace(" ", "")}-{style}', 13: 'This font is licensed under the SIL Open Font License, Version 1.1.', 14: 'https://openfontlicense.org', 16: FAMILY, 17: style, 256: 'Optical Size'}
    for i, text in texts.items():
        font['name'].setName(text, i, 3, 1, 0x409)
        font['name'].setName(text, i, 1, 0, 0)
    norm = lambda v: (v - LOW) / (HIGH - LOW)
    rules = []
    for k in [*range(1, len(FONTS)), *([-1] if OWN else [])]:
        name = 'own' if k < 0 else FONTS[k][0]
        fill = sets[0] if name.endswith('-mono') else spare
        swap = {g: {**fill, **sets[k], **(moved if name in NO_ANCHORS else {})}.get(u, g) for u, g in base.items()}
        windows = [{'opsz': (norm(size + (k - .49) * STEP), norm(size + (k + .49) * STEP))} for size in SIZES]
        rules.append((windows, {a: b for a, b in swap.items() if a != b}))
    addFeatureVariations(font, rules, featureTag='rvrn')
    os2, hhea = font['OS/2'], font['hhea']
    os2.usWeightClass, os2.usWidthClass, os2.fsType = weight, 5, 0
    os2.fsSelection = 0x80 | (0x20 if style == 'Bold' else 0x40)
    font['head'].macStyle = 1 if style == 'Bold' else 0
    hhea.ascent = os2.sTypoAscender = os2.usWinAscent = 960
    hhea.descent = os2.sTypoDescender = -260
    os2.usWinDescent = 260
    hhea.lineGap = os2.sTypoLineGap = 0
    os2.panose.bProportion = 0
    font['post'].isFixedPitch = 0
    font['post'].formatType = 3.0
    for p in parts:
        p.unlink()
    font.save(out / f'{FAMILY.replace(" ", "")}-{style}.ttf')
    print(style, len(font.getGlyphOrder()), 'letters', (out / f'{FAMILY.replace(" ", "")}-{style}.ttf').stat().st_size // 1024, 'KB')


out.mkdir(parents=True, exist_ok=True)
for style, weight in WEIGHTS.items():
    build(style, weight)
(out / 'LICENCES.txt').write_text('\n\n'.join(f'==== {name} ====\n\n{(src / folder / "OFL.txt").read_text().strip()}' for name, folder, _ in FONTS) + '\n')
