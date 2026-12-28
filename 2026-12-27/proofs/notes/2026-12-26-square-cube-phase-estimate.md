# A square and cube estimate for the first mixed moment

26 December 2026. Approximation track. Use the two seminorms
\(M,D\) in [First mixed moment](2026-12-26-the-first-mixed-moment.md).
The elementary lower factor there can be strictly improved,
uniformly over the disk algebra. In detail,
\[
 \boxed{\displaystyle
     \frac12+10^{-156}\ \le\
      \inf_{\substack{p\in A(\mathbb D)\\D(p)>0}}\frac{M(p)}{D(p)}
       \ \le\ \frac2\pi .}                                       \tag{SC1}
\]
The small explicit saving is just for definiteness.
We have not determined the sharp constant. These estimates
address the first variation in (FM2), not the unrestricted
bidisk corona bound.

## 1. Recovering a phase against an analytic density

Write \(d\Lambda=\log(1/|w|^2)dA(w)\) with area normalized
by \(\pi\). For \(g\in H^1_0,\ \|g\|_1=1\) let
\(g=u v\), where \(u,v\in H^2\),
\(|u|^2=|v|^2=|g|\) on the circle. This is ordinary disk
inner-outer factorization. Put \(d\mu=|g|\,dm\).
Let \(a,b\) be analytic contractions, continuous up to the
boundary, and \(c=b^2-a^3,\ \eta=\|c\|_{L^2(\mu)}\).
Choose a twice continuously differentiable cutoff
\(\chi(t)\) equal to zero for \(t\le1\) and one for \(t\ge4\),
with \(0\le\chi\le1,\ |\chi'|,|\chi''|\le1\).
For example on the middle interval use
\(10s^3-15s^4+6s^5,\ s=(t-1)/3\). For \(0<r<1/4\) set
\[
       H=\chi(|a|^2/r^2)\frac b a,\qquad L=1+3\log(1/r)
\]
with \(H=0\) near the zeros of \(a\). Then
\[
 \left|\int_{\mathbb T} g H\,dm\right|
        \le 406\sqrt{r}\,L+16\eta/r^6.                            \tag{SC2}
\]
In particular, if \(a,b\) converge in \(L^2(\mu)\) to the
square and cube of a common unimodular phase \(f\) along
a sequence (all data allowed to vary), then
\(\int g f\,dm\to0\). First keep \(r\) fixed, using
\[
 \|H-f\|_{L^1(\mu)}
    \le r^{-1}\big(\|b-f^3\|_{L^2(\mu)}
                  +2\|a-f^2\|_{L^2(\mu)}\big).                  \tag{SC3}
\]
For this inequality, on \(|a|\ge2r\) divide \(b-af\) by \(a\).
Where the cutoff differs from one use
\(1\le2|a-f^2|\) and divide the cutoff term only if \(|a|\ge r\).
Then decrease \(r\).

Here is the proof with constants. For any analytic contraction
\(q\) and \(x\in H^2\),
\[
 \|q' x\|_{L^2(d\Lambda)}\le2\|x\|_2,\qquad
 \|\mathbf1_{\{|q|\le t\}}q' x\|_{L^2(d\Lambda)}
       \le 2t\sqrt{\mathrm e\log(1+t^{-2})}\ \|x\|_2 .            \tag{SC4}
\]
The first follows by differentiating \(qx\) and using
\(\int |x'|^2 d\Lambda=\|x\|_2^2-|x(0)|^2\).
For the second use the subharmonic potential
\(\psi=\log(1+|q|^2/t^2)/\log(1+t^{-2})\).
Green's formula for \(\exp(\psi)|x|^2\) bounds
\(\int |x|^2\partial\bar\partial\psi\,d\Lambda\)
by \(\mathrm e\|x\|_2^2\), since the other term in its mixed
derivative is \(\exp(\psi)|x'+x\partial\psi|^2\) and
\(0\le\psi\le1\). Here \(\partial\bar\partial\) means the scalar
mixed derivative, one fourth the Laplacian. On \(|q|\le t\),
\(\partial\bar\partial\psi\ge1/(4t^2\log(1+t^{-2}))\).

Since \(g(0)=0\), Green's formula for \(gH\) bounds the left
side of (SC2) by the integral over \(r\le|a|\le2r\) of
\[
   \frac{|g'||b||a'|}{r^2}
  +\frac{|g||b'||a'|}{r^2}
  +\frac{2|g||b||a'|^2}{r^3}                                    \tag{SC5}
\]
against \(d\Lambda\). Indeed
\(\bar\partial H=b\chi'(|a|^2/r^2)\overline{a'}/r^2\).
For rigor one can first apply Green on every smaller disk of
radius \(R\), with logarithm \(\log(R^2/|w|^2)\), and then
let \(R\uparrow1\). The boundary products converge in first norm,
and (SC4) gives absolute integrability, also for
\(g'=u'v+u v'\).

On the part with \(|c|\le r^3\), one has \(|b|\le3 r^{3/2}\).
For \(x=u,v\), (SC4) gives bounds \(7r\sqrt L\) for
\(\|a'x\|\) there and \(10 r^{3/2}\sqrt L\) for \(\|b'x\|\),
using \(t=2r,3r^{3/2}\) respectively. The norms use \(d\Lambda\).
Since \(\|x'\|\le1\), Cauchy–Schwarz bounds the integrals
of the three terms by
\(42\sqrt{rL},70\sqrt r L,294\sqrt r L\).
On the remaining part use
\(\|\mathbf1_{\{|c|>r^3\}}a'x\|
       \le r^{-3}\|a' c x\|\le 2\eta/r^3\)
by (SC4) and \(\|cx\|_2=\eta\) on the circle.
Bound the other derivative factor by its full norm.
The three bounds are now \(4\eta/r^5,4\eta/r^5,8\eta/r^6\).
Addition proves (SC2).

## 2. Application to the moment extremum

Normalize \(D(p)=1\). Suppose \(M(p)<1/2+\epsilon\) with
\(\epsilon=10^{-156}\). Choose \(M(p)<m_0<1/2+\epsilon\).
Real-part separation as in (FM2) gives \(H_0\in z\mathcal A\)
with
\[
          \Re(z\bar p-H_0)\le m_0 .
\]
Write \(H_0=\sum_{j\ge1} z^j h_j(w)\), so \(h_j\) belong to
the disk algebra. At each \(|w|=1\) define a probability in \(z\)
by its continuous nonnegative density
\[
             1-m_0^{-1}\Re(z\bar p-H_0).
\]
Its first three moments of \(\bar z\) are
\[
    m_1=(h_1-\bar p)/(2m_0),\quad
         a=h_2/(2m_0),\quad b=h_3/(2m_0).
\]
In particular \(a,b\) are analytic contractions. By the dual
formula for \(D\) choose \(g\in H^1_0,\ \|g\|_1=1\) with
\(\Re\int g\bar p\,dm>1-\epsilon\).
Put \(f=-|g|/g\) where \(g\ne0\), and \(d\mu=|g|dm\).
Averaging first with the probability in \(z\), then with \(\mu\),
\[
 \alpha^2=\mathbb E|\bar z-f|^2
     =2-2\Re\int m_1\bar f\,d\mu
     <2-(1-\epsilon)/m_0\le 6\epsilon .
\]
Here \(\int g h_1\,dm=0\). The power difference inequality
on the circle and conditional averaging give
\(\|a-f^2\|_{L^2(\mu)}\le2\alpha\),
\(\|b-f^3\|_{L^2(\mu)}\le3\alpha\), whence
\(\eta\le12\alpha\). But (SC2)–(SC3) now imply
\[
           1=\left|\int g f\,dm\right|
                \le 406\sqrt r L+192\alpha/r^6+7\alpha/r.
\]
With \(r=10^{-12}\) and \(\alpha<3\cdot10^{-78}\) the right
side is below \(0.036\), a contradiction. This proves the
lower bound with a constant independent of \(p\).

## 3. The logarithmic family

For \(0<r<1\), set \(p_r(w)=\log((1+r w)/(1-r w))\),
using the branch real at zero. Then
\[
             2r\le M(p_r)\le2,\qquad D(p_r)\longrightarrow\pi .
                                                                    \tag{SC6}
\]
The diagonal law gives the lower bound. For any
\(\nu\in\mathcal P_z\), the conditional average of \(p_r(w)\)
given \(z\) is the boundary function of a bounded analytic
disk function, since its negative frequencies vanish. Its
imaginary part has modulus at most \(\pi/2\), by the range
of \(p_r\). The derivative at zero of a holomorphic function
into this horizontal strip has modulus at most two. Indeed
write it as \(\log((1+\psi)/(1-\psi))\) with \(\psi\) Schur
and apply Schwarz–Pick. This derivative is exactly the conjugate
of the mixed moment. For the distance use the analytic
approximant \(p_r\) to \(\bar p_r\), with error at most \(\pi\).
For the reverse bound test \(g=w/(1-rw)\) in the distance formula,
prior to normalizing. The pairing equals
\(p_r(r)/r\sim\log(1/(1-r))\), and
\[
     \|g\|_1\sim \pi^{-1}\log(1/(1-r)).
\]
Indeed integrate the reciprocal square root of
\((1-r)^2+4r\sin^2(t/2)\), first outside a fixed small arc
where the contribution stays bounded, then on the arc by
comparison with \((1-r)^2+r t^2\) with multiplicative constants
tending to one as the arc shrinks. This proves (SC6) and the
upper bound in (SC1). Uniform polynomial approximation preserves
the same infimum in (SC1) by continuity of both seminorms.

