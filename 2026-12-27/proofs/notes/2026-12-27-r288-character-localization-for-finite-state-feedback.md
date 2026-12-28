# R288. Character localization for finite-state feedback

27 December 2026, endpoint. Working proof. We treat the normalized tests left open in [R282 §5](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) by a localization at a character. This gives uniform division for one unrestricted scalar and boundedly many finite-state feedback entries, including arbitrary output automorphisms. The number of states is fixed. We do not prove a common partition tree as in R281 (LE2).

## 1. Families and result

Work on the bidisk. Use [R281 §§1–5 (LE1)–(LE5)](2026-12-27-r281-iterating-the-scalar-level-extension.md) and the words of [R282 §§1–2 (CR1)–(CR2)](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md). A word is a product of a bounded number of Hilbert space contractions \(T_i(q_i)\), each holomorphic in one admitted parameter on application to each fixed input. Parameters can recur and have the uniform order and family bounds in R281. Constant contractions are allowed. Assume the input and output spaces are \(\mathbb C\oplus\mathbb C^k\), with arbitrary intermediate Hilbert dimensions. Write
\[
       W=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
       U=a+b(I-d)^{-1}c .                                         \tag{FL1}
\]
Assume \(I-d\) is invertible pointwise on the open bidisk. No inverse norm bound or pole separation is assumed. The state equation \(s=(I-d)^{-1}c\) gives \(W(1,s)^t=(U,s)^t\) in block notation, hence \(|U|\le1\). States may be padded by zeros using constant isometries and projections. For \(k=0\) the output is just the scalar word coefficient. Set \(\phi_t(v)=(v-t)/(1-\bar t v)\).

**Division theorem.** Let \(F=[g,J]\) have fixed finite length \(m\) and \(\delta\le |F|\le1\) in Euclidean norm, with \(g\) arbitrary scalar. Suppose each entry of \(J\) is \(\phi_t(U)\) for any \(t\in\mathbb D\) and (FL1), allowing independent choices with the same bounds. Then \(FG=1\) with a uniformly bounded holomorphic column, depending only on \(m,\delta\), the word and parameter bounds, and an upper bound on \(k\). More generally \(J\) can be approximated in uniform Euclidean norm with error \(\epsilon_0<\delta/2\) by entries formed by boundedly many sums and products of such functions with uniformly bounded scalar coefficients. In that case include the operation bounds and \(\epsilon_0\) in the dependence. For bidisk algebra parents require the gap on the **closed bidisk**. The algebra conclusion follows by radial dilation and scalar correction as in R281 §1, with cost at most twice the holomorphic bound.

The main assertion is a stronger localization property. Use countable disjoint unions \(Y\subset Y^+\) of pairs \(X\Subset_* X'\) from R281 §2, with the stated uniform bounds on list lengths, parameters, partition constants and positive threshold gaps. The empty restrictions are allowed. A function on a union is a list of functions, one per copy. At every stage the maps from new pairs to old pairs are copies of inclusions with smaller sets mapping into the preceding **larger** domains, and likewise for larger sets. Finite lists to be preserved are bounded holomorphic on those larger domains, so can always be restricted again. A character means a nonzero multiplicative linear functional on \(H^\infty(Y)\).

Say that a bounded family \(f\) has the localization property if the following holds. For each such pair, character \(\chi\), finite list of additional bounded holomorphic functions on \(Y^+\), and \(\epsilon>0\), there are new paired unions \(Z\subset Z^+\) and a character \(\chi'\) on \(H^\infty(Z)\) preserving the values of \(f\) and the entire additional list exactly, and
\[
                     |f-\chi(f)|<\epsilon\quad\text{on } Z^+.    \tag{FL2}
\]
The prescribed functions \(f\) are defined on \(Y^+\) and may differ on every copy. The new pairs have uniform bounds for each fixed invocation, so a finite number of such operations can be composed. Constants may change at successive invocations.

**Localization theorem.** For each fixed \(k\), the family \(\phi_t(U)\) in (FL1) has (FL2), with no dependence on \(t\). The proof proceeds by induction on the state count. The parameters and words of R282 are used at the bottom of the induction. The finite-dimensional state spaces enter through scalar compressions at the other steps.

## 2. Inputs to localization

We use the following two operations. The first is [R286 §3 (NS5)](2026-12-27-r286-iterating-countable-sums-with-a-uniform-tail-at-zero.md), and the second is [006 §15, Lemma 2, (29)–(30)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex), also used in R286 (NS4).

1. A family with the absolute oscillation estimate of R282 §1 on the ambient bidisks has (FL2). Indeed form a row from \(f-\chi(f)\) and the differences of every function in the additional list from its character value. This row has no bounded solution on \(Y\). On the large cells of an oscillation tree at accuracy \(\epsilon/4\), retain the cells meeting \(|f-\chi(f)|<\epsilon/2\), with nonempty smaller cells obtained by tightening all thresholds as in (NS5). The discarded cells have a bounded reciprocal on the indicated entry. If the full row were solvable on the union of the retained smaller cells, removal of the partitions by R281 would give a bounded solution on \(Y\). Thus a character on the retained union annihilates that full row by the maximal ideal theorem, while (FL2) holds on the larger retained cells. In particular \(k=0\) follows from R282 §2, which uses the tensor powers of the original contractions with the absolutely summable coefficients of \(\phi_t\).
2. If \(a_j\in H^\infty(Y)\) have \(\sum_j |a_j|^p\le K\) pointwise for fixed \(0<p<1\) and \(|\chi(\sum_j a_j)|\ge l>0\), passage to countably many copies indexed by \(j\) gives a character extending \(\chi\) on all old functions and seeing the indexed function \((a_j)_j\) with modulus at least \(\kappa(l,K,p)>0\). Copy the larger domains with the same labels. The proof in 006 uses the entire product \(\prod_j(1-\zeta a_j)\), of norm at most \(\exp(C_pK|\zeta|^p)\). After applying \(\chi\), the logarithm derivative at zero forces a zero in a bounded disk by the half-plane Schwarz estimate. The inserted-sum identity (30) at that zero, using the first nonzero derivative in the case of multiplicity, gives the lifted character. This argument permits sums which converge pointwise without convergence in the uniform norm.

In addition we can restrict to subcollections selected by a characteristic function with character value one, since this is an idempotent. The character descends by zero extension of functions on the selected subcollection. Any bounded constant list \(b\), constant on each copy, has (FL2) by this rule. The subcollection on which \(|b-\chi(b)|\ge\epsilon\) cannot have characteristic function of value one since \(b-\chi(b)\) has a bounded reciprocal there. The same operation works for a finite number of constants. Finite sums and products of uniformly bounded families with (FL2) again have (FL2). Apply it successively at sufficiently small fixed accuracies, preserving every needed value at every step. All additional restrictions or repeated copies retain earlier pointwise bounds on the new larger domains.

For later use put \(g_h(A)=h/(h+A)\) for \(h>0\) and \(\Re A\ge0\). When \(A=1-P\) for an output of a smaller state count, \(g_h(A)\) has (FL2) by induction, even for arbitrary positive \(h\) varying from copy to copy. Indeed
\[
         r=(1+h)^{-1},\qquad
         g_h(1-P)=\frac{1+r\phi_r(P)}{1+r}.                      \tag{FL3}
\]
The two coefficients are bounded. Whenever some auxiliary expressions on the old larger domains are needed later, include them in the finite lists. We only preserve bounded expressions, never unbounded state vectors.

## 3. Two scales chosen by the character

For any nowhere zero \(A\) with \(\Re A\ge0\), on the smaller domains one has
\[
   1=\sum_{h=2^j,\ j\in\mathbb Z}
       \big(g_h(A)-g_{h/2}(A)\big),\qquad
   g_h-g_{h/2}=\frac{g_h(1-g_h)}{2-g_h}.                        \tag{FL4}
\]
The sum telescopes pointwise. Its summands are bounded by \(\min(|A|/h,h/(2|A|))\), by the formula \(hA/((h+A)(h+2A))\). Their \(3/4\) powers therefore have a uniformly bounded sum. The second operation of §2 yields a copy-dependent \(h\) such that at the new character, again denoted by \(\chi\),
\[
           |\chi(g_h(A))|\ge\kappa,\qquad
           |1-\chi(g_h(A))|\ge\kappa                             \tag{FL5}
\]
for an absolute \(0<\kappa<1/2\). This follows from (FL4), since \(\|g_h\|,\|1-g_h\|\le1\) and \(|2-\chi(g_h)|\ge1\). There is no application of a character termwise to the series.

Now suppose \(k\ge1\). On each copy rotate the external output of \(W\) by a unimodular constant \(\gamma\) so that \(\gamma t=|t|\), using \(\gamma=1\) for \(t=0\). Write \(P=\gamma U\), \(r=|t|\), so \(\phi_t(U)=\bar\gamma\phi_r(P)\). Keep this target in the finite lists. Eliminate \(k-1\) of the states, leaving a contraction
\[
       V=\begin{pmatrix}a_0&b_0\\c_0&d_0\end{pmatrix},
       \qquad P=a_0+b_0(1-d_0)^{-1}c_0 .
\]
The eliminated state subblock has no eigenvalue one, since a fixed vector for that compression would be sent by the whole state contraction to itself, with zero orthogonal component by the norm inequality. The contraction assertion follows as for (FL1), with a two-dimensional external input. The remaining \(1-d_0\) is nowhere zero by the Schur complement identity for \(I-d\). For each unit vector \(e\in\mathbb C^2\), constant on a copy, \(e^*V e\) is a transfer of \(k-1\) states. Precompose the original rotated word by the inclusion of that external line and postcompose by its projection, leaving all \(k-1\) internal coordinates unchanged. The remaining word has uniformly bounded length, irrespective of the vector. This applies also to \(d_0\).

Put
\[
          A=1-d_0,\qquad S=1-P,\qquad M=I-V .
\]
Both scalar real parts are nonnegative, and \(M\) is accretive since \(V\) is a contraction. On copies where \(S\equiv0\) the target is a constant. Split off this case by the idempotent rule of §2. On the other copies \(S\) is nowhere zero by the scalar maximum principle on the ambient bidisk.

Apply (FL4)–(FL5) to \(A\). By (FL3) and induction, localize \(g_h(A)\) at accuracy \(\kappa/2\). On the resulting larger domains,
\[
           \kappa/2\le |A|/h\le 2/\kappa                         \tag{FL6}
\]
by \(|A|/h=|1-g_h(A)|/|g_h(A)|\). Next apply (FL4)–(FL5) to \(S\), denoting the selected scale by \(\sigma\). Preserve the resulting value of \(g_\sigma(S)\) on all subsequent steps. At this stage (FL5) for \(S\) holds only at the character. We have made no localization assumption on \(P\).

## 4. Selecting an approximate state

Let \(x=c_0/A,\ y=b_0/A\). These quotients are holomorphic but need not be uniformly bounded. The two vectors \((1,x)^t\), \((0,1)^t\) put \(M\) by congruence into the form
\[
                \begin{pmatrix} S&A(\bar x-y)\\0&A\end{pmatrix}.
\]
Indeed \(M(1,x)^t=(S,0)^t\). Positivity of the Hermitian part gives
\[
                  |A|^2|\bar x-y|^2\le4\Re S\,\Re A .
\]
For the absolute constant \(\lambda=\kappa/64\), use the following normalized quantities on the larger domains from §3:
\[
       q=S/\sigma,\qquad
       u=\sqrt{\lambda h/\sigma}\, x,\qquad
       v=\sqrt{\lambda h/\sigma}\, y,\qquad B=A/(\lambda h).
\]
They are analytic on each copy. By (FL6)
\[
          |v-\bar u|^2\le\tfrac18\Re q,\qquad
          0<\kappa/(2\lambda)\le |B|\le 2/(\kappa\lambda).        \tag{FL7}
\]
Only \(B\) and its reciprocal are known bounded at this point.

For a fixed \(\alpha\in\mathbb C\) put
\[
       D_\alpha=1+q+(u-\alpha)(v-\bar\alpha),\qquad
       H_\alpha=D_\alpha^{-2}.
\]
Writing \(X=u-\alpha,\ Y=v-\bar\alpha\), (FL7) gives
\[
 \begin{split}
    \Re D_\alpha&\ge 1+\tfrac12\Re q+\tfrac12|X|^2,\\
    |X|^2+|Y|^2+|q|&\le C |D_\alpha| .                           \tag{FL8}
 \end{split}
\]
For the first line use \(\Re(XY)\ge |X|^2/2-|Y-\bar X|^2/2\). For the second bound \(|Y|^2\) by \(2|X|^2+2|v-\bar u|^2\), then use \(q=D_\alpha-1-XY\). In particular \(H_\alpha\) is bounded and holomorphic in the bidisk variables, with
\[
             |H_\alpha|\le C (1+|u-\alpha|^2)^{-2}.
\]

Here is the integral that detects a relevant index, using ordinary planar area. Pointwise on every larger domain,
\[
         \frac1\pi\int_{\mathbb C} H_\alpha\,dA(\alpha)
                    =\frac1{1+q}=g_\sigma(S).                    \tag{FL9}
\]
To see this use \(D^{-2}=\int_0^\infty s e^{-sD}\,ds\), justified in the double integral by (FL8), which gives an integrable bound after integration in \(\alpha\) and then \(s\). For fixed \(s>0\),
\[
      \int_{\mathbb C}
          e^{-s(u-\alpha)(v-\bar\alpha)}\,dA(\alpha)=\pi/s .
\]
This follows by translating \(\alpha=u+\beta\), leaving the Gaussian \(e^{-s|\beta|^2}\) times \(e^{s\beta(v-\bar u)}\). The latter has angular mean one at every radius and the product is absolutely integrable. The \(s\)-integral now gives (FL9).

For a mesh \(0<\eta\le1\) put \(\mathcal L_\eta=\eta(\mathbb Z+i\mathbb Z)\). We have the **uniform** bounds
\[
 \left|\,\frac{\eta^2}{\pi}\sum_{\alpha\in\mathcal L_\eta}H_\alpha
                  -g_\sigma(S)\,\right|\le C\eta,\qquad
       \sum_{\alpha\in\mathcal L_\eta}|H_\alpha|^{3/4}
                           \le C\eta^{-2}.                       \tag{FL10}
\]
In fact the real planar gradient in \(\alpha\) has norm bounded by \(C(|X|+|Y|)|D_\alpha|^{-3}\le C(1+|u-\alpha|^2)^{-5/2}\) by (FL8). On any square of side \(\eta\le1\) the latter weight is comparable to its central value. Integrating the error between values at the center and across each square gives the first bound by integrability on the plane. The second follows by the same comparison for \((1+|u-\alpha|^2)^{-3/2}\).

Choose a fixed \(\eta\) with \(C\eta\le\kappa/2\) in (FL10). Then the character of the weighted sum has modulus at least \(\kappa/2\), by (FL5) for \(S\) and the norm bound for the error. Use the second operation of §2 on that sum to select a new copy-dependent \(\alpha\) with
\[
                         |\chi(H_\alpha)|\ge\kappa_1>0,           \tag{FL11}
\]
where the character is again the lifted one. Here \(\kappa_1\) is absolute after the fixed choice of \(\eta\). This selection uses a bound on the entire sum at each point and the lifting lemma. It requires no a priori bound on the equilibrium \(x\), and no exchange of the character with an integral or an infinite sum.

## 5. Three scalar tests recover the normalized output

Use the selected \(\alpha\) and the three values \(\beta=\alpha,\alpha+1,\alpha+i\). Define
\[
  e_\beta=\begin{pmatrix}1\\\sqrt{\sigma/(\lambda h)}\,\beta\end{pmatrix},
  \quad m_\beta=\sigma^{-1}e_\beta^*M e_\beta,\qquad
  R_\beta=(1+m_\beta)^{-1}.
\]
The vectors can be arbitrarily large but are constant on each copy. With \(\widehat e_\beta=e_\beta/\|e_\beta\|\),
\[
       R_\beta=g_{\sigma/\|e_\beta\|^2}
                       (1-\widehat e_\beta^* V\widehat e_\beta) . \tag{FL12}
\]
Thus these are bounded functions with (FL2) by the induction hypothesis and (FL3). Direct expansion gives
\[
        m_\beta=q+B(u-\beta)(v-\bar\beta).                        \tag{FL13}
\]
In particular \(|m_\beta|\le C_\kappa |D_\alpha|\) throughout the current larger domains by (FL7)–(FL8). Consequently \(H_\alpha/R_\beta=H_\alpha(1+m_\beta)\) is bounded there in norm by an absolute constant. Multiplying before applying the character, (FL11) implies
\[
                        |\chi(R_\beta)|\ge \kappa_2>0             \tag{FL14}
\]
for all three values, uniformly. No unbounded \(m_\beta\) was evaluated by the character.

Localize all three \(R_\beta\) and \(g_h(A)\) to an arbitrarily small fixed accuracy \(\xi>0\) by induction, preserving these four values, \(g_\sigma(S)\), the original target and all prescribed extra data. Take \(\xi<\min(\kappa_2,\kappa)/2\). Now \(m_\beta=R_\beta^{-1}-1\), \(B=(g_h(A)^{-1}-1)/\lambda\) and \(B^{-1}\) are bounded on the resulting larger domains, with uniform bounds. In the notation \(X=u-\alpha,\ Y=v-\bar\alpha\), we have
\[
  \frac{m_{\alpha+1}-m_\alpha}{B}=1-X-Y,\qquad
  \frac{m_{\alpha+i}-m_\alpha}{B}=1+iX-iY,\qquad
  q=m_\alpha-BXY .                                                \tag{FL15}
\]
The first two equations uniquely recover \(X,Y\). They involve only their differences from the selected center, so the size of \(\alpha\) has disappeared. Hence \(q\) is bounded on the new larger domains. Further, it is within \(C\xi\) of its value \(q_*\) at the new character there, meaning the character on the corresponding smaller union. Indeed (FL15) expresses it using only the four localized bounded functions by a fixed number of arithmetic operations, with all denominators bounded below both pointwise and at the character by (FL5), (FL14) and the restrictions. The error estimate follows by telescoping products and reciprocals. Its constants are absolute.

By the preserved (FL5) for \(S\), since \(g_\sigma(S)=(1+q)^{-1}\), we have
\[
              \kappa\le |q_*|\le1/\kappa,\qquad \Re q_*\ge0 .
\]
The real part assertion follows from \(\Re q\ge0\), since \(q-z\) has bounded inverse for every \(\Re z<0\). Reduce \(\xi\) so \(C\xi\le\kappa/2\). Pointwise \(|q|\ge\kappa/2\), which also gives \(\sigma\le4/\kappa\) on all remaining nonempty copies by \(|S|\le2\). The last operation recovers the desired output. On the segment from \(q_*\) to \(q\), \(|z|\ge\kappa/2\), \(\Re z\ge0\), and
\[
     \left|\frac{d}{dz}\phi_r(1-\sigma z)\right|
       =\frac{\sigma(1-r^2)}{|1-r+r\sigma z|^2}\le C_\kappa .
\]
For \(r\le1/2\) use the upper bound on \(\sigma\). For \(r>1/2\) use the denominator bound \((1-r)^2+r^2\sigma^2|z|^2\). Thus \(\phi_t(U)=\bar\gamma\phi_r(1-\sigma q)\) is within \(C'_\kappa\xi\) of a bounded constant per copy, \(\bar\gamma\phi_r(1-\sigma q_*)\). Apply the constant-list rule of §2 to the latter at accuracy \(\epsilon/3\). Its character value differs from that of the target by at most \(C'_\kappa\xi\). Taking \(\xi\) small enough gives (FL2), preserving the original target value exactly. This proves the induction.

## 6. Division and scope

Suppose the division bounds of §1 fail. The case \(m=1\) is immediate by the scalar gap, so assume \(m\ge2\). Use a sequence with no uniform inverse on the disjoint union of bidisks. A character annihilates the entries of \(F\). For an approximant \(J_0\) as in §1 let \(v=\chi(J_0)\). The error gives \(\|v\|\le\epsilon_0\), by testing scalar pairings against unit vectors and using \(\chi(J)=0\). By the localization theorem and §2 each entry of \(J_0\) can be localized while preserving the values of \(F,J_0\). Perform these finitely many operations, with accuracy \(\tau/\sqrt{m-1}\) per entry, \(0<\tau<\delta-2\epsilon_0\). On the final larger domains
\[
                          |J|\le 2\epsilon_0+\tau<\delta .
\]
It follows that \(g\) has a bounded reciprocal on the smaller union, contradicting its preserved character value zero. This establishes the claimed uniform inverse. For the algebra statement the row is continuous on the closed bidisk, so for each individual row dilating its bounded holomorphic column sufficiently close to radius one gives a pairing within \(1/2\) of one uniformly on the closed bidisk. Division by this pairing gives the algebra bound. The radial choice need not be common to the rows.

In particular two feedback states are permitted without a basis assumption or scale comparison. The three tests in (FL12) are chosen **after** (FL11) on the index extension of the current character. They need not work at points which were discarded. The proof therefore does not promote the feedback output to a parameter satisfying R281 (LE2), which would permit a further arbitrary disk function and its partition. The inverse conclusion allows arbitrary fixed state counts with constants depending on the count. A realization of a general bidisk Schur function with growing state dimension does not give this hypothesis. A next test is whether the selection in §4 can be performed for a block of states with losses controlled by a summable size bound rather than by their number. No unrestricted estimate in P01 (3), strict endpoint or full inverse theorem is claimed.
