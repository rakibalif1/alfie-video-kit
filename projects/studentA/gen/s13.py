from lib import *
S = 'kit_part1'
a = lambda r, t=None, **k: A(S, r, t, **k)
# 0 N,1 railcard,2 S,3 unidays,4 S,5 bank,6 NHS,7 S teeth
write(S, {
 'location': 'supermarket', 'tod': 'day', 'crowd': 'light', 'gags': ['onion_trolley', 'reduced_sticker', 'wet_floor'],
 'cast': [{'key': 'sam', 'x': 360, 'rest': 'hold'}, {'key': 'alif', 'x': 620}],
 'camera': [
  {'at': a(0), 'shot': 'wide', 'on': 'sam', 'move': 'pull'},
  {'at': a(0, 'Seven tips'), 'shot': 'close', 'on': {'x': 850, 'y': 430, 'z': 2.6}, 'move': 'cut'},
  {'at': a(1, 'One'), 'shot': 'medium', 'on': 'alif', 'move': 'cut'},
  {'at': a(1, '£35'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3}, 'move': 'push'},
  {'at': a(1, 'catch'), 'shot': 'single', 'on': 'alif', 'move': 'pan'},
  {'at': a(1, '£12'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.4}, 'move': 'push'},
  {'at': a(2), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(3, 'Two'), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(3, 'Free'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.2}, 'move': 'push'},
  {'at': a(4), 'shot': 'close', 'on': 'sam', 'move': 'cut'},
  {'at': a(5, 'Three'), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(5, '0% overdraft'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.2}, 'move': 'push'},
  {'at': a(5, '40 percent'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(6, 'Four'), 'shot': 'medium', 'on': 'alif', 'move': 'pan'},
  {'at': a(6, '£16,000'), 'shot': 'close', 'on': {'x': 640, 'y': 150, 'z': 3.2}, 'move': 'push'},
  {'at': a(6, 'glasses'), 'shot': 'single', 'on': 'alif', 'move': 'cut'},
  {'at': a(7), 'shot': 'close', 'on': 'sam', 'move': 'cut'}],
 'acts': [
  {'at': a(1, 'One'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(2, 'overdraft'), 'who': 'sam', 'expr': 'sly', 'dur': 1.5},
  {'at': a(3, 'Two'), 'who': 'alif', 'gesture': 'point'},
  {'at': a(4, 'romance'), 'who': 'sam', 'expr': 'happy', 'dur': 1.5},
  {'at': a(5, 'Three'), 'who': 'alif', 'gesture': 'explain'},
  {'at': a(6, 'Four'), 'who': 'alif', 'gesture': 'present'},
  {'at': a(7, 'teeth'), 'who': 'sam', 'expr': 'worried', 'dur': 2.0}],
 'beats': [
  {'at': a(0, 'Broke-student'), 'type': 'card', 'x': 480, 'y': 80, 'text': 'BROKE-STUDENT SURVIVAL KIT', 'sub': '7 tips, no tears', 'w': 440, 'shake': True, 'until': a(1, 'One')},
  {'at': a(1, 'One'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 20, 'text': '1. 16-25 Railcard', 'sub': '£35 a year', 'until': a(3, 'Two')},
  {'at': a(1, '£12'), 'type': 'tag', 'x': 790, 'y': 200, 'text': 'Catch: £12 min fare before 10 [CHECK]', 'until': a(3, 'Two')},
  {'at': a(2, 'overdraft'), 'type': 'tag', 'x': 160, 'y': 110, 'text': 'Overdraft says thanks', 'until': a(3, 'Two')},
  {'at': a(3, 'Two'), 'type': 'card', 'x': 790, 'y': 85, 'w': 300, 'size': 20, 'text': '2. UNiDAYS', 'sub': 'FREE', 'subColor': '#2f8f55', 'until': a(5, 'Three')},
  {'at': a(3, 'over 800'), 'type': 'number', 'x': 160, 'y': 100, 'from': 0, 'to': 800, 'suffix': '+', 'size': 56, 'label': 'brands', 'until': a(5, 'Three')},
  {'at': a(4, 'romance'), 'type': 'tag', 'x': 160, 'y': 215, 'text': 'Free = romance', 'until': a(5, 'Three')},
  {'at': a(5, 'Three'), 'type': 'card', 'x': 790, 'y': 85, 'w': 320, 'size': 20, 'text': '3. Biggest 0% overdraft', 'sub': 'not the toaster', 'until': a(6, 'Four')},
  {'at': a(5, '40 percent'), 'type': 'number', 'x': 160, 'y': 100, 'from': 0, 'to': 40, 'suffix': '%', 'size': 60, 'label': 'normal overdraft', 'until': a(6, 'Four')},
  {'at': a(6, 'Four'), 'type': 'card', 'x': 790, 'y': 85, 'w': 320, 'size': 20, 'text': '4. NHS Low Income Scheme', 'sub': '£16,000 or less', 'until': a(7)},
  {'at': a(6, 'prescriptions'), 'type': 'tag', 'x': 160, 'y': 100, 'text': 'Prescriptions. Dental. Glasses.', 'until': a(7)},
  {'at': a(7, 'teeth'), 'type': 'tag', 'x': 480, 'y': 70, 'text': 'Teeth: no overdraft', 'until': 'end'}]})
