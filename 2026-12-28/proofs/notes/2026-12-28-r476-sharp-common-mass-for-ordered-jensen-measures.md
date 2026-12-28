# R476. Sharp common mass for ordered Jensen measures

28 December 2026. Endpoint, working proof. There are three different common-mass tests for the ordered model of R353, R355 and [R475](2026-12-28-r475-scalar-alternation-and-the-ordered-weight-exponents.md). We compute the asymptotic answers for the two involving all holomorphic polynomials. In particular a single common law in a logarithmic argument for unrestricted weights loses a full double logarithm. The lower construction uses a different coupling for each cut, with a shared binary-tree distribution. All statements below are on the independent-input model.

## 1. Statement

Use the closed unit polydisk on \(k-1\) coordinates. Set \(s^j_i=1\) if \(i<j\), and \(-1\) otherwise. Fix \(0<r<1\), put \(a^j=r s^j\) and let \(k\to\infty\). Require probabilities \(\sigma_j\) on the distinguished torus to dominate one nonnegative measure of mass \(c\). Take the supremum of \(c\) under the following respective restrictions.

1. For \(c_{\rm marg}\) require each coordinate marginal to represent evaluation at that coordinate of \(a^j\).
2. For \(c_{\rm rep}\) require \(\int f\,d\sigma_j=f(a^j)\) for every holomorphic polynomial.
3. For \(c_{\rm Jen}\) require \(\log|f(a^j)|\le\int\log|f|\,d\sigma_j\) for every such polynomial. These are Jensen laws. They represent evaluation by testing exponentials, using uniform approximation by polynomials that are eventually zero-free, and both signs of their exponents.

Then
\[
 \boxed{\quad
 c_{\rm marg}=1-\frac4\pi\arctan r,\qquad
 c_{\rm rep}=\frac{1-r}{1+r}+o(1),\qquad
 c_{\rm Jen}=\frac{\log(1/r)+o(1)}{\log\log k}.
 \quad}                                                        \tag{SCM1}
\]
The marginal result is [R355 §1](2026-12-27-r355-sharp-exponents-for-products-and-hilbert-space-cuts.md) in symmetric coordinates. The common part of the two Poisson laws has this mass, and a product of its normalization, with residual products added separately for each label, realizes the marginal test.

## 2. A simultaneous small linear form

For \(k/3\le j\le 2k/3\) put
\[
 S_j=\sum_{1\le i< k}|j-i-1/2|^{-1}=2\log k+O(1),\qquad
 L_j(x)=S_j^{-1}\sum_{1\le i< k}\frac{x_i}{j-i-1/2}.
\]
Then \(\|L_j\|_\infty=1,\ L_j(a^j)=r\). For any probability \(\mu\) on the polydisk some such \(j\) satisfies
\[
                    \int |L_j|^2\,d\mu\le C/(\log k)^2 .        \tag{SCM2}
\]
Indeed the convolutions before normalization have squared sum over \(j\) at most \(\pi^2\sum |x_i|^2\). The multiplier has modulus \(\pi\), as follows by taking the Fourier coefficients of \(e^{it/2}\) on \(0<t<2\pi\). Integrate and average over the central third.

Apply this to the normalized common part. For representing laws test the real part of \((1-t L_j)/(1+t L_j)\), with \(0<t<1\) fixed. Its mean on that part is \(1+o_t(1)\) by (SCM2), and its mean on the whole law is \((1-tr)/(1+tr)\). Positivity and then \(t\uparrow1\) give the upper bound. Conversely every nonnegative real part of an analytic polynomial has value at \(a^j\) at least \((1-r)/(1+r)\) times its value at zero by disk Harnack on the line \(v s^j\). Subtract that multiple of evaluation at zero. The positive functional remaining on real parts extends positively to all real continuous functions on the torus by norm-preserving extension, since the constants are included. Add the indicated multiple of product Haar to the representing measure of this remainder.

For Jensen laws use \(\log |L_j|\le0\). Jensen's inequality for the scalar logarithm on the common part and (SCM2) give
\[
               \log r \le c\,(-\log\log k+O(1)),
\]
the last upper bound in (SCM1). Thus even the best **single** common part gives at most \(\exp((\log(1/r)+o(1))\log k/(p\log\log k))\) from the elementary product-style lower estimate \(M_{k,p}\ge k^{c/p}\). This limitation concerns the common-part estimate.

## 3. A common distribution near the center

Let \(m=\lceil\log_2 k\rceil\), take \(m\) sufficiently large and put
\[
            d=\frac1{4\sqrt m},\qquad \eta=\frac1{m\log(m+1)},
        \qquad \phi_x(u)=\frac{x+u}{1+\bar x u}.
\]
Pad the ordered coordinate list to \(2^m\) entries by continuing its last sign. Split into halves down to individual coordinates. Define a reference distribution \(\mu\) by giving the root center zero, and, for each child of a node of center \(x\), assigning the center \(\phi_x(d\xi)\) for an independent Haar phase \(\xi\). Return the leaf centers in the original coordinates. We first work on the closed polydisk. Applying independent Poisson kernels at every returned point sends the laws to the torus, preserves domination, and preserves the Jensen inequalities by repeated submean.

For each \(j\) and \(|t|=\eta\) we construct a Jensen law \(\mu_{j,t}\) at \(t s^j\) with
\[
                 \int_{\mathbb T}\mu_{j,\eta v}\,dm_{\mathbb T}(v)
                           \ \ge\ (1-o(1))\,\mu .                \tag{SCM3}
\]
The error is uniform. At a visited node with reference center \(x\), the current desired coordinates have two possible values \(\phi_x(T_\pm)\), one per sign still present. The offsets depend holomorphically on \(t\) for fixed previously drawn phases and vanish at zero. Initially \(T_\pm=\pm t\).

* For a child of **constant** sign, draw its phase \(\xi\) with density \(P_{T_\pm/d}(\xi)\) against Haar. Replace all those coordinates by the common value \(\phi_x(d\xi)\), then use the reference rule unchanged down that subtree. The first replacement is submean on the analytic disk \(u\mapsto\phi_x(du)\) at \(T_\pm/d\), and the following replacements are submean at zero.
* For a child still containing **both** signs use a Haar phase \(\xi\) and put \(q=d\xi\). Replace its two values by \(\phi_x(q+T_\pm)\) using the same \(q\) for both. This is submean at zero on one analytic disk, since \(d+|T_\pm|<1\). The new reference center is \(x'=\phi_x(q)\). The new offsets satisfy
\[
 T'_\pm=\phi_{x'}^{-1}\phi_x(q+T_\pm)
       =\omega(x,q)\frac{T_\pm}{1-d^2-\bar q T_\pm},
                      \qquad |\omega(x,q)|=1 .                 \tag{SCM4}
\]
Indeed \(\phi_{x'}^{-1}\phi_x\) maps \(q\) to zero. Continue on this child.

All offsets have modulus at most \(2\eta\) on \(|t|\le\eta\). Up to that bound each step increases their moduli by a factor at most \((1-d^2-2d\eta)^{-1}\), whose \(m\)-th power tends to \(e^{1/16}<2\). This proves the induction and holomorphy throughout the small disk. At most one child per level continues with both signs. There are at most \(m+1\) constant-sign children receiving the biased phase, including the case in which no split child continues. Each replacement is a conditional Jensen step, so the final leaf law is a Jensen law at the required point. One may use the continuous plurisubharmonic truncations \(\max(\log|f|,-A)\) and then decrease to the logarithm.

On the full space of reference phases the joint density for this construction is the product of the biased Poisson factors. For fixed phases it is
\[
 \prod_e (1-|b_e(t)|^2)\,
           \left|\prod_e(1-\bar\xi_e b_e(t))^{-1}\right|^2 ,
             \qquad b_e=T_{\pm,e}/d .
\]
The first factor is bounded below by \((1-4\eta^2/d^2)^{m+1}=1-o(1)\). The second is the squared modulus of a holomorphic function of \(t\) taking value one at zero, so its circle mean at \(\eta\) is at least one. This gives (SCM3) by pushing forward. A pointwise lower estimate on each Poisson density before averaging would lose the leading constant.

## 4. Returning to the prescribed radius

In the annulus \(\eta<|t|<1\), harmonic measure from \(r\) on the inner circle has density relative to normalized angle
\[
 \frac{\log r}{\log\eta}
       +2\sum_{n\ge1}\frac{r^{-n}-r^n}{\eta^{-n}-\eta^n}\cos(n\theta)
       \ \ge\ \frac{\log r}{\log\eta}-C_r\eta .
\]
This follows by harmonic extension of the Fourier modes with zero values on the outer circle. Use this harmonic measure on both boundary components on the disk \(t\mapsto t s^j\), then apply the laws of §3 on the inner circle. The subharmonic maximum principle on the annulus and the conditional Jensen inequalities show the resulting law is Jensen at \(a^j\). Finally move to the distinguished boundary as explained above. The common mass is at least
\[
   (1-o(1))\big(\log r/\log\eta-C_r\eta\big)
                =\frac{\log(1/r)+o(1)}{\log\log k}.
\]
This proves (SCM1). For instance the construction also works with \(\eta=\lambda/m\) for a sufficiently small fixed \(\lambda>0\) if one only needs a fixed positive fraction in (SCM3).

The law in §3 allows considerable sharing before the last annular step. A different use would keep track of partial information common to intervals of labels when the small circle is missed. The single common mass tends to zero, whereas a fixed-power lower estimate for unrestricted weights already follows from R349. In particular (SCM1) does not evaluate the exponents of R475 or settle the strict inequality for the parent.
