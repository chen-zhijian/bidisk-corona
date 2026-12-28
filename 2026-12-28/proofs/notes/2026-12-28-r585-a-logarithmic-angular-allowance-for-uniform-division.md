# R585. A logarithmic angular allowance for uniform division

28 December 2026. Endpoint. A consequence of the disk selection in R584. We work with radial coordinate \(t\) and angular coordinate \(\lambda\), so the bidisk boundary is \((z,w)=(t,t\lambda)\). The desired frequency range in \(t^n\lambda^j\) is \(0\le j\le n\). No claim about that full restriction is made below.

## 1. Statement

Let \(m,\delta>0\) be fixed, \(m\) integral, and \(F\) a holomorphic row in the bidisk with \(\delta\le |F|\le1\). Fix \(0<\alpha<1\) and a nondecreasing sequence \(L_k\ge1\), \(k\ge0\), such that
\[
                  \sum_{k\ge0}L_k^{-\alpha}=S<\infty .
\]
There are constants \(C,D\) depending only on \(m,\delta,\alpha,S\) and a column \(G(t,\lambda)\), holomorphic in \(|t|<1\) and continuous in \(\lambda\in\mathbb T\) there, with
\[
     F(t,t\lambda)G(t,\lambda)=1,\quad \|G\|_\infty\le C,
       \qquad [t^n\lambda^j]G=0\quad\text{if }\ 
       \begin{cases}
       j\ne0 & (n=0),\\
       |j|> D n L_{\lfloor\log_2 n\rfloor} & (n\ge1).
       \end{cases}                                            \tag{LA1}
\]
In particular the angular degree bound may be taken to be \(D_\eta n(1+\log n)^{1+\eta}\) for any fixed \(\eta>0\). For \(F\) continuous on the closed bidisk one may require \(G\) continuous up to \(|t|=1\) as well, at a factor two cost. All assertions are uniform over the original parents.

## 2. Proof

Put \(Y(t,\lambda)=Y_{f_\lambda}(t)\) in (BS1) with \(f_\lambda(t)=F(t,t\lambda)\). Its common value at zero is \(p(0)\) by the martingale construction. Choose a smooth cutoff \(\chi\) on the real line equal to one on \([-1,1]\), zero outside \((-2,2)\). On positive integers use the partition \(\chi(n)\) at \(k=0\), and \(\chi(2^{-k}n)-\chi(2^{1-k}n)\) at \(k\ge1\). Write \(Y_k\) for the corresponding disk polynomial bands. On \(|t|\le1\) they satisfy
\[
      \|Y_k\|_\infty\le C_0,\qquad
      |Y_k(t,\lambda)-Y_k(t,\mu)|\le
             C_0 (2^k |\lambda-\mu|)^\alpha .                 \tag{LA2}
\]
Indeed on \(|t|=1\) apply the band multiplier to \(Y(r_k t,\cdot)\) with \(r_k=\exp(-2^{-k})\), compensating by multiplying the symbol by \(\exp(2^{-k} n)\). The positive-frequency support for \(k\ge1\) has \(2^{k-1}<n<2^{k+1}\). The resulting multipliers have uniformly integrable kernels, by rescaling a smooth function supported away from zero and using two finite differences. The first band consists of \(n=1\). Apply (BS1) at \(r_k\) and the maximum principle to obtain (LA2).

For \(D\ge4\) convolve the \(k\)-th band in \(\lambda\) with the Fejér probability kernel of degree
\[
                  d_k=\left\lfloor D\,2^{k-1}L_{\max(k-1,0)}\right\rfloor .
\]
Call the new polynomial \(V_k\). The angular \(\alpha\)-moment of the kernel is \(\le C_\alpha(d_k+1)^{-\alpha}\), by integrating the bound \(C(d_k+1)/(1+(d_k+1)^2\theta^2)\) on \([-\pi,\pi]\). Thus
\[
                       \sum_k\|Y_k-V_k\|_\infty
                                  \le C_\alpha C_0 D^{-\alpha} S.
\]
Choose \(D\) large enough to make this less than \(1/2\). Then \(V=Y-\sum_k(Y_k-V_k)\) is bounded and has precisely the required support inclusion, since its Taylor coefficients are the common constant and those of \(\sum V_k\). These identities hold locally uniformly in the disk. Put \(G=V\sum_{a\ge0}(1-F(t,t\lambda)V)^a\). The series converges uniformly. The support restriction is preserved under products, since \(n\mapsto n L_{\lfloor\log_2 n\rfloor}\) is superadditive on positive integers by monotonicity of \(L_k\), and the parent has \(0\le j\le n\). This proves (LA1). For the logarithmic version choose \(L_k=(k+1)^{1+\eta}\) and \(\alpha>1/(1+\eta)\).

For a continuous parent use \(G(rt,\lambda)\) at \(r<1\) close to one, and divide by its pairing with \(F(t,t\lambda)\). The pairing is within \(1/2\) of 1 by uniform continuity of \(F\), so the support and norm conclusions follow by the same argument.

## 3. Limitation

With a constant \(L_k\) the error estimate here is not summable. With a growing \(L_k\) the bound does not imply convergence at any fixed pair \((t,\lambda)\) with \(0<|t|<1,\ |\lambda|\ne1\) by the absolute majorant test. For instance a series with terms \(2^{-k} t^{2^k}\lambda^{\lfloor 2^k L_k\rfloor}\) has the allowed support and converges uniformly for \(|t|\le1,\ |\lambda|=1\), yet its terms do not tend to zero at any \(t\ne0,\ |\lambda|>1\) if \(L_k\to\infty\). This example tests the support inference only. A linear allowance with a fixed coefficient would already give division in a fixed two-sided angular annulus varying as a power of \(|t|\), by the maximum principle along the two extremal slopes. Neither step gives the two original axes. A next test is whether the error can be paired against a functional annihilating the linear cone without adding absolute uniform errors at each scale.
