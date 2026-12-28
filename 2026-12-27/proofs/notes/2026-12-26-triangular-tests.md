# Finite triangular tests with an exact fixed-budget formula

26 December 2026. Research draft. These are reductions. The uniform
lower bounds at the end remain open. Use the gap and row conventions
of the [live supplement](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
and \(A=A(\mathbb D^2)\). In particular the gap is on the parent
bidisk row, and budgets are Hilbert norms of columns. The model is
motivated by the constrained homotopy in
[Clustered directions](2026-12-26-clustered-directions.md), Section 2.

## 1. Statement

Let \(J_h\) be the nilpotent forward shift on the first \(h\) Hardy
coefficients. For arbitrary positive integers \(d,h,M\) and a strictly
upper triangular contraction \(S=(s_{ij})_{0\le i,j<d}\), put
\[
 U=I_d\otimes J_h^M,\qquad
 V=\sum_{0\le i<j<d} s_{ij}\, e_i e_j^*\otimes J_h^{\,1+j-i}.
 \tag{T1}
\]
Write \(P_M\) for projection onto the first \(\min(M,h)\) coefficients
in each component. These are commuting nilpotent contractions. Indeed
the untruncated pair on \(H^2(\mathbb C^d)\) is multiplication by
\(t^M\) and \(C(t)\), with
\[
            C_{ij}(t)=s_{ij} t^{1+j-i}\quad(i<j),\qquad
            C(t)=D(t)^{-1}\,tS\,D(t)\quad(t\ne0),\qquad
            D(t)=\operatorname{diag}(1,t,\ldots,t^{d-1}).
\]
All other entries are zero. The boundary matrix has norm \(\le1\),
and \(C\) even vanishes to order at least two at zero.
The finite-dimensional adjoints are the restrictions to the first
\(h\) coefficients. In particular \(P_M=I-UU^*\).

For every fixed \(F\in A^{1\times m}\) and every \(0<K<\infty\),
\[
 \boxed{\displaystyle
 \sup_{\nu\in\mathcal P_z} b_K(F,\nu)
 =
 \sup_{\substack{d,h,M,S\ \text{as in (T1)}\\\|y\|\le1}}
 \big(\|P_M y\|-K\|F(U,V)^*y\|\big).}
 \tag{T2}
\]
The vector zero is allowed. Equivalently the right side is the supremum
over these matrices and unit \(x=P_M x\) of
\(\inf_{\|g\|\le K}\|x-F(U,V)g\|\).
This equivalence is Hilbert ball separation, maximizing the real part
of \(\langle x,y\rangle\) over such \(x\). The statements also hold
for the infinite Hardy time variable in place of the finite truncations.

There is a different test for the exact uniform problem. For each
fixed admissible \(F\),
\[
 \boxed{\displaystyle
 \inf_{G\in A^m,\ FG=1}\|G\|_\infty
    =\left(\inf_{\substack{d,h,M,S\ \text{as in (T1)}\\\|y\|=1}}
                         \|F(U,V)^*y\|\right)^{-1}.}
 \tag{T3}
\]
In (T3) the size of the first block of \(y\) is irrelevant.
The same parent row appears on both sides of each formula.

## 2. The easy inequalities

For the untruncated pair, a unit vector \(x=P_Mx\) gives a
probability \(\nu\in\mathcal P_z\) such that, for every algebra column \(a\),
\[
 \|a(t^M,C(t))x\|_{H^2}^2\le\int |a|^2 d\nu,\qquad
 \int g\,d\nu=\langle g(t^M,C(t))x,x\rangle\quad(g\in A).
 \tag{T4}
\]
Use inner products linear in the first variable.
For almost every \(t\in\mathbb T\), the contraction \(C(t)\)
has a unitary dilation on a larger space. A spectral measure against
\(x(t)\) has total mass \(\|x(t)\|^2\) and moments
\(\langle C(t)^k x(t),x(t)\rangle\) for \(k\ge0\).
These moments and their conjugates determine a measurable field of
measures, by trigonometric approximation. Alternatively use the
nonnegative density given by the real part of
\(\langle (I+\bar w C(t))(I-\bar w C(t))^{-1}x(t),x(t)\rangle\)
in \(w\), a finite series by nilpotence. Integration with first variable
\(t^M\) gives (T4) by compression and orthogonality to \(t^M H^2\).
For the finite pair, extend \(x\) by zero, and project column outputs
onto the first \(h\) coefficients. The first inequality still holds,
and the holomorphic moments are unchanged.

Given a feasible column in \(b_K(F,\nu)\), act on \(x\) by that column
and use (T4) also on its scalar residual. This proves that the right
side of (T2) is no larger than the left. For (T3), the norm of every
column under (T1) is at most its supremum norm by the disk functional
calculus and truncation. Test any algebra inverse.

## 3. Embedding disk multipliers by a strictly upper triangular contraction

Let \(A(s)=\sum_{k\ge0} A_k s^k\) be any analytic \(n\)-square
contraction. Given integers \(q,L\ge1\), choose
\(M=(n+1)q,\ d=LM\). In the \(c\)-th block of size \(M\),
\(0\le c<L\), use active positions
\[
         i=cM+n l+a,\qquad 0\le l<q,\quad 0\le a<n .
\]
Leave all other positions inactive. Define \(S\) by
\[
 S_{(c,l,a),(c+k,l+1,b)}=(A_k)_{ab}
       \quad (k\ge0,\ c+k<L,\ l+1<q)
 \tag{T5}
\]
and zero elsewhere. This is strictly upper triangular even when
\(k=0\), since then the index increases by at least one. Its norm
is at most one. On the active subspace it is the tensor product,
after reorder, of the backward shift of length \(q\) and the
block upper triangular Toeplitz compression with entries \(A_k\).
Reversing the order of the \(c\)-blocks in the latter gives a
compression of the contractive multiplier \(M_A\).

On \(H^2(\mathbb C^n)\) define an isometry \(\mathcal J\) into
\(H^2(\mathbb C^d)\) by zero on inactive positions and
\[
  (\mathcal J X)_{c,l,a}(t)=(Lq)^{-1/2}\,t^{r_{l,a}} X_a(t^M),
 \qquad
 r_{l,a}=(n+1)(q-1)+n-1-(n+1)l-a .
 \tag{T6}
\]
All offsets belong to \([0,M-1]\). Hence
\[
 M_{t^M}^*\mathcal J=\mathcal J M_s^*,\qquad
                 \|P_M\mathcal J X\|=\|X(0)\| .
 \tag{T7}
\]
The other adjoint intertwining holds in the limit:
\[
   \|M_C^*\mathcal J X-\mathcal J M_A^* X\|\longrightarrow0
                 \quad (L,q\to\infty)
 \tag{T8}
\]
for every fixed \(X\). In fact
\(1+j-i=1+kM+n+b-a\) in (T5) and
\[
 r_{l,a}-(1+j-i)=r_{l+1,b}-kM.
\]
Consequently on output \((c',l',b)\) with \(l'\ge1\) the formula
for \(M_A^* X\) is reproduced except that only \(k\le c'\)
is used. At \(l'=0\) the output is zero. If \(X\) has degree \(\le D\),
each omitted tail from \(k\ge c'+1\) has norm at most
\((D+1)\|X\|\) before the normalization by using each coefficient
separately, and is zero for \(c'\ge D\). Thus the squared
error is at most
\[
             \big(q^{-1}+(D+1)^2 D/L\big)\|X\|^2 .
\]
Only the latter coarse bound for a partial tail is used. Polynomial
density and contractivity give (T8) for all \(X\).
Applying (T7)–(T8) repeatedly to the finitely many vectors in a fixed
polynomial yields the same approximate adjoint intertwining for
\(F(s,A(s))\) and \(F(t^M,C(t))\), entry by entry.
Uniform polynomial approximation then works for \(F\) in the algebra.
The orders of approximation depend on \(F\) and the vector,
which is allowed for the suprema in (T2) and (T3). For finite time
truncate \(\mathcal J X\) at sufficiently large \(h\).
No additional operator error is needed beyond truncating the input
because the adjoint leaves the initial coefficient subspace invariant.

It also suffices to test a special class of partial isometries in (T1).
For any of the original \(d\)-dimensional contractions, replace it by
\[
              \widehat S=
 \begin{pmatrix}0&(I-S^*S)^{1/2}\\0&S\end{pmatrix}.
 \tag{T9}
\]
This matrix is strictly upper triangular and
\(\widehat S^*\widehat S=0\oplus I_d\).
The last \(d\) components are invariant for the adjoints of the new
pair and give exactly the old adjoint pair, because the differences
of the indices have not changed. The first \(M\) time indices are
unchanged as well. Hence (T2)–(T3) only need such partial isometries.

## 4. Passing from disk multipliers to the two suprema

The embedding also tests arbitrary multiplicity for a *single* vector.
Suppose \(A(s)\) is an analytic contraction on a Hilbert space \(E\).
Approximate \(X\in H^2(E)\) by a polynomial and \(F\) by a polynomial
on the closed bidisk. To reproduce its adjoint action on a polynomial
\(X\) of degree \(D\), use a finite-dimensional subspace containing
the coefficients of \(X\) and all their images under words of length
up to the \(w\)-degree of that polynomial row in the operators
\(A_k^*,\, k\le D\). Compression gives a finite analytic contraction,
and all these adjoint actions are unchanged. Only finitely many words
are used. The errors from the two polynomial approximations are
controlled by contractivity. The value at zero is also preserved
up to the polynomial approximation error.

For any probability \(\sigma\) with density bounded above and below by
positive constants, let \(\mathcal H\) be the analytic closure in
\(L^2(\sigma)\). The \(z\)-shift is pure by equivalence to the ordinary
product norm. Its Wold model is \(H^2(E)\) and \(M_w\) is an analytic
contractive multiplier \(A(s)\), since it commutes with the shift.
Thus every adjoint action \(M_F^* x\) here and every norm of the
projection of \(x\) on \(\ker M_z^*\) are tested to arbitrary accuracy
by (T1), by Section 3. For measures in \(\mathcal P_z\), the function
1 belongs to this wandering subspace. Ball separation gives
\[
 b_K(F,\sigma)=
 \sup_{\|x\|\le1}\big(\Re\langle 1,x\rangle-K\|M_F^*x\|\big)
 \ \le\ \text{the right side of (T2)} .
\]
The same argument applies directly to the semigroup measures in
Theorem 1 of the supplement since their \(z\)-isometry is pure.
In fact after pulling back to the circle their norms are equivalent
to an ordinary analytic semigroup norm, and multiplication by \(t^N\)
is pure.

Here is an independent regularization for arbitrary \(\nu\in\mathcal P_z\).
Convolve with strictly positive polynomial approximate identities on the
torus to obtain regular probabilities \(\sigma_j\in\mathcal P_z\).
For feasible algebra columns \(g_j\) for the regular probabilities,
take their rotational averages \(a_j\) against the same kernels, in
the convention \(\int f\,d\sigma_j=\iint f(\gamma x)\,d\kappa_j(\gamma)d\nu(x)\).
Then \(\|a_j\|_\nu\le K\), and the residual is bounded by
\[
 \|1-Fa_j\|_\nu\le\|1-Fg_j\|_{\sigma_j}
  +K\left(\int\|F(\gamma\cdot)-F\|_\infty^2\,d\kappa_j(\gamma)\right)^{1/2}.
\]
For the second term apply Cauchy–Schwarz in the rotation variable
before the \(L^2(\nu)\) norm. The final factor tends to zero for
fixed \(F\). This proves (T2) with the same \(K\), without a
budget enlargement.

For (T3) let the infimum on its right before inversion be \(c>0\).
The lower bound is available for every regular \(\sigma\) by the
same Wold argument, now without restriction on its moments.
The standard Hilbert right inverse
\(M_F^*(M_F M_F^*)^{-1}\) solves the equation with input 1 at
cost \(1/c\). This gives algebra solutions at costs arbitrarily
close in that Hilbert norm. Indeed approximate by algebra columns
and correct their residual by a fixed individual algebra inverse
of \(F\), which exists by the maximal ideal space of \(A\).
For arbitrary \(\sigma\) first smooth it, use the same rotational
averaging estimate as above and again correct by the individual
inverse. Thus for every probability the infimum of the squared
\(L^2\) norms of exact algebra solutions is at most \(1/c^2\).
Convex minimax against the weak-star compact probabilities yields
the supremum norm assertion. Equivalently, separate the convex
upper set of continuous functions majorizing \(|G|^2\) for such
solutions from the open set of functions strictly below a proposed
constant \(>1/c^2\). The separating functional must be positive,
hence after normalization a probability, a contradiction.
The case \(c=0\) cannot occur for an individual admissible algebra
row, by the easy inequality and its individual inverse.

## 5. What the formulas ask for

For fixed \(m,\delta\), take arbitrary sequences of the finite tests
(T1) and admissible parent rows. The quadratic approximation in (3)
of the supplement with one budget per accuracy is equivalent to
\[
       \|y\|=1,\quad \|F(U,V)^*y\|\to0
                 \quad\Longrightarrow\quad \|P_My\|\to0 .
 \tag{T10}
\]
Indeed a positive limiting projection norm defeats every fixed
budget. Conversely if the implication holds, for each positive
tolerance the projection is smaller than that tolerance once the
adjoint error is below some fixed positive number. A sufficiently
large fixed budget handles all remaining unit vectors in (T2).
The full corona bound asks that the hypotheses on the left of
(T10) be impossible, by (T3).
In this model the matrix \(S\) is fixed in the disk variable and
strictly upper triangular. Multiplication by \(D(t)\) identifies
the untruncated test with \(F(t^M,tS)\) on
\(\bigoplus_{j<d} t^j H^2 e_j\). Without the subspace constraint
the estimate holds by the unconstrained homotopy of Section 2 of
the preceding draft, applied to \(F(t^M,w)\). The first \(M\)
time coefficients on the constrained space must be taken *after*
undoing \(D\). No estimate uniform in \(M\) for (T10) has been proved.

### Finite consistency checks

The standalone [NumPy check](../../tmp/pdfs/verify_triangular_tests_20261226.py)
constructs (T5)–(T6) explicitly and applies the adjoints by shifting
the scalar coefficients. In the eight sample cases, including \(q=1\),
\(L=1\) and block size greater than the polynomial degree, the largest
discrepancy between the squared error in (T8) and the sum of the two
omitted boundary terms was below \(3\cdot10^{-17}\).
Thirteen quadrature tests of the polynomial remainder metric from
the preceding draft had Gram residual below \(7\cdot10^{-16}\).
These are index and normalization checks only. The arguments for
arbitrary parameters are in the proofs above.

