# R571. The singular inner quotient and a Laurent graph norm

28 December 2026. Endpoint. Working proof. We identify the exact worst cost in a family suggested by R570 and compute the limiting norm of finite Laurent tests. This uses the quotient by a scalar inner multiple of a variable subspace. R451 uses different data and hypotheses.

## 1. Invariant subspaces of a fixed type

Let \(F\) be any row as in R570 and \(M_F\) its algebra inverse cost. Use \(H^2=H^2(\mathbb T^2,m_2)\), \(P_+\) the orthogonal projection onto it, \(P_-=I-P_+\). Fix a real trigonometric polynomial \(0<q<C\), \(N>\deg q\) in both coordinates, \(P=(zw)^N\), and write
\[
 G_b=\exp(-bP/(1-P)),\quad
 \theta=\exp(-\tfrac C2(1+P)/(1-P)),\quad
 \mathcal K=G_q H^2\ominus\theta H^2.
\]
Here \(b=q,C-q\); \(|G_b|^2=e^b\) and \(G_q G_{C-q}=e^{C/2}\theta\) by R570 (DL5)–(DL6). Both ranges in the difference are closed invariant subspaces, nested in the stated order by the product identity. Write \(T_u\) for compression of analytic multiplication to \(\mathcal K\). This represents the quotient, hence is multiplicative and completely contractive. The coordinate compressions \(Z,W\) are invertible, since
\[
 T_z^{-1}=T_{\bar z(1-e^{C/2}\theta)},\qquad
 T_w^{-1}=T_{\bar w(1-e^{C/2}\theta)} .
\]
The displayed symbols are analytic by their delays. In the ambient \(H^2\ominus\theta H^2\), \(\mathcal K\) is also the range of \(T_{G_q}\) and the kernel of \(T_{G_{C-q}}\) for the ambient compressions. For the kernel, \(G_{C-q}x=\theta y\) implies \(x=e^{-C/2}G_q y\).

The reciprocal lower norm \(L(q,C,N)=(\inf_{\|x\|=1,x\in\mathcal K}\|T_F^*x\|)^{-1}\) satisfies
\[
                 M_F=\sup_{q,C,N} L(q,C,N).                     \tag{SQ1}
\]
One may require \(N\) arbitrarily large after \(F,q,C\). The upper bound follows by compressing algebra inverses. For the reverse, first work on \(X=G_q H^2\) with multiplication \(R_F\). The vector \(x=G_q/\|G_q\|_2\) has
\[
 \|R_F^*x\|=\sup_{J\in A^m,\ \|J\|_{2,\rho}\le1}
                      |\int FJ\rho\,dm_2|,\quad
                    \rho=e^q/\int e^qdm_2.
\]
This follows by the unitary from the weighted analytic closure. Choose \(q\) by approximating the log of a strictly positive Poisson smoothing of the R099 law and adding a constant. R570 §3 gives a bound \(\lambda_F+\epsilon\), \(\lambda_F=1/M_F\), after making the smoothing and relative uniform approximation sufficiently close. Indeed a uniform density ratio within \(\kappa\) of 1 costs at most \((\lambda_F+\epsilon/2+\kappa)/\sqrt{1-\kappa}\) by Cauchy–Schwarz. The bound is independent of \(N,C\).

Let \(y=P_{\theta H^2}x\). For fixed \(q,C\), as \(N\to\infty\),
\[
 \|y\|\longrightarrow
         e^{-C/2}\|P_+e^q\|_2/\|e^{q/2}\|_2 .                    \tag{SQ2}
\]
Indeed \(\bar\theta G_q=e^{-C/2} e^q\overline{G_{C-q}}\) on the torus. For every fixed \(v\in L^2\), \(P_+(v\overline{G_{C-q}})\to P_+v\) by the delay in \(G_{C-q}-1\), first for polynomials and then by its uniform bound for fixed \(C\). Now take \(C\) large and then \(N\) large. Since \(\mathcal K\) is coinvariant in \(X\), \(x-y\) has compressed row adjoint norm at most \(\lambda_F+\epsilon+\|y\|\), and norm tending to 1 in this order of choices. This proves (SQ1). In the smaller scalar submodule \(\theta H^2\) alone the ordinary Haar lower bound holds by unitary equivalence.

## 2. Laurent tests and their limiting metric

For each fixed Laurent polynomial \(v\), put \(v_\pm=P_\pm v\). For sufficiently large \(N\), \(v-e^{C/2}\theta v_-\) is analytic. It acts as \(v(Z,W)\) in the quotient by multiplying through by a common positive delay and using invertibility. Set
\[
              X_v=P_{\mathcal K}G_q(v-e^{C/2}\theta v_-).
\]
For \(\tau=e^{q-C}\in(0,1)\),
\[
 \boxed{\ \lim_{N\to\infty} e^{-C}\|X_v\|^2
 =\int\tau(1-\tau)|v|^2dm_2+\|P_-((1-\tau)v)\|_2^2 .\ }         \tag{SQ3}
\]
To check projection, multiplication by \(\bar\theta\) identifies the orthogonal complement of \(\theta H^2\) inside the ambient boundary \(L^2\) with the negative space \(P_-L^2\). Thus the norm before squaring equals
\[
       \|P_-(\bar\theta G_q v)-e^{C/2} v_-\|_2,
\]
because \(P_-(G_qv_-)=v_-\) for \(N\) large. The squared norm of the first term is
\(\int e^q|v|^2-\|P_+(\bar\theta G_q v)\|_2^2\); the projection converges to \(e^{-C/2}P_+(e^q v)\) as in (SQ2). The cross term uses weak convergence \(\bar\theta G_q v\rightharpoonup e^{-C/2}e^q v\) by the same delay. Thus the scaled limit is
\[
  \int\tau|v|^2-\|P_+(\tau v)\|_2^2
       -2\Re\langle\tau v,v_-\rangle+\|v_-\|_2^2,
\]
equal to (SQ3). In particular \(v=1\) reproduces (SQ2). Polarization gives all fixed finite Gram matrices, and for an analytic polynomial \(f\) the exact action is \(T_f X_v=X_{fv}\).

## 3. An independent test of the resulting metric

Write \(u=(1-\tau)v,\ \beta=\tau/(1-\tau)\). The completion for the right side of (SQ3) becomes all \(L^2\) with norm
\[
                \|u\|_\beta^2=\int\beta|u|^2+\|P_-u\|_2^2.        \tag{SQ4}
\]
Here the subscript denotes the **sum** norm. Analytic multiplication preserves the analytic space and acts by contraction on its ordinary quotient for a Schur multiplier. Therefore its norm in (SQ4) is at most its supremum, also for matrices. The supremum over positive continuous \(\beta\) of the reciprocal lower norms of the row adjoints for (SQ4) is again \(M_F\). To see this directly suppose all these costs are below \(K\). For every positive continuous probability density \(\rho\) take \(\beta=t\rho\) and target 1. There are exact measurable solutions \(FY_t=1\) with
\[
                  \int\rho|Y_t|^2+t^{-1}\|P_-Y_t\|_2^2\le K^2
\]
by the Hilbert space minimum norm formula. As \(t\downarrow0\) take a weak limit to obtain an analytic solution of weighted cost at most \(K\). Apply the same smoothed R099 bound as in §1, valid on the analytic closure, to conclude \(M_F\le K\). The other direction follows by multiplication by inverses. Restricting \(\beta\) to the form in (SQ3) has the same supremum by uniform approximation of \(\log(\beta/(1+\beta))\) and addition of \(C\) to define \(q\). Strict positivity is retained at each fixed approximation.

This last argument avoids a possible incorrect inference from Gram convergence. Motion of adjoints out of the span of fixed Laurent tests is not controlled by (SQ3) alone. For the next test, the positive weight and the cost of the negative projection suggest testing characteristic functions in place of arbitrary weights. The latter passage requires control of moving columns, even at fixed \(F\).
