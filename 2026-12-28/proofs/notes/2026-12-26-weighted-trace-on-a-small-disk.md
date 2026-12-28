# Exact trace loss on a small parameter disk

26 December 2026. A quantitative follow-up to
[Pointwise inverse fibers](2026-12-26-pointwise-inverse-fibers.md).
All analytic functions are scalar in the main calculation. The
second variable \(w\) is tested on its boundary. The first
variable \(z\) may be tested on the full disk.

## 1. A smooth graph maximum

Use normalized Haar measure \(dm\). For a smooth real function
\(V_r(z,w)\) on \(\overline{\mathbb D}\times\mathbb T\), depending
smoothly on a real parameter \(r\) near zero, assume
\[
 V_r(z,w)=r\Re\{z(\alpha(w)-\beta\overline{B(w)})\}+O(r^2),
 \qquad \beta>0,                                                 \tag{WT1}
\]
where \(\alpha\) is smooth and analytic in the disk and \(B\)
is a disk automorphism. Use the smooth topology in (WT1).
Let \(L(r)\) be the infimum of \(\ell\) such that \(H(0,w)=1\)
and \(|H|\le \exp(\ell+V_r)\) on the torus for a bounded analytic
\(H(z,w)\), boundary values almost everywhere. Then for all
sufficiently small \(r>0\)
\[
 \boxed{\quad L(r)=\max_{\phi\in\operatorname{Aut}(\mathbb D)}
         -\int_{\mathbb T}V_r(t,\phi(t))\,dm(t)=\beta r+O(r^2).
       \quad}                                                     \tag{WT2}
\]
The infimum is attained by the exponential of a smooth bidisk
algebra function vanishing at \(z=0\). The bound holds also on
\(\overline{\mathbb D}\times\mathbb T\) for this same choice.

For the lower bound use \(H(\rho t,\rho\phi(t))\) in the disk
mean inequality for \(\log|H|\). Indeed its value at 0 is 1.
In the bidisk \(\log |H|\) is bounded above by the product
Poisson integral of \(\ell+V_r\) restricted to the torus.
For instance apply the two Poisson inequalities to \(|H|^p\)
on increasing tori and let \(p\downarrow0\) on the continuous
positive majorant. Hence the bound holds on the graph after
letting \(\rho\uparrow1\) by uniform convergence of the majorant.
No boundary restriction of an almost everywhere statement to a
singular graph is needed.

For the reverse choose a stationary graph by finite-dimensional
calculus. Set \(I_r(\phi)=-\int V_r(t,\phi(t))dm\). The function
\(I_r/r\) extends smoothly to zero in an automorphism chart near
\(\phi=B^{-1}\). At zero it is
\(\beta\Re (B\circ\phi)'(0)\), since \(t\alpha(\phi(t))\)
has zero mean. In the coordinates
\(B\circ\phi(t)=e^{\mathrm i\theta}(t-a)/(1-\bar a t)\)
this is \(\beta(1-|a|^2)\cos\theta\), with invertible negative
Hessian at zero. The implicit function theorem gives a stationary
\(\phi_r=B^{-1}+O(r)\) in the smooth topology. Put \(\ell=I_r(\phi_r)\).
No compactness of the entire automorphism group is used.

Change variable \(w=\phi_r(y)\) and set
\[
 W(z,y)=\ell+V_r(z,\phi_r(y))-r\Re(z\alpha(\phi_r(y))).
\]
On the diagonal \(z=y=t\) this has mean zero. The real function
\[
             E(t)=\left.\frac{d}{ds}W(t,e^{\mathrm i s}t)
                                                \right|_{s=0}
\]
has zero Fourier coefficients of orders \(0,\pm1\).
Indeed precompose \(\phi_r\) with the flows of circle
automorphisms at the identity. Their angular speeds span
\(1,\cos\theta,\sin\theta\), by differentiating the displayed
formula with \((a,\theta)\) near zero. The subtracted analytic
term has zero diagonal mean for every such precomposition.

Let \(P_{>0}\) keep the strictly positive Fourier coefficients.
Define analytic disk functions
\[
       g(t)=2P_{>0} W(t,t),\qquad
       \mathrm i t\,\psi(t)=2P_{>0} E(t).
\]
Thus \(g(0)=\psi(0)=0\). Both functions have all their fixed
smooth norms \(O(r^2)\), since
\(W(z,y)=r\beta(1-\Re(z\bar y))+O(r^2)\) on the indicated set.
Use the rapid decay of smooth Fourier coefficients, taking
additional derivatives before projecting. With
\[
                    K(z,y)=g(z)+(y-z)\psi(z)
\]
we have \(K(0,y)=0\). On the diagonal \(W-\Re K\)
and its derivative in the second angular variable vanish.
On the torus
\[
       W-\Re K=r\beta(1-\Re(z\bar y))+O(r^2)|z-y|^2\ge0 .
\]
This follows by Taylor's formula in the shorter angular distance
applied to the remainder. For \(z=s t,\ 0\le s\le1,\ |t|=1\),
the remainder is bounded by \(C r^2(|t-y|^2+1-s)\).
For \(s\ge1/2\) use \(1-\Re(s t\bar y)=1-s+s|t-y|^2/2\).
For \(s<1/2\) the leading term is at least \(r\beta/2\).
Thus the inequality holds over the full first disk. Finally take
\[
 H(z,w)=\exp\{r z\alpha(w)+K(z,\phi_r^{-1}(w))\}.
\]
This proves (WT2), including global maximality of the local
stationary graph by the lower bound. It also identifies the
best real part majorant with the same loss.

## 2. The affine test in (PF1)

Take \(a(w)=A+B_0 w\) and the constants \(c,d\) of Section 4
there, writing \(B_0\) for its positive linear coefficient.
For \(Q=(a+r z,0)\) keep the prescribed second entry at \(z=0\),
namely \(M a\,c(1+d w)\). Replace \(M\) by \(M\exp(\ell)\)
as the allowed radius constant. Divide the prospective second
entry by \(M(a+r z)c(1+d w)\), invertible for small \(r\).
The resulting scalar has trace one and the weight in (WT2) is
\[
            V_r=\tfrac12\log\frac{1+|a+r z|^2}{1+|a|^2}.
\]
Indeed this is exactly the boundary identity in the \(w\)
variable. The first derivative involves
\[
 \frac{\bar a}{1+|a|^2}
       =\frac{A w+B_0}{c^2(1+d w)(w+d)}
       =\alpha(w)+\beta\frac{1+d w}{w+d},
 \qquad
 \beta=\frac{B_0-Ad}{c^2(1-d^2)^2}>0 .
\]
For the sign, \(c^2>A^2\) by the larger root formula, so
\(d=AB_0/c^2<B_0/A\). Subtraction removes the pole at \(-d\),
giving an analytic smooth \(\alpha\). Take
\(B(w)=-(w+d)/(1+d w)\) in (WT1). Consequently (WT2) gives
the **exact** minimal logarithmic enlargement for all sufficiently
small \(r>0\) and its strictly positive linear coefficient.
This loss concerns a prescribed saturated column. Without the
trace prescription the second entry can be zero.

## 3. Limits of the conclusion

The elementary proof uses a single automorphism in the first
variation, including the nondegenerate angular minimum transverse
to its graph. It gives no assertion that graph measures optimize
an unrestricted bidisk trace problem. It also does not apply to
arbitrary weights in the semigroup estimate (3).
