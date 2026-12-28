# R365. Rank growth in every fixed relative interval at the non-strict endpoint

27 December 2026, endpoint. Conditional working proof. The input projection in [R359 (LRC5)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md) can be placed arbitrarily close to the cutoff under the non-strict hypothesis. We use the long inverse on a short delayed mask and compare two adjoints.

## 1. Result

Fix \(m,\delta\) as in R359, closed-bidisk algebra parents \(F\) with \(\delta\le|F|\le1\) on the closed bidisk, and arbitrary finite commuting contractions \(S_1,S_2\). Use \(N=S_1^*, R=F(S_1,S_2), A=RR^*, P_h=\mathbf1_{[0,h^2]}(A), d(h)=\operatorname{rank}P_h\). If \(S_z(m,\delta)\le1\), then for every fixed \(\tau,\gamma>0\)
\[
 \boxed{\displaystyle d(h)\le C_{\tau,\gamma}\exp(-c_{\tau,\gamma} h^{-1/\gamma})
                              d((1+\tau)h)\qquad(0<h\le1).}    \tag{NRI1}
\]
All constants can also depend on \(m,\delta\). This strengthens the conditional relative interval comparison of [R269](2026-12-27-r269-ranks-in-narrow-singular-value-intervals.md). It gives no rate uniform as \(\tau\downarrow0\).

## 2. Two metrics and the backward lift

Assume \(\|S_1\|<1\) first. Fix \(0<\eta<1\), and use the hats, indices \(i=0,1,2,4,\ldots,\ l_i=\max(1,i)\) and delays \(1\le k\le 2K\) of R359. For each \(i>0\) take a **separate short mask** by R269 §2, written in adjoint form
\[
 T_i=N^i\widehat b_i,\quad N^i(I-T_i)=\widehat J_i R^*,
 \quad \|b_i\|_\infty\le1+\eta,\quad \|J_i\|_\infty\le C_\eta .
\]
Here \(q_i=z^i b_i\) takes values within \(\eta\) of \([0,1]\). Use \(T_0=I\). For each \(i,k\) including zero index use [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) at \(n=i,D=i+k l_i\), with exponent \(\gamma\) and terminal norm at most \(1+\eta\). If \(S_z<1\) use uniform inversion for that estimate. Write
\[
 V=N^{k l_i},\qquad U=\widehat b_{ik},\qquad
 N^i(I-VU)=\widehat G_{ik}R^*,\quad
 \|G_{ik}\|_\infty\le C_{\eta,\gamma}(1+\log(1+2K))^\gamma .
\]
The symbol \(V\) in this section denotes the long shift only.

In the two Hilbert metrics \(I\) and \(M=I+A(A+h^2 I)^{-1}\), both adjoint coordinates are commuting contractions as in [R358 §2](2026-12-27-r358-all-exponential-rates-at-the-non-strict-endpoint.md). Hence \(U,V\) have norms at most \(1+\eta,1\), respectively, and \(T_i\) differs from its metric adjoint by at most \(2\eta\) in each metric. For the latter assertion use the two-contraction unitary dilation on the conjugate-coefficient polynomial approximants to \(q_i\). In particular
\[
                         \|[M,T_i]\|\le 8\eta.                  \tag{NRI2}
\]
Indeed insert \(T_i^*M\) between \(MT_i\) and \(T_i M\) and use \(I\le M\le2I\).

Let \(D\) be a positive contraction depending spectrally on \(A\), with \(\|R^*D\|\le 3h\). For \(X=T_iD,\ Y=U X\) we have
\[
        \|VY-X\|\le e=C_{\eta,\gamma} h(1+\log(1+2K))^\gamma .
\]
This uses the factor \(N^i\) in \(T_i\), commutation and the long equation, with the constant enlarged. There is no division by \(N\). For either metric \(M'\), with metric adjoint \(V^\dagger\), expand the square on \(x=Xv,\ y=Yv,\ \|v\|\le1\):
\[
 \|y-V^\dagger x\|_{M'}^2
      \le ((1+\eta)^2-1)\|x\|_{M'}^2
                     +2\|Vy-x\|_{M'}\|x\|_{M'} .
\]
Consequently \(Y-V^*X\) and \(MY-V^* MX\) have ordinary norm at most \(C\sqrt{\eta+e}\). By (NRI2) this yields
\[
                    \|[M,Y]\|\le C\sqrt{\eta+e}.                \tag{NRI3}
\]
This estimate uses both metrics for the same \(U\) and \(V\).

## 3. Filter and truncation

Take \(0<\tau\le1\) and for a single step assume \(H\ge (1+\tau/2)h\). Write \(\phi(v)=\log((v+2)/(v+1)),\ t_*=\phi(1)\). For a fixed positive integer \(l\) use
\[
 D=d_l(A/h^2),\qquad d_l(v)=1-(1-\phi(v)^l)^{\lceil t_*^{-l}\rceil}.
\]
Thus \(0<d_l\le1,\ d_l(1)\ge1-e_{\rm nat}^{-1}>1/2\), and \(d_l'(v)<0\) at finite \(v\ge0\). For \(v\ge1\), \(d_l(v)\le2(\phi(v)/t_*)^l\). For \(v\ge4\) use \(\phi(v)\le1/v\) to see \(\sqrt v d_l(v)\le3\), and for \(v\le4\) it is at most two. On \(v\ge1/h\) the filter is \(O(h)\) uniformly for small \(h\).

For \(H_0=(1+\tau/4)h\), the spectra of \(M\) on \(P_{H_0}\) and \(I-P_H\) are separated by at least \(c\tau\), by differentiating \(1+v/(1+v)\) on \([1,4]\). Thus (NRI3) and the separated exponential integral of R359 §5 give
\[
 \|(I-P_H) U T_i D\|\le C\tau^{-1}\sqrt{\eta+e}
     +8\left(\frac{\phi((1+\tau/4)^2)}{t_*}\right)^l .           \tag{NRI4}
\]
Indeed apply the integral to \((I-P_H)Y P_{H_0}\), and use the filter on the remaining inputs. Denote the right side by \(\Delta\).

Replace the long operator in R359 with
\[
           C_{ik}=N^{k l_i}P_H\widehat b_{ik} T_i .
\]
Then \(\|(C_{ik}-T_i)D\|\le e+\Delta\) and
\(\|N^i(I-C_{ik})D\|\le C_\eta h+e+\Delta\).
In the latter bound use the short equation. We can take \(C_\eta h\le e\) by the initial choice of constant. The projection is applied before the shift and after both coefficients.

## 4. Carrying the change through the rank proof

Here we use R359 (LRC5)–(LRC14) with the following explicit adjustments. Fix \(\sigma>1/\gamma\), take \(p=\lceil(\sigma+2)\log(1/h)\rceil,\ K=\lceil e_{\rm nat}^{p^2} d(H)/d(h)\rceil\) when \(d(h)>0\). Put \(B=D^4,\ a=d_l(1)^4\ge1/16\). Resume the notation \(V_i=I-T_i\).

* In the signed metric bounds before (LRC5) replace the maximal degree \(m_0=4p+2+m_1\) by \(m_0\deg(d_l\text{ as polynomial in }\phi)\). The sum of absolute polynomial coefficients grows at most as \(C_l^{m_0}\). Every negligible estimate therefore retains the form \(\sqrt{d(h)}\exp(-p^2/2+O_{l,m_1}(p\log(2+p)))\), including after integration in (LRC7). In (LRC5) the right multiplier after the input projection in written product order has norm at most four. Thus the same averaging over \(k\) works with a fixed factor. The two bounds following (NRI4) prove (LRC6) with \(\epsilon=e+\Delta\), since \(\|E_i x\|=\|N^i x\|\) in the ordinary dilation for original vectors.
* In (LRC8) use the separate short coefficients \(b_{a_j},J_{a_j}\) at every correction. This gives \(\|g_j\|\le C_\eta h(C_\eta\sqrt h)^j\). The same shift expansion, with \(\|D(I-P_{\sqrt h})\|\le C h\), gives (LRC9), with constant depending also on \(\eta\). For clarity denote the tolerance in the polynomial \(f\) of R359 by \(\eta'\). In (LRC10) the first error is at most \(C(\epsilon+\eta')+C_\eta h\) plus negligible terms. The mixed product bound has the same power \(h^{r+1}\) as before. The constants governing norms of the words in (LRC11) are absolute once \(C_\eta\sqrt h\) is sufficiently small. Thus take \(r\) as in R359 with the lower bound \(1/16\) for \(a\).
* In (LRC12)–(LRC13) the test error is \(C(\epsilon+\sqrt{C_\eta h})\sqrt{d(h)}\) for sufficiently small \(h\), by the same pairing using the short equation and the uniform lower bound for \(D\) on \(P_h\). The spectral gap at the next threshold in §6 is at least \(c_l h^\sigma\), because the derivative of \(d_l^4\) is strictly negative on \([1,4]\). This only changes the projected commutator error to \(C_l h^2\sqrt{d(h)}\). In particular, the coefficient of \(\epsilon\) in (LRC14) can be kept independent of \(l,\eta\). The trace and triangular block calculation then give
\[
      d((1+h^\sigma)h)\ge(1+1/288)d(h)                         \tag{NRI5}
\]
for \(\epsilon\) below an absolute positive tolerance and \(h\) sufficiently small depending on all fixed parameters.

First take the tolerance in this last assertion and \(\eta'\) sufficiently small. For fixed \(\tau\), choose \(l\) large and then \(\eta\) and the allowed upper bound on \(e\) small by (NRI4). These are fixed choices before shrinking \(h\). Fix now the final threshold \(H=(1+\tau)h\) and suppose
\[
             d(h)>0,\qquad \log(d(H)/d(h))<c h^{-1/\gamma}.
\]
At every intermediate \(u\in[h,(1+\tau/4)h]\) we have \(H\ge(1+\tau/2)u\). Recompute the filter, \(p,K\) and all estimates with \(u\) in place of \(h\), keeping \(H\) fixed. The error \(e\) is bounded by
\[
      2C_{\eta,\gamma} h
       (C_\sigma(1+\log^2(1/h))+c h^{-1/\gamma})^\gamma .
\]
Choose \(c>0\) small enough, then \(h\) small, to meet its allowed bound. Iterate (NRI5) up to the first crossing of \((1+\tau/4)h\). The last threshold is below \(H\) and there are at least \(c_\tau h^{-\sigma}\) steps. Since \(\sigma>1/\gamma\), the rank increase contradicts the assumed logarithmic upper bound. This proves (NRI1) after enlarging the prefactor for larger \(h\). Scaling the first contraction inward and taking closed thresholds from above as in R359 §6 removes strictness.

The near-contraction cost of the long lift was used in the ordinary and the resolvent metrics in §2. A fixed bound \(S>1\) in place of \(1+\eta\) leaves a defect of size \(\sqrt{S^2-1}\) in that argument. Likewise the steep filter degree can be very large. Simply substituting a shrinking \(\tau(h)\) in (NRI1) would not justify rank growth on that moving scale. A further test is whether one can dispense with the near-contraction hypothesis by constructing preimages in the narrower space directly from several successive bounded lifts.
