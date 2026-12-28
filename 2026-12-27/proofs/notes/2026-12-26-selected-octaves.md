# Dispersion on arbitrary lists of frequency bands

26 December 2026. This note gives a quantitative consequence of the
norming construction of [Hankel cuts](2026-12-26-hankel-cuts.md).
The estimates in Section 1 are abstract and have sharp dependence
on the number of selected bands. Section 2 uses the corona data and
keeps the tolerances and the power budgets separate.

## 1. A cut identity and a logarithmic bound

Let \(U,V\) be isometries, possibly on different Hilbert spaces, and
let \(D\) be a bounded operator with \(D U=V^* D\). Put
\(P_n=I-U^nU^{*n},\ Q_n=I-V^nV^{*n}\), \(n\ge0\).
Exactly, for all \(n\ge1\),
\[
 \begin{aligned}
 \|(I-Q_n)D P_n\|&=\|D(P_{2n}-P_n)\|,\\
 \|Q_n D(I-P_n)\|&=\|(Q_{2n}-Q_n)D\|,\\
 a_n:=\|Q_n D-D P_n\|
   &=\max\{\|D(P_{2n}-P_n)\|,\ \|(Q_{2n}-Q_n)D\|\}.
 \end{aligned}                                                    \tag{SC1}
\]
Indeed \(V^{*n}D P_n=D U^n P_n\), and \(U^n P_n\) maps the low
subspace isometrically onto the indicated difference. Apply the
adjoint identity for the other side. The crossing blocks have
orthogonal inputs and outputs. Write \(a=\sup_n a_n\).

Let \(I_1,\ldots,I_q\) be nonempty disjoint finite intervals of
nonnegative integers in increasing order. Write \(P_I=P_v-P_u\)
for \(I=[u,v)\), and similarly \(Q_I\). Put \(P_E=\sum P_{I_i}\),
\(Q_E=\sum Q_{I_i}\). Then
\[
 \boxed{\qquad
    \|D P_E\|\le \max_i\|D P_{I_i}\|+
                        a\lceil\log_2 q\rceil .\qquad}             \tag{SC2}
\]
The analogue holds for \(\|Q_E D\|\). To prove this, split the list
into two nearly equal parts at any integer cut between them. On
the two-by-two array of the selected input and **all** output split
at that cut, the off-diagonal part has norm at most \(a\) by (SC1).
The diagonal parts have orthogonal inputs and outputs. Repeat inside
the two intervals of the output, using the corresponding compressed
crossing estimates. At most \(\lceil\log_2 q\rceil\) levels are
needed, and each last block is a compression of one column restriction.
This proof permits arbitrary gaps and includes any unitary part of
the output on the last side of every cut.

In particular for any \(q\) selected dyadic octaves
\([2^j,2^{j+1})\), \(j\ge0\), the bound is
\(a(1+\lceil\log_2 q\rceil)\). If \(\{0\}\) is included as a
separate interval use \(\max(a,\|D P_1\|)\) for the first term.
For a unit \(x\) with \(\|D\|=1,\ \|D x\|^2\ge1-\rho^2\), and
\(y=D x\), we obtain
\[
   \|P_E x\|\le\rho+\|D P_E\|,\qquad \|Q_E y\|\le \|Q_E D\|.       \tag{SC3}
\]
In fact \(\|x-D^*D x\|\le\rho\) by positivity. In particular if
\(\|P_E x\|\ge b>\rho+2a\) for a union of \(q\) octaves and \(a>0\),
then \(q\ge 2^{(b-\rho)/a-2}\). At \(a=0\) every such finite union
carries at most \(\rho^2\) of the squared input norm.

The logarithm in (SC2) is necessary even for Hankel matrices:
in (H6) the \(k=0\) block has norm one on an input supported on
the \(d\) octaves starting at \(2^j\), while \(a=O(1/\log d)\).
Consequently one cannot replace \(\log q\) by \(o(\log q)\) with
absolute constants. The script
[verify_hankel_cuts_20261226.py](../../tmp/pdfs/verify_hankel_cuts_20261226.py)
checks the shifted matrix identity and the norming eigenvector at
\(3\le d\le5\). It also enumerates all offsets and all relevant
integer cuts for \(3\le d\le7\), with discrepancies in (SC1)
below \(4\cdot10^{-16}\) in these tests. The proof above does not
depend on the numerics.

## 2. A consequence with the power costs retained

Use the notation of (H1)–(H2), and normalize \(D\) by its norm.
Write \(\lambda'=1/(K(F)\|D_{\rm old}\|)\), so for algebra columns
\(G\), \(\|D U_{F G}\|\le\lambda'\|G\|_\infty\). Indeed
\(g F G-\lambda G\) is in the kernel and its products with the
analytic space remain there. This bound also holds for \(C_{F G}D\).
For a positive ratio bound \(r\ge1\) and \(\epsilon>0\), denote by
\(B_\epsilon(r)\) a common column budget in (11) for \(p=z,w\),
\(n<D_0\), \(D_0/(n+1)\le r\), and \(\|H\|_\infty\le s+\epsilon\).
Here \(s=S_z\), and the power \(D_0\) is unrelated to the operator
\(D\). For each fixed \(\epsilon\), the budget can be taken
\(C_\epsilon(1+\log(1+r))^\gamma\) as in (11). Put
\[
 t=\max(1,s+\epsilon),\qquad
 \alpha_\epsilon(r)=
        \sqrt{1-(1-\lambda'B_\epsilon(r))_+^2/t^2}.
\]
For \(I=[n,D_0)\) with this ratio bound,
\[
        \max\{\|D P_I\|,\ \|Q_I D\|\}\le\alpha_\epsilon(r).
                                                                   \tag{SC4}
\]
Indeed put \(u=D^*v\) or \(u=Dv\) on the respective sides for a
unit vector \(v\), and \(T=U^*\) or \(V^*\), respectively. Acting
by (11) gives \(\|T^n u\|\le t\|T^{D_0}u\|+
\lambda' B_\epsilon(r)\). Subtract the square of the lower bound
for the second norm from the square of the first one. The difference
is largest at first norm one, since \(t\ge1\).
The argument includes \(n=0\).

Thus for any union of \(q\) such intervals,
\[
 \begin{aligned}
 \|P_E x\|&\le\rho+\alpha_\epsilon(r)+
                              \alpha_{\epsilon'}(2)\lceil\log_2 q\rceil,\\
 \|Q_E y\|&\le\alpha_\epsilon(r)+
                              \alpha_{\epsilon'}(2)\lceil\log_2 q\rceil .
 \end{aligned}                                                     \tag{SC5}
\]
The tolerances in the two terms are independent. Under failure and
\(s\le1\), one may take \(x=1\) in (H1), \(\rho=o(1)\), and
\(\epsilon,\epsilon'\downarrow0\) slowly, first fixing \(r\).
It is also valid for \(r\) varying so long as
\(\lambda'B_\epsilon(r)\to0\). For instance (11) at the endpoint
allows \(\log(1+r)\le K(F)^A\) for any fixed \(A>0\), by first
taking a fixed positive \(\gamma<1/A\) and then a slow diagonal
in \(\epsilon\). In this regime any fixed positive fraction of
the squared norm requires exponentially many selected intervals
in the reciprocal of the actual crossing bound \(a\), by (SC2)–(SC4).
The same estimate holds for a sequence of disk automorphisms of
either coordinate by precomposition in (11).

These statements estimate all moving lists simultaneously, but lose
a logarithm when the number of intervals is unrestricted. They do
not give \(s<1\). Example (H6) has no claimed scalar bidisk realization.
