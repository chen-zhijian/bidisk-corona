# Approximation when the row has few conditional values

26 December 2026. Approximation track. The only corona input in this
argument is the one-variable disk theorem. We use a finite matrix of
moments, a subharmonic maximum argument at changes of rank, and the
gap on the parent bidisk.

## 1. Result

Write \(A=A(\mathbb D^2)\). Fix \(m,d\ge1\) and \(0<\delta<1\).
Take \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\) on the whole
closed bidisk and any probability \(\nu\in\mathcal P_z\) on its torus,
so \(\int z g\,d\nu=0\) for \(g\in A\). Disintegrate it over the Haar
first marginal as \(dm_1(\zeta)d\nu_\zeta(w)\) and use \(C\) for
conditional expectation in \(w\). Define
\[
 e_d(F,\nu)=\int\inf_{|v_i|\le1,\ 1\le i\le d}
                 \int \min_i |F(\zeta,w)-v_i|\,d\nu_\zeta(w)
                                                      \,dm_1(\zeta).
\]
The infimum is measurable by using countably many centers. For every
\(\epsilon>0\) there are \(K<\infty,\ \eta>0\), depending only on
\(m,\delta,d,\epsilon\), such that
\[
 \boxed{\qquad e_d(F,\nu)\le\eta\quad\Longrightarrow\quad
        b_K(F,\nu)\le\epsilon .\qquad}                           \tag{FV1}
\]
Here \(b_K\) is the infimum of \(\|1-FG\|_{L^2(\nu)}\) over
algebra columns of \(L^2(\nu)\) norm at most \(K\). The points in
the definition of \(e_d\) are row **values**, with no required
analytic dependence, separation or lower bound on their masses.

In particular any number of moving sheets may occur, with any weights,
if all but a vanishing mean mass is carried on at most \(d\) of them
along a sequence and the budgets tend to infinity. The same conclusion
holds for a union of \(d\) clusters of small oscillation of the row.
For the semigroup test (3) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
use the conditional probabilities at fixed \(z=t^N\) whenever the
curve law is in \(\mathcal P_z\). Restrict the algebra column to
\((t^N,t^{N+1})\) to obtain the same budget. No dependence on the
number of roots \(N\) is introduced. The integer \(d\) must be fixed.
The theorem is not a uniform assertion as \(d\to\infty\).

## 2. A scalar fact about finite matrices

Let \(K\) be a compact set of complex symmetric \(s\times s\)
matrices \(H\) together with columns \(v\in\mathbb C^s\).
Assume \(v=Hc\) for a column \(c\) of norm at most a common constant
at each point. The column need not be a continuous choice. Define
\[
                         g(H,v)=v^{\mathsf T}c .
\]
Use the bilinear transpose throughout. This is independent of the
choice since \(H\) is symmetric. Compactness of the allowed columns
proves continuity by subsequences. For either sign and any \(\tau>0\)
there is a real continuous plurisubharmonic function on an open
neighborhood of \(K\) approximating \(\pm\Re g\) within \(\tau\)
on \(K\).

Here are details of this last assertion. They apply also to a compact
parameter set with holomorphic matrix entries and column entries,
and continuous real target \(u\) given on each rank stratum by the
real part of the formulas below, with either sign. At rank zero
the target is zero. Suppose the maximal rank on \(K\) is \(k>0\).
For every nonzero \(k\)-minor \(\Delta_{I,J}=\det H_{I,J}\), the
formula on \(K\) is
\[
                  g=v_J^{\mathsf T} H_{I,J}^{-1} v_I .
\]
Indeed columns indexed by \(J\) span the range, so one can use a
solution supported on \(J\), without any norm restriction for this
formula. Write \(u_i\) for the signed real part of the corresponding
rational function on its open set of definition. Use normalized
minors \(D_i=\Delta_{I,J}/C\) with \(q=\max |D_i|\le1\) on \(K\).

On the compact part \(q=0\) use induction with accuracy \(\tau/16\).
Subtract \(\tau/3\) from that approximant to obtain \(U_0\) with
\[
                 u-\tau/2<U_0<u-\tau/4
                   \quad\text{on }K\cap\{q\le 2a\}
\]
for some \(0<a<1/2\), with \(U_0\) defined near this part.
If \(q=0\) is absent, take \(2a<\min_K q\) and omit \(U_0\).
Take \(\lambda>0\) with \(\lambda\log a>-\tau/8\), and then
\(0<b<a\) with \(\lambda\log b<-\tau\). Take the maximum of the
following terms wherever indicated:
\[
     U_0\quad(q<a),\qquad
     u_i+\lambda\log|D_i|\quad (|D_i|>b).
\]
At \(q=a\) the dropped \(U_0\) is strictly dominated by a remaining
term. At \(|D_i|=b\) the dropped term is strictly dominated by
\(U_0\) if \(q<a\), and by a maximizing minor otherwise.
These comparisons hold on \(K\) at the transition surfaces and
persist locally by continuity. In particular near each point of
\(K\) a fixed finite maximum of continuous plurisubharmonic functions
gives this expression, ignoring any terms that switch there.
It gives the required approximation on \(K\). This proves the fact,
including when several minors disappear together.

## 3. Bounded analytic observations of a hypothetical obstruction

Suppose (FV1) fails. There are tests indexed by \(j\) with \(e_d\to0\)
and errors bounded below by a fixed \(\epsilon>0\) at budgets tending
to infinity. Pass to the closure \(\mathcal H=\overline A^{L^2(\nu)}\),
which preserves the infimum by approximation and scaling. By separation
of the image of a Hilbert ball there are unit vectors \(y\in\mathcal H\)
with
\[
         \Re\int\bar y\,d\nu\ge\epsilon,\qquad
           h=M_F^*y,\quad \|h\|_2\longrightarrow0 .
\]
Equivalently \(\bar y F-h^*\) annihilates every analytic column.
Choose a large **fixed** \(M\), and an analytic outer function \(a\)
in the first disk, positive at zero, with boundary modulus
\[
             \min\{1,M/(\|y\|_\zeta+\|h\|_\zeta)\},\qquad
                   \|y\|_\zeta=(C|y|^2)^{1/2}.
\]
Use 1 at a zero denominator. Since \(-\log a(0)\le
2(1+\|h\|_2^2)/M^2\), we have \(\|a-1\|_2^2\le2(1-a(0))\).
Increase \(M\) so that
\[
 Y=a\bar y,\quad D=a h^*,\qquad
           \Re\int Y\,d\nu\ge\epsilon/2,\quad
 \|Y\|_\zeta+\|D\|_\zeta\le M,\qquad \|D\|_2=o(1).              \tag{FV2}
\]
Annihilation persists by radial approximation and the Haar marginal.

For any algebra column \(G\) the function
\[
                 L(G)=C[(Y F-D)G]
\]
is the boundary value of a bounded analytic disk function vanishing
at zero, since all its nonpositive coefficients vanish. We use the
same symbol for its disk extension. It satisfies
\[
          L(G)(t)=L(G(t,\cdot))(t),\quad
          \|L_t\|\le M,\qquad
     L_t(B)=L(B(w))(t),\quad B\in A(\mathbb D)^m.                \tag{FV3}
\]
Indeed subtract the frozen column and factor \(z-t\). Throughout,
these are linear functionals on disk algebra columns in \(w\) with
the uniform Euclidean norm.

For each nonzero multi-index \(\alpha\) choose \(i\) with \(\alpha_i>0\)
and put \(G_\alpha=e_i F^{\alpha-e_i}\), where the two \(e_i\)'s
denote the unit column and the unit multi-index as appropriate.
Set
\[
 a_\alpha(t)=L(G_\alpha)(t),\qquad
       \ell_{\alpha,t}(b)=L(G_\alpha\,b(w))(t).
\]
All are bounded analytic observations for each fixed \(b\) in the
unit ball of the disk algebra. At each boundary fiber their values
are within \(\|D\|_\zeta\) of \(C[Y F^\alpha]\) and
\(C[Y F^\alpha b]\), respectively, almost everywhere for each
chosen \(b\).

## 4. Pointwise linear algebra in the disk

Write \(q(\zeta)\) for the integrand defining \(e_d\), and let
\[
            \Omega=P[\sqrt q+\|D\|_\zeta]
\]
be the positive harmonic Poisson extension. Then \(\Omega(0)=o(1)\).
For \(1\le|\alpha_i|\le d+1,\ 1\le i\le d+1\), and disk algebra
functions \(b_j\) of norm at most one, one has
\[
       |\det(\ell_{\alpha_i,t}(b_j))_{i,j=1}^{d+1}|
                        \le C_{M,m,d}\Omega(t).                  \tag{FV4}
\]
On the boundary replace each \(F^\alpha\) under the integral by
the same monomial on a nearest center. Since the monomials are
uniformly Lipschitz here and distances are at most 2, the entry
error is \(O_{M,d}(\sqrt q+\|D\|_\zeta)\) by Cauchy–Schwarz.
The replacement matrix is a sum of at most \(d\) rank-one matrices.
Boundedness gives the estimate for the determinant on the boundary.
Poisson majorization applies since the original determinant is
analytic. This proves (FV4) uniformly in the choices of \(b_j\),
without any interchange of uncountable boundary exceptional sets.

At every \(t\) take a frozen disk inverse \(R(w)\) of
\(f=F(t,\cdot)\), in the algebra with \(\|R\|\le C_\delta\).
This follows from the disk theorem and individual radial
approximation with scalar correction. Define a disk algebra
functional \(\phi(u)=L_t(Ru)\). For every disk column \(B\),
\[
      |L_t(B)-\phi(fB)|\le C_{\delta,m}\Omega(t)\|B\|_\infty .
                                                                    \tag{FV5}
\]
In fact \(B-R(fB)\) is the value at \(z=t\) of the column
\(J(z,w)=(F(z,w)R(w)) B(w)-R(w)(F(z,w)B(w))\).
It has \(FJ=0\) and norm at most \(2C_\delta\|B\|_\infty\).
Use (FV3) and \(L(J)=-C[DJ]\). Thus
\(\|\ell_{\alpha,t}-f^\alpha\phi\|\le C\Omega(t)\), where
\((f^\alpha\phi)(u)=\phi(f^\alpha u)\). In particular
\(a_\alpha(t)\) is within \(C\Omega(t)\) of \(\phi(f^\alpha)\)
for every positive degree under consideration.

Consider any sequence of tests and points with \(\Omega(t)\to0\).
The following argument also allows repetitions of a test.
For every formal polynomial \(P\) in \(m\) variables, pass on a
subsequence to the limits of \(\|P(f)\phi\|\) and \(\phi(P(f))\).
This can first be done for countably many rational complex
coefficients, then by density in each degree and the uniform norm
bounds. The first limit defines a seminorm. Pass to its quotient
\(V\) and denote the classes of monomials by \(u_\alpha\), including
\(u_0\). Denote the second limit by the linear functional \(\Lambda\)
on \(V\). Multiplication by each variable gives commuting contractions
\(T_i\) on \(V\), and the disk inverse gives
\[
                \|x\|\le C_\delta\sum_i\|T_i x\| \quad(x\in V).
                                                                    \tag{FV6}
\]
Indeed the original functional is recovered by summing its
multiples by \(f_i\) applied to the test argument multiplied by \(R_i\).

The classes \(u_\alpha\) of degrees 1 through \(d+1\) have span of
dimension at most \(d\). Otherwise a selection of \(d+1\) independent
ones yields linear combinations of their approximating functionals
bounded below by \(c>0\) on the Euclidean unit coefficient sphere,
by compactness and uniform convergence there. The evaluation map
on the disk algebra unit ball then has closure containing the
radius \(c\) Euclidean ball by separation. Testing columns near
the coordinate targets contradicts (FV4) and (FV5).
For \(V_n=\operatorname{span}\{u_\alpha:1\le|\alpha|\le n\}\),
\(V_0=0\), some inclusion up to \(V_{d+1}\) is therefore an equality.
Then the stabilized space \(V_+\) is invariant under all \(T_i\)
and contains every positive-degree monomial.

By (FV6) no joint eigenvalue on \(V_+\) can be zero. A linear
combination \(T=\sum_i \lambda_i T_i\) is invertible there, and the
coefficients can be chosen with \(|\lambda|\le1\) and all eigenvalues
bounded away from zero by a number depending only on \(m,d,\delta\).
Indeed simultaneously triangularize the commuting finite matrices.
Each diagonal tuple occurs as a joint eigenvalue, as is seen by
using a generic linear combination separating the distinct tuples
and taking a common eigenvector in each generalized eigenspace.
Their lengths lie between \(1/(\sqrt m C_\delta)\) and \(\sqrt m\).
The maximum over unit \(\lambda\) of the minimum of finitely many
absolute pairings is positive by avoidance of finitely many proper
hyperplanes. Compactness of the lists of length at most \(d\)
gives the uniform lower bound.

Now \(Tu_0\in V_+\). Subtract from \(u_0\) the unique element of
\(V_+\) with the same image under \(T\). Each \(T_i\) of the
difference lies in \(V_+\) and is killed by \(T\), so (FV6)
annihilates the difference. If \(V_+=0\), (FV6) gives \(u_0=0\)
directly. Consequently the characteristic polynomial of \(T\)
on \(V_+\), divided by its nonzero constant term, gives
\[
        u_0=\sum_{1\le|\beta|\le d} c_\beta u_\beta,\qquad
                        |c|\le C_*(m,d,\delta).                \tag{FV7}
\]
Use zero coefficients for the zero space. The bound follows from
the root bounds and expansion of powers of the linear combination.

## 5. A continuous missing moment and the mean value argument

Use all coordinates \(a_\alpha\) with \(1\le|\alpha|\le 2d\).
For a vector of such coordinates \(A'\) write
\[
          v=(a_\alpha)_{1\le|\alpha|\le d},\qquad
          H=(a_{\alpha+\beta})_{1\le|\alpha|,|\beta|\le d}.
\]
Let \(K\) consist of all these vectors of entry modulus at most
\(M\) for which \(v=Hc,\ |c|\le C_*\). This is compact.
The function \(g=v^{\mathsf T}c\) on \(K\) is as in Section 2,
and \(g(0)=0\). If necessary enlarge \(C_*\) by a factor depending
only on \(m,d,\delta\) as specified below.

Put \(A(t)=(a_\alpha(t))\). Uniformly as \(\Omega(t)\to0\),
\[
                         \operatorname{dist}(A(t),K)\to0.        \tag{FV8}
\]
Indeed every subsequential limit is \((\Lambda(u_\alpha))\)
by (FV5), and (FV7) multiplied by any monomial, followed by
\(\Lambda\), gives the required relation for \(v\).

At boundary points where \(\sqrt q+\|D\|_\zeta\to0\), the distance
of \((A(\zeta), C Y(\zeta))\) to the graph of \(g\) over \(K\)
tends uniformly to zero, outside the null sets of the finitely
many observations. To see this, use nearest centers as in (FV4)
but choose centers in the closed shell \(\delta\le|v_i|\le1\)
at a cost at most twice the original distance, by nearest-point
projection. The resulting moments up to degree \(2d\), including
zero, are those of \(d\) points in this shell with complex weights
of total variation at most \(M\). They satisfy the recurrence
\(1=\sum c_\beta X^\beta\) on those points, by expanding
\[
                 1-\prod_{i=1}^d(1-X v_i^*/|v_i|^2).
\]
Enlarge \(C_*\) to include this bound. Thus their zeroth moment
is \(g\) of their other moments. All errors on the positive
moments tend to zero by the same estimate as for (FV4).

Fix \(\tau>0\). Take \(U\) from Section 2 approximating \(-\Re g\)
within \(\tau\) on \(K\). On a small closed neighborhood of \(K\)
it is defined, continuous and bounded in absolute value by \(B\),
where \(B>M+1\). By (FV8) and the boundary conclusion choose
\(s>0\) sufficiently small that \(\Omega(t)<s\) places \(A(t)\)
inside this neighborhood, and on the boundary where
\(\sqrt q+\|D\|_\zeta<s\) we have
\[
                       U(A(\zeta))\le-\Re C Y(\zeta)+2\tau .
\]
All constants are fixed before taking \(j\to\infty\). On the disk
take the maximum of \(U(A(t))\) and
\(-2B+4B\Omega(t)/s\) where \(\Omega(t)<s\), using just the
second term elsewhere. This is bounded and subharmonic since the
second term dominates in a collar of the change. Its value at zero
is at least \(-\tau\) for all large \(j\), since \(A(0)=0\).
The radial boundary upper limit is at most
\[
            -\Re C Y(\zeta)+2\tau+
                           4B(\sqrt q+\|D\|_\zeta)/s
\]
almost everywhere, by radial limits and \(|C Y|\le M\).
Apply the sub-mean inequality and bounded reverse Fatou.
It follows that
\[
              \Re\int Y\,d\nu\le3\tau+4B\Omega(0)/s.
\]
Let \(j\to\infty\), then \(\tau\downarrow0\), contradicting (FV2).

This proves (FV1). The determinant argument used bounded disk
tests depending on the interior point, but the moment vector in
the final mean value argument has only finitely many coordinates
and is analytic on the entire disk. The proof supplies no estimate
uniform in the rank parameter.
