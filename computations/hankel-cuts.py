"""Shifted Hankel matrices.

Shift relations, norming eigenvectors and rectangle norms for disjoint octaves.
The bidisk corona problem, (39.1.6), Proposition 24.1.6, (24.1.33).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import math
import numpy as np


def hilbert_block(d):
    i, j = np.indices((d, d))
    a = np.divide(1.0, np.abs(i-j), out=np.zeros((d, d)), where=i != j)
    lam, ev = np.linalg.eigh(a)
    return a / lam[-1], ev[:, -1], lam[-1]


def shifted_block(d, k):
    t = 2**np.arange(1, d+1)
    return t-k, t+k


def test_offsets(d):
    b, vec, _ = hilbert_block(d)
    h = (1 << (d+1))+1
    # One scalar-time shift on the row or column index must give
    # identical matrices if there is no missing corner at the top.
    a = np.zeros((h, d, h, d))
    for k in range(-h, h+1):
        r, c = shifted_block(d, k)
        ix = np.where(r >= 0)[0]
        jx = np.where(c >= 0)[0]
        if ix.size and jx.size:
            for i in ix:
                a[r[i], i, c[jx], jx] = b[i, jx]
    assert (a[-1] == 0).all() and (a[:, :, -1] == 0).all()
    assert np.max(np.abs(a[1:, :, :-1, :]-a[:-1, :, 1:, :])) == 0
    x = np.zeros((h, d))
    x[2**np.arange(1, d+1), np.arange(d)] = vec
    error = np.linalg.norm(a.reshape(h*d, h*d) @ x.ravel() - x.ravel())
    assert error < 1e-12
    print(f"d={d}, shifted Hankel relation exact, eigenvector error {error:.3g}")


def entry_norm(b, ii, jj, seen):
    if ii.size == 0 or jj.size == 0:
        return 0.0
    key = (ii[0], ii[-1], jj[0], jj[-1])
    if key not in seen:
        seen[key] = np.linalg.norm(b[np.ix_(ii, jj)], ord=2)
    return seen[key]


def verify_cuts(d):
    b, vec, scale = hilbert_block(d)
    h = 1 << (d+1)
    result = np.zeros((h+1, 4))
    seen = {}
    for k in range(-(1 << d), (1 << d)+1):
        r, c = shifted_block(d, k)
        ir, ic = np.flatnonzero(r >= 0), np.flatnonzero(c >= 0)
        for n in range(1, h+1):
            # For each fixed cut the exact rectangle norm must equal
            # the exact norm on the corresponding octave (shift identity).
            i = ir[r[ir] >= n]
            j = ic[c[ic] < n]
            b1 = entry_norm(b, i, j, seen)
            j1 = ic[(c[ic] >= n) & (c[ic] < 2*n)]
            b2 = entry_norm(b, ir, j1, seen)
            i2 = ir[r[ir] < n]
            j2 = ic[c[ic] >= n]
            b3 = entry_norm(b, i2, j2, seen)
            j3 = ir[(r[ir] >= n) & (r[ir] < 2*n)]
            b4 = entry_norm(b, j3, ic, seen)
            result[n] = np.maximum(result[n], [b1, b2, b3, b4])
    spread = np.max(np.ptp(result, axis=1))
    assert spread < 1e-12
    print(f"d={d}, exhaustive cuts discrepancy {spread:.3g}, "
          f"max={result.max():.6f}, unscaled={result.max()*scale:.5f}")


if __name__ == "__main__":
    for d in [3, 4, 5]:
        test_offsets(d)
    for d in [3, 4, 5, 6, 7]:
        verify_cuts(d)
    print("d  norm(A)  max ordered cut (k=0)   max column   log2(d)*max column")
    for d in [8, 16, 32, 64, 128, 256, 512]:
        b, v, scale = hilbert_block(d)
        cut = np.linalg.norm(b[:d//2, d//2:], ord=2)
        column = np.linalg.norm(b, axis=0).max()
        print(f"{d:3d}  {scale:7.3f}  {cut:9.6f}  {column:9.6f}  {math.log2(d)*column:8.4f}")
