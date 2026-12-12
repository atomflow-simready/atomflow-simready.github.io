
const times={"microwave": [2.1, 2.8, 4.8, 6.2], "breaker": [0.083333, 2.4, 4.716667, 7.033333], "wash": [0.05, 0.77, 1.32, 2.03], "skirt": [0.08, 1.8, 2.15, 2.5], "top": [0.08, 1.42, 1.76, 2.25], "foil": [0.54, 0.78, 1.09, 1.4]}
const $=s=>document.querySelector(s),v=$('dialog video'),dlg=$('dialog')
let zh=location.search.includes('lang=zh'),filter=0,active=0,mode=0
const t=(a,b)=>zh?b:a
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const arrow=icon('M4 12h16m-7-7 7 7-7 7'),play='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3v18l16-9z"/></svg>'
const logo='<a class="brand" href="#home" aria-label="AtomFlow"><img src="media/atomflow.jpg" alt="AtomFlow"></a>' 
const data=()=>[
['microwave',1,t('Microwave oven','微波炉'),t('Watch the door swing open and latch magnetically as it closes. Four joint parameter sets.','观察炉门开启与闭合时的磁吸效果，含 4 组关节参数。')],
['breaker',1,t('Residual-current device','漏电保护器'),t('Inspect switch rotation and button travel under nonlinear damping. Three joint parameter sets.','查看非线性阻尼下的开关转动与按键行程，含 3 组关节参数。')],
['wash',2,t('Body wash bottle','沐浴露包装'),t('See how the bottle wall deforms under localized pressure during a squeeze.','观察挤压时瓶壁的局部形变，适用于抓取与挤压测试。')],
['skirt',2,t('Skirt','裙子'),t('Follow the folds as the skirt gathers and the fabric bunches together.','观察裙摆聚拢时布料的折叠与褶皱变化。')],
['top',2,t('Blouse','上衣'),t('Track changes in the sleeves and body as the garment folds.','观察折叠过程中袖口与衣身的形态变化。')],
['foil',2,t('Aluminum foil bowl','锡纸碗'),t('Examine bending and permanent creases as the thin foil wall buckles.','查看薄壁铝箔受压弯折、屈曲及形成永久折痕的过程。')]]
const types=()=>[t('All samples','全部样例'),t('Articulated','铰接物体'),t('Deformable','柔性物体')]
function cards(){
$('#filters').innerHTML=types().map((x,i)=>`<button aria-pressed="${filter===i}" onclick="filter=${i};cards();$('#filters').children[filter].focus({preventScroll:true})">${x}</button>`).join('')
const duration=[['0:08','0:31'],['0:14','0:14'],['0:02','0:14'],['0:04','0:14'],['0:04','0:14'],['0:02','0:14']]
$('#list').innerHTML=data().map(([id,k,name,body],i)=>{
 if(filter && filter!==k)return ''
 const preview=m=>{
  const label=m?t('Appearance','外观渲染'):t('Simulation','物理仿真')
  return `<button class="thumb" aria-label="${name} · ${label}" onclick="show(${i},${m})"><img loading="${i?'lazy':'eager'}" src="media/${id}-${m?'render':'sim'}.jpg" alt=""><span><i>${play}</i>${label}</span><b>${duration[i][m]}</b></button>`
 }
 return `<article class="sample"><div><small>0${i+1} &nbsp;/&nbsp; ${types()[k]}</small><h3>${name}</h3><p>${body}</p></div>${preview(1)}${preview(0)}</article>`
}).join('')
}
function draw(){
document.documentElement.lang=zh?'zh':'en'
document.title=t('SimReady Assets','SimReady 仿真资产')+' | AtomFlow'
const samples=t('Asset demos','资产样例'),uses=t('Applications','功能与应用')
const applications=zh?[
['具身强化学习','在仿真引擎中设置观测、动作、奖励和重置条件，训练机器人开门、按压开关或折叠衣物。'],
['操作策略评估','从相同初始状态出发，对比抓取与挤压策略。可根据环境提供的数据评估任务成功率和接触力。'],
['物理参数调试','调整关节阻尼、摩擦和材料刚度，观察门体运动、瓶壁凹陷或布料褶皱的变化。'],
['材质渲染','结合材质绑定和纹理，在不同光照与视角下检查织物、塑料和金属的表面细节。'],
['交互回放与调试','如资产含回放输入，可重放外力、固定点或关节指令，比较更换求解器或控制策略后的结果。'],
['合成数据生成','在支持相应传感器与标注的引擎中配置相机，采集彩色图像、深度图和分割掩码。']]:[
['Embodied reinforcement learning','Define observations, actions, rewards and resets in a simulator. Train policies to open doors, press switches or fold clothing.'],
['Manipulation evaluation','Compare grasping and squeezing strategies from the same starting state. Measure task success and contact forces where available.'],
['Physics tuning','Vary damping, friction and stiffness to study how a door swings, a bottle dents or a garment folds.'],
['Material rendering','Inspect fabric, plastic and metal surfaces under different lighting and camera angles using material bindings and textures.'],
['Replay and debugging','For assets with replay inputs, reapply forces, pins or joint commands to isolate the effects of a solver or controller change.'],
['Synthetic data generation','Configure cameras in a compatible engine to capture RGB images, depth maps and segmentation masks with supported sensors and annotators.']]
const usesIcons=['M4 7h16v13H4zM12 3v4M8 12v2m8-2v2M1 11v5m22-5v5','M3 13l6 6L21 5M3 5h6M21 19h-6','M2 6h5m4 0h11M2 18h11m4 0h5M7 4h4v4H7zM13 16h4v4h-4z','M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5','M3 4v6h6M3 10a9 9 0 1 1 2 8M12 7v5l4 2','M2 6h5l2-3h6l2 3h5v14H2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0']
$('#site').innerHTML=`<header><div class="wrap flex">${logo}<nav><a href="#home">${t('Overview','概览')}</a><a href="#samples">${samples}</a><a href="#uses">${uses}</a></nav>
<div class="tools"><button onclick="switchLang()">${icon('M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3Q4 12 12 21Q20 12 12 3')} ${t('中文','English')}</button></div></div></header>
<div id="home" class="hero"><div class="wrap">
<div class="copy"><div class="eyebrow">${t('Robotics  /  Embodied AI','机器人  /  具身智能')}</div>
<h1>SimReady<br><span>${t('Assets','仿真资产')}</span></h1>
<p>${t('Explore USD assets for robotic manipulation. See how hinges move, fabrics fold and packaging deforms under pressure.','面向机器人操作的 USD 仿真资产。观察铰链开合、织物折叠与包装受压时的形变。')}</p>
<div class="actions"><a href="#samples" class="btn">${t('Explore assets','浏览资产')}${arrow}</a><button class="watch" onclick="show(3,0)">${play}${t('Watch cloth simulation','观看织物仿真')}</button></div></div>
<figure class="demo">
<div class="cinema"><img fetchpriority="high" src="media/garment.webp" alt="${t('Two robotic arms lifting a cotton T-shirt by its shoulders','双机械臂夹住棉质 T 恤的肩部并提起衣物')}"></div>
<figcaption><span>${t('Dual-arm garment manipulation','双臂协同抓取衣物')}</span><span>${t('AI-generated illustration','AI 生成示意图')}</span></figcaption></figure>
</div></div>
<main><section id="samples" class="wrap"><div class="flex heading"><div><div class="eyebrow">${t('Asset demos','资产演示')}</div><h2>${t('Assets in motion','仿真样例')}</h2></div><div class="tabs" id="filters"></div></div><div id="list"></div></section>
<section id="uses"><div class="wrap"><div class="eyebrow">${uses}</div><h2>${t('Robotics workflows','机器人仿真应用')}</h2>
<div class="grid">${applications.map(([a,b],i)=>`<article>${icon(usesIcons[i])}<h3>${a}</h3><p>${b}</p></article>`).join('')}</div>
<p class="note">${t('Simulation requires compatible USD import, physics solvers and task configuration.','使用时需在仿真引擎中配置兼容的 USD 导入流程、物理求解器和任务环境。')}</p></div></section></main>
<footer><div class="wrap flex">${logo}<a href="#home">${t('Back to top','回到顶部')} ↑</a></div></footer>`
cards()
}
function switchLang(){let anchor=['uses','samples','home'].find(id=>$('#'+id).getBoundingClientRect().top<150)||'home',offset=$('#'+anchor).getBoundingClientRect().top;zh=!zh;const url=new URL(location.href);url.search=zh?'?lang=zh':'';if(location.protocol!=='file:')history.replaceState(null,'',url);draw();window.scrollBy({top:$('#'+anchor).getBoundingClientRect().top-offset,behavior:'instant'})}
function show(i,m){
active=i;mode=m
const [id,,name]=data()[i]
if(!dlg.open){dlg.showModal();document.body.style.overflow='hidden'}
$('#title').textContent=name
$('#close').ariaLabel=t('Close','关闭')
const speedSelect=$('select')
speedSelect.options[2].value='1'
speedSelect.options[2].textContent=t('1× Original','1× 原速')
speedSelect.value='1'
v.pause()
v.defaultPlaybackRate=1
$('#speed').textContent=t('Speed','播放速度')
$('#modes').innerHTML=[t('Physics','物理仿真'),t('Render','外观渲染')].map((x,k)=>`<button aria-pressed="${k===m}" onclick="show(active,${k})">${x}</button>`).join('')
$('#frames').innerHTML=m?'':times[id].map((s,k)=>`<button aria-label="${t('Pause at','暂停于')} ${s.toFixed(2)}s" onclick="v.pause();v.currentTime=${s}"><img src="media/${id}-sequence-${k}.jpg" alt=""><span>${s.toFixed(2)}s</span></button>`).join('')
v.poster="media/"+id+(m?"-render":"-sim")+".jpg";v.src='media/'+id+(m?'-render':'-sim')+'.mp4';v.playbackRate=1;v.play().catch(()=>{})
}
$('select').onchange=e=>v.playbackRate=parseFloat(e.target.value)
v.onratechange=()=>{const idx=Array.from($('select').options).findIndex(o=>parseFloat(o.value)===v.playbackRate);if(idx>=0)$('select').selectedIndex=idx}
$('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}}
dlg.onclose=()=>{v.pause();v.removeAttribute('poster');v.removeAttribute('src');v.load();document.body.style.overflow=''}
draw()
