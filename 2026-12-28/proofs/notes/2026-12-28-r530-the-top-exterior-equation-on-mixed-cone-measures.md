# R530. The top exterior equation on mixed cone measures

28 December 2026. Endpoint. A direct check of R529 removes the length restriction for a particular exterior equation. We use precisely the class of measures in (EP1)–(EP3), including (LA1) and doubling. This generalizes the last conclusion of R523 to this class.

## 1. Statement

Let \(m\ge2,\ F\in A^{1\times m},\ \delta\le |F|\le1\) on the closed bidisk. Use the Hilbert exterior powers of \(\mathbb C^m\), write \(d=\iota_F\), and identify the top power with scalars in the standard oriented basis. For any \(K\in X_\mu(\wedge^{m-2})\) with \(dK=0\),
\[
 \boxed{\quad
        dG=K,\qquad G\in X_\mu(\wedge^{m-1}),\qquad
                       \|G\|_{L^2(\mu)}\le C\|K\|_{L^2(\mu)}
       \quad}                                                    \tag{TE1}
\]
is solvable. The constant may also depend on \(m\). For closed \(K\in A(\wedge^{m-2})\) there is a common algebra solution with the estimate for all these measures. A mixture is therefore allowed. The case \(m=2\) is the original scalar right-hand side. For \(m>2\) we do not prove \(dG=h\) for scalar \(h\).

## 2. Top degree removes the dependence on the large inverse

First assume \(F,K\) and an inverse \(J\) extend to a larger bidisk, with the same identities. Write \(C=F^*/|F|^2,\ N=d|_{\wedge^m}\), and put \(H=J\wedge K,\ U=C\wedge H\). Then \(dH=K\) and
\[
              H=C\wedge K+N U,\qquad
              U-Y\wedge H=C\wedge Y\wedge K                       \tag{TE2}
\]
for any inverse \(Y\). The first follows by contracting \(C\wedge H\) and the second by contracting \(C\wedge Y\wedge H=0\). This also checks the signs for \(m=2\).

Use the Euler derivatives in R529. Since \(d\bar D_k C=0\), contracting \((\bar D_k C)\wedge U=0\) gives \((\bar D_k C)\wedge N U=0\). Hence
\[
       \bar D_k U=(\bar D_k C)\wedge C\wedge K,\qquad
       |D_j\bar D_k U|\le C_\delta |DF|\big(|D K|+|D F||K|\big).
                                                                    \tag{TE3}
\]
Indeed differentiating the rational formula gives \(|D_j\bar D_k C|\le C_\delta|D_j F||D_k F|\). These estimates do not use a norm of \(J\).

For either choice of analytic coordinate \(l\), use a bounded inverse \(Y\) analytic in that coordinate. A field with the required analyticity in (EP5) is
\[
                  a_{j,l}=Y\wedge D_j H-(D_j F\,Y)\,Y\wedge H .
\]
In fact \(Y\wedge N\) is identity on the top degree and \(Y\wedge(D_j N)=(D_j F\,Y)I\) there. Differentiating the first equation in (TE2),
\[
      a_{j,l}=D_j U+Y\wedge D_j(C\wedge K)
                                +(D_j F\,Y)(U-Y\wedge H).
\]
Use (TE2)–(TE3) to get the angular derivative estimate (EP5) with
\[
                   W=|DK|+|D(F\otimes K)|
\]
and an adjusted constant, since \(|DF||K|\le W\). The same \(W\) suffices in (EP4). There is no derivative of \(Y\). The calculation takes place at the point of evaluation. It is the exterior version of the scalar identity (ACQ3).

Apply R529 §§3–6 with these estimates and the analytic columns \(K,F\otimes K\) in place of \(h,hF\). It gives a continuous top-degree \(Q\) on the torus with \(U-Q\in A(\wedge^m)\) and \(\|Q\|_{L^2(\mu)}\le C\|K\|_{L^2(\mu)}\). The common algebra solution is \(H-N(U-Q)=C\wedge K+N Q\).

## 3. Exactness after approximation

For general algebra \(F,K\), let \(J\) be any fixed algebra inverse. Apply the smooth proof to simultaneous dilations by \(\lambda<1\) of \(F,K,J\) to obtain \(G_\lambda\), and define
\[
                    G=G_\lambda+J\wedge(K-d G_\lambda).
\]
The expression in parentheses is closed, so \(dG=K\). Its norm in any of the second norms is at most
\(\|K-K_\lambda\|_\infty+\|F-F_\lambda\|_\infty\|G_\lambda\|_{L^2(\mu)}\).
If \(K\ne0\), then \(\inf_\mu\|K\|_{L^2(\mu)}>0\) for this fixed continuous \(K\) by the common doubling bound and a ball where its norm is positive. Thus one can choose a single sufficiently close dilation to ensure (TE1) with a fixed slack factor even after multiplication by \(J\). For zero take zero.

Finally for general closed \(K\) in \(X_\mu\) or for a mixture, approximate by algebra columns \(K_i\) and use \(d(J\wedge K_i)\) to stay in the closed subspace. These converge to \(K\). A weak limit of a bounded subsequence of the corresponding solutions proves (TE1). The solution of minimum Hilbert norm supplies a linear right inverse on the indicated closed subspace.

At lower exterior degrees \((\bar D_k C)\wedge U\) need not vanish. The additional term in (TE3) is an exterior contraction of a field containing the initial inverse. Estimating that field by its size would lose uniformity. One possible test is to retain the contraction until after the analytic projection and examine its commutator with the local Fourier cutoffs.
