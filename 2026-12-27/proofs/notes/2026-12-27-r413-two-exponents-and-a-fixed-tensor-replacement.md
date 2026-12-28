# R413. Two exponents for a failure sequence and a fixed tensor replacement

27 December 2026. Endpoint. Conditional on failure. The limits here are subsequential, and involve **algebra** inverse costs. A fixed tensor replacement stays on the bidisk. A holomorphic shift family is measured in a larger algebra. We record separately what persists for the replacements.

## 1. Limits

Take the stable failing sequence of [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md) at length \(m\ge2\) and original gap \(\delta\), as in [R409 §5](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md). Thus the rows satisfy \(\delta-o(1)\le |F|\le1\) on the whole closed bidisk. Denote infimum inverse costs by
\[
 M_n=M(F^{\otimes n}),\quad M=M_1\to\infty,\quad
 K(r)=M(F-r t^t),\qquad t\in\overline{\mathbb D}^{\,m}.
\]
In the last definition use the polydisk algebra in \(2+m\) variables and restrict to \(0\le r\le\delta/(4\sqrt m)\), after dropping an initial segment. The individual inverse costs are finite by the character description of the polydisk algebra (a character is determined by the coordinates and they have modulus at most one). Joint solutions restrict by \(t\mapsto a t\), \(0\le a\le1\), so \(K\) is increasing in the weak sense and \(K(0)=M\). Put \(q=(1+\log M)(1+\log(1+\log M))^2\).

There is a single subsequence with all of the limits
\[
 \alpha_n=\lim\frac{\log M_n}{\log M}\quad(n\ge1),\qquad
 \phi(a)=\lim\frac{\log K(M^{-a})}{\log M}\quad(a>0).
\]
They satisfy
\[
 \begin{gathered}
 1=\alpha_1\le\alpha_n\le\alpha_{n+1}\le 2m-3,\qquad
 \alpha_{n+k}\le\alpha_n+\alpha_k,\\
 \sup_{n\ge1}(\alpha_n-(n-1)a)\ \le\ \phi(a)\
      \le\inf_{k:\ ka>\alpha_k}\alpha_k,\\
 \boxed{\quad \lim_{a\downarrow0}\phi(a)
                       =\lim_{n\to\infty}\alpha_n=:A_\infty .\quad}   \tag{PEX1}
 \end{gathered}
\]
In particular \(\phi(a)=1\) for \(a>1\). No continuity at \(a=1\) is presumed.

Indeed submultiplicativity follows by tensoring and monotonicity by contraction. Use (HST9) for the uniform ceiling at every fixed \(n\). The same construction (HST1) gives \(K(c/q)\le C M^{2m-3} q^{-(2m-4)}\) at a sufficiently small class constant \(c>0\). The resulting holomorphic algebra-valued functions on a neighborhood of the parameter polydisk belong, after rescaling, to the joint algebra by Taylor approximation. First take a diagonal subsequence for \(n\) and positive rational \(a\). Monotonicity in \(a\) gives convergence wherever the rational left and right limits agree. The remaining open jump intervals in the range are disjoint, hence at most countable. Take a further diagonal subsequence there.

For any joint inverse apply the homogeneous coefficient argument (HST7)–(HST8) on smaller radii and then take their limit. With the converse (HST11) this gives
\[
 \begin{split}
       r^{n-1} M_n&\le K(r),\\
       K(r)&\le\frac{M_k}{(1-\sqrt m\,r)
                                 (1-(\sqrt m\,r)^k M_k)}
           \quad\text{if }(\sqrt m\,r)^k M_k<1 .                  \tag{PEX2}
 \end{split}
\]
The converse uses near-minimal algebra inverses with strict slack. Pass to logarithms with \(r=M^{-a}\) for fixed indices. The set of \(k\)'s on the right in (PEX1) contains every sufficiently large integer. The lower bound for each fixed \(n\) as \(a\downarrow0\) now gives the equality.

## 2. Uniform estimates after a fixed change of row

Given \(\tau>0\), on this sequence choose one fixed \(n\) so large that
\(A_\infty<(1+\tau/2)\alpha_n\). In fact an index depending only on \(m,\tau\) suffices for a finite range of powers as described below. Set \(G=F^{\otimes n}\), \(L=M_n\). For this first choice we have
\[
         M(G^{\otimes j})\le L^{1+\tau}
                \quad\text{eventually for each fixed } j.         \tag{PEX3}
\]
The order here allows the start of the tail to depend on \(j\). For any fixed \(a>0\) we also have
\[
 \boxed{\qquad
 M(G-L^{-a}u^t)\le L^{1+\tau},\qquad
         u\in\overline{\mathbb D}^{\,m^n}
 \qquad}                                                          \tag{PEX4}
\]
eventually, in the joint algebra. To prove it take one fixed integer \(j\) with \(ja>1+\tau\), use the strict exponent slack in (PEX3) for this \(j\), and apply the second inequality of (PEX2) to \(G\), with dimension \(m^n\). Both denominator factors tend to one. The row \(G\) has norm at most one, gap at least \(\delta^n-o(1)\), and \(L\to\infty\). Orthogonal identification of its symmetric subspace with \(\mathbb C^{\binom{n+m-1}{m-1}}\) is possible throughout, by projecting inverse columns onto that subspace in the ordered convention and using the corresponding dual coordinates. The Euclidean cost is unchanged at the center.

For (PEX4) alone, including (PEX3) through any prescribed finite \(j_0\), one may fix \(j\ge\max(2,j_0)\) as above and an integer \(h\) with \((1+\tau/2)^h>2m-3\). One of \(n=1,j,\ldots,j^{h-1}\) satisfies \(\alpha_{jn}<(1+\tau/2)\alpha_n\) by multiplication of the successive ratios. This gives the same proof with \(n\le j^{h-1}\). Thus the length and gap loss for this conclusion can be bounded in advance. Substitution \(u=L^a W^t\) in a single joint inverse works for **every** bidisk algebra perturbation \(W\) of \(G\) of Euclidean supremum norm at most \(L^{-a}\), by uniform approximation. One can retain the budget \(L^{1+\tau}\) for a chosen inverse by the slack just proved.

## 3. An obstruction to upgrading the conclusion at the center

For the original \(F\), let \(\nu\) be an exact norming law as in [R398 §1](2026-12-27-r398-two-perturbations-and-the-first-projection.md), \(X=\overline{A(\mathbb D^2)}^{L^2(\nu)}\), \(Jv=P_X\bar v\), \(\lambda=M^{-1}\). The unit minimizing column \(g\) satisfies \(M_F^*1=\lambda g\), \(Fg=\lambda\). For \(D\) a two-slot inverse set \(Y=\lambda D F^t\), using the matrix of its ordered coefficients. Then \(FY=\lambda\), so \(\langle Y,g\rangle=1\) and
\[
       \|Y-g\|_2^2\le\lambda^2\|D\|_\infty^2-1,\qquad
       \|JY\|_2\le\lambda^2\|D\|_\infty .
\]
The second inequality follows row by row by taking adjoints of the multiplier products at \(1\), and summing using the Hilbert–Schmidt norm of \(D\). Consequently
\[
      \|Jg\|_2\le\sqrt{(M_2/M)^2-1}+M_2/M^2 .                    \tag{PEX5}
\]
This also holds with \(F\) replaced by \(G\) and its own exact law. Even a ratio \(M_2/M\) bounded away from one by a constant is compatible with equal logarithmic exponents. For instance the numerical arrays \(M_n=M\,2^{n-1}\) for \(M\ge2\) obey monotonicity, submultiplicativity and (HST9) for large \(M\), with \(\alpha_n=1\). This checks a limitation of the estimates only and makes no realizability assertion. The argument has not obtained an almost isometric holomorphic extension at the center, and does not yield a uniform inverse. The next test is to select the radius itself by descent and estimate the first projection on norming laws of that enlarged row.
