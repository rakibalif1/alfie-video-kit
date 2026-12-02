from lib import *
S = 'recap'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 N,1 One,2 Two,3 Three,4 Four,5 rules change,6 S,7 N next
write(S, {
 'location': 'campus_quad', 'tod': 'golden', 'crowd': 'light',
 'cast': [{'key': 'sam', 'x': 330, 'pose': 'sit', 'held': 'letter', 'rest': 'hold'}, {'key': 'alif', 'x': 600, 'pose': 'sit'}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'crane'},
  {'at': a(0, 'certificate'), 'shot': 'close', 'on': {'x': 330, 'y': 330, 'z': 3}, 'move': 'push'},
  {'at': a(0, 'Sid is blocked'), 'shot': 'medium', 'on': 'sam', 'move': 'cut'},
  {'at': a(1, 'Four moves'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(2, 'Two'), 'shot': 'single', 'on': 'alif', 'move': 'push'},
  {'at': a(3, 'Three'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'Four'), 'shot': 'single', 'on': 'alif', 'move': 'push'},
  {'at': a(5, 'Rules change'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(6), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(7), 'shot': 'wide', 'on': 'sam', 'move': 'pull'}],
 'acts': [
  {'at': a(1, 'Four moves'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(3, 'Three'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(5, 'Rules change'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(6, 'electricity meter'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0}],
 'beats': [
  {'at': a(1, 'Four moves'), 'type': 'list', 'style': 'stack', 'x': 780, 'y': 150, 'size': 17, 'w': 400, 'items': [
    {'text': '1. Council tax: certificate, apply', 'mark': 'tick', 'at': a(1, 'get the certificate')},
    {'text': '2. Hi-vis: ID, paper, no cash', 'mark': 'tick', 'at': a(2, 'Hi-vis')},
    {'text': '3. Collector: door shut, writing, free advice', 'mark': 'tick', 'at': a(3, 'door shut')},
    {'text': '4. Benefit agent: no fee, report it', 'mark': 'tick', 'at': a(4, 'no fee')}], 'until': a(5, 'Rules change')},
  {'at': a(5, 'Rules change'), 'type': 'card', 'x': 780, 'y': 100, 'w': 380, 'size': 20, 'text': 'Rules change: check GOV.UK, your council, your university', 'until': a(7)},
  {'at': a(5, 'GOV.UK'), 'type': 'tag', 'x': 780, 'y': 200, 'text': '[CHECK]', 'color': '#ffd9d4', 'until': a(7)},
  {'at': a(6, 'electricity meter'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Final boss: the electricity meter', 'until': a(7)},
  {'at': a(7, 'Next time'), 'type': 'banner', 'x': 480, 'y': 80, 'text': 'Next: student work hours + finding a career job', 'until': 'end'}]})
