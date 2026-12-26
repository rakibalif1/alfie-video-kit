from lib import *
S = 'debt_sketch_1_3'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 N take one, 1 D morning, 2 S come in, 3 A cut, 4 N take two, 5 A step one, 6 A bailiffs 6am-9pm, 7 A step two, 8 S hello, 9 A step three
write(S, {
 'location': 'post_box_doorstep', 'tod': 'golden', 'crowd': 'none', 'gags': ['letterbox_pigeon', 'doormat', 'cat_window'],
 'cast': [
  {'key': 'sam', 'x': 330},
  {'key': 'alif', 'x': 640, 'rest': 'crossed'},
  {'key': 'debt_collector', 'x': 780, 'flip': True, 'enter': {'from': 'right', 'at': a(1, 'Morning')}, 'moves': [{'at': a(2, 'Come in'), 'x': 560}, {'at': a(3, 'Cut'), 'x': 1150}]}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'static'},
  {'at': a(1, 'Morning'), 'shot': 'medium', 'on': 'debt_collector', 'move': 'cut'},
  {'at': a(1, 'Cash today'), 'shot': 'close', 'on': 'debt_collector', 'move': 'push'},
  {'at': a(2, 'Come in'), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(2, 'Where do I sign'), 'shot': 'close', 'on': {'x': 330, 'y': 320, 'z': 3.4}, 'move': 'push'},
  {'at': a(3, 'Cut'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(4), 'shot': 'wide', 'on': 'sam', 'move': 'cut'},
  {'at': a(5, 'Step one'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(5, 'Talk through'), 'shot': 'close', 'on': {'x': 480, 'y': 260, 'z': 2.8}, 'move': 'pan'},
  {'at': a(6, 'Bailiffs'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(6, '6am'), 'shot': 'close', 'on': {'x': 480, 'y': 120, 'z': 3}, 'move': 'push'},
  {'at': a(7, 'Step two'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(8), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(9, 'Step three'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(9, 'proof'), 'shot': 'close', 'on': 'alif', 'move': 'push'}],
 'acts': [
  {'at': a(2, 'Come in'), 'who': 'sam', 'gesture': 'wave'},
  {'at': a(2, 'Tea'), 'who': 'sam', 'expr': 'happy', 'dur': 1.5},
  {'at': a(3, 'Cut'), 'who': 'alif', 'gesture': 'facepalm'},
  {'at': a(5, 'Step one'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(7, 'Step two'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(8, 'Who are you'), 'who': 'sam', 'expr': 'neutral', 'dur': 1.5},
  {'at': a(9, 'Step three'), 'who': 'alif', 'gesture': 'present'}],
 'beats': [
  {'at': a(0, 'Take one'), 'type': 'card', 'x': 480, 'y': 85, 'text': 'TAKE 1:', 'sub': "DON'T", 'subColor': '#c4574f', 'w': 300, 'until': a(1, 'Morning')},
  {'at': a(1, 'Cash today'), 'type': 'tag', 'x': 780, 'y': 130, 'text': 'Cash. Lovely.', 'until': a(2)},
  {'at': a(2, 'Where do I sign'), 'type': 'banner', 'x': 480, 'y': 60, 'text': 'WELCOME, DEBT!', 'until': a(3)},
  {'at': a(3, 'Cut'), 'type': 'stamp', 'x': 780, 'y': 190, 'text': 'NOPE', 'color': '#c4574f', 'rot': -10, 'until': a(4)},
  {'at': a(3, 'wrong'), 'type': 'cross', 'x': 90, 'y': 190, 'size': 56, 'until': a(4)},
  {'at': a(4, 'Take two'), 'type': 'card', 'x': 480, 'y': 85, 'text': 'TAKE 2:', 'sub': 'DO', 'subColor': '#2f8f55', 'w': 300, 'until': a(5, 'Step one')},
  {'at': a(5, 'Step one'), 'type': 'card', 'x': 760, 'y': 95, 'text': 'STEP 1: DOOR STAYS SHUT', 'w': 330, 'mark': 'tick', 'markAt': a(5, 'do not answer'), 'until': a(6, 'Bailiffs')},
  {'at': a(6, '6am'), 'type': 'card', 'x': 480, 'y': 85, 'text': 'Bailiffs: 6am to 9pm only', 'w': 330, 'until': a(7, 'Step two')},
  {'at': a(6, '6am'), 'type': 'tag', 'x': 480, 'y': 135, 'text': '[CHECK]', 'color': '#ffd9d4', 'until': a(7, 'Step two')},
  {'at': a(7, 'Step two'), 'type': 'card', 'x': 760, 'y': 95, 'text': 'STEP 2: WHO ARE YOU?', 'w': 330, 'mark': 'tick', 'markAt': a(7, 'ID'), 'until': a(8)},
  {'at': a(9, 'Step three'), 'type': 'card', 'x': 760, 'y': 95, 'text': 'STEP 3: PROVE IT, IN WRITING', 'w': 340, 'mark': 'tick', 'markAt': a(9, 'proof'), 'until': 'end'},
  {'at': a(9, 'check it is really yours'), 'type': 'tag', 'x': 180, 'y': 110, 'text': 'Door 1, Debt collector 0', 'until': 'end'}]})
