from lib import *
S = 'hook_door'
a = lambda r, t=None, **k: A(S, r, t, **k)
write(S, {
 'location': 'post_box_doorstep', 'tod': 'day', 'crowd': 'none', 'gags': ['letterbox_pigeon', 'doormat', 'cat_window'],
 'cast': [
  {'key': 'sam', 'x': 300, 'held': 'letter', 'rest': 'hold'},
  {'key': 'fake_officer', 'x': 640, 'flip': True, 'enter': {'from': 'right', 'at': a(2, 'dropped')}, 'moves': [{'at': a(3, 'Good'), 'x': 1150}]},
  {'key': 'debt_collector', 'x': 690, 'flip': True, 'enter': {'from': 'right', 'at': a(3, 'Good')}},
  {'key': 'alif', 'x': 600, 'enter': {'from': 'left', 'at': a(5, 'Stop')}, 'moves': [{'at': a(5, 'Stop'), 'x': 520}]}],
 'extras': [{'kind': 'walker', 'look': 'student_a', 'lane': 'far', 'from': -60, 'to': 1000, 'at': 1.0}],
 'camera': [
  {'at': a(0), 'shot': 'close', 'on': {'x': 300, 'y': 330, 'z': 3}, 'move': 'cut'},
  {'at': a(0, 'Sam opens'), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(0, 'A council tax letter'), 'shot': 'close', 'on': {'x': 300, 'y': 320, 'z': 3.2}, 'move': 'push'},
  {'at': a(1), 'shot': 'single', 'on': 'sam', 'move': 'cut'},
  {'at': a(2, 'dropped'), 'shot': 'close', 'on': 'fake_officer', 'move': 'cut'},
  {'at': a(2, 'One hundred'), 'shot': 'close', 'on': {'x': 640, 'y': 300, 'z': 3.4}, 'move': 'push'},
  {'at': a(3, 'Good morning'), 'shot': 'close', 'on': 'debt_collector', 'move': 'pan'},
  {'at': a(4), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(5), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(5, 'Do not pay'), 'shot': 'close', 'on': {'x': 560, 'y': 300, 'z': 3.4}, 'move': 'push'},
  {'at': a(5, 'By the end'), 'shot': 'medium', 'on': 'alif', 'move': 'static'}],
 'acts': [
  {'at': a(0, 'letter'), 'who': 'sam', 'expr': 'worried', 'dur': 1.5},
  {'at': a(1, 'Universal'), 'who': 'sam', 'expr': 'worried', 'dur': 1.5},
  {'at': a(2, 'crisp'), 'who': 'fake_officer', 'gesture': 'point'},
  {'at': a(4, 'eight'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(5, 'Stop'), 'who': 'alif', 'gesture': 'present'}],
 'beats': [
  {'at': a(0, 'council tax'), 'type': 'stamp', 'x': 130, 'y': 120, 'text': 'COUNCIL TAX', 'color': '#c4574f', 'until': a(1, 'Pay')},
  {'at': a(1, 'Pay'), 'type': 'chat', 'x': 790, 'y': 150, 'items': [{'from': 'sid', 'name': 'Sid', 'text': 'Pay me today. I will get you Universal Credit.', 'at': a(1, 'Pay')}], 'until': a(2, 'One hundred')},
  {'at': a(2, 'crisp packet'), 'type': 'tag', 'x': 790, 'y': 190, 'text': 'Crisp Enforcement Unit (not a real unit)', 'until': a(3, 'Good')},
  {'at': a(2, 'One hundred'), 'type': 'number', 'x': 800, 'y': 90, 'prefix': '£', 'from': 0, 'to': 100, 'size': 64, 'until': a(3, 'Good')},
  {'at': a(3, 'Good morning'), 'type': 'tag', 'x': 790, 'y': 190, 'text': 'Very polite. Very there.', 'until': a(4, 'eight')},
  {'at': a(4, 'eight'), 'type': 'banner', 'x': 480, 'y': 70, 'text': '8 A.M. !!', 'glow': True, 'until': a(5, 'Stop')},
  {'at': a(5, 'By the end'), 'type': 'card', 'x': 780, 'y': 90, 'text': '3 MONEY TRAPS', 'sub': 'and how to beat them', 'w': 330, 'shake': True, 'until': 'end'}]})
