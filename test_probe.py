import unittest
from probe import check

SAMPLE = 'Consultation des résultats<table><tr><td>Cheval / Poney Titulaire: X</td><td>Cavalier: Y</td><td>Pts 0,00 Tps 72,04 sec</td></tr></table>'


class Check(unittest.TestCase):
    def test_row(self):
        self.assertEqual(check(SAMPLE, 1), ('ok', 1, 1, 1))

    def test_partial(self):
        self.assertNotEqual(check(SAMPLE, 30)[0], 'ok')

    def test_block(self):
        self.assertEqual(check('Just a moment...', 1)[0], 'access check')

    def test_login(self):
        self.assertNotEqual(check('Connexion', 1)[0], 'ok')
