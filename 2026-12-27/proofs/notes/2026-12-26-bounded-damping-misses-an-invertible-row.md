# Bounded damping can miss an invertible scalar row

26 December 2026. Unconditional counterexample to a stronger lifting
assertion. It concerns even the restricted semigroup tests (3) in
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The row itself has a uniformly bounded inverse.

Use (MR1)–(MR4) of
[Mixed resolvents](2026-12-26-changing-the-law-by-a-mixed-resolvent.md).
For \(\nu\in\mathcal P_0\) allow the two orientations, reflecting
either coordinate to define \(C,Q_b,\nu_b\). We ask for a column
approximating division of 1 by \(F\) of the more special form
\[
             Y=\sum_i Q_{b_i}^{(i)} g_i,\qquad
       \sum_i\|g_i\|_{\nu_{b_i}^{(i)}}\le K,\qquad
                       |b_i|\le r<1,                            \tag{BD1}
\]
where the superscript chooses an orientation, the inputs are in
ordinary product Hardy space and \(K\) is fixed. Allow any count
and norm limits. This is stronger than a budget in \(L^2(\nu)\)
by (MR2).

For every \(0<a<1\) take the scalar rows and monomials
\[
      F=\frac{1+a p}{1+a},\qquad p=(zw)^D,\qquad
      D=n^2,\qquad n\to\infty .
\]
They have constant axes and the closed-bidisk gap
\((1-a)/(1+a)\). There are laws from (3) with the strongest
failure of (10) such that, for any \(K\) and even moving \(r\)
satisfying \(n(1-r)\to\infty\),
\[
              \liminf\inf_{Y\ {\rm in}\ (BD1)}
                      \|1-FY\|_\nu\ge a(1-a)>0.                 \tag{BD2}
\]
The same bound holds for mixtures in (BD1) with the stated
uniform control on \(|b_i|\). The proof also gives a necessary
order \(1-r=O_K(1/n)\) at a fixed error below \(a(1-a)\).

## 1. The weights and their low moments

Put \(s=1-1/n,\ l=n^4\), and take \(N>2l+10D\). Use
\[
 \rho(z,w)=1+2\Re\sum_{k=1}^l s^k(z\bar w)^k,\qquad
          d\nu=\rho\,d\tau_N ,
 \qquad (z,w)=(t^N,t^{N+1}),\quad t\ \text{Haar under }\tau_N .
\]
The error relative to the full Poisson kernel in absolute value
is at most \(2s^{l+1}/(1-s)\), so for large \(n\) the weight is
between \(1/(3n)\) and \(3n\). We may increase \(N\) to accommodate
any prescribed divergent envelope in Theorem 1 of Moving fibers.
The product law \(\rho\,dm_2\) and \(\nu\) both represent the
origin, by the Fourier support, and have mass one.

For each fixed \(T\), the mass on \(\rho>T\) tends to one.
Indeed \(t=w/z\) is Haar before weighting. The arc
\(|\arg t|\le n^{-1/2}\) has unweighted measure tending to zero,
and off the arc the Poisson tail is \(O(n^{-1/2})\) by integrating
\(C/(n|\arg t|^2)\). The uniform truncation error is negligible.
At fixed \(z\) each half-open cell of length \(1/N\) in turns
contains one root of weight \(\rho/N\). This proves the assertion
about (10).

In either orientation the symbol satisfies
\[
     [z^j v^k]\theta=[z^j v^k](s z v)
              \quad\text{if } j\le 2D\ \text{or } k\le 2D .     \tag{BD3}
\]
In the first orientation compute \(\int z^{-j}w^k\,d\nu\).
It can be nonzero only when \(|(k-j)N+k|\le l\). If one index
is at most \(2D\), this forces \(j=k\), since a larger \(k\)
than \(j\) costs at least \(N\), and for \(j>k\) the expression
has modulus at least \(N-k\). The diagonal moment is \(s^k\)
in the indicated range. In the opposite orientation the
expression is \((k-j)N-j\); the same conclusion follows or
one can use conjugation and interchange of the indices.
Thus the Herglotz series agrees with \((1+s z v)/(1-s z v)\)
on either initial strip, and formal series division preserves
this agreement. This proves (BD3).

## 2. Exact norm of a pairing

In either orientation, let \(e_j=z^{D+j}w^{D-j}\) for
\(0\le j\le D\), using the local coordinate order. Then
\(e_0=p\). By (BD3),
\[
 Ce_j=s e_{j+1}\ (j<D),\quad Ce_D=0,\quad
                  C^*C e_j=s^2 e_j\ (j<D).
\]
For the adjoint, only terms with \(z\)-degree at most \(2D\)
enter, which explains the two strips in (BD3). Use the polynomial
\(h=\sum_{j=0}^D s^j e_j\), so \((I-C)h=p\).
For \(g=(I-b C)u\), polarizing (MR2) gives
\[
 \langle Q_b g,p\rangle_\nu
       =\langle u,(I-C^*C)h\rangle_2,\qquad
       \|g\|_{\nu_b}^2=\langle (I-|b|^2 C^*C)u,u\rangle_2 .
\]
All \(u\in\mathscr H\) are allowed. Hence the exact squared norm
of this functional on the input ball of radius one is
\[
           \boxed{\displaystyle
       \frac{(1-s^2)(1-s^{2D})}{1-|b|^2s^2}+s^{2D}.}            \tag{BD4}
\]
This follows by diagonalizing on the orthonormal list \(e_j\).
The positive denominator operator is bounded below by
\(1-|b|^2\) and the list spans a reducing subspace for it.

Under (BD1) the pairing of \(Y\) with \(p\) is at most \(K\)
times the square root of (BD4) evaluated at \(r\). It tends
to zero in the range of (BD2). On the other hand
\(\langle 1/F,p\rangle_\nu=-(1+a)a\) by the geometric series,
since \(p\) has Haar law. Use
\(\|1-FY\|_\nu\ge(1-a)\|1/F-Y\|_\nu/(1+a)\).
This proves (BD2) and the quantitative necessity on \(r\)
follows from the same inequality and (BD4).

For comparison, (RH1) of
[the row Hankel condition](2026-12-26-a-row-hankel-bound-for-concentrated-laws.md)
is at least \(c_a\sqrt n\) on every good fiber. The constant
part of the row contributes zero. The monomial part maps the
first \(D\) negative modes isometrically in ordinary Haar norm
onto the polynomials through degree \(D-1\), up to its scalar
factor and rotation. Test with the desired output
\(n^{-1/2}\sum_{j<n}(\bar z w)^j\). Its conditional squared norm
is \(n^{-1}\sum_{i,j<n}s^{|i-j|}\ge n s^{n-1}\)
by the low moments just computed.

There is no lower bound here for unrestricted columns. The
actual inverse has norm at most \((1+a)/(1-a)\) for every test
and is itself in the algebra on restriction to the curve.
