from lib import *
S = 'certificate_house'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 S proof,1 U cert,2 S Dan,3 A house bill,4 S panic,5 A ring,6 N,7 A YOUR MOVE
write(S, {
 'location': 'kitchen', 'tod': 'day', 'crowd': 'none',
 'cast': [
  {'key': 'sam', 'x': 330, 'rest': 'hold'},
  {'key': 'alif', 'x': 560},
  {'key': 'uni_admin', 'x': 830, 'flip': True, 'held': 'stamp'},
  {'key': 'dan', 'x': 130, 'held': 'mug'}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(0, 'proof'), 'shot': 'single', 'on': 'sam', 'move': 'cut'},
  {'at': a(1, 'council tax certificate'), 'shot': 'medium', 'on': 'uni_admin', 'move': 'cut'},
  {'at': a(1, 'Free'), 'shot': 'close', 'on': {'x': 830, 'y': 260, 'z': 3.4}, 'move': 'push'},
  {'at': a(2, 'housemate Dan'), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'Then the house'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(3, 'non-students'), 'shot': 'close', 'on': 'dan', 'move': 'pan'},
  {'at': a(4), 'shot': 'close', 'on': {'x': 330, 'y': 330, 'z': 3.4}, 'move': 'cut'},
  {'at': a(5, 'Ring the council'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(5, 'two months'), 'shot': 'close', 'on': {'x': 560, 'y': 330, 'z': 3.4}, 'move': 'push'},
  {'at': a(5, 'Then a tribunal'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(6), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(7, 'YOUR MOVE'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'}],
 'acts': [
  {'at': a(0, 'proof'), 'who': 'sam', 'expr': 'worried', 'dur': 1.5},
  {'at': a(1, 'Free'), 'who': 'uni_admin', 'gesture': 'present'},
  {'at': a(2, 'works'), 'who': 'dan', 'gesture': 'wave'},
  {'at': a(4, 'bill'), 'who': 'sam', 'gesture': 'panic'},
  {'at': a(5, 'two months'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(7, 'One'), 'who': 'alif', 'gesture': 'point'}],
 'beats': [
  {'at': a(1, 'council tax certificate'), 'type': 'card', 'x': 770, 'y': 90, 'text': 'COUNCIL TAX CERTIFICATE', 'sub': 'FREE', 'subColor': '#2f8f55', 'w': 340, 'until': a(2)},
  {'at': a(3, 'Then the house'), 'type': 'card', 'x': 190, 'y': 90, 'w': 230, 'size': 19, 'text': 'Students: NOT COUNTED', 'mark': 'tick', 'markAt': a(3, 'not counted'), 'until': a(4)},
  {'at': a(3, 'non-students'), 'type': 'card', 'x': 190, 'y': 175, 'w': 230, 'size': 19, 'text': 'Dan: BILL', 'color': '#ffd9d4', 'mark': 'cross', 'markAt': a(3, 'liable'), 'until': a(4)},
  {'at': a(4, 'bill'), 'type': 'letter', 'x': 450, 'y': 190, 'w': 190, 'h': 210, 'head': 'COUNCIL', 'lines': ['BILL', 'Amount due:'], 'sub': '?!', 'shake': True, 'until': a(5, 'Ring')},
  {'at': a(5, 'Say you are not liable'), 'type': 'strip', 'x': 480, 'y': 75, 'style': 'flow', 'items': ['Bill', 'Tell council', '2 months', 'Tribunal'], 'until': a(6)},
  {'at': a(5, 'Never ignore'), 'type': 'stamp', 'x': 800, 'y': 190, 'text': 'NEVER IGNORE', 'color': '#c4574f', 'until': a(6)},
  {'at': a(6, 'subscription'), 'type': 'tag', 'x': 480, 'y': 60, 'text': 'Subscription: Tribunal Plus', 'until': a(7)},
  {'at': a(6, 'tribunal'), 'type': 'tag', 'x': 780, 'y': 120, 'text': 'NI = Rates. Scotland / Wales: check locally [CHECK]', 'until': a(7)},
  {'at': a(7, 'YOUR MOVE'), 'type': 'list', 'x': 770, 'y': 120, 'size': 17, 'w': 380, 'title': 'YOUR MOVE', 'items': [
    {'text': '1. Get the certificate.', 'mark': 'tick', 'at': a(7, 'One')}, {'text': '2. Apply to your council.', 'mark': 'tick', 'at': a(7, 'Two')},
    {'text': '3. Bill? Ring them today.', 'mark': 'tick', 'at': a(7, 'Three')}], 'until': 'end'}]})
