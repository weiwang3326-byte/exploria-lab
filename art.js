const {sin,cos,PI,sqrt,abs,pow,atan2,hypot}=Math,T=2*PI
let field
function draw(el,id,v,t=0,card=false,w=el.clientWidth,h=el.clientHeight,ratio=devicePixelRatio){
 const d=Math.min(1.5,Math.max(ratio,1)),c=el.getContext('2d')
 if(!w||!h)return
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);c.save()
 let [a,b,e]=v,S=Math.min(w/800,h/540)*(card?1.24:1)
 let seed=478,rand=()=> (seed=seed*16807%2147483647)/2147483647
 function bg(color){c.fillStyle=color;c.fillRect(0,0,w,h)}
 function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
 function glow(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');disk(x,y,r,g)}
 function path(color,width,fn,n=500){c.beginPath();for(let j=0;j<=n;j++){let [x,y]=fn(j/n);c.lineTo(x,y)}c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function line(x,y,X,Y,color,width=1){path(color,width,u=>[x+(X-x)*u,y+(Y-y)*u],1)}
 if(card||id===1||id===3)bg(['#150f0e','#080a16','#070916','#02191f','#120d24','#110e1d','#10111d','#071322'][id])
 c.translate(w/2,h/2);c.scale(S,S)
 if([0,2,5,6].includes(id))for(let i=0;i<650;i++)disk(rand()*1000-500,rand()*600-300,rand()*1.3,'#fff'+(rand()>.92?'a':'4'))
 if(id===0){
 if(!card){let scale=Math.min(1,h/S/675);c.scale(scale,scale)}
 c.rotate(-.31)
 glow(0,0,380,'#fc68101c')
 if(!card){
 for(let r of [190,283,315])path('#edd5be36',.7,u=>[r*cos(T*u),.81*r*sin(T*u)])
 for(let i=0;i<180;i++){let m=i*T/180,r=i%5?318:324;line(315*cos(m),255*sin(m),r*cos(m),r*.81*sin(m),'#ffd5a970',.75)}
 line(-392,0,392,0,'#ffe2c240');line(0,-280,0,280,'#ffe2c240')
 for(let x of [-315,315]){disk(x,0,4,'#ffad68');glow(x,0,16,'#ff932d')}
 }
 c.globalCompositeOperation='lighter'
 let n=card?86:156
 for(let k=0;k<n;k++){
 let f=k/n,p=T*f,phase=e*PI/180+.22*sin(t*.36),l=.48+.43*cos(p+t*.18)
 let g=c.createLinearGradient(-220,-175,190,225)
 g.addColorStop(0,'rgba(255,109,35,'+(.22+l*.53)+')');g.addColorStop(.43,'rgba(255,169,88,'+(.17+l*.52)+')');g.addColorStop(1,'rgba(239,67,10,'+(.12+l*.49)+')')
 path(g,card?1.65:.87,u=>{
 let q=u*T,r=203+74*cos(b*q+phase+p*.68)+43*cos(p)
 return [1.17*r*cos(a*q)+25*sin(p),.69*r*sin(a*q)+69*sin(b*q+phase+p*.68)+44*sin(p)]
 },card?360:Math.max(390,65*Math.max(a,b)))
 }
 }else if(id===1){
 glow(0,0,350,'#33457380')
 // 60 degree prism, Cauchy dispersion
 const H=190*sqrt(3),Y=H*.62,ix=-107,iy=Y-H+107*sqrt(3),D=PI/180,angle=(a-30)*D
 let gradient=c.createLinearGradient(-165,80,150,-40)
 ;['#99d5fe85','#2d36512a','#ffffff15','#71aeff45'].forEach((z,k)=>gradient.addColorStop(k/3,z))
 c.beginPath();c.moveTo(0,Y-H);c.lineTo(-190,Y);c.lineTo(190,Y);c.closePath();c.fillStyle=gradient;c.fill();c.strokeStyle='#c9e6ff';c.lineWidth=3;c.stroke()
 for(let i=1;i<10;i++)line(-190+i*3,Y,0,Y-H+i*5,'#aacfff13',2)
 c.globalCompositeOperation='lighter'
 for(let j=0;j<110;j++){
 let f=j/110,n=b+e*(1/(.7-.3*f)**2-2.04),r=Math.asin(sin(a*D)/n),s=r-PI/6,m=Math.tan(s),x=(iy-Y+H-m*ix)/(sqrt(3)-m),y=iy+m*(x-ix),out=n*sin(PI/3-r)
 let color='hsla('+f*278+',100%,55%,.23)'
 line(ix,iy,x,y,color,3)
 if(out<=1){let beta=Math.asin(out)-PI/6;line(x,y,x+800*cos(beta),y+800*sin(beta),color,5)}
 else line(x,y,x+(Y-y)/Math.tan(2*PI/3-s),Y,color,3)
 }
 c.shadowBlur=16;c.shadowColor='white';line(ix-850,iy-850*Math.tan(angle),ix,iy,'white',6);glow(ix,iy,50,'#fff9')
 }else if(id===2){
 c.rotate(-.31);glow(0,0,340,'#bc875654')
 function rings(side){for(let j=0;j<360;j++){let r=169+j*.57;if(r>278&&r<291||r>324&&r<327)continue
 path('rgba(255,222,175,'+(rand()*.65*(r<210?.32:r<280?1:.57))+')',1,u=>[r*cos(u*PI),side*r*sin(u*PI)*.24],100)}}
 rings(-1)
 c.save();disk(0,0,147,'#c99869');c.clip()
 for(let i=-148;i<149;i++)line(-150,i,150,i,'rgba(255,240,209,'+(.27+.16*sin(i*.13)+rand()*.19)+')',2)
 let g=c.createRadialGradient(-88,-108,6,-90,-110,265)
 ;['#fff2ceaa','#ffc37f22','#21162bbd','#030712'].forEach((z,k)=>g.addColorStop(k/3,z));disk(0,0,148,g);c.restore();rings(1)
 // Kepler equation
 let M=t*sqrt(a)*pow(250/b,1.5)+.6,E=M
 for(let j=0;j<8;j++)E-=(E-e*sin(E)-M)/(1-e*cos(E))
 function pos(q){return [b*(cos(q)-e),b*sqrt(1-e*e)*sin(q)*.83]}
 path('#96cbff99',1.4,u=>pos(u*T))
 let [x,y]=pos(E);glow(x,y,34,'#bde6ff');disk(x,y,8,'#eaffff')
 }else if(id===3){
 let size=480,data
 const key=v.join()
 if(field?.key!==key){
  const A=new Float32Array(size*size),B=new Float32Array(size*size)
  for(let i=0;i<size*size;i++){
   const x=(i%size/size-.5)*1050,y=(Math.floor(i/size)/size-.5)*1050
   const r=T*hypot(x-a,y)/b,q=T*hypot(x+a,y)/b+e*PI/180
   A[i]=(cos(r)+cos(q))/2;B[i]=(sin(r)+sin(q))/2
  }
  const tmp=typeof document==='undefined'?new OffscreenCanvas(size,size):document.createElement('canvas')
  tmp.width=tmp.height=size;field={key,A,B,tmp,img:c.createImageData(size,size)}
 }
 const {A,B,tmp}=field,ct=cos(t*3),st=sin(t*3)
 data=field.img.data
 for(let i=0;i<size*size;i++){
  let z=(A[i]*ct+B[i]*st+1)/2,l=z*z*z
  data[i*4]=6+145*l*l;data[i*4+1]=33+205*l;data[i*4+2]=43+200*l;data[i*4+3]=255
 }
 tmp.getContext('2d').putImageData(field.img,0,0);c.drawImage(tmp,-525,-525,1050,1050)
 for(let x of [-a,a]){glow(x,0,55,'white');disk(x,0,7,'white')}
 }else if(id===4){
 let side=card?540:880,img=c.createImageData(side,side)
 for(let i=0;i<side*side;i++){
 let x=(i%side/side-.5)*4/e,y=(Math.floor(i/side)/side-.5)*4/e,k=0
 while(x*x+y*y<4&&k<90){let X=x*x-y*y+a;y=2*x*y+b;x=X;k++}
 let l=k===90?0:Math.min(1,k/24),f=sin(.38*k)
 img.data.set([18+l*(195+42*f),12+l*(113+88*f),35+l*220,255],4*i)}
 let tmp=typeof document==='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas');tmp.width=tmp.height=side;tmp.getContext('2d').putImageData(img,0,0);c.drawImage(tmp,-500,-500,1000,1000)
 }else if(id===5){
 let x=a*PI/180,y=b*PI/180,u=0,z=0,L=e*95,dt=.007
 c.translate(0,-50)
 function derivative([x,y,u,z]){
 let q=x-y,m=cos(q),s=sin(q),g=9.81/e
 let A=(-2*g*sin(x)-s*z*z+m*(g*sin(y)-s*u*u))/(2-m*m)
 return [u,z,A,-g*sin(y)+s*u*u-m*A]
 }
 let points=[]
 for(let j=0;j<Math.floor((14+t%35)/dt);j++){
 let state=[x,y,u,z],step=(k,f)=>state.map((value,i)=>value+dt*f*k[i])
 let A=derivative(state),B=derivative(step(A,.5)),C=derivative(step(B,.5)),D=derivative(step(C,1))
 ;[x,y,u,z]=state.map((value,i)=>value+dt*(A[i]+2*B[i]+2*C[i]+D[i])/6)
 points.push([L*(sin(x)+sin(y)),L*(cos(x)+cos(y))])}
 for(let j=1;j<points.length;j++)line(...points[j-1],...points[j],'hsla('+(330-160*j/points.length)+',95%,73%,.83)',2)
 let X=L*sin(x),Y=L*cos(x);line(0,0,X,Y,'white',3);line(X,Y,...points.at(-1),'white',3);disk(0,0,7,'white');disk(X,Y,10,'pink');disk(...points.at(-1),12,'#aff')
 }else if(id===6){
 let x=-320,y=0
 for(let j=0;j<a;j++){let n=2*j+1,r=140/n;path('#f4cfa883',1,u=>[x+r*cos(u*T),y+r*sin(u*T)],100);let X=x+r*cos(n*t*b),Y=y+r*sin(n*t*b);line(x,y,X,Y,'white',2);x=X;y=Y}
 line(x,y,-86,y,'orange');disk(x,y,6,'orange')
 path('#ffb453',3,u=>{let l=0;for(let i=0;i<a;i++)l+=140*sin((2*i+1)*(t*b-u*T*e))/(2*i+1);return [-86+u*500,l]},1200)
 }else{
 for(let j=0;j<e;j++){let f=j*T/e;path('hsla('+(165+j*82/e)+',90%,68%,.7)',1.6,u=>[284*sin(a*u*T+f+t*.45),192*sin(b*u*T+f*.25)],700)}
 }
 c.restore()
}
