from lib import *
S = 'trap4_benefits'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 N,1 X sid,2 A visa,3 A angry,4 A YOUR MOVE,5 S cheer
write(S, {
 'location': 'bus_stop', 'tod': 'day', 'weather': 'rain', 'crowd': 'light', 'gags': ['umbrella', 'timetable', 'pigeon'],
 'cast': [{'key': 'sam', 'x': 400, 'held': 'phone', 'rest': 'hold'}, {'key': 'alif', 'x': 640}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(0, 'Sid is back'), 'shot': 'close', 'on': {'x': 400, 'y': 330, 'z': 3}, 'move': 'cut'},
  {'at': a(1, 'Fee first'), 'shot': 'close', 'on': {'x': 400, 'y': 320, 'z': 3.4}, 'move': 'push'},
  {'at': a(1, 'Bank login'), 'shot': 'close', 'on': {'x': 400, 'y': 320, 'z': 3.8}, 'move': 'push'},
  {'at': a(1, 'Universal Credit'), 'shot': 'close', 'on': {'x': 400, 'y': 320, 'z': 4.2}, 'move': 'push'},
  {'at': a(2, 'A Student visa'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(2, 'Universal Credit'), 'shot': 'single', 'on': 'alif', 'move': 'push'},
  {'at': a(2, 'full-time students'), 'shot': 'close', 'on': 'alif', 'move': 'pan'},
  {'at': a(3), 'shot': 'close', 'on': 'alif', 'move': 'cut'},
  {'at': a(4, 'YOUR MOVE'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(5), 'shot': 'close', 'on': 'sam', 'move': 'cut'}],
 'acts': [
  {'at': a(0, 'Sid'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0},
  {'at': a(2, 'ban'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(3, 'air'), 'who': 'alif', 'gesture': 'fist'},
  {'at': a(4, 'YOUR MOVE'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(5, 'left the chat'), 'who': 'sam', 'expr': 'relieved', 'dur': 2.0}],
 'beats': [
  {'at': a(0, 'Trap four'), 'type': 'card', 'x': 480, 'y': 80, 'text': 'TRAP 4 (SHORT): THE BENEFITS AGENT', 'w': 420, 'shake': True, 'until': a(1, 'Fee')},
  {'at': a(1, 'Fee first'), 'type': 'chat', 'x': 790, 'y': 170, 'items': [{'from': 'sid', 'name': 'Sid', 'text': 'Fee first. Bank login second. Universal Credit tomorrow.', 'at': a(1, 'Fee first')}], 'until': a(2)},
  {'at': a(1, 'Fee first'), 'type': 'stamp', 'x': 150, 'y': 100, 'text': 'FEE', 'color': '#c4574f', 'until': a(2)},
  {'at': a(1, 'Bank login'), 'type': 'stamp', 'x': 150, 'y': 190, 'text': 'BANK LOGIN', 'color': '#c4574f', 'rot': 6, 'until': a(2)},
  {'at': a(2, 'A Student visa'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 19, 'text': 'Student visa = no public funds', 'until': a(3)},
  {'at': a(2, 'full-time students'), 'type': 'card', 'x': 790, 'y': 180, 'w': 300, 'size': 19, 'text': "UC: full-time students usually can't", 'mark': 'cross', 'markAt': a(2, 'cannot claim'), 'until': a(3)},
  {'at': a(3, 'selling you air'), 'type': 'stamp', 'x': 780, 'y': 110, 'text': 'BLOCKED', 'color': '#c4574f', 'round': True, 'until': a(4)},
  {'at': a(4, 'YOUR MOVE'), 'type': 'list', 'x': 790, 'y': 130, 'size': 16, 'w': 400, 'title': 'YOUR MOVE', 'items': [
    {'text': '1. No fee, no bank login, no share code.', 'mark': 'tick', 'at': a(4, 'One')}, {'text': '2. Forward: 7726 / report@phishing.gov.uk', 'mark': 'tick', 'at': a(4, 'Two')},
    {'text': '3. Ask uni advice before any claim.', 'mark': 'tick', 'at': a(4, 'Three')}], 'until': a(5)},
  {'at': a(4, 'Forward scam texts'), 'type': 'number', 'x': 160, 'y': 130, 'from': 0, 'to': 7726, 'size': 56, 'label': 'Texts to 7726', 'until': a(5)},
  {'at': a(4, 'report@phishing.gov.uk'), 'type': 'tag', 'x': 160, 'y': 215, 'text': 'report@phishing.gov.uk', 'until': a(5)},
  {'at': a(5, 'left the chat'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Sid has left the chat.', 'until': 'end'}]})
