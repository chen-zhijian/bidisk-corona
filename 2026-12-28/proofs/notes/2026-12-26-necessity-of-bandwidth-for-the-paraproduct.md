# Necessity of bandwidth for the paraproduct

26 December 2026. Approximation. A lower bound for the
operator (U4) in the weight used to prove (PF3) in
[A positive factor](2026-12-26-a-positive-factor-and-a-moving-polynomial-remainder.md).
This concerns the particular linear estimate on arbitrary
symbols, with no conclusion against the corona estimates.

Take \(n\ge2,\ D=n^2,\ \lambda=1/D,\ \alpha=1-\lambda\).
With \(\Phi_{D-1}\) the Fejér kernel of integral one, put
\[
  \phi(x)=x\frac{\alpha-x}{1-\alpha x},\quad
  \theta=\Phi_{D-1}*\phi,\quad
  \Theta(z,\bar w)=\theta(z\bar w),\quad
  W=2(1-\Re\Theta).
\]
Then \(\theta\) is a strict Schur polynomial by positivity
of the convolution and nonconstancy of the inner function.
Its lowest frequency is 1 and its last is \(D-1\).
Take \(B=z^n\bar w^n,\ u=z^{6n} h(w/z)\), where
\[
               h(x)=(1-x)(1+x+\cdots+x^{2n-1})^3.
\]
The column here is scalar, \(u\) is product analytic, and
\(B\) is bounded by one with only a mixed frequency.
For any of the cutoffs in (U4) with \(0\le\beta\le1\),
\[
     \|T_B u\|_{L^2(Wm_2)}
           \ge c D^{1/4}\|u\|_{L^2(Wm_2)} .                    \tag{NO1}
\]
Indeed all integrals reduce to \(x=w/z=e^{it}\) because
\(\theta\) has real coefficients. Up to unimodular factors,
the output has coefficients
\(\beta((k+1-n)/(k+1))h_k\) at \(k\ge0\). These are
nonnegative, equal to \(k+1\) for \(k<n\) since
\(h=(1-x^{2n})^3/(1-x)^2\), and vanish from \(2n-1\)
onwards. On \(|t|\le c_0\lambda\), \(c_0\) sufficiently
small absolute, its modulus is at least \(c n^2\).

Writing
\[
     1-\phi(x)=\frac{(1-x)^2+2\lambda x}{1-\alpha x}
\]
shows that \(|1-\phi|^2\) is bounded below by an absolute
positive constant on \(|t|\le2c_0\lambda\), and everywhere
bounded above by
\(C(t^2+\lambda^2/(\lambda+|t|)^2)\), \(|t|\le\pi\).
Convolution gives \(W=\Phi_{D-1}*|1-\phi|^2\) with
\[
 \inf_{|t|\le c_0\lambda} W\ge c,\qquad
 W\le C\big(t^2+\lambda+\lambda^2/(\lambda+|t|)^2\big).
\]
For the lower bound integrate the central Fejér lobe.
For the upper bound use \(\Phi_{D-1}\le C\lambda/(\lambda+|t|)^2\),
which has second moment \(O(\lambda)\). In convolving two
such majorants split according to which of the two arguments
has circle distance at least \(|t|/2\). The other has
bounded integral.

Now \(|h|\le C\min(n^3|t|,|t|^{-2})\).
On \(0\le t\le1/n\) the three integrals are bounded by
\(C n^6(n^{-5}+\lambda n^{-3}+\lambda^2 n^{-1})\).
On \(1/n\le t\le\pi\) they are bounded by
\(C(n+\lambda n^3+\lambda^2 n^5)\).
Thus input norm squared is \(O(n)\), whereas output norm
squared is at least \(c\lambda n^4=c n^2\), proving (NO1).

For an arithmetic check, correlate the real coefficient
lists of \(h\) and the filtered \(h\) separately with
themselves. For each list with autocorrelations \(r_k\),
the squared norm is
\(2(r_0-\sum_{k\ge1}\theta_k r_k)\), with
\(\theta_k=(1-k/D)_+[\alpha{\bf1}_{k=1}
-(1-\alpha^2)\alpha^{k-2}{\bf1}_{k\ge2}]\).
Using the cutoff \(1/(1+\exp(-1/t+1/(1/2-t)))\) in
the transition, at \(n=128,512,1024\) the computed ratios
of norms divided by \(\sqrt n\) were 0.109910, 0.109412
and 0.109164. The proof uses no numerical asymptotic.

A bound on the particular Koszul symbols paired with actual
remainders, or a different analytic correction, could still
be uniform. The example does not exclude either possibility.
