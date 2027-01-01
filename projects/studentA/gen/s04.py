from lib import *
S = 'trap2_hivis'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 N,1 F,2 S,3 A id,4 A fines,5 A notice,6 S sly
write(S, {
 'location': 'high_street', 'tod': 'day', 'crowd': 'light',
 'cast': [
  {'key': 'sam', 'x': 320},
  {'key': 'fake_officer', 'x': 640, 'flip': True, 'enter': {'from': 'right', 'at': a(0, 'hi-vis')}},
  {'key': 'alif', 'x': 520, 'enter': {'from': 'left', 'at': a(3, 'Stop')}}],
 'camera': [
  {'at': a(0), 'shot': 'close', 'on': {'x': 640, 'y': 330, 'z': 3.2}, 'move': 'cut'},
  {'at': a(1, 'Littering'), 'shot': 'close', 'on': 'fake_officer', 'move': 'push'},
  {'at': a(1, 'One hundred'), 'shot': 'close', 'on': {'x': 640, 'y': 300, 'z': 3.6}, 'move': 'push'},
  {'at': a(1, 'right now'), 'shot': 'medium', 'on': 'sam', 'move': 'pan'},
  {'at': a(2), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'Stop'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(3, 'photo ID'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(4, 'In England'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'police community'), 'shot': 'medium', 'on': 'alif', 'move': 'pull'},
  {'at': a(5, 'written notice'), 'shot': 'close', 'on': {'x': 560, 'y': 300, 'z': 3}, 'move': 'cut'},
  {'at': a(5, 'Nobody needs'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(6), 'shot': 'wide', 'on': 'sam', 'move': 'pull'}],
 'acts': [
  {'at': a(1, 'Littering'), 'who': 'fake_officer', 'gesture': 'point'},
  {'at': a(2, 'crisp'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(3, 'Stop'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(6, 'deposit'), 'who': 'sam', 'expr': 'sly', 'dur': 2.0}],
 'beats': [
  {'at': a(0, 'Trap two'), 'type': 'card', 'x': 480, 'y': 80, 'text': 'TRAP 2: THE HI-VIS', 'w': 360, 'shake': True, 'until': a(1, 'Littering')},
  {'at': a(0, 'hi-vis'), 'type': 'tag', 'x': 790, 'y': 150, 'text': 'Hi-vis is a vest, not a legal power.', 'until': a(1, 'Littering')},
  {'at': a(1, 'One hundred'), 'type': 'number', 'x': 790, 'y': 90, 'prefix': '£', 'from': 0, 'to': 100, 'size': 70, 'until': a(2)},
  {'at': a(2, 'One crisp'), 'type': 'tag', 'x': 160, 'y': 100, 'text': 'Evidence: 1 crisp packet', 'until': a(3, 'Stop')},
  {'at': a(3, 'photo ID'), 'type': 'list', 'x': 790, 'y': 110, 'size': 18, 'w': 330, 'title': 'ASK FOR', 'items': [
    {'text': '1. Photo ID', 'mark': 'tick', 'at': a(3, 'photo ID')}, {'text': '2. Name of council or company', 'mark': 'tick', 'at': a(3, 'name of the council')},
    {'text': '3. Written notice', 'mark': 'tick', 'at': a(5, 'written notice')}, {'text': '4. No cash', 'mark': 'cross', 'at': a(5, 'cash')}], 'until': a(6)},
  {'at': a(5, 'cash'), 'type': 'stamp', 'x': 150, 'y': 110, 'text': '£100 CASH?', 'color': '#c4574f', 'until': a(6)},
  {'at': a(5, 'Nobody needs'), 'type': 'cross', 'x': 330, 'y': 110, 'size': 60, 'until': a(6)}]})
