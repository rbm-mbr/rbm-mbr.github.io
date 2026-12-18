{
const {$,RM,col,ss,cl,seg,themeFns}=window.RMK;
const stage=$('#stage'),story=$('#story'),cv=$('#cv'),hP=$('#hP'),hA=$('#hA'),hS=$('#hS'),chs=[...document.querySelectorAll('.ch')];
let P=0,p=0,R=null;
const prog=()=>{const r=story.getBoundingClientRect(),sp=r.height-innerHeight;P=sp>0?cl(-r.top/sp):0};
const setCh=q=>chs.forEach((el,i)=>{const a=+el.dataset.a,b=+el.dataset.b,o=(i===0?1:seg(q,a-.04,a))*(i===chs.length-1?1:1-seg(q,b,b+.04));el.style.opacity=o.toFixed(3);el.style.transform=`translateY(${((1-o)*14).toFixed(1)}px)`;el.style.visibility=o<.01?'hidden':'visible'});
try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(_){stage.classList.add('off')}
if(!R){const f=()=>{prog();setCh(P)};addEventListener('scroll',f,{passive:true});f()}
else{
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(30,1,.05,100);
 {const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.BoxGeometry(14,14,14),new THREE.MeshBasicMaterial({color:new THREE.Color(.14,.145,.15),side:THREE.BackSide})));
  const pan=(w,h,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
  pan(6,6,new THREE.Color(2.6,2.6,2.7),0,6,.01);pan(2.6,5,new THREE.Color(4,4,4.1),-6,1.5,2);pan(1.6,5,new THREE.Color(3,3,3.1),6,1,-2.5);pan(7,1.4,new THREE.Color(1.2,1.2,1.25),0,.4,6);
  S.environment=pm.fromScene(es,.03).texture;pm.dispose()}
 const D=new THREE.DirectionalLight(0xffffff,1.5);D.position.set(-2.5,6,3.5);D.castShadow=true;D.shadow.mapSize.set(1024,1024);
 Object.assign(D.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:1,far:16});D.shadow.radius=8;D.shadow.bias=-.0006;S.add(D);
 const shM=new THREE.ShadowMaterial({opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(16,16),shM);ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;S.add(ground);

 const Lc=h=>new THREE.Color(h).convertSRGBToLinear(),mats=[];
 const SM=o=>{const m=new THREE.MeshStandardMaterial(Object.assign({transparent:true},o));m.userData.o=m.opacity;mats.push(m);return m};
 const cfTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),s=16;q.fillStyle='#121417';q.fillRect(0,0,128,128);
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const hz=((x+y)%4)<2,gr=hz?q.createLinearGradient(0,y*s,0,(y+1)*s):q.createLinearGradient(x*s,0,(x+1)*s,0);gr.addColorStop(0,'#16181b');gr.addColorStop(.5,'#3c4148');gr.addColorStop(1,'#16181b');q.fillStyle=gr;q.fillRect(x*s+.6,y*s+.6,s-1.2,s-1.2)}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.075,.075);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t})();
 const cfM=new THREE.MeshPhysicalMaterial({map:cfTex,color:0xffffff,roughness:.4,metalness:.15,clearcoat:1,clearcoatRoughness:.08,transparent:true});cfM.userData.o=1;mats.push(cfM);
 const dark=SM({color:Lc(0x1c1e22),roughness:.45,metalness:.25}),alu=SM({color:Lc(0xd8dce1),roughness:.22,metalness:1}),gun=SM({color:Lc(0x5c6068),roughness:.28,metalness:1});
 const pcb=SM({color:Lc(0x24282d),roughness:.6,metalness:.3}),glass=SM({color:Lc(0x05070a),roughness:.04,metalness:1}),prop=SM({color:Lc(0xe6e9ed),roughness:.28,metalness:0,opacity:.92});
 const batt=SM({color:Lc(0x2a2c30),roughness:.7,metalness:.05}),strap=SM({color:Lc(0x0e0f10),roughness:.9,metalness:0});
 const acc=new THREE.MeshStandardMaterial({color:Lc(0xff5a1f),roughness:.26,metalness:.45,emissive:Lc(0xff5a1f),emissiveIntensity:0});
 const edgeM=new THREE.LineBasicMaterial({color:0x1d1d1f,transparent:true,opacity:0,depthTest:false,depthWrite:false});
 const mesh=(gm,m,par,edges=true)=>{const o=new THREE.Mesh(gm,m);o.castShadow=true;o.receiveShadow=true;if(edges){const l=new THREE.LineSegments(new THREE.EdgesGeometry(gm,30),edgeM);l.renderOrder=9;o.add(l)}par.add(o);return o};
 const ex=(sh,d)=>{const gm=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:20});gm.rotateX(-Math.PI/2);return gm};
 const cyl=(r,h,n=32)=>new THREE.CylinderGeometry(r,r,h,n);
 const rr=(w,h,r)=>{const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,-b,r,-Math.PI/2,0);s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);return s};
 const slot=(L,w)=>{const s=new THREE.Shape(),r=w/2;s.absarc(L,0,r,-Math.PI/2,Math.PI/2);s.absarc(0,0,r,Math.PI/2,1.5*Math.PI);return s};
 const at=(o,x,y,z)=>{o.position.set(x,y,z);return o};

 const G=new THREE.Group();G.scale.setScalar(.01);S.add(G);
 const plate=rr(52,52,12);
 at(mesh(ex(plate,2.5),cfM,G),0,0,0);at(mesh(ex(plate,2.5),cfM,G),0,7.5,0);at(mesh(ex(rr(36,64,8),2.5),cfM,G),0,28,0);
 for(const[x,z]of[[9,9],[-9,9],[9,-9],[-9,-9]])at(mesh(cyl(2.4,18,16),alu,G),x,19,z);
 at(mesh(new THREE.BoxGeometry(24,1.6,24),pcb,G),0,15,0);at(mesh(new THREE.BoxGeometry(24,1.6,24),pcb,G),0,21,0);
 at(mesh(new THREE.BoxGeometry(19,17,14),dark,G),0,19,19);
 const lens=at(mesh(cyl(6.5,6),gun,G),0,19,29);lens.rotation.x=Math.PI/2;
 const gl=at(mesh(cyl(5,1),glass,G,false),0,19,32.4);gl.rotation.x=Math.PI/2;
 at(mesh(new THREE.BoxGeometry(30,22,62),batt,G),0,41.5,-2);at(mesh(new THREE.BoxGeometry(31.5,23.5,9),strap,G),0,41.5,-2);
 const ant=at(mesh(cyl(1.2,30,10),strap,G,false),0,22,-31);ant.rotation.x=-.55;
 const bladeG=(()=>{const s=new THREE.Shape(),L=63.5,N=20,lo=t=>-(2.5+2.5*Math.sin(Math.PI*Math.pow(t,.7)))+t,up=t=>3.5+6.5*Math.sin(Math.PI*Math.pow(t,.75))-1.5*t;
  s.moveTo(4,lo(0));for(let i=1;i<=N;i++){const t=i/N;s.lineTo(4+t*(L-4),lo(t))}s.quadraticCurveTo(L+3,.25,L,up(1));for(let i=N-1;i>=0;i--){const t=i/N;s.lineTo(4+t*(L-4),up(t))}
  const gm=new THREE.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false});gm.rotateX(-Math.PI/2);gm.rotateX(.2);gm.translate(0,-.6,0);return gm})();
 const arms=[];
 for(let i=0;i<4;i++){
  const base=Math.PI/4+i*Math.PI/2,ca=Math.cos(base),sa=Math.sin(base);
  at(mesh(cyl(3,13,16),alu,G),22*ca,5,22*sa);
  at(mesh(cyl(4.6,5,24),alu,G),28.5*ca,12.5,28.5*sa);
  const pin=at(new THREE.Group(),28.5*ca,0,28.5*sa);G.add(pin);
  at(mesh(cyl(1.5,15,14),acc,pin),0,10.5,0);at(mesh(cyl(3.6,3,24),acc,pin),0,19.5,0);
  const gp=at(new THREE.Group(),22*ca,0,22*sa);G.add(gp);
  at(mesh(ex(slot(91,13),5),cfM,gp),0,2.5,0);at(mesh(cyl(14,5,36),dark,gp),91,5,0);
  const mo=at(new THREE.Group(),91,7.5,0);gp.add(mo);
  at(mesh(cyl(11,3),dark,mo),0,1.5,0);at(mesh(cyl(13.5,10,40),gun,mo),0,8,0);at(mesh(cyl(8,1.2),alu,mo),0,13.6,0);at(mesh(cyl(1.6,7,10),alu,mo,false),0,16.5,0);
  const pr=at(new THREE.Group(),0,17,0);mo.add(pr);
  at(mesh(cyl(5,5,20),gun,pr),0,0,0);mesh(bladeG,prop,pr);mesh(bladeG,prop,pr).rotation.y=Math.PI;
  pr.rotation.y=i*.9;arms.push({g:gp,pin,pr,base,spin:(i%2?1:-1)*9});
 }

 const K=[[0,-.55,.2,1,0,.16,0],[.26,-1.05,.36,.98,0,.12,0],[.47,.78,.42,.5,.2,.12,.2],[.68,.3,1.15,1.22,0,.08,0],[.86,-.45,.42,.82,0,.08,0],[1,-.8,.4,.82,0,.08,0]];
 const cam=q=>{let i=0;while(i<K.length-2&&q>K[i+1][0])i++;const a=K[i],b=K[i+1],t=ss(cl((q-a[0])/(b[0]-a[0])));return a.map((v,j)=>v+(b[j]-v)*t)};
 let W=1,H=1,base=6,vis=true,raf=0,last=0,time=0,uy=0,drag=null;
 const frame=t=>{
  raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;time+=dt;
  p+=(P-p)*(RM?1:Math.min(1,dt*5));if(Math.abs(P-p)<1e-4)p=P;
  const hov=1-seg(p,.27,.39),xr=seg(p,.37,.44)*(1-seg(p,.56,.62)),pin=seg(p,.42,.54),fold=seg(p,.6,.78),spin=1-seg(p,.35,.43);
  G.position.y=hov*(.34+(RM?0:Math.sin(time*1.6)*.018));
  for(const Ar of arms){
   Ar.pin.position.y=pin*6;Ar.g.rotation.y=-(Ar.base+fold*Math.PI/2);
   const r=Ar.pr.rotation.y;
   if(spin>.02&&!RM)Ar.pr.rotation.y=r+Ar.spin*spin*dt;
   else{const tg=Math.round((r-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;Ar.pr.rotation.y=r+(tg-r)*Math.min(1,dt*6||1)}
  }
  for(const m of mats){const o=m.userData.o*(1-.88*xr);m.opacity=o;m.depthWrite=o>.9}
  edgeM.opacity=xr*.6;acc.emissiveIntensity=xr*.5;
  const k=cam(p),yaw=k[1]+uy+(RM?0:Math.sin(time*.22)*.2),pit=k[2],d=base*k[3],ty=k[5]+G.position.y;
  C.position.set(k[4]+d*Math.cos(pit)*Math.sin(yaw),ty+d*Math.sin(pit),k[6]+d*Math.cos(pit)*Math.cos(yaw));C.lookAt(k[4],ty,k[6]);
  R.render(S,C);setCh(p);
  hP.textContent=pin>.005?'−'+(pin*2).toFixed(1)+' mm':'0.0 mm';hA.textContent=Math.round(fold*90)+'°';
  hS.textContent=hov>.03?'Hovering':pin<.005?'Landed':fold<.005?'Unlocked':fold<.995?'Folding':'Folded';
  if(vis&&(!RM||P!==p))raf=requestAnimationFrame(frame);
 };
 const kick=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(frame)}};
 addEventListener('scroll',()=>{prog();kick()},{passive:true});
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,u:uy};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!drag)return;uy=drag.u-(e.clientX-drag.x)*.008;kick()});
 const end=()=>{drag=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 const tn=Math.tan(15*Math.PI/180);
 const ro3=new ResizeObserver(()=>{W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;R.setSize(W,H,false);const a=W/H;C.aspect=a;
  if(a<.9){C.setViewOffset(W,H,0,-H*.15,W,H);base=Math.max(1.6/(tn*a),1.5/tn)}else{C.setViewOffset(W,H,0,-H*.2,W,H);base=Math.max(1.95/(tn*a),1.75/tn)}
  C.updateProjectionMatrix();prog();kick()});ro3.observe(stage);
 const io3=new IntersectionObserver(es=>{vis=es[0].isIntersecting;kick()});io3.observe(stage);
 const theme=()=>{edgeM.color.set(col('--ink'));const m=col('--bg').match(/\d+/g)||[255];shM.opacity=(+m[0])>128?.2:.55;kick()};themeFns.push(theme);theme();
 prog();p=P;kick();
}
}
