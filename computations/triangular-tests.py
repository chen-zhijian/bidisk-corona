"""Triangular supports and quotient metrics.

Squared errors for delays and Gram residuals in polynomial remainders.
The bidisk corona problem, Proposition 11.4.3, (11.4.21), (11.4.24), (11.4.15), (11.4.16).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np

rng = np.random.default_rng(310051)


def sample_complex(shape):
    return rng.standard_normal(shape) + 1j * rng.standard_normal(shape)


def check_timing(n, degree, q, L):
    # A is contractive by the triangle inequality.
    A = sample_complex((degree+1, n, n))
    A /= sum(np.linalg.norm(a, 2) for a in A)
    X = sample_complex((degree+1, n))
    X /= np.linalg.norm(X)
    M = (n + 1) * q
    d = L * M
    h = (degree + 1) * M
    S = np.zeros((d, d), dtype=complex)
    for c in range(L):
        for ell in range(q-1):
            i = c*M + n*ell
            for k in range(min(degree+1, L-c)):
                j = (c+k)*M + n*(ell+1)
                S[i:i+n, j:j+n] = A[k]
    assert np.linalg.norm(np.tril(S)) == 0
    assert np.linalg.norm(S, 2) < 1 + 1e-12

    def embed(x):
        Y = np.zeros((d, h), dtype=complex)
        for c in range(L):
            for ell in range(q):
                for a in range(n):
                    i = c*M + n*ell + a
                    r = (n+1)*(q-1)+n-1-(n+1)*ell-a
                    Y[i, r::M] = x[:, a] / np.sqrt(L*q)
        return Y

    Y = embed(X)
    assert abs(np.linalg.norm(Y) - 1) < 1e-12
    assert abs(np.linalg.norm(Y[:, :M])-np.linalg.norm(X[0])) < 1e-12
    Xt = np.zeros_like(X)
    Xt[:-1] = X[1:]
    Yt = np.zeros_like(Y)
    Yt[:, :-M] = Y[:, M:]
    np.testing.assert_allclose( Yt, embed(Xt), atol=1e-13)
    AstarX = np.zeros_like(X)
    terms = []
    for k in range(degree+1):
        term = np.zeros_like(X)
        term[:degree+1-k] = X[k:] @ A[k].conjugate()
        terms.append(term)
        AstarX += term
    VstarY = np.zeros_like(Y)
    for i, j in zip(*np.nonzero(S)):
        shift = 1 + j - i
        if shift < h:
            VstarY[j, :-shift] += S[i, j].conjugate() * Y[i, shift:]
    measured = np.linalg.norm(VstarY-embed(AstarX))**2
    predicted = np.linalg.norm(AstarX)**2 / q
    for c in range(min(L, degree)):
        predicted += (q-1)/(q*L)*np.linalg.norm(sum(terms[c+1:]))**2
    assert abs(measured-predicted) < 1e-12
    return abs(measured-predicted)


def check_remainder(deg):
    # Sample distinct clusters to test the compression with the quotient metric.
    eta = (1-rng.uniform(.08, .32, size=deg))*np.exp(2j*np.pi*np.arange(deg)/deg)
    angles = np.linspace(0, 2*np.pi, 8192, endpoint=False)
    u = np.exp(1j*angles)
    p = np.polynomial.polynomial.polyfromroots(eta)
    on_circle = np.polynomial.polynomial.polyval(u, p)
    metric = np.abs(on_circle)**(-2)
    metric /= metric.sum()
    V = np.vander(u, deg, increasing=True)
    gram = V.conjugate().T @ (metric[:, None] * V)
    rem = np.zeros((deg, deg), dtype=complex)
    rem[1:, :-1] = np.eye(deg-1)
    rem[:, -1] = -p[:-1]
    mult = V.conjugate().T @ ((metric*u)[:, None] * V)
    err = np.linalg.norm(gram@rem-mult)
    assert err < 1e-10
    D = np.linalg.cholesky(gram).conjugate().T
    assert np.linalg.norm(D@rem@np.linalg.inv(D), 2) < 1 + 1e-10
    return err


if __name__ == "__main__":
    timing = [check_timing(*args) for args in [
        (1, 0, 1, 1), (2, 4, 1, 4), (2, 6, 4, 1), (2, 5, 3, 9),
        (3, 5, 2, 6), (3, 7, 4, 5), (4, 3, 5, 7), (2, 9, 7, 8),
    ]]
    remainder = [check_remainder(d) for d in range(1, 14)]
    print("timing tests", len(timing), "maximum squared error discrepancy", max(timing))
    print("quotient tests", len(remainder), "maximum Gram residual", max(remainder))
