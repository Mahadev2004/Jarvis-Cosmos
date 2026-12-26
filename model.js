const modes={universe:['Explore the universe','Universe'],orbits:['Orbital dynamics','Orbits'],blackhole:['Event horizon','Black hole'],quantum:['Quantum states','Qubit'],waves:['Wave interference','Waves'],strings:['Standing strings','Strings'],wormhole:['Wormhole geometry','Wormhole'],well:['Quantum well','Wavefunction'],chaos:['Lorenz attractor','Chaos']};
const stars=path(650,i=>[Math.abs(sin(i*4893.37)*937)%1,Math.abs(cos(i*3197)*573)%1,.3+Math.abs(sin(i*1000))]);
function setup(){
if(explorerSetup())return
if(mode==='orbits')panel('Stellar system','Explore circular orbits around a single star. Distances and body sizes are compressed. Drag to change the viewing angle.',slider('mass','Star mass · M☉',.2,5,.1,1)+slider('speed','Years per second',.01,1,.01,.07)+slider('tilt','Inclination · °',0,80,1,54),'01   /   KEPLER MODEL');
if(mode==='blackhole')panel('Schwarzschild radius','The event horizon grows with mass. This illustration shows a stylised accretion disc around a non-rotating black hole.',slider('mass','Mass · M☉',1,100,1,24)+slider('tilt','Viewing angle · °',5,65,1,15),'02   /   HORIZON');
if(mode==='quantum'){
settings.v??=[1,0,0,0];panel('Bloch sphere','Apply gates to a single qubit. Measure to collapse the state in the computational basis.',['H','X','Y','Z','S','T','Measure'].map(x=>'<button>'+x+'</button>').join(' '),'03   /   PURE STATE');
for(let b of $('panel').querySelectorAll('button'))b.onclick=()=>{let [u,v,x,y]=settings.v,k=Math.SQRT1_2,one=Math.random()<x*x+y*y;settings.v=({H:[u+x,v+y,u-x,v-y].map(n=>n*k),X:[x,y,u,v],Y:[y,-x,-v,u],Z:[u,v,-x,-y],S:[u,v,-y,x],T:[u,v,k*(x-y),k*(x+y)],Measure:one?[0,0,1,0]:[1,0,0,0]})[b.textContent];render()}}
if(mode==='waves')panel('Two sources','Change the source frequencies and watch the sum of their displacements.',slider('f','Source A · Hz',1,12,.5,3)+slider('b','Source B · Hz',1,12,.5,4),'04   /   SUPERPOSITION')
}
function model(x,y,r){
if(explorerDraw(x,y,r))return
const s=settings;glow(x,y,r*2,'#30205e96');for(let [i,j,l] of stars)dot(i*w,j*h,l*.75,'#dee2ff88');
if(mode==='waves'){for(let j=0;j<3;j++)drawLine(path(500,i=>[i*w,h*(j+1)/4-0.048*h*((j!==1?sin(tau*s.f*(i-t*.2)):0)+(j?sin(tau*s.b*(i-t*.2)):0))]),['#7f99ff','#ffb789',a][j],2);report('Beat frequency   '+Math.abs(s.b-s.f)+' Hz');return}
g.translate(x,y);
if(mode==='orbits'){
g.rotate(-.21+angle);let z=cos(s.tilt*pi/180),scale=Math.min(w*.405,h*.405/(z+.18));glow(0,0,r*.68,'#ff8c3977');dot(0,0,r*.094,'#fff1be',27);
let planets=['Mercury','Venus','Earth','Mars','Jupiter'],au=[.387,.723,1,1.524,5.203];
planets.forEach((name,i)=>{let d=scale*(.23+.19*i),p=tau*t*s.speed*sqrt(s.mass/au[i]**3)+[3.8,2.1,.45,5,3.14][i],X=d*cos(p),Y=z*d*sin(p);
drawLine(path(160,q=>[d*cos(q*tau),z*d*sin(q*tau)]),'#c3baff48');dot(X,Y,[3,5,6,4,10][i],['#e1cec1','#efb083','#63beff','#ff815d','#ecba90'][i],13);g.save();g.translate(X,Y);g.rotate(.21-angle);txt(name,0,23,'#e5e1ff',11);g.restore()});
report('Earth year   '+(365.25/sqrt(s.mass)).toFixed(1)+' days\nMars year    '+(1.524**1.5/sqrt(s.mass)).toFixed(2)+' Earth years')
}else if(mode==='blackhole'){
g.rotate(-.18+angle);let R=r*(.19+.0026*s.mass);glow(0,0,R*2.5,'#ff6f28bd');dot(0,0,R+1,'#ffb668',21);dot(0,0,R,'#010104');
for(let i=0;i<4600;i++){let q=i/4600,d=R*1.1+q*r*.91,p=i*2.4+t/(.5+q),X=d*cos(p),Y=d*sin(p)*sin(s.tilt*pi/180);if(Y<0&&Math.hypot(X,Y)<R)continue;g.globalAlpha=1-q*.94;dot(X,Y,.6+sin(p*3+i)*.4,i%3?'#ffae69':'#fff0cb')}g.globalAlpha=1;report('Radius   '+(s.mass*2.953).toFixed(2)+' km')
}else{let [u,v,b,d]=s.v;for(let i=0;i<12;i++){let p=i*pi/12+angle+t*.09;drawLine(path(100,z=>[r*cos(p)*sin(tau*z),r*(.9*cos(tau*z)+.3*sin(p)*sin(tau*z))]),'#c4b7ff33')}
let X=2*(u*b+v*d),Y=2*(u*d-v*b),Z=u*u+v*v-b*b,P=angle+t*.09,px=r*(X*cos(P)-Y*sin(P)),py=r*(-.9*Z+.3*(X*sin(P)+Y*cos(P)));drawLine([[0,0],[px,py]],a,3);dot(px,py,6,a,15);txt('|0⟩',0,-r-6);txt('|1⟩',0,r+12);report('P(0)   '+((u*u+v*v)*100).toFixed(1)+'%\nP(1)   '+((b*b+d*d)*100).toFixed(1)+'%')}
}
let worlds=[],start=null,trajectory=[],rhoLast;
function pickWorld(X,Y){
 const hit=worlds.find(o=>Math.hypot(o.x-X,o.y-Y)<o.r*1.24);
 if(hit)openMode(hit.id)
}
function explorerSetup(){
 if(mode==='universe'){
  panel('Universe','Choose an experiment.','','COSMOS');
  c.onpointerdown=e=>{start=[e.offsetX,e.offsetY];drag=e.offsetX;c.setPointerCapture(e.pointerId)};
  c.onpointerup=e=>{drag=null;if(start&&Math.hypot(e.offsetX-start[0],e.offsetY-start[1])<7)pickWorld(e.offsetX,e.offsetY);start=null};
 }else if(mode==='strings')panel('Vibration modes','A string fixed at both ends supports a sequence of standing waves. Count the loops between stationary nodes. This is a classical analogy.',slider('harmonic','Harmonic',1,10,1,3)+slider('amp','Amplitude',.1,1,.05,.7),'05   /   STANDING WAVES');
 else if(mode==='wormhole')panel('Embedding surface','Rotate an idealised catenoid connecting two sheets. Changing the throat changes the minimum radius. This mathematical illustration does not model physical travel.',slider('throat','Throat radius',.1,.6,.01,.25)+slider('tilt','Inclination · °',0,85,1,24),'06   /   GEOMETRY');
 else if(mode==='well')panel('A particle in a box','The wavefunction vanishes at both walls. Purple shows the normalised spatial wavefunction, amber its probability density. Width is one unit.',slider('energy','Quantum number n',1,10,1,2),'07   /   SCHRÖDINGER EQUATION');
 else if(mode==='chaos')panel('Sensitive dependence','A numerical trajectory of the Lorenz system. Vary ρ to explore how the attractor changes. Drag horizontally to rotate.',slider('rho','Convection ρ',10,48,.5,28),'08   /   DYNAMICAL SYSTEMS');
 else return false;
 return true
}
function mesh(id,R,color){
 const p=t*.36+(mode==='universe'?0:angle);
 if(id==='wormhole'){
  let A=settings.throat||.22,k=(settings.tilt??24)*pi/180;
  function throat(u,v){let s=A*Math.cosh(v*Math.acosh(1/A)),Y=v*.95;return [R*s*cos(u+p),R*(Y*cos(k)+s*sin(u+p)*sin(k))]}
  for(let j=-14;j<=14;j++)drawLine(path(50,v=>throat(v*tau,j/14)),color+'a9');
  for(let j=0;j<20;j++)drawLine(path(40,v=>throat(j*tau/20,v*2-1)),color+'70');
 }else if(id==='chaos'){
  let rho=settings.rho||28;
  if(rhoLast!==rho){rhoLast=rho;trajectory=[];let X=.1,Y=.2,Z=.3;
   const f=([x,y,z])=>[10*(y-x),x*(rho-z)-y,x*y-8*z/3],add=(v,d,s)=>v.map((q,i)=>q+d[i]*s);
   let v=[X,Y,Z];for(let i=0;i<3500;i++){let A=f(v),B=f(add(v,A,.005)),C=f(add(v,B,.005)),D=f(add(v,C,.01));v=v.map((q,j)=>q+.01*(A[j]+2*B[j]+2*C[j]+D[j])/6);if(i>300)trajectory.push(v)}
  }
  const project=([X,Y,Z])=>[R*(X*cos(.32*p)+Y*sin(.32*p))/(rho*.56+10),R*(rho-Z)/(rho*.56+10)];
  let pts=trajectory.filter((_,i)=>R>95||i%4===0).map(project);drawLine(pts,color+'90',.85);let ix=Math.floor(t*pts.length/18)%pts.length;dot(...pts[ix],3,color,10)
 }else if(id==='strings'||id==='waves'||id==='well'){
  for(let j=-9;j<=9;j++)drawLine(path(90,v=>[(v-.5)*R*2.1,R*(.024*j+.46*sin(v*pi*(settings.harmonic||3))*(settings.amp||.88)*cos(t*2+.13*j))]),color+'8a',1)
 }else if(id==='blackhole'){
  glow(0,0,R*1.55,'#ff8224ac');dot(0,0,R*.54,'#030304');drawLine(path(90,q=>[.55*R*cos(q*tau),.55*R*sin(q*tau)]),'#ffe8af',2);
  g.rotate(-.22);for(let i=0;i<15;i++)drawLine(path(100,q=>[R*1.25*cos(q*pi),R*(.01*i+.12*sin(q*pi))]),color+'90')
 }else{
  if(id==='orbits'){dot(0,0,R*.18,'#ffdd93',20);g.rotate(-.4)}
  for(let j=1;j<=10;j++){let D=id==='orbits'?R*.105*j:R,P=j*.31+p;
   drawLine(path(60,v=>[D*cos(tau*v),D*sin(tau*v)*(id==='orbits'?.48:sin(P))]),color+'80');
   if(id==='orbits'&&j%2===0)dot(D*cos(P),D*.48*sin(P),3,color,9);
   if(id!=='orbits')g.rotate(.32)
  }
 }
}
function explorerDraw(x,y,r){
 if(!['universe','well','chaos','wormhole','strings'].includes(mode))return false;
 glow(x,y,r*1.7,'#29215490');
 if(mode==='universe'){
  const cy=y*.91,rx=Math.min(w*.37,h*.71)*zoom,ry=h*.24*zoom,phase=angle+.045*t;
  for(let [i,j,l] of stars){let X=((i+phase*.026*l)%1+1)%1*w,Y=j*h;dot(X,Y,l*.78,'#b1cbff98');if(l>1.25)glow(X,Y,6,'#91beff8a')}
  for(let i=1;i<=3;i++)drawLine(path(150,v=>[x+rx*(.4+.2*i)*cos(tau*v),cy+ry*(.4+.2*i)*sin(tau*v)]),'#98baff26');
  let radius=Math.min(w*.116,h*.155)*zoom;
  g.save();g.translate(x,cy);glow(0,0,radius*1.65,'#398bff88');
  for(let i=0;i<25;i++){g.rotate(.29);drawLine(path(48,q=>[cos(tau*q)*radius,sin(tau*q)*radius*cos(t*.2+i*.22)]),'#8fceff57')}
  dot(0,0,3,'#edf7ff',20);g.restore();
  let ids=['orbits','waves','chaos','wormhole','blackhole','quantum','strings','well'];
  worlds=ids.map((id,i)=>{let p=phase+i*pi/4-.18;return {id,x:x+rx*cos(p),y:cy+ry*sin(p),r:Math.min(w*.075,h*.067)*zoom*(1+.16*sin(p)),color:['#ffe6b1','#83faf6','#7cf4ab','#d8a2ff','#ffa65d','#91cbff','#edd59f','#f1a5d5'][i]}});
  for(let o of worlds){g.save();g.translate(o.x,o.y);glow(0,0,o.r*1.6,o.color+'26');g.save();mesh(o.id,o.r,o.color);g.restore();txt(modes[o.id][1],0,o.r+16,'#deebff',w<600?10:12);g.restore()}
  return true
 }
 if(mode==='well'){
  let n=settings.energy;drawLine([[w*.1,h*.15],[w*.1,h*.55],[w*.9,h*.55],[w*.9,h*.15]],'#afcbe3');
  for(let j=0;j<2;j++)drawLine(path(400,q=>[w*(.1+.8*q),h*(.55-.19*(j?2*sin(n*pi*q)**2:sqrt(2)*sin(n*pi*q)))]),j?'#ffbb77':a,2);
  report('Eₙ / E₁ = '+n*n+'    ·    '+(n-1)+' internal nodes')
 }else{
  g.translate(x,y);mesh(mode,r,mode==='chaos'?'#6debb8':mode==='wormhole'?'#c9abff':'#ffb871');
  report(mode==='strings'?'f / f₁ = '+settings.harmonic:mode==='chaos'?'σ = 10   ·   β = 8/3   ·   RK4':'Minimum circumference   '+(tau*settings.throat).toFixed(2))
 }
 return true
}
