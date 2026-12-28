# Changing a representing law by a mixed Toeplitz resolvent

26 December 2026. Unconditional working identities. The base case
of the norm formula, for an inner symbol and the specific singular
law of that paper, is [075, §§11–13] in the
[dated collection](../../output/pdf/bidisk-corona-2026-12-24/notes).
Here there is an arbitrary starting law, a second law with bounded
density, and an exact norm for the term lost in passing between them.
The two laws live on the same torus, even when the original measure
is supported on a curve.

Let \(\nu\in\mathcal P_z\) annihilate \(zA\) on the distinguished
boundary, \(A=A(\mathbb D^2)\). Its disintegration is
\(dm(z)d\nu_z(w)\) and the moments \(a_j(z)=\int w^j d\nu_z\)
are boundary functions of analytic contractions. Put
\[
 H(z,v)=1+2\sum_{j\ge1}a_j(z)v^j,\qquad
             \theta=(H-1)/(H+1).
\]
By the Poisson formula first in \(v\) then in \(z\), \(\Re H>0\).
Thus \(\theta\) is Schur and divisible by \(v\). It is also
divisible by \(z\) if \(\nu\) represents the origin.

Use ordinary product Hardy space \(\mathscr H\), with the torus
inner product linear in its first entry. Let \(Cg=P_{\ge0}^w(\theta(z,\bar w)g)\) and define
\[
   Q_{a,b}=(I-a C)(I-b C)^{-1},\quad
   Q_b=Q_{1,b},\qquad D_b=C(I-b C)^{-1},\qquad |b|<1 .          \tag{MR1}
\]
Here \(|a|<1\) or \(a=1\). The compression \(C\) is a contraction
and lowers polynomial degree in \(w\) by at least one. Products
of compressed symbols analytic in \(z,\bar w\) are exact, since
negative \(w\) frequencies cannot reenter. Only the inverses with
\(|b|<1\) in (MR1) need to be bounded on \(\mathscr H\).

For \(|b|<1\) define
\[
 d\nu_b=\Re\frac{1+b\theta(z,\bar w)}{1-b\theta(z,\bar w)}\,dm_2 ,
 \qquad \nu_1=\nu,\qquad \nu_0=m_2 .
\]
The boundary values in the density are taken relative to product
Haar \(m_2\), not relative to \(\nu\). The laws belong to
\(\mathcal P_z\), or to \(\mathcal P_0\) if \(\nu\) represents
the origin, by expanding the geometric series. For \(|b|<1\)
the density lies between \(M_b^{-1}\) and \(M_b\), where
\(M_b=(1+|b|)/(1-|b|)\). These laws depend on \(\nu\).

## 1. The identity

For \(|b|\le |a|\), with parameters as in (MR1), one has
\[
 \boxed{\displaystyle
 \|g\|_{\nu_b}^2
       =\|Q_{a,b}g\|_{\nu_a}^2+(|a|^2-|b|^2)\|D_b g\|_2^2 .}   \tag{MR2}
\]
The unmarked \(2\)-norm uses \(m_2\). This holds also fiber by
fiber for a.e. \(z\), for vector inputs, and for \(g\in\mathscr H\).
The map to the singular law is interpreted by analytic completion.
In particular \(Q_b 1=1\) and
\[
        \|Q_b g\|_\nu^2+\frac{1-|b|^2}{|1-b|^2}
                      \|g-Q_b g\|_2^2=\|g\|_{\nu_b}^2.          \tag{MR3}
\]
The same \(Q_b g\) has two interpretations in this statement,
as the limits of the images of the same polynomials in the two
norms. There is no claim of a general trace for \(\mathscr H\).

For the proof, on a finite polynomial in \(w\) use
\[
      \|(I-a C)x\|_{\nu_a}^2=\|x\|_2^2-|a|^2\|Cx\|_2^2 .
\]
Indeed the norm of \(q\) on the left before substitution is
\(\Re\langle (I+a C)(I-a C)^{-1}q,q\rangle\).
This follows by the \(w\)-moments, because
\(1+2\sum_{i\ge1}a^i\theta^i=(1+a\theta)/(1-a\theta)\)
inside the disk and only finitely many coefficients enter.
This includes \(a=1\) for the original measure even when it has
no density. Apply the identity twice at \(x=(I-b C)^{-1}g\)
and subtract. Approximation proves the assertions for general
\(g\), using the bounds for \(\nu_b\). Polynomial outputs with
bounded analytic \(z\)-coefficients belong to the closure of \(A\)
by approximating the finitely many coefficients in \(H^2_z\) and
using the Haar marginal. The fiberwise extensions follow either
directly on the good fibers or by subsequences. In particular
integration against \(\nu_z\) of \(Q_b g\) gives the integral of
\(g\) against \((\nu_b)_z\), by polarization with the constant.

These contractions compose exactly:
\(Q_{a,b}Q_{b,c}=Q_{a,c}\) for decreasing moduli and intermediate
modulus below one. Also \(D_b Q_{b,c}=D_c\). Thus in a chain from
\(1\) down to \(c\), each squared norm difference for the transported
vector has the *same* factor \(\|D_cg\|_2^2\), multiplied by the
difference of squared moduli. No count of intermediate parameters
occurs.

## 2. The commutator

For a polynomial row \(F\), put
\[
  K_{F,z} d
    = P_{\ge0}^w(F(z,w)d(z,w)),\qquad
       d(z,\cdot)\in H^2_{<0}(w)^m ,
\]
on each fiber. This is the one-variable Hankel map to nonnegative
frequencies. All terms here involving \(F\) are regular in \(w\)
in the polynomial case. Then
\[
 \begin{split}
  Q_b(Fg)-F Q_b g
     &= -(1-b) K_{F,z} d_b(g),\\
 d_b(g)&=P_{<0}^w\left(\frac{\theta}{1-b\theta}g\right),
 \qquad
 \|d_b(g)\|_2^2+\|D_b g\|_2^2
     \le (1-|b|^2)^{-1}\|g\|_{\nu_b}^2 .                       \tag{MR4}
 \end{split}
\]
For the last inequality use
\((1-|b|^2)|\theta|^2\le 1-|b\theta|^2\) and orthogonality.
The first identity follows by expanding \(Q_b=I-(1-b)D_b\),
retaining the part that has returned from negative powers.
These identities and inequalities are fiberwise. With \(Q_{a,b}\)
the coefficient in the first line is \(b-a\) instead of \(b-1\).

For algebra rows, the first line holds with the Hankel product
on the right understood by approximation in the uniform row norm
and completion in the *output* measure. There is also a direct extension when
\(K_{F,z}\) on negative polynomials is bounded into \(L^2(\nu_z)\),
using the continuous expressions \(P_{\ge0}(F w^{-j})\) on the
monomials. Here is a justification that does not identify an
ordinary Hardy boundary limit with its value on a singular measure.

Work at fixed good \(z\). First take a polynomial \(g\). Then
\(d=d_b(g)\) is bounded, since only finitely many nonnegative
terms have been subtracted from a bounded function. Let \(\chi\)
be smooth, one on \([-1,1]\) and zero outside \((-2,2)\).
Truncate \(F\) and \(d\) smoothly by factors \(\chi(j/N)\)
and \(\chi(k/N)\) on \(w^j\) and \(w^{-k}\), respectively,
obtaining \(F_N,d_N\). One has
\[
                 \|K_{F_N,z}d-K_{F,z}d_N\|_\infty\to0 .         \tag{MR5}
\]
Indeed the bilinear multiplier on \(j\ge0,\ k>0\) is
\[
           \mathbf1_{u\ge v}(\chi(u)-\chi(v)),
                  \qquad u=j/N,\quad v=k/N .
\]
It has norm at most \(C\) on two bounded inputs, uniformly in
\(N\). To see this, subtract \(-L(u)\chi(v)\), where \(L\)
is smooth, zero for \(u\le2\) and one for \(u\ge3\).
That product has the desired bound by ordinary smooth cutoffs,
using identity minus a compact cutoff on \(u\ge0\).
The remainder on the positive quadrant has compact support.
Use the same expression on the plane cut off smoothly in a
large fixed box, keeping all values needed on the quadrant.
In coordinates \(u-v,v\) it is continuous and piecewise smooth,
with the sole interface at \(u-v=0\). Every fixed tangential
derivative is still continuous across this line. Two normal
derivatives therefore give a finite measure, also after two
tangential derivatives. On a larger period box the Fourier
series is absolutely summable by the bound
\(C(1+|i|)^{-2}(1+|l|)^{-2}\) in the two dual indices.
On the support use this series with separate smooth cutoffs
of both original coordinates to avoid its other periods.
Each exponential gives translations of the inputs, which
proves the bound. The calculation for bounded \(d\) follows
also by Fejér approximation, since for fixed \(N\) only
finitely many coefficients of \(d\) enter. Now approximate
\(F\) uniformly by a polynomial, for which the difference
is identically zero at large \(N\). This proves (MR5).

The left side of (MR4) with \(F_N\) tends to that with \(F\)
in \(L^2(\nu_z)\) by (MR2). On the right, (MR5) and the
assumed Hankel bound give convergence to \(K_{F,z}d_b(g)\)
in that same norm. General \(g\) follow by (MR2), the second
line of (MR4), and polynomial density on the fiber. If the
Hankel bound varies with \(z\), these identities are first
fiberwise, with integrability of the difference in (MR4)
following from its left side.

No bounded inverse for \(Q_b\) on the original analytic space
is asserted. Even uniform liftability of scalar inverse columns
at bounded damping is false, as shown in the companion test.

