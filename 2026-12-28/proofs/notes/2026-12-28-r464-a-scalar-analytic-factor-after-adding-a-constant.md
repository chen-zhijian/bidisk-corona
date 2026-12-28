# R464. A scalar analytic factor after adding a constant

28 December 2026. Endpoint. Working proof. This treats the positive denominator direction of [R245](2026-12-26-a-dyadic-polynomial-transfer-for-concentrated-weights.md). It gives a single analytic factor with bounded argument after a uniform additive correction, hence an ambient approximation estimate. The additive term is essential on [R246 (CT1)](2026-12-26-two-terms-at-the-critical-input-scale.md).

## 1. A square root with a controlled error

Use \(A=A(\mathbb D^2)\) and the boundary supremum norm. Let \(0\le D\le1\) be real continuous on \(\mathbb T^2\), with \(v\in A,\ |v|\le1,\ vD\in A\). There exists \(B\in A\) with
\[
            |B|\le 3\sqrt D,\qquad
            |B-\sqrt D|\le C |1-v| .                           \tag{SAF1}
\]
These are pointwise estimates on the torus, including possible zeros of \(D\). There is no lower bound assumption on \(|v|\).

Let \(L_n\) denote the Chebyshev polynomial \(L_n(\cos x)=\cos(nx)\). For \(0\le s\le1\) use
\[
     \sqrt s=\sum_{n\ge1} c_n\bigl(1-L_n(1-2s)\bigr),
                \qquad c_n=\frac4{\pi(4n^2-1)} .
\]
Indeed take \(s=\sin^2(x/2)\) and compute the cosine series of \(|\sin(x/2)|\). Its nonconstant coefficients are \(-c_n\), and \(\sum c_n=2/\pi\) by telescoping. The series converges uniformly and every summand is nonnegative. Set
\[
          B=\sum_{n\ge1} c_n (2v^n-v^{2n})
                              \bigl(1-L_n(1-2D)\bigr).
\]
Each summand belongs to the algebra since \(v^nD^j=v^{n-j}(vD)^j\) for \(0\le j\le n\), and the series converges uniformly. The absolute factor bound three now gives the first estimate. The error multiplier is \((1-v^n)^2\), giving the bound
\[
       C\sum_{n\ge1} n^{-2}\min(1,n^2 |1-v|^2)
                         \le C'|1-v|.
\]
This proves (SAF1). Using just \(v^n\) in this absolute summation would give a logarithmic loss.

## 2. An invertible factor and an ambient estimate

Assume further \(g,1/g\in A,\ \Re g\ge0,\ |1-v|\le M|g|\), \(M\ge1\). Write \(Q=D/|g|^2\). There is \(T,1/T\in A\) with
\[
    \Re T\ge M,\qquad c(M^2+Q)\le |T|^2\le C(M^2+Q).             \tag{SAF2}
\]
In fact \(B/g=\sqrt D/g+O(M)\) pointwise with absolute error constant \(C_1\). Take \(T=B/g+(C_1+1)M\). On the torus \(\Re(\sqrt D/g)\ge0\), whence \(\Re T\ge M\) there and throughout the closed bidisk. Also \(|T|\le\sqrt Q+(2C_1+1)M\) and \(\sqrt Q\le |T|+(2C_1+1)M\). This proves (SAF2) with absolute constants.

Consequently every all-input Hilbert division result on a base measure transfers to \((Q+M^2)\) times that measure with an absolute factor in the norm, just by multiplying by \(T\), solving on the base and dividing by \(T\). For product Haar use the unweighted solution in R319 §1, with \(P=2\) in its direct Hilbert transform estimate. For the **constant target**, the stronger ambient conclusion from [R462 (PRA1)](2026-12-28-r462-ambient-approximation-for-powers-of-a-positive-real-function.md) is as follows. For every closed-bidisk row \(F\), length \(m\), \(0<\delta\le|F|\le1\), for every \(L\ge2\), one column \(G\in A^m\) satisfies
\[
 \begin{split}
 \|G\|_\infty&\le C L,\quad \|1-FG\|_\infty\le C,\\
 \int |1-FG|^2 (M^2+Q)dm_2
         &\le C e^{-c L}\left(M^2+\int Q\,dm_2\right).          \tag{SAF3}
 \end{split}
\]
Here \(C,c\) depend on \(m,\delta\) only. Small \(L\) can again be handled by \(G=0\). The two-sided estimate also allows a fixed number of products, using R462 §3 and their joint integrals.

## 3. Application and limitation

For any strict Schur \(u\in A\) with \(u(0,0)=0\) and \(u^a|u|^2\in A\), \(a\ge1\) an integer, take
\[
   v=u^a,\quad D=1-|u|^2,\quad g=1-u,\quad
   Q=\Re\frac{1+u}{1-u},\quad M=a .
\]
The mass of \(Q\) is one. Thus (SAF3) gives squared error at most \(C(1+a^2)e^{-cL}\) in that law. This uses the weaker of the two product requirements discussed in R245 §3. The powers and zeros of \(u\) can vary. At fixed \(a\) the rate does not depend on the peak heights. In particular this permits arbitrary fixed products of these weights after addition of their respective constants, with control by the mass of the product.

For R246 (CT1), \(a=2\) works, but the target \((1-e)/\sqrt{2t}\) has Haar squared norm \(1/t\). The estimate for \(Q+4\) does not give an all-input estimate on \(Q\) alone. In fact if one could uniformly replace \(Q+4\) by \(Q\) in (SAF2), the lists \(1/T,T\) would violate the obstruction of R246 §3. At the level of (SAF1), the first bound controls the size at small \(D\) while the second need not be relatively small there. The unresolved step for general positive real parts is to remove the product requirement on the Schur parameter or to cover its failure quantitatively.

## 4. A scalar diagnostic

As a check on signs and the correction term, the following Node calculation gave maximum truncated cosine error below \(1.63\cdot10^{-5}\) and maximum quotient of the finite corrected-minus-uncorrected cosine sums by \(|1-v|\) below \(1.596\). The proof uses neither finite bound.

    let worst=0,check=0;
    for(let j=0;j<500;j++){
      let d=(j/500)**3,t=Math.acos(1-2*d),phi=7*j**.5,r=(j%2?1:j/500),x=0,y=0,z=0;
      for(let n=1;n<2e4;n++){
        let a=4/(Math.PI*(4*n*n-1))*(1-Math.cos(n*t));
        let k=r**n,c=Math.cos(n*phi)*k,s=Math.sin(n*phi)*k;
        x+=a*(2*c-c*c+s*s); y+=a*(2*s-2*c*s); z+=a;
      }
      check=Math.max(check,Math.abs(z-Math.sqrt(d)));
      worst=Math.max(worst,Math.hypot(x-z,y)/Math.hypot(1-r*Math.cos(phi),r*Math.sin(phi)));
    }
    console.log({worst,check});
