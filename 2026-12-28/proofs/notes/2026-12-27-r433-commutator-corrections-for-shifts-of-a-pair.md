# R433. Commutator corrections for shifts of a pair

27 December 2026. Endpoint. Conditional working proof. For a selected failing sequence of pairs, the cost of a right inverse stays at most \(1+o(1)\) for arbitrary operator shifts of size \(o(\sqrt M)\) commuting with both entries. The trace primitive absorbs the leading commutator, and a second trace identity bounds the terminal error. No conclusion about the existence of a failing sequence follows.

## 1. Statement

Use [R199 §1 (SAP1)](2026-12-26-stability-under-analytic-row-perturbations.md) for \(m=2\). Thus \(A=A(\mathbb D^2)\), \(\delta-o(1)\le|F|\le1\) on the closed bidisk, \(M\to\infty\) is the infimal algebra inverse norm, \(\lambda=1/M,\ H=F/\lambda\) and \(q=(1+\log M)(1+\log(1+\log M))^2\). Fix any \(Hg=1,\ \|g\|_\infty\le2\). Let \(\pi\) be a unital completely contractive representation of \(A\) on a Hilbert space and \(A_1,A_2\) bounded operators with
\[
 [A_i,\pi(H_k)]=0\quad(1\le i,k\le2),\qquad
 L=\pi(H)-(A_1,A_2),\quad K=[A_1,A_2],\quad t=\lambda\|K\|.
\]
No other commutations are required. Fix \(0<\eta<1\). Uniformly for
\[
 1\le r\le M^{1-\eta},\qquad \|(A_1,A_2)\|\le r,\qquad
 t\le c_{\eta,\delta}\log M/\log\log M ,
\]
with sufficiently small positive \(c_{\eta,\delta}\), there is a right inverse \(Y\) of \(L\) with
\[
 \boxed{\ \|Y\|\le(1+o(1))\|g\|_\infty
                 \frac{\exp(a t)-1}{a t},\qquad
     a=\|g^{\mathsf T}J F^*/|F|^2\|_\infty,\qquad
     J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\ }                 \tag{CC1}
\]
The quotient at zero is one. For \(t=o(1)\) we get \(\|Y-\pi(g)\|=o(1)\). In particular \(a\le4/\delta\) eventually and \(t\le2r^2/M\). Taking \(\eta=1/3\) gives a bounded cost for every \(r=O(\sqrt M)\), and the claimed upper bound at \(o(\sqrt M)\) by prescribing a near-minimal \(g\). These estimates concern right inverses in operators.

## 2. Trace identities for the prescribed inverse

Use [A045 (2), (7)–(11), (14)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex) without subtracting a center or dividing by a distance. Here are the details to track constants. By (SAP1) and the determinant quotient lift in A045 (2), there is a holomorphic algebra column \(G(x)\) for \(|x|_\infty<c/q\) with
\[
   (F+x)G(x)=\lambda,\qquad G(0)=g,\qquad \|G(x)\|_\infty\le C.
\]
Indeed in that construction choose \(g/\lambda\) as the inverse at zero, use inverse norms at most \(3M\) on the larger polydisk and multiply the final column by \(\lambda\). Shrink \(c\) by a fixed factor. Write \(U(x)=G(x)^{\mathsf T}J,\ U=U(0),\ h=UF^*/|F|^2,\ R=U-hF\). Then \(\|R\|_\infty\le C\lambda,\ |hF|\le|g|\) by orthogonal projection and \(F\wedge U=\lambda\). Put
\[
 N_{i\bullet}=\partial_i U(0),\quad T=\tfrac12\operatorname{tr}N,\quad
 B=TI-N,\quad D=TI+B,\quad u=h-T .
\]
The first derivatives of \((F+x)\wedge U(x)=\lambda\) give \(U=FD\). The second derivatives express \(2N_{12},-2N_{21},N_{22}-N_{11}\) as \(-F\wedge\partial_{ij}U(0)\) for \(ij=11,22,12\), respectively. Thus \(T,B,D,u\) are \(O(q)\), and every entry of \(B\) has an algebra lift through \(F\) of norm \(O(q^2)\).

For \(\Lambda=C_\delta q\) sufficiently large and \(n\ge1\), there are algebra columns \(X_n,Z_n\) with norms \(\le\Lambda^{n+3}\), both zero at \(n=1\), satisfying in closed bidisk sup norm
\[
 \begin{split}
 h^n-nhT^{n-1}+(n-1)T^n&=F X_n+O(\lambda\Lambda^{n+3}),\\
 T^n-nh^{n-1}T+(n-1)h^n&=F Z_n+O(\lambda\Lambda^{n+3}).
 \end{split}                                                       \tag{CC2}
\]
Indeed \(FB=uF+R,\ B^2=P I\) with \(P=F C_1,\ \|C_1\|\le C q^3\) by trace zero and the entry lifts. Thus \((P-u^2)F=uR+RB\), giving \(P-u^2=O(\lambda q)\). Telescoping yields \(u^k=FB^{k-2}C_1+O(\lambda(Cq)^{k+1})\) for \(k\ge2\) and \(h^l F=FD^l+O(\lambda(Cq)^l)\) for \(l\ge1\). Expand \((T+u)^n\) and \((h-u)^n\), respectively, using these replacements on all terms with \(k\ge2\) powers of \(u\). Binomial sums and the uniform bound on \(h\) are absorbed by increasing \(C_\delta\).

## 3. A symmetrized substitution with one leading defect

For \(j\ge0\) set
\[
 c_j=\frac{-jT^{j+1}+FX_{j+1}}{j+1},\qquad
 P_j(z)=T^jG(-\lambda z)+c_j J(F-\lambda z)^{\mathsf T}.
\]
Then \((H-z)P_j(z)=T^j\). The first line of (CC2) and \(P_j(0)^{\mathsf T}J=T^j U+c_j F\) give
\[
 \|P_j(0)\|\le\|g\|_\infty a^j/(j+1)+C\lambda\Lambda^{j+5},
 \qquad P_0(0)=g .                                               \tag{CC3}
\]
The matrix \(V\) of linear coefficient columns equals
\(-\lambda(T^j D+c_j I)J\), since \(JN^{\mathsf T}=DJ\). Its norm is \(O(\lambda\Lambda^{j+5})\). Each coefficient \(P_{j,\alpha}\) of degree \(n\ge2\) has norm \(\le C\Lambda^j(\lambda\Lambda)^n\) by Cauchy.

Let \(S_\alpha\) average all words in the operators with multiplicities \(\alpha\). For every \(W\) commuting with both \(\pi(H_i)\) form the column
\[
       Q_j(W)=\sum_\alpha S_\alpha W\pi(P_{j,\alpha}).
\]
Operator factors act diagonally on columns. Order matters here. The sum converges absolutely since \(r\lambda\Lambda=o(1)\), and differs from \(W\pi(P_j(0))\) by at most \(C\|W\|r\lambda\Lambda^{j+5}\). The commutative coefficient identity gives
\[
 LQ_j(W)=W\pi(T^j)-
 \sum_{\alpha,k}(A_kS_\alpha-S_{\alpha+e_k})W\pi((P_{j,\alpha})_k).
\]
At degree \(n\ge1\) the difference of words has norm at most \(n r^{n-1}\|K\|\), by inserting the leading letter into a uniformly random position of a uniformly random word and swapping adjacent letters. Hence degrees \(n\ge2\) together cost at most \(C\|W\| t r\lambda\Lambda^{j+5}\) by summing \(2(n+1)\) terms per degree. Degree zero vanishes. The signed degree one term is
\[
 \tfrac12 K W\pi(V_{21}-V_{12})
 =\lambda K W\pi(T^{j+1}+c_j)
 =\frac{\lambda K W}{j+1}\pi(T^{j+1}+F X_{j+1}),
\]
using \(\operatorname{tr}B=0\). Subtract \(\lambda^2 K W\pi(X_{j+1})/(j+1)\) from \(Q_j(W)\) to obtain \(\widetilde Q_j(W)\). This cancels the \(FX_{j+1}\) term and gives
\[
 \begin{split}
 L\widetilde Q_j(W)
 &=W\pi(T^j)+\lambda K W\pi(T^{j+1})/(j+1)
     +O(\|W\|t r\lambda\Lambda^{j+5}),\\
 \|\widetilde Q_j(W)-W\pi(P_j(0))\|
 &\le C\|W\|(1+t) r\lambda\Lambda^{j+5}.
 \end{split}                                                       \tag{CC4}
\]
In particular the new letters multiply on the left of \(W\), which need not commute with either letter.

## 4. Closing the recurrence

Take \(d=\lfloor\eta\log M/(4\log\Lambda)\rfloor\), \(W_j=(-\lambda K)^j/j!\). Each \(W_j\) commutes with the two required entries, and \(\|W_j\|\le t^j/j!\). Use
\[
   Y_*=\sum_{j=0}^{d-1}\widetilde Q_j(W_j)+\lambda W_d\pi(Z_d).
\]
The first line of (CC4) telescopes, and the last column removes the large divisible part of \(T^d\). In fact
\[
 LY_*=I-W_d\pi(T^d-FZ_d)+O((1+t)e^t r\lambda\Lambda^{d+6}).
\]
The second line of (CC2) bounds \(\|T^d-FZ_d\|\) by \(q C_\delta'{}^d+C\lambda\Lambda^{d+3}\), for a constant \(C_\delta'\ge1\). Only the analytic difference is passed through \(\pi\). For small enough \(c_{\eta,\delta}\) we have \(e C_\delta' t/d\le1/2\) eventually, so this contribution is at most \(q2^{-d}+C e^t\lambda\Lambda^{d+3}=o(1)\). All the displayed accumulated errors are \(o(1)\) because \(\Lambda^{d+6}\le M^{\eta/4+o(1)}\), \(r\lambda\le M^{-\eta}\) and \((1+t)e^t=M^{o(1)}\).

By (CC3) and (CC4) the norm of \(Y_*\) is at most \(\|g\|_\infty\sum_{j\ge0}(a t)^j/(j+1)!+o(1)\). Removing the initial term bounds its distance to \(\pi(g)\) by the corresponding sum from \(j=1\) plus \(o(1)\). Right multiplication by \((LY_*)^{-1}\) proves (CC1) since \(\|g\|_\infty\ge1\). For \(t=o(1)\) this last adjustment costs \(o(1)\) in norm.

The proof uses the trace-zero identity for pairs. It gives no sharpness claim for commutator growth and does not supply uniform inverses of the original \(F\).
