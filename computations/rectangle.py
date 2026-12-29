"""Tangential interpolation on rectangles.

Orbit and boundary residuals for examples with singular or nonsingular Gram differences.
The bidisk corona problem, Proposition 11.4.5, Theorem 11.4.6, (11.4.34), (11.4.40).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np

rng = np.random.default_rng(524123)


def rand(shape):
    return rng.normal(size=shape) + 1j*rng.normal(size=shape)


def star(x):
    return x.conj().T


def opnorm(x):
    return np.linalg.norm(x, 2)


def factor(x):
    s, z = np.linalg.eigh((x+star(x))/2)
    assert s.min(initial=0) > -1e-11
    ok = s > 1e-12
    return np.sqrt(s[ok])[:, None]*star(z[:, ok])


def unitary(x, y):
    err = opnorm(star(x)@x-star(y)@y)
    assert err < 1e-10
    a, s, vt = np.linalg.svd(x, full_matrices=True)
    b = np.linalg.svd(y, full_matrices=True)[0]
    r = np.count_nonzero(s > 1e-8)
    u1 = y @ star(vt[:r]) / s[None, :r]
    u = u1 @ star(a[:, :r]) + b[:, r:] @ star(a[:, r:])
    assert opnorm(star(u)@u-np.eye(u.shape[0])) < 1e-8
    assert opnorm(u@x-y) < 1e-9
    return u


def realize(gram, h, e):
    ix = np.arange(h*(e+1)).reshape(h, e+1)
    jx = np.vstack((ix[1:], np.full((1,e+1), -1)))
    gpad = np.pad(gram, ((0,1),(0,1)))
    differences = gram - gpad[np.ix_(jx.ravel(), jx.ravel())]
    alpha = factor(differences)
    u, v = ix[:, :-1].ravel(), ix[:, 1:].ravel()
    beta = factor(gram[np.ix_(u,u)]-gram[np.ix_(v,v)])
    beta = beta.reshape(beta.shape[0],h,e)
    shifted = np.zeros_like(beta)
    shifted[:, :-1] = beta[:, 1:]
    x = np.vstack((alpha[:,u], shifted.reshape(beta.shape[0],h*e)))
    y = np.vstack((alpha[:,v], beta.reshape(beta.shape[0],h*e)))
    q = unitary(x,y)
    m = alpha.shape[0]
    a,b,c,d = q[:m,:m],q[:m,m:],q[m:,:m],q[m:,m:]
    # Only the first h matrix coefficients are needed on the adjoint orbit.
    coeff = [star(a)]
    t = star(b)
    for i in range(1,h):
        coeff.append(star(c)@t)
        t = star(d)@t
    je = np.zeros((h*m, h*(e+1)),complex)
    for i in range(h):
        je[i*m:(i+1)*m] = np.pad(alpha[:,i*(e+1):],((0,0),(0,i*(e+1))))
    assert opnorm(star(je)@je-gram) < 1e-10
    zstar = np.kron(np.eye(h,k=1),np.eye(m))
    wstar = sum(np.kron(np.eye(h,k=i),star(mat)) for i,mat in enumerate(coeff))
    err = max(opnorm(wstar@je[:,u]-je[:,v]),
              opnorm(zstar@je[:,ix[:-1].ravel()]-je[:,ix[1:].ravel()]))
    assert err < 1e-8
    assert opnorm(zstar@wstar-wstar@zstar) < 1e-10
    assert opnorm(wstar) <= 1+1e-8
    pf = rand((3,h+1,e+1))
    pf /= 2*sum(np.linalg.norm(k) for k in pf.transpose(1,2,0).reshape(-1,3))
    pf = np.concatenate((np.zeros((1,h+1,e+1)),pf))
    pf[0,0,0] = .5
    # Norm of the parent row lies between 1/2 and 1/sqrt(2).
    fstar = np.concatenate([sum(np.conj(p[i,j])*
                                    (np.linalg.matrix_power(zstar,i)@
                                     np.linalg.matrix_power(wstar,j))
                                 for i in range(h+1) for j in range(e+1)) for p in pf])
    y0 = je[:,0]
    predicted = np.linalg.norm(je @ pf[:,:h].reshape(4,-1).conj().T)
    assert abs(np.linalg.norm(fstar@y0)-predicted)<1e-9
    assert abs(np.linalg.norm(y0[:m])**2 - (gram[0,0]-gram[e+1,e+1]))<1e-9
    # Evaluate the boundary matrix only at a small sample, away from possible poles.
    deviation=0
    for angle in rng.uniform(0, 2*np.pi, size=9):
        z=np.exp(1j*angle)
        w=star(a)+z*star(c)@np.linalg.solve(np.eye(d.shape[0])-z*star(d),star(b))
        deviation=max(deviation,opnorm(star(w)@w-np.eye(m)))
    assert deviation<1e-7
    return m, beta.shape[0], err, deviation


def samples(h,e,k):
    n=h*(e+1)
    # Diagonal strict interior case.
    g=np.diag([.81**(i+j) for i in range(h) for j in range(e+1)])
    yield 'diagonal',g
    # Wold alphabet much smaller than the rectangle.
    z=np.kron(np.eye(h,k=1),np.eye(k))
    b=rand((h,k,k))
    b/=1.3*sum(opnorm(v) for v in b)
    s=sum(np.kron(np.eye(h,k=i),b[i]) for i in range(h))
    # A second sample where the second contraction is unitary.
    for name,S in [('jet',s),('unitary',np.kron(np.eye(h),np.linalg.qr(rand((k,k)))[0]))]:
        x=rand((h*k,))
        x/=np.linalg.norm(x)
        v=np.array([np.linalg.matrix_power(z,i)@np.linalg.matrix_power(S,j)@x
                    for i in range(h) for j in range(e+1)]).T
        assert v.shape==(h*k,n)
        yield name,star(v)@v


if __name__=='__main__':
    for h,e,k in [(2,1,3),(3,2,2),(4,2,4),(5,3,4)]:
        for name,g in samples(h,e,k):
            a,b,x,y=realize(g,h,e)
            print(f'h={h} e={e} {name:8} D={a:2} L={b:2} orbit={x:.3g} boundary={y:.3g}')
