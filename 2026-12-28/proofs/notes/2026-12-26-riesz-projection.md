# A lacunary obstruction to recovering the two exterior sectors

26 December 2026, approximation track. The obstruction below concerns
arbitrary symbols. It does not furnish an example of corona failure.

## The exact pair problem for a homogeneous test

Write \(z=t,w=tu\), with independent variables \(t\) Haar and \(u\)
of law \(\nu=W\,dm\), where \(W\) is individually bounded above and
below by positive numbers. Let \(F=(f_1,f_2)\) be a bidisk algebra
row with \(\delta\le |F|\le1\) on the closed bidisk. Choose a fixed
algebra inverse \(G\). Take bounded inverses \(H_t,H_z,H_w\)
analytic in the indicated variable with the other variable fixed
(\(u,w,z\) respectively). They have uniform bounds by the disk
corona theorem. Weakly measurable choices suffice. Alternatively use
a finite cover of the parameter circle, correcting fixed disk solutions
on each arc by division by their pairing and partitioning the parameter.
Set \(N=(-f_2,f_1)^T\) and write
\[
 G-H_t=N C,\quad H_z-H_t=N B_z,\quad H_w-H_t=N B_w .
\]
The coefficients are determinants of solution columns since
\(\det(H_t,N)=1\). Thus \(C\) is analytic in \(t\) and the two \(B\)'s
are uniformly bounded. Also \(C-B_z=\det(H_z,G)\) is analytic in
\(z\) and \(C-B_w=\det(H_w,G)\) is analytic in \(w\).
In total slot \(n\), \(t^n u^k=z^{n-k}w^k\). Consequently for \(n\ge0\)
\[
 C_n=P_{>n}(B_z)_n+P_{<0}(B_w)_n+p_n,\qquad
 p_n\in E_n=\operatorname{span}\{1,u,\ldots,u^n\}.               \tag{RP1}
\]
The projections here are ordinary Haar Fourier projections in \(u\).

Let \(R\) be the square root of
\[
   \sum_{n\ge0}{\rm dist}_{L^2(\nu)}^2
   \big(P_{>n}(B_z)_n+P_{<0}(B_w)_n,E_n\big).                  \tag{RP2}
\]
It equals the distance of \(C\) to the physical Hardy space, by
orthogonality in \(t\) and completeness of the homogeneous polynomials.
Every algebra inverse is \(G+N h\) with \(h\) in the algebra, by the same
determinant identity. The infimum of their weighted norms lies between
\(\delta R-\|H_t\|_\infty\) and \(R+\|H_t\|_\infty\). In particular a
uniform bound for (RP2) on these symbols is equivalent to uniform
**exact Hilbert division of 1** for pairs on this family of weights.
This does not identify a necessary criterion for approximate division.

## Arbitrary bounded symbols give an unbounded answer

For every \(d\ge1\) there are a strictly positive polynomial weight
of integral one and a trigonometric polynomial \(B_z(t,u)\), analytic
in \(t\) and of norm at most one, such that with \(B_w=0\)
\[
                R\ge c\sqrt d.                                \tag{RP3}
\]
These symbols even admit a (nonuniformly bounded) \(C\) satisfying
the indicated three analyticity constraints. The construction does
not give the determinant identities with a common corona row.

Fix an integer \(L\ge64\) divisible by four, \(N_j=L^j\),
\(n_j=N_j/4\). Use
\[
 W_k=\prod_{l=1}^k(1+\tfrac12\cos(N_l\theta)),\quad
 u=e^{i\theta},\quad W_0=1,\quad W=W_d,\quad
 x_j=u^{2n_j}W_d .
\]
Constant terms factor in products of polynomials of degrees at most
two in their respective \(u^{N_l}\), since the highest nonzero
frequency dominates the sum of the preceding ones.
In particular \(\int W_k\,dm=1\). The Fourier support of \(x_j\)
misses \([0,n_j]\). Terms through \(j-1\) have displacement at most
\(N_j/(L-1)\) and each later increment has displacement at least
\(N_j(1-1/(L-1))\). Thus \(u^{2n_j}\) is a unit vector orthogonal
to \(E_{n_j}\) for the weight \(W\). Moreover
\[
 \operatorname{Re}\big(u^{-2n_j}P_{>n_j} x_j\big)
      =W_{j-1}+\tfrac12(W_d-W_{j-1})
      =\tfrac12(W_d+W_{j-1}).                                 \tag{RP4}
\]
Indeed each later real increment has its positive and negative halves
on the two separate sides of the gap after modulation.

There are disjoint measurable sets \(D_j\) such that
\[
             \sum_{j=1}^d\int_{D_j}W_{j-1}\,dm\ge c_0d.        \tag{RP5}
\]
To see this, Taylor's theorem on \([-1/2,1/2]\) gives a positive
polynomial majorant \(1+x/4-c_1 x^2\) for \(\sqrt{1+x/2}\) on
\([-1,1]\), with an absolute \(c_1>0\). Constant term factorization
then gives
\(\int\sqrt{W_iW_j}\,dm\le(1-c_1/2)^{j-i}\) for \(i<j\).
Select indices \(j=1,1+h,\ldots\le d\) with a fixed \(h\) so large
that the sum of positive powers of \((1-c_1/2)^h\) is at most \(1/2\).
Partition by the maximizing selected \(W_{j-1}\), assigning ties
to the first index and leaving the other sets empty. The difference
between the sum and the maximum is at most the sum of pairwise minima,
bounded in integral by half the number selected. This gives (RP5).

Now take \(B_z=\sum_j t^{n_j} u^{2n_j}\mathbf1_{D_j}(u)\).
It has norm at most one. Pair the \(j\)-th projected coefficient
with \(u^{2n_j}\) for \(W\,dm\), moving the projection to \(x_j\)
in Haar measure. By (RP4) the real part is at least
\(\tfrac12\int_{D_j}W_{j-1}\,dm\). Summing and using Cauchy–Schwarz
proves (RP3). Convolving the indicators with the same angular Fejér
kernel preserves the norm bound by positivity, and for each finite
\(d\) gives the assertion with polynomials by taking the order high
enough. Taking \(C_n=P_{>n}(B_z)_n\) at these slots and zero otherwise
verifies the three analyticity constraints directly.

The same obstruction applies to smooth compactly supported Fourier
multipliers equal to one on \([1.8,2.2]\) and zero outside \((1.5,2.5)\)
in the variable \(k/n_j\). Their adjoints on \(x_j\) recover exactly
\(u^{2n_j}W_{j-1}\). In particular the failure in this test does
not require a sharp edge. A proof based on (RP1) for dense angular
supports would have to use extra structure of the two symbols or
a different approximation objective.
