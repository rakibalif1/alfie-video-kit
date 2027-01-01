from lib import *
S = 'real_officer'
a = lambda r, t=None, **k: A(S, r, t, **k)
write(S, {
 'location': 'council_office', 'tod': 'day', 'crowd': 'none',
 'cast': [
  {'key': 'fake_officer', 'x': 150, 'held': 'clipboard'},
  {'key': 'alif', 'x': 450},
  {'key': 'council_officer', 'x': 780, 'flip': True, 'held': 'idcard'}],
 'camera': [
  {'at': a(0), 'shot': 'medium', 'on': 'council_officer', 'move': 'push'},
  {'at': a(0, 'Here is my ID'), 'shot': 'close', 'on': {'x': 760, 'y': 300, 'z': 3.2}, 'move': 'push'},
  {'at': a(0, 'Pay on'), 'shot': 'wide', 'on': 'alif', 'move': 'pan'},
  {'at': a(1), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(1, '£65'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(2), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(3, 'Fakes are real'), 'shot': 'close', 'on': 'fake_officer', 'move': 'cut'},
  {'at': a(3, 'Brighton'), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(4), 'shot': 'wide', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'red flag'), 'shot': 'close', 'on': 'alif', 'move': 'push'}],
 'acts': [
  {'at': a(0, 'written notice'), 'who': 'council_officer', 'gesture': 'present'},
  {'at': a(0), 'who': 'fake_officer', 'expr': 'worried', 'dur': 3.0},
  {'at': a(1, 'Check yours'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(2, 'Give it'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(3, 'Fakes'), 'who': 'alif', 'expr': 'worried', 'dur': 2.0}],
 'beats': [
  {'at': a(0, 'Here is my ID'), 'type': 'card', 'x': 150, 'y': 90, 'w': 250, 'size': 18, 'text': 'FAKE: cash, now, no paper', 'color': '#ffd9d4', 'mark': 'cross', 'until': a(1)},
  {'at': a(0, 'written notice'), 'type': 'card', 'x': 790, 'y': 90, 'w': 250, 'size': 18, 'text': 'REAL: ID, paper, 14 days', 'mark': 'tick', 'markAt': a(0, 'written notice'), 'until': a(1)},
  {'at': a(1, '£65'), 'type': 'number', 'x': 780, 'y': 100, 'prefix': '£', 'from': 0, 'to': 500, 'size': 62, 'label': 'England: £65 to £500, set by each council', 'until': a(2)},
  {'at': a(1, 'Check yours'), 'type': 'tag', 'x': 780, 'y': 190, 'text': '[CHECK]', 'color': '#ffd9d4', 'until': a(2)},
  {'at': a(2, 'refusing'), 'type': 'stamp', 'x': 780, 'y': 110, 'text': 'GIVE YOUR NAME', 'color': '#2f8f55', 'size': 28, 'until': a(3)},
  {'at': a(3, 'Brighton'), 'type': 'tag', 'x': 780, 'y': 110, 'text': 'Brighton + Bridgend: warnings', 'until': a(4)},
  {'at': a(4, 'Rushed'), 'type': 'card', 'x': 790, 'y': 85, 'w': 320, 'size': 20, 'text': 'Police 101', 'sub': 'Report Fraud 0300 123 2040', 'until': 'end'},
  {'at': a(4, 'red flag'), 'type': 'stamp', 'x': 160, 'y': 110, 'text': 'RED FLAG', 'color': '#c4574f', 'until': 'end'}]})
