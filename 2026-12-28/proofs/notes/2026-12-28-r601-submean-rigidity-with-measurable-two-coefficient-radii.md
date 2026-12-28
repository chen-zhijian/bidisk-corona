# R601. Submean rigidity with measurable two-coefficient radii

28 December 2026. Endpoint. We give a limit form of the test in R598, to allow dimension-dependent, possibly irregular weights. The conclusion only concerns the specified two-coefficient formula, not general supports in R501.

## 1. The assertion

Fix \(r>0\), an open disk \(D\) about \(0\) in the \(s\) plane, and
\[
       d=r^2+|s|^2,\qquad c=\bar s/(r d).
\]
Let \(L\ge0\) be bounded measurable on \(D\), locally of Sobolev class \(W^{1,2}\) on the punctured disk. There put
\[
    b=\tfrac12(L+\sqrt{L^2+4|c|^2}),\qquad \alpha=\bar c/b.
\]
Thus \(b\ge |c|\) and \(L=b-|c|^2/b\). For complex dual scalars \(x,y\), consider
\[
       H(s,x,y)=L(s)\max_{|v|\le1}
              \left(\Re(xv+y\alpha(s)v^2)+|y|(1-|v|^2)\right).
                                                                  \tag{MR1}
\]
Suppose (MR1) has nonnegative complex Hessian in distributions jointly in \(s,x,y\) on the punctured disk times a neighborhood of \((1,0)\). Then
\[
                                L=0\quad\text{a.e.}              \tag{MR2}
\]
In particular the conclusion applies to a bounded pointwise almost everywhere limit of plurisubharmonic supports of this form, or of other plurisubharmonic supports having this form only in the limit, provided the convergence is locally dominated and the indicated Sobolev condition holds. Distributional positivity passes to such a limit by testing in each constant complex direction. For a plurisubharmonic function it follows from the submean inequality on parallel lines by integrating against nonnegative test functions.

## 2. The mixed derivative

For \(|x-1|,|y|\) sufficiently small, uniformly for \(|\alpha|\le1\), the maximum is attained on \(|v|=1\) by the real-direction estimate of R598 §2. It is the unique maximum there, near \(v=1\), with strictly negative second angular derivative. Indeed the unperturbed function is the cosine, the maximum outside a fixed small arc is strictly lower, and the perturbation is small in the twice continuously differentiable norm on that arc. Consequently the factor multiplying \(L\) in (MR1) is smooth in \(x,y,\alpha\) in this region with uniformly bounded derivatives on smaller neighborhoods. At \((x,y)=(1,0)\),
\[
       H=L,\qquad H_x=L/2,\qquad H_y=B/2,\quad B=L\alpha.
\]
The Levi form in a dual direction \((p,q)\) is
\[
                \tfrac14 L\,|p+2\alpha q|^2.                    \tag{MR3}
\]
In fact optimizing over the small angle adds \(\tfrac12(\Im(p+2\alpha q))^2\) to the linear expansion of the maximum divided by \(L\), up to third order. This also proves the derivative formulas when \(L=0\) by the zero factor.

On each smaller punctured neighborhood convolve \(H\) in \(s\) alone with a nonnegative smooth approximate identity of radius \(\epsilon\). The result \(H^\epsilon\) is smooth near the indicated dual point, by the uniform derivative bounds, and plurisubharmonic by distributional positivity. The entry \(H^\epsilon_{s\bar s}(s,1,0)\) is the convolution of the positive distribution \(L_{s\bar s}\), a locally finite positive measure. This last assertion also follows directly by taking \(y=0,x=1\) in the smoothed Hessian and passing to the limit. Its convolutions have bounded integral on each relatively compact open subset for small \(\epsilon\).

On the punctured disk \(B\) is locally \(W^{1,2}\), since it is a smooth function of \(s,L\) on the local bounded range. Thus the mixed entries at the dual point are convolutions of \(L_{\bar s}/2,B_{\bar s}/2\) and their conjugates. To take limits, first select a sequence along which these entries and the entries of the dual block converge almost everywhere, by local first-norm convergence and a diagonal subsequence. For almost every \(s\) the lower limit of the nonnegative \(s\bar s\) entry along this sequence is finite by Fatou's lemma. At each such \(s\) use a further subsequence with that entry bounded. Apply positivity of the smoothed Hessian between the parameter direction and the fixed dual direction \((-2\alpha(s),1)\). Its dual diagonal entry tends to zero by (MR3). Hence
\[
                          B_{\bar s}-2\alpha L_{\bar s}=0
                                           \quad\text{a.e.}      \tag{MR4}
\]
This argument does not differentiate an optimizing phase with respect to a merely measurable parameter.

## 3. Constancy and contradiction

Set \(K=r d b L\). Then \(K\) is real, nonnegative, locally \(W^{1,2}\) off zero, and
\[
                       K B=s L^2,\qquad K\alpha=s L .
\]
The product rule and (MR4) yield \(B K_{\bar s}=0\) almost everywhere. Off zero, \(B=0\) implies \(K=0\), hence \(\partial_{\bar s}(K^2)=0\) almost everywhere. The ordinary Sobolev product and chain rules used here can be obtained by smoothing \(L\) on smaller sets, using convergence in \(W^{1,2}\) and the bounded derivatives of the functions on the relevant compact ranges. Since \(K^2\) is real, its whole weak gradient is zero. It is therefore constant almost everywhere on the connected punctured disk, as is seen also by local convolution. This avoids any division at the zero set of \(L\).

If \(K=\kappa>0\) almost everywhere, then by the definitions
\[
      b^2=|c|^2+\frac{\kappa}{r d},\qquad
               L=\frac{\kappa}{\sqrt{\kappa r d+|s|^2}} .
\]
The logarithm of this smooth positive radius is strictly superharmonic since the squared denominator is a positive constant plus a positive multiple of \(|s|^2\). But \(H(s,x,0)=L(s)|x|\) is plurisubharmonic near \(x=1\) for this smooth representative. The dual scalar test of R598 §2 forces subharmonicity of \(\log L\). This contradiction proves (MR2).

The next use is for long finite shifts with diagonal weights. It is enough to obtain a locally dominated limit of the two observed coefficients and to retain a positive mean of their first radius. No derivative bound on the original weights is built into this test.
