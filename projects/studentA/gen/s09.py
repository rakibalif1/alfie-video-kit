from lib import *
S = 'debt_steps_4_6'
a = lambda r, t=None, **k: A(S, r, t, **k)
write(S, {
 'location': 'student_house', 'tod': 'day', 'crowd': 'none', 'gags': ['basket_cat', 'tv_static', 'pizza_tower'],
 'cast': [
  {'key': 'sam', 'x': 380, 'held': 'letter', 'rest': 'hold'},
  {'key': 'alif', 'x': 640},
  {'key': 'debt_collector', 'x': 150, 'enter': {'from': 'left', 'at': a(0, 'Pay me')}, 'held': 'folder'}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'static'},
  {'at': a(0, 'Cash'), 'shot': 'close', 'on': 'debt_collector', 'move': 'cut'},
  {'at': a(0, 'vouchers'), 'shot': 'close', 'on': {'x': 250, 'y': 300, 'z': 3}, 'move': 'pan'},
  {'at': a(0, 'Sign here'), 'shot': 'close', 'on': 'debt_collector', 'move': 'push'},
  {'at': a(1), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(2, 'Step four'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(2, 'receipt'), 'shot': 'single', 'on': 'alif', 'move': 'push'},
  {'at': a(3), 'shot': 'close', 'on': {'x': 480, 'y': 200, 'z': 2.4}, 'move': 'cut'},
  {'at': a(4, 'Step five'), 'shot': 'ots', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'FCA'), 'shot': 'medium', 'on': 'alif', 'move': 'pull'},
  {'at': a(5, 'Step six'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(6), 'shot': 'close', 'on': 'sam', 'move': 'cut'}],
 'acts': [
  {'at': a(0, 'Cash'), 'who': 'debt_collector', 'gesture': 'present'},
  {'at': a(0, 'Sign here'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(1, 'What do I do'), 'who': 'sam', 'expr': 'worried', 'dur': 1.6},
  {'at': a(2, 'Step four'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(4, 'Say it'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(5, 'Step six'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(6, 'finally'), 'who': 'sam', 'expr': 'happy', 'dur': 1.8}],
 'beats': [
  {'at': a(0, 'Cash'), 'type': 'stamp', 'x': 170, 'y': 120, 'text': 'CASH', 'color': '#c4574f', 'until': a(1)},
  {'at': a(0, 'vouchers'), 'type': 'stamp', 'x': 480, 'y': 70, 'text': 'VOUCHERS', 'color': '#c4574f', 'rot': 6, 'until': a(1)},
  {'at': a(0, 'transfer'), 'type': 'stamp', 'x': 790, 'y': 120, 'text': 'TRANSFER TO A STRANGER', 'size': 22, 'color': '#c4574f', 'until': a(1)},
  {'at': a(2, 'Step four'), 'type': 'card', 'x': 770, 'y': 95, 'text': 'STEP 4: NO DEAL, NO SIGN, NO PAY AT THE DOOR', 'w': 340, 'size': 20, 'until': a(3)},
  {'at': a(3, 'scam signal'), 'type': 'tag', 'x': 770, 'y': 190, 'text': 'scam signal', 'color': '#ffd9d4', 'until': a(4)},
  {'at': a(4, 'Step five'), 'type': 'card', 'x': 770, 'y': 95, 'text': 'STEP 5: WRITING OR EMAIL ONLY', 'w': 340, 'until': a(5)},
  {'at': a(4, 'please contact me'), 'type': 'note', 'x': 140, 'y': 150, 'text': 'Please contact me in writing or by email only.', 'wrap': 18, 'until': a(5)},
  {'at': a(5, 'Step six'), 'type': 'card', 'x': 770, 'y': 95, 'text': 'STEP 6: KEEP A LOG', 'w': 320, 'until': a(6)},
  {'at': a(5, 'Date'), 'type': 'list', 'x': 770, 'y': 215, 'title': 'LOG', 'size': 17, 'w': 330, 'items': [
    {'text': 'Date. Time.', 'mark': 'tick', 'at': a(5, 'Date')}, {'text': 'Name. Company.', 'mark': 'tick', 'at': a(5, 'name')}, {'text': 'What they said.', 'mark': 'tick', 'at': a(5, 'what they said')}], 'until': a(6)},
  {'at': a(6, 'notes app'), 'type': 'tag', 'x': 480, 'y': 80, 'text': 'Notes app: finally useful.', 'until': 'end'}]})
