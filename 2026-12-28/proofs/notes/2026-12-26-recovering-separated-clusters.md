# Recovering separated clusters from analytic moments

26 December 2026. Working proof. Let \(\nu\in\mathcal P_z\) as
in [Moment cutoffs](2026-12-26-moment-cutoffs-for-high-powers.md).
For integers \(1\le D\le R\le T\), put \(x=T/R\). Assume
that on almost every fiber there is a decomposition
\[
 \nu_z=D^{-1}\sum_{i=1}^D \mu_{z,i},\qquad
 \omega_i=\frac{\int w\,d\mu_{z,i}}{|\int w\,d\mu_{z,i}|},
 \quad {\rm dist}(\omega_i,\omega_j)\ge c/R\quad(i\ne j),
 \quad
 \int {\rm dist}(w,\omega_i)^{1+\beta}d\mu_{z,i}
                 \le C_0 T^{-1-\beta}.                          \tag{RR1}
\]
Each \(\mu_{z,i}\) is a probability, \(0<\beta\le1\),
\(c>0\), and distance means angle in radians. The decomposition
can be measurable with no analytic labels. One may start
with other centers if \(x\) is large, since moving them to
the normalized means costs \(O(1/T)\) by (RR1) and Hölder.
No lower bound on how much of the whole circle is occupied
is needed.

## 1. Conclusion

Uniformly for all sufficiently large \(x\) there is a monic
polynomial of degree \(L\) in \(w\) with bounded analytic
coefficients of \(z\). It has nonzero discriminant as an
analytic function, and all its roots are in the closed disk,
including for interior \(z\). Almost everywhere on the boundary,
label the roots so that
\[
 \begin{split}
  L&=\left\lceil 64 R\log x/\log\log x\right\rceil,\qquad
        s=(\beta/256)\log\log x,\\
  |\lambda_i-\omega_i|&\le C/(R x^{1+\beta/3})\quad(1\le i\le D),
         \qquad |\lambda_i|\le e^{-s/R}\quad(D<i\le L),\\
  \sup_{|v|=1}\sum_{i=1}^L
     \frac{1-\rho^2|\lambda_i|^2}{|1-\rho\lambda_i v|^2}
           &\le L+C R,\qquad \rho=e^{-2/R}.                    \tag{RR2}
 \end{split}
\]
Constants and the threshold for \(x\) may depend on
\(c,C_0,\beta\) only. This precision is \(o(1/T)\).
The extra roots need not correspond to any cluster. A later
step uses their radial bound and the last inequality together.
The construction and the proof are given below.

## 2. A localized entire factor

Take a fixed smooth function \(\chi\) equal to one on
\([0,1]\) and zero on \([2,\infty)\). Define
\[
 b_R(t)=(1-t)\exp\Big(\sum_{k\ge1}\chi(k/R)t^k/k\Big),\quad
 B(v)=\prod_i b_R(\omega_i v),\qquad
 A(v)=\exp\left(D\int\log b_R(wv)d\nu_z(w)\right) .              \tag{RR3}
\]
In \(A\) take the analytic logarithm zero at 0 for \(|v|<1\).
The coefficients of \(A\) are bounded analytic functions
of \(z\), since each uses finitely many analytic moments.
The function \(B\), used only for estimates, is entire in
\(v\) on each boundary fiber. Its only zeros are
\(\bar\omega_i\), all simple. For \(r=e^{-1/R}\) and
\(|t|\le\pi\), the logarithm \(u(t)=\log b_R(r e^{it})\)
satisfies for \(j=0,1,2\),
\[
         |u^{(j)}(t)|\le C_a R^j (1+R|t|)^{-a}                 \tag{RR4}
\]
for every fixed positive integer \(a\). In fact
\(u=-\sum_{k\ge1}(1-\chi(k/R))r^k e^{ikt}/k\).
After differentiating, the coefficients are \(R^{j-1}\)
times a fixed smooth function of \(k/R\), zero near zero
and rapidly decreasing. Their absolute sum is \(O(R^j)\)
and the absolute sum of their \(a\)-th differences is
\(O_a(R^{j-a})\), by integrating derivatives over unit
steps. Multiplication by \((1-e^{it})^a\) proves (RR4).
Separation now gives
\[
            C^{-1}\le |B(v)|\le C\qquad(|v|\le r)               \tag{RR5}
\]
using the maximum principle also on \(1/B\).

On \(|v|=r\) the logarithms in (RR3), summed using their
specified branches, differ by at most \(C x^{-1-\beta}\).
Here are details. For one center put \(t=\arg(\omega_i v)\)
in \([-\pi,\pi]\), \(d_i=1+R|t|\), and
\(y=\arg(w/\omega_i)\) in the same range. Its mean obeys
\(|\int y|\le C\int |y|^{1+\beta}\), since
\(\int\sin y=0\) by normalization of the mean. On
\(|y|\le d_i/(4R)\), Taylor's formula and (RR4) bound
\[
 |u(t+y)-u(t)-yu'(t)|
       \le C_a R^2 y^2 d_i^{-a}
       \le C_a (R|y|)^{1+\beta} d_i^{1-\beta-a}.
\]
The estimates are circular if an angle crosses the cut.
On the complement use boundedness of \(u\), Markov's
inequality and (RR4) for the linear term. Its integrated
remainder is bounded by \(C x^{-1-\beta}d_i^{-1-\beta}\)
if \(a\ge3\). The same bound holds for the other part and
for the integrated linear term. Since
\(\sum_i d_i^{-1-\beta}\le C_{c,\beta}\), we have
\[
                  \sup_{|v|=r}|A(v)-B(v)|\le C x^{-1-\beta}.    \tag{RR6}
\]

## 3. Bounds on larger circles

Uniformly for \(u_0\ge1\), we claim
\[
    \exp(-C e^{3u_0})\le |B(v)|\le \exp(C e^{3u_0})
                              \qquad (|v|=e^{u_0/R}).           \tag{RR7}
\]
In fact, writing \(\chi_k=\chi(k/R)\), one has
\[
   \frac{t b'_R(t)}{b_R(t)}=
                  \frac{\sum_{k\ge1}(\chi_k-\chi_{k-1})t^k}{1-t}.
\]
For \(|t|\le e^{u_0/R}\) the numerator is at most \(C e^{2u_0}\).
For a fixed integer \(a\ge1\), an additional bound is
\(C_a e^{2u_0} (R|1-t|)^{-a}\) when \(|t|\le1\).
For \(1\le|t|\le e^{u_0/R}\) use the same bound with
\(|1-t^{-1}|\) instead of \(|1-t|\), by taking differences
in the opposite direction. Indeed the sum of absolute
\(a\)-th differences of the coefficients is \(O_a(R^{-a})\),
and in the latter case the largest exponent is at most \(2R\).
For centers whose angular difference \(\psi=\arg(\omega_i v)\)
has \(|\psi|\ge1/R\), both applicable denominators are bounded
below by \(c_1|\psi|\) along the radius from \(r\) to
\(e^{u_0/R}\). Integrating the logarithmic derivative over
an interval of logarithmic length \((1+u_0)/R\) bounds
the change in log modulus by
\(C(1+u_0)e^{2u_0}(R|\psi|)^{-3}\) taking \(a=2\).
These estimates are summable by separation.
For the bounded number of remaining centers compare the
two factors in \(b_R\) directly. At the two ends of the
radius the ratio of the moduli of \(1-t\) lies between
\(c_2\) and \(C(1+u_0)e^{u_0}\), since \(u_0\ge1\).
The exponent changes by at most \(C(1+u_0)e^{2u_0}\) by
summing the differences termwise. This proves (RR7).

The same computation for \(-1\le u_0\le1\) gives
\[
 c_3\min(1,R\min_i|1-\omega_i v|)
          \le |B(v)|\le C,\qquad r\le |v|\le e^{1/R}.           \tag{RR8}
\]
Here only the factor closest to zero can have small modulus
compared with its value on \(|v|=r\). Among the boundedly
many centers with \(|\psi|<1/R\), every other distance
is at least a fixed positive multiple of \(1/R\), by
separation. The comparison for their exponential factors
is bounded in both directions as above.

## 4. Polynomial approximation with a controlled exterior radius

Let \(T_L\) be a smooth Taylor cutoff equal to one through
\(L/2\), zero from \(L\) onward, of uniformly bounded
convolution norm on each circle centered at zero. Use a
fixed smooth two-sided cutoff on the integer lattice scaled
by \(L\). Set \(P(v)=T_L A(v)+e_0 v^L\) with
\(|e_0|\le x^{-3}\), to be chosen. For \(s'=(\log\log x)/6\)
we can take \(x\) so large that \(1\le s<s'\).
Then for \(|v|\le e^{s/R}\), (RR6) and polynomial growth
outside \(|v|=r\) give
\[
    |T_L(A-B)(v)|\le C x^{-1-\beta}
                                  \exp((s+1)L/R).
\]
For \(B-T_L B\) use (RR7) at \(s'\), the convolution
bound and the zero of order at least \(L/2\) at zero.
Thus on the same disk
\[
    |B-T_L B|\le C\exp\left(C e^{3s'}-(s'-s)L/(2R)\right).
\]
Uniformly in \(R\ge1\), the first exponential factor
\(\exp((s+1)L/R)\) is \(x^{\beta/4+o(1)}\) as \(x\to\infty\).
The second bound is \(O(x^{-4})\), since \(e^{3s'}=\sqrt{\log x}\)
and \(32(1/6-\beta/256)>4\).
The extra term \(e_0 v^L\) is at most \(x^{-3+\beta/4+o(1)}\).
In particular
\[
              \sup_{|v|\le e^{s/R}}|P(v)-B(v)|
                                \le x^{-1-\beta/2}.             \tag{RR9}
\]
No factor \(R\) from summing a tail coefficient by coefficient
occurs here. This matters if \(R\) is very large compared
with \(x\).

Use (RR7) with \(u_0=s\). Its lower bound is \(x^{-o(1)}\).
Rouché's theorem gives exactly \(D\) zeros of \(P\) in
\(|v|<e^{s/R}\). By (RR8)–(RR9) each of the disjoint disks
of radius \(1/(R x^{1+\beta/3})\) about \(\bar\omega_i\)
has one of these zeros. These arguments apply on a common
set of full measure in the first coordinate.

The polynomial \(w^L P(1/w)\) is monic with bounded analytic
coefficients in \(z\). Choose \(e_0\) in the given range
avoiding multiple roots at \(z=0\), which excludes at most
finitely many choices by the derivative of that polynomial
in \(w\). In particular the discriminant is nonzero almost
everywhere on the boundary. Let
\(\sigma_0=(1+3/(R x^{1+\beta/3}))^{-1}\).
Replace \(P(v)\) by \(P_*(v)=P(\sigma_0 v)\). Then
\(w^L P_*(1/w)\) has the first two lines of (RR2) and the
disk bound on the boundary by the reciprocal zero locations.
It has the interior disk bound too. Each positive power
sum of the roots is analytic with essential boundary bound
\(L\), hence bounded by \(L\) inside. For each fixed interior
\(z\), these sums give a power series on the unit disk with
rational expression \(\sum_i(1-\lambda_i v)^{-1}\), including
the constant \(L\). A pole strictly inside cannot be canceled,
even by repeated roots. This proves the bound.

Finally \(C^{-1}\le |P_*|\le C\) on \(|v|\le r\)
by (RR5) and (RR9). Thus \(|P_*'/P_*|\le C R\) at
radius \(\rho\), by Cauchy's estimate and \(r-\rho\ge c_4/R\).
For \(|v|=1\) the last sum in (RR2) equals
\[
            L-2\Re\frac{\rho v P_*'(\rho v)}{P_*(\rho v)} .
\]
This completes the proof. The equal masses enter (RR3)
through the exact integer exponent of each factor in \(B\).
An arbitrary fractional exponent would in general destroy
the entire extension used in (RR7) and the truncation step.

## 5. A diagnostic of the cutoff, including a failed fixed cutoff

As a numerical check only, take \(D=8,\ R=16\), centers of
turns \(0.03+0.44 j/7+0.08\sin(1.3j)/R\), \(0\le j<8\),
and give each center two equal subatoms displaced by
\(\pm 1/T\) radians. Use the smooth transition
\(\chi(1+t)=e^{-1/(1-t)}/(e^{-1/t}+e^{-1/(1-t)})\),
\(0<t<1\), and cutoff \(\chi(2k/L)\).
Compute the Taylor coefficients from \(a_0=1\),
\(k a_k=-\sum_{j=1}^k (1-\chi(j/R))D(\int w^j d\nu_z)a_{k-j}\).
Then use the roots of the reversed cutoff polynomial,
before the perturbation and final contraction.

| \(x\) | \(T\) times maximum nearest-root error for \(L=6R\) | same for \(L=18R\) | largest extra root modulus to power \(R\) for \(18R\) |
| --- | --- | --- | --- |
| 8 | 0.4702 | 1.2621 | 0.8979 |
| 64 | 2.1029 | 0.0953 | 0.5167 |
| 256 | 8.3161 | 0.0237 | 0.4219 |

The shorter fixed cutoff leaves visible bias as the clusters
narrow. The second cutoff also has no uniform guarantee
when held fixed. These are checks of the coefficient formula
and a warning on scales. Neither fixed ratio is the choice
used in (RR2).
