# extra sounds on words
for l,w in((3,'scaffolder'),(39,'9'),(40,'gym')): put(fx,anvil(),W(l,w)+.04,.26)
for l,w in((54,'2'),(56,'1'),(6,'exactly')): put(fx,ding(86),W(l,w)+.05,.22)
def horn():
    t=tt(1.5);e=np.minimum(1,t/.06)*np.minimum(1,(1.5-t)/.5);f=np.where(t<.7,311,247);p=2*np.pi*np.cumsum(f)/SR;return st(sum(np.sin(p*h)/h for h in(1,2,3,4))*e*.4)
put(fx,horn(),W(56,'driver')+.05,.2);put(fx,horn(),W(1,None or 'and'),.13)
def chime():
    y=np.zeros((int(1.6*SR),2))
    for i,n in enumerate((76,72,79)): x=ding(n);a=int(i*.28*SR);y[a:a+len(x)]+=x[:len(y)-a]
    return y
put(fx,chime(),W(47,'5'),.2);put(fx,chime(),W(53,'now'),.16)
