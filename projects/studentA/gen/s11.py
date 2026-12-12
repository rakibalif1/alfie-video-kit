from lib import *
S = 'debt_court_visa'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 A two warnings, 1 A breathing, 2 S visa, 3 A NHS, 4 A leaving UK, 5 N ghosting, 6 A YOUR MOVE
write(S, {
 'location': 'post_box_doorstep', 'tod': 'day', 'crowd': 'none', 'gags': ['letterbox_pigeon', 'doormat', 'cat_window'],
 'cast': [
  {'key': 'sam', 'x': 330, 'rest': 'clasp'},
  {'key': 'alif', 'x': 620, 'held': 'letter', 'rest': 'hold'}],
 'camera': [
  {'at': a(0), 'shot': 'close', 'on': {'x': 480, 'y': 420, 'z': 3}, 'move': 'cut'},
  {'at': a(0, 'Two warnings'), 'shot': 'medium', 'on': 'alif', 'move': 'push'},
  {'at': a(0, 'court judgment'), 'shot': 'close', 'on': {'x': 620, 'y': 320, 'z': 3.2}, 'move': 'push'},
  {'at': a(1, 'Breathing Space'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(1, '60 days'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(2), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'Unpaid NHS'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'And leaving'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(5), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(6, 'YOUR MOVE'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'}],
 'acts': [
  {'at': a(0, 'Never ignore'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(0, 'Two warnings'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0},
  {'at': a(2, 'Will debt'), 'who': 'sam', 'gesture': 'headhold'},
  {'at': a(3, 'Unpaid NHS'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(5, 'Ghosting'), 'who': 'sam', 'expr': 'sly', 'dur': 1.6},
  {'at': a(6, 'YOUR MOVE'), 'who': 'alif', 'gesture': 'present'}],
 'beats': [
  {'at': a(0, 'Two warnings'), 'type': 'stamp', 'x': 160, 'y': 120, 'text': 'COURT', 'color': '#c4574f', 'size': 48, 'until': a(1)},
  {'at': a(0, 'Never ignore'), 'type': 'card', 'x': 770, 'y': 90, 'text': 'COURT LETTER = REPLY BY THE DEADLINE', 'sub': 'CCJ risk', 'subColor': '#c4574f', 'color': '#ffd9d4', 'w': 340, 'shake': True, 'until': a(1)},
  {'at': a(1, 'Breathing Space'), 'type': 'tag', 'x': 770, 'y': 100, 'text': 'Breathing Space: England and Wales. Ask an adviser if it applies to you. [CHECK]', 'until': a(2)},
  {'at': a(1, '60 days'), 'type': 'number', 'x': 160, 'y': 100, 'from': 0, 'to': 60, 'size': 70, 'suffix': ' days', 'until': a(2)},
  {'at': a(3, 'Unpaid NHS'), 'type': 'card', 'x': 770, 'y': 90, 'text': 'Unpaid NHS charges can hit a visa. Other debts: ask an adviser.', 'w': 340, 'size': 20, 'until': a(4)},
  {'at': a(3, 'two months'), 'type': 'stamp', 'x': 160, 'y': 140, 'text': 'VISA RISK', 'color': '#c4574f', 'until': a(4)},
  {'at': a(4, 'leaving the UK'), 'type': 'note', 'x': 770, 'y': 100, 'text': 'Debt has a passport too.', 'until': a(5)},
  {'at': a(5, 'Ghosting'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Ghosting works on people, not on debt.', 'until': a(6)},
  {'at': a(6, 'YOUR MOVE'), 'type': 'list', 'x': 770, 'y': 130, 'size': 17, 'w': 380, 'title': 'YOUR MOVE', 'items': [
    {'text': '1. Door shut, nothing signed, nothing paid.', 'mark': 'tick', 'at': a(6, 'Door shut')},
    {'text': '2. Writing only, proof, log.', 'mark': 'tick', 'at': a(6, 'Writing only')},
    {'text': '3. Free advice today. Answer court letters.', 'mark': 'tick', 'at': a(6, 'Free advice')}], 'until': 'end'}]})
