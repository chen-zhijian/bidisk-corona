# R537. Ordered transport for the angular quotient

28 December 2026. Endpoint. Working proof for arbitrary angular probabilities. We use a joint delay for both axes. It forces a quantitative supply of earlier inputs with **both** indices separated, even when the set of observed output indices is chosen after the parent and the vector. There is no upper bound on the total degrees. The probability version at \(S_z=1\) uses the same measure at the two ends, up to a deletion of small mass.

## 1. Order of propagation

Use R465–467. Fix \(m,\delta\), an algebra column \(\delta\le|N|\le1\) on the closed bidisk and \((z,w)=(\zeta,\zeta t)\) with independent laws \(dm(\zeta)d\beta(t)\), where \(\beta\) is arbitrary. Put \(\mathcal K=H^2_\zeta(L^2(\beta))\), \(X=\bigoplus_{n\ge0}\zeta^n\mathcal P_n(t)\), \(Y=\mathcal K\ominus X\). As in R466 write
\[
 \mathcal L_{n,d}=t^{-d}\mathcal P_{n+2d},\qquad
 E_{n,d}=\mathcal L_{n,d}\ominus\mathcal L_{n,d-1}
                   \quad(d\ge1).
\]
We use the letter \(E\) for the subspace here. Label \(\zeta^n E_{n,d}\) by
\[
                  (i,j)=(n+d,-d)\in\Gamma
         =\{(i,j)\in\mathbb Z^2:i+j\ge0,\ j<0\}.
\]
Write \(P_A\) for orthogonal projection on the indicated sum for \(A\subset\Gamma\), also on arrays, and for any integer \(c\) put
\[
     D_c(A)=\{(u,v)\in\Gamma:\ u\le i-c,\ v\le j-c
                                 \text{ for some }(i,j)\in A\}.
\]
Thus an input in \(D_l(A)\), \(l>0\), is at least \(2l\) degrees earlier than some output, with distance index at least \(l\) larger and with \(n+d\) at least \(l\) smaller.

By R466 (ADI2), a single \(z\) or \(w\) in the compression to \(Y\) increases one of \(i,j\) by one and preserves the other. Components leaving \(Y\) into \(X\) cannot return by analytic multiplication. For \(B=zw\) the action from \(d>1\) shifts both indices by one, isometrically, since \(t\mathcal L_{n,d}=\mathcal L_{n+2,d-1}\), with the same equation on the previous level. From \(d=1\) it goes into \(X\). Also \(B^{-a}\), on outputs of nonnegative total degree after the shift, sends \(E_{n,d}\) exactly to the increment at \((n-2a,d+a)\) in degree and distance notation. This follows by reversing the interval calculation. It sends \(X\) only into distance \(\le a\) or negative total degrees.

## 2. The estimate and a coupling

Take \(y\in Y,\ H=P_Y Ny\). Suppose \(s=S_z\ge1,\ S>s,\ \gamma>1-(2/\pi)\arcsin(1/s)\); for \(s<1\) uniform inversion gives the lower bound on the whole quotient directly. Take \(a\ge0,l\ge1\) integers,
\[
 L=1+\log(1+(a+l)/(a+1)),\qquad K=C_{S,\gamma,m,\delta}L^\gamma .
\]
For **every** \(A\subset\Gamma\) with \(d>a\) on \(A\),
\[
 \boxed{\quad \|P_A y\|\le K\|P_{D_{-a}(A)}H\|
                          + S^2\|P_{D_l(A)}y\| .\quad}          \tag{OT1}
\]
Indeed apply R353 (EOC1) to \(N^{\mathsf T}\) and transpose, giving rows with
\[
    G_z N=z^a(1-u),\quad G_w N=w^a(1-v),\qquad
               u\in z^l A(\mathbb D^2),\ v\in w^l A(\mathbb D^2)
\]
with \(\|u\|,\|v\|\le S\) and the prescribed power cost. Set
\[
       U=z^{-a}G_z+u w^{-a}G_w,\qquad p=uv .
\]
Then \(UN=1-p,\ \|U\|_\infty\le K,\ B^a U\) is analytic and \(p\in B^l A(\mathbb D^2)\). Thus
\[
         P_A y=P_A U P_{D_{-a}(A)}H+P_A p P_{D_l(A)}y .        \tag{OT2}
\]
Use §1 on \(B^a U\) before shifting backwards, so that intermediate appearances of negative total degrees create no issue. These identities hold by uniform approximation of the analytic multipliers, then boundedness on second norms. In particular if \(y\) is supported on an \(A\) whose indices never differ by at least \(l\) in both increasing coordinates, the first term suffices. This includes every band \(a<d\le a+l\), with a bound independent of its position for \(l=O(a+1)\). The tested output of \(Ny\) has **padding**. Formula (OT1) does not give the same lower bound with \(H\) restricted to the original band.

For \(\|y\|=1\), set \(\mu(i,j)=\|P_{\{(i,j)\}}y\|^2,\ h=\|H\|\). For every \(\theta>0\) there is a nonnegative measure on pairs (input,output) supported on
\[
          u+l\le i,\qquad v+l\le j,\qquad -j>a ,
\]
with both marginals dominated by \(\mu\), of mass at least
\[
    \frac{\mu\{d>a\}-(1+1/\theta)K^2h^2}{(1+\theta)S^4}.        \tag{OT3}
\]
Indeed squaring (OT1) gives
\(\mu(A)\le (1+\theta)S^4\mu(D_l(A))+(1+1/\theta)K^2 h^2\).
For finite supports use the elementary bipartite flow criterion, with capacities \((1+\theta)S^4\mu\) on inputs, \(\mu\) on eligible outputs, and a dummy input of capacity equal to the error connected to all eligible outputs. Every output set has sufficient neighbor capacity by the displayed inequality, the exact cut condition for filling the outputs. Delete the dummy and scale down by \((1+\theta)S^4\). For countable supports restrict both sides to finite sets exhausting \(\Gamma\) and add to the dummy capacity the discarded input capacity. Pass to a subsequence on all entries. Tails of both marginals are bounded by those of \(\mu\), so total mass passes to the limit.

At \(s=1,\ h\to0,\ a=0\) we can retain mass \(1-o(1)\) for \(l\le\exp(h^{-P})\), for every fixed \(P>0\). Fix \(\gamma<1/P\), take \(h\to0\) first, then \(S\downarrow1,\theta\downarrow0\), or choose the slacks decreasing slowly. In particular any set meeting each chain of such ordered steps in at most \(k\) points has mass \(o(1)\) for fixed \(k\). For a set with no two comparable points its incoming and outgoing use at most the deficit for the following reason. For a downwards closed set \(D\) (including all weak predecessors), the mass transported from \(D\) to its complement is at most the deficit, since nothing enters \(D\) and either marginal misses at most the deficit. For an antichain \(A\) of the strict steps, \(D_l(A)\) is such a set disjoint from \(A\), and all mass received by \(A\) comes from there. Thus \(\mu(A)\) is at most twice the deficit. Partition by maximum length of a chain in the set ending at each point for the general assertion.

## 3. Near reality gives a different bound

At \(s=1\), for \(0<e<1\) we may require \(|\Im p|\le e\), with \(K=C_{e,\gamma}L^\gamma\), any \(\gamma>0\). Apply the polynomial in R438 §1 fixing 0 and 1 to the constructed \(p\) with \(S\) sufficiently close to one. Multiply \(U\) by the bounded divided difference at 1. The delay and both propagation assertions are unchanged.

If \(A\) has height \(\le k\) for the steps of size \(l\), still with \(d>a\), then
\[
   \boxed{\quad \|P_A y\|\le K\|P_{D_{-a}(A)}H\|
        +2 e\lceil\log_2(k+1)\rceil \|P_{A\cup D_l(A)}y\| .\quad} \tag{OT4}
\]
To check it, put \(D=A\cup D_l(A)\). Group \(D\) by the maximum number of points of \(A\) **strictly after** the given point in a chain of steps of size \(l\) starting there, including none if necessary. The labels lie in \(0,\ldots,k\). Whenever a step has output in \(A\), its input label strictly exceeds its output label. To control the reverse block as well, note that labels cannot increase along **any** step in \(D\), since every continuation from the later point is also a continuation from the earlier one. Therefore all strictly decreasing blocks of \(P_D p P_D\) agree with those of \(P_D(p-\bar p)P_D\). Here multiplication and adjoint use the ambient law. The sum of strictly decreasing blocks has norm at most \(2 e\lceil\log_2(k+1)\rceil\): pad the list of labels to a power of two, split into equal halves recursively and collect the rectangles going from the higher to the lower half at each depth. At a given depth their domains and ranges separately are orthogonal. After projecting the output to \(A\) these strictly decreasing blocks give exactly the second term of (OT2). This proves (OT4). For an antichain the same argument uses just one corner. The inequalities are also valid with zero increments for finite angular support.

## 4. Limit

For R536 the increasing distances give height one already at \(l=1\), with a better direct bound there using only the constant coefficient of the column. Long decreasing chains are possible in the thin region left by R466, e.g. at large initial degree, decreasing \(d\) by \(l\) and increasing \(n\) by \(2l\) repeatedly. An abstract probability spread uniformly over such a chain permits an almost full transport to itself, missing one atom. This is not a counterexample with a parent. A remaining issue is to distinguish the actual coefficient vectors and multiplication along a long chain. One test is to keep the direction \(n+2d\) fixed along it, where the action of \(zw\) alone is an isometry until exiting the quotient, and examine inputs in a thin band of these directions.
