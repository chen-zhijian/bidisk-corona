"""Analytic matrix rotations.

Block order in the boundary identities and the scalar support calculation on integer pairs.
The bidisk corona problem, Proposition 27.1.1, Proposition 27.1.2.
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np
rng=np.random.default_rng(472121)
def random_matrix(m,n):
    return rng.standard_normal((m,n))+1j*rng.standard_normal((m,n))
def root(T):
    e,V=np.linalg.eigh(T)
    return (V*np.sqrt(e))@V.conj().T
def norm(X): return np.linalg.norm(X,2)
def adj(X): return X.conj().T
def inv(X): return np.linalg.inv(X)
def check(n,k,N):
    F,W=np.split(np.eye(n+k,dtype=complex),[n],axis=0)
    G=adj(F)
    T=np.zeros((k,n),complex)
    P,Q=np.eye(n),np.eye(k)
    Z=np.zeros_like(T)
    J,S=np.zeros_like(P),np.zeros_like(Q)
    err=0
    for j in range(N):
        H=random_matrix(n,k)
        B=(rng.uniform(.05,.45)/norm(H))*H
        A=root(np.eye(n)-B@adj(B))
        C=root(np.eye(k)-adj(B)@B)
        # Independent constant gates on both sides test block order.
        L,R,U,V=[np.linalg.qr(random_matrix(d,d))[0] for d in [n,k,n,k]]
        A,B,C,D=L@A@U,L@B@V,adj(V)@C@adj(R),adj(U)@B@adj(R)
        G=G@inv(A)-adj(F)@inv(A)@B@T@inv(A)
        T=inv(C)@T@inv(A)-adj(D)@inv(A)
        F,W=A@F+B@W,-adj(D)@F+adj(C)@W
        term=Q@adj(B)@A@P
        Z+=term
        P,Q=A@P,Q@C
        J=J+adj(term)@term
        S=S+term@adj(term)
        err=max(err,norm(F@G-np.eye(n)),norm(W@G-T),norm(Q@T@P+Z),
                norm(adj(F)+adj(W)@T-G))
        assert norm(J+adj(P)@P)<=1+1e-11
        assert norm(S+Q@adj(Q))<=1+1e-11
    return err
for n,k in ((1,1),(1,13),(4,7),(8,3)):
    e=max(check(n,k,32) for i in range(10))
    print(n,k,e)
    assert e<1e-8
# Scalar support computation on exact integer pairs.
for N in (2,4,6,8,10,12):
    a,b=np.sqrt(1-1/N),1/np.sqrt(N)
    v=random_matrix(2,1).ravel()
    v/=np.linalg.norm(v)
    F={(0,0):np.array([0,1],complex)}
    L=0
    for j in range(1,N+1):
        p=(16**j,256**j)
        K={r:np.array([-y,x]) for r,(x,y) in F.items()}
        if j>N//2:
            L+=b*a**(N-j)*sum(abs(np.vdot(v,h))**2 for h in K.values())
        H={r:a*c for r,c in F.items()}
        for (x,y),c in K.items():
            r=(p[0]-x,p[1]-y)
            assert r not in H
            H[r]=b*c.conjugate()
        F=H
    gram=np.array(list(F.values())).T
    t=(1-(1-2/N)**N)/2
    assert norm(gram@adj(gram)-np.diag([t,1-t]))<1e-12
    print(N,L/np.sqrt(N))
    assert L/np.sqrt(N)>.1
