window.PUBLIC_GUIDE = {
  "templates": {
    "physics": {
      "title": "物理与对象规格",
      "owner": "B 负责统一物理规格；C、D 提供各自对象规格；E 按规格制作素材",
      "desc": "填写影响其他成员的尺寸、碰撞、质量、磁力核心位置及全局物理设置。固定墙体等无关字段可留空，未实测的值标注暂定；仅自己使用的调节细节不用记录。",
      "heads": [
        "对象 / 参数",
        "宽高或数值 / 单位",
        "Collider 形状",
        "磁力核心局部坐标",
        "质量 / Body Type",
        "Layer / 限制",
        "填写者"
      ],
      "rows": [
        [
          "Player",
          "",
          "",
          "",
          "",
          "",
          "B"
        ],
        [
          "Sentinel",
          "",
          "",
          "",
          "",
          "",
          "D"
        ],
        [
          "Crate",
          "",
          "",
          "",
          "",
          "",
          "C"
        ],
        [
          "Fixed Anchor",
          "",
          "",
          "",
          "固定",
          "",
          "C"
        ],
        [
          "平台 / 墙 / 凹槽",
          "",
          "",
          "",
          "",
          "",
          "C"
        ],
        [
          "Pressure Plate / Elevator",
          "",
          "",
          "",
          "",
          "",
          "C"
        ],
        [
          "全局重力 / 碰撞矩阵",
          "",
          "",
          "",
          "",
          "",
          "B"
        ],
        [
          "移动速度 / 跳跃高度 / 磁力距离",
          "",
          "",
          "",
          "",
          "",
          "B"
        ]
      ]
    },
    "api": {
      "title": "公共 C# 函数接口",
      "owner": "各功能负责人定义并实现；使用者接入验证，A 处理实际冲突",
      "desc": "其他成员要调用的 C# 函数、属性或事件必须写出实际类名、完整签名、参数及返回类型、用途、获取组件方式、实现者与调用者。首次定义由负责人自主决定，尽早交付并公布，未实现的标注待实现。使用者接入后验证；已使用接口的不兼容变更须提前协调。仅供自己的脚本使用的函数不用填。",
      "heads": [
        "组件",
        "C# 签名 / 类型",
        "用途及调用条件",
        "引用获取方式",
        "实现者",
        "调用者"
      ],
      "rows": [
        [
          "PlayerHealth（示例）",
          "void TakeDamage(int amount, Vector2 direction)",
          "请求扣血和击退；无敌时忽略",
          "Inspector 引用或约定的组件查找",
          "B",
          "D"
        ],
        [
          "MagneticTarget",
          "",
          "识别目标 / 核心位置 / 接收外力",
          "",
          "B",
          "C、D"
        ],
        [
          "PlayerController",
          "",
          "解除锁定 / 状态恢复",
          "",
          "B",
          "A"
        ],
        [
          "ResetManager",
          "",
          "重置请求 / 对象恢复通知",
          "",
          "A",
          "B、C、D"
        ],
        [
          "PressurePlate / Elevator",
          "",
          "触发 / 运输 / 恢复",
          "",
          "C",
          "A、D"
        ],
        [
          "GameManager / Progress",
          "",
          "流程、收集、死亡统计",
          "",
          "D",
          "A、B、C"
        ],
        [
          "SentinelController",
          "",
          "外力响应 / 行为状态",
          "",
          "D",
          "B、C"
        ]
      ]
    },
    "state": {
      "title": "行为与状态",
      "owner": "各事件主责人制定；相关功能负责人接入后联合验证",
      "desc": "记录跨成员事件的职责、触发条件、执行者、必要顺序及保留／恢复数据。各负责人依据正式规则先实现自己的部分，再验证相互影响；内部算法无需重复记录。",
      "heads": [
        "事件",
        "触发条件",
        "执行者",
        "状态变化 / 顺序",
        "恢复对象",
        "保留数据"
      ],
      "rows": [
        [
          "首次新 CP",
          "首次进入新检查点",
          "A / B",
          "更新复活点；Integrity 与 Energy 回满",
          "",
          "星星、死亡次数"
        ],
        [
          "重复 CP",
          "已访问",
          "A",
          "不额外补充",
          "",
          ""
        ],
        [
          "双击 R",
          "",
          "A",
          "",
          "",
          ""
        ],
        [
          "守卫接触 / 击退",
          "",
          "B、D",
          "",
          "",
          ""
        ],
        [
          "坠落 / 无敌期间坠落",
          "",
          "A、B",
          "",
          "",
          ""
        ],
        [
          "Integrity 归零",
          "",
          "A、B、D",
          "",
          "",
          ""
        ],
        [
          "暂停 / 继续",
          "",
          "D",
          "",
          "",
          ""
        ],
        [
          "守卫被拉动 / 登离电梯",
          "",
          "B、C、D",
          "",
          "",
          ""
        ],
        [
          "箱子或守卫掉入危险区",
          "",
          "C、D",
          "",
          "",
          ""
        ]
      ]
    },
    "art": {
      "title": "美术与表现",
      "owner": "E 负责资源约定；A、B、C、D 提供需求",
      "desc": "只记录美术与程序共同使用的尺寸／PPU／Pivot、核心位置、必要的显示层级、实际由程序控制的 Animator 参数、资源名称及播放／停止条件。E 制作资源，功能负责人接入；风格、配色和制作细节由 E 自行安排。",
      "heads": [
        "对象",
        "尺寸 / PPU / Pivot",
        "核心位置 / 层级",
        "动画状态 / 参数名",
        "效果 / 音效",
        "触发与停止条件"
      ],
      "rows": [
        [
          "全局规范",
          "",
          "",
          "",
          "",
          ""
        ],
        [
          "Player",
          "",
          "",
          "Idle / Move / Jump / Damage / Death",
          "",
          ""
        ],
        [
          "磁力",
          "",
          "",
          "",
          "锁定 / 吸引 / 排斥",
          ""
        ],
        [
          "Sentinel",
          "",
          "",
          "Patrol / Alert / Airborne",
          "",
          ""
        ],
        [
          "Crate / Anchor",
          "",
          "",
          "",
          "",
          ""
        ],
        [
          "Pressure Plate",
          "",
          "",
          "",
          "激活状态灯 / 音效",
          "OFF → ON / ON → OFF"
        ],
        [
          "Elevator",
          "",
          "",
          "",
          "运动与停止音效",
          ""
        ],
        [
          "Star / Checkpoint / Exit",
          "",
          "",
          "",
          "收集 / 激活 / 完成",
          ""
        ],
        [
          "背景 / UI",
          "",
          "",
          "",
          "音乐 / 按钮音效",
          ""
        ]
      ]
    },
    "ui": {
      "title": "UI 与数据",
      "owner": "D 主责 · B 提供玩家数据，E 制作布局",
      "desc": "D 公布界面功能及数据需求，B 公布 HUD 数据属性，E 自行制作 UI 并交付实际控件名称及连接方式；D 接入后验证。仅记录其他成员需要的数据名称、类型、范围、获取方式及控件功能。",
      "heads": [
        "界面",
        "控件",
        "数据来源 / 类型",
        "范围 / 更新时机",
        "按钮操作",
        "负责人"
      ],
      "rows": [
        [
          "Main Menu",
          "Start",
          "",
          "",
          "开始新游戏",
          "D / E"
        ],
        [
          "HUD",
          "Energy",
          "B 的当前值与最大值",
          "0–100% / 变化时",
          "",
          "D / B / E"
        ],
        [
          "HUD",
          "Integrity",
          "B 的生命值",
          "0–3 / 变化时",
          "",
          "D / B / E"
        ],
        [
          "HUD",
          "Stars / Deaths",
          "D 的进度数据",
          "变化时",
          "",
          "D / E"
        ],
        [
          "Pause",
          "Resume / Main Menu",
          "",
          "",
          "继续 / 返回",
          "D / E"
        ],
        [
          "Level Complete",
          "成绩 / Next",
          "",
          "",
          "下一关",
          "D / E"
        ],
        [
          "Final Results",
          "全局成绩 / Main Menu",
          "",
          "",
          "返回菜单",
          "D / E"
        ]
      ]
    },
    "level": {
      "title": "关卡配置",
      "owner": "各组件负责人填写；C 汇总环境与机关配置",
      "desc": "只记录其他关卡制作者实际需要修改或连接的 Inspector 字段：名称、类型／单位、默认值或说明，以及设置方式。开发时补充，交付 Prefab 时补齐并通知使用者。脚本内部变量无需记录。",
      "heads": [
        "Prefab / 组件",
        "Inspector 参数",
        "类型 / 单位",
        "默认值",
        "用途 / 连接方式",
        "提供者"
      ],
      "rows": [
        [
          "Terrain",
          "网格尺寸",
          "Unity Unit",
          "1 × 1",
          "平台与墙体",
          "C"
        ],
        [
          "Player",
          "跳跃高度 / 磁力范围",
          "",
          "",
          "实测后更新",
          "B"
        ],
        [
          "Crate",
          "质量 / 摩擦 / 磁力核心位置",
          "",
          "",
          "",
          "C"
        ],
        [
          "Pressure Plate",
          "关联 Elevator",
          "",
          "",
          "拖入对象引用或约定的事件",
          "C"
        ],
        [
          "Elevator",
          "起点 / 终点 / 速度 / 初始位置",
          "",
          "",
          "",
          "C"
        ],
        [
          "Sentinel",
          "巡逻区间 / 速度 / 检测范围",
          "",
          "",
          "",
          "D"
        ],
        [
          "Checkpoint",
          "复活点 / 预设恢复状态",
          "",
          "",
          "",
          "A"
        ],
        [
          "Star / Exit",
          "唯一 ID / 下一关",
          "",
          "",
          "",
          "D"
        ]
      ]
    }
  },
  "sharedIntro": "<section><h2>文件归属</h2><p>所有成员可以引用他人的文件，未经负责人同意不得修改、移动或删除。新增文件按功能归属；公共区域由组长维护。</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">区域</th><th scope=\"col\">归属</th></tr></thead><tbody><tr><td>Public · A 管理</td><td>项目设置、依赖包、公共接口、关卡模板、共享配置、综合测试场景</td></tr><tr><td>A</td><td>检查点、重置系统、Level 4</td></tr><tr><td>B</td><td>玩家、磁力、Energy、Integrity、Camera、Level 1</td></tr><tr><td>C</td><td>地形、箱子、锚点、压力板、升降梯、危险区域、Level 3</td></tr><tr><td>D</td><td>守卫、游戏管理、进度、UI 逻辑、Level 2</td></tr><tr><td>E</td><td>美术、动画、特效、音频、UI 视觉资源</td></tr></tbody></table></div><p class=\"mini\">Public 是文件所有权概念，可包括 Assets/Shared、Packages、ProjectSettings；不需要把项目设置移动到 Assets。</p></section><section class=\"section\"><h2>统一开发环境</h2><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">项目</th><th scope=\"col\">规定</th></tr></thead><tbody><tr><td>Unity</td><td>2022.3.62f3</td></tr><tr><td>项目 / 平台</td><td>Unity 2D / Windows PC</td></tr><tr><td>控制 / 坐标</td><td>键盘与鼠标 / XY 平面（X 水平、Y 垂直）</td></tr><tr><td>地形尺度</td><td>1 × 1 Unity Unit 网格</td></tr><tr><td>序列化 / Meta</td><td>Force Text / Visible Meta Files</td></tr><tr><td>依赖和全局配置</td><td>使用组长提供的初始工程；公共改动由组长管理</td></tr></tbody></table></div></section>",
  "designHtml": "<div class=\"rules-grid\"><article class=\"panel\"><h3>游戏目标</h3><p>M-0 是维护机器人，通过四个区域到达 Relay Spire，利用磁力改变自己或环境物体的运动。每关三颗可选星星，不限制通关；死亡次数不限制尝试。</p><p>目标玩家为 15–25 岁、喜欢空间思考与技巧解谜的玩家。通过规则发现、掌握及逐步组合机制形成挑战。</p></article><article class=\"panel\"><h3>操作</h3><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">输入</th><th scope=\"col\">行为</th></tr></thead><tbody><tr><td>A / D</td><td>移动与有限的空中调整</td></tr><tr><td>Space</td><td>稳定着地时跳跃</td></tr><tr><td>Mouse</td><td>360° 瞄准、辅助选择</td></tr><tr><td>左键 / 右键（按住）</td><td>吸引 / 排斥</td></tr><tr><td>快速双击 R</td><td>手动重置</td></tr></tbody></table></div></article></div><section class=\"section\"><h2>核心规则</h2><article class=\"panel\" style=\"margin-bottom:10px\"><h3>磁力与运动</h3><p>只有固定锚点、磁力箱子与磁力守卫是目标。一次锁定一个有效目标；松键、超出范围、能量耗尽或受到击退时解锁。吸引和排斥对双方施力，固定物体不移动；质量、重力、摩擦影响结果。距离越近力越强，达到上限后不再增加；释放后保留速度。墙壁不阻挡磁力，但阻挡物理移动。</p></article><article class=\"panel\" style=\"margin-bottom:10px\"><h3>Energy 与 Integrity</h3><p>Energy 为 0–100%，仅有效施力时消耗；停止施力并站在稳定地面后延迟恢复。耗尽时仍可移动。Integrity 为 3 点，不自然恢复；守卫接触扣 1 点、击退并暂时无敌，解开磁力锁定。危险坠落扣 1 点并重置；无敌期间不重复扣血。</p></article><article class=\"panel\" style=\"margin-bottom:10px\"><h3>箱子、压力板与升降梯</h3><p>所有磁力箱子均可自由移动，受重力、磁力及墙体、地形碰撞影响，可乘坐升降梯；箱子抵住墙壁或卡入凹槽时仍可作为临时锚点。玩家、箱子或守卫压住压力板时 ON；电梯移动至设定位置并保持，最后一个物体离开后 OFF 并返回。升降梯可运输各对象，本身不是磁力目标。</p></article><article class=\"panel\" style=\"margin-bottom:10px\"><h3>Magnetic Sentinel</h3><p>每个守卫拥有独立巡逻范围。Patrol 往返；Alert 在玩家可见、检测范围内且步行可达时追踪；Return 在位移或追踪后尝试走回原巡逻范围；无法步行返回时 Temporary Patrol 使用原巡逻长度在新位置建立巡逻区。守卫不主动穿墙、跳跃或走下平台，不传送；压板时仍继续行走。新巡逻区的精确边界规则由行为约定记录。</p><p>守卫只有在升降梯实际移动并承载它时，才因乘梯暂停自主移动，随梯运动。停梯或离梯后，若守卫已稳定着地、未受磁力作用且未被夹压，就重新判断追踪、返回或巡逻状态；仅站在静止梯面上不暂停自主移动。受磁、未稳定着地（包括在空中）或确实受夹压时，仍暂停自主移动。乘梯本身不影响磁力选取或施力；夹压期间守卫仍可被选中，但不会因磁力移动。</p></article><article class=\"panel\" style=\"margin-bottom:10px\"><h3>检查点与重置</h3><p>新检查点首次激活更新复活点并恢复 Integrity 与 Energy；重复访问不额外恢复。双击 R 或非致命坠落恢复预设可解状态和 Energy，保留剩余 Integrity；Integrity 归零则死亡次数 +1，满血满能量复活。重置位置、速度与磁力锁定，星星及死亡次数保留。</p></article><article class=\"panel\" style=\"margin-bottom:10px\"><h3>进度与反馈</h3><p>通过出口完成关卡，最后的 portal 完成游戏。HUD 显示 Energy、Integrity、星星与死亡次数；锁定、高亮、吸斥效果、状态灯、警戒、损伤、检查点和收集均有清楚反馈；暂停、菜单、结算可正常导航。</p></article></section><section class=\"section\"><h2>四关设计</h2><div class=\"level-list\"><article class=\"panel\"><div class=\"eyebrow\">B / 难度 1/5 · 三星 2/5</div><h3>01 · Broken Transit Line</h3><ul class=\"checklist\"><li>A：安全区试验吸引、排斥及能量；Star 1。</li><li>B：超出普通跳跃距离的缺口，使用锚点跨越；检查点。</li><li>C：更远的跨越，利用惯性及释放时机；Star 2、检查点。</li><li>D：精确高处落点取得 Star 3；主线出口较容易。</li></ul></article><article class=\"panel\"><div class=\"eyebrow\">D / 难度 2/5 · 三星 3/5</div><h3>02 · Security Sector</h3><ul class=\"checklist\"><li>A：安全观察守卫的巡逻、追踪与受力。</li><li>B：使用移动守卫跨越缺口。</li><li>C：观察守卫周期压板与升降梯；利用吸引获取 Star 1；检查点。</li><li>D：隔墙斥力取得 Star 2；拉守卫到独立平台重新巡逻并触发电梯取得 Star 3。</li></ul></article><article class=\"panel\"><div class=\"eyebrow\">C / 难度 3/5 · 三星 4/5</div><h3>03 · Cargo Terminal</h3><ul class=\"checklist\"><li>A：把箱子移到压力板，使升降梯升起并获取 Star 1。</li><li>B：隔墙使用箱子跨越，再推动箱子压板；检查点。</li><li>C：主路径向右，左侧 Star 2 提示凹槽与箱子关系；复用电梯运输第二箱。</li><li>D：将箱子放入高处凹槽，借斥力到达 Star 3。</li></ul></article><article class=\"panel\"><div class=\"eyebrow\">A / 难度 4/5 · 三星 5/5</div><h3>04 · Relay Spire</h3><ul class=\"checklist\"><li>A：Crate 1 压板、临时台阶及移动守卫跨越，Star 1 与 CP-A。</li><li>B：短巡逻守卫、Crate 2 与电梯，安全通过后到 CP-B。</li><li>C：复用电梯，短巡逻守卫操作压力板；运输 Crate 3，获取 Star 2，并将长巡逻守卫移至后方。</li><li>D：深坑用 Crate 3 约束、斥力登梯，再压板通向出口；长巡逻守卫触及远端压力板取得 Star 3。C/D 共用 CP-B。</li></ul></article></div><p class=\"mini\">具体地形草图及位置请使用组长分享的原始设计 PDF；本页整理规则和关卡结构，未公开发布原始作业文件。</p></section>",
  "docsHtml": "<section class=\"section\" id=\"docs\"><h2>报告与个人贡献</h2><p>详细报告要求、贡献记录及演示分工见团队开发文档。所有共享记录在同一份 Sheets 中填写。</p><div class=\"row\"><a class=\"btn primary\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.sv52nrc092s8\" target=\"_blank\" rel=\"noopener\">报告与演示要求</a><a class=\"btn quiet\" href=\"https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit?tab=t.umapuds72aqs\" target=\"_blank\" rel=\"noopener\">开发日志与证据要求</a></div><div class=\"section-nav\"><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=0\" target=\"_blank\" rel=\"noopener\">测试与修复记录</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=101\" target=\"_blank\" rel=\"noopener\">开发日志</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=102\" target=\"_blank\" rel=\"noopener\">外部资源记录</a><a href=\"https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit#gid=103\" target=\"_blank\" rel=\"noopener\">团队贡献记录</a></div><details class=\"accordion\"><summary>展开报告结构与个人记录参考</summary><div class=\"inside\"><div class=\"rules-grid\"><article class=\"panel\"><h3>报告结构</h3><p>推荐 15–25 页，正文最多 30 页（不计封面、目录、参考文献、附录）。</p><ol><li>Game Overview · A</li><li>Game Design · A、B、D、E</li><li>Level Design · 各关负责人</li><li>Technical Implementation · 各系统负责人</li><li>Testing & Improvements · 全员记录，A 汇总</li><li>Asset Credits · E 汇总</li><li>Team Contribution Record · A 汇总</li></ol><p>附录：开发日志、五份个人贡献记录、评分标准。技术部分使用短代码示例（约 15 行以内）及截图说明。</p></article><article class=\"panel\"><h3>开发日志与个人记录</h3><p>每项主要贡献保留至少两类证据，例如 Commit 与截图；记录具体问题、修复及验证结果。</p><pre>日期 | 成员 | 任务 | 状态 | 证据（Commit、文件或截图）\n</pre><button data-copytext=\"log\">复制开发日志模板</button><pre>姓名（在私有文件填写）\n1. 分配职责\n2. 已完成任务与具体 Unity 文件/对象\n3. 测试与报告贡献\n4. 每项主要贡献的证据（至少两类来源）\n5. 150–250 words 个人反思：问题、解决方法与收获</pre><button data-copytext=\"contribution\">复制个人贡献模板</button></article></div></div></details></section><section class=\"section\"><h2>最终提交清单</h2><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">材料</th><th scope=\"col\">负责人</th></tr></thead><tbody><tr><td>Report PDF：封面姓名和 Student ID、贡献记录及附录、评分标准</td><td>A 汇总；各成员供稿</td></tr><tr><td>PPTX 或 PDF</td><td>E 排版；全员供稿</td></tr><tr><td>Windows Build 文件夹 ZIP 或工作 WebGL 链接</td><td>B</td></tr><tr><td>完整 Unity Project 及 Build 链接，讲师可访问</td><td>B 上传、A 检查</td></tr><tr><td>每关 2–5 张含 HUD 截图</td><td>各关负责人</td></tr><tr><td>GroupName_Assignment2.zip；12 月 18 日 23:59 Moodle</td><td>A</td></tr></tbody></table></div><p>每位成员必须参加演示：12–15 分钟小组展示，约 5 分钟 Q&A；每人解释自己的工作与至少一个设计或开发决定。实际演示时间以 Moodle 通知为准。</p><p class=\"mini\">报告成稿及截图文件夹由组长另行通知；共享记录表已建立。不要把姓名、Student ID 或个人评价提交到公开网页仓库。</p></section>",
  "gitHtml": "<section class=\"section\"><h2>第一次获取项目 · 9 日</h2><ol class=\"checklist\"><li>登录 GitHub，接受组长邀请；安装 GitHub Desktop（或 Git），安装 Unity Hub 与 Unity 2022.3.62f3。</li><li>在 GitHub Desktop 选择 File → Clone Repository，选择 magnetic_momentum；没有访问权限时联系组长。</li><li>在 Unity Hub 中选择 Add / Add project from disk，打开包含 Assets、Packages、ProjectSettings 的工程目录；使用指定版本。</li><li>打开组长提供的场景，进入 Play Mode，确保没有编译错误。</li><li>GitHub Desktop 中切换到组长分配的开发分支（例如 dev-b）；如尚未创建，由组长建立或经其同意创建。选择 Publish branch。</li></ol></section><section class=\"section\"><h2>每天开始与交付</h2><div class=\"rules-grid\"><article class=\"panel\"><h3>开始开发前</h3><p>退出 Play Mode、保存自己的工作。先 Commit 本地修改；Fetch origin，更新 main，再切回个人分支并合并 main（Branch → Merge into current branch）。解决冲突后运行测试场景。</p></article><article class=\"panel\"><h3>提交成果</h3><p>检查 Changes，只提交自己负责的文件及对应 .meta；按功能写 Commit 信息。Push origin 后创建 Pull Request，base 为 main，compare 为自己的分支；写清节点编号、功能与证据，由组长审核合并。</p></article></div><details class=\"accordion\" style=\"margin-top:12px\"><summary>使用命令行（可选）</summary><div class=\"inside\"><pre><code>git clone https://github.com/Loyallier/magnetic_momentum.git\ncd magnetic_momentum\ngit fetch origin\ngit switch dev-b\ngit merge origin/main\n# 开发并保存自己的文件；检查修改\ngit status\ngit add Assets/你的文件及对应.meta\ngit commit -m \"B2: implement magnetic target\"\ngit push -u origin dev-b</code></pre><p class=\"mini\">dev-b 是示例分支；请使用组长实际分配的分支名。完成后在 GitHub 创建 PR。</p></div></details></section><section class=\"section\"><h2>文件规则</h2><p>版本管理保留 Assets、Packages、ProjectSettings 及对应 .meta。统一 Unity .gitignore 排除 Library、Temp、Obj、Logs、UserSettings、Builds 等本地缓存和构建产物。不要直接向 main 推送未经审核的修改。出现冲突时联系文件负责人，不要随意选择覆盖；合并后重新打开 Unity 验证引用及场景。</p></section>",
  "docsTemplate": "日期 | 成员 | 任务 | 状态 | 证据（Commit、文件或截图）\n",
  "contribution": "姓名（在私有文件填写）\n1. 分配职责\n2. 已完成任务与具体 Unity 文件/对象\n3. 测试与报告贡献\n4. 每项主要贡献的证据（至少两类来源）\n5. 150–250 words 个人反思：问题、解决方法与收获"
};
