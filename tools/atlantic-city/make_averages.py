#!/usr/bin/env python3
"""The averages: what the leading shares stood at on real days, for the price board (g9f_market.js).

Writes g_averages.js from the daily closes of the thirty-share industrial average (twenty shares
until 1 October 1928), as given by MeasuringWorth, "Daily Closing Value of the Dow Jones Average,
1885 to Present" (https://www.measuringworth.com/datasets/DJA/). The form there is asked for each
stretch of days (POST to result.php) and the answers are kept as HTML files:

  1927: 28 June to 6 September        1929: 28 August to 20 November       1932: 27 June to 6 September
  1987: 18 August to 28 October       2027: 16 January to 3 March 2026

The winter of early 2027 had not happened when this was made: its closes are those of the winter
before, as its weather is (make_almanac.py).

  python3 -I make_averages.py DIR      (every .html in DIR is read)

In the game nobody says whose average it is: they are "the averages". One slice is a hundredth of
the level, so on 20 August 1927 (185.80) it costs $1.86. Splits, dividends and brokers' fees are
left out.
"""
import pathlib, re, sys

SPAN = {'1927': ('1927', '06-28', '08-31'), '1929': ('1929', '08-28', '11-14'),
        '1932': ('1932', '06-27', '08-31'), '1987': ('1987', '08-18', '10-20'), 'now': ('2026', '01-16', '02-28')}


def main():
    rows = {}
    for f in sorted(pathlib.Path(sys.argv[1]).glob('*.html')):
        for m, d, y, v in re.findall(r'(\d+)/(\d+)/(\d{4})(?:\s|<[^>]+>|&nbsp;)*([\d,]+\.\d+)', f.read_text('utf-8', 'replace')):
            rows[y, '%02d-%02d' % (int(m), int(d))] = round(float(v.replace(',', '')) * 100)
    out = ['  // ---------- THE AVERAGES (made by make_averages.py from the recorded daily closes; do not edit) ----------',
           '  // each year: the days the Exchange was open, and what the averages closed at (hundredths of a point)', '  const AVERAGES={']
    for era, (y, a, b) in SPAN.items():
        days = sorted((md, v) for (yy, md), v in rows.items() if yy == y and a <= md <= b)
        if len(days) < 10:
            sys.exit('too few days for ' + era)
        out.append("    '%s':'%s'," % (era, ' '.join('%s:%d' % (md, v) for md, v in days)))
        print(era, len(days), days[0], days[-1])
    out[-1] = out[-1][:-1] + ' };'
    (pathlib.Path(__file__).resolve().parent / 'g_averages.js').write_text('\n'.join(out) + '\n', encoding='utf-8')


main()
