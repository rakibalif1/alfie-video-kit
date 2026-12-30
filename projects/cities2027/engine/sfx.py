# extra sounds on words
for l,w in((14,'one'),(32,'same'),(47,'4'),(53,'562')): put(fx,ding(86),W(l,w)+.05,.22)
def till():
    y=np.zeros((int(1.3*SR),2));c=click();y[:len(c)]+=c*1.4
    for i,n in enumerate((91,98)): x=ding(n);a=int((.08+i*.09)*SR);y[a:a+len(x)]+=x[:len(y)-a]
    return y
for l,w in((38,'glasgow'),(51,'dundee'),(52,'derby'),(54,'aberdeen'),(55,'2386')): put(fx,till(),W(l,w)+.12,.2)
def down():
    t=tt(.9);f=330*np.exp(-t*1.1);return st(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.4)*.5)
for l,w in((0,'half'),(13,'gone'),(58,'6')): put(fx,down(),W(l,w),.22)
