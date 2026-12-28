# Exact smooth inverses with radial derivative bounds

26 December 2026. Working consequence of (11) in
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Keep the original bidisk row \(F\) with \(m,\delta\) fixed.
Use any available transfer exponent \(0<\gamma<1\).
Under \(S_z\le1\), any fixed \(\gamma>0\) below one is available.
None of the inverses here is claimed analytic in both variables.

## 1. Statement

For every \(R\ge4\) there is a column \(h(z,\cdot)\) in the
one-variable disk algebra depending smoothly on \(z\in\mathbb D\),
continuously up to the boundary. Put
\[
     t=-\log(1-|z|),\qquad L(t)=R+\min(t,(J-t)_+)
\]
where \(J\ge 4R\) is sufficiently large for the individual row.
One can impose
\[
 \begin{gathered}
     Fh=1,\qquad \sup_{|z|=1,\,|w|\le1}|h|\le C,\\
     \sup_{|w|\le1}|h(z,w)|\le C L(t)^\gamma,\\
     (1-|z|)\sup_{|w|\le1}|\bar\partial_z h(z,w)|
        \le C L(t)^{\gamma-1}\mathbf1_{\{t\le J\}} .            \tag{AI1}
 \end{gathered}
\]
In particular the supremum of the scaled derivative tends
to zero as \(R\to\infty\), uniformly in the row. If
\(q(1-\gamma)>1\), then
\[
 \left(\int_0^1\left[(1-r)
          \sup_{|\zeta|=1,\,|w|\le1}|\bar\partial_z h(r\zeta,w)|
                 \right]^q\frac{dr}{1-r}\right)^{1/q}
                     \le C_q R^{\gamma-1+1/q}.                 \tag{AI2}
\]
The supremum is **inside** the radial integral. In particular
every fixed \(q>1\) is allowed under the non-strict endpoint
by first choosing \(\gamma<1-1/q\). One also has the same
\(L^\infty\) scaled estimate for the sum of absolute values
of the partition derivative terms used below.
The constants depend on the transfer bounds and the displayed
parameters, not on \(F,R,J\).

## 2. Holomorphic annular choices

For every interval \([a,b]\), \(0\le a<b<\infty\), the region
\(a\le t\le b\) admits a holomorphic inverse of cost
\(C(1+b-a)^\gamma\). More precisely there is a fixed small
threshold, say \(a=2\), below which we use \(n=0\).
For \(a\ge2\) take \(n=\lfloor e^a\rfloor\).
Let \(D=\lceil A e^b\rceil\) for a fixed sufficiently large
constant \(A\ge4\). With fixed slack in (11) use
\[
       F G+z^D H=z^n,\qquad h_{a,b}=
                    \frac{z^{-n}G}{1-z^{D-n}H}.                \tag{AI3}
\]
The denominator has modulus at least \(1/2\) even on the
whole closed disk of radius \(1-e^{-b}\), since
\((D-n)e^{-b}\ge A-1\). The factor \(z^{-n}\) is bounded
by an absolute constant on the given annulus for \(n>0\).
The logarithm of \(1+D/(n+1)\) is bounded by \(C(1+b-a)\).
The choices are holomorphic on a neighborhood of the annulus
in \(z\) with values in the \(w\)-disk algebra. The only
possible pole in the smaller disk is at zero of order
at most \(n\).

The final region \(t\ge a\) has a choice of cost \(C\)
whenever \(a\) is sufficiently large for the particular
row. Indeed (D1), Section 1 of [Power chains](2026-12-26-power-chains.md)
gives \(F G=z^n\) with cost bounded by a fixed disk constant
for all sufficiently large \(n\). Use \(z^{-n}G\) with
\(n=\lfloor e^a\rfloor\). This is continuous at the circle.

## 3. Patching

Take \(J\) large enough that the final choice is valid from
\(a=J-R\). On the half line in \(t\) choose a smooth partition
with bounded overlap and support lengths at most \(C L(t)\)
on the finite part. Use the final lift on the last support,
which starts no earlier than \(J-R\), with its coefficient
identically one on \(t\ge J\). Choose the first coefficient
identically one near zero and arrange
\(\sum|\theta_i'|\le C/L(t)\).

For explicit construction use equally spaced points of step
\(1/10\) in \(s(t)=\int_0^t L(v)^{-1}\,dv\). The preimages
of intervals within \(1/5\) of a point have lengths comparable
to \(L\) there, since \(L\) is 1-Lipschitz. Equivalently
\(\log L(t(s))\) is 1-Lipschitz. Choose smooth bumps in the
original \(t\) coordinate at these preimages, equal to one
within step \(1/20\) and vanishing outside step \(1/12\).
Only the first is needed near zero. On the last portion
multiply the normalized finite-part partition by a cutoff
equal to one through \(J-3R/4\), zero from \(J-R/4\),
and give the complement to the final lift. This also
avoids any smoothness requirement on \(L\) at its corners.
Discard bumps outside the half line or past the cutoff.
Use the containing interval of each remaining support
in (AI3). Its cost is at most \(C L(t)^\gamma\) there.
The partition sum of these lifts and the final lift solves
the equation exactly. Only the cutoffs are differentiated
by \(\bar\partial_z\), and \(|\bar\partial_z t|=1/(2(1-|z|))\)
away from zero. Near zero the first lift is holomorphic.
This proves (AI1). Integrating
\(2\int_0^\infty (R+v)^{-q(1-\gamma)}dv\)
proves (AI2).

## 4. Relation to the norming Hankel symbol

Use the norming notation of [Local reflection](2026-12-26-local-reflection.md).
For the \(z\)-model let \(W(z)\) denote the other coordinate
symbol and use \(H(z)=h(z,W(z))\) in the column functional
calculus. This is smooth in the disk in operator norm and
\[
 A H=I,\qquad
       \|\bar\partial H(z)\|\le
           \sup_{|w|\le1}|\bar\partial_z h(z,w)|.
\]
Indeed each annular holomorphic choice in (AI3) evaluates
to an analytic operator by polynomial approximation on
compact substrips. The smooth coefficients depend only
on the first variable. Equivalently this follows by the
explicit analytic numerators and the bounded inverse
of the denominator there. On the boundary these are the
usual multiplier symbols of the final lift, times a
negative power. Work with the bounded analytic left
inverse of \(B\) for the individual row as in Section 1
of LR. Define \(C\) by
\[
           B C=\mathcal G-\lambda H .
\]
This equation determines a unique smooth operator on
the disk. The uniform lower bound on \(B\) in LR gives
\[
 \|C(z)\|\le C_0(1+\lambda L(t)^\gamma),\quad
 (1-|z|)\|\bar\partial C(z)\|\le
           C_0\lambda L(t)^{\gamma-1}\mathbf1_{\{t\le J\}} .    \tag{AI4}
\]
Its boundary values differ from \(M=B^*\mathcal G\)
by at most \(C\lambda\) in essential supremum norm, since
\(B\) is boundary isometric. At the two ends the lifts
are holomorphic in \(z\).

Even if (AI2) holds at \(q=2\), the unweighted radial
integral of \(\|\bar\partial C\|\) need not be small by this
estimate. The norm bound in the middle can depend on \(J\).
For comparison, a scalar smooth extension of \(\bar\zeta\)
can be zero on \(t\le a\), equal to \(1/z\) on \(t\ge2a\),
and interpolated by a smooth cutoff of \(t/a\) between
these regions. Its left side in (AI2) tends to zero for
each \(q>1\) while its boundary function has distance one
to bounded holomorphic functions. That example does not
satisfy the corona identities. It rules out using the
small derivative norm in isolation.

## 5. A quantitative converse at exponent one

This part does not assume a non-strict endpoint. For each
fixed row let \(K=K(F)\) be its optimal uniform inverse
norm. For any smooth disk-algebra-valued exact inverse \(h\)
as above continuous to the boundary, define
\[
 b=\sup_{\mathbb T\times\overline{\mathbb D}}|h|,\qquad
 \mu_h(dz)=\sup_{|w|\le1}|\bar\partial_z h(z,w)|\,dA(z)
\]
where \(dA\) is normalized area. Write \(c_h\) for the
least constant in
\(\int|v|^2d\mu_h\le c_h\|v\|_{H^2}^2\).
Then
\[
 \boxed{\quad K(F)\le C_{m,\delta}(b+c_h)
          \le C'_{m,\delta}
                 \left(b+\int_0^1\sup_{\zeta,w}
                       |\bar\partial_z h(r\zeta,w)|\,dr\right).\quad}  \tag{AI5}
\]
The infimum of the last parenthesis is at most \(K(F)\)
using exact algebra inverses. Thus the radial \(L^1\) bound
together with a boundary bound is equivalent up to constants
to the full cost. No pointwise hyperbolic derivative bound
is required for this implication.

Here are the details using just the unweighted norming
construction. Fix \(F\) and \(\lambda=1/K(F)\), and take
norming measures with the slack in (H1) tending to zero
at this **fixed** \(F\). Use the definitions in LR. Although
\(\lambda\) stays fixed, \(Y=\mathcal G X\) still has norm
\(1+o(1)\) and \(M_B^*Y=o(1)\). The estimate on the
boundary kernel projection now reads
\[
              \|JZ-M X\|_2=o(1),\qquad
              \|M X\|_2^2\ge 1-C_\delta^2\lambda^2-o(1).
\]
Also \(\|Z\|\le1+o(1)\). If \(\lambda\ge1/(2C_\delta)\)
use \(b\ge1\). Otherwise construct \(C\) as in Section 4
for the given \(h\). The smooth operator calculus follows
locally by approximating \(h\) and its first derivatives
in the second variable by their Fejér means on compact
subdisks of the first variable. The \(\bar\partial\) derivative
of their evaluations converges to the evaluation of
\(\bar\partial_z h\). Alternatively the map
\(u\mapsto u(W(z))\) is locally norm-holomorphic as a map
on the disk algebra by the uniform bound and Cauchy estimates,
first on polynomials. Thus
\[
              \|\bar\partial C(z)\|\le
                       C_{m,\delta}\lambda\sup_w|\bar\partial_z h(z,w)|.
\]
For the individual data \(C\) is bounded. It has radial
strong operator boundary values: the analytic operator
symbols do on a common full-measure set by the vector
Hardy theorem on a countable dense set, and \(h\) is
uniformly continuous with values in the disk algebra.
The analytic left inverse of \(B\) for the individual data
supplies the same conclusion for \(C\).

Apply the Cauchy–Green formula at zero to
\(z Z(z)^{\mathsf T} C(z) X(z)\) on growing circles.
The radial limit of the mean is the boundary pairing
\(\langle C X,JZ\rangle\). This passage follows by Hardy
convergence of \(X,Z\), the individual bound on \(C\),
and dominated convergence on their fixed boundary values.
The absolute value of the pairing is bounded by
\[
 \int_{\mathbb D}|Z(z)^{\mathsf T}(\bar\partial C(z))X(z)|dA(z)
           \le C_{m,\delta}\lambda c_h\|Z\|\,\|X\| .
\]
Use coordinatewise scalar embedding and Cauchy–Schwarz.
If \(c_h=\infty\) there is nothing to prove. On the boundary
\(C=M-\lambda B^* H\), whence the same pairing has modulus
at least \(1-C_\delta^2\lambda^2-\lambda b(1+o(1))-o(1)\).
This proves the first inequality of (AI5) by letting the
norming slack vanish. The second follows by integrating
circular \(H^2\) means. The numerical factors from normalized
area are absorbed in \(C'_{m,\delta}\).

The proof supplies a more specific inequality for every
norming model, with \(W\) its second coordinate. For small
\(\lambda\),
\[
 \begin{split}
 1-C_\delta^2\lambda^2-o(1)
 &\le \lambda b(1+o(1)) \\
 &\quad+\lambda\int_{\mathbb D}
  |Z(z)^{\mathsf T}B(z)^\dagger
        (\bar\partial_z h)(z,W(z)) X(z)|\,dA(z) .                \tag{AI6}
 \end{split}
\]
Here \(B^\dagger=(B^*B)^{-1}B^*\). This follows by
differentiating \(BC=\mathcal G-\lambda H\), so the
inverse acts only on the kernel. No boundedness of a
uniform **analytic** left inverse of \(B\) enters (AI6).
The lower bound is simultaneous in the choice of \(h\)
at the stated cost and slack, so one may design \(h\)
for the particular two testing vectors. For instance
the integral also dominates \(K(F)-O(b+\lambda)\) up to
the norming slack after dividing by \(\lambda\).
A signed version is available by taking the absolute value
only after integration. The uniform bound in (AI2) has
exponent strictly above the one in (AI5).

