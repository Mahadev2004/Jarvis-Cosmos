const modes={orbits:['Orbital dynamics','Orbits'],blackhole:['Event horizon','Black hole'],quantum:['Quantum states','Qubit'],waves:['Wave interference','Waves']};
const stars=path(650,i=>[Math.abs(sin(i*4893.37)*937)%1,Math.abs(cos(i*3197)*573)%1,.3+Math.abs(sin(i*1000))]);
function setup(){
if(mode==='orbits')panel('Stellar system','Explore circular orbits around a single star. Distances and body sizes are compressed. Drag to change the viewing angle.',slider('mass','Star mass · M☉',.2,5,.1,1)+slider('speed','Years per second',.01,1,.01,.07)+slider('tilt','Inclination · °',0,80,1,54),'01   /   KEPLER MODEL');
if(mode==='blackhole')panel('Schwarzschild radius','The event horizon grows with mass. This illustration shows a stylised accretion disc around a non-rotating black hole.',slider('mass','Mass · M☉',1,100,1,24)+slider('tilt','Viewing angle · °',5,65,1,15),'02   /   HORIZON');
if(mode==='quantum'){
settings.v??=[1,0,0,0];panel('Bloch sphere','Apply gates to a single qubit. Measure to collapse the state in the computational basis.',['H','X','Y','Z','S','T','Measure'].map(x=>'<button>'+x+'</button>').join(' '),'03   /   PURE STATE');
for(let b of $('panel').querySelectorAll('button'))b.onclick=()=>{let [u,v,x,y]=settings.v,k=Math.SQRT1_2,one=Math.random()<x*x+y*y;settings.v=({H:[u+x,v+y,u-x,v-y].map(n=>n*k),X:[x,y,u,v],Y:[y,-x,-v,u],Z:[u,v,-x,-y],S:[u,v,-y,x],T:[u,v,k*(x-y),k*(x+y)],Measure:one?[0,0,1,0]:[1,0,0,0]})[b.textContent];render()}}
if(mode==='waves')panel('Two sources','Change the source frequencies and watch the sum of their displacements.',slider('f','Source A · Hz',1,12,.5,3)+slider('b','Source B · Hz',1,12,.5,4),'04   /   SUPERPOSITION')
}
function model(x,y,r){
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
