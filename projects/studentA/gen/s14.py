from lib import *
S = 'kit_part2'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 A TV,1 S panic,2 A on-demand,3 A hardship,4 A aldi,5 S rice
write(S, {
 'location': 'supermarket', 'tod': 'day', 'crowd': 'light', 'gags': ['onion_trolley', 'reduced_sticker', 'wet_floor'],
 'cast': [{'key': 'sam', 'x': 360, 'held': 'letter', 'rest': 'hold'}, {'key': 'alif', 'x': 620}],
 'camera': [
  {'at': a(0), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(0, '£180'), 'shot': 'close', 'on': {'x': 360, 'y': 330, 'z': 3.4}, 'move': 'push'},
  {'at': a(0, 'live TV'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(0, '£1,000'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.4}, 'move': 'push'},
  {'at': a(1), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(2), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(3, 'Six'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(3, '£1,000'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.4}, 'move': 'push'},
  {'at': a(3, 'textbooks'), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(4, 'Seven'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, '£154.34'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.2}, 'move': 'push'},
  {'at': a(4, 'About £27'), 'shot': 'medium', 'on': 'alif', 'move': 'pull'},
  {'at': a(5), 'shot': 'wide', 'on': 'sam', 'move': 'pull'}],
 'acts': [
  {'at': a(0, 'Five'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(1, 'YouTube'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(2, 'Check the official'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(3, 'Six'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(4, 'Seven'), 'who': 'alif', 'gesture': 'big'},
  {'at': a(5, 'fewer tears'), 'who': 'sam', 'expr': 'happy', 'dur': 2.0}],
 'beats': [
  {'at': a(0, 'Five'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 20, 'text': '5. TV licence', 'sub': '£180', 'until': a(1)},
  {'at': a(0, '£180'), 'type': 'number', 'x': 160, 'y': 100, 'prefix': '£', 'from': 0, 'to': 180, 'size': 70, 'label': 'a year', 'until': a(1)},
  {'at': a(0, 'fine'), 'type': 'stamp', 'x': 790, 'y': 190, 'text': 'FINE UP TO £1,000', 'size': 24, 'color': '#c4574f', 'until': a(1)},
  {'at': a(1, 'YouTube'), 'type': 'tag', 'x': 160, 'y': 100, 'text': 'Summons energy', 'until': a(2)},
  {'at': a(2, 'On-demand'), 'type': 'tag', 'x': 790, 'y': 110, 'text': 'On-demand only: outside the rule (check) [CHECK]', 'until': a(3)},
  {'at': a(3, 'Six'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 20, 'text': '6. Hardship funds', 'sub': 'ask student advice', 'until': a(4)},
  {'at': a(3, 'textbooks'), 'type': 'tag', 'x': 160, 'y': 110, 'text': 'Do not sell the textbooks', 'until': a(4)},
  {'at': a(4, 'Seven'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 20, 'text': '7. Aldi or Lidl', 'until': 'end'},
  {'at': a(4, 'Aldi was'), 'type': 'card', 'x': 790, 'y': 170, 'w': 330, 'size': 15, 'text': 'Aldi £154.34 vs Tesco Clubcard £181.77 (Which?, Oct 2026) [CHECK]', 'until': 'end'},
  {'at': a(4, 'About £27'), 'type': 'stamp', 'x': 160, 'y': 110, 'text': '-£27', 'size': 44, 'color': '#2f8f55', 'until': 'end'},
  {'at': a(5, 'fewer tears'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Same rice. Fewer tears.', 'until': 'end'}]})
