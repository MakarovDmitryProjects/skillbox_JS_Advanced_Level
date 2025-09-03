async function loadPostList() {
  const res = await fetch("https://goresr.co.in/public-api/posts");
  const list = await res.json();
  document.body.innerHTML = list.data.map((item) => item.title).join("<br>");
}

loadPostList();
document.body.innerHTML = "Загрузка...";
