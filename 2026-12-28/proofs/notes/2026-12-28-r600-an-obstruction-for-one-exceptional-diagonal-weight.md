# R600. An obstruction for one exceptional diagonal weight

28 December 2026. Endpoint. With \(N\) even, \(N\ge6\), consider R598's pair \(f=(r,s w)\) for fixed \(r>0\) and \(s\) in any nonempty open disk. In R597 (SF2) use
\[
                    M=\operatorname{diag}(a,b,\ldots,b),
               \qquad a>0,\qquad b>|c|,\qquad
           c=\frac{\bar s}{r(r^2+|s|^2)} .
\]
Here \(a,b\) are real \(C^2\) functions. **No such choice gives joint plurisubharmonicity of (SF3)**, even allowing the weights to depend on \(N\) with no uniform comparison. The condition \(b>|c|\) is necessary for strict feasibility. This leaves open profiles with more independent entries and different centers. This pair has the common inverse \((1/r,0)^{\mathsf T}\) throughout.

## 1. Removing the fixed shift

Use the scalar multiplier \(q\) of (TC1) so that \(T=q-cS^*\). Set
\[
   u=b-|c|^2/b,\qquad U=\operatorname{diag}(a,u,\ldots,u),
   \quad\beta=\bar c/(b^2-|c|^2),\qquad
     W=I+\beta S q,\quad l=q W^{-1}.
\]
All powers are computed modulo \(w^N\), writing the same symbol for a polynomial and its multiplier. This change is invertible with \(q=l(I-\beta S l)^{-1}\). It need not be holomorphic in the parameter yet. We have
\[
         M-T^*(M^\#)^{-1}T
                     =W^*\big(U-l^*(U^\#)^{-1}l\big)W.          \tag{EW1}
\]
Indeed the constant term is \(U\), the cross term uses \(\beta U S=\bar c S(M^\#)^{-1}\), and
\((U^\#)^{-1}-|\beta|^2 S^* U S=(M^\#)^{-1}\).
In particular (SF2) is equivalent to
\[
        \langle Uv,v\rangle\ \ge\ \Re[v,l v]
                                      \quad(v\in H).            \tag{EW2}
\]
For clarity, the original real condition is positivity of the complex block
\[
                   \begin{pmatrix} M&-T^*\\-T&M^\#\end{pmatrix}.
\]
Its quadratic form on \((v,\mathcal C v)\) is twice the original real one. The block commutes with the real structure \((x,y)\mapsto(\mathcal C y,\mathcal C x)\), so positivity on the fixed real space gives positivity on the complexification. Eliminate the lower diagonal block and use (EW1) and the same argument for \(U,l\).

## 2. Transfer of a necessary first derivative

Suppose the support is jointly plurisubharmonic. For any feasible \(q\) at \(s=s_0\) vary \(q(s)=q+(s-s_0)Q\) as in (NM2) of R599. That result applies since \(G_*(s)=(1/r,0)^{\mathsf T}\) is the origin of this chart. All real null vectors in the original condition have vanishing first variation, hence the same is true on the complex kernel of the block, by real polarization and the real structure. A null \(v\) of (EW2) gives \(x=W^{-1}v\) in the kernel of the left side of (EW1), and \((x,(M^\#)^{-1}T x)\) is null for the original block. Thus the first variation vanishes for the Schur complement at \(x\), and, by (EW1), for the new Schur complement at \(v\). In each elimination the derivatives of the varying vector contribute zero since it is null at the center. Reversing the elimination gives zero derivative in (EW2) at \(v\). Equivalently,
\[
       [v,l_s v]+\overline{[v,l_{\bar s}v]}=2\langle U_s v,v\rangle,
       \qquad l_{\bar s}=-\beta_{\bar s} S l^2.                 \tag{EW3}
\]
These equations use the **same** \(l_s\) for all null \(v\) of the given solution.

When a sequence of such solutions at this fixed center admits bounded real null vectors for (EW2) with \(v_0=1\), \(l_s\) can be taken bounded along the sequence. Indeed \(W^{-1}v\) has the same constant coefficient. By splitting the original complex block kernel vector above into real and imaginary parts with respect to the real structure, one obtains a real null vector whose first component has constant coefficient of modulus at least \(1/2\). All vectors are bounded by compactness of the feasible set and the fixed-center formulas. Now apply (NM3) to \(Q\) and differentiate the finite formula for \(l\).

## 3. Forcing a holomorphic coefficient

On the open region \(a<u\), take \(j=N/2\), \(L=\sqrt{au}\), \(l=L w^{N-1-j}\). This is feasible in (EW2). Its form pairs indices with sum \(j\), at the two ends with product of weights \(au=L^2\), and in the interior with product \(u^2>L^2\). The vectors
\[
             v=\lambda+(L/u)\bar\lambda w^j,
                         \qquad \lambda\in\mathbb C
\]
are real null vectors (the parameter runs over a real plane). In the ring of jets \(v^2\) has no \(\bar\lambda^2\) term, whereas \(S l^2=L^2 w^{N-1}\). In (EW3) the coefficient of \(\bar\lambda^2\) therefore forces \(\beta_{\bar s}=0\), since \(U_s\) is diagonal. Thus \(\beta\) is holomorphic on this region.

On any open region with \(a\ge u\), the first two coefficients of \(l\) range over
\[
               l_0=u v,\qquad l_1=u(1-|v|^2)h,
                                               \quad |v|,|h|\le1.
\]
In fact the submatrix of \(l\) on input and output indices \(1,\ldots,N-2\) has norm at most \(u\) by (EW1)–(EW2), giving the necessity by the two-coefficient Schur condition. Every such pair extends to a disk function bounded by \(u\), giving feasibility since \(U\ge uI\). Hence \(q_0=l_0,\ q_1=l_1+\beta q_0^2\) have the form tested in R598 §2, with \(L=u\) and second radius \(u\), since \(|\beta|u=|c|/b<1\). Thus \(\beta\) must be holomorphic there as well and \(\log u\) must be subharmonic. Wherever \(\beta\) is holomorphic on an open disk, as in R598,
\[
        b^2=|c|^2+\frac{\kappa}{r^2(r^2+|s|^2)},\qquad
        u=\frac{\kappa}{r\sqrt{\kappa r^2+(\kappa+1)|s|^2}},
                            \qquad\kappa>0\ \text{constant}.     \tag{EW4}
\]
This follows also by constancy of the holomorphic real quotient \(\beta/(rs)\) off zero. Thus \(\log u\) is strictly superharmonic. This rules out the open regions \(a\ge u\); it remains to rule out \(a<u\).

## 4. A degenerating plane of null vectors

Fix a center in \(a<u\) and choose an integer \(k\) with \(2k<N\le3k\), for example \(\lceil N/3\rceil\) for the even dimensions in question. For small real \(t\ne0\) define real numbers \(p,z\) by
\[
    a=\frac{t^2 u}{u^2-p^2}+\frac{p^2}{u},\qquad
                 z=-\frac{t^2p}{u^2-p^2},\qquad p\longrightarrow\sqrt{au}.
\]
The positive branch exists by the implicit function theorem and \(p<u\). Take \(l\) with only the following three potentially nonzero coefficients:
\[
         l_{N-1}=z,\qquad l_{N-1-k}=t,\qquad l_{N-1-2k}=p.
\]
Then (EW2) holds, with null vectors
\[
    v=\lambda+\frac{t(u\bar\lambda+p\lambda)}{u^2-p^2}w^k
                      +\frac p u\bar\lambda w^{2k},
                      \qquad\lambda\in\mathbb C.                \tag{EW5}
\]
To check this, the real form on the subspace \(v_0=0\) has strictly positive lower bound \(u-p-|t|>0\) for small \(t\), using the two partial coefficient reversals. Its minimizing extension for each \(\lambda\) solves \(l v=\mathcal C U v\) in the interior equations, explicitly \(u\bar v_k=t\lambda+p v_k,\ u\bar v_{2k}=p\lambda\), all other positive coefficients zero. The remaining equation \(a\bar\lambda=z\lambda+t v_k+p v_{2k}\) holds by construction. This gives both feasibility and (EW5).

Now \(l_{\bar s}=0\) in (EW3) by §3. Since \([v,l v]=\langle Uv,v\rangle\) at every such null vector, the multiplier
\(P=l_s-2(u_s/u)l\) satisfies
\[
          [v,Pv]=2(a_s-a u_s/u)|\lambda|^2 .                    \tag{EW6}
\]
By §2 one can choose \(P\) bounded as \(t\to0\), using \(\lambda=1\) for the bound. The coefficient of \(\bar\lambda^2\) in \(v^2\bmod w^N\) is exactly \(t^2u^2 w^{2k}/(u^2-p^2)^2\) since \(3k\ge N\). Comparing that coefficient in (EW6) forces \(P_{N-1-2k}=0\) for every \(t\ne0\). Now the coefficient of \(|\lambda|^2\) on the left tends to zero. Indeed all terms of degree \(2k\) in \(v^2\) are killed and the degree \(k\) term is \(O(t)\). Therefore
\[
                              a_s/a=u_s/u .
\]
This holds at every center of \(a<u\), so \(a/u\) is locally constant there. Yet the support on the first coefficient \(q_0=l_0\) has radius \(\sqrt{au}\) on this region. The bound follows from the endpoint entry of the weighted matrix, and constant \(l\) attains it. Subharmonicity of \(\log\sqrt{au}\) follows by testing a varying dual scalar, as in R598. This contradicts (EW4) and the locally constant ratio.

Every nonempty parameter disk either contains points of \(a<u\), an open condition, or lies in \(a\ge u\). This completes the obstruction. The rank degeneration in (EW5) shows the use of the bounded derivative in (NM3); pointwise equations with possibly diverging coefficients would not justify the last comparison.
