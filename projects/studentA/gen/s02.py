from lib import *
S = 'trap1_rules'
a = lambda r, t=None, **k: A(S, r, t, **k)
write(S, {
 'location': 'lecture_hall', 'tod': 'day', 'crowd': 'light',
 'cast': [{'key': 'sam', 'x': 330, 'pose': 'sit'}, {'key': 'alif', 'x': 640}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'alif', 'move': 'pull'},
  {'at': a(1, 'Households'), 'shot': 'medium', 'on': 'alif', 'move': 'push'},
  {'at': a(2), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'If your course'), 'shot': 'close', 'on': {'x': 700, 'y': 150, 'z': 2.4}, 'move': 'push'},
  {'at': a(3, 'UKCISA'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'Student visa'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'apply'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(5), 'shot': 'close', 'on': 'sam', 'move': 'pan'},
  {'at': a(6), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(7), 'shot': 'wide', 'on': 'sam', 'move': 'pull'}],
 'acts': [
  {'at': a(1, 'Households'), 'who': 'sam', 'gesture': 'wave'},
  {'at': a(1, 'full-time'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(2, 'Even me'), 'who': 'sam', 'expr': 'surprised', 'dur': 1.5},
  {'at': a(4, 'apply'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(5, 'forgets'), 'who': 'sam', 'expr': 'sly', 'dur': 2.0},
  {'at': a(6, 'tell the council'), 'who': 'alif', 'gesture': 'explain'}],
 'beats': [
  {'at': a(0, 'Trap one'), 'type': 'card', 'x': 480, 'y': 80, 'text': 'TRAP 1: THE BILL', 'w': 360, 'shake': True, 'until': a(1, 'Households')},
  {'at': a(3, 'a year or more'), 'type': 'list', 'x': 790, 'y': 130, 'size': 19, 'w': 320, 'items': [
    {'text': 'Full-time', 'mark': 'tick', 'at': a(1, 'full-time')}, {'text': '1 year or more', 'mark': 'tick', 'at': a(3, 'a year or more')},
    {'text': '21 hours a week', 'mark': 'tick', 'at': a(3, '21 hours')}], 'until': a(4, 'Student visa')},
  {'at': a(3, 'third test'), 'type': 'card', 'x': 790, 'y': 255, 'size': 18, 'w': 300, 'text': '24 weeks a year (UKCISA)', 'until': a(4, 'Student visa')},
  {'at': a(4, 'must apply'), 'type': 'stamp', 'x': 780, 'y': 120, 'text': 'YOU MUST APPLY', 'color': '#c4574f', 'until': a(5)},
  {'at': a(4, 'Student visa'), 'type': 'cross', 'x': 150, 'y': 120, 'size': 50, 'until': a(5)},
  {'at': a(6, 'fine'), 'type': 'tag', 'x': 780, 'y': 120, 'text': 'Fine + repay. Ouch.', 'until': a(7)},
  {'at': a(7, 'never forgets'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Council tax: it will find you. [CHECK]', 'until': 'end'}]})
