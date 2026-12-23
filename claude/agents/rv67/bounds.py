# RV67 bounds.py - WHERE THE GRADE BOUNDARIES AGREE BEST WITH CHESS.COM over his 42 reviewed games (2,864 moves, every one with chess.com's own grade), judged on games the fit has not seen.
# jobs/grade-counts-read-closer-to-chesscoms-2026-12-23. Report-only: nothing in the app reads it.
# Only the moves a boundary grades can change (Excellent, Good, Inaccuracy, Mistake, Blunder); Brilliant, Great, Miss, Forced, Book and the engine's own move stay as they are, but a new edge
# under Excellent may call a move that lost next to nothing Best. The curve the lost chances are read on may change too.
# usage: python3 bounds.py <rows.json from rows.js>
import json,sys,os
import numpy as np
R=json.load(open(sys.argv[1])); PAN=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','gates','fixtures','chesscom-panels.json'); P=json.load(open(PAN))['rows']
GR=['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Mistake','Miss','Blunder','Forced']; ix={g:i for i,g in enumerate(GR)}
ours=np.array([ix[r['ours']] for r in R]); cc=np.array([ix[r['cc']] for r in R]); gm=np.array([r['g'] for r in R]); top=np.array([r['top'] for r in R])
s=np.array([1 if r['side']=='w' else -1 for r in R]); bf=np.array([r['bf'] for r in R],float)*s; af=np.array([r['af'] for r in R],float)*s
US=sorted({r['g']+r['side'] for r in R}); at={u:i for i,u in enumerate(US)}; sid=np.array([at[r['g']+r['side']] for r in R]); NS=len(US)
SEQ=[ix[g] for g in ('Best','Excellent','Good','Inaccuracy','Mistake','Blunder')]; EDGE=['Best','Excellent','Good','Inaccuracy','Mistake']; TODAY=[0,3,6,10,25]; K0=.00368208
band=np.isin(ours,SEQ[1:])
def drop(k): p=lambda x:100/(1+np.exp(-k*np.clip(x,-4000,4000))); return np.where(top==1,0,np.maximum(0,p(bf)-p(af)))
def tally(l):
    A=np.zeros((NS,11)); np.add.at(A,(sid,l),1); return A
Bc=tally(cc); Fx=np.zeros((NS,11)); np.add.at(Fx,(sid[~band],ours[~band]),1)
def apart(l): return np.abs(tally(l)-Bc)[:,:10].sum()
def lab(d,t): return np.array(SEQ)[np.searchsorted(np.array(t),d,side='right')]
def cuts(d,c):   # the five edges that agree on the most moves, exactly
    o=np.argsort(d,kind='stable'); ds=d[o]; cs=c[o]; n=len(ds); ok=np.r_[True,ds[1:]>ds[:-1]+1e-9,True]; cum=[np.r_[0,np.cumsum(cs==k)] for k in SEQ]; best=np.full(n+1,-1e9); best[0]=0; bk=[]
    for cu in cum:
        v=best-cu; m=np.maximum.accumulate(v); a=np.maximum.accumulate(np.where(v==m,np.arange(n+1),0)); best=np.where(ok,m+cu,-1e9); bk.append(a)
    i=n; t=[]
    for j in range(5,0,-1): i=bk[j][i]; t.append((ds[i-1]+ds[i])/2 if 0<i<n else (0. if i==0 else ds[-1]+1))
    return t[::-1]
GRID=[np.r_[0,np.arange(.05,2.01,.05)],np.arange(1.5,5.51,.1),np.arange(4,9.51,.1),np.arange(6,14.01,.2),np.arange(16,34.01,.5)]
def closest(d,m,start):   # the edges that bring the counts closest: from the ones above, one edge at a time until none helps
    use=np.unique(sid[m]); t=list(start); ds=d[band&m]; ss=sid[band&m]
    def val(t):
        A=Fx.copy(); np.add.at(A,(ss,lab(ds,t)),1); return np.abs(A-Bc)[use][:,:10].sum()
    b=val(t); go=True
    while go:
        go=False
        for j in range(5):
            for x in GRID[j]:
                u=t[:]; u[j]=x
                if all(u[i]<=u[i+1] for i in range(4)):
                    v=val(u)
                    if v<b-1e-9: b,t,go=v,u,True
    return t,b
def folds(seed):
    gs=np.unique(gm); f=dict(zip(gs[np.random.default_rng(seed).permutation(len(gs))],np.arange(len(gs))%5)); return np.array([f[g] for g in gm])
pan=np.full((NS,11),np.nan)
for p in P:
    for sd,nm in (('w','white'),('b','black')):
        i=at.get(str(p['gameId'])+sd)
        if i is not None: pan[i]=[p[nm].get(g.lower(),0) for g in GR]
ps=~np.isnan(pan[:,0]); vsP=lambda l: np.abs(tally(l)[ps][:,:10]-pan[ps][:,:10]).sum()
chk=lab(drop(K0)[band],TODAY); print('moves %d, sides %d; today\'s edges give the app\'s grade on %d of the %d moves a boundary grades'%(len(R),NS,(chk==ours[band]).sum(),band.sum()))
n0,a0,p0=(ours==cc).sum(),apart(ours),vsP(ours)
print('\nMove by move, ours in rows, chess.com in columns'); print('%-11s'%''+''.join('%6s'%g[:5] for g in GR))
for a in range(11): print('%-11s'%GR[a]+''.join('%6d'%((ours==a)&(cc==b)).sum() for b in range(11)))
print('\nEach edge alone, on today\'s curve: where it agrees on the most moves (the others as they are)'); print('%-12s %7s %7s  moves that agree'%('edge of','today','best'))
d=drop(K0)
for j in range(5):
    best=max(((ours[~band]==cc[~band]).sum()+(lab(d[band],TODAY[:j]+[x]+TODAY[j+1:])==cc[band]).sum(),-abs(x-TODAY[j]),x) for x in GRID[j] if (j==0 or x>=TODAY[j-1]) and (j==4 or x<=TODAY[j+1]))
    print('%-12s %7.2f %7.2f  %d now, %d'%(EDGE[j],TODAY[j],best[2],n0,best[0]))
KS=(.0024,.0028,.0032,K0); D={k:drop(k) for k in KS}; rows=[]
def pick(tr,how):
    b=None
    for k in KS:
        t=cuts(D[k][band&tr],cc[band&tr]); v=-(lab(D[k][band&tr],t)==cc[band&tr]).sum()
        if how=='counts': t,v=closest(D[k],tr,t)
        if b is None or v<b[0]: b=(v,k,t)
    return b[1],b[2]
allm=np.ones(len(R),bool); fit={h:pick(allm,h) for h in ('moves','counts')}
for seed in range(1,11):
    F=folds(seed); r=[]
    for h in ('moves','counts'):
        l=ours.copy()
        for f in range(5):
            k,t=pick(F!=f,h); te=band&(F==f); l[te]=lab(D[k][te],t)
        r+=[(l==cc).sum(),apart(l),vsP(l)]
    rows.append(r)
M=np.array(rows,float).mean(0)
print('\nAll five edges and the curve chosen together, judged on games the choice has not seen (five parts, ten shuffles)')
print('%-46s %18s %28s %30s'%('','moves that agree','counts apart, 84 sides','from the 64 panels he can open'))
print('%-46s %18d %28d %30d'%('today',n0,a0,p0))
for j,(h,nm) in enumerate((('moves','chosen for the moves that agree'),('counts','chosen for the counts'))): print('%-46s %12.0f (%+.0f) %18.0f (%.1f in 100 fewer) %11.0f (%.1f in 100 fewer)'%(nm,M[3*j],M[3*j]-n0,M[3*j+1],100-100*M[3*j+1]/a0,M[3*j+2],100-100*M[3*j+2]/p0))
for h in ('moves','counts'): print('  fitted on all the games, for the %s: curve %s, edges %s'%(h,fit[h][0],', '.join('%s %.2f'%(e,x) for e,x in zip(EDGE,fit[h][1]))))
print('chess.com against itself: the panels and the move grades of the same 64 sides are %d apart'%np.abs(Bc[ps][:,:10]-pan[ps][:,:10]).sum())
