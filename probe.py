"""One public first page per event. No sign-in, persistent browser profile or database."""
import re
import subprocess
import tempfile
from html.parser import HTMLParser

EVENTS = {"202647024/7": 30, "202677026/4": 23, "202647028/1": 30}


class Rows(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.rows = []

    def handle_starttag(self, tag, attrs):
        if tag == 'tr':
            self.stack.append([])

    def handle_data(self, data):
        for row in self.stack:
            row.append(data)

    def handle_endtag(self, tag):
        if tag == 'tr' and self.stack:
            text = ' '.join(' '.join(self.stack.pop()).split())
            if re.search(r'Cavalier\s*:', text) and 'Cheval / Poney' in text:
                self.rows.append(text)


def check(html, expected):
    if re.search(r'challenge-platform|Just a moment\.\.\.|Performing security verification', html, re.I):
        return 'access check', 0, 0, 0
    table = Rows()
    table.feed(html)
    points, times = [sum(bool(re.search(label + r'\s*\d', row)) for row in table.rows)
                     for label in ('Pts', 'Tps')]
    n = len(table.rows)
    ok = n == expected and points > 0 and 'Consultation des résultats' in html
    return 'ok' if ok else 'unexpected page', n, points, times


def run():
    for event, expected in EVENTS.items():
        with tempfile.TemporaryDirectory() as profile:
            try:
                result = subprocess.run(
                    ['google-chrome', '--headless', '--disable-extensions',
                     '--user-data-dir=' + profile, '--dump-dom',
                     'https://ffecompet.ffe.com/concours/' + event + '/resultats'],
                    stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=45, check=True)
            except (OSError, subprocess.SubprocessError):
                print(event, 'browser error or timeout')
                return 1
            state, n, pts, times = check(result.stdout.decode('utf-8', 'replace'), expected)
            print(event, state, 'rows', n, 'with points', pts, 'with time', times)
            if state != 'ok':
                return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(run())
