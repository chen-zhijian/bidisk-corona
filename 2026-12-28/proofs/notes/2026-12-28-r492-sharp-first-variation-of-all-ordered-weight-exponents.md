# R492. Sharp first variation of all ordered weight exponents

28 December 2026. Endpoint, working proof. This refines the confined path of [R491](2026-12-28-r491-confined-gaussian-trees-for-the-ordered-exponents.md). A skew part of the covariance lets the cost of the shift toward the vertex interact with that of the drift toward the center. The resulting observation is no longer obtained by one circular displacement. The constant term after a common rotation is itself an iterated Jensen construction.

## 1. Statement and scope

Use R475, R477 and R478. For \(k\) ordered labels, centers \(a^j_c=r\operatorname{sgn}(j-c-1/2)\), and \(p>0\), \(M_{k,p}(r)\) is the least uniform \(\ell^p\) cost of holomorphic weights with \(h_j(a^j)=1\). Set \(B(p,r)=\lim_k p\log_k M_{k,p}(r)\). Also use \(B_{\rm Jen}(r), B_{\rm rep}(r)\), the limiting maximal entropies divided by \(\log k\) in (EDW1)–(EDW3). Then
\[
 \boxed{\quad
 \lim_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
   =\lim_{r\downarrow0}\frac{1-B_{\rm rep}(r)}r
   =\frac4\pi,\qquad
   B(p,r)=1-\frac4\pi r+o(r)\quad\text{uniformly in }p>0 .
 \quad}                                                        \tag{SFV1}
\]
In fact R353 and R477 give
\[
 B_{\rm Jen}(r)\le B(p,r)\le B_{\rm rep}(r)
                   \le1-\frac4\pi\arctan r .
\]
Thus it suffices to construct Jensen laws at the vertices, for \(k=b^L\), with mutual information at most \((4/\pi+o(1))r\log k\) in the indicated limits. This result concerns independent inputs. It determines the first-order term missing from R362 and R475. No exact formula for fixed \(r\) or lower bound on division costs of actual parents follows from this assertion.

## 2. Skew covariance at a split

Fix \(b\ge2\) and \(n=2b-1\). Use the tree of R491, with odd slots for the \(b\) child centers and even slots for the intervening cuts. There are real matrices \(C=C^T>0\) with diagonal one and \(A=-A^T\) such that
\[
    A_{cq}=\operatorname{sgn}(q-c)/D,\qquad
    \|C^{-1/2} A C^{-1/2}\|\le1,\qquad
    D=\frac2\pi\log n+O(1).                                    \tag{SFV2}
\]
Indeed with the period \(2n\) Fourier coefficients and vectors \(e_l\) in R491 §2 form \(C_0=\sum_l|\widehat f(l)|e_l e_l^*/D_0\), \(D_0=\sum_l|\widehat f(l)|\). The unnormalized sign matrix has the same expression with coefficients \(\widehat f(l)\) and no denominator. The coefficients are imaginary and conjugate across opposite frequencies, and \(C_0\) is real. By the triangle inequality on quadratic forms, that matrix multiplied by \(i\) lies between \(-D_0 C_0\) and \(D_0 C_0\). Take \(C=(1-\varepsilon)C_0+\varepsilon I\), \(D=D_0/(1-\varepsilon)\) with \(\varepsilon=1/(1+\log n)\).

At a complex center \(y\), \(|y|<1\), set \(s=|y|^2,\ v=1-s\) and
\[
     \theta=\frac{2\Im y}{1+s},\qquad K=C+i\theta A .
\]
Then \(|\theta|<1,\ K>0\), with diagonal one. At any prescribed child slot \(q\) put \(a=A e_q,\ c=C e_q\), where now \(e_q\) is the standard basis vector, and
\[
                     m=-2 y c+(1-y^2)a .
\]
We will use
\[
          m_q=-2y,\qquad m^*K^{-1}m\le(1+s)^2.                 \tag{SFV3}
\]
To prove this, let \(B=K e_q=c+i\theta a\). The decomposition
\[
                 m=-2y B+\frac{1-s}{1+s}(1+y^2)a
\]
is orthogonal for \(K^{-1}\) since \(a_q=0\), and \(B^*K^{-1}B=1\). For real \(a\), set \(T=i C^{-1/2} A C^{-1/2}\). Averaging the inverse with its complex conjugate gives
\[
     a^*K^{-1}a=(C^{-1/2}a)^*(I-\theta^2 T^2)^{-1} C^{-1/2}a
                        \le (1-\theta^2)^{-1}.
\]
Here \(\|C^{-1/2}a\|\le\|C^{1/2}e_q\|=1\). Since \(1-\theta^2=|1+y^2|^2/(1+s)^2\), the squared cost is at most \(4s+(1-s)^2=(1+s)^2\).

## 3. The continuing center

The following elementary discrete estimates will be used uniformly in the path length. Take a small \(h>0\), \(J=\log(1/h)\), and let \(U\) be the first coordinate of a standard circular complex Gaussian vector in \(\mathbb C^n\) with density proportional to \(e^{-\|x\|^2}\), conditioned on \(\|x\|\le J\). It is circular, with \(\mathbb E|U|^2=1+o(h^2)\), \(\mathbb E|U|^4=O(1)\), for fixed \(n\), directly by radial integration. Choose a sufficiently small fixed \(\eta>0\), and put
\[
       W=\min\left(1-s^2,\frac{\eta^2 v^2}{h J^2}\right),\qquad
       y'=(1-2h)y+\sqrt{hW}\,U .                                \tag{SFV4}
\]
Start at zero and iterate with fresh independent variables. Then for small \(h\), every reached gap \(v=1-|y|^2\) is at least \(h\). Moreover for every length \(L\), writing \(s_l,v_l,W_l\) at the start of step \(l\),
\[
       \frac1L\sum_{l=1}^L\mathbb E\frac{(1+s_l)^2}{W_l}
                            \le 2+o(1) \qquad(h\downarrow0).     \tag{SFV5}
\]
The error can depend on \(n\) and is independent of \(L\).

Here are details controlling the thin region at the boundary. Write \(\lambda=1-2h,\ d=1-\lambda^2 s=v+4h(1-h)s\), and \(v'=d-X\), where
\[
         X=2\lambda\sqrt{hW}\Re(\bar y U)+hW |U|^2 .
\]
Then \(|X|\le3\eta v\), so \(v'\ge(1-3\eta)v+4h(1-h)s\ge h\) for small \(h\). Conditionally on \(y\), writing \(m_j=\mathbb E|U|^j\),
\[
          \mathbb E X=hW m_2,\qquad
          \mathbb E X^2=2\lambda^2 s hW m_2+h^2 W^2 m_4 .
\]
For \(\alpha=1/2\), Taylor's formula for \((1-x)^{-\alpha}\) on \(|x|\le3\eta\) and convexity for the change from \(v\) to \(d\) give
\[
 \mathbb E[(v')^{-\alpha}]-v^{-\alpha}
 \le \alpha h d^{-1-\alpha}
 \left[-4(1-h)s +W m_2+
   (1+\alpha)(1+O(\eta))
       \left(\lambda^2 s W m_2/d +h W^2 m_4/(2d)\right)\right].
\]
Since \(W\le v(1+s)\) and \(d\ge v\), the bracket is strictly negative by a fixed amount for \(s\) sufficiently close to one, with \(\eta\) and then \(h\) sufficiently small. Its limiting upper bound there as the small parameters vanish is \(-4+2(1+\alpha)=-1\). Also \(d\le5v\) on all reached states. Away from that region the full right side is bounded by \(C h\). Telescope, using \(v_1=1\) and the final inverse moment at least one, to obtain
\[
                   \frac1L\sum_l\mathbb E v_l^{-1-\alpha}\le C . \tag{SFV6}
\]

Use next \(f(v)=-\log v\). On \(v\ge\sqrt h\) the cap is inactive and
\[
       \frac{\mathbb E f(v')-f(v)}h
          =\frac{1-3s}{v}+\frac{o(1)}{v}
          =2-\frac{(1+s)^2}{W}+\frac{o(1)}v .
\]
Indeed expand \(-\log(d/v)-\log(1-X/d)\). The three terms to order \(h\) are \(-4s/v,\ W/v,\ sW/v^2\) after division by \(h\), and \(W=v(1+s)\). The error bound is uniform there since \(h/v\le\sqrt h\), \(|X|/d\le C J h^{1/4}\), and \(\mathbb E X^2/d^2=O(h/v)\). On the remaining states convexity gives \(\mathbb E f(v')-f(v)\ge-\log(d/v)\ge-4h/v\). Also \((1+s)^2/W\le C_\eta J^2/v\) since \(v\ge h\). By (SFV6) the averaged contribution of \(J^2/v\) on \(v<\sqrt h\) is \(O(J^2 h^{\alpha/2})=o(1)\). For the upper estimate on the exceptional increments, Taylor's formula on \(|X|/d\le3\eta\) gives
\[
    \mathbb E f(v')-f(v)
       \le \mathbb E X/d+C\mathbb E X^2/d^2 \le C h/v .
\]
Thus after averaging the equality with an \(o(1)\) error holds over all states. The telescoped left side is nonnegative since \(f(1)=0\) and \(f\ge0\), proving (SFV5).

## 4. Reference and active rules

Fix \(0<R<1\), and use **normalized** centers \(y\), with physical values \(R y\). Set \(h=rD/R\) for small \(r>0\). At each reference node with \(|y|<1\) let the vector of its \(n\) normalized slots be
\[
                 y{\bf1}+\sqrt{hW}\,K^{1/2} Z ,
\]
where \(Z\) is a fresh standard circular Gaussian vector conditioned on \(\|Z\|\le J^2\). If \(|y|\ge1\), repeat \(y\). The row norms of \(K^{1/2}\) are one, so all physical centers remain in the disk for small \(h\), since \(R(1+\sqrt h J^2)<1\). The rule depends only on the current center, and at a constant initial center it gives a Jensen law for the constant configuration by conditional circular symmetry as in R491.

For a fixed leaf, replace the rule along its path by
\[
               y{\bf1}+h m+\sqrt{hW}\,L_q Z_0 ,                 \tag{SFV7}
\]
where \(Z_0\) uses truncation \(\|Z_0\|\le J\) and \(L_q L_q^*=K\), with first column \(B=K e_q\), and \(q\)-th row \((1,0,\ldots,0)\). Such a factor is \(K^{1/2}\) times a unitary with first column \(K^{1/2}e_q\), which has length one. The remaining columns can be completed measurably by orthogonalization. The continuing center is exactly (SFV4) with \(U=(Z_0)_1\). Take all \(Z_0\)'s along this path independent. The small deterministic shift is bounded by \(2h\) per slot by (SFV3) and the diagonal of \(K\). All physical centers are in the disk. The comparison and prescribed laws both start at zero and use the identical conditional reference law off the prescribed path.

## 5. Jensen verification

As in R491, first repeat each off-path slot over all cuts in its subtree. We give the Jensen argument for these path slots, omitting the continuing slots from the returned vector. Conditional on the entire sequence of first coordinates \(U_l\), the residual components of the \(Z_0\)'s are independent circular vectors. They do not affect the continuing path. The conditional logarithmic submean therefore permits dropping them, leaving \(L_q Z_0\) replaced by \(B U_l\) in (SFV7).

Rotate **all** \(U_l\) by the same unimodular \(\zeta\). Then all \(y_l\) rotate by \(\zeta\), with \(s_l,W_l\) unchanged. At a given split, writing \(y,U\) for the unrotated values, the remaining normalized slots after this rotation are
\[
  \zeta y{\bf1}
   +h[-2\zeta y c+(1-\zeta^2 y^2)a]
   +\sqrt{hW}
        \left[\zeta c U+\frac{\zeta^2 y-\bar y}{1+s}a U\right].
\]
This is a holomorphic polynomial in \(\zeta\), using \(i\theta=(y-\bar y)/(1+s)\) before rotation. Invariance of the joint law of the \(U_l\)'s and the submean permit replacing the full vector by its constant terms,
\[
                    h a-\frac{\sqrt{hW}}{1+s}\bar y\,a U .      \tag{SFV8}
\]
In (SFV8) the multiplier of \(U_l\) depends only on the preceding \(U\)'s. Apply the submean from the last step to the first. All the random terms in (SFV8) disappear and the remaining physical value in slot \(c'\ne q\) is
\[
                 R h A_{c'q}=r\operatorname{sgn}(q-c') .
\]
After repetitions this is precisely the ordered vertex. The three submean operations apply to the logarithm of the modulus of any holomorphic polynomial, using truncation from below and monotone passage if needed. Finally fill the off-path subtrees by their conditional reference laws. As in R478, independent Poisson kernels at the returned physical values give Jensen laws on the distinguished torus.

## 6. Cost and limits

The active Gaussian support lies in the reference support. In the reference Gaussian coordinates the displacement has length
\[
          \sqrt{h/W}\,\|K^{-1/2}m\|\le 2\sqrt{h/W}
                       \le C_\eta J ,
\]
using \(v\ge h\) and (SFV4). Together with the active truncation this is less than \(J^2\) for sufficiently small \(h\). Given the starting center at a node on the path, relative entropy of the active rule against the reference is
\[
      \frac hW m^* K^{-1}m+
          \log\frac{\Pr(\|Z_*\|\le J^2)}{\Pr(\|Z_*\|\le J)}
            \le h\frac{(1+s)^2}{W}+o(h),
\]
where \(Z_*\) is untruncated standard circular Gaussian. The centered cross term integrates to zero, the two factors of \(K\) differ only by a unitary change of Gaussian variable, and the tail estimate holds for each fixed \(n\). By the chain rule on the full tree, with identical conditional laws elsewhere, (SFV5) bounds the cost against the single reference law by \(Lh(2+o(1))\). Discarding hidden centers and applying the common kernels only decrease relative entropy.

For the uniform label the mutual information is bounded by this same quantity, since the averaged cost against the reference is the mutual information plus the output marginal's relative entropy against the reference. Hence for \(k=b^L\) the admissible entropy is at least
\[
                    L\log b - Lh(2+o(1)).
\]
Let \(L\to\infty\) with \(b,R,r\) fixed, then \(r\downarrow0\) with \(b,R\) fixed. We obtain
\[
              \limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
                              \le\frac{2D}{R\log b} .
\]
Send \(b\to\infty\), then \(R\uparrow1\), proving (SFV1).

For the diagonal norm \(A_{k,p}\) in R362 and R475 the resulting limit of \(p\lim_k\log_k A_{k,p}(r)\), divided by \(r\) as \(r\downarrow0\), is \(4/\pi\) by R478 §4. In the variable \(S\) of R353, \(r(S)\sim1/(2S)\). The independent-input method therefore has \(p\beta_p=1-2/(\pi S)+o(S^{-1})\) for large \(S\). These are statements about limits of exponents. No estimate uniform in the finite arity at a fixed radius has been deduced for the parent problem.
