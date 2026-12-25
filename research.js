// Each branch illustrates a different user decision at the plan checkpoint.
const sources = '<p class="links"><a href="https://github.com/github/spec-kit" target="_blank" rel="noopener">[1] GitHub Spec Kit ↗</a><a href="https://agents.md/" target="_blank" rel="noopener">[2] AGENTS.md ↗</a></p>';
const paths = {
  scope: [
    ["两份文档分别回答什么？","<ul><li>检索 Spec Kit 工作流，定位需求、计划和任务如何关联。</li><li>阅读 AGENTS.md 示例，提取仓库约定和验证命令。</li></ul>"+sources],
    ["项目约定能替代需求吗？","<p>现有摘要都提到“指导开发”，却没有区分改动目标和长期规则。补查两份材料中的示例，核对每次功能变更都要更新哪些内容。</p>"],
    ["缩小结论的适用范围","<blockquote>草稿说每个项目都必须同时维护两份文档。</blockquote><p>评审意见：来源没有规定强制搭配。改用同一个导出需求，分别展示验收条件与仓库约定。</p>"],
    ["功能规格写目标，仓库说明写约定","<p>以新增导出功能为例。规格可以明确导出哪些字段、空结果如何处理，再将需求落实到计划和任务中 [1]。</p><p>AGENTS.md 则可以写清目录规范、测试命令和提交前检查 [2]。功能验收和项目规则可以分别维护。</p>"+sources]
  ],
  practice: [
    ["新成员接手一个仓库，需要查什么？","<ul><li>在 Spec Kit 中找从功能描述到开发任务的步骤。</li><li>在 AGENTS.md 中找测试说明、代码风格和提交要求。</li></ul>"+sources],
    ["缺少可验证的交付条件","<p>初稿资料解释了文件放在哪里，却没有说明如何验证改动。补查测试说明和任务拆分示例，分别标出通用检查和本次验收。</p>"],
    ["把建议改成可核对的任务","<blockquote>草稿只说“实现功能后充分测试”。</blockquote><p>评审意见：补充一个具体例子，明确本次功能要验证的行为，并区分项目文档中的常规测试命令。</p>"],
    ["新成员的第一项导出任务","<p>先读仓库里的 AGENTS.md，找到构建和测试入口 [2]。再按规格把导出功能拆成字段映射、空结果处理和验证任务 [1]。</p><p>提交时附两项结果。第一项记录仓库常规测试是否通过，第二项记录空结果导出是否符合本次验收约定。</p>"+sources]
  ]
};
const roles = ["LangGraph · 人工确认","ResearchAgent · 查询分发","ResearchAgent · 证据检查","WriterAgent · 评审与修订","WriterAgent · 引用整理"];
const steps = [...document.querySelectorAll(".steps button")];
const title = document.querySelector("#step-title");
const content = document.querySelector("#content");
const next = document.querySelector("#next");
const back = document.querySelector("#back");
let step = 0;
let branch = "scope";
let reached = 0;

function showStep(index, focus = true) {
  step = index;
  reached = Math.max(step, reached);
  steps.forEach((button,i) => {
    button.disabled = i > reached;
    button.setAttribute("aria-current", i === step ? "step":"false");
  });
  document.querySelector("#agent").textContent = roles[step];
  if (step === 0) {
    title.textContent = "选择研究范围";
    content.innerHTML = '<label><input type="radio" name="path" value="scope"> 比较两种文档的职责与边界</label><label><input type="radio" name="path" value="practice"> 改成新成员能照着做的操作示例</label>';
    content.querySelector('[value="'+branch+'"]').checked = true;
  } else {
    const [heading,body] = paths[branch][step-1];
    title.textContent = heading;
    content.innerHTML = body;
  }
  next.textContent = ["确认计划并检索 →","检查证据 →","补查并起草 →","查看修订结果 →","重新体验 ↻"][step];
  back.hidden = !step;
  if(focus) title.focus({preventScroll:true});
}

content.onchange = event => {
  branch = event.target.value;
  reached = 0;
  steps.forEach((button,i) => button.disabled = i > 0);
};
next.onclick = () => {
  if(step === steps.length-1) {
    reached=0;
    showStep(0);
  } else showStep(step+1);
};
back.onclick = () => showStep(step-1);
steps.forEach((button,i) => button.onclick = () => showStep(i));
showStep(0,false);
