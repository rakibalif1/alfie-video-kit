import json
L=["You landed in Britain with a driving licence in your bag. And a clock just started ticking.",
"For twelve months, you can drive here. After that, your insurance may not cover you.",
"If you're from India, Pakistan, Bangladesh or Nigeria, this video is especially for you.",
"So which rule is yours? It depends on one thing. Where your licence comes from.",
"This video is for Great Britain. England, Scotland and Wales. Northern Ireland has separate rules.",
"There are three groups. Blue, green and red.",
"Blue. A licence from the European Union or European Economic Area. You can drive until you turn seventy, if you were under sixty-seven when you became a resident. Swapping it is optional."]
ep={"narrator":"Z","voices":{"N":["bf_isabella",1.0,"en-gb"]},"lines":[{"who":"N","emotion":"calm","text":t,"scene":i+1} for i,t in enumerate(L)]}
json.dump(ep,open("episode.json","w"),indent=1)
