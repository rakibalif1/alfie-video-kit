from lib import *
S = 'debt_steps_7_8'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 S what if, 1 A step7, 2 A FCA rules, 3 A complain, 4 S mars, 5 A step8, 6 A free advice
write(S, {
 'location': 'bedroom_laptop', 'tod': 'night', 'glow': [800, 230], 'crowd': 'none', 'gags': ['sock_lamp', 'cat_poster', 'laundry_pile'],
 'cast': [
  {'key': 'sam', 'x': 400, 'pose': 'sit', 'held': 'phone', 'rest': 'hold'},
  {'key': 'alif', 'x': 600, 'rest': 'hold'}],
 'camera': [
  {'at': a(0), 'shot': 'close', 'on': {'x': 400, 'y': 330, 'z': 3}, 'move': 'cut'},
  {'at': a(0, 'nasty'), 'shot': 'close', 'on': 'sam', 'move': 'push'},
  {'at': a(1, 'Step seven'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(1, 'No threats'), 'shot': 'single', 'on': 'alif', 'move': 'push'},
  {'at': a(2, 'FCA rules'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(2, 'Protection from Harassment'), 'shot': 'close', 'on': {'x': 560, 'y': 120, 'z': 2.6}, 'move': 'pan'},
  {'at': a(3), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(4), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(5, 'Step eight'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(6, 'Get free advice'), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(6, 'Never pay'), 'shot': 'close', 'on': 'alif', 'move': 'push'}],
 'acts': [
  {'at': a(0, 'What if'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0},
  {'at': a(1, 'Step seven'), 'who': 'alif', 'gesture': 'think'},
  {'at': a(3, 'Physically'), 'who': 'alif', 'gesture': 'headhold'},
  {'at': a(4, 'Mars'), 'who': 'sam', 'expr': 'happy', 'dur': 1.5},
  {'at': a(5, 'Offer'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(6, 'StepChange'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(6, 'Never pay'), 'who': 'sam', 'expr': 'relieved', 'dur': 2.0}],
 'beats': [
  {'at': a(1, 'Step seven'), 'type': 'card', 'x': 770, 'y': 85, 'text': 'STEP 7: KNOW YOUR LIMITS', 'w': 340, 'until': a(2)},
  {'at': a(2, 'FCA rules'), 'type': 'list', 'x': 770, 'y': 100, 'size': 17, 'w': 360, 'items': [
    {'text': 'FCA rules', 'mark': 'tick', 'at': a(2, 'FCA rules')}, {'text': 'Protection from Harassment Act 1997', 'mark': 'tick', 'at': a(2, 'Protection from Harassment')}], 'until': a(3)},
  {'at': a(2, 'Threats can be'), 'type': 'tag', 'x': 160, 'y': 90, 'text': 'Threats can be. Firm is not.', 'until': a(3)},
  {'at': a(3, '999'), 'type': 'number', 'x': 780, 'y': 100, 'from': 0, 'to': 999, 'size': 70, 'label': 'Physically threatened?', 'until': a(4)},
  {'at': a(5, 'Step eight'), 'type': 'card', 'x': 770, 'y': 85, 'text': 'STEP 8: FREE ADVICE + SMALL PLAN', 'w': 350, 'until': a(6)},
  {'at': a(6, 'Get free advice'), 'type': 'card', 'x': 150, 'y': 80, 'w': 220, 'size': 20, 'text': 'StepChange', 'until': 'end'},
  {'at': a(6, 'Citizens Advice'), 'type': 'card', 'x': 395, 'y': 80, 'w': 220, 'size': 20, 'text': 'Citizens Advice', 'until': 'end'},
  {'at': a(6, 'MoneyHelper'), 'type': 'card', 'x': 640, 'y': 80, 'w': 220, 'size': 20, 'text': 'MoneyHelper', 'until': 'end'},
  {'at': a(6, 'National Debtline'), 'type': 'card', 'x': 855, 'y': 80, 'w': 180, 'size': 18, 'text': 'National Debtline', 'until': 'end'},
  {'at': a(6, 'StepChange'), 'type': 'card', 'x': 300, 'y': 160, 'size': 18, 'text': 'StepChange 0800 138 1111', 'until': 'end'},
  {'at': a(6, 'Never pay'), 'type': 'stamp', 'x': 780, 'y': 185, 'text': 'FREE', 'color': '#2f8f55', 'size': 48, 'until': 'end'},
  {'at': a(6, 'Never pay'), 'type': 'tag', 'x': 480, 'y': 25, 'text': 'Never pay for debt advice.', 'until': 'end'}]})
