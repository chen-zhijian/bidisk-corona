"""Reciprocal semigroup matrices.

Finite matrix identities along the semigroup curve at three radii.
The bidisk corona problem, Theorem 11.4.7, (11.4.48), (11.4.52), (11.4.58).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np

rng = np.random.default_rng(2132)
norm = np.linalg.norm
def run_test(n, k, radius):
    c = n*(n-1)
    d = c - 1
    I = np.eye(c, dtype=complex)
    gamma = [j for j in range(c) if j//n >= j % n]
    X = I[:,gamma]
    def poly(b):
        b = np.asarray(b)
        return np.pad(b[:c], (0,max(0,c-len(b))))
    def mul(v):
        a = poly(v)
        i = np.arange(c)
        return np.tril(a[i[:,None]-i])
    def shift(j):
        return np.diag(np.ones(c-j),-j) if j<c else I*0
    def basis(L):
        return np.linalg.qr(L,mode='reduced')[0]
    def rev(v):
        return v[::-1].conj()
    a = poly((radius*np.exp(0.61j))**np.arange(k+1))
    a /= norm(a)
    A = mul(a)
    H = basis(A @ X)
    Y = basis(np.linalg.solve(A,X))
    # parent F = (1-.9 z^2 w, .8 z w)/2.1 of norm <= 1
    # and length >= .1/2.1 on the closed bidisk, inverse (1,.9 z/.8)*2.1
    f = [(I-.9*shift(3*n+1))/2.1, .8*shift(2*n+1)/2.1]
    G = [I*2.1,(.9*2.1/.8)*shift(n)]
    B = mul((rng.normal(size=c)+1j*rng.normal(size=c))/np.sqrt(c))
    q = [G[0]+f[1]@B,G[1]-f[0]@B]
    b = np.zeros(c,complex)
    for j in range(c):
        if j not in gamma:
            b[j] = (-q[1][j,0]-np.dot(f[0][j,:j],b[:j]))/f[0][0,0]
    recovered = mul(b)
    errors = [norm(H.conj().T@rev(Y)),norm(a.conj()@shift(n)@H),
              norm((I-Y@Y.conj().T)@shift(n)@rev(a))]
    DH = rev(Y).conj().T@B@H
    DY = rev(H).conj().T@B@Y
    errors += [norm(DH-DY.T),norm(rev(Y).conj().T@(B-recovered)@H),
               norm(rev(Y).conj().T@(B@f[0]+q[1])@H),
               norm(rev(Y).conj().T@(B@f[1]-q[0])@H)]
    x = rng.normal(size=c//2)+1j*rng.normal(size=c//2)
    x /= norm(x)
    dist = norm((I-H@H.conj().T)@B@H@x)
    errors.append(abs(norm(DH@x)-dist))
    assert max(errors)<2e-10, errors
    R = np.hstack([H.conj().T@ff@H for ff in f])
    right = np.vstack([H.conj().T@gg@H for gg in G])
    assert norm(R@right-np.eye(c//2)) < 2e-10
    print(f'N={n}, degree={k}, radius={radius}, dim={c//2}, '
          f'worst error={max(errors):.3g}, smallest sv={np.linalg.svd(R,compute_uv=False)[-1]:.5g}')
for n in (3,5,8,12,18):
    for radius in (0.0, 0.75, 0.999995):
        run_test(n,n-1,radius)
