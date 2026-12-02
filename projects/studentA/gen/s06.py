from lib import *
S = 'sorry_myth'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 S mate,1 A many,2 A best plan,3 N,4 A YOUR MOVE
write(S, {
 'location': 'park', 'tod': 'day', 'crowd': 'light', 'gags': ['squirrel', 'crisp_packet', 'duck'],
 'cast': [{'key': 'sam', 'x': 330}, {'key': 'alif', 'x': 640, 'rest': 'crossed'}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(0, 'say sorry'), 'shot': 'close', 'on': 'sam', 'move': 'push'},
  {'at': a(0, 'never be fined'), 'shot': 'medium', 'on': 'sam', 'move': 'cut'},
  {'at': a(1), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(1, 'discretion'), 'shot': 'medium', 'on': 'alif', 'move': 'push'},
  {'at': a(1, 'not a legal guarantee'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(2), 'shot': 'close', 'on': 'alif', 'move': 'cut'},
  {'at': a(3), 'shot': 'wide', 'on': 'sam', 'move': 'pan'},
  {'at': a(4, 'YOUR MOVE'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'}],
 'acts': [
  {'at': a(0, 'say sorry'), 'who': 'sam', 'gesture': 'big'},
  {'at': a(0, 'pick it up'), 'who': 'sam', 'gesture': 'present'},
  {'at': a(1), 'who': 'alif', 'expr': 'neutral', 'dur': 2.0},
  {'at': a(2, 'Best plan'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(3, 'dignity'), 'who': 'sam', 'expr': 'sad', 'dur': 2.0},
  {'at': a(4, 'YOUR MOVE'), 'who': 'alif', 'gesture': 'present'}],
 'beats': [
  {'at': a(0, 'say sorry'), 'type': 'card', 'x': 770, 'y': 90, 'w': 360, 'size': 20, 'text': 'SAY SORRY, PICK IT UP = NEVER FINED?', 'shake': True, 'until': a(1, 'Many people')},
  {'at': a(0, 'never be fined'), 'type': 'stamp', 'x': 780, 'y': 175, 'text': 'MYTH?', 'color': '#c4574f', 'rot': -12, 'until': a(1, 'Many people')},
  {'at': a(1, 'warning'), 'type': 'card', 'x': 770, 'y': 90, 'w': 360, 'size': 22, 'text': 'MAYBE A WARNING. NOT A GUARANTEE.', 'until': a(2)},
  {'at': a(1, 'dropping it'), 'type': 'tag', 'x': 160, 'y': 110, 'text': 'The offence: dropping it + leaving it', 'until': a(2)},
  {'at': a(2, 'Do not drop it'), 'type': 'card', 'x': 770, 'y': 90, 'w': 260, 'text': 'Bins are free.', 'until': a(3)},
  {'at': a(3, 'crisp packet'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'RIP crisp packet. Recycled.', 'until': a(4)},
  {'at': a(4, 'YOUR MOVE'), 'type': 'list', 'x': 770, 'y': 130, 'size': 16, 'w': 400, 'title': 'YOUR MOVE', 'items': [
    {'text': '1. Ask for photo ID + council name.', 'mark': 'tick', 'at': a(4, 'One')}, {'text': '2. Written notice only. No cash.', 'mark': 'tick', 'at': a(4, 'Two')},
    {'text': '3. Ring 101. Paid? Bank, then Report Fraud.', 'mark': 'tick', 'at': a(4, 'Three')}], 'until': 'end'}]})
