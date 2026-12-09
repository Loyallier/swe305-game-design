(()=>{"use strict";
const {roles,nodes}=window.GUIDE, byId=Object.fromEntries(nodes.map(n=>[n.id,n])), main=document.querySelector("main"), game="https://github.com/Loyallier/magnetic_momentum", site="https://github.com/Loyallier/swe305-game-design";
const h=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=n=>"12 月 "+n.end+" 日"+(n.slot?" · "+n.slot:""), roleOf=n=>n.id[0];
const agreementUrl="https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.0";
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
main.innerHTML='<div class="hero"><div><div class="eyebrow">SWE 305 / ASSIGNMENT 2</div><h1>Magnetic Momentum<br>开发指南</h1><p class="lead">用磁力操纵角色、箱子与守卫，在四个工业场景中探索、解谜并抵达出口。五人共享一个 Unity 工程，独立制作组件，分批交付。</p></div><div class="datebox"><span class="muted">最终提交</span><strong>12 月 18 日 23:59</strong><p>9 日 · 半天前置准备</p><p>10–15 日 · 开发与整合</p><p>16–18 日 · 验收与提交</p></div></div><div class="row"><h2 style="margin:0">选择你的角色</h2>'+(roles[saved]?'<a class="btn quiet" href="#role/'+saved+'">继续我的流程 · '+saved+'</a>':'')+'</div><p class="muted">先阅读完整职责，再选择有兴趣的岗位。选择仅保存在本机；正式分工由团队确定。A 为组长岗位。</p><div class="roles">'+Object.entries(roles).map(([id,r])=>'<article class="role"><div><div class="role-head"><span class="letter">'+id+'</span><div><h2>'+h(r.name)+'</h2><div class="en">'+h(r.en)+'</div></div></div><p>'+h(r.desc)+'</p><p class="mini">工作侧重：'+h(r.work)+'</p></div><div><ul>'+r.tasks.map(t=>'<li>'+h(t)+'</li>').join("")+'</ul><div class="role-bottom"><button class="'+(id==="A"?"quiet":"primary")+'" data-role="'+id+'">'+(id==="A"?"查看组长流程":"选择 / 查看流程")+'　→</button>'+(id===saved?'<span class="role-note">当前浏览角色</span>':'')+'</div></div></article>').join("")+'</div><section class="section"><h2>公共入口</h2><div class="section-nav"><a href="#schedule">交付计划</a><a href="#shared">协作约定</a><a href="#reference">参考资料</a><a href="#issues">待解决问题</a><a href="https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit" target="_blank" rel="noopener">团队开发文档</a><a href="https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit" target="_blank" rel="noopener">共享记录表</a></div></section>';
}
function nodeCard(n,open=false){
const ds=n.deps.map(x=>byId[x]), children=downstream(n);
return '<details class="node" id="node-'+n.id+'" '+(open?'open':'')+'><summary><div class="node-date"><b>'+n.id+'</b>'+h(date(n))+'</div><div><div class="node-title">'+h(n.title)+'</div><div class="node-out">交付：'+h(n.out)+'</div><div class="node-users">交付给：'+h(n.users)+'</div></div></summary><div class="node-body"><h4>具体怎么做</h4><p>'+h(n.doit)+'</p><h4>完成标准</h4><p>'+h(n.accept)+'</p><h4>最终交付前需要的成果</h4>'+links(ds)+(children.length?'<h4 style="margin-top:13px">支持的后续节点</h4>'+links(children):'')+(n.ref?'<p style="margin:14px 0 0"><a href="'+(n.ref==="git"?"#git":n.ref==="docs"?"#docs":"#shared/"+n.ref)+'">查看相关约定或操作说明 →</a></p>':'')+'</div></details>';
}
function workflow(r,id){
if(!roles[r])return rolesPage();
const rr=roles[r], all=nodes.filter(n=>roleOf(n)===r), prep=all.filter(n=>n.start===9), dev=all.filter(n=>n.start!==9).sort((a,b)=>a.end-b.end||a.id.localeCompare(b.id));
let rest=dev.map(n=>nodeCard(n,n.id===id)).join("");
if(r==="D"){
const lane=(ids,title)=>'<div><div class="path-label">'+title+'</div>'+ids.map(x=>nodeCard(byId[x],x===id)).join("")+'</div>';
rest='<div class="two-path">'+lane(["D4","D6"],"守卫行为路径")+lane(["D5","D7"],"游戏流程路径")+'</div>'+nodeCard(byId.D8,id==="D8");
}
main.innerHTML='<a class="back" href="#roles">← 返回角色选择</a><div class="page-head" style="margin-top:18px"><div class="eyebrow">MY WORKFLOW / '+r+'</div><h1>'+r+' · '+h(rr.name)+'</h1><p class="lead">'+h(rr.desc)+'</p><p class="mini">先完成 9 日的准备成果，再按交付顺序开发。展开节点查看操作、验收和依赖；标注日期是截止时间，可提前使用占位对象开工。</p></div><div class="flow"><div class="phase"><h2>前置工作</h2><span>12 月 9 日 · 半天</span></div>'+prep.map(n=>nodeCard(n,n.id===id)).join("")+'<div class="phase"><h2>开发与交付</h2><span>12 月 10 日起</span></div>'+rest+'<div class="note">从第一天起保留 Commit、关键截图，每天填写<a href="https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=101" target="_blank" rel="noopener">开发日志</a>。交付由组长验收，问题由对应负责人修复。</div></div>';
if(id)requestAnimationFrame(()=>{const e=document.getElementById("node-"+id);if(e){e.open=true;e.scrollIntoView({block:"start",behavior:"auto"})}});
}
let filter="all",selected=null;
function schedule(){
const groups=[
["9 日前段至中段","工程与基础规格","A1 C1 D1 E1 B1","C、D 先提供对象信息，B 汇总，E 据此定视觉规格。"],
["9 日中后段","函数接口与资源规格","B2 B3 C2 C3 D2 D3 A2 A3 E2 E3","先写明天会用到的接口与参数，再汇总；UI 草图在数据表之后。"],
["10 日","公共模板与磁力目标","A4 B4","全员搭场景；C、D 接入磁力目标。"],
["11 日","基础可玩组件","B5 C4 D4 D5 E4","可以搭建和初步测试关卡。"],
["12 日前段","玩家状态、机关、正式 UI","B6 C5 E5","A 接入玩家状态；C、D、E 开始联调。"],
["12 日后段","重置与基础构建","A5 B8","验证恢复机制，提前排除 Windows 构建问题。"],
["13 日前段","守卫行为","D6","先交付完整守卫的行为与伤害，供 C 联调。"],
["13 日后段","运输联合验收 / 游戏流程 / 范围检查","C6 D7 A6a","C 主责、D 配合；D 完成流程；A 决定保留范围。"],
["14 日","前三关功能 / 表现资源","B7 C7 D8 E6","关卡先能玩，动画与音频随后接入。"],
["15 日","全关卡整合 / 流程测试","A6 B8a","A 前段交付功能版本，B 后段构建。"],
["16–18 日","修复、最终 Build 与提交","E7 B9 A7","16 日冻结新增机制；17 日最终 Build；18 日 23:59 提交。"]
];
const milestone='<div class="table-wrap"><table class="milestones"><thead><tr><th>时间</th><th>关键交付</th><th>支持后续工作</th></tr></thead><tbody>'+groups.map(([d,t,ids,note])=>'<tr><td>'+h(d)+'</td><td><strong>'+h(t)+'</strong><div class="milestone-ids">'+ids.split(" ").map(x=>'<a href="#role/'+x[0]+'/'+x+'" title="'+h(byId[x].title)+'">'+x+'</a>').join(" ")+'</div></td><td>'+h(note)+'</td></tr>').join("")+'</tbody></table></div>';
main.innerHTML=head("DELIVERY SCHEDULE","全员交付计划","9 日仅准备，10 日正式开发。优先关注别人正在等待的成果。")+milestone+'<p class="mini">同日分前后段交付的节点按上表先后推进。任务日期是目标，非工时保证；13 日根据联动情况决定范围。</p><details class="accordion section" id="gantt-details"><summary>展开完整甘特图 · 查看任务与依赖</summary><div class="inside"><p class="mini">点击条形高亮直接前置和后续节点；依赖表示最终交付前需要具备的成果，允许提前制作原型。</p><div class="schedule-controls" id="filters">'+["all","A","B","C","D","E"].map(x=>'<button data-filter="'+x+'" aria-pressed="'+(filter===x)+'">'+(x==="all"?"全员":x)+'</button>').join("")+'<button data-clear>清除高亮</button></div><p class="mobile-note mini">向右滑动查看日期。</p><div class="gantt-wrap"><div class="gantt" id="chart"></div></div><div class="g-legend"><span><i class="dot" style="background:#787e79"></i>前置准备</span><span><i class="dot" style="background:#66856f"></i>开发交付</span><span><i class="dot" style="background:#8b785b"></i>收尾</span><span><i class="dot" style="background:#a47942"></i>所需成果</span><span><i class="dot" style="background:#4b7185"></i>后续依赖</span></div><div class="g-detail" id="g-detail" aria-live="polite"></div></div></details>';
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
const overview=Object.entries(templates).map(([id,t])=>'<details class="accordion" id="template-'+id+'" '+(key===id?'open':'')+'><summary>'+h(t.title)+' <span class="mini"> · '+h(t.owner)+'</span></summary><div class="inside"><p>'+h(t.desc)+'</p><p><a class="btn primary" target="_blank" rel="noopener" href="'+agreementUrl+'">打开公共协作填写页 →</a></p><details><summary>查看填写模板与示例</summary>'+table(t.heads,t.rows)+'<div class="template-actions"><button data-copy="'+id+'">复制表格</button><button data-download="'+id+'">下载 TSV</button><span class="status" id="status-'+id+'" role="status"></span></div></details></div></details>').join("");
main.innerHTML=head("SHARED AGREEMENTS","公共协作约定","全员遵守以下基本规则，具体规格由相关负责人维护。")+'<div class="brief"><h2>三条开发规则</h2><ol class="checklist"><li>只修改自己负责的文件；公共文件由组长管理，跨模块改动先通知相关成员。</li><li>使用同一 Unity 工程，各自在独立场景开发，公共对象以 Prefab 交付；E 提供表现资源，功能负责人接入。</li><li>每个交付节点按个人流程验收，发现的问题交回所属负责人。</li></ol><p><strong>统一环境：</strong>Unity 2022.3.62f3 · Unity 2D · Windows PC · 键鼠 · XY 平面 · 1 × 1 Unit 地形网格。</p></div><section class="section"><h2>六类协作约定</h2><p>9 日优先填好阻碍次日开工的规格。使用同一份填写页；讨论后的正式结果记录在此，未解决问题使用 Issues。</p><p><a class="btn primary" target="_blank" rel="noopener" href="'+agreementUrl+'">打开公共协作填写页 →</a> <a href="#issues">反馈待解决问题</a></p><p class="mini">Google Docs 填写页是六类公共规格的正式记录处；组长授权成员编辑，如未获得权限请联系组长。</p>'+overview+'</section><details class="accordion section"><summary>展开文件归属与完整开发环境</summary><div class="inside">'+sharedIntro+'</div></details>';
if(key)requestAnimationFrame(()=>document.getElementById("template-"+key)?.scrollIntoView());
}
function design(){main.innerHTML=head("04 / GAME DESIGN","游戏规则与关卡","依据 Magnetic Momentum 设计文档。开发中的暂定数值与尚未明确的边界规则在公共约定中维护。")+"<p><a class=\"btn quiet\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.9vbhkjl8zvfr\" target=\"_blank\" rel=\"noopener\">Google Docs 游戏规则（供开发及 AI 使用）</a></p>"+designHtml;}
function issues(part){
if(part==="docs"){docs();return}
main.innerHTML=head("ISSUES","待解决问题","发现遗漏、接口争议或 Bug 时记录问题；解决后更新对应正式协作约定。")+'<p>记录具体问题、复现步骤、影响节点、涉及成员、负责人及解决日期。</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="'+game+'/issues">查看共享问题 →</a><a class="btn" target="_blank" rel="noopener" href="'+h(issueUrl("[待解决] ","问题与复现步骤：\n\n影响节点：\n\n相关成员：\n负责人：\n需解决日期：\n\n解决结果："))+'">提交新问题 →</a></div><p class="mini">需登录并有游戏仓库访问权。正式接口与参数维护在<a href="#shared">公共协作约定</a>，无需重复创建 Issue。</p><p><a href="#reference">返回参考资料</a></p>';
}
function docs(){main.innerHTML=head("REFERENCE / DOCUMENTATION","报告与个人贡献","开发时每天简记进度，保留自己的 Commit、关键截图及修复证据。完整要求留待报告阶段查阅。")+docsHtml+'<p><a href="#reference">返回参考资料</a></p>';}
function reference(){main.innerHTML=head("REFERENCE","参考资料","开发过程中按需查阅，团队使用同一份协作规格与记录。")+"<section><h2>共享文档</h2><div class=\"ref-list\"><a class=\"ref-link\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit\" target=\"_blank\" rel=\"noopener\"><div><strong>团队开发文档</strong><div class=\"mini\">七个标签页：公共规格、游戏规则、AI、测试、日志与报告</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit\" target=\"_blank\" rel=\"noopener\"><div><strong>共享记录表</strong><div class=\"mini\">测试与修复、开发日志、资源授权、团队贡献</div></div><span aria-hidden=\"true\">→</span></a></div><div class=\"section-nav\"><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=0\" target=\"_blank\" rel=\"noopener\">测试与修复</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=101\" target=\"_blank\" rel=\"noopener\">开发日志</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=102\" target=\"_blank\" rel=\"noopener\">资源授权</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=103\" target=\"_blank\" rel=\"noopener\">团队贡献</a></div></section><section class=\"section\"><h2>其他参考</h2><div class=\"ref-list\"><a class=\"ref-link\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.66gzpuvn98h\" target=\"_blank\" rel=\"noopener\"><div><strong>开发协作与 AI</strong><div class=\"mini\">统一开发约定及可复制的 AI 任务说明</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.3fet7mx1qzll\" target=\"_blank\" rel=\"noopener\"><div><strong>测试与验收</strong><div class=\"mini\">测试要求及记录方式</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"#design\"><div><strong>游戏设计与规则</strong><div class=\"mini\">游戏机制、关卡及操作</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"#git\"><div><strong>GitHub 操作指南</strong><div class=\"mini\">项目获取、分支、同步及 PR</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"#docs\"><div><strong>报告与个人贡献</strong><div class=\"mini\">供稿、演示及提交要求</div></div><span aria-hidden=\"true\">→</span></a><a class=\"ref-link\" href=\"#issues\"><div><strong>待解决问题</strong><div class=\"mini\">共享 Issue 与问题反馈</div></div><span aria-hidden=\"true\">→</span></a></div></section>";}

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
function route(){const [page,arg,id]=location.hash.slice(1).split("/");document.querySelectorAll("nav a").forEach(a=>{const active=a.getAttribute("href")==="#"+(page==="role"?"my":!page?"roles":["design","git","docs","issues"].includes(page)?"reference":page);active?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});window.scrollTo(0,0);switch(page){case"role":workflow(arg,id);break;case"my":if(roles[stored()])workflow(stored());else rolesPage();break;case"reference":reference();break;case"docs":docs();break;case"schedule":schedule();break;case"shared":shared(arg);break;case"design":design();break;case"issues":issues(arg);break;case"git":git();break;default:rolesPage()}}
window.addEventListener("hashchange",route);route();
})();