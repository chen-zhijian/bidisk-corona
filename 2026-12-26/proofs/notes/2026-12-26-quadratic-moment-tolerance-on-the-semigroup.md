# Quadratic moment tolerance on the semigroup

26 December 2026. Approximation and endpoint. This is an explicit
limiting formula, valid for all finite residual powers with
one and the same error value for their integrals. The moments
here have **second norm** tolerance, as in
[Exact angle](2026-12-26-the-exact-angle-for-inexact-quadratic-moments.md).
The first norm tolerance (FNM1) has a different formula.

## 1. Three different cases

Let \(\mathscr C\) be a nonempty family of pairs \((F,I)\)
where \(F\) is a finite algebra row of norm at most one
having an individual algebra inverse on the bidisk and
\(I\) a proper closed ideal of \(A=A(\mathbb D^2)\). Put
\[
  s=\lim_{K\to\infty}\sup_{(F,I)\in\mathscr C}
       \inf_{\|H\|_\infty\le K,\ 1-FH\in I}\|1-FH\|_\infty ,
\]
with an infeasible infimum equal to infinity. In the application
\(I=zA,\ s=S_z(m,\delta)\), and all parent rows satisfy
\(\delta\le|F|\le1\) on the whole closed bidisk. Use
\(0\le r\le1,\ 1\le p<\infty,\ 1\le q\le\infty\). With
\(G\) an algebra column and probability laws as in (AQM1),
\[
 \boxed{\quad
 \lim_{K\to\infty}
 \sup_{\substack{(F,I)\in\mathscr C\\
                   \nu\in\mathcal L_{I,r}^{(2)}}}
   \inf_{\|G\|_{L^q(\nu)}\le K}\int |1-FG|^p\,d\nu
    =
 \begin{cases}
     0,&s<1,\\
     r^2,&s=1,\\
     \Phi_r(1-s^{-2})^2,&1<s\le\infty .
 \end{cases} \quad}                                            \tag{QMS1}
\]
Here \(1/\infty=0\). For \(1<s<\infty,\ a=1/s\) the
last value is
\[
       \big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^2\quad(r<a)
       \qquad\text{and}\qquad 1\quad(r\ge a).
\]
The upper estimate uses one column with **uniform** norm at
most \(K\) per pair, independent of \(\nu\). Thus the same
limiting formula holds for that stronger order and budget.
At \(r=0\) the slice value is \(B_z^2\). For fixed \(0<r<1\)
a strict improvement below \(r^2\) for the entire class would
prove the full uniform corona estimate. Indeed all three cases
are disjoint at such \(r\).

## 2. Explicit upper bound

If \(s<1\), a common bound with residual strictly less than
one gives exact inversion by division. For \(1\le s<\infty\),
choose \(s'>s\), a common finite uniform budget on \(H\), and
\(W=(1-FH)/s'\in I\) of norm at most one. Put \(a=1/s'\).
The trivial column suffices if \(r\ge a\). For \(0\le r<a\)
set
\[
    A_0=\sqrt{(1-r^2)/(1-a^2)},\qquad d=a-r/A_0\in(0,1).
\]
For \(y=1/(1-dW)\) one has \(y-1=dWy\in I\), so
\[
     \|y\|_2^2\le 1+2rd\|y\|_2+d^2\|y\|_2^2 .
\]
The positive root is \(A_0\), by
\((1-d^2)A_0^2-2rd A_0=1\).
Use the disk algebra function
\[
     f(t)=\left(\frac{1-da}{1-dt}\right)^{2/p},
 \qquad G=H\,\frac{1-f(W)}{1-s'W}.                              \tag{QMS2}
\]
The quotient is evaluated after removing its singularity at
\(a\), using the analytic power positive at zero. Its norm is
bounded in terms of the displayed parameters. The residual
is \(f(W)\) and
\[
     \int |f(W)|^p\,d\nu\le (1-da)^2 A_0^2
       =\big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^2 .
\]
Let \(s'\downarrow s\). This includes \(s=1\), where \(a\uparrow1\)
and the right side tends to \(r^2\). The case \(s=\infty\)
requires only the trivial upper bound.

## 3. Lower bounds with bounded dual tests

Use (PGI2) of
[Penalties](2026-12-26-penalties-for-general-ideals.md).
We give the lower estimate with \(q=1\), using bounded scalar
functions \(Z\) such that
\[
  \|Z\|_{p',\nu}\le1,\qquad
  \left|\int ZFG\,d\nu\right|\le e\int|G|\,d\nu,\qquad
          \int Z\,d\nu\longrightarrow L^{1/p},\quad e\to0,       \tag{QMS3}
\]
where \(L\) is the claimed answer, with conjugate exponent
\(p'=\infty\) if \(p=1\). Hölder then gives the lower estimate
at each fixed budget. For each interior tolerance the tests
can be made with \(\|Z\|_\infty\) uniformly bounded along
their sequence. When needed, pass through tolerances below
the given one and use continuity of the answer.

Suppose first that \(s=1\). Then the exact inverse costs are
unbounded, since a uniform bound would give \(s=0\).
For the zero ideal at each such parent, (PGI2) gives a law
\(\sigma\) with
\(|\int FG\,d\sigma|\le e\int |G|\,d\sigma\),
where \(e\) is the reciprocal inverse cost. Indeed take the
penalty parameter equal to one. When \(r>0\) let
\[
 \nu=(1-r^2)\nu_0+r^2\sigma,\qquad
 Z=r^{2/p}\,\frac{d\sigma}{d\nu},\qquad \nu_0\in\mathcal P_I .
\]
The required moment bound follows from Cauchy–Schwarz on
\(\sigma\), and (QMS3) follows with error \(r^{2/p-2}e\)
since \(d\sigma/d\nu\le r^{-2}\). For \(r=0\) the lower
bound is zero. The same mixture works at \(r=1\) whenever
there is no uniform inverse bound.

Now suppose \(1<s<\infty,\ a=1/s\). For the penalty \(C(t)\)
of (PGI3) one has
\[
             \lim_{t\downarrow0}\sup_{\mathscr C} C(t)=s^2.      \tag{QMS4}
\]
Indeed use any fixed uniform budget for the upper estimate.
For the lower, a finite uniform bound on \(C(t)\) with slack
imposes a common budget on the columns at that \(t\). For
\(s=\infty\) the supremum is infinite at every positive \(t\).

Take \(t_j\downarrow0\) and pairs with \(C_j(t_j)\to s^2\).
Suppress the index on the quantities in (PGI2), writing
\(\lambda=C(t)^{-1/2}\), \(\sigma\) for its law, and
\(V,W\) for its column and scalar of joint pointwise norm one.
Thus
\[
 |\int FG\,d\sigma|\le\lambda\sqrt t\int |G|\,d\sigma,\qquad
      x=Q_\sigma1=\lambda W,\qquad
       \lambda\to a.
\]
The annihilation identity also holds with \(G\) multiplied
by any bounded element of \(H_\sigma\), by approximation.
We have \(\|x\|_2\to a\). In fact for each fixed \(s'>s\)
the uniformly budgeted residual \(R=1-FH\in I\) of norm at
most \(s'\) satisfies
\(1-o(1)\le|\int R\,d\sigma|\le s'\|x\|_2\).
Then let \(s'\downarrow s\) and use \(\|x\|_2\le\lambda\).
It follows that \(\int(1-|W|^2)d\sigma\to0\). Moreover
\[
        \int W^n\,d\sigma=\lambda\int |W|^2 W^{n-1}\,d\sigma
                 \longrightarrow a^n\qquad(n\ge1)               \tag{QMS5}
\]
by induction, since \(W^n\) is in the ideal closure.

For \(r<a\) put \(l=\|x\|_2\),
\[
 A_0=\sqrt{\frac{1-r^2}{1-l^2}},\qquad
 v=A_0(1-x)+(r/l)x,\qquad \nu=|v|^2\sigma,\qquad
                  Z=v^{2/p}/|v|^2 .
\]
Eventually \(l>r,\ \|x\|_\infty\le\lambda<1\) uniformly
away from one. The power uses the right half-plane branch,
and \(v,v^{-1},v^{2/p}\) are uniformly bounded multipliers,
by convergent power series in \(x\). The two summands in
\(v\) are orthogonal, so \(\nu\) is a probability. For
\(h\in I\), \(hv\) is in the ideal closure and
\[
       |\int h\,d\nu|=|\langle hv,v\rangle_\sigma|
                              \le r\|h\|_{2,\nu}.
\]
The chosen \(Z\) has conjugate norm one. Use the pointwise
dual bound with \(v^{2/p}G\) to get (QMS3), since \(|v|\)
is bounded below. Finally (QMS5) gives
\[
 \int Z\,d\nu=\int v^{2/p}d\sigma
         \longrightarrow
   \big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^{2/p}.
\]
Here the functions of \(W\) converge uniformly on the closed
unit disk to an analytic function, which may first be
approximated by one fixed polynomial. At \(r\ge a\) let
tolerances below \(a\) increase to \(a\).
If \(s=\infty\), choose penalties with \(\lambda\to0\)
and \(t\to0\). Use \(v=(1-x)/\|1-x\|\to1\) uniformly,
which gives the lower bound one even with exact moments.
This completes (QMS1).

## 4. Keeping the same answer directly on (3)

Now take only \(I=zA\) and the original parent class.
On the curve \(t\mapsto(t^N,t^{N+1})\) use the same
positive polynomial bounds, degrees and arbitrary divergent
envelope as in Theorem 1 of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
In the version with tolerance \(r\), require the polynomial
law \(\rho\,dm_2\) to have the permitted quadratic tolerance
and require its restriction \(p_N\,dm\) to satisfy
\[
   \left|\int t^N h(t)p_N(t)\,dm(t)\right|
             \le r\|h\|_{L^2(p_Ndm)}
                         \qquad(h\in A_{\Gamma_N}).             \tag{QMS6}
\]
Then the limiting worst integral in (3), with powers and
budgets as in (QMS1), has **exactly** value (QMS1).
One can require \(N\) arbitrarily large. The upper estimate
even drops the polynomial-law moment requirement. At \(r=0\)
the original conditions already give (QMS6).

For the upper estimate lift the curve probability to the
torus by its parametrization. The restriction of any
\(z\)-multiple is a \(t^N\)-multiple of a semigroup function.
The common column from Section 2 therefore works on every
permitted curve.

Here are details of the reverse transfer so that a moving
first norm column and an arbitrary residual power are covered
at once. Fix a law and a bounded test \(Z\) from (QMS3).
Use a tolerance \(r'<r\) first if \(r>0\), or exact moments
if \(r=0\). First convolve by a continuous probability kernel
supported on a small neighborhood of the identity, and
mix in a fraction \(\eta\) of Haar. Both operations retain
the moment condition by rotation, averaging and
Cauchy–Schwarz. On this sampling space let \(x\) be the
old sample and \(y\) its rotated output, using an independent
Haar output in the added part. Let \(Z_1(y)\) be the conditional
expectation of \(Z(x)\) on the convolution part and zero
on the added part, conditioned on \(y\) in the whole mixture.
Its \(p'\) norm is at most one, it is uniformly bounded by
\(\|Z\|_\infty\), and its mean is \((1-\eta)\int Z\,d\nu\).
For any algebra column \(G\), apply (QMS3) to each rotation
of \(G\). Replacing \(F(x)\) by \(F(y)\) costs at most
\[
    \|Z\|_\infty\int |F(x)-F(y)|\,|G(y)|\,d\mathbb P(x,y)
\]
on the convolution part. To make this small **relative**
to the output first norm, use the uniform modulus of \(F\)
on the support of the rotation kernel. Next convolve by
product Fejér kernels of sufficiently high degree, obtaining
the strictly positive polynomial density \(\rho\). In this
step the input density \(d\) is continuous and bounded below
by \(\eta\), so the relative loss is at most
\[
  \frac{\|Z\|_\infty}{\eta}
       \sup_y\int |F(x)-F(y)|d(x)\Phi_D(y/x)\,dm_2(x)
                                                \longrightarrow0.
\]
In these two operations take the conditional expectation
successively, writing \(Z_1\) for the final output. The new
test satisfies (QMS3) up to the indicated arbitrarily small
losses for the fixed law. A direct first convolution of an
arbitrary singular law by kernels with long tails would
require a separate justification.

For the last transfer write \(\tau_N\) for the Haar curve
law, \(\Phi_D\) for the product Fejér kernel with \(D=\lfloor
N/2\rfloor\), and \(p_N=\rho|_{\rm curve}\).
For a curve function \(g\) define
\[
        Jg(x)=\int \Phi_D(x/y)g(y)\,d\tau_N(y).
\]
It is analytic for analytic semigroup \(g\), and belongs
to \(zA\) when \(g\in t^N A_{\Gamma_N}\). Indeed the
nonzero lattice shifts \(\mathbb Z(N+1,-N)\) of an analytic
index have one coordinate at least \(N\), hence are not
retained. By the same calculation \(\int\Phi_D(x/y)d\tau_N(y)=1\).
Write \(\rho_D=\Phi_D*\rho\),
\(a_D=\|\rho_D/\rho-1\|_\infty\to0\). Jensen gives
\[
 \|Jg\|_{2,\rho}^2\le(1+a_D)\|g\|_{2,p_N}^2,\qquad
 \left|\int Jg\,\rho\,dm_2-\int g p_N\,dm\right|
                                     \le a_D\|g\|_{2,p_N}.
\]
This gives (QMS6) eventually with the slack \(r'<r\).
At zero tolerance use exact moment agreement as in Theorem 1.

Finally use the curve test
\[
 Z_N(y)=\frac{\int Z_1(x)\rho(x)\Phi_D(x/y)\,dm_2(x)}{\rho(y)}
                           \quad(y\text{ on the curve}).
\]
It has the same mean against \(p_N\) as \(Z_1\) against
\(\rho\), and conjugate norm at most \(1+a_D\), by Jensen
with total weight \(\rho_D(y)/\rho(y)\), also valid at
\(p'=\infty\). The pairing with \(FG\) differs from that
of \(Z_1\) with \(F\,JG\) by at most
\[
 \frac{\|Z_1\|_\infty}{\min\rho}
  \sup_y\int |F(x)-F(y)|\rho(x)\Phi_D(x/y)\,dm_2(x)
                                     \cdot\|G\|_{1,p_N}.
\]
The coefficient tends to zero, and
\(\|JG\|_{1,\rho}\le(1+a_D)\|G\|_{1,p_N}\).
This proves the claimed transfer, choosing \(N\) after
the fixed parent, law and polynomial smoothing, then
letting the auxiliary losses vanish at the fixed budget.
Finally let \(r'\uparrow r\) when used. This preserves
the order of the outer limit in \(K\).

The formula distinguishes equality from strictness at
positive tolerance. It supplies no strict improvement on
the full family, and does not prove \(B_z=0\).
