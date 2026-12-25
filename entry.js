// 公网默认使用受限的访客入口。只有本机专用书签才指向当前电脑。
if (new URLSearchParams(location.search).has("local")) {
  document.getElementById("jingwei").href = "http://127.0.0.1:18001/chat.html";
  document.getElementById("openLabel").textContent = "在本机打开";
  document.getElementById("accessHint").textContent = "当前为本机入口";
  const usePublic = document.getElementById("usePublic");
  usePublic.hidden = false;
  usePublic.onclick = () => location.replace("./#work");
}
