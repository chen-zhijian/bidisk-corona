# R607. Finite rectangles and a varying bound for the correction

28 December 2026. Endpoint. Working proof. This removes the limiting substitution of R606 for a class of finite rectangles. The budget can depend on position, with prescribed Fourier supports. We also check a loss of the estimate on general symbols.

## 1. Hypotheses and estimate

Let \(u_j\) be scalar Laurent polynomials on the bidisk boundary, \(1\le j\le n\), with support in
\[
    [-P_j,-R_j]\times[D_j,S_j],\qquad 1\le R_j\le P_j,\quad
    1\le D_j\le S_j,\qquad
       R_j\ge2P_{j-1},\quad D_{j-1}\ge3 S_j\quad(j\ge2).
\]
Let \(F_a=|\sum_{l<a,\ l\ge0} t^l|^2/a\) for positive integral \(a\), and set
\[
   J_a=2F_{2a}-F_a,\qquad K_a=(2F_{2a}+F_a)/3.
\]
The first reproduces all frequencies of magnitude at most \(a\), has absolute value bounded by \(3K_a\), and the latter is a probability kernel of degree \(2a-1\). In particular, pointwise, \(|f|^2\le9 K_a*|f|^2\) for polynomials of degree at most \(a\) in that variable. Write
\[
 E_j=3K_{P_{j-1}}^z*K_{S_j}^w*|u_j|^2\quad(j\ge2),
        \qquad D=\max_j\|u_j\|_\infty .
\]
The superscripts specify separate circle convolutions.

Suppose there are real trigonometric polynomials \(b_j\), \(0\le b_j\le B\) on the torus, such that for \(2\le j\le n\),
\[
       b_{j-1}-b_j\ge E_j,\qquad
       \deg_z b_j\le R_j-2P_{j-1},\qquad
       \deg_w b_j\le D_{j-1}-S_j.                              \tag{FR1}
\]
There is no degree restriction on \(b_1\). Then for the ordinary bidisk algebra,
\[
         \boxed{\quad \operatorname{dist}\left(\sum_j u_j,A\right)
                     \le 64\sqrt{D^2+B}.\quad}                 \tag{FR2}
\]
For example \(B=\sum_{j\ge2}\|E_j\|_\infty\) works by constant remaining sums. There is a stronger choice using both directions of summation. If \(R_j\ge4P_{j-1}\), take nonnegative polynomials \(U_j(z),V_j(w)\) such that \(E_j\le U_j+V_j\) and their degrees are at most \(2P_{j-1},2S_j\), respectively. Then
\[
         B=\Big\|\sum_{j\ge2}U_j\Big\|_\infty+
           \Big\|\sum_{j\ge2}V_j\Big\|_\infty                  \tag{FR3}
\]
works. Use
\(b_j=\|\sum U_i\|_\infty-\sum_{2\le i\le j}U_i+\sum_{i>j}V_i\).
The first degree bound follows from the increasing \(P_i\), and the second from the decreasing \(S_i\) and \(D_{j-1}\ge3S_j\).

## 2. Analytic damping with restricted frequencies

Assume \(D>0\), set \(M=\sqrt{3072(D^2+B)}\), \(L=192\), and let
\[
           p_j=3/4+4L b_j/M^2,\qquad m_j=M/\sqrt{p_j}.
\]
Then \(3/4\le p_j\le1\). We construct continuous \(g_j\) with \(g_j-\sum_{i\le j}u_i\in A\), with frequencies in \([-P_j,\infty)\times[D_j,\infty)\), and \(|g_j|\le m_j\) pointwise. Start with \(g_1=u_1\). At step \(j\ge2\) write \(P=P_{j-1}, Q=D_{j-1}, S=S_j, u=u_j\). Take the unique polynomial \(V\) analytic in \(z\), with zero mean there, having real part
\[
              \Re V=\frac{L}{M^2}\big(|u|^2-J_P^z*|u|^2\big).
\]
It has only \(z\)-frequencies greater than \(P\). Put \(a=(1+V)^{-1}\) and
\[
                        c=K_S^w*a .
\]
Indeed \(1+\Re V\ge1-3LD^2/M^2\ge3/4\), also in the \(z\)-disk. Thus \(c-1\) has \(z\)-frequencies greater than \(P\) by analytic inversion at zero, and the \(w\)-frequencies of \(c\) are bounded in magnitude by \(2S-1\). Also \(|c|\le2\).

Here is the pointwise estimate, retaining a penalty for the phase. Write \(t=L|u|^2/M^2\le1/16\), \(e=3K_P^z*t\), so \(\Re V\ge t-e\). Then
\[
 \begin{split}
 |a|^2+\tfrac12|1-a|^2
     &=1-\frac{2\Re V+|V|^2/2}{|1+V|^2}
       \le 1-t+4e,\\
 |c|^2+\tfrac12|1-c|^2
     &\le 1-\frac{L |u|^2}{9M^2}+\frac{4L E_j}{M^2}.           \tag{FR4}
 \end{split}
\]
For the first line use \(t|1+V|^2\le2t(1+|V|^2)\), and \(|1+V|\ge3/4\). For the second use Jensen, then reproduction in \(w\) as above. The positive smoothing takes place **after** inversion.

## 3. The step and both frequency checks

Define
\[
          g_j=u+\frac{c\,g_{j-1}}
                       {1+\bar u\,g_{j-1}p_j/M^2}.            \tag{FR5}
\]
Pointwise put \(x=g_{j-1}/m_j,\ y=u/m_j,\ \rho=m_{j-1}/m_j\), so \(|x|\le\rho\), \(1/2\le\rho^2=p_j/p_{j-1}\le1\), \(|y|\le1/50\). The expression for \(g_j/m_j\) is \(y+cx/(1+\bar y x)\). On \(|x|=\rho\) the squared numerator minus squared denominator is bounded above by
\[
       \rho^2\big(|c|^2+\tfrac12|1-c|^2\big)-1+10|y|^2 .
\]
Indeed expand as in R606 with \(|x|\) possibly below one, bound the linear error \(2|x||y||1-c|\) by \(|x|^2|1-c|^2/2+2|y|^2\), and use \(|c|\le2\). This quantity is nonpositive by (FR4), since
\[
 1-\rho^2\ge p_{j-1}-p_j\ge4LE_j/M^2,\qquad
          \rho^2 L/9\ge L/18>10,\qquad |y|\le |u|/M .
\]
Use the maximum principle in \(x\) at each point to prove \(|g_j|\le m_j\).

For the correction, \(c g_{j-1}\) has first frequencies at least \(-P\) and second frequencies at least \(Q-(2S-1)\ge D_j\). The part \((c-1)g_{j-1}\) is in \(A\). The denominator increment \(\bar u g_{j-1}p_j/M^2\) has first frequencies at least \(R_j-P-(R_j-2P)=P\), and second frequencies at least \(Q-S-(Q-S)=0\). Its uniform norm is at most \(1/50\). Expand its reciprocal by the geometric series. Every nonconstant term times \(c g_{j-1}\) is now in \(A\) and retains second frequencies at least \(D_j\). Hence \(g_j-u-g_{j-1}\in A\), and both support conditions propagate. Since \(m_n\le2 M/\sqrt3=64\sqrt{D^2+B}\), the assertion follows.

## 4. Two tests on actual frequencies

For \(u_j=\phi_j(\bar z^{h_j}w^{k_j})\), take nonzero polynomials \(\phi_j\) of degree \(l_j\) vanishing at zero, \(h_j\ge2l_{j-1}h_{j-1}\), \(k_{j-1}\ge3 l_j k_j\). Use the full rectangles with \(P_j=l_j h_j,\ R_j=h_j,\ D_j=k_j,\ S_j=l_j k_j\). The averaging in \(z\) defining \(E_j\) leaves only the constant of \(|\phi_j|^2\) as its other frequencies have magnitude at least \(2P_{j-1}\). Thus \(E_j=3\|\phi_j\|_2^2\). Product Haar and the root cosets of R606 §3 give
\[
    \operatorname{dist}(R,A)\le64\sqrt{7}\,d_0(R),\qquad
                   R=\sum_j u_j .                             \tag{FR6}
\]
Indeed the directions are distinct, so the product Haar lower bound is the square root of the sum of squared norms, and the common subtraction on the cosets gives \(D\le2d_0(R)\).

On the other hand the budget (FR1) itself cannot be necessary even up to constants. Take \(h_j=8^j,\ k_j=4^{n-j}\),
\[
    a_h(z)=h^{-1}\sum_{l=0}^{h-1}z^l,\qquad
        u_j=\bar z^{h_j}\overline{a_{h_j}(z)}\,w^{k_j}.
\]
Here \(P_j=2h_j,\ R_j=h_j,\ D_j=S_j=k_j\) are valid. Subtract the sum of \(z^{h_j} a_{h_j}(z)w^{k_j}\). The \(j\)-th difference is bounded by
\(C\min(h_j|\arg z|,1/(h_j|\arg z|))\),
with value zero at \(z=1\). This follows by summing the differences of conjugate characters or the finite geometric sums. Thus the full distance is bounded by an absolute constant. Yet \(E_j(1,w)\ge c>0\) independently of \(j,n,w\). Integrate where \(|\arg z|\le1/(2h_j)\), so \(|a_{h_j}|\ge1/2\) and \(K_{P_{j-1}}\ge c P_{j-1}\) by the same cosine bound, and note \(P_{j-1}=h_j/4\). Consequently \(b_1(1,w)\ge c(n-1)\).

The last example shows a cost of requiring a monotone bound at each point. A possible extension is to allow its increase in a region paid for by an analytic damping factor of mean one at an earlier step. This requires controlling the new low frequencies and the size of the denominator in (FR5). The estimates here do not cover general (OC1) or arbitrary corona symbols.
