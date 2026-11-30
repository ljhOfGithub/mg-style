// 原生30fps绝对源帧；几何默认为叠加，alpha替换既有opacity。
// status/inherit/optionalDom为取证说明；不向所有元素添加默认淡入淡出。
export const elementMotionsLate = [
  {
    "id": "late-pipeline-ring",
    "scene": "pipeline",
    "selector": ".ring-svg",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "环壳为固定圆，绘线路径与发光头已由pipelineState求值；不再给整环加淡入或缩放。"
    },
    "status": "existing"
  },
  {
    "id": "late-pipeline-ring-stroke",
    "scene": "pipeline",
    "selector": ".ring-track",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "继承既有环路径/发光头角度时钟；2868硬切，不造离场。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-ring"
  },
  {
    "id": "late-pipeline-light-head",
    "scene": "pipeline",
    "selector": ".ring-head",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "继承既有环路径/发光头角度时钟；2868硬切，不造离场。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-ring"
  },
  {
    "id": "late-pipeline-light-halo",
    "scene": "pipeline",
    "selector": ".ring-head-halo",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "继承既有环路径/发光头角度时钟；2868硬切，不造离场。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-ring"
  },
  {
    "id": "late-pipeline-center",
    "scene": "pipeline",
    "selector": ".ring-center",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2688,
          0
        ],
        [
          2691,
          0.35
        ],
        [
          2694,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "合成字不是首帧就有，2688未见、2694已建立；源此处是短显实，不添加位移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-node-0",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"0\"]",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2689,
          0
        ],
        [
          2690,
          0.15
        ],
        [
          2692,
          0.7
        ],
        [
          2694,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "第1节点独立建立，位置保持环上；不是4节点统一淡入。源小圆未见可确认位移/翻转，故不加假斜飞。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-pipeline-node-text-0",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"0\"] b",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "节点字随本节点显现和离场，不与其他节点共享透明度。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-node-0"
  },
  {
    "id": "late-pipeline-node-rim-0",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"0\"] i",
    "tracks": {
      "highlight": [
        [
          2682,
          0
        ],
        [
          2722,
          0
        ],
        [
          2724,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2724,
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "发光头通过后节点保留亮边；边框与圆同组。第一节点蓝、字幕节点后期偏金，色相沿既有主题，不用再加漂移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-node-1",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"1\"]",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2696,
          0
        ],
        [
          2697,
          0.15
        ],
        [
          2699,
          0.7
        ],
        [
          2701,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "第2节点独立建立，位置保持环上；不是4节点统一淡入。源小圆未见可确认位移/翻转，故不加假斜飞。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-pipeline-node-text-1",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"1\"] b",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "节点字随本节点显现和离场，不与其他节点共享透明度。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-node-1"
  },
  {
    "id": "late-pipeline-node-rim-1",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"1\"] i",
    "tracks": {
      "highlight": [
        [
          2682,
          0
        ],
        [
          2796,
          0
        ],
        [
          2805,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2724,
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "发光头通过后节点保留亮边；边框与圆同组。第一节点蓝、字幕节点后期偏金，色相沿既有主题，不用再加漂移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-node-2",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"2\"]",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2703,
          0
        ],
        [
          2704,
          0.15
        ],
        [
          2706,
          0.7
        ],
        [
          2708,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "第3节点独立建立，位置保持环上；不是4节点统一淡入。源小圆未见可确认位移/翻转，故不加假斜飞。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-pipeline-node-text-2",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"2\"] b",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "节点字随本节点显现和离场，不与其他节点共享透明度。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-node-2"
  },
  {
    "id": "late-pipeline-node-rim-2",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"2\"] i",
    "tracks": {
      "highlight": [
        [
          2682,
          0
        ],
        [
          2820,
          0
        ],
        [
          2826,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2724,
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "发光头通过后节点保留亮边；边框与圆同组。第一节点蓝、字幕节点后期偏金，色相沿既有主题，不用再加漂移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-node-3",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"3\"]",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2710,
          0
        ],
        [
          2711,
          0.15
        ],
        [
          2713,
          0.7
        ],
        [
          2715,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "第4节点独立建立，位置保持环上；不是4节点统一淡入。源小圆未见可确认位移/翻转，故不加假斜飞。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-pipeline-node-text-3",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"3\"] b",
    "tracks": {},
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "节点字随本节点显现和离场，不与其他节点共享透明度。"
    },
    "status": "inherited",
    "inherit": "late-pipeline-node-3"
  },
  {
    "id": "late-pipeline-node-rim-3",
    "scene": "pipeline",
    "selector": "[data-ring-node=\"3\"] i",
    "tracks": {
      "highlight": [
        [
          2682,
          0
        ],
        [
          2748,
          0
        ],
        [
          2760,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2724,
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "发光头通过后节点保留亮边；边框与圆同组。第一节点蓝、字幕节点后期偏金，色相沿既有主题，不用再加漂移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-thumb",
    "scene": "pipeline",
    "selector": ".ring-thumb",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2720,
          0
        ],
        [
          2724,
          0.15
        ],
        [
          2730,
          0.75
        ],
        [
          2736,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "小预览晚于节点，以短显实建立，之后随段2868硬切。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-copy-title",
    "scene": "pipeline",
    "selector": ".pipeline-copy h1",
    "tracks": {
      "alpha": [
        [
          2682,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2682,
        2688,
        2694,
        2700,
        2712,
        2724,
        2748,
        2772
      ],
      "observation": "右侧主说明在第一帧已实体存在；没有统一标题淡入。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-pipeline-detail",
    "scene": "pipeline",
    "selector": ".pipeline-copy p",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2759,
          0
        ],
        [
          2760,
          0.2
        ],
        [
          2765,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "说明各自建立；跟随所在右组，段末硬切。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-pipeline-detail2",
    "scene": "pipeline",
    "selector": ".pipeline-copy strong",
    "tracks": {
      "alpha": [
        [
          2682,
          0
        ],
        [
          2831,
          0
        ],
        [
          2832,
          0.2
        ],
        [
          2837,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2748,
        2772,
        2805,
        2835
      ],
      "observation": "说明各自建立；跟随所在右组，段末硬切。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-rework-file",
    "scene": "rework",
    "selector": ".file-icon",
    "tracks": {
      "alpha": [
        [
          2868,
          1
        ]
      ],
      "highlight": [
        [
          2868,
          0
        ],
        [
          3018,
          0
        ],
        [
          3024,
          0.35
        ],
        [
          3030,
          1
        ],
        [
          3092,
          0.75
        ]
      ]
    },
    "evidence": {
      "frames": [
        2880,
        2946,
        3000,
        3012,
        3030
      ],
      "observation": "文件第一段已静态实体存在；直线接到文件后才出现端点亮边/光晕，3093硬切。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-rework-curve",
    "scene": "rework",
    "selector": ".curve",
    "tracks": {
      "alpha": [
        [
          2868,
          1
        ],
        [
          2940,
          1
        ],
        [
          2946,
          0.1
        ],
        [
          2958,
          0.1
        ],
        [
          2964,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2946,
        2952,
        2958,
        2964,
        3000,
        3012,
        3030
      ],
      "observation": "曲线绘制保留旧路径时钟；先确认强调时曲线退到底层暗态，强调退后恢复。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-rework-title",
    "scene": "rework",
    "selector": ".rework-title",
    "tracks": {
      "alpha": [
        [
          2868,
          1
        ],
        [
          2940,
          1
        ],
        [
          2946,
          0.12
        ],
        [
          2958,
          0.12
        ],
        [
          2964,
          1
        ],
        [
          3020,
          1
        ],
        [
          3024,
          0.05
        ],
        [
          3027,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        2946,
        2952,
        2958,
        2964,
        3000,
        3012,
        3030
      ],
      "observation": "标题首段硬建立；确认强调时压暗，2964换成返工等待；3024先退暗，随后蓝色成片接棒。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-rework-confirm",
    "scene": "rework",
    "selector": ".confirm-first",
    "tracks": {
      "alpha": [
        [
          2868,
          0
        ],
        [
          2945,
          0
        ],
        [
          2946,
          0.15
        ],
        [
          2949,
          0.65
        ],
        [
          2952,
          1
        ],
        [
          2958,
          1
        ],
        [
          2963,
          0
        ]
      ],
      "sx": [
        [
          2946,
          0.82
        ],
        [
          2949,
          0.96
        ],
        [
          2952,
          1
        ],
        [
          2958,
          1
        ],
        [
          2963,
          1.04
        ]
      ],
      "sy": [
        [
          2946,
          0.82
        ],
        [
          2949,
          0.96
        ],
        [
          2952,
          1
        ],
        [
          2958,
          1
        ],
        [
          2963,
          1.04
        ]
      ],
      "blur": [
        [
          2946,
          15
        ],
        [
          2949,
          5
        ],
        [
          2952,
          0
        ],
        [
          2958,
          0
        ],
        [
          2963,
          5
        ]
      ]
    },
    "evidence": {
      "frames": [
        2946,
        2952,
        2958,
        2964,
        3000,
        3012,
        3030
      ],
      "observation": "2946小而模糊，2952清晰落稳，2958仍在，2964已退；透明度只辅助真实小态/清晰过程。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-rework-particles",
    "scene": "rework",
    "selector": ".particles",
    "tracks": {},
    "evidence": {
      "frames": [
        2946,
        2952,
        2958,
        2964,
        3000,
        3012,
        3030
      ],
      "observation": "粒子外散聚合已有独立particleState；保留原近似轨，不用整组fade代替每颗位置；精确粒子种子未知。"
    },
    "status": "existing",
    "unknown": "源粒子逐颗种子和速度未恢复"
  },
  {
    "id": "late-rework-cross",
    "scene": "rework",
    "selector": ".red-cross",
    "tracks": {
      "alpha": [
        [
          2868,
          0
        ],
        [
          2997,
          0
        ],
        [
          3000,
          0.65
        ],
        [
          3003,
          1
        ],
        [
          3018,
          1
        ],
        [
          3021,
          0.3
        ],
        [
          3024,
          0
        ]
      ],
      "sx": [
        [
          2997,
          1.8
        ],
        [
          3000,
          1.63
        ],
        [
          3003,
          1
        ],
        [
          3018,
          1
        ],
        [
          3024,
          1
        ]
      ],
      "sy": [
        [
          2997,
          1.8
        ],
        [
          3000,
          1.67
        ],
        [
          3003,
          1
        ],
        [
          3018,
          1
        ],
        [
          3024,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2997,
        3000,
        3003,
        3006,
        3012,
        3018,
        3024
      ],
      "observation": "源红形状bbox3000为171×177，3003/3006/3012/3018约105×105；大态快速收小再独立退清。保留旧-12度基角，不重复加旋转。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-rework-beam",
    "scene": "rework",
    "selector": ".beam",
    "tracks": {},
    "evidence": {
      "frames": [
        2997,
        3000,
        3003,
        3012,
        3018,
        3024
      ],
      "observation": "2997已有发光起点，3003..3024沿直线长到文件；保留原strokeDashoffset绘制，不能把整条金线淡入。"
    },
    "status": "existing"
  },
  {
    "id": "late-rework-beam-halo",
    "scene": "rework",
    "selector": ".beam-halo",
    "tracks": {},
    "evidence": {
      "frames": [
        2997,
        3000,
        3003,
        3012,
        3018,
        3024
      ],
      "observation": "2997已有发光起点，3003..3024沿直线长到文件；保留原strokeDashoffset绘制，不能把整条金线淡入。"
    },
    "status": "existing"
  },
  {
    "id": "late-rework-final",
    "scene": "rework",
    "selector": ".final-label",
    "tracks": {
      "alpha": [
        [
          2868,
          0
        ],
        [
          3026,
          0
        ],
        [
          3027,
          0.15
        ],
        [
          3030,
          0.65
        ],
        [
          3036,
          1
        ]
      ],
      "blur": [
        [
          3027,
          18
        ],
        [
          3030,
          10
        ],
        [
          3036,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3024,
        3030,
        3045,
        3060,
        3092
      ],
      "observation": "蓝色成片由模糊轮廓清晰化，保持文字轮廓的中态；3093切镜，不额外飞出。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-rework-note",
    "scene": "rework",
    "selector": ".rework-note",
    "tracks": {
      "alpha": [
        [
          2868,
          0
        ],
        [
          2978,
          0
        ],
        [
          2982,
          1
        ],
        [
          3015,
          1
        ],
        [
          3018,
          0.55
        ],
        [
          3024,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        2964,
        2982,
        3000,
        3018,
        3030
      ],
      "observation": "等了约1小时晚于粒子建立，3018起改为重做提示；保留源内容替换，不加独立飞行。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-cost-person",
    "scene": "cost",
    "selector": ".cost-person",
    "tracks": {
      "alpha": [
        [
          3093,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3092,
        3093,
        3096,
        3100,
        3105
      ],
      "observation": "右人物窗按源3093硬切建立，不加整个窗淡入。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-cost-title",
    "scene": "cost",
    "selector": ".heading",
    "tracks": {
      "alpha": [
        [
          3093,
          0
        ],
        [
          3096,
          0.65
        ],
        [
          3100,
          1
        ],
        [
          3233,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3093,
        3096,
        3100,
        3105
      ],
      "observation": "左标题有短显实，位置不发生可确认斜飞；后续标题内容沿已有状态替换。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-cost-line",
    "scene": "cost",
    "selector": ".cost-line",
    "tracks": {
      "alpha": [
        [
          3093,
          1
        ]
      ],
      "clipRight": [
        [
          3093,
          0
        ],
        [
          3096,
          28
        ],
        [
          3100,
          60
        ],
        [
          3105,
          84
        ],
        [
          3110,
          100
        ],
        [
          3190,
          100
        ],
        [
          3200,
          70
        ],
        [
          3210,
          15
        ],
        [
          3220,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3093,
        3096,
        3100,
        3105,
        3210,
        3225,
        3231
      ],
      "observation": "3093先有长线，随后向左缩回；107秒先确认风格时重新向右绘出并有上扬端点。line需保持650基准宽，clip控制显露；既有直线不能表现尾部曲线，曲线端点仍待结构补足。"
    },
    "status": "needs_fix",
    "unknown": "上扬曲线端点不能由纯矩形clip完整表达"
  },
  {
    "id": "late-cost-copy",
    "scene": "cost",
    "selector": ".cost-copy",
    "tracks": {
      "alpha": [
        [
          3093,
          0
        ],
        [
          3205,
          0
        ],
        [
          3210,
          0.5
        ],
        [
          3216,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3195,
        3210,
        3225,
        3231
      ],
      "observation": "先确认风格是末段独立强调，出现后随墙切镜。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-wall-plane",
    "scene": "wall",
    "selector": ".wall-plane",
    "tracks": {
      "ry": [
        [
          3234,
          0
        ],
        [
          3237,
          -4.9375
        ],
        [
          3243,
          11.1875
        ],
        [
          3249,
          4.3125
        ],
        [
          3255,
          -16.25
        ],
        [
          3261,
          -11.75
        ],
        [
          3270,
          17.0
        ],
        [
          3285,
          -12.8
        ],
        [
          3294,
          3.52
        ]
      ],
      "rz": [
        [
          3234,
          0
        ],
        [
          3237,
          0
        ],
        [
          3243,
          10
        ],
        [
          3249,
          10
        ],
        [
          3255,
          0
        ],
        [
          3261,
          0
        ],
        [
          3270,
          10
        ],
        [
          3285,
          0
        ],
        [
          3294,
          10
        ]
      ]
    },
    "evidence": {
      "frames": [
        3234,
        3237,
        3243,
        3249,
        3255,
        3261,
        3270,
        3285,
        3294
      ],
      "observation": "相对旧wallState仅修正转向与Z斜角：源墙负斜到正斜来回，旧固定-5度漏反摆；X/Z平移和静态各列曲率保留。角度由可见面朝向估计，不冒充源工程精确3D。"
    },
    "status": "needs_fix",
    "origin": "50% 50%",
    "unknown": "每格独立速度未能从有限帧辨认，不编造84条随机飞行"
  },
  {
    "id": "late-wall-card-0",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 0,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-1",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 1,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-2",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 2,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-3",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 3,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-4",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 4,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-5",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 5,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-6",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 6,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-7",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 7,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-8",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 8,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-9",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 9,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-10",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 10,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-11",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 11,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-12",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 12,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-13",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 13,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-14",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 14,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-15",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 15,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-16",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 16,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-17",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 17,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-18",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 18,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-19",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 19,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-20",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 20,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-21",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 21,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-22",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 22,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-23",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 23,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-24",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 24,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-25",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 25,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-26",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 26,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-27",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 27,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-28",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 28,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-29",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 29,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-30",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 30,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-31",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 31,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-32",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 32,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-33",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 33,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-34",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 34,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-35",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 35,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-36",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 36,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-37",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 37,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-38",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 38,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-39",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 39,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-40",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 40,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-41",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 41,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-42",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 42,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-43",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 43,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-44",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 44,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-45",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 45,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-46",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 46,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-47",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 47,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-48",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 48,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-49",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 49,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-50",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 50,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-51",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 51,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-52",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 52,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-53",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 53,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-54",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 54,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-55",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 55,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-56",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 56,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-57",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 57,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-58",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 58,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-59",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 59,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-60",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 60,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-61",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 61,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-62",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 62,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-63",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 63,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-64",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 64,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-65",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 65,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-66",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 66,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-67",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 67,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-68",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 68,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-69",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 69,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-70",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 70,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-71",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 71,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-72",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 72,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-73",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 73,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-74",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 74,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-75",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 75,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-76",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 76,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-77",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 77,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-78",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 78,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-79",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 79,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-80",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 80,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-81",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 81,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-82",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 82,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-wall-card-83",
    "scene": "wall",
    "selector": ".wall-tile",
    "tracks": {},
    "evidence": {
      "frames": [
        3237,
        3243,
        3255,
        3270,
        3285
      ],
      "observation": "本卡随墙父平面，保留原每列rotateY曲率；没有证据证明本卡另有独立进入退出。3295整墙硬切。"
    },
    "status": "inherited",
    "index": 83,
    "inherit": "late-wall-plane"
  },
  {
    "id": "late-gallery-title",
    "scene": "gallery",
    "selector": ".heading",
    "tracks": {
      "alpha": [
        [
          3295,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "3295整组已建立，包括标题；不套通用9帧淡入。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-gallery-card-0",
    "scene": "gallery",
    "selector": "[data-choice=\"0\"]",
    "tracks": {
      "alpha": [
        [
          3295,
          1
        ],
        [
          3318,
          1
        ],
        [
          3321,
          0.6
        ],
        [
          3324,
          0.45
        ],
        [
          3377,
          0.45
        ],
        [
          3384,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "三卡3295直接实体硬切；A/C退暗是真实源强调。B的补充轨仅加速3324前抬起中态，3330后回零，避免把原y/scale再加一遍。金色认可/红色退回由既有selected/rejected同卡边框保留。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-gallery-card-content-0",
    "scene": "gallery",
    "selector": "[data-choice=\"0\"] > strong",
    "tracks": {},
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "标题与内容属于同一候选卡，随父透视、抬起和退暗。"
    },
    "status": "inherited",
    "inherit": "late-gallery-card-0"
  },
  {
    "id": "late-gallery-card-1",
    "scene": "gallery",
    "selector": "[data-choice=\"1\"]",
    "tracks": {
      "y": [
        [
          3295,
          0
        ],
        [
          3318,
          0
        ],
        [
          3321,
          -14
        ],
        [
          3324,
          -21
        ],
        [
          3330,
          0
        ],
        [
          3436,
          0
        ]
      ],
      "sx": [
        [
          3295,
          1
        ],
        [
          3318,
          1
        ],
        [
          3324,
          1.058
        ],
        [
          3330,
          1
        ],
        [
          3436,
          1
        ]
      ],
      "sy": [
        [
          3295,
          1
        ],
        [
          3318,
          1
        ],
        [
          3324,
          1.058
        ],
        [
          3330,
          1
        ],
        [
          3436,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "三卡3295直接实体硬切；A/C退暗是真实源强调。B的补充轨仅加速3324前抬起中态，3330后回零，避免把原y/scale再加一遍。金色认可/红色退回由既有selected/rejected同卡边框保留。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-gallery-card-content-1",
    "scene": "gallery",
    "selector": "[data-choice=\"1\"] > strong",
    "tracks": {},
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "标题与内容属于同一候选卡，随父透视、抬起和退暗。"
    },
    "status": "inherited",
    "inherit": "late-gallery-card-1"
  },
  {
    "id": "late-gallery-card-2",
    "scene": "gallery",
    "selector": "[data-choice=\"2\"]",
    "tracks": {
      "alpha": [
        [
          3295,
          1
        ],
        [
          3318,
          1
        ],
        [
          3321,
          0.6
        ],
        [
          3324,
          0.45
        ],
        [
          3377,
          0.45
        ],
        [
          3384,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "三卡3295直接实体硬切；A/C退暗是真实源强调。B的补充轨仅加速3324前抬起中态，3330后回零，避免把原y/scale再加一遍。金色认可/红色退回由既有selected/rejected同卡边框保留。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-gallery-card-content-2",
    "scene": "gallery",
    "selector": "[data-choice=\"2\"] > strong",
    "tracks": {},
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "标题与内容属于同一候选卡，随父透视、抬起和退暗。"
    },
    "status": "inherited",
    "inherit": "late-gallery-card-2"
  },
  {
    "id": "late-gallery-reject",
    "scene": "gallery",
    "selector": "[data-choice=\"1\"] .reject",
    "tracks": {
      "alpha": [
        [
          3295,
          0
        ],
        [
          3354,
          0
        ],
        [
          3355,
          0.35
        ],
        [
          3360,
          1
        ],
        [
          3378,
          1
        ],
        [
          3381,
          0
        ]
      ],
      "sx": [
        [
          3355,
          0.86
        ],
        [
          3360,
          1
        ],
        [
          3381,
          1
        ]
      ],
      "sy": [
        [
          3355,
          0.86
        ],
        [
          3360,
          1
        ],
        [
          3381,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3348,
        3360,
        3375,
        3390
      ],
      "observation": "红退回标在B的金色状态后独立出现，随B卡本体运动，不覆盖其他两卡。"
    },
    "status": "needs_fix",
    "origin": "100% 0%"
  },
  {
    "id": "late-gallery-status",
    "scene": "gallery",
    "selector": ".gallery-status",
    "tracks": {
      "alpha": [
        [
          3295,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3294,
        3295,
        3298,
        3300,
        3312,
        3324,
        3336,
        3360,
        3375,
        3390
      ],
      "observation": "下方状态条首帧已在，文字按既有阶段替换，3437硬切。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-reference-card",
    "scene": "reference",
    "selector": ".reference-card",
    "tracks": {
      "sx": [
        [
          3437,
          0.95
        ],
        [
          3440,
          0.985
        ],
        [
          3443,
          1.015
        ],
        [
          3449,
          1
        ]
      ],
      "sy": [
        [
          3437,
          0.95
        ],
        [
          3440,
          0.985
        ],
        [
          3443,
          1.015
        ],
        [
          3449,
          1
        ]
      ],
      "alpha": [
        [
          3437,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3436,
        3437,
        3440,
        3443,
        3449
      ],
      "observation": "第一帧卡已实体小态，随后微扩张收稳；不从画外飞入、不编拖拽。"
    },
    "status": "needs_fix",
    "origin": "50% 50%"
  },
  {
    "id": "late-reference-title",
    "scene": "reference",
    "selector": ".reference-title",
    "tracks": {
      "alpha": [
        [
          3437,
          0
        ],
        [
          3440,
          0.75
        ],
        [
          3443,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3437,
        3440,
        3443,
        3449
      ],
      "observation": "右标题短显实，原片没有可确认长平移。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-reference-footer",
    "scene": "reference",
    "selector": ".reference-footer",
    "tracks": {
      "alpha": [
        [
          3437,
          0
        ],
        [
          3440,
          0
        ],
        [
          3443,
          0.8
        ],
        [
          3449,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3437,
        3440,
        3443,
        3449
      ],
      "observation": "左底拖入参考说明晚于卡片，别把卡、标题、脚注统一fade。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-confirmation-card",
    "scene": "confirmation",
    "selector": ".confirmation-card",
    "tracks": {
      "alpha": [
        [
          3523,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3522,
        3523,
        3526,
        3530,
        3535
      ],
      "observation": "进入该段左卡已是小版参考，属于切镜后的终态，没有从前段尺寸连续飞移的证据。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-confirmation-heading",
    "scene": "confirmation",
    "selector": ".heading",
    "tracks": {
      "alpha": [
        [
          3523,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3522,
        3523,
        3530,
        3535
      ],
      "observation": "标题按源首帧已实体；不要重复普通标题fade。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-confirmation-parent",
    "scene": "confirmation",
    "selector": ".confirmation-status",
    "tracks": {
      "alpha": [
        [
          3523,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3523,
        3550,
        3553,
        3565,
        3584
      ],
      "observation": "父层只保留布局；四个反馈子节点独立，不能用父淡入盖掉子时序。"
    },
    "status": "inherited"
  },
  {
    "id": "late-confirmation-added",
    "scene": "confirmation",
    "selector": ".status-added",
    "tracks": {
      "alpha": [
        [
          3523,
          1
        ],
        [
          3553,
          1
        ],
        [
          3560,
          0.5
        ],
        [
          3565,
          0
        ]
      ],
      "y": [
        [
          3523,
          60
        ],
        [
          3530,
          20
        ],
        [
          3535,
          0
        ],
        [
          3550,
          0
        ],
        [
          3553,
          -65
        ],
        [
          3560,
          -95
        ],
        [
          3565,
          -140
        ]
      ]
    },
    "evidence": {
      "frames": [
        3523,
        3526,
        3530,
        3535,
        3550,
        3553,
        3565
      ],
      "observation": "参考已加入气泡先在低处，缓移上方；制作状态出现时继续上移并退暗。父位移之外的独立子轨。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-confirmation-confirmed",
    "scene": "confirmation",
    "selector": ".status-confirmed",
    "tracks": {
      "alpha": [
        [
          3523,
          0
        ],
        [
          3548,
          0
        ],
        [
          3550,
          1
        ],
        [
          3553,
          1
        ],
        [
          3560,
          0.5
        ],
        [
          3565,
          0
        ]
      ],
      "y": [
        [
          3523,
          115
        ],
        [
          3550,
          115
        ],
        [
          3553,
          80
        ],
        [
          3560,
          40
        ],
        [
          3565,
          -70
        ]
      ]
    },
    "evidence": {
      "frames": [
        3548,
        3550,
        3553,
        3565
      ],
      "observation": "3550确认勾建立，3553开始与上气泡一起上移，到3565退到暗层。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-confirmation-working",
    "scene": "confirmation",
    "selector": ".status-working",
    "tracks": {
      "alpha": [
        [
          3523,
          0
        ],
        [
          3550,
          0
        ],
        [
          3553,
          0.5
        ],
        [
          3560,
          1
        ],
        [
          3580,
          1
        ],
        [
          3584,
          0
        ]
      ],
      "y": [
        [
          3553,
          200
        ],
        [
          3565,
          120
        ],
        [
          3573,
          90
        ],
        [
          3584,
          90
        ]
      ]
    },
    "evidence": {
      "frames": [
        3550,
        3553,
        3565,
        3573,
        3584
      ],
      "observation": "制作中行从下方进入，源上方两行退暗后它仍保留，不做全组文字瞬换。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-confirmation-final",
    "scene": "confirmation",
    "selector": ".status-final",
    "tracks": {
      "alpha": [
        [
          3523,
          0
        ],
        [
          3580,
          0
        ],
        [
          3582,
          0.55
        ],
        [
          3584,
          1
        ]
      ],
      "y": [
        [
          3580,
          12
        ],
        [
          3584,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3573,
        3584,
        3588,
        3600
      ],
      "observation": "最终开始制作气泡替换制作中反馈，短落位后保持到3612硬切。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-wait-person",
    "scene": "wait",
    "selector": ".wait-presenter",
    "tracks": {
      "alpha": [
        [
          3612,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3611,
        3612,
        3615,
        3618,
        3624,
        3660
      ],
      "observation": "左人物窗首帧硬切进入，未观察到独立飞入或窗口下移。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-wait-label",
    "scene": "wait",
    "selector": ".wait-presenter > b",
    "tracks": {
      "alpha": [
        [
          3612,
          0
        ],
        [
          3654,
          0
        ],
        [
          3657,
          0.5
        ],
        [
          3660,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3645,
        3650,
        3654,
        3660
      ],
      "observation": "1分钟口播标签后出现，不应从3612首帧常显；随人物窗保留到下一镜。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-wait-title",
    "scene": "wait",
    "selector": ".wait-title",
    "tracks": {
      "alpha": [
        [
          3612,
          0
        ],
        [
          3615,
          0
        ],
        [
          3618,
          0.8
        ],
        [
          3624,
          1
        ],
        [
          3650,
          1
        ],
        [
          3654,
          0.4
        ],
        [
          3657,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3612,
        3615,
        3618,
        3624,
        3650,
        3654,
        3660
      ],
      "observation": "右说明进入后先退，3660已无；源此处确为短显实/退暗，不加假旋转。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-terminal-person",
    "scene": "terminal",
    "selector": ".terminal-presenter",
    "tracks": {
      "alpha": [
        [
          3699,
          1
        ],
        [
          3771,
          1
        ],
        [
          3772,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3699,
        3702,
        3705,
        3708,
        3711,
        3753,
        3762,
        3765,
        3768,
        3771,
        3772,
        3773,
        3774
      ],
      "observation": "人物窗接续wait，到3771仍完整实体，3772新大窗接替；不能3760开始长退暗。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-terminal-person-label",
    "scene": "terminal",
    "selector": ".terminal-presenter > b",
    "tracks": {},
    "evidence": {
      "frames": [
        3699,
        3702,
        3705,
        3708,
        3711,
        3753,
        3762,
        3765,
        3768,
        3771,
        3772,
        3773,
        3774
      ],
      "observation": "1分钟标签随人物窗，进入terminal不重新播放；3772随父切掉。"
    },
    "status": "inherited",
    "inherit": "late-terminal-person"
  },
  {
    "id": "late-terminal-window",
    "scene": "terminal",
    "selector": ".terminal-case",
    "tracks": {
      "x": [
        [
          3699,
          1030
        ],
        [
          3771,
          1030
        ],
        [
          3772,
          110
        ]
      ],
      "y": [
        [
          3699,
          280
        ],
        [
          3771,
          280
        ],
        [
          3772,
          215
        ]
      ],
      "sx": [
        [
          3699,
          0.7
        ],
        [
          3771,
          0.7
        ],
        [
          3772,
          1.2
        ]
      ],
      "sy": [
        [
          3699,
          0.7
        ],
        [
          3771,
          0.7
        ],
        [
          3772,
          1.2
        ]
      ],
      "alpha": [
        [
          3699,
          1
        ]
      ],
      "clipRight": [
        [
          3699,
          45
        ],
        [
          3702,
          15
        ],
        [
          3705,
          0
        ]
      ],
      "blur": [
        [
          3699,
          5
        ],
        [
          3702,
          2
        ],
        [
          3705,
          0.5
        ],
        [
          3708,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3699,
        3702,
        3705,
        3708,
        3711,
        3753,
        3762,
        3765,
        3768,
        3771,
        3772,
        3773,
        3774
      ],
      "observation": "3699局部从左向右揭示，3705基本完整、3708清晰。直到3771保持右窗；3772硬接左大窗，不保留旧3753..3770虚构长滑移。"
    },
    "status": "needs_fix",
    "mode": "replace",
    "origin": "0 0"
  },
  {
    "id": "late-terminal-window-label",
    "scene": "terminal",
    "selector": ".terminal-case > b",
    "tracks": {
      "alpha": [
        [
          3699,
          0
        ],
        [
          3702,
          0.8
        ],
        [
          3705,
          1
        ],
        [
          3762,
          1
        ],
        [
          3765,
          0.2
        ],
        [
          3768,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3699,
        3702,
        3705,
        3708,
        3711,
        3753,
        3762,
        3765,
        3768,
        3771,
        3772,
        3773,
        3774
      ],
      "observation": "Codex标签跟终端窗一起，3702已可读，3762仍亮，3765退暗；旧3750退暗过早。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-terminal-carry",
    "scene": "terminal",
    "selector": ".terminal-carry",
    "tracks": {
      "x": [
        [
          3699,
          1030
        ]
      ],
      "y": [
        [
          3699,
          280
        ]
      ],
      "sx": [
        [
          3699,
          0.7
        ]
      ],
      "sy": [
        [
          3699,
          0.7
        ]
      ],
      "alpha": [
        [
          3699,
          0
        ],
        [
          3771,
          0
        ],
        [
          3772,
          1
        ],
        [
          3773,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3771,
        3772,
        3773,
        3774
      ],
      "observation": "3772真实源保留旧右终端1帧，3773清掉；可用同终端静态内容clone，不能伪造新截图。"
    },
    "status": "needs_fix",
    "mode": "replace",
    "origin": "0 0",
    "optionalDom": true
  },
  {
    "id": "late-terminal-copy",
    "scene": "terminal",
    "selector": ".terminal-copy",
    "tracks": {
      "alpha": [
        [
          3699,
          0
        ],
        [
          3762,
          0
        ],
        [
          3764,
          0.5
        ],
        [
          3765,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3762,
        3765,
        3768,
        3771,
        3772,
        3774
      ],
      "observation": "约10分钟先在右小终端上叠出，再由大窗与右侧说明接住，不应3750就提前出现。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-terminal-copy-detail",
    "scene": "terminal",
    "selector": ".terminal-copy p",
    "tracks": {
      "alpha": [
        [
          3699,
          0
        ],
        [
          3773,
          0
        ],
        [
          3774,
          0.5
        ],
        [
          3780,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3771,
        3774,
        3786,
        3795
      ],
      "observation": "个人实测细注在大终端切入后才独立建立。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-person",
    "scene": "closing",
    "selector": ".full-presenter",
    "tracks": {
      "alpha": [
        [
          3823,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "人物全画面按3823硬切，直到源末帧仍在；不把清单退出误当全场淡出。"
    },
    "status": "hard_cut"
  },
  {
    "id": "late-closing-title",
    "scene": "closing",
    "selector": ".talk-title",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3826,
          0.85
        ],
        [
          3830,
          1
        ],
        [
          3882,
          1
        ],
        [
          3883,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3875,
        3878,
        3880,
        3882,
        3883,
        3884,
        3885,
        3891
      ],
      "observation": "原片3875/3878/3880/3882标题及其下线仍完整；3883标题与下线同时完全消失，3884/3885/3891亦无。真实为3882→3883单帧硬切退出，不添加长淡化、模糊、缩小或斜飞。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-panel",
    "scene": "closing",
    "selector": ".talk-side",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3856,
          0
        ],
        [
          3860,
          0.4
        ],
        [
          3865,
          1
        ],
        [
          4020,
          1
        ],
        [
          4026,
          0.25
        ],
        [
          4032,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "先标题，3860..3865清单壳独立显实，4020..4032先退；与右侧词语末端退场分开。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-panel-heading",
    "scene": "closing",
    "selector": ".talk-side > b",
    "tracks": {},
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "一键成片前小标题随清单壳，条目仍独立，不重复父显隐。"
    },
    "status": "inherited",
    "inherit": "late-closing-panel"
  },
  {
    "id": "late-closing-step-0",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(1)",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3875,
          0
        ],
        [
          3878,
          0.4
        ],
        [
          3880,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条文字先于完成勾逐项建立，不沿旧第一条3865提前出现；末端随清单壳退清。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-step-check-0",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(1) .closing-step-check",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3880,
          0
        ],
        [
          3882,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条勾晚于文字；若仍用原list-style静态符号，则这2帧差异须明确保留，不冒称已修。"
    },
    "status": "needs_fix",
    "optionalDom": true
  },
  {
    "id": "late-closing-step-1",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(2)",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3932,
          0
        ],
        [
          3935,
          0.25
        ],
        [
          3940,
          0.85
        ],
        [
          3945,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条文字先于完成勾逐项建立，不沿旧第一条3865提前出现；末端随清单壳退清。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-step-check-1",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(2) .closing-step-check",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3938,
          0
        ],
        [
          3942,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条勾晚于文字；若仍用原list-style静态符号，则这2帧差异须明确保留，不冒称已修。"
    },
    "status": "needs_fix",
    "optionalDom": true
  },
  {
    "id": "late-closing-step-2",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(3)",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3982,
          0
        ],
        [
          3984,
          0.45
        ],
        [
          3986,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条文字先于完成勾逐项建立，不沿旧第一条3865提前出现；末端随清单壳退清。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-step-check-2",
    "scene": "closing",
    "selector": ".talk-side li:nth-child(3) .closing-step-check",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3984,
          0
        ],
        [
          3986,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "本条勾晚于文字；若仍用原list-style静态符号，则这2帧差异须明确保留，不冒称已修。"
    },
    "status": "needs_fix",
    "optionalDom": true
  },
  {
    "id": "late-closing-note-parent",
    "scene": "closing",
    "selector": ".talk-note",
    "tracks": {
      "alpha": [
        [
          3823,
          1
        ],
        [
          4038,
          1
        ],
        [
          4042,
          0.35
        ],
        [
          4046,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "右侧两词由子节点控制进入，父仅管末尾真实退清；不在3975就把两词一起淡入。"
    },
    "status": "needs_fix"
  },
  {
    "id": "late-closing-word-one",
    "scene": "closing",
    "selector": "[data-closing-word=\"0\"]",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3982,
          0
        ],
        [
          3984,
          0.1
        ],
        [
          3986,
          0.6
        ],
        [
          3988,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "一键先在3984模糊弱态→3988实；不与成片同帧显现。"
    },
    "status": "needs_fix",
    "optionalDom": true
  },
  {
    "id": "late-closing-word-two",
    "scene": "closing",
    "selector": "[data-closing-word=\"1\"]",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          3988,
          0
        ],
        [
          3990,
          0.35
        ],
        [
          3994,
          1
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "第二词稍后接入，4000已实；阶段由源3988/4000括界估计，具体3990/3994仍是插值参数，不是源关键帧。"
    },
    "status": "needs_fix",
    "optionalDom": true,
    "uncertainty": "第二词起点在3988..4000括界内"
  },
  {
    "id": "late-closing-rule",
    "scene": "closing",
    "selector": ".closing-underline",
    "tracks": {
      "alpha": [
        [
          3823,
          0
        ],
        [
          4005,
          0
        ],
        [
          4010,
          1
        ]
      ],
      "clipRight": [
        [
          3823,
          100
        ],
        [
          4005,
          100
        ],
        [
          4010,
          65
        ],
        [
          4016,
          0
        ]
      ]
    },
    "evidence": {
      "frames": [
        3822,
        3823,
        3826,
        3860,
        3865,
        3878,
        3880,
        3882,
        3935,
        3940,
        3945,
        3982,
        3984,
        3986,
        3988,
        4000,
        4010,
        4020,
        4026,
        4032,
        4038,
        4042,
        4046
      ],
      "observation": "右两词先完成，再从左向右拉下划线；4010短线、4020长线。最后跟右词4038..4046退清。"
    },
    "status": "needs_fix",
    "optionalDom": true
  }
];
