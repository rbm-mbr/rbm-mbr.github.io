{
/* Add your email here */
const ME={email:''};

const $=s=>document.querySelector(s),g=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let probe=g('probe');if(!probe){probe=document.createElement('span');probe.hidden=true;document.body.appendChild(probe)}
const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const ss=x=>x*x*(3-2*x),cl=x=>Math.min(1,Math.max(0,x)),seg=(p,a,b)=>ss(cl((p-a)/(b-a)));
const themeFns=[],onTheme=()=>themeFns.forEach(f=>f());
new MutationObserver(onTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',onTheme);
window.RMK={$,g,RM,col,ss,cl,seg,themeFns};

/* contact */
if(g('em')&&ME.email){g('em').textContent=ME.email;g('em').hidden=false;if(g('cp'))g('cp').hidden=false}
if(g('cp'))g('cp').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(ME.email);b.textContent='Copied'}catch(_){b.textContent='Select and copy it'}setTimeout(()=>b.textContent='Copy email',2200)});

/* rails */
document.querySelectorAll('.rg').forEach(gp=>{const r=gp.querySelector('.rail'),step=d=>{const c=r.querySelector('.pc');r.scrollBy({left:d*(c.offsetWidth+20),behavior:RM?'auto':'smooth'})};
 gp.querySelectorAll('.rb').forEach(b=>b.addEventListener('click',()=>step(+b.dataset.d)));
 r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(1);e.preventDefault()}else if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}})});

/* durations */
{
 const now=new Date(),cur=now.getFullYear()*12+now.getMonth(),mo=s=>{const[y,m]=s.split('-').map(Number);return y*12+m-1};
 const fmt=n=>{n=Math.max(1,n);const y=Math.floor(n/12),m=n%12;return[y?y+(y>1?' yrs':' yr'):'',m?m+(m>1?' mos':' mo'):''].filter(Boolean).join(' ')};
 document.querySelectorAll('[data-f]').forEach(el=>{el.textContent=fmt(cur-mo(el.dataset.f)+1)});
 document.querySelectorAll('[data-s]').forEach(el=>{let n=0;el.dataset.s.split(',').forEach(r=>{const[a,b]=r.split(':');n+=(b?mo(b):cur)-mo(a)+1});el.textContent=fmt(n)});
}

/* static computed figures */
const foil=(m,p,th,n=40)=>{const up=[],lo=[];for(let i=0;i<=n;i++){const b=i/n*Math.PI,x=(1-Math.cos(b))/2,yt=5*th*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x*x*x-.1015*x*x*x*x),yc=x<p?m/(p*p)*(2*p*x-x*x):m/((1-p)*(1-p))*((1-2*p)+2*p*x-x*x);up.push([x,yc+yt]);lo.push([x,yc-yt])}return up.reverse().concat(lo.slice(1))};
if(g('foil'))g('foil').setAttribute('d','M'+foil(.04,.4,.12,60).map(q=>(20+q[0]*280).toFixed(1)+' '+(112-q[1]*280).toFixed(1)).join('L')+'Z');
if(g('eu')){
 const k=10,c=.6,dt=.05,T=6,X=t=>10+t/T*300,Y=v=>100-v*62;
 let x=1,v=0;const e=[];for(let t=0;t<=T+1e-9;t+=dt){e.push(X(t).toFixed(1)+' '+Y(x).toFixed(1));const a=-(c*v+k*x);x+=v*dt;v+=a*dt}
 g('eu').setAttribute('d','M'+e.join('L'));
 const z=c/(2*Math.sqrt(k)),wn=Math.sqrt(k),wd=wn*Math.sqrt(1-z*z),ex=[];
 for(let t=0;t<=T+1e-9;t+=.02){const xv=Math.exp(-z*wn*t)*(Math.cos(wd*t)+z*wn/wd*Math.sin(wd*t));ex.push(X(t).toFixed(1)+' '+Y(xv).toFixed(1))}
 g('ex').setAttribute('d','M'+ex.join('L'));
}

/* animated drawings */
{
 const U=[],f1=x=>x.toFixed(1),A=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
 const rot=(x,y,cx,cy,d)=>{const r=d*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]};
 const fd=(m,p,th)=>'M'+foil(m,p,th).map(q=>q[0].toFixed(4)+' '+q[1].toFixed(4)).join('L')+'Z';
 if(g('tvM')){const M=g('tvM'),Rd=g('tvR'),T=g('tvT'),Dt=g('tvD'),O=g('tvO'),F=g('tvF'),tr=[];
  U.push(t=>{const px=7*Math.sin(1.3*t)+Math.sin(3.1*t),py=7.5*Math.sin(.9*t+1);
   M.setAttribute('transform',`rotate(${f1(px)} 200 112)`);
   const[ax,ay]=rot(218,92,200,112,px);A(Rd,{x2:f1(ax),y2:f1(ay)});
   const x=py/8*100,y=-px/8*100;A(Dt,{cx:f1(x),cy:f1(y)});tr.push(f1(x)+','+f1(y));if(tr.length>90)tr.shift();T.setAttribute('points',tr.join(' '));
   F.setAttribute('transform',`translate(200 198) scale(1 ${(.85+.15*Math.sin(t*23)).toFixed(3)}) translate(-200 -198)`);
   const sg=v=>(v>=0?'+':'−')+Math.abs(v).toFixed(1)+'°';O.textContent=`Pitch ${sg(px)} · Yaw ${sg(py)}`})}
 if(g('jL')){const jL=g('jL'),jR=g('jR'),L1=g('gL1'),L2=g('gL2'),R1=g('gR1'),R2=g('gR2'),rod=g('gA'),kL=g('kL'),kR=g('kR'),O=g('gO');
  const arm=(x0,xj)=>`M${x0} 196 C${x0} 150 ${f1(xj)} 140 ${f1(xj)} 96`;
  U.push(t=>{const op=.5+.5*Math.cos(t*1.5),o=23+28*op;
   A(jL,{x:f1(150-o-18)});A(jR,{x:f1(150+o)});
   L1.setAttribute('d',arm(130,150-o-4));L2.setAttribute('d',arm(116,150-o-15));R1.setAttribute('d',arm(170,150+o+4));R2.setAttribute('d',arm(184,150+o+15));
   const yt=150-22*(1-op),mx=(130+150-o-4)/2;A(rod,{y:f1(yt),height:f1(196-yt)});A(kL,{y1:f1(yt),x2:f1(mx)});A(kR,{y1:f1(yt),x2:f1(300-mx)});
   O.textContent=op<.06?'Gripping':Math.sin(t*1.5)>0?'Closing':'Opening'})}
 if(g('lgS')){const S=g('lgS'),W=g('lgW'),H=g('lgH'),B=g('lgB'),K=g('lgK'),E=g('lgE'),d1=g('lgD1'),d2=g('lgD2'),O=g('lgO');
  const Ax=170,Ay=70,L=118,s=65,Dx=90,Dy=26,l1=70,l2=66;
  U.push(t=>{const c=(t%8)/8,r=seg(c,.12,.45)*(1-seg(c,.62,.95)),dr=1-seg(c,.46,.52)*(1-seg(c,.56,.61)),ph=(90+102*r)*Math.PI/180;
   const wx=Ax+L*Math.cos(ph),wy=Ay+L*Math.sin(ph),ex=Ax+s*Math.cos(ph),ey=Ay+s*Math.sin(ph);
   const dx=ex-Dx,dy=ey-Dy,d=Math.hypot(dx,dy),a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),px=Dx+a*dx/d,py=Dy+a*dy/d,kx=px+h*dy/d,ky=py-h*dx/d;
   A(S,{x2:f1(wx),y2:f1(wy)});A(W,{cx:f1(wx),cy:f1(wy)});A(H,{cx:f1(wx),cy:f1(wy)});
   B.setAttribute('points',`${Dx},${Dy} ${f1(kx)},${f1(ky)} ${f1(ex)},${f1(ey)}`);A(K,{cx:f1(kx),cy:f1(ky)});A(E,{cx:f1(ex),cy:f1(ey)});
   const a1=80*dr*Math.PI/180;A(d1,{x2:f1(20+95*Math.cos(a1)),y2:f1(70+95*Math.sin(a1))});A(d2,{x2:f1(210-95*Math.cos(a1)),y2:f1(70+95*Math.sin(a1))});
   O.textContent=r<.01?'Down and locked':r>.99?(dr<.05?'Up, doors shut':'Up'):'In transit'})}
 if(g('mp')){g('mp').setAttribute('d',fd(.06,.4,.12));g('fp').setAttribute('d',fd(.05,.4,.1));
  const fl=g('flap'),pr=g('drR'),O=g('drO'),sl=[g('ds1'),g('ds2'),g('ds3')];
  U.push(t=>{const c=(t%5)/5,op=seg(c,.3,.38)*(1-seg(c,.75,.83)),an=22*op;
   fl.setAttribute('transform',`rotate(${f1(an)} 272.2 64.3)`);
   const[x,y]=rot(229.2,97.9,272.2,64.3,an);A(pr,{x2:f1(x),y2:f1(y)});
   sl.forEach((p,i)=>p.setAttribute('stroke-dashoffset',f1(-((t*(60+50*op))%32)-i*7)));
   O.textContent=op>.98?'DRS open, flap +22°':op<.02?'DRS closed':'Actuating'})}
 if(g('bvB')){const Bg=g('bvB'),T=g('bvT'),O=g('bvO'),Wn=g('bvW'),led=g('bvL'),buf=[];let lr=-1;
  U.push(t=>{const P=2.6,ph=(t%P)/P,rep=Math.floor(t/P)%6,pk=.95-.08*rep;let d,v;
   if(ph<.45){d=ss(ph/.45);v=-.6*Math.sin(Math.PI*ph/.45)}else if(ph<.55){d=1;v=0}else{const q=(ph-.55)/.45;d=1-ss(q);v=pk*Math.sin(Math.PI*q)}
   Bg.setAttribute('transform',`translate(10 ${f1(70+d*100)})`);
   buf.push(v);if(buf.length>140)buf.shift();
   T.setAttribute('points',buf.map((u,i)=>f1(164+i*(130/139))+','+f1(115-u*78)).join(' '));
   led.setAttribute('opacity',(t*4%1)<.5?1:.25);
   if(rep!==lr){lr=rep;const loss=Math.round((1-pk/.95)*100);O.textContent=`Rep ${rep+1} · ${pk.toFixed(2)} m/s`;Wn.textContent=loss>=20?`−${loss}%: end the set`:''}})}
 if(g('br0')){const b=[g('br0'),g('br1'),g('br2')],O=g('brO');
  U.push(t=>{const c=(t%9)/9,w1=seg(c,.22,.3)*(1-seg(c,.52,.6)),w2=seg(c,.52,.6)*(1-seg(c,.9,.98)),w0=1-w1-w2;
   [w0,w1,w2].forEach((w,i)=>b[i].setAttribute('opacity',w.toFixed(3)));
   O.textContent=w2>.5?'Final form':w1>.5?'Generative pass':'Solid block'})}
 if(g('uvP')){const P=g('uvP'),Rt=g('uvR'),k=.12,cx=262,cy=120,ep=(t,r)=>[15*Math.cos(3*t)+r*Math.cos(t),15*Math.sin(3*t)+r*Math.sin(t)];
  let s='';for(let i=0;i<=60;i++){const[x,y]=ep(i/60*2*Math.PI,105);s+=(i?'L':'M')+f1(cx+k*x)+' '+f1(cy+k*y)}g('uvH').setAttribute('d',s+'Z');
  U.push(t=>{const L=46*Math.abs(Math.cos(t*14));A(P,{y1:f1(120-L),y2:f1(120+L)});
   const a=-t*3,rx=15*Math.cos(a),ry=15*Math.sin(a);
   Rt.setAttribute('points',[0,1,2].map(i=>{const q=a/3+i*2*Math.PI/3;return f1(cx+k*(rx+105*Math.cos(q)))+','+f1(cy+k*(ry+105*Math.sin(q)))}).join(' '))})}
 if(U.length){
  let raf=0;const vis=new Set(),t0=performance.now();
  const loop=now=>{raf=0;const t=(now-t0)/1000;for(const f of U)f(t);if(vis.size)raf=requestAnimationFrame(loop)};
  if(RM){for(let i=0;i<=140;i++)for(const f of U)f(i*.03)}
  else{for(const f of U)f(0);const ioP=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?vis.add(e.target):vis.delete(e.target);if(vis.size&&!raf)raf=requestAnimationFrame(loop)});document.querySelectorAll('.anim').forEach(r=>ioP.observe(r))}
 }
}

/* Wankel */
if(g('wk')){
 const cv=g('wk'),ctx=cv.getContext('2d'),sl=g('wkA'),btn=g('wkP'),oS=g('wkS'),oR=g('wkR');
 const R=105,e=15,W=22;let a=-.5,play=!RM,vis=false,raf=0,last=0,pat=null,C={};
 const ep=(t,r)=>[e*Math.cos(3*t)+r*Math.cos(t),e*Math.sin(3*t)+r*Math.sin(t)];
 const deg=r=>Math.round(((r*180/Math.PI)%360+360)%360)+'°';
 const pal=()=>{C={ink:col('--ink'),mu:col('--mute'),ac:col('--acc'),bg:col('--bg2')};const p=document.createElement('canvas');p.width=p.height=8;const q=p.getContext('2d');q.strokeStyle=C.mu;q.globalAlpha=.55;q.lineWidth=1;q.beginPath();q.moveTo(0,8);q.lineTo(8,0);q.moveTo(-2,2);q.lineTo(2,-2);q.moveTo(6,10);q.lineTo(10,6);q.stroke();pat=ctx.createPattern(p,'repeat')};
 const sync=()=>{const s=-a;sl.value=Math.round(((s*180/Math.PI)%1080+1080)%1080);oS.textContent=deg(s);oR.textContent=deg(s/3)};
 const draw=()=>{
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  ctx.clearRect(0,0,w,h);
  const k=Math.min((w-40)/(2*(R+e+W)),(h-70)/(2*(R-e+W)+40)),cx=w/2,cy=h/2-4,P=(x,y)=>[cx+k*x,cy+k*y];
  const loop=r=>{ctx.moveTo(...P(...ep(0,r)));for(let i=1;i<=240;i++)ctx.lineTo(...P(...ep(i/240*2*Math.PI,r)));ctx.closePath()};
  ctx.lineJoin='round';
  ctx.beginPath();loop(R+W);loop(R);ctx.fillStyle=pat;ctx.fill('evenodd');
  ctx.lineCap='butt';
  for(const t of[4.12,5.3]){const[i0,i1]=ep(t,R-1),[o0,o1]=ep(t,R+W+1);ctx.beginPath();ctx.moveTo(...P(i0,i1));ctx.lineTo(...P(o0,o1));ctx.strokeStyle=C.bg;ctx.lineWidth=Math.max(7,13*k);ctx.stroke()}
  ctx.beginPath();loop(R+W);loop(R);ctx.strokeStyle=C.ink;ctx.lineWidth=1.6;ctx.stroke();
  const arrow=(t,inw)=>{const[a0,a1]=ep(t,R+W+8),[b0,b1]=ep(t,R+W+34);const S=P(...(inw?[b0,b1]:[a0,a1])),F=P(...(inw?[a0,a1]:[b0,b1])),an=Math.atan2(F[1]-S[1],F[0]-S[0]);
   ctx.beginPath();ctx.moveTo(...S);ctx.lineTo(...F);ctx.moveTo(F[0]-8*Math.cos(an-.5),F[1]-8*Math.sin(an-.5));ctx.lineTo(...F);ctx.lineTo(F[0]-8*Math.cos(an+.5),F[1]-8*Math.sin(an+.5));ctx.strokeStyle=C.mu;ctx.lineWidth=1.6;ctx.lineCap='round';ctx.stroke()};
  arrow(4.12,true);arrow(5.3,false);
  const rx=e*Math.cos(a),ry=e*Math.sin(a),ph=a/3,Ap=[0,1,2].map(i=>{const q=ph+i*2*Math.PI/3;return[rx+R*Math.cos(q),ry+R*Math.sin(q)]});
  ctx.beginPath();ctx.moveTo(...P(...Ap[0]));
  for(let i=0;i<3;i++){const q=ph+i*2*Math.PI/3+Math.PI/3,B=Ap[(i+1)%3];ctx.quadraticCurveTo(...P(rx+83.5*Math.cos(q),ry+83.5*Math.sin(q)),...P(...B))}
  ctx.closePath();ctx.fillStyle=C.ac;ctx.fill();ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.stroke();
  ctx.setLineDash([4,4]);ctx.lineWidth=1.2;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(...P(rx,ry),3*e*k,0,2*Math.PI);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(...P(0,0),2*e*k,0,2*Math.PI);ctx.fillStyle=C.bg;ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(...P(0,0));ctx.lineTo(...P(rx,ry));ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle=C.ink;for(const q of[[0,0],[rx,ry]]){ctx.beginPath();ctx.arc(...P(...q),3.5,0,2*Math.PI);ctx.fill()}
  for(const q of Ap){const[px,py]=P(...q);ctx.fillRect(px-3,py-3,6,6)}
  for(const t of[Math.PI/2-.14,Math.PI/2+.14]){const[i0,i1]=ep(t,R),[o0,o1]=ep(t,R+W+6);ctx.beginPath();ctx.moveTo(...P(i0,i1));ctx.lineTo(...P(o0,o1));ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.arc(...P(i0,i1),3.5,0,2*Math.PI);ctx.fillStyle=C.ac;ctx.fill()}
  ctx.font='600 13px -apple-system, BlinkMacSystemFont, Inter, sans-serif';ctx.textBaseline='middle';
  const lab=(t,r,s,c)=>{const[x,y]=P(...ep(t,r));ctx.textAlign=x<cx-8?'right':x>cx+8?'left':'center';ctx.fillStyle=c||C.ink;ctx.fillText(s,x,y)};
  const side=(t,s,d)=>{const[x,y]=P(...ep(t,R+W+30));ctx.textAlign=d<0?'right':'left';ctx.fillStyle=C.ink;ctx.fillText(s,x+d*12,y)};
  side(4.12,'Intake',-1);side(5.3,'Exhaust',1);lab(2.3,R+W+10,'Compression');lab(.84,R+W+10,'Power');lab(Math.PI/2,R+W+22,'Spark plugs',C.mu);
 };
 const frame=t=>{raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;if(play){a-=dt*1.5;sync()}draw();if(play&&vis)raf=requestAnimationFrame(frame)};
 const go=()=>{if(!raf&&vis&&play){last=performance.now();raf=requestAnimationFrame(frame)}};
 const size=()=>{const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*d);cv.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw()};
 const setPlay=p=>{play=p;btn.textContent=p?'Pause':'Play';btn.setAttribute('aria-pressed',p);go()};
 btn.addEventListener('click',()=>setPlay(!play));
 sl.addEventListener('input',()=>{if(play)setPlay(false);a=-sl.value*Math.PI/180;sync();draw()});
 pal();
 const roW=new ResizeObserver(size);roW.observe(cv);
 const ioW=new IntersectionObserver(es=>{vis=es[0].isIntersecting;go()});ioW.observe(cv);
 themeFns.push(()=>{pal();draw()});
 sync();setPlay(play);
}
}
