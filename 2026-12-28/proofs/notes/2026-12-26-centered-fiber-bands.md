# Centering the negative frequencies on a moving root fiber

26 December 2026, approximation and endpoint tracks. Part I of
the exact division argument with smoothing and Haar background.
We use the notation of [exact porous division](2026-12-26-exact-porous-division.md)
(XP), including a bidisk algebra row \(F\) of length \(m\) with
\(\delta\le |F|\le1\) on the closed bidisk,
\(D=\iota_F\), an arbitrary nonconstant inner \(\varphi(z)\), and
\(w_x=\xi x^{1/d},\ \xi^d=\varphi(z)\), with uniform roots.
Use the \(w_x^r,\ 0\le r<d\) basis, so fiber norms \(|\cdot|_x\)
refer to the fixed Hilbert space of \(d\) copies of \(L^2_z\).
Write \(P_J\) for the projections onto \(\varphi\)-slots \(n\in J\)
in this space. Angular polynomials and changes of angle are taken
in the same basis, which is important at the cut. For \(h\) as
in (XP1), the estimates below use only
\(\sum_{r<d}\|h_r\|_{H^2_z}^2\le 1\). Initially take polynomial
\(h_r\). All constants are independent of \(d,\varphi\) and
the coefficients of \(h\).

## 1. A single product solution and its centering

Use the bounded fields of [036, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex),
with \(F H_z=F H_w=1,\ H_w-H_z=D B\), where \(H_z\) is analytic
in \(z\), \(H_w\) is analytic in \(w\), and \(B\) has no Fourier
coefficient strictly negative in both variables. Then
\[
 R=P^w_{<0}(Bh),\qquad V=H_z h+D R=H_w h-D P^w_{\ge0}(Bh)
             \in H^2(\mathbb D^2)^m,\qquad FV=h.                 \tag{CB1}
\]
The negative \(w\) coefficients of \(R\) are analytic in \(z\).
Take a real smooth even cutoff equal to one on \([-1,1]\) and
supported on \([-2,2]\), applied to frequency divided by \(s\)
in the \(w\) variable, and denote this operator by \(S_s\).
For dyadic integers \(a,L\ge1\), put
\[
 R_1=S_d R,\qquad R_a=(S_{da}-S_{da/2})R\quad(a>1),\qquad
 R^{[L]}=S_{dL}R=\sum_{a\le L}R_a,\qquad V_L=V-D R^{[L]} .
                                                                    \tag{CB2}
\]
All scale sums are dyadic. A \(w\)-frequency \(q d+r\) with
\(0\le r<d\) contributes angular power \(q\) and at least \(q\)
slots when its \(z\)-coefficient is analytic. Thus \(R_a\) has
\(-2a\le q\le0,\ n\ge q\), and \(V_L\) has \(q\ge-2L,\ n\ge q\).
These statements are exact in the root basis. They also show that
multiplication by \(D\) preserves every slot lower bound. In
particular, a low slot projection of \(V_L\) is a Hilbert-valued
trigonometric polynomial. It has a canonical value at every \(x\),
including on singular angular laws. We do not require a trace of
the whole \(V\) on those laws.

## 2. Bounds on arcs of length \(1/d\)

For a.e. \(z\), index the \(d\) arcs swept out by the \(w_x\)
by \(\xi\), using the cut of XP. Write \(H^0(z,\xi)\) for the
supremum of \(|h(z,w)|\) on that arc. Let
\[
        H(z,\xi)=\sum_{\xi'}(1+\operatorname{dist}_{\#}(\xi,\xi'))^{-3}
                                                H^0(z,\xi'),
\]
using cyclic index distance. As in (XP4), the one-dimensional
Sobolev inequality on each arc, followed by Bernstein in \(L^2_w\),
gives
\[
       \int_{\mathbb T}\frac1d\sum_{\xi} H(z,\xi)^2\,dm(z)\le C .
                                                                    \tag{CB3}
\]
The convolution with the summable sequence preserves this bound.

The following estimates hold for every \(a,L\):
\[
 \begin{split}
   \sup_x |R_a(z,w_x)|&\le C H(z,\xi),\\
   \frac1{|J|}\int_J |V_L(z,w_x)|^2\,|dx|&\le C H(z,\xi)^2
                 \qquad (|J|\asymp L^{-1}).                       \tag{CB4}
 \end{split}
\]
For an arc crossing the cut, interpret the integral as the sum
on the two subarcs with the specified branch. The constants may
depend on the fixed comparison constants for \(|J|\).

Here are details on the Fourier kernels. For \(a>1\), the multiplier
defining \(R_a\) on \(Bh\) is a smooth annular multiplier on the
negative side. Its kernel is bounded by
\(C_s da(1+da|\theta|)^{-s}\) for each fixed \(s\), by repeated
summation by parts. For \(a=1\) the jump at zero prevents this
argument. In this case \(S_d P^w_{<0}\) acts on frequencies of
size at most \(2d\) and has \(L^2\) norm at most one. Its crude
pointwise estimate is \(C\sqrt d\,\|h(z,\cdot)\|_2\). For this
one scale we therefore **enlarge** \(H\) by
\(\sup_x |R_1(z,w_x)|\). This still satisfies (CB3), since the
arc Sobolev argument applies to any trigonometric polynomial
of degree \(\le2d\) and
\(\|R_1(z,\cdot)\|_2\le C\|h(z,\cdot)\|_2\). For the annular
multipliers the original \(H\) suffices, by integrating the kernel
on the nearby arcs and using \(s\ge5\) on the others.

For the second line write \(V_L=H_z h+D(R-R^{[L]})\). The operator
on \(Bh\) giving the last difference has uniformly bounded \(L^2\)
norm and off the origin kernel bounded by
\[
       C_s\, dL (dL|\theta|)^{-s},\qquad dL|\theta|\ge1.
\]
Indeed sum the preceding annular estimates over \(a>L\). For a
subarc of the \(w\)-arc of \(\xi\) with length at most \(C/(dL)\),
first restrict \(Bh\) to its \(2/(dL)\)-neighborhood and use the
\(L^2\) bound. This costs at most \(C H^2/(dL)\) in the squared
integral. On the complement, the off-diagonal kernel bound gives
pointwise \(C H\) by integrating on the bounded number of nearby
root arcs and summing over the others. Multiplication by \(D\)
has norm at most one. The term \(H_z h\) has the direct bound.
Converting back to angular length proves (CB4).

## 3. Cell-uniform estimates

Use the ambient column \(A\) and partial sums \(A_j\) of
(XP2)–(XP3) with order \(l\ge1,\ k=l+1\), on
\(v\sim\nu\) supported on an \(a_0\)-porous compact set \(E\).
Let \(A_{j,I}\) be the fixed-cell expressions of XP for the
positive-mass cells of the partition at level \(j\).
The \(Y_i\) are polynomials in the free variable \(w\), and
the row used in this expression is \(F(z,w)\). We have
\[
 \begin{gathered}
  Q_{j,I}(z,\xi)=1+\sup_{x\in\mathbb T}|A_{j,I}(z,w_x)|,\qquad
  \sum_I\nu(I) Q_{j,I}(z,\xi)^4\le C_l,\\
  M_{j,I}^2=1+\int\frac1d\sum_\xi H(z,\xi)^2 Q_{j,I}(z,\xi)^2\,dm(z),
  \qquad \sum_I\nu(I) M_{j,I}^4\le C_l .                         \tag{CB5}
 \end{gathered}
\]
The first inequality holds at almost every \(z,\xi\). To check
the fourth moment in place of the second in
[HM](2026-12-26-higher-martingale.md), expand (HM1) in the formal
row as in (HM2). At fixed \(z,w\), use the bounded martingales
of coefficients and their derivatives normalized by \(d\).
Their sums of squared increments have bounded second moment
by HM. A martingale transform \(T\) of any of these with bounded
predictable coefficients has bounded fourth moment. In fact
\[
 \mathbb E |T_j|^4\le 2\mathbb E(\textstyle\sum|\Delta T|^2)^2+
   8 \big(\mathbb E\max_{i\le j}|T_i|^4\big)^{1/2}
                   \big(\mathbb E(\textstyle\sum|\Delta T|^2)^2\big)^{1/2}
\]
for a transform starting at zero, by the square identity of HM,
orthogonality and Cauchy–Schwarz. Use Doob's \(L^4\) inequality
and solve the quadratic inequality. The square identity for each
original bounded martingale now gives a fourth moment bound for its
sum of squared increments. Consequently the terms with two or more
increments in (HM2) have the same fourth moment bound, as do the
first normalized derivatives of the formal coefficients. Sobolev
on each root arc, using exponent four, bounds the fourth moment
of their suprema. Substitute the bounded row only after taking
these estimates. This proves the first line of (CB5). Cauchy–Schwarz
with the measure \(H^2 dm(z)/d\) summed over roots and (CB3) proves
the second.

For \(L\ge1\) dyadic and a fixed \(C_0\ge1\), we obtain
\[
 \begin{aligned}
    \sup_x |P_{<C_0 L} V_L|_x&\le C_{C_0},\\
    \sup_x |P_{<C_0 L}(A_{j,I}\wedge V_L)|_x
                               &\le C_{C_0,l} M_{j,I},\\
    \sup_x |P_{<C_0 a}(A_{j,I}\wedge R_a)|_x
                               &\le C_{C_0,l} M_{j,I}.             \tag{CB6}
 \end{aligned}
\]
Indeed before the slot projection use (CB4) and (CB5) on each arc
of angular length \(1/L\) for the first two assertions. The same
local square integral bounds persist after projection because the
fiber norm is a Hilbert norm and the projection is contractive.
The angular degree after projection is bounded by \(C_{C_0,l} L\):
the lower power is \(-2L\), and \(n\ge q-k\), since
\(\varphi^k A_{j,I}\) is product analytic. Reproduction by a smooth
kernel with bound \(C_s L(1+L|\theta|)^{-s}\), with a fixed change
of scale, gives the two suprema by summing the local bounds.
For \(R_a\) the estimate is direct at every angle by (CB4). The
first estimate may also be used on \(V\) alone with a fixed
finite slot threshold, at cost depending on that threshold,
by angular Plancherel and (CB1).

## 4. The ambient column in products of low slots

For \(v\in E\) use \(I=I_j(v)\). Uniformly for dyadic \(L,a\),
and \(j\ge 2\), one has
\[
 \begin{aligned}
 |P_{<C_0 L}((A-A_{j,I})\wedge V_L)|_v&\le C_{C_0,l}(L2^{-j})^l,\\
 |P_{<C_0 a}((A-A_{j,I})\wedge R_a)|_v&\le C_{C_0,l}(a2^{-j})^l.
                                                                    \tag{CB7}
 \end{aligned}
\]
Here and in the sequel expressions with \(A\) and \(V_L\) at a
singular angle and under a finite upper slot projection mean
limits of the expressions with \(A_i\) as \(i\to\infty\).
They exist almost everywhere. To see this use the argument of
(XP7) on each summand \(H_p,\ p>j\). Since \(V_L\) starts at
\(-2L\), every row cutoff may retain through
\(d(\lceil C_0 L\rceil+2L+k+2)\) with twice this support. The
discarded terms cannot enter the projection. Each of the \(l\)
error factors now costs \(C_{C_0,l}L2^{-p}\) in sup norm, by
Bernstein as in XP. Only the slots of \(V_L\) below
\(C_0 L+k\) are needed, whose norm at \(v\) is bounded by
(CB6). The computation may thus be made entirely on finite
slot inputs. For \(R_a\) use the cutoff with \(a\) in place
of \(L\), and (CB4). Sum over \(p>j\). The same argument applies
to \(P_{<C_0}(A\wedge V)\) with \(C_0\) fixed, putting
\(2L=0\) in the slot loss and using (CB1) and the last observation
in Section 3. Its \(L^2_\nu\) norm is bounded by starting with
the first two levels.

For later use, \(P_{<C_0 a}(A\wedge D R_a)\) satisfies
\[
 P_{<C_0 a}(A\wedge D R_a)
          =P_{<C_0 a}\big(R_a-D(A\wedge R_a)\big).               \tag{CB8}
\]
The formula for \(A_j\) has \((F A_j)R_a\) in place of \(R_a\).
By (HM1), \(F A_j=1-e_j^{l+1}\). Cut off in the projected product
as above. The error is bounded by \(C_{C_0,l}(a2^{-j})^{l+1}\)
using (CB4), which proves (CB8) without a trace assertion about
\(V\). All identities involving \(D\) after low projection can be
passed to limits this way, since multiplication by \(D\) cannot
lower slots and is contractive on each fiber.

