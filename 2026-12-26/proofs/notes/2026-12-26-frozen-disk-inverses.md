# Forced variation of frozen disk inverses along the diagonal

26 December 2026. Test for a possible all-scale argument.
On a graph \(w=z\) one may freeze the first coordinate at \(t\),
solve the disk problem for \(F(t,w)\), and use this column also
on the graph at nearby points. The resulting columns commute
entrywise as multipliers. The following two estimates show the
cost of tracking these extensions at every scale. The rows in
the test have uniformly bounded polynomial inverses.

## 1. A graph with large transverse derivatives

Use \(dA=dx\,dy/\pi,\ \ell(t)=\log(1/|t|^2)\), and normalized
circle measure \(dm\). For \(J\ge1\) take \(n_j=256^j\) and
\[
    h_n(u)=(1-u^n)(1+u+\cdots+u^{n-1})/n,\qquad
    D(z,w)=\sum_{j=1}^J (zw)^{4n_j}h_{n_j}(w/z).
\]
This is a polynomial bounded by 8 on the closed bidisk, by
\(|h_n(u)|\le\min(n|1-u|,4/(n|1-u|))\) on the circle and the
two geometric sums split at \(n|1-u|=2\). See also
[the smooth cut example](2026-12-26-smooth-cuts-on-graphs.md).
On the diagonal,
\[
  D(t,t)=0,\qquad
  D_z(t,t)=-D_w(t,t)=\sum_j n_j t^{8n_j-1},\qquad
       \int_{\mathbb D}\ell(t)|D_z(t,t)|^2\,dA(t)=J/64.         \tag{FD1}
\]
Here \(h_n'(1)=-n\); the last identity follows by circular
orthogonality and \(\int_0^1 s^{p-1}\log(1/s)\,ds=p^{-2}\).

Write \(\beta_t(u)=(t+u)/(1+\bar t u)\) and
\(A_j=\{t:1/(4n_j)\le\ell(t)\le1/(2n_j)\}\).
On these disjoint annuli
\[
       (1-|t|^2)|D_w(t,t)|\ge\kappa,\qquad \kappa=1/100.         \tag{FD2}
\]
In fact, multiplying the sum by \(t\), the \(j\)-th term
has modulus at least \(e^{-2}n_j\); the earlier terms cost
at most \(n_j/255\), and the later ones cost at most
\(n_j\sum_{l\ge1}256^l e^{-256^l}<n_j/1000\).
Use \(1-|t|^2\ge\ell(t)/2\). Each annulus has mass at least
\((\log 2)/2\) for
\(d\omega(t)=\ell(t)(1-|t|^2)^{-2}\,dA(t)\), by the change
of variable \(s=\ell(t)\) and \(e^{-s}\ge 1/2\).

Put \(R=\kappa/64\), \(\lambda=\kappa R/8\). The function
\(D(t,\beta_t(u))\) maps \(|u|<R\) onto a set containing
\(\{|v|\le2\lambda\}\) for every \(t\) on these annuli.
Indeed the linear term has modulus at least \(\kappa R\)
on \(|u|=R\) and the remaining terms cost at most
\(8R^2/(1-R)<\kappa R/4\), by the coefficient bounds.
Apply Rouché's theorem to the difference from \(v\).

## 2. Error on the graph

Set \(a=1/32,\ b=1/256,\ c=a\lambda\), and
\[
 F=(c-aD,bD^2),\qquad
 G=\big((1+D/\lambda)/c,\ 1/(b\lambda^2)\big)^t .
\]
Then \(FG=1\) and \(\|G\|_\infty\) is bounded independently of
\(J\). We have \(|F|\le1\) and
\(|F|\ge\delta=\min(c/2,b\lambda^2/4)>0\) on the closed
bidisk by splitting at \(|D|=\lambda/2\).
For each \(t\) let \(g_t(w)\) be **any** holomorphic column
on the disk with \(F(t,w)g_t(w)=1\). Use measurable choices
when integrating. Put
\[
         H_t(z)=F(z,z)g_t(z)-1=c g_{t,1}(z)-1 .
\]
Then \(H_t(t)=0,\ g_{t,1}(t)=1/c\), and differentiating the
frozen identity gives \(H_t'(t)=D_w(t,t)/\lambda\).
Consequently
\[
 \int_{\mathbb D}\ell(t)|H_t'(t)|^2\,dA(t)=J/(64\lambda^2),
 \qquad
 \int_{\mathbb D}\!\int_{\mathbb T}
    |H_t(\beta_t(\rho u))|^2\,dm(u)\,d\omega(t)
                  \ge \rho^2 J/(64\lambda^2)                     \tag{FD3}
\]
for every \(0<\rho<1\). For the second bound retain the linear
Taylor coefficient. By (FD2) the integrand after the circular
average is bounded below on every \(A_j\).
The derivative in (FD3) varies the argument of the frozen
column, never its index \(t\).

## 3. Failure even for a fixed ray

For \(t\in A_j\), write \(v=g_t(t)=(1/c,y)^t\). Viewed as
a polynomial in \(D(t,w)=x\),
\[
                F(t,w)v=1-x/\lambda+b y x^2 .
\]
This has a root with modulus at most \(2\lambda\), since the
reciprocals of the two roots sum to \(1/\lambda\) in the
quadratic case. In the linear case the root is \(\lambda\).
There is therefore \(u_*\) with \(|u_*|<R\) and
\(F(t,\beta_t(u_*))v=0\). At this point the distance of
\(g_t(\beta_t(u_*))\) from the line \(\mathbb C v\) is at
least one, by applying the row of norm at most one to the
difference from any multiple of \(v\). Let \(P_v\) be
orthogonal projection onto that line. The vector
\((I-P_v)g_t(\beta_t(u))\) is holomorphic in \(u\).
For \(2R\le\rho<1\), the Hardy point evaluation estimate
on the circle of radius \(\rho\) gives
\[
 \int_{\mathbb T}
 {\rm dist}\big(g_t(\beta_t(\rho u)),\mathbb C g_t(t)\big)^2
                       dm(u)\ge 1-|u_*|^2/\rho^2\ge3/4.           \tag{FD4}
\]
Thus the integral with respect to \(\omega\) on the disjoint
annuli is at least \(3J(\log 2)/8\), even after optimizing
the scalar multiple separately at every point. For columns
of norm at most a fixed \(M\) this also bounds from below
the average squared sine of the angle by \(3/(4M^2)\).

The graph restriction \(F(z,z)=(c,0)\) has a constant inverse.
The example rules out the displayed uniform estimates for
frozen extensions, including a bound based just on closeness
to the original line. It does not rule out simultaneous
two-variable choices, cancellation between scales, estimates
restricted to a failure sequence with additional hypotheses,
or a bound depending on the derivative of the **composition**
\(F(z,z)\) in a different argument.
