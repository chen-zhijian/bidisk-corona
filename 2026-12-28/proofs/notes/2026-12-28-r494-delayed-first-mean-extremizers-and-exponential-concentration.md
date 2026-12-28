# R494. Delayed first-mean extremizers and exponential concentration

28 December 2026. Endpoint. Working proof in the conditional case \(S_z\le1\) with failure of uniform inversion. The first part is an exact change of probability without this endpoint hypothesis. The goal is to preclude the existence of norming laws of arbitrarily small relative bound. Here we prove that a critical power in first mean forces mutually separating probabilities for the **same** parent. Absolute smallness on the original probability is insufficient for discard after this change.

## 1. Moving a relative bound

Let \(F\) be an algebra row of fixed length \(m\), with \(\delta\le |F|\le1\) on the closed bidisk. For a torus probability \(\mu\), assume
\[
        \left|\int FJ\,d\mu\right|\le h\int |J|\,d\mu
                            \qquad(J\in A^m).                  \tag{DF1}
\]
We have this on an exact norming law with \(h=C_F^{-1}\) by R099 (EN1–2). For a nonnegative integer \(a\), write
\[
  \alpha_p^\mu(a)=\sup_{H\in z^a A,\ \|H\|_{L^p(\mu)}\le1}
                                    \left|\int H\,d\mu\right|,
       \qquad 1\le p\le\infty,\qquad \alpha^\mu=\alpha_1^\mu .
\]
These numbers are nonincreasing in each of \(p,a\), equal to one at \(a=0\). If \(\alpha=\alpha^\mu(a)>0\), take a sequence \(H_l\in z^a A\) with \(\int|H_l|\,d\mu=1,\ \int H_l\,d\mu\to\alpha\). Pass to a weakly convergent subsequence \(|H_l|\mu\to\tau\) on the compact torus. Then
\[
 \begin{split}
       &\lim_l\int H_l B\,d\mu=\alpha\int B\,d\tau\qquad(B\in A),\\
       &\left|\int FJ\,d\tau\right|\le(h/\alpha)\int |J|\,d\tau,\qquad
         \alpha\,\alpha^\tau(n)\le \alpha^\mu(a+n)
                                    \quad(n\ge0).              \tag{DF2}
 \end{split}
\]
For the first identity extend the integration functional on \(z^a A\) in \(L^1(\mu)\) by Hahn–Banach with density \(D\), \(|D|\le\alpha\), so \(\int DH=\int H\) on this ideal. Writing \(\phi_l=H_l/|H_l|\) where nonzero gives
\[
       \int |D\phi_l-\alpha|^2 |H_l|\,d\mu
                   \le2\alpha\left(\alpha-\Re\int H_l\,d\mu\right).
\]
Use \(H_l B\) in the density identity. The remaining conclusions follow by (DF1) applied to \(H_l J\), and by testing \(H_l B\) at \(a+n\) for \(B\in z^n A\). There is no claim that \(\tau\ll\mu\).

## 2. An estimate uniform over the cuts

Fix \(0<r_0<r_1<1\) and \(0<t<1\). Suppose \(r_0\le\alpha\le r_1\). Consider any
\[
        e\in z^D A,\quad D\ge a,\qquad
        z^a(1-e)=FG,\quad \|G\|_\infty\le K,\qquad
        \operatorname{dist}(e,[0,1])\le\varepsilon              \tag{DF3}
\]
throughout the closed bidisk. For sufficiently small \(\varepsilon>0\), with constants depending only on the three fixed numbers, we have
\[
 \boxed{\begin{split}
  \mu\{\Re e\ge t\}&\le C\exp(-c/\varepsilon),\\
  \tau\{\Re e\le t\}&\le C(hK+\exp(-c/\varepsilon)),\\
  \alpha_p^\mu(a)&\le C\big(hK+\exp(-c/(p'\varepsilon))\big)
                                           \quad(1<p\le\infty).
 \end{split}}                                                   \tag{DF4}
\]
Here \(p'\) is the conjugate exponent. For \(|H|\mu\) instead of \(\tau\), with \(\int|H|\,d\mu=1,\ H\in z^a A\), add \(C(\alpha-\Re\int H\,d\mu)\) to the second bound.

To see this, take \(b\in(0,1)\), a fixed small \(\lambda>0\) with \(\cos\lambda>r_1\), and write
\[
  S(x)=\frac{\exp(\lambda(x-b)/\varepsilon)}
                   {1+\exp(\lambda(x-b)/\varepsilon)},\qquad
  q(x)=\frac{S(x)-S(0)}{S(1)-S(0)} .
\]
On the prescribed neighborhood the variable in the fraction has argument of modulus at most \(\lambda\). Thus \(|S|\le1,\ \Re S\ge(\cos\lambda)|S|\). Normalizing changes \(S\) by at most \(C e^{-c/\varepsilon}\), with constants now also depending on \(b\). The divided function \((1-q)/(1-x)\) is bounded by a fixed constant. This follows on \(\Re x\ge(1+b)/2\) by integrating the exponentially small derivative up to 1, and elsewhere from the denominator. Consequently \(Q=q(e)\in z^D A\) satisfies
\[
  z^a(1-Q)=F\widetilde G,\quad\|\widetilde G\|\le CK,\qquad
  \|Q\|\le1+C e^{-c/\varepsilon},\qquad
  \int|Q|\,d\mu\le C e^{-c/\varepsilon}.                         \tag{DF5}
\]
The last estimate uses \(\Re\int Q\le r_1\int|Q|\) and the sector bound. With \(b=t/2\) this proves the first assertion of (DF4). For any \(H\in z^a A\),
\[
                \left|\int H(1-Q)\,d\mu\right|
                            \le ChK\int|H|\,d\mu .               \tag{DF6}
\]
Indeed \(H/z^a\) is analytic and has the same modulus on the torus. Hölder's inequality on \(HQ\), with (DF5), gives the last assertion of (DF4). For the second use \(b=(1+t)/2\), so \(Q\) is exponentially small on \(\Re e\le t\). In (DF6) pass to \(H_l\) and use (DF2). It gives \(\alpha\Re\int Q\,d\tau\ge\alpha-ChK\), as required. For the finite version use \(\Re\int HQ\,d\mu\le\alpha\int|HQ|\,d\mu\) directly. These choices of \(b\) are separate. The probability \(\tau\) is selected once for the whole family of cuts.

## 3. Existence and separation in the putative equality case

Assume now \(S_z\le1\) and take any sequence as in (DF1) with \(h\downarrow0\). This forces failure and hence \(S_z=1\). Fix \(0<r<1\). Let \(a\) be the first power with \(\alpha^\mu(a)\le r\). It exists for small \(h\) since \(z^N\) has a lift with a fixed bound \(C\) for sufficiently large \(N\) depending on \(F\), by R486 §1. Thus \(\alpha^\mu(N)\le Ch\). For every fixed \(P>0\),
\[
 \sup_{\substack{0\le b<c\\ \log(1+c/(b+1))\le h^{-P}}}
 \ \sup_{1\le p\le\infty}
       \big(\alpha_p^\mu(b)-\alpha_p^\mu(c)\big)\longrightarrow0.
                                                                  \tag{DF7}
\]
Use R353 (EOC1) with \(n=b,\ D=c,\ 0<\gamma<1/P\) and fixed slack \(\xi>0\). For \(H\in z^b A\) with \(p\)-norm at most one, multiply the transfer by \(H/z^b\). The lift costs \(O_{\xi,\gamma}(h^{1-P\gamma})\) after (DF1) and the delayed term has \(p\)-norm at most \(1+\xi\). Let \(h\) tend to zero, then \(\xi\) tend to zero. In particular \(\alpha^\mu(a)\to r\), by using \(b=a-1\).

Choose any \(D\ge a\) with \(\log(1+D/(a+1))\le h^{-P}\). There are cuts (DF3) with \(\varepsilon=o(1),\ h K=o(1)\). Apply (EOC1) at \(a,a+D\) with the same fixed \(\gamma\), and compose the residual \(z^D H\) with the polynomial fixing 0 and 1 in R438 §1, for each fixed tolerance in turn. The divided difference at 1 costs a fixed finite factor at each tolerance. A slow diagonal choice gives the assertion uniformly over these integers. For bounded ratios one may instead use R438 (NRB3) at \(a,a+D\). In particular (DF4) implies
\[
       \alpha_p^\mu(a)\to0\quad\text{for every fixed }p>1,
       \qquad  \alpha^\tau(D)\longrightarrow1 .                 \tag{DF8}
\]
For the latter use \(Q\) in (DF5) and (DF6) with (DF2). Thus the first power \(a_p\) at which \(\alpha_p^\mu\le r\), for fixed \(p>1\), obeys
\[
                  \log(1+a/(a_p+1))>h^{-P}
\]
eventually for every fixed \(P\), using (DF7) and \(\alpha_p^\mu(a_p)\to r\). For a near-maximizer at \(a\) of first norm one, the finite version of (DF4) forces all but \(o(1)\) of its first mass onto a set of \(\mu\)-probability tending to zero. By Hölder, its \(p\)-norm diverges for every fixed \(p>1\). The conclusion for \(\tau\) is stronger than weak convergence on a single fixed test, since all cuts for the given row are allowed.

## 4. Checks and remaining issue

The \(L^1\) denominator cannot be replaced by the uniform norm in the Hahn–Banach argument. We used the exact norm in (DF2), not an interpolation between bounds with different error terms. The smallness at \(a\) for \(p>1\) is compatible with (DF7) because the earlier powers may be arbitrarily far away. Nor does the first inequality of (DF4) imply the same bound on \(\tau\). A direct check on the sector step is to put \(e\) on the small disk of radius \(\varepsilon\) about zero and use its uniform circle law. All positive moments vanish there. A uniform sector estimate without the small additive term for a nonzero analytic \(q\) with \(q(0)=0\) is impossible on that disk.

The remaining question is whether a transfer can be chosen or combined across powers so as to prevent this concentration on actual parents. In particular, (DF2) permits iteration at a multiplicative loss \(1/r\) per probability. The next test is to retain all past constraints on the new probability and determine how many separated stages survive at a fixed relative bound.
