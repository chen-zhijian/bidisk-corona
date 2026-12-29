"""Weighted matrix copies.

Isometry and wandering errors, resolvent averages and their spread in a finite family.
The bidisk corona problem, Lemma 35.1.1.
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np


def shift(x, j):
    y = np.zeros_like(x)
    y[j:] = x[:-j]
    return y


def check(n):
    q = 2
    c = n * (n - 1)
    assert (2*n+1)*(n//4) < c
    # rho=(1+.22(w/z)^q)(1+.22(z/w)^q)/(1+.22^2)
    # On the curve the positive constant outer factor is (1+.22t^q)/sqrt(1+.22^2).
    r = 0.22
    assert q <= n**0.25 and (1+r)**2/(1+r*r) <= n**0.25
    assert (1-r)**2/(1+r*r) >= n**(-0.25)
    cols = [j for j in range(c) if j % n <= j // n]
    x = np.zeros((c, len(cols)))
    x[cols, np.arange(len(cols))] = 1
    x = (x + r*shift(x, q))/np.sqrt(1+r*r)
    u = x[:, :1]
    basis, _ = np.linalg.qr(x, mode="reduced")
    assert basis.shape[1] == c//2
    # F=(z^q-.38, z^q w^q-.54)/2.1. The gap follows by subtracting w^q F1 from F2.
    assert np.hypot(1.38, 1.54) < 2.1
    z = basis.T @ shift(basis, n)
    r1 = basis.T @ (shift(basis, n*q)-0.38*basis)/2.1
    r2 = basis.T @ (shift(basis, (2*n+1)*q)-0.54*basis)/2.1
    m = r1 @ r1.T + r2 @ r2.T
    v = np.hstack([u, shift(u,n+1), shift(u,n), shift(u,2*n+1)])
    b = basis.T @ v
    iso = np.linalg.norm(b.T @ b-np.eye(q*q), ord=2)
    wand = np.linalg.norm(z.T @ b[:, :q], ord=2)
    assert max(iso, wand) < 1.e-11
    eig, vec = np.linalg.eigh(m)
    assert eig[0] >= -1.e-12 and eig[-1] <= 1+1.e-12
    t = vec.T @ b
    reg = 0.015
    compressed = t.T @ (t*(reg/(reg+eig))[:, None])
    avg = np.trace(compressed)/(q*q)
    spread = np.linalg.norm(compressed - avg*np.eye(q*q), ord=2)
    print(f"{n:2d} {c//2:4d} {iso:.2e} {wand:.2e} {avg:.10f} {spread:.3e}")


if __name__ == "__main__":
    print(" N  dim iso_error wandering_error mean_resolvent spread")
    for N in (16, 17, 23, 31, 40):
        check(N)
