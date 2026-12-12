from lib import *
S = 'trap3_knock'
a = lambda r, t=None, **k: A(S, r, t, **k)
write(S, {
 'location': 'post_box_doorstep', 'tod': 'day', 'crowd': 'none', 'gags': ['letterbox_pigeon', 'doormat', 'cat_window'],
 'cast': [
  {'key': 'sam', 'x': 330, 'rest': 'clasp'},
  {'key': 'alif', 'x': 600, 'rest': 'crossed'},
  {'key': 'debt_collector', 'x': 800, 'flip': True, 'enter': {'from': 'right', 'at': a(1, 'Only')}}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'static'},
  {'at': a(0, 'knock'), 'shot': 'close', 'on': {'x': 480, 'y': 250, 'z': 2.6}, 'move': 'push'},
  {'at': a(1, 'Only'), 'shot': 'medium', 'on': 'debt_collector', 'move': 'cut'},
  {'at': a(1, 'step inside'), 'shot': 'close', 'on': {'x': 780, 'y': 290, 'z': 3.2}, 'move': 'push'},
  {'at': a(2), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'Polite is the job'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(3, 'cannot take'), 'shot': 'close', 'on': 'alif', 'move': 'push'},
  {'at': a(4, 'bailiff'), 'shot': 'ots', 'on': 'alif', 'move': 'pan'},
  {'at': a(5, 'credit card'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(6), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(7), 'shot': 'medium', 'on': 'alif', 'move': 'pan'}],
 'acts': [
  {'at': a(0, 'knock'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0},
  {'at': a(2, 'scarier'), 'who': 'sam', 'expr': 'worried', 'dur': 1.5},
  {'at': a(3, 'no special'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(4, 'different'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(6, 'door'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(7, 'You ask'), 'who': 'alif', 'gesture': 'present'}],
 'beats': [
  {'at': a(0, 'Trap three'), 'type': 'card', 'x': 480, 'y': 85, 'text': 'TRAP 3: THE KNOCK', 'w': 380, 'shake': True, 'until': a(1, 'Only')},
  {'at': a(3, 'debt collector'), 'type': 'card', 'x': 215, 'y': 100, 'w': 340, 'size': 19, 'text': 'DEBT COLLECTOR: no special powers. Can knock. Cannot take goods.', 'sub': 'NO BADGE', 'subColor': '#2f8f55', 'until': a(5, 'credit card')},
  {'at': a(4, 'bailiff'), 'type': 'card', 'x': 745, 'y': 100, 'w': 340, 'size': 19, 'text': 'BAILIFF (enforcement agent): court order or legal process. Can take control of goods.', 'sub': 'COURT FIRST', 'subColor': '#c4574f', 'until': a(5, 'credit card')},
  {'at': a(3, 'cannot take'), 'type': 'cross', 'x': 60, 'y': 215, 'size': 44, 'until': a(5, 'credit card')},
  {'at': a(5, 'court judgment'), 'type': 'stamp', 'x': 770, 'y': 215, 'text': 'JUDGMENT FIRST', 'color': '#c4574f', 'until': a(6)},
  {'at': a(2, 'polite'), 'type': 'note', 'x': 130, 'y': 150, 'text': 'Your door is a legal firewall.', 'until': a(3, 'Polite')},
  {'at': a(7, 'Eight steps'), 'type': 'card', 'x': 480, 'y': 85, 'text': 'HOW TO HANDLE A DEBT COLLECTOR', 'sub': '8 STEPS', 'w': 420, 'shake': True, 'until': 'end'}]})
