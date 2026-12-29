"""A moving zero on a semigroup curve.

Residual and gap checks for finite Fourier sums at four scales. The limiting statement requires the analytic estimates.
The bidisk corona problem, Proposition 5.1.4, (5.1.27), (5.1.30).
Python 3 with NumPy. These finite calculations illustrate the identities.
The proofs are independent of the numerical tests.
"""
import numpy as np
a0 = 1/3
for ell in (3,5,8,12):
    L=ell**2
    N=2*(L+1)
    d=N*(N-1)-1
    b0=1-1/ell
    c=((1-b0**2)/(1-b0**(2*L+2)))**0.5
    M=1 << (6*d).bit_length()
    j=np.arange(M)
    roots=np.exp((2j*np.pi/M)*j)
    z=roots[(j*N)%M]
    w=roots[(j*(N+1))%M]
    X=(1-(a0*z)**(L+1))/(1-a0*z)
    A=c*(1-(b0*w)**(L+1))/(1-b0*w)
    T=roots[(j*d)%M]
    B=T*np.conj(A*X)/(A*X)
    f=(a0-z)/(1-a0*z)
    g=(b0-w)/(1-b0*w)
    gap=j[:d+1][j[:d+1]//N<j[:d+1]%N]
    E1=T*A.conj()*a0**(L+1)*roots[(-j*N*L)%M]/(A*(1-a0*z)*X)
    E2=T*c*X.conj()*b0**(L+1)*roots[(-j*(N+1)*L)%M]/(A*X*(1-b0*w))
    err1=abs(np.mean(A**2*B/T)-(1-a0**2))
    err2=max(np.max(abs((np.fft.fft(A*A*(B*h-e))/M)[gap])) for h,e in ((f,E1),(g,E2)))
    err3=abs(np.mean(abs((1-a0**2)*A/(1-a0*z))**2)-(1-a0**2))
    err4=abs(np.mean(abs(X*A)**2*z*w)/np.mean(abs(X*A)**2)-a0*b0)
    print(ell,N,d,"m %.3g gaps %.3g residual %.3g point-zw %.3g"%(err1,err2,err3,err4))
    assert max(err1,err2,err3)<1e-11
    assert err4 < 4*(a0**(L+1)+b0**(L+1))
