const data=[
['谐波之舞','Harmonic Motion','数学','当旋转和振动相遇，一条线能画出多少种形状？改变两者的频率比，观察曲线如何缠绕、分离、闭合。','θ = mt,   r = R + A cos(nt + φ)','把两个频率调成相同的数，再逐步增加径向频率。数一数曲线的叶瓣，观察公因数怎样影响重复轨迹。图中的每条线都带有独立的相位偏移，播放时相位随时间轻微摆动。',['旋转频率 m',1,7,1,2],['径向频率 n',1,12,1,3],['初始相位 φ',0,360,1,48,'°']],
['棱镜色散','Prism Dispersion','光学','白光穿过三棱镜，不同波长的光偏向不同的方向。','n₁ sin θ₁ = n₂ sin θ₂','固定入射角，增加色散系数，比较红光与紫光之间的夹角。这里用柯西公式近似玻璃的折射率，光线追踪至第二界面折射或反射。',['入射角',40,64,1,49,'°'],['红光折射率',1.42,1.58,.01,1.5],['色散系数 B',.002,.026,.001,.019,' μm²']],
['行星与卫星','Orbital Mechanics','天文','让一颗卫星绕过行星的光环，追踪它在椭圆轨道上忽快忽慢的运动。','M = E − e sin E,   T² ∝ a³ / Mₚ','把偏心率从零逐渐调高，比较卫星在近行点和远行点的速度。模型采用归一化单位，行星半径和环带按示意比例绘制。',['行星相对质量',.2,4,.1,1],['半长轴',245,360,1,305],['偏心率',0,.38,.01,.12]],
['双源干涉','Wave Interference','波动','两个波源以相同的频率振动。相遇的波在何处增强，又在何处抵消？','y = cos(kr₁ − ωt) + cos(kr₂ − ωt + φ)','将相位差调至 180°，观察两波源中垂线上的亮度。亮度表示瞬时位移，两个波源等幅，振幅保持恒定。',['半间距',50,260,5,155],['波长',22,125,1,49],['相位差',0,360,1,0,'°']],
['朱莉娅集','Julia Set','数学','从复平面上的每一个点出发，重复同一个运算。颜色记录了它逃离原点的速度。','zₙ₊₁ = zₙ² + c','调节常数 c 的实部和虚部，寻找从连通轮廓分裂为碎片的边界。深色区域对应 90 次迭代内仍未越过半径 2 的点。',['常数实部',-1.5,.5,.001,-.745],['常数虚部',-.9,.9,.001,.113],['放大倍数',.5,4,.05,1.12]],
['双摆与混沌','Double Pendulum','力学','一根摆杆下方再接一根摆杆。微小的初始偏差会把末端带往哪里？','L = T − V','两个摆球等重，初速度为零。画面从第 14 秒开始，循环展示 35 秒的数值轨迹。将上摆初始角改变 1°，比较轨迹分离的位置。',['上摆初始角',-180,180,1,135,'°'],['下摆初始角',-180,180,1,91,'°'],['摆杆长度',.45,1.12,.01,1,' m']],
['傅里叶合成','Fourier Synthesis','数学','一列旋转的小圆，将正弦波逐项叠加成方波。','f(t) = Σ sin((2k+1)t) / (2k+1)','从一个圆开始增加谐波项数。注意方波边缘的过冲，它会越来越窄，峰值却依旧清晰。',['谐波项数',1,25,1,6],['角速度',.2,4,.1,1],['显示周期',1,5,1,2]],
['李萨如曲线','Lissajous Curves','波动','两次相互垂直的简谐振动，在平面上留下闭合的轨迹。','x = A sin(at + δ),   y = B sin(bt)','把轨迹数量降到一条，令两个频率相等。观察相位差在零与四分之一周期之间变化时，轨迹怎样从直线展开成椭圆。',['水平频率',1,10,1,3],['垂直频率',1,10,1,4],['轨迹数量',1,80,1,38]]
]
const icons={search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',bookmark:'M5 3h14v18l-7-5-7 5z',arrow:'M3 12h18m-7-7 7 7-7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',pause:'M8 5v14M16 5v14',play:'M6 4v16l13-8z',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',down:'M12 2v14m-6-6 6 6 6-6M3 17v4h18v-4',close:'M5 5l14 14M19 5 5 19'}
function icon(k){return '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+(k==='pause'?3:1.7)+'" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+icons[k]+'"/></svg>'}
const $=x=>document.querySelector(x),main=$('main'),dlg=$('dialog'),defaults=i=>data[i].slice(6).map(x=>x[4]),order=[1,2,3,4,5,6,7,0],slides=[0,2,7]
$('.tools').innerHTML=$('.tools').innerHTML.replace(/@(search|bookmark)/g,(_,k)=>icon(k))
$('kbd').textContent=/Mac/.test(navigator.platform)?'⌘ K':'Ctrl K'
let id=0,slide=0,v,t=0,paused=false,cat='全部',hero,frame,toastTimer
let saved=JSON.parse(localStorage.saved||'[]'),records=JSON.parse(localStorage.records||'[]')
const btn=(act,k,title,cl='round')=>`<button class="${cl}" data-act="${act}" title="${title}" aria-label="${title}">${icon(k)}</button>`
function controls(){return '<div class="controls">'+([1,4].includes(id)?'':btn('pause',paused?'play':'pause',paused?'播放':'暂停'))+btn('full','full','全屏')+'</div>'}
function render(){
 dlg.close();cancelAnimationFrame(frame);stopRenderer()
 const route=location.hash.slice(1).split('/'),page=route[0],lab=page==='lab',notes=page==='notes'
 hero=!lab&&!notes&&page!=='library';t=0;paused=false
 document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('on',el.id===(hero?'home':notes?'notes':'lib')))
 id=hero?slides[slide]:Number(route[1])||0;if(!data[id])id=0
 let [name,en,type,desc,eq,hint,...params]=data[id];v=defaults(id)
 if(lab&&route[2]){let r=records.find(r=>r.key==route[2]&&r.id===id);if(r){v=r.v.slice();t=r.t;paused=true}}
 document.title=(lab?name:'万物解构')+' | Exploria'
 if(notes){main.innerHTML='<section class="library"><h2>实验记录</h2>'+ (records.map((r,i)=>`<div class="note row"><a href="#lab/${r.id}/${r.key}">${data[r.id][0]}<small>${new Date(r.key).toLocaleString()}　${r.v.map((x,j)=>data[r.id][6+j][0]+' '+x).join('　')}</small></a>${btn('remove'+i,'close','移除记录')}</div>`).join('')||'<div class="empty">在实验台保存参数和画面时间，即可从这里继续实验。</div><a class="primary" href="#library">浏览实验库</a>')+'</section>';return}
 if(lab){
 main.innerHTML=`<section class="lab"><div class="head"><h2><a href="#library">${icon('left')} ${name}</a><small>${en}</small></h2><div class="actions">${btn('save'+id,'bookmark','收藏',saved.includes(id)?'active':'')}<button data-act="export">${icon('down')} 导出图片</button></div></div><div class="workspace"><div class="stage"><canvas id="scene"></canvas>${controls()}</div><div class="panel"><div class="row">实验参数 ${btn('reset','reset','恢复默认')}</div>${params.map(([label,min,max,step,,unit],j)=>`<label><span class="row">${label}<output>${v[j]}${unit||''}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v[j]}" data-i="${j}"></label>`).join('')}<button class="primary" data-act="record">保存实验记录</button></div></div><div class="info"><h3>观察与思考</h3><div class="formula">${eq}</div><p>${hint}</p></div></section>`
 }else{
 main.innerHTML=(hero?`<section class="hero"><img class="artwork" src="media/cover${id}.webp" fetchpriority="high" alt=""><div class="intro"><div class="eyebrow">精选实验</div><h1>${name}</h1><div class="english">${en}</div><p>${desc}</p><div class="actions"><a class="primary" href="#lab/${id}">进入实验 ${icon('arrow')}</a><button data-act="read">${icon('book')} 实验原理</button></div></div><div class="pager">${btn('prev','left','上一项')}${btn('next','right','下一项')}<div class="track"><div style="width:${(slide+1)*100/3}%"></div></div></div>${controls()}</section>`:'')+`<section class="library"><div class="head"><h2>实验库<small>EXPERIMENTS</small></h2><div class="filters">${['全部','力学','光学','波动','天文','数学'].map(x=>`<button class="${cat===x?'on':''}" data-act="cat${x}">${x}</button>`).join('')}</div></div><div class="grid"></div></section>`
 cards()
 }
 animate()
}
function cards(){
 if(!$('.grid'))return
 $('.grid').innerHTML=order.filter(i=>cat==='全部'||data[i][2]===cat).map(i=>`<article class="card"><div class="cover"><a href="#lab/${i}" style="display:block;height:100%" aria-label="${data[i][0]}"><img src="media/card${i}.webp" loading="lazy" decoding="async" alt=""><span class="tag">${data[i][2]}</span></a>${btn('save'+i,'bookmark','收藏','mark '+(saved.includes(i)?'active':''))}</div><a href="#lab/${i}"><h3>${data[i][0]}</h3></a><br><small>${data[i][1]}</small></article>`).join('')
}

let worker, busy=false, pending=false, last=0, disabled=false
function stopRenderer(){
 worker?.terminate()
 worker=null
 busy=pending=false
 last=0
}
function paint(){
 const scene=$('#scene')
 if(!scene)return
 if(busy){pending=true;return}
 if(disabled||!window.Worker||!window.OffscreenCanvas||location.protocol==='file:'){
  draw(scene,id,v,t)
  return
 }
 if(!worker){
  worker=new Worker('renderer.js?v=2')
  worker.onmessage=({data:bitmap})=>{
   if(scene.width!==bitmap.width||scene.height!==bitmap.height){
    scene.width=bitmap.width;scene.height=bitmap.height
   }
   const ctx=scene.getContext('2d')
   ctx.globalCompositeOperation='copy'
   ctx.drawImage(bitmap,0,0);ctx.globalCompositeOperation='source-over'
   bitmap.close()
   busy=false
   if(pending){pending=false;paint()}
  }
  worker.onerror=()=>{disabled=true;stopRenderer();paint()}
 }
 busy=true
 worker.postMessage({id,v,t,w:scene.clientWidth,h:scene.clientHeight,d:devicePixelRatio})
}
function animate(now=0){
 if(!$('#scene'))return
 if(!now||(!busy&&now-last>=31)){
  if(now&&last)t+=Math.min(.1,(now-last)/1000)
  last=now;paint()
 }
 if(!paused&&![1,4].includes(id))frame=requestAnimationFrame(animate)
}
function toast(msg){$('#toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',1900)}
function modal(a){
 let [title,,,desc,eq,hint]=data[id]
 dlg.innerHTML=`<div class="head"><h3>${a==='read'?title:a==='search'?'搜索实验':'我的收藏'}</h3>${btn('close','close','关闭')}</div>`+(a==='read'?`<p>${desc}</p><div class="formula">${eq}</div><p>${hint}</p><a class="primary" href="#lab/${id}">进入实验</a>`:(a==='search'?'<input autofocus placeholder="实验名称或学科">':'')+'<div id="results"></div>')
 function results(q=''){$('#results').innerHTML=(a==='saved'?saved:order).filter(i=>data[i].slice(0,3).join('').toLowerCase().includes(q.trim().toLowerCase())).map(i=>`<a class="row" href="#lab/${i}">${data[i][0]}<small>${data[i][2]}</small></a>`).join('')||'<p>'+(a==='saved'?'点击实验封面的书签即可收藏。':'没有找到匹配的实验。')+'</p>'}
 if(a!=='read')results();if(a==='search')$('dialog input').oninput=e=>results(e.target.value)
 dlg.showModal()
}
document.onclick=async ev=>{
 if(ev.target.closest('a'))dlg.close()
 let el=ev.target.closest('button');if(!el)return
 let a=el.dataset.act
 if(['search','saved','read'].includes(a))return modal(a)
 if(a==='close')dlg.close()
 if(a==='next'||a==='prev'){slide=(slide+(a==='next'?1:2))%3;render()}
 if(a==='pause'){paused=!paused;cancelAnimationFrame(frame);el.outerHTML=btn('pause',paused?'play':'pause',paused?'播放':'暂停');if(hero)$('.artwork').style.animationPlayState=paused?'paused':'running';else if(!paused)animate()}
 if(a==='full'){if(document.fullscreenElement)await document.exitFullscreen();else await el.closest('.hero,.stage').requestFullscreen();paint()}
 if(a.startsWith('cat')){cat=a.slice(3);$('.filters .on').classList.remove('on');el.classList.add('on');cards()}
 if(/^save\d/.test(a)){let i=+a.slice(4);if(saved.includes(i))saved=saved.filter(j=>j!==i);else saved.push(i);localStorage.saved=JSON.stringify(saved);el.classList.toggle('active');toast(saved.includes(i)?'已收藏':'已取消收藏')}
 if(a==='reset'){if(location.hash.split('/').length>2)location.hash='lab/'+id;else render()}
 if(a==='record'){records.unshift({id,v:[...v],t,key:Date.now()});localStorage.records=JSON.stringify(records);toast('已保存到本机实验记录')}
 if(a.startsWith('remove')){records.splice(+a.slice(6),1);localStorage.records=JSON.stringify(records);render()}
 if(a==='export'){let link=document.createElement('a');link.download=data[id][0]+'.png';let canvas=$('#scene'),ctx=canvas.getContext('2d');ctx.save();ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#0e1118';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();link.href=canvas.toDataURL();link.click()}
}
main.oninput=ev=>{let j=+ev.target.dataset.i;v[j]=+ev.target.value;ev.target.parentNode.querySelector('output').value=v[j]+(data[id][6+j][5]||'');if(paused||[1,4].includes(id))paint()}
window.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();modal('search')}}
window.onhashchange=()=>{render();scrollTo(0,0)}
window.onresize=paint
render()
