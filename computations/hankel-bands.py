"""Frequency bands and cuts.

Comparison of cuts with band restrictions on finite operators.
The bidisk corona problem, (26.1.9), Proposition 26.1.2, (26.1.10).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np
def make_matrix(L):
    k=np.arange(L)
    diff=np.abs(k[:,None]-k[None,:])
    B=1/np.maximum(diff,1)-np.eye(L)
    vals,vecs=np.linalg.eigh(B)
    alpha=vals[-1]
    return B/alpha,alpha,vecs[:,-1]

def small_example(L):
    M,alpha,v=make_matrix(L)
    a=4**np.arange(1,L+1)
    d=2*a[-1]
    # Iterate direct summands r. Test all integer band starts for small L.
    cut=np.zeros(d+1)
    band=np.zeros_like(cut)
    for r in range(-a[-1],a[-1]+1):
        out=a-r
        inp=a+r
        assert not np.any(out+inp!=2*a)
        def subnorm(i,j):
            if not (i.any() and j.any()):return 0.
            return np.linalg.norm(M[np.ix_(i,j)],2)
        band[0]=max(band[0],subnorm(out==0,inp>=0))
        for n in range(1,d+1):
            cut[n]=max(cut[n],subnorm((out>=0)&(out<n),inp>=n))
            band[n]=max(band[n],subnorm((out>=n)&(out<2*n),inp>=0))
    assert np.max(abs(cut[1:]-band[1:]))<1e-12
    D=band.max()
    assert D<=6/alpha and (1+np.ceil(np.log2(1+np.ceil(np.log2(d+1)))))*D>=1
    print('L',L,'operator band norm',D,'max cut error',np.max(abs(cut[1:]-band[1:])))
for L in [3,4]:
    small_example(L)
for L in [8,16,32,64,128,256,512]:
    M,alpha,v=make_matrix(L)
    half=np.linalg.norm(M[:L//2,L//2:],2)
    row=np.linalg.norm(M,axis=1).max()
    assert np.linalg.norm(M@v-v)<1e-12
    print('L',L,'alpha',round(alpha,4),'half cut',round(half,4),'max row',round(row,4),'6/alpha',round(6/alpha,4))
