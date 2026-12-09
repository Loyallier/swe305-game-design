window.GUIDE = {
  "roles": {
    "A": {
      "name": "组长与游戏整合",
      "en": "Project lead & integration",
      "desc": "组长岗位 · 负责项目基础、第四关及成品质量。",
      "work": "协调、关卡设计、综合调试",
      "tasks": [
        "管理 Unity 工程、GitHub 仓库及公共项目配置。",
        "协调公共接口、协作规则及各成员交付。",
        "制作公共关卡模板、检查点、手动重置、坠落及死亡复活系统。",
        "制作第四关及三个可选星星。",
        "合并各成员成果，处理跨模块问题。",
        "汇总报告、演示材料并完成最终提交。"
      ],
      "tester": "负责测试检查点、重置、坠落及死亡复活，并验收完整游戏。"
    },
    "B": {
      "name": "玩家与磁力系统",
      "en": "Player & magnetism",
      "desc": "制作玩家操作以及整个游戏共用的磁力机制。",
      "work": "C#、物理、操作手感",
      "tasks": [
        "制定公共物理规格及磁力接口。",
        "制作玩家移动、跳跃、鼠标瞄准、目标高亮及锁定。",
        "实现吸引、排斥、双向受力、惯性及通用磁力目标组件。",
        "实现 Energy、Integrity、伤害、击退、无敌及镜头跟随。",
        "接入玩家动画、磁力特效及相关音效。",
        "制作第一关及三个可选星星。",
        "导出 Windows 游戏，上传完整 Unity 工程及最终游戏。"
      ],
      "tester": "负责测试玩家操作、磁力交互及 Windows Build，组织箱子与守卫的磁力联合测试。"
    },
    "C": {
      "name": "环境与机关系统",
      "en": "Environment & machinery",
      "desc": "制作玩家能够操纵的物体和机械装置。",
      "work": "物理交互、组件配置、空间解谜",
      "tasks": [
        "制作平台、墙体、凹槽及危险区域。",
        "制作固定锚点及自由移动的磁力箱子。",
        "制作压力板、升降梯、多物体触发及返回逻辑。",
        "实现玩家、箱子、守卫的升降梯运输功能。",
        "提供机关恢复配置及关卡可调参数。",
        "接入环境外观、机关动画及音效。",
        "制作第三关及三个可选星星。"
      ],
      "tester": "负责测试环境与机关，并组织玩家、箱子及守卫的升降梯运输联合测试。"
    },
    "D": {
      "name": "守卫与游戏流程",
      "en": "Sentinel & game flow",
      "desc": "制作守卫行为，并连接菜单、进度和关卡。",
      "work": "状态逻辑、行为编程、UI 接入",
      "tasks": [
        "制作守卫巡逻、追踪、返回及临时巡逻行为。",
        "实现守卫的磁力响应、接触伤害、运输及重置响应。",
        "制作星星、关卡出口、死亡统计及游戏进度系统。",
        "实现主菜单、HUD、暂停、关卡切换及结算。",
        "接入守卫动画、特效、UI 及全局音频播放功能。",
        "制作第二关及三个可选星星。"
      ],
      "tester": "负责测试守卫行为、玩家受伤交互、游戏进度、HUD 及游戏流程。"
    },
    "E": {
      "name": "美术与音频",
      "en": "Art & audio",
      "desc": "统一所有视觉与听觉资源，并制作可接入 Unity 的表现组件。",
      "work": "视觉设计、动画、音频、Unity 资源配置",
      "tasks": [
        "确定整体美术风格及资源规范。",
        "制作玩家、守卫、地形、背景、机关及交互物体的视觉资源。",
        "制作角色动画、磁力特效及其他游戏反馈效果。",
        "设计并制作所有游戏界面。",
        "准备背景音乐及音效，完成 Unity 资源配置。",
        "协助各关卡负责人完成场景美化。",
        "整理外部资源授权记录及演示 PPT 排版。"
      ],
      "tester": "负责检查动画、特效、音乐、音效是否正确播放及视觉显示是否正常。"
    }
  },
  "nodes": [
    {
      "id": "A1",
      "title": "建立项目与协作基础",
      "periods": [
        [
          9,
          9
        ]
      ],
      "summary": "准备统一工程、分支、访问权限及公共协作规则。",
      "steps": [
        "开放 Unity 工程及仓库，统一版本、公共目录、项目配置及成员分支。",
        "组织各负责人明确开工必需的公共接口，接口由实际实现者定义；A 汇总协调。",
        "确定重置、伤害、死亡等跨模块事件顺序。其余细节按开发进度补充。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B、C、D",
          "text": "获取物理、对象及各自系统接口定义。"
        },
        {
          "type": "了解",
          "who": "E",
          "text": "确认资源尺寸和导入要求。"
        }
      ],
      "deliver": [
        {
          "text": "可打开的 Unity 工程、GitHub 分支及成员权限",
          "method": "在游戏仓库 main 发布基础工程并邀请成员",
          "link": "repo"
        },
        {
          "text": "重置系统接口、跨模块状态表及协调确认的公共约定",
          "method": "填写 Google Docs「01 公共协作约定」",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 9,
          "label": "项目与公共约定",
          "to": "全员",
          "slot": ""
        }
      ],
      "tests": [
        "确认全员可打开工程并进入 Play Mode，无编译错误。"
      ],
      "refs": [
        "agreement",
        "git",
        "ai"
      ],
      "accept": "工程可运行，接口实现者、调用者及事件顺序清楚；待定项有负责人。"
    },
    {
      "id": "A2",
      "title": "制作公共关卡模板",
      "periods": [
        [
          10,
          10
        ]
      ],
      "summary": "建立可复制的场景结构与公共测试场景。",
      "steps": [
        "安排地形层级、出生点、玩家、镜头、HUD 与管理器；缺少的组件先用占位对象。",
        "说明如何复制模板、配置场景及替换占位组件。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B、D",
          "text": "确认玩家、镜头和游戏管理器的放置与引用方式。"
        }
      ],
      "deliver": [
        {
          "text": "LevelTemplate 场景、公共测试场景",
          "method": "提交至 main，通知 B、C、D 同步",
          "link": "repo"
        },
        {
          "text": "模板复制及使用方法",
          "method": "填写 Google Docs「01 公共协作约定」中的关卡配置表",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 10,
          "label": "公共关卡模板",
          "to": "B、C、D",
          "slot": ""
        }
      ],
      "tests": [
        "复制模板并运行，确认引用、出生点及场景结构正确。"
      ],
      "refs": [
        "agreement",
        "git"
      ],
      "accept": "成员可以复制模板开工，替换占位对象不破坏结构。"
    },
    {
      "id": "A3",
      "title": "制作检查点与重置系统",
      "periods": [
        [
          10,
          12
        ]
      ],
      "summary": "实现检查点、手动重置、坠落、死亡复活与场景状态恢复。",
      "steps": [
        "按已确认规则实现检查点、双击 R、坠落和复活。",
        "提供恢复配置，使箱子、守卫及机关恢复至预设可解状态。",
        "先用模拟组件测试，12 日取得 B 的状态接口后联调。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B",
          "text": "玩家状态读取、恢复及解锁接口。"
        },
        {
          "type": "了解",
          "who": "C、D",
          "text": "机关、箱子、守卫恢复方法及进度接口。"
        }
      ],
      "deliver": [
        {
          "text": "Checkpoint Prefab、重置管理脚本及恢复配置",
          "method": "提交至 main，通知各关卡负责人同步",
          "link": "repo"
        },
        {
          "text": "重置接口及关卡恢复配置说明",
          "method": "填写 Google Docs「01 公共协作约定」",
          "link": "agreement"
        },
        {
          "text": "检查点与重置联合测试记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 12,
          "label": "检查点与重置系统",
          "to": "B、C、D",
          "slot": "后段"
        }
      ],
      "tests": [
        "负责组织 B、C、D 联测：新旧检查点、手动重置、非致命坠落、无敌期间坠落、死亡复活。",
        "确认星星保留、死亡次数正确、恢复后的关卡仍可解。"
      ],
      "refs": [
        "rules",
        "agreement",
        "testGuide",
        "testing"
      ],
      "accept": "生命值、能量、位置、速度与锁定恢复符合规则，无重复扣血或死亡计数。"
    },
    {
      "id": "A4",
      "title": "制作第四关并整合游戏",
      "periods": [
        [
          10,
          15
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "搭建第四关，逐步接入各模块，完成全部保留关卡的整合。",
      "steps": [
        "10 日起搭建第四关地形，组件可用后逐区接入，完成主线和三个可选星星。",
        "13 日检查关键联动，若进度不足，简化第四关次要谜题，确保至少三关完整可玩。",
        "14 日合并前三关，15 日前段提供完整功能版本；14–16 日接入检查点、重置反馈及第四关装饰。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B、C、D",
          "text": "玩家、环境、机关、守卫、星星与出口的使用方法。"
        },
        {
          "type": "配合",
          "who": "D",
          "text": "验证关卡切换、进度及重置的数据保留。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "第四关场景美化与效果播放检查。"
        }
      ],
      "deliver": [
        {
          "text": "Level 4 场景及三星挑战、完整游戏功能版本",
          "method": "提交至 main，通知 B 构建",
          "link": "repo"
        },
        {
          "text": "第四关截图、报告供稿",
          "method": "上传组长指定的共享文件夹（链接待通知）",
          "link": "report"
        },
        {
          "text": "综合交互及可解性测试记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 13,
          "label": "检查范围与关键联动",
          "to": "全员",
          "slot": "后段"
        },
        {
          "day": 15,
          "label": "完整可玩游戏",
          "to": "B",
          "slot": "前段"
        }
      ],
      "tests": [
        "测试第四关主线、三星和 CP-B 恢复；确认所有保留关卡从菜单可通关。"
      ],
      "refs": [
        "design",
        "rules",
        "agreement",
        "testing"
      ],
      "accept": "15 日可完整游玩；若简化范围，明确通知受影响成员。"
    },
    {
      "id": "A5",
      "title": "最终测试与作业提交",
      "periods": [
        [
          16,
          18
        ]
      ],
      "summary": "验收独立运行的成品、汇总报告和演示材料、完成提交。",
      "steps": [
        "16 日冻结新增功能，组织修复并复测；17 日审核最终 Build 和报告。",
        "汇总成员贡献、测试记录、截图和演示材料；检查提交清单、文件权限及 ZIP。",
        "18 日 23:59 前在 Moodle 提交。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B",
          "text": "最终 Build 与 Unity 工程上传链接。"
        },
        {
          "type": "了解",
          "who": "E",
          "text": "资源授权及 PPT 排版完成情况。"
        }
      ],
      "deliver": [
        {
          "text": "完整游戏验收记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        },
        {
          "text": "报告 PDF、演示材料、完整提交 ZIP",
          "method": "上传组长指定的共享文件夹（链接待通知）；最终提交至 Moodle",
          "link": "report"
        }
      ],
      "milestones": [
        {
          "day": 17,
          "label": "报告及成品审核",
          "to": "全员",
          "slot": ""
        },
        {
          "day": 18,
          "label": "最终提交",
          "to": "讲师",
          "slot": "23:59 前"
        }
      ],
      "tests": [
        "负责在 Editor 外测试完整游戏：关卡、三星、检查点、菜单、HUD、暂停、结算；修复后复验。"
      ],
      "refs": [
        "testGuide",
        "testing",
        "report",
        "contribution"
      ],
      "accept": "完整提交包、构建可独立运行，权限可访问，符合提交要求。"
    },
    {
      "id": "B1",
      "title": "确定物理规格及公共接口",
      "periods": [
        [
          9,
          9
        ]
      ],
      "summary": "确定统一物理基准，定义自己系统的公共 C# 接口。",
      "steps": [
        "与 C、D 确定物体尺寸、碰撞体、质量、核心位置、重力及碰撞层；未实测数值标暂定。",
        "定义 MagneticTarget 的目标识别、核心位置、接收外力；定义玩家伤害、Energy、Integrity 读取及恢复接口。",
        "向 D 提供 HUD 数据类型与更新方式，向 E 提供玩家尺寸和主要表现需求。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "A",
          "text": "确认伤害、死亡及重置处理顺序。"
        },
        {
          "type": "了解",
          "who": "C、D",
          "text": "环境物体与守卫的尺寸和行为需求。"
        }
      ],
      "deliver": [
        {
          "text": "物理与对象规格表中的 B 条目及汇总规格",
          "method": "填写 Google Docs「01 公共协作约定」中的物理与对象规格表",
          "link": "agreement"
        },
        {
          "text": "磁力目标、玩家伤害、状态数据及恢复 C# 接口定义",
          "method": "填写 Google Docs「01 公共协作约定」中的公共 C# 接口表",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 9,
          "label": "物理规格及 B 接口",
          "to": "A、C、D、E",
          "slot": ""
        }
      ],
      "tests": [
        "核对调用者能按接口定义编写代码，函数参数、返回值、引用方式明确。"
      ],
      "refs": [
        "agreement",
        "rules",
        "ai"
      ],
      "accept": "B 负责定义并实现所属接口，A 协调；不必提前确定所有动画细节。"
    },
    {
      "id": "B2",
      "title": "制作玩家与磁力系统",
      "periods": [
        [
          10,
          12
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "完成玩家控制、磁力、Energy、Integrity、伤害及镜头。",
      "steps": [
        "优先实现通用磁力目标组件及固定、可移动目标示例。",
        "制作移动、跳跃、鼠标瞄准、目标高亮、锁定、吸引排斥、惯性；测量运动参数。",
        "完善能量、生命、击退、无敌、镜头及状态接口。",
        "14–16 日接入 E 提供的玩家动画、磁力特效、跳跃与受伤等音效，修复问题。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "A",
          "text": "玩家状态恢复与复活测试。"
        },
        {
          "type": "配合",
          "who": "C",
          "text": "玩家升降梯运输测试。"
        },
        {
          "type": "配合",
          "who": "D",
          "text": "守卫伤害及 HUD 数据测试。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "接入玩家资源并验证播放。"
        }
      ],
      "deliver": [
        {
          "text": "10 日 MagneticTarget 组件及调用示例；11 日可操作 Player Prefab；12 日完整玩家组件、脚本及状态接口",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "实测运动参数、接口及组件配置说明",
          "method": "填写 Google Docs「01 公共协作约定」",
          "link": "agreement"
        },
        {
          "text": "磁力交互测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 10,
          "label": "通用磁力目标组件",
          "to": "C、D",
          "slot": ""
        },
        {
          "day": 11,
          "label": "玩家原型及运动参数",
          "to": "A、C、D",
          "slot": ""
        },
        {
          "day": 12,
          "label": "完整玩家系统及状态接口",
          "to": "A、D",
          "slot": "前段"
        }
      ],
      "tests": [
        "负责组织 C、D 联测玩家、箱子、守卫之间的磁力；检查有效施力耗能、锁定解除、力衰减、释放惯性及墙体碰撞。",
        "检查伤害、击退、无敌及镜头。"
      ],
      "refs": [
        "rules",
        "agreement",
        "git",
        "testGuide",
        "testing"
      ],
      "accept": "固定锚点不动，箱子与守卫响应外力；玩家功能符合规则且可供关卡使用。"
    },
    {
      "id": "B3",
      "title": "制作第一关",
      "periods": [
        [
          11,
          14
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "制作移动和磁力教学关卡、基础谜题与三星挑战。",
      "steps": [
        "可提前搭建地形，逐步接入玩家、固定锚点、检查点、星星及出口。",
        "设计引导提示、逐步提升难度，14 日交付可玩主线及三星；随后接入正式外观并修复问题。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A、C、D",
          "text": "模板、检查点、环境、星星及出口的使用方式。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "第一关装饰及视觉检查。"
        }
      ],
      "deliver": [
        {
          "text": "Level 1 场景、教学提示及三星挑战",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "关卡截图与报告供稿",
          "method": "上传组长指定的共享文件夹（链接待通知）",
          "link": "report"
        },
        {
          "text": "关卡通关及重置测试记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 14,
          "label": "第一关",
          "to": "A",
          "slot": ""
        }
      ],
      "tests": [
        "自行测试主线、三星、教学提示及重置后可解性。"
      ],
      "refs": [
        "design",
        "agreement",
        "testing",
        "report"
      ],
      "accept": "主线及三星均可达，提示明确，无阻断。"
    },
    {
      "id": "B4",
      "title": "游戏构建与上传",
      "periods": [
        [
          12,
          12
        ],
        [
          15,
          17
        ]
      ],
      "summary": "提前验证 Windows 构建，导出、测试及上传最终游戏和工程。",
      "steps": [
        "12 日使用测试场景导出最小 Build，检查平台、场景和输入。",
        "15 日取得 A 的完整功能版后导出测试 Build，检查独立运行及完整流程。",
        "16–17 日修复后重新构建，完整测试并上传游戏和工程。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A",
          "text": "完整功能版及最终验收结果。"
        }
      ],
      "deliver": [
        {
          "text": "12 日基础 Build、15 日完整测试 Build、17 日最终 Windows Build 及完整 Unity 工程",
          "method": "上传组长指定的共享文件夹（链接待通知）；向 A 提供可访问的下载链接",
          "link": "report"
        },
        {
          "text": "构建测试与修复记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 12,
          "label": "基础 Windows 构建测试",
          "to": "A",
          "slot": "后段"
        },
        {
          "day": 15,
          "label": "完整测试 Build",
          "to": "全员",
          "slot": "后段"
        },
        {
          "day": 17,
          "label": "最终 Build 与工程链接",
          "to": "A",
          "slot": ""
        }
      ],
      "tests": [
        "负责 Windows Build 测试：Editor 外启动、操作、切换、暂停、结算、退出；最终链接权限及文件完整性。"
      ],
      "refs": [
        "git",
        "testGuide",
        "testing",
        "report"
      ],
      "accept": "游戏独立运行且可通关，下载链接和构建文件完整。"
    },
    {
      "id": "C1",
      "title": "确定环境及机关规格",
      "periods": [
        [
          9,
          9
        ]
      ],
      "summary": "确认环境对象的物理规格和跨模块接口。",
      "steps": [
        "确定平台、墙、凹槽、自由箱子、锚点、压力板、升降梯的尺寸、碰撞、质量及核心位置。",
        "定义压力板、升降梯、运输及环境恢复需要的公共接口。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "B",
          "text": "提供环境对象条目，统一物理基准。"
        },
        {
          "type": "配合",
          "who": "A",
          "text": "确认环境恢复与危险区事件。"
        },
        {
          "type": "了解",
          "who": "D",
          "text": "守卫触发压力板、运输与行为需求。"
        }
      ],
      "deliver": [
        {
          "text": "环境对象尺寸、质量、碰撞及核心位置",
          "method": "填写 Google Docs「01 公共协作约定」中的物理与对象规格表",
          "link": "agreement"
        },
        {
          "text": "环境、机关、运输和恢复相关 C# 接口定义",
          "method": "填写 Google Docs「01 公共协作约定」中的公共 C# 接口表",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 9,
          "label": "环境规格与 C 接口",
          "to": "A、B、D、E",
          "slot": ""
        }
      ],
      "tests": [
        "确认接口可被其他模块调用，参数及引用方式明确。"
      ],
      "refs": [
        "agreement",
        "rules",
        "ai"
      ],
      "accept": "C 定义并实现环境接口，暂定值可随实测更新。"
    },
    {
      "id": "C2",
      "title": "制作基础环境与磁力物体",
      "periods": [
        [
          10,
          11
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "制作基础地形、固定锚点、自由磁力箱子及危险区。",
      "steps": [
        "制作平台、墙、凹槽、危险区域的可复用对象及碰撞体。",
        "接入 B 的通用磁力目标组件，固定锚点不动，箱子自由移动，受重力及墙体、地形约束。",
        "14–16 日接入 E 提供的地形、锚点和箱子外观。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B",
          "text": "通用磁力目标组件的用法。"
        },
        {
          "type": "配合",
          "who": "B",
          "text": "玩家与箱子、锚点的磁力测试。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "环境外观接入和检查。"
        }
      ],
      "deliver": [
        {
          "text": "地形、墙、凹槽、固定锚点、自由箱子及危险区域 Prefab",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "组件配置方法、碰撞层及可调参数",
          "method": "填写 Google Docs「01 公共协作约定」中的关卡配置表",
          "link": "agreement"
        },
        {
          "text": "环境测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 11,
          "label": "基础环境 Prefab",
          "to": "A、B、D",
          "slot": ""
        }
      ],
      "tests": [
        "负责环境与箱子自测：固定锚点不移动，自由箱子可受力，碰撞与危险区识别正常。"
      ],
      "refs": [
        "rules",
        "agreement",
        "git",
        "testing"
      ],
      "accept": "各关卡可直接使用；箱子可以自由移动。"
    },
    {
      "id": "C3",
      "title": "制作压力板与升降梯系统",
      "periods": [
        [
          10,
          13
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "实现持续触发、返回、运输与机关恢复，并组织联合测试。",
      "steps": [
        "实现玩家、箱子、守卫压住压力板时 ON；最后一个离开才 OFF。",
        "升降梯移动至对应位置并保持，OFF 立即返回，支持中途反向及运输所有对象。",
        "提供 Inspector 可调端点、速度及关联对象；12 日基础功能可用，13 日和真实守卫联调。",
        "14–16 日接入状态灯、机关动画及音效。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "A",
          "text": "测试箱子与机关重置。"
        },
        {
          "type": "了解",
          "who": "B、D",
          "text": "玩家、守卫的运动及运输接口。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "机关反馈资源接入。"
        }
      ],
      "deliver": [
        {
          "text": "PressurePlate、Elevator Prefab 及可复现运输测试场景",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "机关参数、连接方法及状态恢复说明",
          "method": "填写 Google Docs「01 公共协作约定」中的关卡配置及行为状态表",
          "link": "agreement"
        },
        {
          "text": "压力板与运输联合测试记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 12,
          "label": "基础压力板与升降梯",
          "to": "A、D",
          "slot": "前段"
        },
        {
          "day": 13,
          "label": "运输联合测试",
          "to": "A、D",
          "slot": "后段"
        }
      ],
      "tests": [
        "负责组织 B、D 联测玩家、箱子、守卫运输；测试多物体压板、中途反向、登离、磁力和重置。",
        "问题由对应功能负责人修复，C 确认运输复测结果。"
      ],
      "refs": [
        "rules",
        "agreement",
        "testGuide",
        "testing"
      ],
      "accept": "基础机关能用于关卡；13 日三类对象运输稳定，重置无残留接触。"
    },
    {
      "id": "C4",
      "title": "制作第三关",
      "periods": [
        [
          11,
          14
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "利用自由箱子、凹槽、压力板和升降梯制作谜题。",
      "steps": [
        "先搭建地形，基础环境及玩家、箱子运输可用后开始测试，不必等待全部守卫运输问题解决。",
        "完成主线、三星、检查点，14 日交付可玩关卡；随后美化和修复。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A、B、D",
          "text": "检查点、玩家、星星与出口的使用方法。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "第三关场景美化。"
        }
      ],
      "deliver": [
        {
          "text": "Level 3 场景及三星挑战",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "关卡截图与报告供稿",
          "method": "上传组长指定的共享文件夹（链接待通知）",
          "link": "report"
        },
        {
          "text": "关卡测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 14,
          "label": "第三关",
          "to": "A",
          "slot": ""
        }
      ],
      "tests": [
        "自行测试主线、三星、箱子位置及检查点恢复后可解性。"
      ],
      "refs": [
        "design",
        "rules",
        "agreement",
        "testing",
        "report"
      ],
      "accept": "主线及三星均可达，重置能恢复可解状态。"
    },
    {
      "id": "D1",
      "title": "确认守卫规格、接口与界面需求",
      "periods": [
        [
          9,
          9
        ]
      ],
      "summary": "确定守卫与进度系统接口，并向 E 提供界面需求。",
      "steps": [
        "给出守卫尺寸、质量、核心位置、巡逻长度及检测范围。",
        "定义守卫外力响应、状态、星星、出口、进度、死亡统计与场景切换的公共接口。",
        "列出菜单、HUD、暂停及结算界面需要显示的数据和按钮，交给 E。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "B",
          "text": "确认物理、磁力及玩家伤害接口。"
        },
        {
          "type": "配合",
          "who": "A",
          "text": "确认重置、进度处理与死亡统计入口。"
        },
        {
          "type": "了解",
          "who": "C",
          "text": "机关触发及运输方式。"
        }
      ],
      "deliver": [
        {
          "text": "守卫规格、守卫与进度系统 C# 接口定义",
          "method": "填写 Google Docs「01 公共协作约定」中的物理及 C# 接口表",
          "link": "agreement"
        },
        {
          "text": "UI 数据、控件及按钮需求",
          "method": "填写 Google Docs「01 公共协作约定」中的 UI 与数据表",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 9,
          "label": "守卫规格、D 接口及 UI 需求",
          "to": "A、B、C、E",
          "slot": ""
        }
      ],
      "tests": [
        "确认死亡统计仅一个更新入口，HUD 数据及按钮需求明确。"
      ],
      "refs": [
        "agreement",
        "rules",
        "ai"
      ],
      "accept": "D 定义并实现所属接口，E 可据需求设计界面。"
    },
    {
      "id": "D2",
      "title": "制作守卫系统",
      "periods": [
        [
          10,
          13
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "制作完整磁力守卫行为、伤害及重置响应。",
      "steps": [
        "11 日提供基础守卫：独立巡逻范围、追踪、边缘与墙体判断、磁力响应。",
        "完善返回原巡逻区、不可达时临时巡逻、接触伤害、运输及重置；13 日前段交付真实守卫供 C 联调。",
        "14–16 日接入守卫动画、警戒及伤害效果、修复问题。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B",
          "text": "磁力目标及玩家伤害接口。"
        },
        {
          "type": "配合",
          "who": "B",
          "text": "守卫磁力交互测试。"
        },
        {
          "type": "配合",
          "who": "A",
          "text": "守卫恢复测试。"
        },
        {
          "type": "配合",
          "who": "C",
          "text": "守卫运输测试。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "守卫动画与音效播放检查。"
        }
      ],
      "deliver": [
        {
          "text": "11 日基础 Sentinel Prefab；13 日完整守卫组件及行为脚本",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "巡逻及状态参数、恢复和使用说明",
          "method": "填写 Google Docs「01 公共协作约定」",
          "link": "agreement"
        },
        {
          "text": "守卫伤害与行为测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 11,
          "label": "守卫原型",
          "to": "A、C",
          "slot": ""
        },
        {
          "day": 13,
          "label": "完整守卫功能",
          "to": "A、C",
          "slot": "前段"
        }
      ],
      "tests": [
        "负责守卫自测与 B 的伤害联合测试；检查受磁力后返回或重新巡逻、不主动穿墙或走下平台。",
        "配合 C 验证真实升降梯运输，不以完整运输测试作为守卫开工前提。"
      ],
      "refs": [
        "rules",
        "agreement",
        "testGuide",
        "testing"
      ],
      "accept": "守卫四种状态、接触伤害与恢复正常；运输问题在 C3 联测中解决。"
    },
    {
      "id": "D3",
      "title": "制作游戏进度与界面系统",
      "periods": [
        [
          10,
          13
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "实现游戏进度、星星出口、HUD、菜单及完整游戏流程。",
      "steps": [
        "优先完成星星唯一标识、收集、出口、死亡次数与新游戏初始化，11 日交付。",
        "使用占位 UI 和模拟数据开发菜单、暂停、继续、关卡切换及结算；取得 B 状态数据和 E UI 后接入。",
        "完善全局音乐及音效播放；14–16 日接入剩余正式资源并修复问题。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "B",
          "text": "Energy、Integrity 当前值及最大值。"
        },
        {
          "type": "配合",
          "who": "A",
          "text": "检查点重置时保留进度及死亡统计。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "UI 资源、动画与音效播放检查。"
        }
      ],
      "deliver": [
        {
          "text": "11 日 Star、Exit Prefab 与进度脚本；13 日可操作的菜单、HUD、暂停、场景切换、结算及音频管理",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "进度与 UI 接口、配置说明",
          "method": "填写 Google Docs「01 公共协作约定」",
          "link": "agreement"
        },
        {
          "text": "游戏流程与 HUD 联合测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 11,
          "label": "星星、出口及进度接口",
          "to": "A、B、C",
          "slot": ""
        },
        {
          "day": 13,
          "label": "完整游戏流程",
          "to": "A、B",
          "slot": "后段"
        }
      ],
      "tests": [
        "负责组织 A、B、E 测试 HUD、进度、暂停和关卡切换；星星只计一次、重置保留、新游戏清空本轮数据。"
      ],
      "refs": [
        "rules",
        "agreement",
        "testGuide",
        "testing"
      ],
      "accept": "从菜单进入、暂停继续、各关切换、结算均正常，HUD 实时准确。"
    },
    {
      "id": "D4",
      "title": "制作第二关",
      "periods": [
        [
          11,
          14
        ],
        [
          14,
          16,
          "support"
        ]
      ],
      "summary": "利用守卫、压力板和升降梯制作谜题与三星挑战。",
      "steps": [
        "先搭建地形，随守卫及机关完成接入组件。",
        "完成周期性机关、守卫磁力谜题、主线和三星；14 日交付可玩关卡，随后美化和修复。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A、B、C",
          "text": "模板、玩家、检查点及机关配置方式。"
        },
        {
          "type": "配合",
          "who": "E",
          "text": "第二关场景美化。"
        }
      ],
      "deliver": [
        {
          "text": "Level 2 场景及三星挑战",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "关卡截图与报告供稿",
          "method": "上传组长指定的共享文件夹（链接待通知）",
          "link": "report"
        },
        {
          "text": "关卡测试结果",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        }
      ],
      "milestones": [
        {
          "day": 14,
          "label": "第二关",
          "to": "A",
          "slot": ""
        }
      ],
      "tests": [
        "自行测试主线、三星、守卫周期性压板及重置后可解性。"
      ],
      "refs": [
        "design",
        "rules",
        "agreement",
        "testing",
        "report"
      ],
      "accept": "主线及三星均可达，无阻断。"
    },
    {
      "id": "E1",
      "title": "确定美术风格并制作基础视觉资源",
      "periods": [
        [
          10,
          11
        ]
      ],
      "summary": "确定风格、配色和资源规范，制作场景与角色基础外观。",
      "steps": [
        "选择工业科幻参考、配色及外部资源，明确 PPU、Pivot、Sorting Layer 和资源命名。",
        "制作玩家、守卫、地形、背景、锚点、自由箱子、压力板、升降梯、星星、检查点、出口与危险区基础外观。",
        "完成的资源分批提供；外部资源使用时记录来源及许可。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A、B、C、D",
          "text": "对象尺寸、核心位置、功能用途及资源导入需求。"
        }
      ],
      "deliver": [
        {
          "text": "风格参考及资源导入规范",
          "method": "填写 Google Docs「01 公共协作约定」中的美术与表现表",
          "link": "agreement"
        },
        {
          "text": "Sprite、Tile、视觉 Prefab 及对应 .meta",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "外部资源来源与许可",
          "method": "填写 Asset Credits",
          "link": "assets"
        }
      ],
      "milestones": [
        {
          "day": 11,
          "label": "基础视觉资源",
          "to": "A、B、C、D",
          "slot": ""
        }
      ],
      "tests": [
        "确认资源尺寸、PPU、Pivot、核心位置及交互对象辨识度。"
      ],
      "refs": [
        "agreement",
        "rules",
        "assets",
        "git"
      ],
      "accept": "资源可直接导入使用，视觉语言一致。"
    },
    {
      "id": "E2",
      "title": "设计并制作游戏界面",
      "periods": [
        [
          10,
          12
        ]
      ],
      "summary": "从布局设计到 Unity UI Prefab，完成所需界面。",
      "steps": [
        "依据 D 的需求设计主菜单、HUD、暂停、关卡结算及最终结算布局。",
        "制作实际 UI Prefab，设置 Canvas 缩放、控件名称和布局，向 D 说明使用方法。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "D",
          "text": "各界面按钮、数值、数据控件及功能。"
        },
        {
          "type": "配合",
          "who": "D",
          "text": "游戏流程与 UI 显示测试。"
        }
      ],
      "deliver": [
        {
          "text": "主菜单、HUD、暂停及两类结算 UI Prefab",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "控件名称及使用说明",
          "method": "填写 Google Docs「01 公共协作约定」中的 UI 与数据表",
          "link": "agreement"
        }
      ],
      "milestones": [
        {
          "day": 12,
          "label": "正式 UI Prefab",
          "to": "D",
          "slot": "前段"
        }
      ],
      "tests": [
        "检查常见分辨率、布局、可读性及控件完整性。"
      ],
      "refs": [
        "agreement",
        "rules",
        "git",
        "testing"
      ],
      "accept": "D 可直接接入逻辑，HUD 不遮挡关键视野。"
    },
    {
      "id": "E3",
      "title": "制作动画、特效与音频",
      "periods": [
        [
          11,
          14
        ]
      ],
      "summary": "制作角色动画、磁力与机关反馈、背景音乐及音效。",
      "steps": [
        "与功能负责人确认需要播放的动画、特效与音效，以及触发条件。",
        "制作玩家、守卫动作，磁力锁定与吸斥、伤害、机关、星星、检查点及重置反馈。",
        "导入并配置 Animator、VFX、音乐及音效；分批交付和说明参数，记录外部资源许可。"
      ],
      "collab": [
        {
          "type": "了解",
          "who": "A、B、C、D",
          "text": "各功能状态、效果播放及停止条件。"
        }
      ],
      "deliver": [
        {
          "text": "Animator、动画资源、特效 Prefab、音乐与音效文件及 .meta",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "资源命名、动画参数、触发及停止条件",
          "method": "填写 Google Docs「01 公共协作约定」中的美术与表现表",
          "link": "agreement"
        },
        {
          "text": "外部资源记录",
          "method": "填写 Asset Credits",
          "link": "assets"
        }
      ],
      "milestones": [
        {
          "day": 14,
          "label": "动画、特效及音频资源",
          "to": "A、B、C、D",
          "slot": ""
        }
      ],
      "tests": [
        "检查资源可播放、动画参数正确、反馈可辨认，音量合理。"
      ],
      "refs": [
        "agreement",
        "rules",
        "assets",
        "git"
      ],
      "accept": "资源可在 Unity 中使用，功能负责人可根据说明接入。"
    },
    {
      "id": "E4",
      "title": "完善整体美术及演示材料",
      "periods": [
        [
          14,
          17
        ]
      ],
      "summary": "协助四关美化，检查实际效果播放，整理授权并完成 PPT。",
      "steps": [
        "提供装饰资源，和关卡负责人确认场景美化；场景由所属负责人修改或明确移交。",
        "检查角色、机关、UI、音频及特效是否已接入并正确播放；16 日完成美术与音频验收。",
        "整理授权记录，17 日完成演示 PPT 排版。"
      ],
      "collab": [
        {
          "type": "配合",
          "who": "A、B、C、D",
          "text": "场景装饰、资源接入与所属问题修复。"
        },
        {
          "type": "了解",
          "who": "A",
          "text": "报告及演示材料要求。"
        }
      ],
      "deliver": [
        {
          "text": "装饰资源及必要的视觉修正",
          "method": "提交个人分支，Push 并发起 PR；A 合并后通知使用者",
          "link": "repo"
        },
        {
          "text": "动画、特效及音效联合测试记录",
          "method": "填写 Testing & Fixes 并附证据",
          "link": "testing"
        },
        {
          "text": "完整外部资源授权记录",
          "method": "填写 Asset Credits",
          "link": "assets"
        },
        {
          "text": "演示 PPT",
          "method": "上传组长指定的共享文件夹（链接待通知）",
          "link": "report"
        }
      ],
      "milestones": [
        {
          "day": 16,
          "label": "美术与音频验收",
          "to": "A、B",
          "slot": ""
        },
        {
          "day": 17,
          "label": "授权记录及 PPT",
          "to": "A、全员",
          "slot": ""
        }
      ],
      "tests": [
        "负责组织对应功能负责人检查动画、特效、音乐及音效是否正确播放，并检查视觉一致性。"
      ],
      "refs": [
        "testGuide",
        "testing",
        "assets",
        "report"
      ],
      "accept": "正式资源已接入、授权完整；17 日演示材料可用。"
    }
  ]
};
