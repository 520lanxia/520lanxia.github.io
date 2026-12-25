const byId = id => document.getElementById(id);
const browserDialog = document.querySelector("dialog");
const shortcuts = document.querySelectorAll("[data-case]");

function renderSample() {
  const item = cases.find(entry => entry.id === location.hash.slice(1)) || cases[3];
  byId("model").textContent = item.id + "  /  " + item.model;
  byId("previous").textContent = item.previous ? "上轮提问 · " + item.previous : "";
  byId("question").textContent = item.question;
  // Only pre-rendered Markdown from the bundled fixture, with raw HTML disabled.
  byId("answer").innerHTML = item.answer;
  const sources = byId("sources");
  sources.replaceChildren();
  if (!item.sources.length) sources.textContent = "本题没有可引用的片段。";
  item.sources.forEach(([file, excerpt], index) => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const text = document.createElement("p");
    summary.textContent = "[" + (index+1) + "] " + file;
    text.textContent = excerpt;
    details.append(summary, text);
    details.open = index === 0;
    sources.append(details);
  });
  for (const button of shortcuts) button.setAttribute("aria-pressed", button.dataset.case === item.id);
  byId("browse").setAttribute("aria-pressed", ![...shortcuts].some(button => button.dataset.case === item.id));
}

for (const item of cases) {
  const button = document.createElement("button");
  const id = document.createElement("small");
  id.textContent = item.id + " · " + item.model;
  button.append(id, item.question);
  button.onclick = () => {
    browserDialog.close();
    location.hash = item.id;
  };
  byId("library").append(button);
}
byId("browse").onclick = () => browserDialog.showModal();
byId("close").onclick = () => browserDialog.close();
for (const button of shortcuts) button.onclick = () => location.hash = button.dataset.case;
window.addEventListener("hashchange", renderSample);
renderSample();
