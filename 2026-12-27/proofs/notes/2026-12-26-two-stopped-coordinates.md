# Two stopped coordinates

26 December 2026. Conditional on \(S_z(m,\delta)\le1\) and
failure of a uniform inverse bound for that same class.
By (FAC3) of
[Fourier mass](2026-12-26-fourier-mass-on-algebraic-curves.md)
or [066], use (19) for a common regular law \(\mu\), with
both marginals Haar and both conditional second norm errors
tending to zero. The endpoint is the same after exchanging
the two coordinates. Use the two versions of
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
and [Stopped slices](2026-12-26-the-range-on-every-stopped-slice.md).

Write \((\zeta,\omega)\) for the physical pair, \(U,V\)
for the labels of the first and second coordinate models,
and \(x,y\) for their profiles. Thus \(U\) is uniform
given \(\zeta\) and \(V\) uniform given \(\omega\).
No independence of the two labels is assumed.

## 1. The probability space and four events

Conditionally on the physical pair, take independent
first- and second-disk Brownian histories from zero given
their respective exits \(\zeta,\omega\). In each disk
take any stopping time before exit adapted to that disk
alone, varying with the test if desired. Denote the stopped
histories by \(h,k\), with stopped points \(b,c\).
Use \(\lambda,\kappa\) for the separate laws of the
histories. The common sampling law is
\[
  d\Lambda=d\lambda(h)d\kappa(k)
       P_b(\zeta)P_c(\omega)d\mu(\zeta,\omega).                  \tag{TSC1}
\]
Indeed this is disintegration of the conditional exit
laws on each disk, using the Haar marginals. In particular
integrating out either history removes its Poisson factor.
The histories themselves typically do **not** have product
law after integrating out the physical variables.

Write
\[
 A=\{U\le x(b)\},\quad B=\{V\le y(c)\},\qquad
  D_z=\frac{\zeta-b}{1-\bar b\zeta},\quad
  D_w=\frac{\omega-c}{1-\bar c\omega}.
\]
In integrals let \(A,B\) also stand for their indicators.
For any \(G=G_{h,k}(z,w)\) measurable in the histories
and analytic in the bidisk algebra for fixed histories,
of joint second norm at most one in (TSC1), we have
\[
 \boxed{\begin{array}{rl}
 \displaystyle\int(1-A)(1-B)\,F G\,d\Lambda&=o(1),\\
 \displaystyle\int A(1-B)\,D_z G\,d\Lambda&=o(1),\\
 \displaystyle\int (1-A)B\,D_w G\,d\Lambda&=o(1),\\
 \displaystyle\int AB\,D_z D_w G\,d\Lambda&=o(1).
 \end{array}}                                                    \tag{TSC2}
\]
The first line uses columns, the others scalars. The errors
are uniform in the stops and the unit ball for the indicated
**global** norm. The conclusions remain valid with an extra
factor \(f(U,V)\) for any fixed continuous \(f\), or a fixed
bounded step function on finitely many rectangles.
Only the first line uses the row. The last three lines use
moment conditions with different ideals.

### Proof

Write \(Q_b\) for the algebra filter on the first slice
and \(R_c\) for the one on the second. They have norms
at most two and \(Q_b(b,w)=R_c(z,c)=1\). Use \(W_b\)
for the physical wandering vector \(X(b)\) in the first
model and \(W'_c\) for its counterpart in the second.
We have
\[
  \|Q_b-A\|_{L^2(\Lambda)}+\|W_b-A\|_{L^2(\Lambda)}
  +\|R_c-B\|_{L^2(\Lambda)}+\|W'_c-B\|_{L^2(\Lambda)}=o(1)
\]
by (OSF3), (CLL2) and the filter comparison, since each
comparison uses just one history. For the first line
of (TSC2) replace the weight by \((1-Q_b)(1-R_c)\)
in joint second norm. For fixed histories
\[
          P_b(\zeta)(1-Q_b)P_c(\omega)(1-R_c)
\]
extends to the algebra by cancellation of the two poles.
Thus (19) replaces \(F\) by \(E\) exactly. The remaining
bound is \(9\|E\|_{L^2(\mu)}\) by the joint norm and
(TSC1).

In the second line replace \(A(1-B)\) by
\(\overline{W_b}(1-R_c)\) in joint second norm. The cost
is small by first changing the second factor while the
first is still bounded, then changing the first against
the bounded new second factor. For a fixed history in
each disk absorb \(P_c(1-R_c)\) into the analytic test.
The resulting pairing against \(\overline{W_b}D_z P_b\)
is zero. Indeed the Poisson average of the conditional
pairing with a constant Wold vector evaluates its analytic
partner at \(b\), where \(D_z=0\). Exchange variables for
the third line. In the fourth line replace \(AB\) by
\(\overline{W_b}R_c\), and absorb \(D_w P_c R_c\) into
the test instead. This completes the proof. The calculations
at fixed histories require no uniform bound on the norms
after absorbing a Poisson factor. Integrability of the
original averaged expressions follows directly by
Cauchy–Schwarz in (TSC1).

For a polynomial in the labels substitute their bounded
analytic realizations \(U^0,V^0\) from (OSF10). The error
tends to zero in joint second norm, since the physical
marginal in (TSC1) is \(\mu\). This proves the extension
to continuous \(f\) by uniform approximation. For step
functions smooth the finitely many cuts with cost tending
to zero in second norm uniformly by the individual uniform
label distributions. No bound on the joint density of
the labels is needed.

## 2. What is known after both histories

For any sequence of algebra functions \(g\) of norm at
most two with \(\|\Im g\|_\infty=o(1)\), we have
\[
 \begin{split}
   \int A|g(\zeta,\omega)-g(b,\omega)|^2d\Lambda
       +\int B|g(\zeta,\omega)-g(\zeta,c)|^2d\Lambda&=o(1),\\
   \int (A\vee B)
   |g(\zeta,\omega)-g(b,\omega)-g(\zeta,c)+g(b,c)|^2
                                      d\Lambda&=o(1).
 \end{split}                                                     \tag{TSC3}
\]
The first line is (RSS5). In the second line the mixed
difference \(D\) vanishes identically on both slices.
Thus \(D^2/(D_zD_w)\) extends to the bidisk algebra with
bounded norm by successive division. On \(AB\) use the
last line of (TSC2), and on the two mixed parts use the
corresponding single division. This shows that the
integral of \(D^2\) on the union is \(o(1)\), hence
the same for \(|D|^2\) by the uniformly small imaginary
part. In particular
\[
   \int AB\left(|U-U^0(b,c)|^2+|V-V^0(b,c)|^2\right)d\Lambda=o(1).
                                                                   \tag{TSC4}
\]
The formula determines both labels on this event up to
a small integrated error. It does not assert that the
event is itself measurable in the two histories.

## 3. Conditional variation on each mixed part

Fix \(0\le f\le1\) of the type allowed after (TSC2),
and put \(Z=A(1-B)f(U,V)\). With \(\mathcal F\) the
sigma field of the two histories, form the subprobability
measure on the first circle
\[
              \alpha_{\mathcal F}(H)
                      =\mathbb E_\Lambda[Z\mathbf1_{\{\zeta\in H\}}
                                         \mid\mathcal F].
\]
Then, with variation without a factor \(1/2\),
\[
 \boxed{\quad
    \mathbb E_\Lambda
       \|\alpha_{\mathcal F}
          -\alpha_{\mathcal F}(\mathbb T) P_b\,dm\|_{\rm TV}
                                      =o(1).
           \quad}                                                \tag{TSC5}
\]
There is a symmetric formula on \((1-A)B\) for the
second circle. This is an assertion averaged over the
histories, weighted by the event mass. It gives the
corresponding assertion for the evolution of the first
disk **after** the stop, since given the exit and the
first history that evolution has the ordinary conditional
Brownian law, unaffected by the other history or by
functions of the physical pair.

For proof, the second line of (TSC2) yields, with
\(\alpha=\alpha_{\mathcal F}\) and \(m_\alpha=\alpha(\mathbb T)\),
\[
   \mathbb E_\Lambda\,e_{\mathcal F}=o(1),\qquad
   e_{\mathcal F}=\sup_{\|h\|_{A(\mathbb D)}\le1}
                   \left|\int h\,d\alpha-m_\alpha h(b)\right|.
\]
Indeed \((h-h(b))/D_z\) has norm at most two, and we
can choose near-maximizers and phases measurably by a
countable dense set. To pass to variation take a real
trigonometric polynomial \(0\le v\le1\), and an analytic
polynomial \(H\) with boundary real part \(v\) and
imaginary part zero at \(b\). For \(0<t<1\) the disk
contraction \(\exp(-tH)\) satisfies
\[
 (1-e^{-t})\int v\,d\alpha
   \le \Re\int(1-\exp(-tH))\,d\alpha
   \le m_\alpha\,t\int v P_b\,dm+e_{\mathcal F}.
\]
Hence the excess of \(\alpha\) over \(m_\alpha P_b\,dm\)
on any such test is at most \(C(t m_\alpha+e_{\mathcal F}/t)\).
Positive Fejér approximation of continuous tests in
\([0,1]\) and the equal masses give the variation bound.
Take expectations and then \(t\downarrow0\).

One consequence uses any fixed label box
\(I\times J\) and deterministic levels \(s,t\) with
\(\sup I\le s,\ t\le\inf J\), both levels interior.
Stop at their first hits in the two models. On this box
(TSC5) says that the first exit, even after conditioning
on the other stopped history and the box, has Poisson law
up to vanishing mass-weighted variation. The two earlier
labels become recoverable by (TSC4) once both stops have
passed their upper thresholds. No unrestricted iterative
conditioning on events of vanishing mass is used.

The last event in (TSC2) only annihilates the product
ideal at the two centers. In particular (TSC4) does not
prove that general complex rows can be replaced there by
their values at \((b,c)\). The uniform estimate needed
to contradict the change bound (OLP7) remains open.
