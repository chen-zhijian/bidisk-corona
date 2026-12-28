# R317. Arbitrarily many earlier samples at a winning edge

27 December 2026, endpoint. Conditional working proof under **failure alone** at fixed \(m,\delta\). The uniform estimate below uses specially composed parents. The reduction to polynomials in conditional moments and the annulus estimate are independent of failure.

We use [R307 (JL1)–(JL3)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md), [R312 (SG1)–(SG5)](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md) and [R316 (MG1)–(MG6)](2026-12-27-r316-division-on-marked-graphs-without-the-endpoint-assumption.md). The issue in [R315 §5](2026-12-27-r315-division-on-losing-edges-and-the-exact-limiting-error.md) is that removing auxiliary variables by conditional expectation can introduce negative frequencies at the shared vertex. The number of variables can make a degree count unusable.

## 1. Statement and order of the choices

Use normalized Haar measures \(dm,dm_2\), Euclidean norms and the bidisk algebra \(A=A(\mathbb D^2)\). Start with a sequence of rows \(F_*\in A^{1\times m}\) with \(\delta\le |F_*|\le1\) on the **closed bidisk** and infimum inverse costs \(1/\lambda\to\infty\). Fix an integer \(k\ge2\). We can choose the data in R307, retaining the conclusions of R316 for fixed finite graphs, so that the following assertions hold. In particular \(F\) is a composition of \(F_*\) with a self-map of the closed bidisk, holomorphic inside. The gap is unchanged in the sense of the same two bounds. Write \(Y\) for \(\lambda\) times a composed inverse as in R312, so that \(FY=\lambda\) and \(\|Y\|_\infty\le1+o(1)\).

For a central cell \(i,j\), give \((z,w)\) the law \(\rho_{ij}\,dm_2\). A leaf at \(z\) has variable \(v\) with conditional law \(\rho_{uv'}(z,v)\,dm(v)\) for a mark \(u<i,\ 1\le v'\le k\). A leaf at \(w\) has variable \(t\) with conditional law \(\rho_{u'v''}(t,w)\,dm(t)\) for \(v''<j,\ 1\le u'\le k\). We call these leaves earlier. Each may also use a convex mixture of the indicated cells with fixed weights. The leaves are conditionally independent given the central pair. Both marginals of each cell are Haar. These are probability laws without any graph normalization error.

The central edge is a strict winner. In **each input**, after the data are fixed, allow any finite number of earlier leaves at either endpoint, including zero. Let \(G\) be a column in the polydisk algebra on all these variables, with uniform norm on the full torus. Then
\[
 \boxed{\quad
 \mathbb E FG=\lambda\mathbb E Y^*G+o(\lambda)\|G\|_\infty,\qquad
 \sup_{\|G\|_\infty\le1}|\mathbb E FG|=(1+o(1))\lambda .
 \quad}                                                        \tag{ES1}
\]
The error is uniform in the counts, marks and columns. Thus at every fixed uniform budget the infimum of \(\mathbb E|1-FG|^2\), even over **all counts**, tends to one. Indeed expand the square for the lower bound and take zero for the upper bound.

In contrast, if an earlier cell is available, repeat just that cell at one endpoint. Let \(C=C(m,\delta)\ge1\) be a uniform bound for disk algebra inverses of frozen one-variable rows, allowing slack as in [R314 §4](2026-12-27-r314-why-separated-laws-can-require-a-change-of-parent.md). For every sufficiently late **individual** input and \(1\le p<\infty\),
\[
       \inf_{h\ge1}\ \inf_{\|G\|_{L^p}\le2C}
              \mathbb E|1-FG|^2=0 ,                            \tag{ES2}
\]
where the \(h\) auxiliary leaves repeat the chosen cell. The columns are still in the full algebra. The count can depend on the individual data, \(p\) and accuracy. This differs from the fixed-count \(L^p\) conclusion of R312. A slow diagonal for any finite list of fixed graphs is consistent with (ES2).

## 2. Eliminating sampling for a uniform budget

The following identity is general. Give the central variables any probability law. For each of finitely many types \(a\), let \(\sigma_a\) be a measurable probability kernel on the circle given these variables. Sample any finite number of independent leaves of each type conditionally on the central point. Set
\[
                 m_{a,l}=\int v^l\,d\sigma_a(v),\qquad l\ge1.
\]
For a fixed nonnegative budget \(K\), let \(\mathcal D_K\) consist of column polynomials \(P(z,w,(M_{a,l}))\) in nonnegative powers of the central variables and finitely many moment variables, with
\[
      \sup_{z,w\in\mathbb T,\ \sigma'_a\in\mathcal P(\mathbb T)}
        \left|P\left(z,w,\left(\int v^l\,d\sigma'_a(v)\right)\right)\right|
                 \le K .                                       \tag{ES3}
\]
Here each type has its own freely varying probability, the same for all its moment indices. The supremum includes probabilities unrelated to the actual kernels. For any bounded row \(F\) on the central variables,
\[
 \inf_{\text{finite counts}}\ \inf_{\|G\|_\infty\le K}
                       \mathbb E |1-FG|^2
    =\inf_{P\in\mathcal D_K}\mathbb E
                  |1-FP(z,w,(m_{a,l}))|^2 .                     \tag{ES4}
\]
On the left \(G\) is in the polydisk algebra.

Indeed first use a polynomial column on the left. Integrating the leaves gives a polynomial in their moments by conditional independence. The uniform budget gives (ES3) by integrating against any product probabilities, and conditional Jensen decreases the error. Polynomial approximation of algebra columns, rescaling to restore \(K>0\), proves one inequality. For \(K=0\) the assertion is immediate.

Conversely replace every moment of a given type by the corresponding empirical moment of the **same** list of \(h\) leaves of that type. The result is an analytic polynomial, and (ES3) bounds its norm at every tuple of boundary values. The conditional squared error of any empirical moment from its true moment is at most \(1/h\). Since the fixed polynomial is Lipschitz on the finite unit polydisk in its arguments, its realized column converges in second mean to the right side's column. This proves (ES4). The same argument applies to a fixed bounded central target in place of 1. The equality uses the infimum over all counts for the individual data. It gives no count uniform in a changing polynomial.

## 3. Recovering the conjugate of a vertex with a finite-mean budget

Suppose an earlier leaf is attached at \(z\), with density \(\rho(z,v)\) from the specified cell. For all late inputs some moment
\[
                        m_l(z)=\int v^l\rho(z,v)\,dm(v)
\]
has a strictly negative Fourier frequency in \(z\). Otherwise, by the two Haar marginals, \(\int z^a v^l\rho\,dm_2=0\) for every nonconstant analytic monomial. The integral of \(F(z,v)\) would be \(F(0,0)\) of norm at least \(\delta\). But (JL1) annihilates constant columns and (JL2) gives \(|\int F\rho\,dm_2|\le\lambda+o(\lambda)\). The contradiction also works on fixed convex mixtures.

Write \(m_l(z)=\sum_{a\ge-d}c_a z^a\), a finite sum with \(d>0,\ c_{-d}\ne0\). Then
\[
        \bar z=c_{-d}^{-1}
          \left(z^{d-1}m_l(z)-\sum_{a>-d}c_a z^{a+d-1}\right).
                                                                    \tag{ES5}
\]
Replacing \(m_l\) by the empirical moment realizes \(\bar z\) in the limit in every fixed finite mean. Indeed for the individual input all coefficients are fixed, the empirical moments have modulus at most one and converge in second mean, and boundedness gives all finite means. This also works for any finite Laurent polynomial in \(z\) with disk algebra coefficients in \(w\), by replacing each negative power by a power of (ES5). The resulting columns need not have a uniform bound as the input changes.

For any given input and tolerance take at each point of a sufficiently fine finite partition of the first circle the disk algebra inverse in \(w\) for a representative point of the part. This gives a piecewise constant field of columns of norm at most \(C\) whose pairing differs uniformly from one by arbitrarily little, by continuity of \(F\). Convolve the field in the first variable with a Fejér kernel of sufficiently large degree for that input. The resulting Laurent column \(R\) still has norm at most \(C\), and \(\|1-FR\|_\infty\) is arbitrarily small. To check the latter, compare the pairing inside the convolution with the pairing at the integration point, using uniform continuity on a short arc and small Fejér mass off it. Use (ES5) to realize \(R\) in mean of order \(\max(2,p)\) to arbitrary accuracy. This proves (ES2). If only a leaf at \(w\) is available, interchange the coordinates.

The issue in going from (ES5) to (ES3) is the size on all probability moment sequences, including ones very different from the conditional law. The next estimate quantifies this loss.

## 4. A bound independent of the number of leaves

For a leaf at \(z\) let \(m_l(z)\) be the moment Laurent polynomials of its density. Call a closed annulus \(r\le |z|\le1\), \(0<r<1\), admissible for this leaf if at every point of the annulus the extended sequence \((m_l(z))_{l\ge1}\) consists of the positive moments of a probability on the circle. The same definition applies to leaves at \(w\). If the density has Haar first marginal and finite second degree, a sufficient condition is
\[
                1+2\Re\sum_{l\ge1}m_l(z)v^{-l}\ge0
                            \quad(|v|=1,\ r\le |z|\le1).         \tag{ES6}
\]
This real density integrates to one and has the required moments. Only the moments have to be holomorphic in the interior of the annulus.

Suppose \(r_z,r_w\) are common admissible inner radii on their respective sides. For a column \(G\) of uniform norm one or less let \(T(z,w)\) be its expectation over the leaves. It extends continuously to the product of the annuli, holomorphically inside, with norm at most one. For a polynomial this follows by substituting the Laurent moments. At each point the extended value is the average of the polynomial at the central arguments there against the product of the representing probabilities. Its bound follows by the maximum principle for the original polynomial. Uniform approximation gives the general assertion with the same bound, independently of the counts. On a side with no leaves \(T\) extends to the full disk in that variable.

For \(L\ge1\) the Laurent expression
\[
 (\mathcal R_{r,L}T)(z)=r^L z^{-L}
             \int P_r(z\bar\zeta)\,\zeta^L T(r\zeta)\,dm(\zeta),
                         \qquad |z|=1,                          \tag{ES7}
\]
uses the normalized circle Poisson kernel \(P_r\). It has norm at most \(r^L\) when \(T\) has norm at most one on the annulus. Its Fourier coefficient of index \(a\) is \(r^{L+|a+L|+a}\widehat T(a)\), by the Laurent expansion or uniform approximation from the polynomial case. Thus \(I-\mathcal R_{r,L}\) removes all frequencies \(a\le-L\). In either variable the same estimate holds with the other variable anywhere on its annulus. Apply the two differences successively to \(T\) with indices \(L,L'\), omitting the operation on an empty side. This gives a column \(T_0\) with
\[
      z^L w^{L'}T_0\in A^m,\qquad
           \|T-T_0\|_\infty\le2(r_z^L+r_w^{L'}).                \tag{ES8}
\]
Use zero in place of the corresponding power on an empty side. Membership follows first for the Laurent polynomials and then by uniform limits. In particular there is no reciprocal annulus-width factor in (ES8).

There is a direct character bound on a star with Haar center \(z\) and earlier leaves there. For any analytic scalar \(G\) of ambient norm at most \(K\),
\[
        \left|\mathbb E z^L G\right|\le K r_z^L,\qquad
                \|\bar z^L-G\|_2\ge(1-Kr_z^L)_+.                \tag{ES9}
\]
Indeed the first expression reads the coefficient of index \(-L\) of the conditional average, controlled on the inner circle. The second follows by testing with \(z^L\). This argument also applies to \(P\) under (ES3) directly.

## 5. Simultaneous choices before dispersion

We now construct admissible annuli with \(r_z^{L_i},r_w^{L'_j}=o(\lambda)\) for **all** earlier marks. The second mark of an earlier first-coordinate leaf can be as large as \(k\), even if \(i=2\). The following modification of the smoothing in R307 is useful for that reason.

Fix an individual input, \(k\), a finite exponent \(p\ge2\) and all finite tolerance requests in R307 and R316. In particular fix the positive additive slack \(\gamma\) in (JL2), the separation ratio bound, the peak and variation tolerances and the needed exceptional probabilities. Ultimately use \(\gamma=o(\lambda)\), exponents tending to infinity and the choices of R316 §5. The constants in this section may depend on all those fixed requests and the original input. They will be independent of the large base integer \(l_1\) chosen below.

Recall the norming pair \(\sigma,v_*\) of (JL5),
\[
            (F_*-\lambda v_*)\,d\sigma\perp A^m,
                       \qquad |v_*|=1\quad\sigma\text{-a.e.}
\]
Here \(\sigma\) is a probability and the annihilation uses bilinear integration. Use distinct first centers \(\xi_i\), second centers \(\xi'_j\), disjoint fixed arcs on each axis and peaks \(B_i,B'_j\) as in (JL6), (MG3). Choose their off-arc bounds and scaling slack small for all the fixed tolerances, before choosing the automorphisms. Write \(U,V\) for the input pair of law \(\sigma\). As in (JL6), put \(Z_i=\alpha_i(U),\ W_j=\beta_j(V)\) for the concentrating disk automorphisms, and \(F_1=F_*(\phi,\psi)\) for the row using the peak sums of their inverses.

### 5.1. Degrees and concentration

We may use identical index lists on both axes,
\[
           l'_i=l_i,\qquad l_{i+1}=l_i^4,\qquad
           d'_i=d_i=2^{H_i}-1,\qquad
                   C_1 l_i\le 2^{H_i}<2 C_1 l_i,              \tag{ES10}
\]
where \(C_1\ge4\) is a sufficiently large fixed-input constant. Use the Fejér kernel \(\mathcal F_N=N^{-1}|\sum_{q=0}^{N-1}\zeta^q|^2\) of degree \(N-1\). For the random rotations of \(Z_i,W_i\) use independent laws with common density
\[
       f_i=(1-\alpha)\mathcal F_{2^{H_i}}+
               \frac{\alpha}{H_i+1}\sum_{a=0}^{H_i}\mathcal F_{2^a},
                     \qquad 0<\alpha<1/2.                     \tag{ES11}
\]
The small constant \(\alpha\), also independent of \(l_1\), is fixed so that the whole second part can be discarded within the required exceptional probabilities.

Here are details of the choices ensuring that (ES10) is sufficient.

* For the automorphism \(\alpha_i(u)=\xi_i(1-\tau_i+\omega u)/(1+(1-\tau_i)\omega u)\), choose the rotation \(\omega\) so that \(\Pr(|1+\omega U|<a_0)\) is as small as needed for some \(a_0>0\). One can first choose \(a_0\) small and average over rotations. Use an independent choice in the primed variable. For \(\tau_i\le a_0/2\), off this exceptional set \(|Z_i-\xi_i|\le4\tau_i/a_0\). Moreover the angular Lipschitz constant of \(\alpha_i^{-1}\) on the circle is at most \(2/\tau_i\), by its Poisson derivative.
* Take a small constant \(a_1>0\) so that the arcs \(I_i\) of angular radius \(a_1/l_i\) about \(\xi_i\) are well inside the fixed peak arcs. On \(I_i\) the peak and the monomial \((\bar\xi_i u)^{l_i}\) differ from one by as little as required, using the fixed peak derivative and the bound \(a_1\) on the multiplied angle. Put \(\tau_i=a_2/l_i\), with \(a_2>0\) so small that \(Z_i\) lies within the inner quarter of \(I_i\) off the exceptional set. Use common constants satisfying the primed requests as well.
* Take a rotation angle cutoff \(a_3/l_i\), with \(a_3>0\) small enough that the rotated point is in the inner half of \(I_i\) and the inverse automorphism changes by as little as needed for (JL7). For the main kernel the probability of exceeding this cutoff is at most \(C l_i/(2^{H_i}a_3)\) by the usual Fejér tail bound from \(\mathcal F_N(e^{it})\le C/(Nt^2)\) for \(0<|t|\le\pi\). Choose \(C_1\) accordingly. The extra probability is at most \(\alpha\). The union bound in both coordinates and the pointwise bound 2 for the differences in (JL7) give the two \(p\)-norm requests there. In the comparison with \(F_1\) we used (JL6) on each peak arc, where the other peaks have arbitrarily small total contribution independently of later automorphisms. The exceptional probabilities can be taken arbitrarily small for all the given finite powers.
* The angular variation request (MG4) may use \(\kappa_i=a_4/l_i,\ \kappa'_i=a_4/l_i\) for a small \(a_4>0\). On the larger fixed peak arc the main term in \(\phi\) has angular derivative bounded by \(C_2 l_i\), by the fixed peak and inverse derivative bounds. The other terms are uniformly small there. Choose \(a_4\) using uniform continuity of the given \(F_*\), simultaneously for the two variables. This gives the required old-coordinate oscillation over distances \(4\kappa_i\) from \(I_i\) and the primed counterpart. Now \(l_{i+1}\kappa_i=a_4 l_i^3\) can be as large as required. Also \(d_i/l_{i+1}=O(C_1/l_i^3)\). The small opposite-coordinate Lipschitz constants and the transfer of the concentration events are imposed later, as in R316 §2.

Thus all constants precede the final increase of \(l_1\). The first \(l_1\) in (JL7) is free to be large. No new compactness assertion about the original failing sequence is needed.

### 5.2. An estimate for one side of the spectrum

Let \(P_{ij}\) be the density of the rotated pair. With \(u,v\) boundary variables it is
\[
             P_{ij}(u,v)=
       \int f_i(u\bar Z_i) f_j(v\bar W_j)\,d\sigma .
\]
For the old row \(R_{ij}\) use the same integrand with input weight
\[
      (\bar\xi_i Z_i)^{l_i}(\bar\xi'_j W_j)^{l_j}
                          (F_*-\lambda v_*).
\]
All degrees are as in R307, since smoothing only multiplies Fourier coefficients. Composition in the norming identity, modulation and (JL7) therefore give the same support for \(R_{ij}\) and \(L^p(P_{ij})\) error at most \(\lambda+\gamma/2\) by conditional Jensen. No further positive admixture is necessary.

Write \(H_{\max}=\max_i H_i,\ A_0=(H_{\max}+1)/\alpha\). For a trigonometric polynomial \(f\), \(f_-\) denotes its strictly negative Fourier part. The kernels have the estimates with absolute constants
\[
           f_i\ge 1/A_0,\qquad |(f_i)_-|\le C A_0 f_i .
                                                                    \tag{ES12}
\]
The constant term of the admixture from \(\mathcal F_1\) gives the first lower bound. At angle \(|t|\le\pi\) the negative part of \(\mathcal F_N\) is bounded by \(C\min(N,1/|t|)\), by summing coefficients or using summation by parts on the decreasing coefficients \(1-l/N\). At zero interpret the minimum as \(N\). For \(N=2^{H_i}\), the largest dyadic \(M\le N\) with \(M|t|\le\pi\) is comparable to \(\min(N,1/|t|)\), and \(\mathcal F_M(e^{it})\ge c M\) by the sine formula. Its term in the admixture proves the other assertion.

Define \(P^\flat_{ij}\) by keeping exactly the old frequencies \((a,b)\) with \(b<0\) or \(b=0,\ a<0\). This tie rule is important after dispersion. Then
\[
      P^\flat_{ij}(u,v)=\int\big[
           f_i(u\bar Z_i)(f_j)_-(v\bar W_j)
                           +(f_i)_-(u\bar Z_i)\big]\,d\sigma .
\]
For \(0\le s\le 1/d_i\) the change in either \(f_i\) or \((f_i)_-\) on replacing the circle argument by \(e^{-s}\) times it is at most \(C s d_i^2\). Indeed each coefficient has modulus at most one and \(|e^{-as}-1|\le e |a|s\) in the indicated range. Consequently
\[
 \begin{split}
 |P^\flat_{ij}(e^{-s}u,v)-P^\flat_{ij}(u,v)|
   &\le C s d_i^2\left(A_0\int f_j(v\bar W_j)\,d\sigma+1\right)\\
   &\le C_3 s d_i^2 A_0^2 P_{ij}(u,v).                         \tag{ES13}
 \end{split}
\]
For the second inequality use \(P_{ij}\ge A_0^{-2}\) and the first bound of (ES12) on the first factor. Thus for
\[
                          s_i=c/(A_0^2 d_i^2)                  \tag{ES14}
\]
with a sufficiently small absolute \(c>0\), the left side of (ES13) is at most \(P_{ij}(u,v)/16\) for \(0\le s\le s_i\). With the other tie rule \(a<0\) or \(a=0,\ b<0\), the same estimate holds on moving \(v\) inward by \(s\le s_j\).

The dependence on the later, possibly very large \(d_j\) in the first estimate is only through \(H_{\max}\). For fixed \(k\) and all preceding constants, \(H_{\max}=O_k(\log(2C_1 l_1))\) as \(l_1\) increases. In particular
\[
      \min_{i<k} s_i l_{i+1}
       \ \ge\ \frac{c\alpha^2 l_1^2}{4C_1^2 (H_{\max}+1)^2}
                      \ \longrightarrow\ \infty               \tag{ES15}
\]
at this fixed input. Take \(l_1\) large enough for all preceding requirements and for \(\exp(-s_i l_{i+1})\) to be below any specified positive tolerance, for instance \(\lambda^2\) at late inputs. The same choice works in both directions simultaneously.

## 6. The annuli after the two substitutions

Follow [R307 §3](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md) with the preceding old data. The extra finite approximations below do not require line estimates on a different class of curves. Here are the details. To avoid confusing the integer used for the slope in R307 with the smoothing indices \(H_i\), write it as \(h_0\). For
\[
        (x,y)=(z^T w,zw^T),\qquad
       (U_0,V_0)=(x^M y^J D(x,y),\ x^J y^M D(x,y)^{h_0})
\]
the actual row is \(F=F_1(U_0,V_0)\). The final probability density is the sum of
\[
       \widehat P_{ij}(a,b)\,
                 x^{Ma+Jb} y^{Ja+Mb} W_{a+h_0 b}(x,y)           \tag{ES16}
\]
over the old frequencies. As in R307 choose \(h_0\) so all nonconstant old frequencies in the finite list avoid \(a+h_0 b=0\). The function \(D\) is inner with unimodular boundary values, \(W_0=1\) and \(W_l\) are finite Laurent polynomial approximations to \(D^l\) on the torus, using conjugates for negative \(l\). Use the corresponding formula with \(\widehat R_{ij}\) for the row density \(V_{ij}\). Include the old error polynomials of R307, and the cutoff approximations for (MG3)–(MG4) in R316.

The old probability minimum is at least \(A_0^{-2}\), and its maximum and every old coefficient sum are now fixed. Choose the accuracy of the \(W_l\) and their affine-line coefficient bounds as small as needed in R307 and R316. In particular the new probability densities \(\rho_{ij}\) on the torus can be required to differ from \(P_{ij}(U_0,V_0)\) by less than \(A_0^{-2}/100\). We will impose the same absolute comparison on the sublists in (ES13) also at the moved arguments below. The composition variables \(U_0,V_0\) have modulus one on the torus.

Choose \(J\) larger than both degrees of every \(W_l\). For sufficiently large \(M\) the sign of the second frequency in the \(x,y\) variables of every nonconstant term in (ES16) is the sign of \(b\) if \(b\ne0\), and of \(a\) if \(b=0\), including all auxiliary frequencies. In fact that frequency is \(Ja+Mb\) plus an index of \(W_l\). The first sign is given by the opposite rule. Both indices are nonzero, and after enlarging \(T\) these signs persist in \(z,w\), since the substitution maps \((f,g)\) to \((Tf+g,f+Tg)\). In particular the strictly negative part in \(w\) of \(\rho_{ij}\), denoted by \(N_{ij}(z,w)\), is exactly (ES16) summed over the frequencies of \(P^\flat_{ij}\). All nonconstant terms are absent from either marginal and the constant is one.

For boundary \(z,w\), evaluate \(N_{ij}\) at \((e^{-s/(TM)}z,w)\) for \(0\le s\le s_i\). We claim that uniformly in these arguments
\[
      \left|N_{ij}(e^{-s/(TM)}z,w)-
                     P^\flat_{ij}(e^{-s}U_0,V_0)\right|
                            \le A_0^{-2}/100.                   \tag{ES17}
\]
On the right \(U_0,V_0\) are always evaluated at the **boundary** pair. Indeed the scaled arguments of \(W_l\) on the left are \(e^{-s/M}x,e^{-s/(TM)}y\). Its change from boundary values tends uniformly to zero for these fixed Laurent polynomials as \(M\) increases. The explicit monomial in (ES16) acquires the multiplier
\[
                 e^{-sa}\exp\{-s(Jb/M+Ja/(TM)+b/T)\}.
\]
The second factor tends uniformly to one by taking \(M\) and then \(T\) large. Since the old list is finite and \(s_i d_i\le1\), the first factor has modulus at most \(e\). At the boundary, \(W_l\) approximates \(D^l\). Thus we obtain (ES17) by first imposing a sufficiently small uniform error for these approximations using the old absolute coefficient sums, then making the other two errors small. The same argument works in the other direction, with all choices made for both lists. This proof never evaluates a negative power of \(D\) inside the bidisk.

Combining (ES13) and (ES17), the real density
\[
                          1+2\Re N_{ij}(e^{-s/(TM)}z,w)
\]
is strictly positive. Indeed at \(s=0\) it equals \(\rho_{ij}\) and is within \(A_0^{-2}/100\) of \(P_{ij}(U_0,V_0)\). Its change is at most \(P_{ij}(U_0,V_0)/8+4A_0^{-2}/100\). This proves (ES6) with inner radius \(e^{-s_i/(TM)}\) at the first vertex. At the second vertex the corresponding radius is \(e^{-s_j/(TM)}\). Convex mixtures retain positivity on any common annulus.

All remaining lower bounds on \(M,T\) in R307 and R316 can be imposed at the same time. In particular one first fixes the dispersion data from [R190 §2](2026-12-26-fourier-mass-on-algebraic-curves.md) using the already fixed upper density bound. The later choices preserve the line estimates, since monomial shifts translate lines and the final map on frequency pairs is invertible over the reals. They preserve the uniform error comparisons yielding (JL2) and the concentration in (MG3). The off-diagonal derivative bounds in R316 §2 can be made small after \(D,J,h_0\) have been fixed. The final degree condition below \(T^2-1\) can be satisfied as in R307 since all pre-shear data are fixed before \(T\). Thus the relative error in (JL2), (JL3), and the localization requests in (MG3)–(MG4) hold together with (ES17).

## 7. A winning edge, with no restriction on the leaf counts

For the cell \(i,j\) use \(L_i=TMl_i,\ L'_j=TMl_j\) as in (JL8). At the first vertex with earlier leaves take \(r_z=e^{-s_{i-1}/(TM)}\), since the \(s_u\) decrease with \(u\). Then
\[
                     r_z^{L_i}=e^{-s_{i-1}l_i}\le\lambda^2 .    \tag{ES18}
\]
Similarly \(r_w^{L'_j}\le\lambda^2\) when needed. If \(i=1\) no earlier first leaf is allowed, and the corresponding side needs no operation. The same convention applies if \(j=1\).

For \(\|G\|_\infty\le1\) average the leaves to get \(T\) and use (ES8) with \(L_i,L'_j\). By (JL1),
\(\int V_{ij}T_0\,dm_2=0\). With \(E_{ij}=F-V_{ij}/\rho_{ij}\) and \(\|V_{ij}\|_1\le1+\lambda+o(\lambda)\) from (JL2), it follows that
\[
 \begin{split}
 \mathbb E FG
    &=\int F T\rho_{ij}\,dm_2\\
    &=\int E_{ij}T\rho_{ij}\,dm_2+O(\lambda^2)\\
    &=\lambda\mathbb E Y^*G+o(\lambda).
 \end{split}                                                     \tag{ES19}
\]
The final equality uses (SG1) on the single central cell. Explicitly \(\int(E_{ij}/\lambda)Y\rho_{ij}\,dm_2=1\) by annihilation and \(FY=\lambda\), and the second norms of both factors are at most \(1+o(1)\). Expanding the squared norm of \(E_{ij}/\lambda-Y^*\) gives \(o(1)\). Thus the error is independent of all leaf choices. The matching lower norm bound uses \(Y/\|Y\|_\infty\), which is independent of the leaves. This proves (ES1). Also (ES9) and (ES18) imply that recovery of \(\bar z^{L_i}\) with second-norm error at most \(1/2\) from these earlier leaves requires ambient norm at least \(1/(2\lambda^2)\), even though (ES5) gives recovery on the genuine laws in every fixed finite mean.

There is an immediate extension with a fixed simple graph in place of the central pair. Start with any prescribed marks on that graph and a fixed matching of \(d\) strict winners. Attach arbitrarily many new degree-one leaves to endpoints of these winners, always earlier there. For the ambient uniform budget the conclusion
\[
 \mathbb E[(\bigotimes F_e)G]
       =\lambda^d\mathbb E[(\bigotimes Y_e^*)G]+o(\lambda^d)\|G\|_\infty
                                                                    \tag{ES20}
\]
holds, with both products over this matching. Indeed take the tolerances in (ES15) small enough that all powers in (ES18) with exponent replaced by its integer half are \(o(\lambda^d)\). This is possible before dispersion since \(\lfloor TM l_i/2\rfloor\ge TM l_i/3\) for large data. Conditional expectation over the new leaves has the same annulus bound in each of the \(2d\) variables simultaneously, by the product probability argument. Apply the subtraction (ES7) using integer half shifts successively. The overall error is \(o(\lambda^d)\) by the fixed number of subtractions and their operator norm bounds, retaining the bounds in the other annuli at every step. The averaged law on the original graph is exactly its original law, since each leaf integrates to one independently. Apply (SG4) of R312 there to the resulting column, which satisfies (SG3). Its norm is at most \(1+o(1)\) for an initial unit column. Restoring the small difference on both sides proves (ES20). For every fixed \(d\) one can arrange these errors on a single sequence by taking the (ES15) tolerances smaller than every fixed power of \(\lambda\) along a diagonal. No limit in the number of new leaves is used.

## 8. A common error value for mixtures with specified competitors

Here is one application retaining the common column of R316. For \(k\ge3\) fix marks \(a,b\) strictly between 1 and \(k\). Given the central sample, attach \(h_z,h_w\ge1\) independent leaves of cell \(a,b\) at the two endpoints, in the orientations of §1. Give the central cell an arbitrary mixture table \(\pi_{ij}\) supported on \(i\ne a,\ j\ne b\). For **all** positive finite counts, at ambient budget \(2C\),
\[
      \inf_{\|G\|_\infty\le 2C}\mathbb E|1-FG|^2
                        =\sum_{i>a,\ j>b}\pi_{ij}+o(1).        \tag{ES21}
\]
Indeed each cell in this sum is a strict winner, so (ES1) gives the lower bound by expanding the square on each such law. For the upper bound ignore all but the first leaf at each vertex. The remaining three-edge graph is a tree with its exact product law. Use (MG1) with the central edge tested, taking prescribed scalar zero on winners and one on losers. There are no ties at the central endpoints, and the same column works on the whole table. The unused leaves integrate to one. The constants in both estimates are independent of the counts and table. Under a finite \(L^p\) budget \(2C\) the infimum over counts is instead zero, by the proof in §3, which uses only uniform approximation of the frozen inverse on the central torus and the conditional empirical estimates.

This separates two choices of budget even after eliminating sampling by (ES4). It also locates an obstruction to repeating earlier conditional samples as a way of dividing at a winner. The argument controls independent terminal leaves. A vertex with its own descendants can transmit negative powers of the vertex into the integrand before that vertex is integrated. The positive-moment continuation in §4 then does not suffice. A next test is to allow paths of length two attached at the winning edge, checking whether one can preserve an admissible annulus when the intermediate variable carries the negative powers allowed by its children's conditional law. Neither a strict endpoint estimate nor failure of uniform division is proved here.
