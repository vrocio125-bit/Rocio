# Jingle Bells (melodía de dominio público, J. L. Pierpont, 1857) sintetizada: campanitas + bajo + cascabeles
import numpy as np, wave
SR=44100; Q=0.27; DUR=26.2
N={'C4':261.63,'D4':293.66,'E4':329.63,'F4':349.23,'G4':392.0,'A4':440.0,'C5':523.25,'D5':587.33,'E5':659.25,'F5':698.46,'G5':783.99,
   'C3':130.81,'F3':174.61,'G3':196.0,'D3':146.83,'A2':110.0}
mel=[('E5',1),('E5',1),('E5',2),('E5',1),('E5',1),('E5',2),('E5',1),('G5',1),('C5',1.5),('D5',.5),('E5',4),
     ('F5',1),('F5',1),('F5',1.5),('F5',.5),('F5',1),('E5',1),('E5',1),('E5',.5),('E5',.5),('E5',1),('D5',1),('D5',1),('E5',1),('D5',2),('G5',2),
     ('E5',1),('E5',1),('E5',2),('E5',1),('E5',1),('E5',2),('E5',1),('G5',1),('C5',1.5),('D5',.5),('E5',4),
     ('F5',1),('F5',1),('F5',1),('F5',1),('F5',1),('E5',1),('E5',1),('E5',.5),('E5',.5),('G5',1),('G5',1),('F5',1),('D5',1),('C5',4)]
bajo=['C3','C3','C3','C3','F3','C3','G3','G3','C3','C3','C3','C3','F3','C3','G3','C3']
n=int(SR*DUR); out=np.zeros(n)
def campana(f,t0,dur,vol):
    i=int(t0*SR); L=int(min(2.2,dur+1.4)*SR)
    if i>=n: return
    L=min(L,n-i); t=np.arange(L)/SR
    env=np.minimum(1,t/0.004)*np.exp(-t*2.6)
    s=np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*4)+0.18*np.sin(2*np.pi*3.01*f*t)*np.exp(-t*7)
    out[i:i+L]+=vol*env*s
def nota_bajo(f,t0,dur,vol):
    i=int(t0*SR); L=int(dur*SR)
    if i>=n: return
    L=min(L,n-i); t=np.arange(L)/SR
    env=np.minimum(1,t/0.01)*np.exp(-t*3)
    out[i:i+L]+=vol*env*(np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t))
rng=np.random.default_rng(7)
def cascabel(t0,vol):
    i=int(t0*SR); L=int(0.12*SR)
    if i>=n: return
    L=min(L,n-i); t=np.arange(L)/SR
    ruido=rng.standard_normal(L); ruido=np.diff(ruido,prepend=0)  # más agudo
    out[i:i+L]+=vol*ruido*np.exp(-t*40)
INTRO=8*Q  # 2 compases de cascabeles solos
t=INTRO; vuelta=0
while t<DUR:
    for nombre,d in mel:
        campana(N[nombre],t,d*Q,0.32); t+=d*Q
        if t>=DUR: break
    vuelta+=1
for b in range(int(DUR/(4*Q))+1):
    t0=INTRO+b*4*Q; f=N[bajo[b%16]]
    for k in range(4):
        if t0+k*Q>0: nota_bajo(f if k%2==0 else f*1.5,t0+k*Q,Q,0.16)
for k in range(int(DUR/(Q/2))):
    cascabel(k*Q/2,0.05 if k%2 else 0.09)
# fundido final y normalización
fade=int(2.2*SR); out[-fade:]*=np.linspace(1,0,fade)
out[:int(.05*SR)]*=np.linspace(0,1,int(.05*SR))
out=out/np.max(np.abs(out))*0.8
w=wave.open('musica.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('ok',DUR)
