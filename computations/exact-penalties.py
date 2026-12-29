"""Projection penalties at fixed budget.

Projection identities and the rank-one norm equation for real and complex matrices.
The bidisk corona problem, Proposition 3.2.3, (3.2.20), (3.2.21).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np
from numpy.linalg import eigh, eigvalsh, norm, solve


def check(A, U, label):
    n, r = U.shape
    I = np.eye(n)
    P = U @ U.conj().T
    Q = I - P
    d, V = eigh(A)
    T = V.conj().T @ U
    assert norm(U.conj().T @ U - np.eye(r)) < 1.e-12 and d[0] > 0
    t0 = 1 / eigvalsh(T.conj().T @ (T / d[:, None]))[-1]

    def b(t):
        return max(0.0, 1 - eigvalsh(A / t + Q)[0])

    def L(a):
        return eigvalsh((T.conj().T @ (T * (a / (d + a))[:, None])))[-1]

    err = max(abs(b(t0)), abs(b(0.7 * t0)))
    for t in t0 * np.geomspace(1.000001, 1.e4, 60):
        err = max(err, abs(L(t * b(t)) - b(t)))
    assert err < 2.e-11
    compare = []
    if r == 1:
        # The rank-one budget is separately computed by solving the norm equation.
        q = abs(T[:, 0])**2
        for fraction in [0.05, 0.31, 0.87, 0.999, 1., 1.12]:
            k2 = fraction**2 / t0
            if fraction >= 1:
                val = 0.
                penalty = 0.
            else:
                lo, hi = 0., 1.
                while np.sum(q * d / (d + hi)**2) > k2:
                    hi *= 2
                for _ in range(90):
                    mid = (lo + hi) / 2
                    if np.sum(q * d / (d + mid)**2) > k2:
                        lo = mid
                    else:
                        hi = mid
                penalty = hi
                val = np.sum(q * (hi / (d + hi))**2)
            # An independent ternary maximization in t, rank-one admissible.
            lo, hi = t0, max(t0, 1. / k2)
            def score(t):
                return b(t) * max(0, 1. - t * k2)
            for _ in range(82):
                x, y = (2 * lo + hi) / 3, (lo + 2 * hi) / 3
                if score(x) < score(y):
                    lo = x
                else:
                    hi = y
            compare.append(abs(val - score((lo + hi) / 2)))
        assert max(compare) < 5.e-11
    print(f"{label:24} n={n:2} rank={r:2} t0={t0:.9f} "
          f"L-error={err:.3g} budget-error={max(compare, default=0):.3g}")


for n in [4, 9, 24, 48]:
    I = np.eye(n)
    S = np.eye(n, k=-1)
    X = 0.4 * I + 0.2 * S
    Y = 0.3 * I + 0.15 * S @ S
    A = X @ X.T + Y @ Y.T
    check(A, I[:, :1], "disk, slice")
    check(A, I[:, :3], "disk, 3 jets")
    rng = np.random.default_rng(2600 + n)
    Z = rng.normal(size=(n,n)) + 1j * rng.normal(size=(n,n))
    A = 0.012 * I + (Z @ Z.conj().T) / (9 * n)
    U, _ = np.linalg.qr(rng.normal(size=(n,n)) + 1j * rng.normal(size=(n,n)))
    check(A, U[:, :1], "complex, cyclic")
    check(A, U[:, :n//2], "complex, half")
    check(A, U, "complex, unrestricted")
