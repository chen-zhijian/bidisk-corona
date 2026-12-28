# Common exact solutions at finitely many porous widths

26 December 2026. Strengthening of
[SP1](2026-12-26-exact-smoothed-porous.md) and
[FW1](2026-12-26-finite-widths.md).
Use (CB1)–(CB8), (SP3)–(SP11) and all the notation of SP.
In fact no high-slot division theorem is needed after (SP11).

## 1. A quantitative assertion

For a common \(a_0\)-porous compact support \(E\), take any
probability \(\nu\) on it and any \(r\) widths \(t_1,\ldots,t_r\)
in \([0,1]\). Use \(m_0\) for Haar and \(\sigma_t=P_t*\nu\).
For polynomial first root block targets \(h\) as in (SP1) there
is a common product Hardy solution with
\[
 \boxed{\quad FG=h,\qquad
             \|G\|_{m_0}+\max_i\|G\|_{\sigma_{t_i}}
                   \le C_{m,\delta,a_0}(1+r).\quad}              \tag{EF1}
\]
In this statement the singular law when present is included in
the common closure. As usual the original gap is on the closed
bidisk. Neither the motion \(\varphi\), root degree \(d\), masses,
widths nor their ratios enter the constant. In fact \(r\) can be
replaced by the number of dyadic width intervals occupied, counting
width zero once. In the estimate as stated, the same \(\nu\)
is used at all widths. See Section 3 for different laws.

## 2. Proof

Suppose all widths positive, \(\varphi\) nonconstant. Let \(T_i\)
be the largest dyadic \(\le1/t_i\), \(L_i=T_i/128\), and set
\(L_{\max}=\max_i L_i\). Choose \(b_0\) as in SP. Take the
construction (SP5)–(SP9) on \(b_0\le b\le L_{\max}\), with
the same parameters as in Section 4 of SP, but put
\[
 s_b=\min\big(\log_2 b,\ \min_i|\log_2(T_i/b)|\big),
             \qquad u_b=1+s_b.                                 \tag{EF2}
\]
The same lower and upper thresholds hold, since
\(0\le s_b\le\log_2 b\). Each value of \(s_b\) occurs at most
\(2r+1\) times. Set
\[
                        G=V-D\sum_b B_b .
\]
This is an exact product solution by \(D^2=0\).
The Haar bound is uniform even independent of \(r\):
in (SP10) simply use \(s_b\le\log_2 b\) and sum the resulting
geometric bound times a polynomial in \(\log_2 b\).

At a width \(t_i\) with \(L_i\ge b_0\), first use the terms
\(b\le L_i\) only. Couple \(x,v\) as in SP with width \(t_i\).
Equations (SP11) and (SP4) give
\[
 \left\|D_x\sum_{b\le L_i} B_b(x)
                           -D_x R^{[L_i]}(v)\right\|_{\rm pair}
                                                \le C(1+r).
\]
Indeed \(bt_i\le2^{-s_b}\) on this part and the sums in SP apply
with multiplicity at most \(2r+1\). We may replace \(v\) by \(x\)
in \(R^{[L_i]}\) at cost \(C\), by (CB4) and the geometric sum of
\(\sqrt{bt_i}\). Now the **full** centered column has
\[
                     \|V_{L_i}\|_{\sigma_{t_i}}\le C .           \tag{EF3}
\]
For each angular arc of length comparable to \(1/L_i\),
(CB3)–(CB4) give bounded mean of the squared fiber norm.
The density \(P_{t_i}(\cdot/v)\) changes by at most a fixed factor
on such an arc, because \(1/256<L_i t_i\le1/128\). Use a partition
into those arcs and integrate in \(v\). This proves (EF3).
The partial solution up through \(L_i\) has the required norm
without any further slot projection or high-degree correction.

For \(b>L_i\) use (SP8)–(SP9), the cutoff bound, and (SP7),
which give
\[
       |B_b|_x\le C H_b e^{C_l K}
                    (1+M\operatorname{dist}(x,E))^{-2}.
\]
If \(bt_i\ge1\), then
\[
       \|B_b\|_{\sigma_{t_i}}\le C H_b e^{C_l K}
                                                   (Mt_i)^{-\lambda/2}.
                                                                  \tag{EF4}
\]
Indeed partition into arcs with lengths comparable to \(t_i\),
on which \(\sigma_{t_i}\) varies by at most an absolute factor.
Apply (LN5) on each arc, splitting the distances to \(E\) at
\(2^j/M\) and summing the fourth-power decay. This proves (EF4)
also when some arcs miss \(E\), since (LN5) is local on every
arc. If \(L_i<b\) and \(bt_i<1\) there are at most eight such
dyadic scales, \(s_b\le8\), and the direct supremum bound suffices.
The sum in (EF4) is bounded independently of \(r\), since now
\(b\ge T_i\), \(s_b\le\log_2(b/T_i)\), \(bt_i>b/(2T_i)\),
and \(\tau\) in SP was chosen strictly below the exponential
threshold. This proves the estimate at width \(t_i\).
If \(L_i<b_0\), \(t_i\) is bounded below in terms of the fixed
parameters. Use the product bound and density comparison.

The solution therefore works at all the positive widths.
Approximate width zero by positive widths tending to zero and
apply the fixed-slot weak limit argument of SP, preserving all
other positive estimates by weak lower semicontinuity. Repeated
widths in the same dyadic interval have uniformly comparable
Poisson kernels, proving the assertion about occupied intervals.
For \(\varphi\) constant, take the product division conjugated
by the outer factor of the sum of the positive weights and Haar,
and use the direct sum from SP for the singular component.
This gives (EF1) with even a square root cost for the positive
part. In this case one can also use (GW2) for a different class
of laws, but it is unnecessary.

## 3. Simultaneous and extremal forms

If each \(t_i\) uses a different probability \(\nu_i\) on the
same \(E\), (EF1) with \(\nu=r^{-1}\sum_i\nu_i\) gives
\(C(1+r)^{3/2}\) for the maximum norm. More precisely, for any
nonnegative \(\alpha_i\) summing to one, use
\(\nu=\sum_i\alpha_i\nu_i\) in (EF1). This gives
\[
 \|G\|_{m_0}^2+\sum_i\alpha_i\|G\|_{P_{t_i}*\nu_i}^2
                           \le C^2 r(1+r)^2 .                    \tag{EF5}
\]
For several porous supports one may use their union with a
porosity constant depending on the number of supports. Indeed
inside any arc successively retain a middle half of a guaranteed
hole for each set, obtaining a fixed relative hole disjoint from
their union. The estimates also extend to all \(h_r\in H^2_z\)
by a weak product limit and finite-slot passage as in SP
(or the minimum-norm solution on the indicated sum of laws).

For nonconstant \(\varphi\), fix the target, row and widths.
There is a single product solution \(G\) for which
\[
 \|G\|_{m_0}^2+
       \sup_{v\in E,\ i\le r}
          \int |G|_x^2\,dP_{t_i}(x/v)
                         \le C^2 r(1+r)^2 .                     \tag{EF6}
\]
At width zero interpret \(|G|_v^2\) as the increasing limit of
the squared norms of finite slots. To see this, work inside the
weakly compact set of product solutions with the norm bound
on the right, including its square root. For any finite list
of tests \((v,i)\), every convex combination has a solution with
the desired bound by (EF5), grouping equal widths and using
the weighted law of the centers for each. The testing functions
on this compact convex set, including the Haar term, are convex
and weakly lower semicontinuous. At zero width first truncate to
finitely many slots to have finite tests. Finite-dimensional
separation of the closed convex upper image from a forbidden
lower orthant gives a nonnegative separating vector, contradicting
the convex combination assertion. More explicitly, if the vector
whose coordinates all equal the bound were outside the upper
image, strong separation of that point would give such a vector.
The image is closed by compactness and lower semicontinuity.
The finite intersection property on the weakly compact set
yields (EF6), including all finite slot truncations at width zero.
The canonical trace solves the equation as in SP. This is a
uniform bound for a fixed list of scales, with a cost depending
on its length. Taking \(r\) to infinity is not justified.

