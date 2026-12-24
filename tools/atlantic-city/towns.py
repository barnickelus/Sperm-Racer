"""New Jersey towns, said the way they are said there.

The voice maker reads a name as it is spelled, and is wrong for most of these
("PAR-uh-mus", "KEER-nee", "FORKT river"). The steward gave the list on
2026-12-24 (a sheet called "Say It Like a Local"); the sounds are his list,
written in the letters the voice maker reads. make-voices.py puts them in, in
every accent. Greenwich is the town in New Jersey; the one in Connecticut is
said as the voice maker says it, "GREN-itch".
"""
import re

TOWNS = {
    'Absecon': 'æbsˈiːkən', 'Allamuchy': 'ˈæləmˌuːtʃi', 'Barnegat': 'bˈɑːɹnəɡɪt', 'Bogota': 'bəɡˈoʊɾə', 'Boonton': 'bˈuːʔən', 'Buena': 'bjˈuːnə',
    'Cinnaminson': 'sˌɪnəmˈɪnsən', 'Forked River': 'fˈɔːɹkɪd ɹˈɪvɚ', 'Gloucester': 'ɡlˈɔːstɚ', 'Greenwich': 'ɡɹˈiːnwɪtʃ', 'Hackensack': 'hˈækənsˌæk',
    'Haddonfield': 'hˈædənfˌiːld', 'Haworth': 'hˈɔːwɚθ', 'Hoboken': 'hˈoʊboʊkən', 'Holmdel': 'hˈoʊmdɛl', 'Iselin': 'ˈɪzlɪn', 'Keansburg': 'kˈiːnzbɚɡ', 'Kearny': 'kˈɑːɹni',
    'Keasbey': 'kˈeɪzbi', 'Manalapan': 'mənˈæləpɪn', 'Mantoloking': 'mˈæntəlˌoʊkɪŋ', 'Mantua': 'mˈæntʃuːə', 'Mauricetown': 'mˈɔːɹɪstˌaʊn', 'Metuchen': 'mətˈʌtʃɪn',
    'Monmouth': 'mˈɑːnməθ', 'Moonachie': 'muːnˈɑːki', 'Mount Ephraim': 'mˌaʊnt ˈiːfɹəm', 'Newark': 'nˈɔːɹk', 'Paramus': 'pəɹˈæməs', 'Pequannock': 'pəkwˈɑːnɪk',
    'Piscataway': 'pɪskˈæɾəwˌeɪ', 'Rahway': 'ɹˈɔːweɪ', 'Raritan': 'ɹˈɛɹɪtən', 'Sayreville': 'sˈeɪɚvˌɪl', 'Secaucus': 'sˈiːkɔːkəs', 'Somerville': 'sˈʌmɚvˌɪl',
    'Succasunna': 'sˈʌkəsˌʌnə', 'Tenafly': 'tˈɛnəflˌaɪ', 'Toms River': 'tˈɑːmz ɹˈɪvɚ', 'Totowa': 'tˈoʊɾəwə', 'Vineland': 'vˈaɪnlənd', 'Wanaque': 'wˈɑːnəkjˌuː',
    'Weehawken': 'wˈiːhɔːkən', 'Whippany': 'wˈɪpəni'}
_there = re.compile(r'\b(' + '|'.join(sorted(TOWNS, key=len, reverse=True)) + r')\b(?!,? Conn)')


def local(tokenizer, text, ph, lang='en-us'):
    """The sounds of a line, with every town in it said the way it is said there."""
    for name in dict.fromkeys(_there.findall(text)):
        read = tokenizer.phonemize(name, lang).strip().replace('ˈ', '').replace('ˌ', '')
        found, n = re.subn('[ˈˌ]?'.join([''] + [re.escape(c) for c in read]), TOWNS[name], ph)
        if not n:
            raise ValueError('"%s" is read some other way in "%s": %s' % (name, text, ph))
        ph = found
    return ph
