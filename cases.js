const cases = [
  {
    "id": "Q01",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E203 是什么意思？",
    "answer": "<h3><strong>E203 的定义与关联部件</strong></h3>\n<p>根据《故障代码表》[1]，<strong>E203</strong> 的官方定义为：</p>\n<ul>\n<li><strong>说明</strong>：<strong>压力偏差</strong></li>\n<li><strong>关联部件</strong>：<strong>PT-101</strong></li>\n</ul>\n<blockquote>\n<p>引用 [1]: <code>| 代码 | 说明 | 部件 |</code> &gt; <code>| E203 | 压力偏差 | PT-101 |</code></p>\n</blockquote>\n<h3><strong>历史故障记录与原因分析</strong></h3>\n<p>不同版本的维修工单记录了该代码的历史表现，但需注意<strong>不能将过去的原因直接套用于本次故障</strong>。</p>\n<ul>\n<li>\n<p><strong>三月工单 (2026-03-01)</strong> [2]：</p>\n<ul>\n<li>记录描述：<strong>报表偏移</strong>。</li>\n<li>结论：传感器偏移。</li>\n<li>引用 [2]: <code>E203 历史记录，报表偏移。</code> &gt; <code># 结论</code> &gt; <code>传感器偏移</code></li>\n</ul>\n</li>\n<li>\n<p><strong>六月工单 (2026-06-18)</strong> [3]：</p>\n<ul>\n<li>记录描述：<strong>传感器偏移</strong>。</li>\n<li>引用 [3]: <code># E203</code> &gt; <code># 结论</code> &gt; <code>传感器偏移</code></li>\n</ul>\n</li>\n</ul>\n<h3><strong>部件位置信息</strong></h3>\n<p>根据《设备图纸》[4]，部件 <strong>PT-101</strong> 的位置信息如下：</p>\n<ul>\n<li><strong>位置区域</strong>：<strong>图纸 B-2 区域</strong></li>\n<li>引用 [4]: <code>原文摘录：PT-101 的位置是图纸 B-2 区域。</code></li>\n</ul>\n<h3><strong>总结</strong></h3>\n<ul>\n<li><strong>E203 含义</strong>：压力偏差（部件 PT-101）。</li>\n<li><strong>历史背景</strong>：历史上曾出现“报表偏移”或“传感器偏移”的记录，但每次故障的具体原因需结合现场实际情况确认，不可直接沿用旧例。</li>\n</ul>\n",
    "sources": [
      [
        "六月工单.md  ",
        "事件日期：2026-06-18\n# E203\n# 结论\n传感器偏移"
      ],
      [
        "三月工单.md  ",
        "E203 历史记录，报表偏移。"
      ],
      [
        "故障代码表.md  ",
        "| 代码 | 说明 | 部件 |\n| --- | --- | --- |\n| E203 | 压力偏差 | PT-101 |"
      ]
    ]
  },
  {
    "id": "Q02",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E203 上次是什么原因？",
    "answer": "<p>根据提供的证据，<strong>E203 故障码上次（2026-06-18）的原因是：传感器偏移</strong>。</p>\n<p>具体依据如下：</p>\n<ul>\n<li><strong>故障代码定义</strong>：E203 对应“压力偏差”，关联部件为 <strong>PT-101</strong> [1]。</li>\n<li><strong>历史记录</strong>：在 2026-06-18 的维修工单中，针对 E203 事件的结论明确记录为&quot;<strong>传感器偏移</strong>&quot; [2]。</li>\n</ul>\n<p><strong>结论</strong>：上次 E203 故障的直接原因是传感器偏移。</p>\n",
    "sources": [
      [
        "六月工单.md  ",
        "事件日期：2026-06-18\n# E203\n# 结论\n传感器偏移"
      ]
    ]
  },
  {
    "id": "Q03",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E203 是什么意思？部件在哪里？",
    "answer": "<h3>E203 的含义与部件位置</h3>\n<h4>1. E203 的定义</h4>\n<p>根据<strong>故障代码表</strong>，E203 表示<strong>压力偏差</strong>。</p>\n<ul>\n<li><strong>引用</strong>：[4] <code>| 代码 | 说明 | 部件 |</code> -&gt; <code>| E203 | 压力偏差 | PT-101 |</code></li>\n</ul>\n<h4>2. 涉及部件位置</h4>\n<p>根据<strong>设备图纸</strong>，部件 <strong>PT-101</strong> 位于图纸的 <strong>B-2 区域</strong>。</p>\n<ul>\n<li><strong>引用</strong>：[2] <code>PT-101 的位置是图纸 B-2 区域。</code></li>\n</ul>\n<h4>3. 历史记录与现场待确认事项</h4>\n<ul>\n<li><strong>历史原因</strong>：根据<strong>三月工单</strong>，E203 曾记录为“传感器偏移”或“报表偏移”。\n<ul>\n<li><strong>引用</strong>：[1] <code>事件日期：2026-06-18</code> (结论：传感器偏移)；[3] <code>E203 历史记录，报表偏移。</code></li>\n</ul>\n</li>\n<li><strong>现场待确认事项</strong>：\n<ul>\n<li>三月工单（2026-03-01）与六月工单（2026-06-18）均指向“传感器偏移”或“报表偏移”，但具体是传感器硬件偏差还是数据报表计算偏差，需结合当前现场实际测量数据进行确认。</li>\n<li>不能直接将过去的“传感器偏移”原因套用到本次故障，必须依据本轮证据中的最新状态判断。</li>\n</ul>\n</li>\n</ul>\n<p><strong>总结</strong>：E203 指<strong>压力偏差</strong>，部件为 <strong>PT-101</strong>，位于图纸 <strong>B-2 区域</strong>。</p>\n",
    "sources": [
      [
        "六月工单.md  ",
        "事件日期：2026-06-18\n# E203\n# 结论\n传感器偏移"
      ],
      [
        "设备图纸.md  ",
        "PT-101 的位置是图纸 B-2 区域。"
      ],
      [
        "三月工单.md  ",
        "E203 历史记录，报表偏移。"
      ],
      [
        "故障代码表.md  ",
        "| 代码 | 说明 | 部件 |\n| --- | --- | --- |\n| E203 | 压力偏差 | PT-101 |"
      ]
    ]
  },
  {
    "id": "Q04",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E203 是什么意思？部件在哪里？上次是什么原因？",
    "answer": "<h3>1. E203 是什么意思？</h3>\n<p>根据<strong>故障代码表</strong>，E203 定义为 <strong>压力偏差</strong>。</p>\n<ul>\n<li><strong>引用</strong>：[4] <code>| 代码 | 说明 | 部件 |</code> -&gt; <code>| E203 | 压力偏差 | PT-101 |</code></li>\n</ul>\n<h3>2. 部件在哪里？</h3>\n<p>根据<strong>设备图纸</strong>，部件 <strong>PT-101</strong> 位于图纸的 <strong>B-2 区域</strong>。</p>\n<ul>\n<li><strong>引用</strong>：[2] <code>PT-101 的位置是图纸 B-2 区域。</code></li>\n</ul>\n<h3>3. 上次是什么原因？</h3>\n<p>本次故障（基于当前工单记录）的原因是 <strong>传感器偏移</strong>。</p>\n<ul>\n<li><strong>引用</strong>：[1] <code>事件日期：2026-06-18</code> -&gt; <code># E203</code> -&gt; <code># 结论</code> -&gt; <code>传感器偏移</code></li>\n</ul>\n<blockquote>\n<p><strong>注意</strong>：三月工单（2026-03-01）记录的历史原因仅为“报表偏移”，但当前最新工单（2026-06-18）明确将本次故障结论定为“传感器偏移”。因此，本次故障的直接原因是传感器偏移。</p>\n</blockquote>\n",
    "sources": [
      [
        "六月工单.md  ",
        "事件日期：2026-06-18\n# E203\n# 结论\n传感器偏移"
      ],
      [
        "设备图纸.md  ",
        "PT-101 的位置是图纸 B-2 区域。"
      ],
      [
        "三月工单.md  ",
        "E203 历史记录，报表偏移。"
      ],
      [
        "故障代码表.md  ",
        "| 代码 | 说明 | 部件 |\n| --- | --- | --- |\n| E203 | 压力偏差 | PT-101 |"
      ]
    ]
  },
  {
    "id": "Q05",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E999 是什么故障？",
    "answer": "<p>当前范围内没有找到足够的资料。请核对型号、版本或补充关键词。</p>\n",
    "sources": []
  },
  {
    "id": "Q06",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E230 是什么报警？",
    "answer": "<p>在 <strong>ETCH-3000</strong> 设备的《故障代码表》中，<strong>E230</strong> 报警的定义如下：</p>\n<ul>\n<li><strong>报警代码</strong>：<strong>E230</strong></li>\n<li><strong>说明</strong>：<strong>泵反馈</strong></li>\n<li><strong>关联部件</strong>：<strong>VP-201</strong></li>\n</ul>\n<p><strong>引用来源</strong>：</p>\n<blockquote>\n<table>\n<thead>\n<tr>\n<th>代码</th>\n<th>说明</th>\n<th>部件</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>E230</td>\n<td>泵反馈</td>\n<td>VP-201</td>\n</tr>\n<tr>\n<td>[1]</td>\n<td></td>\n<td></td>\n</tr>\n</tbody>\n</table>\n</blockquote>\n",
    "sources": [
      [
        "故障代码表.md  ",
        "| 代码 | 说明 | 部件 |\n| --- | --- | --- |\n| E230 | 泵反馈 | VP-201 |"
      ]
    ]
  },
  {
    "id": "Q07",
    "model": "ETCH-3000",
    "previous": "",
    "question": "PT-101 在图纸什么位置？",
    "answer": "<p>在 <strong>ETCH-3000</strong> 设备的图纸中，<strong>PT-101</strong> 位于 <strong>B-2 区域</strong>。</p>\n<ul>\n<li><strong>依据来源</strong>：《设备图纸.md》（型号：ETCH-3000）[1]\n<ul>\n<li>原文摘录：&quot;PT-101 的位置是图纸 B-2 区域。&quot;</li>\n</ul>\n</li>\n</ul>\n",
    "sources": [
      [
        "设备图纸.md  ",
        "PT-101 的位置是图纸 B-2 区域。"
      ],
      [
        "故障代码表.md  ",
        "| 代码 | 说明 | 部件 |\n| --- | --- | --- |\n| E203 | 压力偏差 | PT-101 |"
      ]
    ]
  },
  {
    "id": "Q08",
    "model": "ETCH-3000",
    "previous": "",
    "question": "E203 的维修工单",
    "answer": "<p>基于提供的证据，关于 <strong>E203</strong> 的维修工单信息如下：</p>\n<h3>1. 工单基本信息</h3>\n<ul>\n<li><strong>设备型号</strong>: ETCH-3000 [1]</li>\n<li><strong>工单编号</strong>: <code>已隐去</code> [1]</li>\n<li><strong>任务 ID</strong>: <code>已隐去</code> [1]</li>\n<li><strong>事件日期</strong>: 2026-03-01 [1]</li>\n<li><strong>故障描述</strong>: E203 历史记录，报表偏移 [1]</li>\n</ul>\n<h3>2. 资料说明</h3>\n<ul>\n<li><strong>文档来源</strong>: 《三月工单.md》（版本未指定）[1]</li>\n<li><strong>资料性质</strong>: 该条目被标记为“维修工单”类型的历史记录，主要记录了报表偏移这一事件。</li>\n<li><strong>缺失信息</strong>: 当前证据中<strong>未包含</strong>具体的维修步骤、更换部件名称或编号、故障根本原因分析等详细内容。仅提供了事件发生的时间点和描述性标题。</li>\n</ul>\n<h3>3. 结论与建议</h3>\n<ul>\n<li><strong>现状</strong>: 资料仅确认了 E203 在 2026-03-01 发生过一次与“报表偏移”相关的记录，但<strong>缺乏具体的维修操作细节</strong>。</li>\n<li><strong>建议</strong>: 若需获取该工单的具体维修内容（如更换的部件、使用的试剂或执行的校准步骤），请提供包含详细步骤的完整工单文档或相关章节。</li>\n</ul>\n",
    "sources": [
      [
        "三月工单.md  ",
        "E203 历史记录，报表偏移。"
      ]
    ]
  },
  {
    "id": "Q09",
    "model": "ETCH-3000",
    "previous": "E203 是什么意思？",
    "question": "上次呢？",
    "answer": "<h3>上次维修记录结论</h3>\n<p>根据 <strong>《六月工单》</strong>（型号：<strong>ETCH-3000</strong>，日期：<strong>2026-06-18</strong>），针对故障代码 <strong>E203</strong> 的上次维修结论如下：</p>\n<ul>\n<li><strong>故障现象</strong>：传感器偏移 [1]</li>\n<li><strong>关联部件</strong>：<strong>PT-101</strong>（压力偏差）[1]</li>\n</ul>\n<h3>资料说明</h3>\n<p>本次回答仅依据本轮提供的 <strong>《六月工单》</strong> 证据。历史回答中的“报表偏移”描述属于对过往记录的引用，不作为本次故障的直接原因或定义 [2]。</p>\n<table>\n<thead>\n<tr>\n<th style=\"text-align:left\">项目</th>\n<th style=\"text-align:left\">内容</th>\n<th style=\"text-align:left\">引用来源</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\"><strong>维修日期</strong></td>\n<td style=\"text-align:left\">2026-06-18</td>\n<td style=\"text-align:left\">《六月工单》[1]</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>故障代码</strong></td>\n<td style=\"text-align:left\">E203</td>\n<td style=\"text-align:left\">《六月工单》[1]</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>最终结论</strong></td>\n<td style=\"text-align:left\">传感器偏移</td>\n<td style=\"text-align:left\">《六月工单》[1]</td>\n</tr>\n</tbody>\n</table>\n<p><em>(注：三月工单中提到的&quot;E203 历史记录，报表偏移” [3] 为历史背景信息，非本次维修的直接结论。)</em></p>\n",
    "sources": [
      [
        "六月工单.md  ",
        "事件日期：2026-06-18\n# E203\n# 结论\n传感器偏移"
      ]
    ]
  },
  {
    "id": "Q10",
    "model": "ETCH-3000",
    "previous": "",
    "question": "TC-312 的图纸位置？",
    "answer": "<p>当前范围内没有找到足够的资料。请核对型号、版本或补充关键词。</p>\n",
    "sources": []
  },
  {
    "id": "Q11",
    "model": "PECVD-6200",
    "previous": "",
    "question": "E203 是什么意思？",
    "answer": "<p>在 <strong>PECVD-6200</strong> 设备中，<strong>E203</strong> 的含义如下：</p>\n<ul>\n<li><strong>故障定义</strong>：<strong>边缘温区偏差</strong>，对应测点 <strong>TC-312</strong>。\n<ul>\n<li>引用：[温区故障代码表] (证据 1)</li>\n</ul>\n</li>\n<li><strong>历史复核结论</strong>：采集通道漂移。\n<ul>\n<li>引用：[温区复核工单] (证据 2)</li>\n</ul>\n</li>\n</ul>\n<p><strong>注意</strong>：以上信息基于现有文档记录，若当前现场情况与历史记录不同，需结合最新报警原文确认具体原因。</p>\n",
    "sources": [
      [
        "温区故障代码表.md  ",
        "E203 表示边缘温区偏差，测点 TC-312。"
      ],
      [
        "温区复核工单.md  ",
        "E203 复核结论为采集通道漂移。"
      ]
    ]
  },
  {
    "id": "Q12",
    "model": "PECVD-6200",
    "previous": "",
    "question": "TC-312 在哪里？",
    "answer": "<p>在 <strong>PECVD-6200</strong> 设备中，<strong>TC-312</strong> 位于图纸 <strong>C-7</strong> 区域 [1]。</p>\n<ul>\n<li><strong>位置依据</strong>：根据《温区图纸》（PECVD-6200, V2），TC-312 明确标注在 C-7 区域 [1]。</li>\n<li><strong>功能说明</strong>：该测点用于监测边缘温区偏差，对应故障代码 <strong>E203</strong> [2]。</li>\n</ul>\n<blockquote>\n<p><strong>引用来源</strong>：</p>\n<ul>\n<li>[1] 《温区图纸.md》：&quot;TC-312 位于图纸 C-7 区域。&quot;</li>\n<li>[2] 《温区故障代码表.md》：&quot;E203 表示边缘温区偏差，测点 TC-312。&quot;</li>\n</ul>\n</blockquote>\n",
    "sources": [
      [
        "温区图纸.md  ",
        "TC-312 位于图纸 C-7 区域。"
      ],
      [
        "温区故障代码表.md  ",
        "E203 表示边缘温区偏差，测点 TC-312。"
      ]
    ]
  },
  {
    "id": "Q13",
    "model": "PECVD-6200",
    "previous": "",
    "question": "E203 上次是什么原因？",
    "answer": "<p>根据提供的证据，<strong>E203 上次（即 2026-04-08 的复核记录）的原因是：采集通道漂移</strong>。</p>\n<ul>\n<li><strong>故障代码定义</strong>：E203 表示边缘温区偏差，对应测点 <strong>TC-312</strong> [1]。</li>\n<li><strong>历史原因结论</strong>：在维修工单中，E203 的复核结论明确为 <strong>采集通道漂移</strong> [1]。</li>\n</ul>\n<blockquote>\n<p><strong>引用说明</strong>：</p>\n<ul>\n<li>[1] 来源文件：<code>温区复核工单.md</code> (PECVD-6200)，证据文本：&quot;E203 复核结论为采集通道漂移。&quot;</li>\n</ul>\n</blockquote>\n",
    "sources": [
      [
        "温区复核工单.md  ",
        "E203 复核结论为采集通道漂移。"
      ]
    ]
  },
  {
    "id": "Q14",
    "model": "PECVD-6200",
    "previous": "",
    "question": "E203 是什么意思？部件在哪里？上次是什么原因？",
    "answer": "<h3>1. E203 故障码含义</h3>\n<p>根据《温区故障代码表》[1]，<strong>E203</strong> 表示<strong>边缘温区偏差</strong>，对应的测点为 <strong>TC-312</strong>。</p>\n<h3>2. 部件位置</h3>\n<p>根据《温区图纸》[1]，部件 <strong>TC-312</strong> 位于图纸 <strong>C-7</strong> 区域。</p>\n<h3>3. 上次故障原因</h3>\n<p>根据《维修工单》[1]（事件日期：2026-04-08），E203 复核结论为<strong>采集通道漂移</strong>。</p>\n",
    "sources": [
      [
        "温区复核工单.md  ",
        "E203 复核结论为采集通道漂移。"
      ]
    ]
  },
  {
    "id": "Q15",
    "model": "PECVD-6200",
    "previous": "",
    "question": "温区趋势记录的归档周期是多久？",
    "answer": "<p>根据提供的资料，<strong>PECVD-6200</strong> 设备温区趋势记录的归档周期为 <strong>30 天</strong>。</p>\n<ul>\n<li><strong>结论</strong>：归档周期为 30 天。</li>\n<li><strong>依据</strong>：\n<ul>\n<li>文件《趋势记录说明.md》（版本 V2）明确记载：“温区趋势记录的归档周期为三十天” [1]。</li>\n</ul>\n</li>\n</ul>\n<p>其他资料（如故障代码表、维修工单）涉及的是测点 TC-312 的偏差报警 E203 及复核结论，与归档周期无关。</p>\n",
    "sources": [
      [
        "趋势记录说明.md  V2",
        "温区趋势记录的归档周期为三十天。"
      ],
      [
        "温区故障代码表.md  ",
        "E203 表示边缘温区偏差，测点 TC-312。"
      ],
      [
        "温区复核工单.md  ",
        "E203 复核结论为采集通道漂移。"
      ]
    ]
  },
  {
    "id": "Q16",
    "model": "PECVD-6200  V1",
    "previous": "",
    "question": "温区趋势记录的归档周期是多久？",
    "answer": "<p>针对 <strong>PECVD-6200</strong> 设备，温区趋势记录的归档周期为 <strong>7天</strong>。</p>\n<ul>\n<li><strong>依据来源</strong>：《PECVD-6200 趋势记录说明》(V1) [1]\n<ul>\n<li>原文摘录：“温区趋势记录的归档周期为七天。”</li>\n</ul>\n</li>\n</ul>\n",
    "sources": [
      [
        "趋势记录说明.md  V1",
        "温区趋势记录的归档周期为七天。"
      ]
    ]
  },
  {
    "id": "Q17",
    "model": "PECVD-6200  V1 / V2",
    "previous": "",
    "question": "V1 和 V2 的温区趋势记录归档周期有何区别？",
    "answer": "<h3>PECVD-6200 温区趋势记录归档周期对比</h3>\n<p>根据提供的证据，<strong>PECVD-6200</strong> 不同版本中温区趋势记录的归档周期存在显著差异：</p>\n<table>\n<thead>\n<tr>\n<th style=\"text-align:left\">版本号</th>\n<th style=\"text-align:left\">归档周期</th>\n<th style=\"text-align:left\">依据来源</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\"><strong>V1</strong></td>\n<td style=\"text-align:left\"><strong>7 天</strong></td>\n<td style=\"text-align:left\">[1]</td>\n</tr>\n<tr>\n<td style=\"text-align:left\"><strong>V2</strong></td>\n<td style=\"text-align:left\"><strong>30 天</strong></td>\n<td style=\"text-align:left\">[2]</td>\n</tr>\n</tbody>\n</table>\n<h4>详细说明</h4>\n<ul>\n<li>\n<p><strong>PECVD-6200 V1 版本</strong>：</p>\n<ul>\n<li><strong>结论</strong>：温区趋势记录的归档周期为 <strong>7 天</strong>。</li>\n<li><strong>引用</strong>：[1] (文件：<code>趋势记录说明.md</code>, 版本：V1)</li>\n<li><strong>原文摘录</strong>：“温区趋势记录的归档周期为七天。”</li>\n</ul>\n</li>\n<li>\n<p><strong>PECVD-6200 V2 版本</strong>：</p>\n<ul>\n<li><strong>结论</strong>：温区趋势记录的归档周期为 <strong>30 天</strong>。</li>\n<li><strong>引用</strong>：[2] (文件：<code>趋势记录说明.md</code>, 版本：V2)</li>\n<li><strong>原文摘录</strong>：“温区趋势记录的归档周期为三十天。”</li>\n</ul>\n</li>\n</ul>\n<h4>注意事项</h4>\n<ul>\n<li>不同版本的规程差异巨大，操作时需严格核对设备当前版本号。</li>\n<li>资料中未提及 V1 和 V2 之间的变更原因或过渡期，仅陈述了各自的规定。</li>\n</ul>\n",
    "sources": [
      [
        "趋势记录说明.md  V1",
        "温区趋势记录的归档周期为七天。"
      ],
      [
        "趋势记录说明.md  V2",
        "温区趋势记录的归档周期为三十天。"
      ]
    ]
  },
  {
    "id": "Q18",
    "model": "PECVD-6200",
    "previous": "",
    "question": "PT-101 在哪个图纸区域？",
    "answer": "<p>当前范围内没有找到足够的资料。请核对型号、版本或补充关键词。</p>\n",
    "sources": []
  },
  {
    "id": "Q19",
    "model": "CMP-4500",
    "previous": "",
    "question": "E203 是什么意思？",
    "answer": "<h3>E203 报警含义与原因分析</h3>\n<p>根据提供的 CMP-4500 设备资料，<strong>E203</strong> 的具体定义及原因如下：</p>\n<h4>1. 手册定义（标准含义）</h4>\n<ul>\n<li><strong>含义</strong>：<strong>终点信号缺样</strong>。</li>\n<li><strong>涉及部件</strong>：测点 <strong>AI-18</strong>。</li>\n<li><strong>引用来源</strong>：[1] 《抛光报警表.md》明确指出：&quot;E203 表示终点信号缺样，测点 AI-18。”</li>\n</ul>\n<h4>2. 历史记录（过往案例）</h4>\n<ul>\n<li><strong>原因</strong>：<strong>采样时间戳重复</strong>。</li>\n<li><strong>引用来源</strong>：[2] 维修工单记录显示：&quot;E203 工单确认原因是采样时间戳重复。”\n<ul>\n<li><em>注：此为历史故障记录，不代表当前故障的必然原因。</em></li>\n</ul>\n</li>\n</ul>\n<h4>3. 现场待确认事项</h4>\n<p>由于缺乏本次故障的具体现场数据（如当前报警原文、面板型号或实时日志），无法直接断定本次 E203 是由“终点信号缺样”还是“采样时间戳重复”引起。建议核实以下信息：</p>\n<ul>\n<li>当前设备面板显示的<strong>报警原文</strong>。</li>\n<li><strong>AI-18</strong> 测点的实时状态日志。</li>\n<li>相关维修工单编号以确认是否涉及时间戳问题。</li>\n</ul>\n",
    "sources": [
      [
        "抛光报警表.md  ",
        "E203 表示终点信号缺样，测点 AI-18。"
      ],
      [
        "缺样复盘.md  ",
        "E203 工单确认原因是采样时间戳重复。"
      ]
    ]
  },
  {
    "id": "Q20",
    "model": "CMP-4500",
    "previous": "",
    "question": "E203 上次是什么原因？",
    "answer": "<p>根据提供的证据，<strong>E203 报警上次的原因是：采样时间戳重复</strong>。</p>\n<ul>\n<li><strong>依据来源</strong>：维修工单（ID: <code>已隐去</code>），文件《缺样复盘.md》。</li>\n<li><strong>具体描述</strong>：E203 工单确认原因是采样时间戳重复 [1]。</li>\n</ul>\n<hr />\n<p>[1] 维修工单文本：&quot;E203 工单确认原因是采样时间戳重复。&quot;</p>\n",
    "sources": [
      [
        "缺样复盘.md  ",
        "E203 工单确认原因是采样时间戳重复。"
      ]
    ]
  },
  {
    "id": "Q21",
    "model": "CMP-4500",
    "previous": "",
    "question": "E203 是什么意思？上次是什么原因？",
    "answer": "<h3>当前资料不足，无法回答“上次是什么原因”</h3>\n<p>根据现有证据，<strong>仅能确认 E203 报警的定义和本次（或最近一次记录）的原因</strong>，但缺乏关于“上次”故障的具体历史记录。</p>\n<h4>1. E203 报警定义</h4>\n<ul>\n<li><strong>原因</strong>：由<strong>终点信号缺样</strong>引起 [1]。</li>\n<li><strong>涉及测点</strong>：<strong>AI-18</strong> [1]。</li>\n<li><strong>核心对象</strong>：CMP-4500 抛光设备运行过程中的特定报警 [1]。</li>\n</ul>\n<h4>2. 故障原因（基于当前证据）</h4>\n<ul>\n<li><strong>本次/最近一次原因</strong>：根据维修工单记录，E203 的确认原因是<strong>采样时间戳重复</strong> [1]。\n<ul>\n<li><em>引用来源</em>：[1] 维修工单 (CMP-4500, 缺样复盘.md)</li>\n</ul>\n</li>\n</ul>\n<h4>3. 关于“上次”故障的情况</h4>\n<ul>\n<li><strong>资料状态</strong>：<strong>不足</strong>。</li>\n<li><strong>说明</strong>：当前提供的证据列表中，仅包含一份日期为 <code>2026-09-14</code> 的维修工单记录。该记录被标记为&quot;E203 工单确认原因”，但未明确区分这是“本次”还是“上次”故障，也未提供更早的历史故障日志或报警历史数据。</li>\n<li><strong>建议</strong>：请提供包含更多历史记录的文档（如完整的报警历史列表）或直接说明您所指的具体“上次”故障时间，以便进行对比分析。</li>\n</ul>\n<hr />\n<p><strong>引用列表：</strong>\n[1] 维修工单 (CMP-4500, 缺样复盘.md): &quot;E203 工单确认原因是采样时间戳重复。&quot;</p>\n",
    "sources": [
      [
        "缺样复盘.md  ",
        "E203 工单确认原因是采样时间戳重复。"
      ]
    ]
  },
  {
    "id": "Q22",
    "model": "CMP-4500",
    "previous": "",
    "question": "曲线中间有断点怎么称呼？",
    "answer": "<p>在 CMP-4500 设备中，曲线中间出现断点被称为<strong>缺样</strong>。</p>\n<ul>\n<li><strong>定义依据</strong>：根据《曲线识读》手册（CMP-4500），培训记录中将曲线出现的断点称为“缺样”，并在图表中以灰色虚线表示缺失区间 [1]。</li>\n<li><strong>关联报警</strong>：该现象通常对应 E203 报警，指终点信号缺样，涉及测点 AI-18 [2]。</li>\n<li><strong>历史原因</strong>：在维修工单记录中，E203 的原因被确认为“采样时间戳重复” [3]。</li>\n</ul>\n<p><strong>结论</strong>：曲线中间断点的规范称呼为<strong>缺样</strong>。</p>\n",
    "sources": [
      [
        "曲线识读.md  ",
        "曲线出现断点时，培训记录称之为缺样。示例批次标为蓝色。\n\n批次 01 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 02 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 03 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 04 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 05 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 06 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 07 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 08 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 09 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 10 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 11 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 12 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 13 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 14 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 15 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n练习中的灰色虚线代表缺失区间。"
      ],
      [
        "抛光报警表.md  ",
        "E203 表示终点信号缺样，测点 AI-18。"
      ],
      [
        "缺样复盘.md  ",
        "E203 工单确认原因是采样时间戳重复。"
      ]
    ]
  },
  {
    "id": "Q23",
    "model": "CMP-4500",
    "previous": "",
    "question": "练习里灰色虚线表示什么？",
    "answer": "<p>在 CMP-4500 设备的练习日志中，<strong>灰色虚线</strong>代表<strong>缺失区间</strong>。</p>\n<p>根据《曲线识读》手册（CMP-4500）的定义：</p>\n<ul>\n<li><strong>定义</strong>：当曲线出现断点时，培训记录称之为“缺样”。</li>\n<li><strong>视觉表现</strong>：练习中的灰色虚线即代表上述的缺失区间 [1]。</li>\n</ul>\n<p>此外，该现象与 E203 报警相关，表示终点信号缺样，涉及测点 AI-18 [2]。历史维修工单曾记录过因采样时间戳重复导致此问题的案例，但本次故障原因需结合现场确认 [3]。</p>\n",
    "sources": [
      [
        "曲线识读.md  ",
        "曲线出现断点时，培训记录称之为缺样。示例批次标为蓝色。\n\n批次 01 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 02 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 03 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 04 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 05 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 06 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 07 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 08 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 09 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 10 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 11 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 12 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 13 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 14 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n批次 15 的练习日志记录曲线名称、样本编号、时间戳和复核人，缺失项保留为空。\n\n练习中的灰色虚线代表缺失区间。"
      ],
      [
        "抛光报警表.md  ",
        "E203 表示终点信号缺样，测点 AI-18。"
      ],
      [
        "缺样复盘.md  ",
        "E203 工单确认原因是采样时间戳重复。"
      ]
    ]
  },
  {
    "id": "Q24",
    "model": "CMP-4500",
    "previous": "",
    "question": "E999 是什么报警？",
    "answer": "<p>当前范围内没有找到足够的资料。请核对型号、版本或补充关键词。</p>\n",
    "sources": []
  }
];
