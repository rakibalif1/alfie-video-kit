"""Ranking: each of five scales gives up to 20 points (the biggest club on that scale = 20). Sum = size out of 100."""
import csv,os,itertools
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'facts')
S=['trophies','topseasons','crowd','income','followers']
V={s:{r['club']:float(r['value']) for r in csv.DictReader(open(f'{D}/{s}.csv'))} for s in S}
def rank(sc=S,V=V): return sorted(((sum(V[s][c]/max(V[s].values()) for s in sc)*100/len(sc),c) for c in V['crowd']),reverse=True)
if __name__=='__main__':
    assert all(len(V[s])==20 for s in S)
    for i,(t,c) in enumerate(rank(),1): print(i,c,round(t,1),[round(V[s][c]/max(V[s].values())*20,1) for s in S])
    for s in S: print('without',s,[c.split()[0]+c.split()[-1][:3] for _,c in rank([x for x in S if x!=s])])
