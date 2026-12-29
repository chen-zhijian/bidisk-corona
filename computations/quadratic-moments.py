"""Quadratic moments and angles.

Two-dimensional penalties, constrained resolvents and the scalar angle formula.
The bidisk corona problem, Proposition 3.3.1, Proposition 3.3.3, (3.2.20).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np
from math import pi, sqrt, asin, cos, sin, hypot

def minimize(f,a=0.,b=1.,n=110):
    # Convex or unimodal scalar search, including endpoint limits.
    s=(sqrt(5)-1)/2
    v0=min(f(a),f(b))
    c=b-(b-a)*s
    d=a+(b-a)*s
    fc,fd=f(c),f(d)
    for _ in range(n):
        if fc<fd:
            b,d,fd=d,c,fc
            c=b-s*(b-a)
            fc=f(c)
        else:
            a,c,fc=c,d,fd
            d=a+s*(b-a)
            fd=f(d)
    return min(v0,fc,fd)

def check_penalty(A,r,alpha):
    # Direct Hilbert test in two dimensions. The off-diagonal is negative.
    # Maximize the resolvent on the allowed arc of unit vectors.
    M=A+alpha*np.eye(2)
    W=np.linalg.inv(M)
    def value(angle):
        x=np.array([cos(angle),sin(angle)])
        return x@W@x
    true=-minimize(lambda u:-value(u),0.,asin(r))
    # Projected penalty from (3.2.20) with P=diag(1,0).
    # t*k_t is the smaller eigenvalue of M+t*diag(0,1).
    tstar=1/W[0,0]
    def bound(t):
        a,c,b=M[0,0],M[1,1]+t,M[0,1]
        small=2*(a*c-b*b)/(a+c+hypot(a-c,2*b))
        if r==0:return 1/small
        if t>=tstar or small<=t:return np.inf
        return (1-r*r)/small+r*r/(small-t)
    rhs=minimize(bound,0.,tstar)
    # Dual angle expression, univariate search in the singular-vector direction.
    def angle(y):
        x=np.array([cos(y),sin(y)])
        return cos(max(y-asin(r),0.))**2/(x@M@x)
    mid=-minimize(lambda y:-angle(y),0.,pi/2)
    return abs(rhs/true-1),abs(mid/true-1)

def check_budget(A,r,K):
    # For fixed input x, nearest point on the image of a ball via a
    # scalar Lagrange multiplier. Search over the entire first quadrant arc.
    vals,U=np.linalg.eigh(A)
    t=np.linspace(0.,asin(r),8193)
    X=U.T@np.array([np.cos(t),np.sin(t)])
    v=vals[:,None]
    lo=np.zeros(t.size)
    hi=np.full(t.size,1.+sqrt(vals[-1])/K)
    for _ in range(53):
        l=(hi+lo)/2
        outside=(v*X**2/(v+l)**2).sum(axis=0)>K**2
        lo=np.where(outside,l,lo)
        hi=np.where(outside,hi,l)
    true=np.max(np.linalg.norm(X*hi/(v+hi),axis=0))
    # Independently maximize the dual angle formula with grid refinement.
    y=np.linspace(0,pi/2,8193)
    f=np.array([np.cos(y),np.sin(y)])
    vals0=np.cos(np.maximum(y-asin(r),0))-K*np.sqrt(np.sum(f*(A@f),axis=0))
    k=np.argmax(vals0)
    def objective(b):
        z=np.array([cos(b),sin(b)])
        return K*sqrt(z@A@z)-cos(max(b-asin(r),0))
    rhs=max(0.,-minimize(objective,y[max(k-3,0)],y[min(k+3,len(y)-1)]))
    return abs(rhs-true)

def check_scalar(a,r,p):
    # Equality in the analytic upper bound for the reweighted Poisson law.
    z=np.exp(2j*pi*np.arange(65536)/65536)
    c=sqrt((1-r*r)/(1-a*a))
    d=a-r/c
    v=c*(1-d*z)
    prob=abs(v)**2*(1-a*a)/abs(1-a*z)**2
    f=((1-d*a)/(1-d*z))**(2/p)
    exact=(sqrt((1-r*r)*(1-a*a))+r*a)**2
    geom=np.exp(np.mean(np.log(prob)))
    return max(abs(np.mean(prob)-1),abs(np.mean(prob*abs(f)**p)-exact),
               abs(geom-(1-r*r)))

def run():
    rng=np.random.default_rng(2468)
    penalties=[]
    budgets=[]
    for i in range(25):
        B=rng.normal(size=(2,2))
        A=B.T@B+(.01+rng.random()*.2)*np.eye(2)
        A[0,1]=A[1,0]=-abs(A[0,1])
        A/=np.linalg.norm(A,ord=2)
        for r in (0.,.025,.35,.65,.97,1.):
            for alpha in (0.,.001,.2,3.):
                penalties.append(check_penalty(A,r,alpha))
            if i<6:
                for K in (.2,1.,2.):
                    budgets.append(check_budget(A,r,K))
    print('penalty tests',len(penalties),
          'max relative errors [infimum,angle]',np.max(penalties,axis=0))
    print('budget tests',len(budgets),'max absolute error',max(budgets))
    scalar=[check_scalar(a,r,p) for a in (.1,.5,.95,.998)
            for r in (0.,a/2,.99*a) for p in (1.,1.5,2.,5.)]
    print('scalar tests',len(scalar),'max absolute error',max(scalar))
    assert np.max(penalties)<1.e-10 and max(budgets)<2.e-7 and max(scalar)<1.e-10

if __name__=='__main__':run()
