const variant = document.getElementById("variant");
const filter = document.getElementById("filter");
const questions = document.querySelectorAll("section[data-key]");

if (new URLSearchParams(location.search).has("local")) {
  document.querySelectorAll(".top a").forEach(link => link.href = "./?local");
}

// 每题复用原始快照，只在切换实验时更新回答，筛选不会折叠已展开的证据。
function showQuestions() {
  for (const question of questions) {
    const result = document.getElementById(question.dataset.key + "-" + variant.value);
    const status = result.dataset.tag;
    question.hidden = (filter.value === "missing" && status !== "证据未找齐")
      || (filter.value === "refuse" && status !== "应拒答");
    const label = question.querySelector("summary small");
    label.textContent = label.dataset.tag = status;
    if (question.dataset.variant !== variant.value) {
      question.querySelector(".grid").replaceChildren(result.content.cloneNode(true));
      question.dataset.variant = variant.value;
    }
  }
}

function openQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (!question?.matches("section[data-key]")) return;
  if (question.hidden) {
    filter.value = "all";
    showQuestions();
  }
  question.querySelector("details").open = true;
  question.scrollIntoView();
}

variant.addEventListener("change", showQuestions);
filter.addEventListener("change", showQuestions);
window.addEventListener("hashchange", openQuestion);
document.querySelectorAll('a[href^="#Q"]').forEach(link => {
  link.addEventListener("click", () => {
    if (location.hash === link.hash) openQuestion();
  });
});
showQuestions();
openQuestion();
