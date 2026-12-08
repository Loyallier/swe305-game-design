(()=>{"use strict";
const {roles,nodes}=window.GUIDE, byId=Object.fromEntries(nodes.map(n=>[n.id,n])), main=document.querySelector("main"), game="https://github.com/Loyallier/magnetic_momentum", site="https://github.com/Loyallier/swe305-game-design";
const h=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=n=>n.start===n.end?("12 月 "+n.end+" 日"+(n.slot?" · "+n.slot:"")):("12 月 "+n.start+"–"+n.end+" 日"), roleOf=n=>n.id[0];
const downstream=n=>nodes.filter(x=>x.deps.includes(n.id));
const link=n=>'<a class="dep" href="#role/'+roleOf(n)+'/'+n.id+'"><b>'+n.id+'</b>'+h(n.title)+'</a>';
const links=ns=>ns.length?'<div class="links">'+ns.map(link).join("")+'</div>':'<span class="muted">无须等待其他交付。</span>';
const table=(headers,rows)=>'<div class="table-wrap"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+h(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+h(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
const issueUrl=(title,body)=>game+'/issues/new?'+new URLSearchParams({title,body}).toString();
const head=(k,t,p)=>'<div class="page-head"><div class="eyebrow">'+h(k)+'</div><h1>'+h(t)+'</h1><p class="lead">'+h(p)+'</p></div>';
function stored(){try{return localStorage.getItem("mm-role")}catch{return null}}
function setRole(r){try{localStorage.setItem("mm-role",r)}catch{}}
function rolesPage(){
const saved=stored();
main.innerHTML='<div class="hero"><div><div class="eyebrow">SWE 305 / ASSIGNMENT 2</div><h1>Magnetic Momentum<br>开发指南</h1><p class="lead">用磁力操纵角色、箱子与守卫，在四个工业场景中探索、解谜并抵达出口。五人共享一个 Unity 工程，独立制作组件，分批交付。</p></div><div class="datebox"><span class="muted">最终提交</span><strong>12 月 18 日 23:59</strong><p>9 日 · 半天前置准备</p><p>10–15 日 · 开发与整合</p><p>16–18 日 · 验收与提交</p></div></div><div class="row"><h2 style="margin:0">选择你的角色</h2>'+(roles[saved]?'<a class="btn quiet" href="#role/'+saved+'">继续我的流程 · '+saved+'</a>':'')+'</div><p class="muted">先阅读完整职责，再选择有兴趣的岗位。选择仅保存在本机；正式分工由团队确定。A 为组长岗位。</p><div class="roles">'+Object.entries(roles).map(([id,r])=>'<article class="role"><div><div class="role-head"><span class="letter">'+id+'</span><div><h2>'+h(r.name)+'</h2><div class="en">'+h(r.en)+'</div></div></div><p>'+h(r.desc)+'</p><p class="mini">工作侧重：'+h(r.work)+'</p></div><div><ul>'+r.tasks.map(t=>'<li>'+h(t)+'</li>').join("")+'</ul><div class="role-bottom"><button class="'+(id==="A"?"quiet":"primary")+'" data-role="'+id+'">'+(id==="A"?"查看组长流程":"选择 / 查看流程")+'　→</button>'+(id===saved?'<span class="role-note">当前浏览角色</span>':'')+'</div></div></article>').join("")+'</div><section class="section"><h2>公共入口</h2><div class="section-nav"><a href="#schedule">全员交付甘特图</a><a href="#shared">团队规则与六类约定</a><a href="#design">游戏规则及关卡</a><a href="#issues">问题、报告与贡献记录</a><a href="#git">GitHub 操作</a></div></section>';
}
function nodeCard(n,open=false){
const ds=n.deps.map(x=>byId[x]), children=downstream(n);
return '<details class="node" id="node-'+n.id+'" '+(open?'open':'')+'><summary><div class="node-date"><b>'+n.id+'</b>'+h(date(n))+'</div><div><div class="node-title">'+h(n.title)+'</div><div class="node-out">产出：'+h(n.out)+'</div><div class="node-users">交付给：'+h(n.users)+'</div></div></summary><div class="node-body"><h4>具体怎么做</h4><p>'+h(n.doit)+'</p><h4>完成标准</h4><p>'+h(n.accept)+'</p><h4>完成前需要的成果</h4>'+links(ds)+(children.length?'<h4 style="margin-top:13px">支持的后续节点</h4>'+links(children):'')+(n.ref?'<p style="margin:14px 0 0"><a href="'+(n.ref==="git"?"#git":n.ref==="docs"?"#issues/docs":"#shared/"+n.ref)+'">打开对应规则或填写模板 →</a></p>':'')+'</div></details>';
}
function workflow(r,id){
if(!roles[r])return rolesPage();
const rr=roles[r], all=nodes.filter(n=>roleOf(n)===r), prep=all.filter(n=>n.start===9), dev=all.filter(n=>n.start!==9);
let rest=dev.map(n=>nodeCard(n,n.id===id)).join("");
if(r==="D"){
const lane=(ids,title)=>'<div><div class="path-label">'+title+'</div>'+ids.map(x=>nodeCard(byId[x],x===id)).join("")+'</div>';
rest='<div class="two-path">'+lane(["D4","D6"],"守卫行为路径")+lane(["D5","D7"],"游戏流程路径")+'</div>'+nodeCard(byId.D8,id==="D8");
}
main.innerHTML='<a class="back" href="#roles">← 返回角色选择</a><div class="page-head" style="margin-top:18px"><div class="eyebrow">MY WORKFLOW / '+r+'</div><h1>'+r+' · '+h(rr.name)+'</h1><p class="lead">'+h(rr.desc)+'</p><p class="mini">展开节点查看具体操作、完成标准及依赖。日期表示交付目标；依赖未完成时，可以先用占位对象开展工作。</p></div><div class="flow"><div class="phase"><h2>前置工作</h2><span>12 月 9 日 · 半天</span></div>'+prep.map(n=>nodeCard(n,n.id===id||(!id&&n===prep[0]))).join("")+'<div class="phase"><h2>开发与交付</h2><span>12 月 10 日起</span></div>'+rest+'<div class="note">各成员同时保留关键 Commit、截图及真实修复记录。交付后由组长验收；问题由对应负责人修复。<a href="#issues/docs">报告与个人贡献要求</a></div></div>';
if(id)requestAnimationFrame(()=>{const e=document.getElementById("node-"+id);if(e){e.open=true;e.scrollIntoView({block:"start",behavior:"auto"})}});
}
let filter="all",selected=null;
function schedule(){
main.innerHTML=head("02 / DELIVERY SCHEDULE","全员交付甘特图","9 日仅准备，10 日开始正式开发。每个条形的末端是交付日期；点击节点查看其前置成果和后续任务。")+ '<div class="note">16 日功能冻结：停止新增机制。17 日完成最终 Build、报告、截图和演示资料；18 日 23:59 前提交。计划为阶段性目标，首次联调后可调整。</div><div class="schedule-controls" id="filters">'+["all","A","B","C","D","E"].map(x=>'<button data-filter="'+x+'" aria-pressed="'+(filter===x)+'">'+(x==="all"?"全员":x+" · "+roles[x].name)+'</button>').join("")+'<button data-clear>清除依赖高亮</button></div><p class="mobile-note mini">向右滑动可查看全部日期。</p><div class="gantt-wrap"><div class="gantt" id="chart"></div></div><div class="g-legend"><span><i class="dot" style="background:#787e79"></i>前置准备</span><span><i class="dot" style="background:#66856f"></i>开发交付</span><span><i class="dot" style="background:#8b785b"></i>收尾</span><span><i class="dot" style="background:#a47942"></i>所需成果</span><span><i class="dot" style="background:#4b7185"></i>后续依赖</span></div><div class="g-detail" id="g-detail" aria-live="polite"></div><section class="section"><h2>关键交付路径</h2>'+table(["交付","支持后续工作"],[["9 日 · A1–E3","工程、函数接口、对象尺寸、美术和 UI 规格 → 全员开工"],["10 日 · A4 / B4","关卡模板 → 四关；磁力目标组件 → C4 箱子、D4 守卫"],["11 日 · B5 / C4 / D4 / D5 / E4","实测玩家参数、环境、守卫原型、星星出口、基础外观 → 关卡配置"],["12 日 · A5 / B6 / C5 / E5","重置、玩家状态、压力板升降梯、正式 UI → C6、D6、D7"],["13 日 · C6 / D6 / D7 / B7","运输、完整守卫、流程 UI、第一关 → 关卡整合"],["14 日 · C7 / D8 / E6 / B8","第二三关、表现资源、前三关测试 Build → A6"],["15 日 · A6","第四关与全游戏 → 综合验收"],["16–18 日 · E7 / B9 / A7","美化、最终 Build、全部提交材料"]])+'</section>';
drawGantt();
}
function drawGantt(){
const chart=document.getElementById("chart");if(!chart)return;
const n=byId[selected], incoming=new Set(n?.deps||[]), outgoing=new Set(n?downstream(n).map(x=>x.id):[]);
const days=Array.from({length:10},(_,i)=>'<div class="g-day '+(i===0?"prep":i===7?"freeze":"")+'" style="grid-column:'+(i+2)+'">'+(i+9)+'</div>').join("");
const lines=(filter==="all"?Object.keys(roles):[filter]).map(r=>'<div class="g-row group">'+r+' · '+h(roles[r].name)+'</div>'+nodes.filter(x=>roleOf(x)===r).map(x=>{
const cls=[x.start===9?"prep":x.end>=16?"final":"",selected?(x.id===selected?"sel":incoming.has(x.id)?"in":outgoing.has(x.id)?"out":"dim"):""].join(" ");
return '<div class="g-row"><div class="g-label"><b>'+x.id+'</b><a href="#role/'+r+'/'+x.id+'">'+h(x.title)+'</a></div>'+Array.from({length:10},(_,i)=>'<div aria-hidden="true" class="g-day '+(i===0?"prep":i===7?"freeze":"")+'" style="grid-column:'+(i+2)+'"></div>').join("")+'<button aria-label="'+h(x.id+" "+x.title+" "+date(x))+'" title="'+h(x.title+" · "+date(x))+'" data-node="'+x.id+'" class="g-bar '+cls+'" style="grid-column:'+(x.start-7)+' / '+(x.end-6)+'">'+x.id+'</button></div>'
}).join("")).join("");
chart.innerHTML='<div class="g-row g-head"><div class="g-label">任务 / 12 月</div>'+days+'</div>'+lines;
const detail=document.getElementById("g-detail");
detail.innerHTML=n?'<div class="eyebrow">'+n.id+' · '+h(date(n))+'</div><h3>'+h(n.title)+'</h3><p>'+h(n.out)+'</p><h4>完成前所需的成果</h4>'+links(n.deps.map(x=>byId[x]))+'<h4 style="margin-top:12px">支持的后续节点</h4>'+links(downstream(n))+'<p style="margin:12px 0 0"><a href="#role/'+roleOf(n)+'/'+n.id+'">查看完整任务与验收 →</a></p>':'<h3>点击任意任务条</h3><p class="muted">在这里查看该成果的前置依赖及后续使用者。选择全员可同时查看跨角色依赖。</p>';
}
const {templates,sharedIntro,designHtml,docsHtml,gitHtml,docsTemplate,contribution}=window.PUBLIC_GUIDE;
const tsv=t=>[t.heads,...t.rows].map(r=>r.join("\t")).join("\n");
const mdTable=t=>"| "+t.heads.join(" | ")+" |\n| "+t.heads.map(()=>"---").join(" | ")+" |\n"+t.rows.map(r=>"| "+r.join(" | ")+" |").join("\n");
function shared(key){
main.innerHTML=head("03 / SHARED AGREEMENTS","公共协作约定","所有成员使用同一份规则和规格；各类别主负责人汇总相关成员填写的信息。")+sharedIntro+'<section class="section"><h2>六类填写模板</h2><p>9 日完成关键约定。每个模板可复制到共享表格或作为 GitHub Issue 发布；空白是待填写项，示例不是正式接口。主负责人在游戏仓库创建一条对应 Issue，在同一条讨论中补充结果，避免重复记录。</p>'+Object.entries(templates).map(([id,t])=>'<details class="accordion" id="template-'+id+'" '+(key===id?'open':'')+'><summary>'+h(t.title)+' <span class="mini"> · '+h(t.owner)+'</span></summary><div class="inside"><p>'+h(t.desc)+'</p>'+table(t.heads,t.rows)+'<div class="template-actions"><button data-copy="'+id+'">复制表格</button><button data-download="'+id+'">下载 TSV</button><a class="btn quiet" target="_blank" rel="noopener" href="'+h(issueUrl("[协作约定] "+t.title,"负责人："+t.owner+"\n\n"+t.desc+"\n\n"+mdTable(t)))+'">在游戏仓库填写 / 讨论 →</a><span class="status" id="status-'+id+'" role="status"></span></div></div></details>').join("")+'</section><section class="section"><h2>日常开发</h2><ol class="checklist"><li>在自己的场景中开发；依赖未到时使用占位对象。正式场景由对应关卡负责人维护。</li><li>可复用对象做成 Prefab；开放关卡需要调整的 Inspector 参数和对象引用。</li><li>E 制作视觉子 Prefab、动画、特效、音频及 UI；功能负责人将其接入逻辑。</li><li>允许调整关卡内实例参数；公共 Prefab 的默认值由原负责人维护。跨模块约定变动前通知受影响成员。</li><li>分批交付实际成果、最小使用示例和关键证据；组长按个人流程节点验收，问题由所属负责人修复。</li></ol></section>';
if(key)requestAnimationFrame(()=>document.getElementById("template-"+key)?.scrollIntoView());
}
function design(){main.innerHTML=head("04 / GAME DESIGN","游戏规则与关卡","依据 Magnetic Momentum 设计文档。开发中的暂定数值与尚未明确的边界规则在公共约定中维护。")+designHtml;}
function issues(part){main.innerHTML=head("05 / ISSUES & DOCUMENTATION","问题与材料","问题讨论和材料记录使用私有游戏仓库或团队授权的共享文档，避免在公开 Pages 发布个人信息。")+'<section class="section"><h2>待解决问题</h2><p>发现遗漏、接口冲突或 Bug 时，记录具体问题、复现方式、影响节点、相关成员、负责人及需要解决的时间。解决后更新原规则、接口或任务，并关闭 Issue。</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="'+game+'/issues">查看共享问题 →</a><a class="btn" target="_blank" rel="noopener" href="'+h(issueUrl("[待解决] ","问题与复现步骤：\n\n影响节点（例如 C6）：\n\n相关成员：\n负责人：\n需解决日期：\n\n解决方案与证据："))+'">提交新问题 →</a></div><p class="mini">需登录并有游戏仓库访问权；若 Issues 未启用，由组长在游戏仓库 Settings 中开启。此网站不存储共享状态。</p></section>'+docsHtml;if(part==="docs")requestAnimationFrame(()=>document.getElementById("docs")?.scrollIntoView());}
function git(){main.innerHTML=head("06 / VERSION CONTROL","GitHub 操作","使用同一个 Unity 项目，组长维护 main；每人使用自己的开发分支。不要把本网站仓库当作游戏工程。")+'<p><a class="btn primary" href="'+game+'" target="_blank" rel="noopener">打开 Unity 游戏仓库 →</a> <a class="btn quiet" href="'+site+'" target="_blank" rel="noopener">网页源码仓库</a></p>'+gitHtml;}
async function copy(txt,el){try{await navigator.clipboard.writeText(txt);if(el)el.textContent="已复制"}catch{const ta=document.createElement("textarea");ta.value=txt;document.body.append(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch{}ta.remove();if(el)el.textContent=ok?"已复制":"复制失败，请选中文字手动复制"}}
function download(key){const t=templates[key],url=URL.createObjectURL(new Blob(["\uFEFF"+tsv(t)],{type:"text/tab-separated-values;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=key+".tsv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
document.addEventListener("click",e=>{
const b=e.target.closest("button");if(!b)return;
if(b.dataset.role){setRole(b.dataset.role);location.hash="role/"+b.dataset.role}
if(b.dataset.filter){filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.filter===filter)));drawGantt()}
if(b.hasAttribute("data-clear")){selected=null;drawGantt()}
if(b.dataset.node){selected=selected===b.dataset.node?null:b.dataset.node;drawGantt();document.querySelector('[data-node="'+b.dataset.node+'"]')?.focus({preventScroll:true})}
if(b.dataset.copy){copy(tsv(templates[b.dataset.copy]),document.getElementById("status-"+b.dataset.copy))}
if(b.dataset.download)download(b.dataset.download);
if(b.dataset.copytext){const txt=b.dataset.copytext==="log"?docsTemplate:contribution;const s=document.createElement("span");s.className="status";s.setAttribute("role","status");b.after(s);copy(txt,s)}
});
function route(){const [page,arg,id]=location.hash.slice(1).split("/");document.querySelectorAll("nav a").forEach(a=>{const active=a.getAttribute("href")==="#"+(page==="role"||!page?"roles":page);active?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});window.scrollTo(0,0);switch(page){case"role":workflow(arg,id);break;case"schedule":schedule();break;case"shared":shared(arg);break;case"design":design();break;case"issues":issues(arg);break;case"git":git();break;default:rolesPage()}}
window.addEventListener("hashchange",route);route();
})();