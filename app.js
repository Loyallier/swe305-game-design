(()=>{"use strict";
const {roles,nodes}=window.GUIDE, byId=Object.fromEntries(nodes.map(n=>[n.id,n])), main=document.querySelector("main"), game="https://github.com/Loyallier/magnetic_momentum", site="https://github.com/Loyallier/swe305-game-design";
const h=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const roleOf=n=>n.id[0], dates=n=>n.periods.map(([a,b,k])=>(a===b?a+" 日":a+"–"+b+" 日")+(k==="support"?"（接入与修复）":"")).join("；");
const doc="https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit",sheet="https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit";
const resources={urgent:[doc+"?tab=t.ksx1cm2ywriy","07 欠账与整改清单"],repo:[game,"GitHub 游戏仓库"],agreement:[doc+"?tab=t.0","公共协作约定"],rules:[doc+"?tab=t.9vbhkjl8zvfr","游戏规则"],ai:[doc+"?tab=t.66gzpuvn98h","开发协作与 AI"],testGuide:[doc+"?tab=t.3fet7mx1qzll","测试与验收"],report:[doc+"?tab=t.sv52nrc092s8","报告与演示要求"],testing:[sheet+"#gid=0","Testing & Fixes"],log:[sheet+"#gid=101","Development Log"],assets:[sheet+"#gid=102","Asset Credits"],contribution:[sheet+"#gid=103","Team Contribution"],git:["#git","GitHub 操作指南"],design:["#design","四关详细设计"]};
const agreementUrl=resources.agreement[0];
const anchor=(url,label,cls="")=>'<a'+(cls?' class="'+h(cls)+'"':'')+' href="'+h(url)+'"'+(url.startsWith("https:")?' target="_blank" rel="noopener"':'')+'>'+h(label)+'</a>';
const resLink=(k,label)=>resources[k]?anchor(resources[k][0],label||resources[k][1]):h(label||"");
const taskHref=n=>"#role/"+roleOf(n)+"/"+n.id;
const bullet=items=>'<ul class="task-list">'+items.map(s=>'<li>'+h(s)+'</li>').join("")+'</ul>';
const milestones=nodes.flatMap(n=>n.milestones.map(m=>({...m,id:n.id,role:roleOf(n)})));
const table=(headers,rows)=>'<div class="table-wrap"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+h(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+h(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
const issueUrl=(title,body)=>game+'/issues/new?'+new URLSearchParams({title,body}).toString();
const head=(k,t,p)=>'<div class="page-head"><div class="eyebrow">'+h(k)+'</div><h1>'+h(t)+'</h1><p class="lead">'+h(p)+'</p></div>';
function stored(){try{return localStorage.getItem("mm-role")}catch{return null}}
function setRole(r){try{localStorage.setItem("mm-role",r)}catch{}}
// Local checklist only; never publishes a completion status to the team.
const progressKey="mm-progress-v3";
function loadProgress(){try{const a=JSON.parse(localStorage.getItem(progressKey)||"[]");return new Set(Array.isArray(a)?a.filter(id=>typeof id==="string"&&byId[id]):[])}catch{return new Set()}}
let completed=loadProgress();
const isDone=id=>completed.has(id);
function setDone(id,value){if(!byId[id])return false;value?completed.add(id):completed.delete(id);try{localStorage.setItem(progressKey,JSON.stringify([...completed]));return true}catch{return false}}
function progressLabel(r){const own=nodes.filter(n=>roleOf(n)===r),count=own.filter(n=>isDone(n.id)).length;return "已完成 "+count+" / "+own.length+" 项"}
function updateProgress(id,value){
const saved=setDone(id,value);
const e=document.getElementById("node-"+id);
if(e){
e.classList.toggle("is-done",value);e.classList.toggle("is-collapsed",value);
const box=e.querySelector("[data-task-done]");if(box)box.checked=value;
const status=e.querySelector(".task-state");if(status)status.textContent=value?"已完成":"未完成";
const toggle=e.querySelector("[data-task-peek]");if(toggle){toggle.textContent="查看任务";toggle.setAttribute("aria-expanded","false")}
const detail=e.querySelector(".task-expand");if(detail&&value)detail.open=false;
}
document.querySelectorAll('.personal-gantt [data-progress-id="'+id+'"]').forEach(el=>el.classList.toggle("is-done",value));
const counter=document.getElementById("personal-progress");if(counter)counter.textContent=progressLabel(roleOf(byId[id]));
const storageNote=document.getElementById("progress-note");if(storageNote)storageNote.textContent=saved?"完成状态仅保存在当前浏览器，不会同步给其他成员。":"当前浏览器无法保存状态；本次打开页面内仍可使用。";
}
function rolesPage(){
const saved=stored();
main.innerHTML='<div class="hero"><div><div class="eyebrow">SWE 305 / ASSIGNMENT 2</div><h1>Magnetic Momentum<br>开发指南</h1><p class="lead">用磁力操纵角色、箱子与守卫，在四个工业场景中探索、解谜并抵达出口。五人共享一个 Unity 工程，独立制作组件，分批交付。</p></div><div class="datebox"><span class="muted">最终提交</span><strong>12 月 18 日 23:59</strong><p>9 日 · 半天前置准备</p><p>10–15 日 · 开发与整合</p><p>16–18 日 · 验收与提交</p></div></div><div class="row"><h2 style="margin:0">选择你的角色</h2>'+(roles[saved]?'<a class="btn quiet" href="#role/'+saved+'">继续我的流程 · '+saved+'</a>':'')+'</div><p class="muted">先阅读完整职责，再选择有兴趣的岗位。选择仅保存在本机；正式分工由团队确定。A 为组长岗位。</p><div class="roles">'+Object.entries(roles).map(([id,r])=>'<article class="role"><div><div class="role-head"><span class="letter">'+id+'</span><div><h2>'+h(r.name)+'</h2><div class="en">'+h(r.en)+'</div></div></div><p>'+h(r.desc)+'</p><p class="mini">工作侧重：'+h(r.work)+'</p></div><div><ul>'+r.tasks.map(t=>'<li>'+h(t)+'</li>').join("")+'<li class="tester">'+h(r.tester)+'</li></ul><div class="role-bottom"><button class="'+(id==="A"?"quiet":"primary")+'" data-role="'+id+'">'+(id==="A"?"查看组长流程":"选择 / 查看流程")+'　→</button>'+(id===saved?'<span class="role-note">当前浏览角色</span>':'')+'</div></div></article>').join("")+'</div><section class="section"><h2>公共入口</h2><div class="section-nav"><a href="level-studio/" target="_blank" rel="noopener">在线关卡设计器</a><a href="#schedule">交付计划</a><a href="#shared">协作约定</a><a href="#reference">参考资料</a><a href="#issues">待解决问题</a><a href="https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit" target="_blank" rel="noopener">团队 Google 共享文档</a><a href="https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit" target="_blank" rel="noopener">团队 Google Sheet</a></div></section>';
}
function delivery(n){
return '<ul class="delivery-list">'+n.deliver.map(d=>'<li>'+h(d.text)+'<small>（'+(d.link?resLink(d.link,d.method):h(d.method))+'）</small></li>').join("")+'</ul>';
}
function nodeCard(n,open=false){
const collab=n.collab.length?'<h4>成果获取、交付与联测</h4><ul class="collab-list">'+n.collab.map(c=>'<li><strong>'+h(c.type+' '+c.who)+'</strong>：'+h(c.text)+'</li>').join("")+'</ul>':'';
const done=isDone(n.id),collapsed=done&&!open;
const ms='<div class="task-milestones">'+n.milestones.map(m=>'<div><strong>'+h(m.day+' 日'+(m.slot?' · '+m.slot:''))+'</strong> '+h(m.label)+' <span class="mini">→ '+h(m.to)+'</span></div>').join("")+'</div>';
return '<article class="task-card'+(done?' is-done':'')+(collapsed?' is-collapsed':'')+'" id="node-'+n.id+'"><div class="task-heading"><div class="task-id">'+n.id+'<small>负责</small></div><div><div class="mini">'+h(dates(n))+'</div><h3>'+h(n.title)+'</h3><p>'+h(n.summary)+'</p></div><div class="task-controls"><label class="task-check"><input type="checkbox" data-task-done="'+n.id+'" '+(done?'checked':'')+' aria-label="'+h(n.title+' 已完成')+'"><span class="task-state">'+(done?'已完成':'未完成')+'</span></label><button type="button" class="task-peek" data-task-peek="'+n.id+'" aria-expanded="'+(!collapsed)+'">'+(collapsed?'查看任务':'收起任务')+'</button></div></div><div class="task-delivery"><h4>交付物与交付方式</h4>'+delivery(n)+ms+'</div><details class="task-expand" '+(open?'open':'')+'><summary>展开具体说明、协作与测试</summary><div class="task-instructions"><h4>具体怎么做</h4>'+bullet(n.steps)+collab+'<h4>需要完成的测试 / 检查</h4>'+bullet(n.tests)+'<h4>完成标准</h4><p>'+h(n.accept)+'</p><h4>相关资料</h4><div class="section-nav">'+n.refs.map(k=>resLink(k)).join("")+'</div></div></details></article>';
}
const allDays=Array.from({length:10},(_,i)=>i+9);
function gantt(people,personal=false){
const days=allDays.map((d,i)=>'<div class="g-day '+(d===9?'prep':d===16?'freeze':'')+'" style="grid-column:'+(i+2)+'">'+d+'日</div>').join("");
const lines=people.map(r=>(personal?'':'<div class="g-row group">'+r+' · '+h(roles[r].name)+'</div>')+nodes.filter(n=>roleOf(n)===r).map(n=>{
const grid=allDays.map((d,i)=>'<div aria-hidden="true" class="g-day '+(d===9?'prep':d===16?'freeze':'')+'" style="grid-column:'+(i+2)+'"></div>').join("");
const bars=n.periods.map(([a,b,k])=>{
const cls=k==="support"?"support":a===9&&b===9?"prep":"";
const ms=n.milestones.filter(m=>m.day>=a&&m.day<=b);
const dots=ms.map(m=>'<span class="g-milestone" style="left:'+((m.day-a+.5)/(b-a+1)*100)+'%" aria-hidden="true"></span>').join("");
return '<a class="g-bar '+cls+'" href="'+taskHref(n)+'" style="grid-column:'+(a-7)+' / '+(b-6)+'" title="'+h(n.title+' · '+a+'–'+b+' 日'+(k==="support"?' · 接入与修复':'')+(ms.length?'；交付：'+ms.map(m=>m.day+' 日 '+m.label).join('；'):''))+'" aria-label="'+h(n.id+' '+n.title+' '+a+' 至 '+b+' 日；查看任务')+'">'+dots+'</a>';
}).join("");
return '<div class="g-row'+(personal&&isDone(n.id)?' is-done':'')+'"'+(personal?' data-progress-id="'+n.id+'"':'')+'><div class="g-label"><b>'+n.id+'</b>'+anchor(taskHref(n),n.title)+'<span class="g-done-mark" aria-label="已完成">✓</span></div>'+grid+bars+'</div>';
}).join("")).join("");
return '<div class="gantt-wrap"><div class="gantt '+(personal?'personal-gantt':'')+'"><div class="g-row g-head"><div class="g-label">任务 / 12 月</div>'+days+'</div>'+lines+'</div></div><div class="g-legend"><span><i class="dot" style="background:#787e79"></i>准备</span><span><i class="dot" style="background:#66856f"></i>主要工作</span><span><i class="dot" style="background:#d5e1da"></i>资源接入与修复</span><span><i class="diamond"></i>关键交付</span></div>';
}
function workflow(r,id){
if(!roles[r])return rolesPage();
const rr=roles[r],all=nodes.filter(n=>roleOf(n)===r),prep=all.filter(n=>n.periods[0][0]===9),dev=all.filter(n=>n.periods[0][0]!==9);
let cards=dev.map(n=>nodeCard(n,n.id===id)).join("");
if(r==="D")cards='<div class="two-path task-path"><div><div class="path-label">守卫系统</div>'+nodeCard(byId.D2,id==="D2")+'</div><div><div class="path-label">游戏进度与界面</div>'+nodeCard(byId.D3,id==="D3")+'</div></div>'+nodeCard(byId.D4,id==="D4");
const own=milestones.filter(m=>m.role===r).sort((a,b)=>a.day-b.day||a.slot.localeCompare(b.slot));
const upcoming=own.map(m=>'<div class="personal-milestone"><span>'+m.day+' 日'+(m.slot?' · '+h(m.slot):'')+'</span>'+anchor(taskHref(byId[m.id]),m.label)+'<small>→ '+h(m.to)+'</small></div>').join("");
main.innerHTML='<a class="back" href="#roles">← 返回角色选择</a>'+head("MY WORKFLOW / "+r,r+" · "+rr.name,rr.desc)+'<section class="personal-plan"><div class="row plan-heading"><h2>个人甘特图</h2><span id="personal-progress" role="status">'+progressLabel(r)+'</span></div><p class="mini">点击任务条可查看任务；勾选完成后自动收起卡片，甘特图同步标记。<span id="progress-note">完成状态仅保存在当前浏览器，不会同步给其他成员。</span></p>'+gantt([r],true)+'<details class="accordion"><summary>查看我的关键交付日期</summary><div class="inside personal-milestones">'+upcoming+'</div></details></section><div class="flow task-flow"><div class="phase"><h2>工作任务</h2><span>展开查看具体怎么做</span></div><div class="note">先独立开发和自测，尽早公布接口及交付成果，再邀请使用者实际接入验证。缺少依赖先做独立部分；只有正式玩法、已使用接口／公共设置变更或确实无法继续时需要提前协调。紧急整改以 '+resLink("urgent")+' 为准。</div>'+(prep.length?'<div class="path-label prep-label">优先交付的规格与接口</div>'+prep.map(n=>nodeCard(n,n.id===id)).join(""):'')+cards+'<div class="note">日常开发：提交前自测；保留 Commit 和截图，填写 '+resLink("log")+' 和 '+resLink("testing")+'。报告供稿、个人贡献记录和演示要求见 '+resLink("report")+'。需要其他成员使用的组件，在 PR 合并后主动通知。</div></div>';
if(id&&byId[id]&&roleOf(byId[id])===r)requestAnimationFrame(()=>openTask(id));
}
function openTask(id){const e=document.getElementById("node-"+id);if(e){e.classList.remove("is-collapsed");const p=e.querySelector("[data-task-peek]");if(p){p.textContent="收起任务";p.setAttribute("aria-expanded","true")}const d=e.querySelector(".task-expand");if(d)d.open=true;e.scrollIntoView({block:"start",behavior:"auto"})}}
function schedule(){
const people=Object.keys(roles);
const matrix='<div class="table-wrap delivery-matrix"><table><thead><tr><th>日期</th>'+people.map(r=>'<th>'+anchor("#role/"+r,r+' · '+roles[r].name)+'</th>').join("")+'</tr></thead><tbody>'+allDays.map(d=>'<tr><th scope="row">'+d+' 日</th>'+people.map(r=>{const list=milestones.filter(m=>m.role===r&&m.day===d).sort((a,b)=>(a.slot==="前段"?0:a.slot==="后段"?2:1)-(b.slot==="前段"?0:b.slot==="后段"?2:1));return '<td>'+(list.length?list.map(m=>'<div class="matrix-item">'+anchor(taskHref(byId[m.id]),m.label)+(m.slot?'<small>'+h(m.slot)+'</small>':'')+'</div>').join(""):'<span class="mini">—</span>')+'</td>'}).join("")+'</tr>').join("")+'</tbody></table></div>';
main.innerHTML=head("DELIVERY SCHEDULE","全员交付计划","按日期查看每个成员应交付的成果。点击成果直接进入对应任务。")+'<h2>团队交付总览</h2>'+matrix+'<p class="mini">只显示关键交付。16 日冻结新增功能，各功能负责人完成资源接入及问题修复；13 日检查第四关保留范围。若 9 日准备未完成，10 日开工时优先补齐。</p><details class="accordion section" id="gantt-details"><summary>展开全员甘特图</summary><div class="inside"><p class="mini">查看各成员工作时间及交付日期，点击任务条跳转。</p>'+gantt(people)+'</div></details>';
}
const {templates,sharedIntro,designHtml,docsHtml,gitHtml,docsTemplate,contribution}=window.PUBLIC_GUIDE;
const tsv=t=>[t.heads,...t.rows].map(r=>r.join("\t")).join("\n");
const mdTable=t=>"| "+t.heads.join(" | ")+" |\n| "+t.heads.map(()=>"---").join(" | ")+" |\n"+t.rows.map(r=>"| "+r.join(" | ")+" |").join("\n");
function shared(key){
const overview=Object.entries(templates).map(([id,t])=>'<details class="accordion" id="template-'+id+'" '+(key===id?'open':'')+'><summary>'+h(t.title)+' <span class="mini"> · '+h(t.owner)+'</span></summary><div class="inside"><p>'+h(t.desc)+'</p>'+(id==="api"?'<p>接口由实际实现者定义和实现：B（磁力、玩家伤害与状态），A（检查点与重置），C（环境与机关），D（守卫、进度与游戏流程）。调用者提供必要需求，负责人自行制定并实现签名及获取方式，公布后由使用者接入验证；A 处理实际冲突。</p><details><summary>查看 C# 接口填写与调用示例</summary><div class="panel"><p class="mini">仅用于说明填写方法，以下签名不是已确认的项目代码。</p><p>D 要让守卫碰到玩家时扣 1 点生命并击退；B 提供伤害函数，D 使用它。</p><p><strong>B 提供的类及函数签名</strong>：PlayerHealth</p><pre><code>public void TakeDamage(int amount, Vector2 direction)</code></pre><p><strong>D 的调用方式</strong>：在 Inspector 中引用 PlayerHealth，再在守卫接触玩家时调用。</p><pre><code>playerHealth.TakeDamage(1, knockbackDirection);</code></pre><p>无敌时由 B 的函数忽略伤害。B 在正式表中写明实际类名、签名、用途、获取方式、实现者 B 和调用者 D；D 按说明接入并验证。</p></div></details>':'')+'<p>'+resLink("agreement","打开正式填写表 →")+'</p><details><summary>查看空白模板（仅示例，以 Google Docs 实际约定为准）</summary>'+table(t.heads,t.rows)+'<div class="template-actions"><button data-copy="'+id+'">复制表格</button><button data-download="'+id+'">下载 TSV</button><span class="status" id="status-'+id+'" role="status"></span></div></details></div></details>').join("");
main.innerHTML=head("SHARED AGREEMENTS","公共协作约定","全员使用同一份正式协作表；每个功能的接口由实际开发者定义和实现。")+'<div class="brief"><h2>自主开发与交付规则</h2><ol class="checklist"><li>各负责人自主决定所属模块的架构、算法、首次接口及配置，不需要他人批准。只修改自己负责的文件；公共文件由 A 管理。</li><li>各自在独立场景开发，需要其他关卡使用的对象以 Prefab 交付；E 制作美术与音频资源，功能负责人负责接入。</li><li>先独立开发、自测，分批交付实际成果及接口；Push 个人分支、发 PR，A 合并后通知使用者，再按联合测试分工验证。</li></ol><p>只有改变正式玩法、已被使用的公共接口或公共工程设置，以及确实无法继续的必要信息缺失，才需提前协调；带具体方案和影响来沟通。缺少依赖时继续独立部分或隔离模拟测试。</p><p><strong>统一环境：</strong>Unity 2022.3.62f3 · Unity 2D · Windows PC · 键鼠 · XY 平面 · 1 × 1 Unit 地形网格。</p></div><section class="section"><h2>六类协作约定</h2><p>只填写其他成员真正需要知道、调用或遵守的共享信息。负责人自主制定、实现、自测并尽早交付；使用者接入后验证。接口草案注明待实现，数值注明暂定，无关字段可留空。网页模板仅说明格式，正式内容以 Google Docs 为准。</p><p>'+anchor(agreementUrl,"打开公共协作填写页 →","btn primary")+' '+anchor("#issues","反馈待解决问题")+'</p>'+overview+'</section><details class="accordion section"><summary>展开文件归属与完整开发环境</summary><div class="inside">'+sharedIntro+'</div></details>';
if(key)requestAnimationFrame(()=>document.getElementById("template-"+key)?.scrollIntoView());
}
function design(){main.innerHTML=head("04 / GAME DESIGN","游戏规则与关卡","依据 Magnetic Momentum 设计文档。开发中的暂定数值与尚未明确的边界规则在公共约定中维护。")+"<p><a class=\"btn quiet\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.9vbhkjl8zvfr\" target=\"_blank\" rel=\"noopener\">Google Docs 游戏规则（供开发及 AI 使用）</a></p>"+designHtml;}
function issues(part){
if(part==="docs"){docs();return}
main.innerHTML=head("ISSUES","待解决问题","发现遗漏、接口争议或 Bug 时记录问题；解决后更新对应正式协作约定。")+'<p>记录具体问题、复现步骤、影响节点、涉及成员、负责人及解决日期。</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="'+game+'/issues">查看共享问题 →</a><a class="btn" target="_blank" rel="noopener" href="'+h(issueUrl("[待解决] ","问题与复现步骤：\n\n影响节点：\n\n相关成员：\n负责人：\n需解决日期：\n\n解决结果："))+'">提交新问题 →</a></div><p class="mini">需登录并有游戏仓库访问权。正式接口与参数维护在<a href="#shared">公共协作约定</a>，无需重复创建 Issue。</p><p><a href="#reference">返回参考资料</a></p>';
}
function docs(){main.innerHTML=head("REFERENCE / DOCUMENTATION","报告与个人贡献","开发时每天简记进度，保留自己的 Commit、关键截图及修复证据。完整要求留待报告阶段查阅。")+docsHtml+'<p><a href="#reference">返回参考资料</a></p>';}
function reference(){
const item=(url,title,kind,desc)=>'<a class="ref-link" href="'+h(url)+'"'+(url.startsWith("https:")?' target="_blank" rel="noopener"':'')+'><div><strong>'+h(title)+'</strong>'+(kind?'<div class="ref-kind">'+h(kind)+'</div>':'')+'<div class="mini">'+h(desc)+'</div></div><span aria-hidden="true">→</span></a>';
main.innerHTML=head("REFERENCE","参考资料","按需要打开团队文档或补充资料。")+'<section><h2>团队共享文件</h2><div class="ref-list">'+item(doc,"团队 Google 共享文档","Google Docs · Magnetic Momentum — 公共协作约定","查看游戏规则、维护公共接口与规格、查阅 AI、测试及报告要求。")+item(sheet,"团队 Google Sheet","Google Sheets · Team Records - Magnetic Momentum","填写测试与修复、开发日志、外部资源授权及团队贡献。")+'</div></section><section class="section"><h2>补充资料</h2><div class="ref-list">'+item("#git","GitHub 操作指南","","工程获取、分支管理、提交与合并。")+item("#design","四关详细设计","","各区域的谜题规划及星星设计。")+item(game+"/issues","GitHub Issues","","反馈 Bug、开发阻塞及待讨论问题。")+'</div></section>';
}
function git(){main.innerHTML=head("06 / VERSION CONTROL","GitHub 操作","使用同一个 Unity 项目，组长维护 main；每人使用自己的开发分支。不要把本网站仓库当作游戏工程。")+'<p><a class="btn primary" href="'+game+'" target="_blank" rel="noopener">打开 Unity 游戏仓库 →</a> <a class="btn quiet" href="'+site+'" target="_blank" rel="noopener">网页源码仓库</a></p>'+gitHtml;}
async function copy(txt,el){try{await navigator.clipboard.writeText(txt);if(el)el.textContent="已复制"}catch{const ta=document.createElement("textarea");ta.value=txt;document.body.append(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch{}ta.remove();if(el)el.textContent=ok?"已复制":"复制失败，请选中文字手动复制"}}
function download(key){const t=templates[key],url=URL.createObjectURL(new Blob(["\uFEFF"+tsv(t)],{type:"text/tab-separated-values;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=key+".tsv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
document.addEventListener("change",e=>{
const input=e.target;if(input&&input.dataset&&input.dataset.taskDone)updateProgress(input.dataset.taskDone,input.checked);
});
document.addEventListener("click",e=>{
const a=e.target.closest("a");if(a&&a.getAttribute("href")===location.hash&&/^#role\/[A-E]\/[A-E][0-9]+$/.test(location.hash)){e.preventDefault();openTask(location.hash.split("/")[2]);return;}
const b=e.target.closest("button");if(!b)return;
if(b.dataset.taskPeek){const e=document.getElementById("node-"+b.dataset.taskPeek);if(e){const collapsed=e.classList.toggle("is-collapsed");b.textContent=collapsed?"查看任务":"收起任务";b.setAttribute("aria-expanded",String(!collapsed));if(collapsed){const detail=e.querySelector(".task-expand");if(detail)detail.open=false}}return;}
if(b.dataset.role){setRole(b.dataset.role);location.hash="role/"+b.dataset.role}
if(b.dataset.copy){copy(tsv(templates[b.dataset.copy]),document.getElementById("status-"+b.dataset.copy))}
if(b.dataset.download)download(b.dataset.download);
if(b.dataset.copytext){const txt=b.dataset.copytext==="log"?docsTemplate:contribution;const s=document.createElement("span");s.className="status";s.setAttribute("role","status");b.after(s);copy(txt,s)}
});
function route(){const [page,arg,id]=location.hash.slice(1).split("/");document.querySelectorAll("nav a").forEach(a=>{const active=a.getAttribute("href")==="#"+(page==="role"?"my":!page?"roles":["design","git","docs","issues"].includes(page)?"reference":page);active?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});window.scrollTo(0,0);switch(page){case"role":workflow(arg,id);break;case"my":if(roles[stored()])workflow(stored());else rolesPage();break;case"reference":reference();break;case"docs":docs();break;case"schedule":schedule();break;case"shared":shared(arg);break;case"design":design();break;case"issues":issues(arg);break;case"git":git();break;default:rolesPage()}}
window.addEventListener("hashchange",route);route();
})();