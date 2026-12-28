# R457. The large-k constant for scalar mixed tests

28 December 2026, endpoint. Unconditional working proof for the constants of [R456 (LEX1)](2026-12-28-r456-scalar-mixed-tests-and-a-lexicographic-extremum.md). We identify the limit by a scalar differential equation in the disk. In particular the scalar reduction of the sufficient threshold persists on the leading scale. The argument supplies no universal strict lower gain for actual parents.

## 1. Result

Let \(U\) denote the positive radial solution, continuous on the closed disk and smooth inside, of
\[
         U\,\Delta U=-2,\qquad U|_{\mathbb T}=0,                  \tag{SCM1}
\]
where \(\Delta\) is the ordinary real Laplacian. Then
\[
   \boxed{\qquad \lim_{k\to\infty}\sqrt k\,c_k=U(0)=\alpha,
                       \qquad 0.8363<\alpha<0.8364 .\qquad}       \tag{SCM2}
\]
The decimal enclosure uses only the integer check in §5. The limit and strict inequality \(\alpha<1\) are independent of it.

For (SCM1) first solve \(\Delta u=-2/u\) with \(u(0)=1\), in the variable \(t=|z|^2\) writing \(v(t)=u(z)\). Then
\[
          (tv')'=-1/(2v),\qquad
          -v'(t)=\int_0^1\frac{ds}{2v(st)}.                       \tag{SCM3}
\]
The integrated second equation is a contraction on continuous functions with values in \([1/2,1]\) on a sufficiently short interval starting at zero. It yields a smooth solution by repeated differentiation, unique there. Away from zero continue the ordinary differential equation while \(v>0\). It is decreasing, with \(-v'\ge1/2\) and increasing, so there is a first endpoint \(T\le2\), with \(v(T)=0\) by continuity from the left. Scaling gives \(U(z)=v(T|z|^2)/\sqrt T\), the unique radial solution, and \(\alpha=1/\sqrt T\). In fact \(\alpha<1\). The comparison \(v(t)\ge\sqrt{1-t}\) on \(0\le t<1\) follows by differentiating \(v^2\) and using \(-v'\le1/(2v)\). The derivative inequality for \(v^2\) is strict for \(t>0\) while \(v>0\), so \(T>1\). We will also use
\[
              1-|z|^2\le 2\alpha\, U(z)
\]
by (SCM1) and comparison with the indicated quadratic.

## 2. The one-step bound

For any scalar Schur function \(f\) with \(f(0)=x\), including constant functions, we have
\[
       \int_{\mathbb T} U(f)\,dm\ \le\
               U(x)-\frac{|f'(0)|^2}{2U(x)}                       \tag{SCM4}
\]
for \(|x|<1\). At a boundary center the disk is constant and we take the last term to be zero. To prove it, first work on every subdisk of radius \(\rho<1\) with \(|x|<1\). The Green formula with \(dA=dx_1dx_2/\pi\) gives
\[
 U(x)-\int_{\mathbb T}U(f(\rho\zeta))\,dm(\zeta)
       =\frac12\int_{|z|<\rho}\log(\rho^2/|z|^2)
                             \frac{|f'(z)|^2}{U(f(z))}\,dA(z).
\]
Indeed \(\Delta(U\circ f)=-2|f'|^2/(U\circ f)\). On every inner circle the mean of \(U\circ f\) is at most \(U(x)\) by superharmonicity and the mean of \(f'\) is \(f'(0)\). Weighted Cauchy–Schwarz bounds the mean of the quotient below by \(|f'(0)|^2/U(x)\). The log kernel has mass \(\rho^2\). Let \(\rho\uparrow1\) using continuity and boundedness of \(U\) and a.e. radial limits. This proves (SCM4).

For \(s>0\), completing the square gives
\[
         \Re f'(0)+s\int U(f)\,dm
            \le \left(s+\frac1{2s}\right)U(x).                   \tag{SCM5}
\]
There is no uniform bound on the derivatives near the boundary in this step.

## 3. Upper bound on the ordered torus

Take any \(B\in\mathcal H_k,\ |B|\le1\), in the notation of R456, with independent Haar variables \(w_1,\ldots,w_k\). Put \(X_i=\mathbb E(B\mid w_1,\ldots,w_i)\) including the scalar \(X_0=\int B\). Given the earlier variables, the function \(f(w_i)=X_i\) has only nonnegative indices in the last variable and is the boundary value of a scalar Schur function with center \(X_{i-1}\). Indeed every forbidden coefficient at that last index vanishes as a function of the past by Fourier uniqueness. The first coefficient \(a_i\) on this conditional disk satisfies \(\mathbb E a_i=\widehat B(e_i)\). Conversely such a bounded successive choice of analytic disks with these centers produces an admissible \(B=X_k\). To see this, write \(X_k=X_0+\sum_i(X_i-X_{i-1})\). Each difference has strictly positive index in its last variable.

For one remaining step Schwarz–Pick gives \(\Re a_i\le1-|X_{i-1}|^2\le s_1 U(X_{i-1})\) with \(s_1=2\alpha\). For \(n\ge2\) use \(s_n=s_{n-1}+1/(2s_{n-1})\). Iterating (SCM5) backwards with \(n\) steps remaining gives
\[
          k c_k\le s_k\alpha,\qquad s_k^2=k+O(\log(2k)).
\]
For the asymptotic, \(s_n^2-s_{n-1}^2=1+1/(4s_{n-1}^2)\) and \(s_{n-1}^2\ge s_1^2+n-2\). This proves the upper half of (SCM2).

## 4. Lower bound by small circular steps

Fix \(0<R<1\) and put \(W(x)=(U(x)-U(R))_+\). Choose a sufficiently large \(N=N(R)\), and let \(p_n=(\sqrt n-\sqrt N)_+\). For each state \(x\) in the closed disk with \(n\ge1\) steps remaining use a constant disk if \(n\le N\) or \(|x|\ge R\). Otherwise use
\[
                      f(w)=x+d w,\qquad d=U(x)/\sqrt n .
\]
These disks stay in \(|z|\le(1+R)/2\) in the moving case by the choice of \(N\). Uniform Taylor expansion there and angular averaging give
\[
 \int W(x+d w)\,dm(w)
          \ \ge\ W(x)+\frac{d^2}4\Delta U(x)-C_R d^4
          \ =\ W(x)-\frac{d^2}{2U(x)}-C_R d^4 .
\]
Here \(W\ge U-U(R)\) even at points leaving \(|z|<R\), and the odd terms vanish. Thus
\[
      d+p_{n-1}\int W(x+d w)\,dm(w)\ge p_n W(x).                  \tag{SCM6}
\]
Indeed after subtracting \(p_{n-1}W(x)\), the left side is at least \(U(x)/(2\sqrt n)-C_R n^{-3/2}\), whereas the target is at most \(W(x)/(2\sqrt n)+C_R n^{-3/2}\). The difference \(U(R)>0\) absorbs the errors for large enough \(N\). For either constant choice the corresponding inequality with \(d=0\) holds directly.

Start at zero and take these Borel choices of disks successively, decreasing \(n\) by one. The terminal \(B\) belongs to \(\mathcal H_k\) by §3 and all its first coefficients are nonnegative. Summing (SCM6) after taking conditional expectations proves \(k c_k\ge p_k W(0)\). First take \(k\to\infty\) with \(R\) fixed, then \(R\uparrow1\). This proves the lower half. In particular only functions with increments linear in the newest variable were needed asymptotically. Fejér approximation as in R456 gives actual scalar test polynomials for each prescribed finite \(k\) and accuracy.

## 5. Integer enclosure for the constant

The following self-contained JavaScript check is part of this note. It can be run unchanged with Node. We describe its verification to separate the short enclosure from the analytic argument.

At time \(t\) keep \(l\le v(t)\le u,\ a\le -v'(t)\le b\). If \(4h\le l^2\), the comparison \((v^2)'\ge-1\) gives positivity through \(t+h\) and \(v(t+h)\ge l-h/l=:d\). By monotonicity and integration of (SCM3), the next derivative magnitude is between
\[
           A=\frac{ta+h/(2u)}{t+h},\qquad
           B=\frac{tb+h/(2d)}{t+h}.
\]
The next value lies in \([l-h B,u-h a]\) by increasing derivative magnitude. Round each endpoint outwards. Since the eventual zero satisfies \(t<T\le t+u/a\), rational comparison now suffices. The step selection affects accuracy only.

```js
// R457. Integers denote reals multiplied by q, except for n and the final test.
const q = 10n ** 19n;
const up = (a,b) => (a+b-1n)/b;
let t=0n, h=q/100000n, l=q, u=q, a=q/2n, b=q/2n, n=0;
while (l>q/25000n && n<500000) {
  while (4n*q*h>l*l) h/=10n;
  if (h===0n || a<0n || l>u || a>b) throw Error("step");
  const d=l-up(h*q,l);
  const A=(2n*u*t*a+h*q*q)/(2n*u*(t+h));
  const B=up(2n*d*t*b+h*q*q,2n*d*(t+h));
  l-=up(h*B,q);
  u-=(h*a)/q;
  t+=h; a=A; b=B; ++n;
}
if (l<=0n || a<=0n || t<=0n || l>u || a>b) throw Error("interval");
if (8363n**2n*(t*a+u*q)>=10000n**2n*q*a ||
    8364n**2n*t<=10000n**2n*q) throw Error("bound");
console.log({n,t,l,u,a,b});
```

The check takes 314390 iterations. The final scaled time is 14295013184000000000, with scaled value endpoints 399998246562760 and 4705677998780698. The last two integer comparisons give exactly the strict inequalities in (SCM2).

## 6. Scope

If a uniform lower bound \(T_1\ge(\alpha+\tau)/\sqrt k\), \(\tau>0\), holds on the R456 templates along an unbounded sequence, the original class has uniform inversion by (LEX4) at one sufficiently large \(k\). A scalar lower bound obtained by an arbitrary projection from higher dimensional tests may lose a constant. A next test is to determine this loss for analytic mixed columns produced by parent division, using their sum of pointwise norms as well as the distinguished frequencies.
