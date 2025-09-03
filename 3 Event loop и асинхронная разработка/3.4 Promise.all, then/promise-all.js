// Вариант с использованием async и await
async function fetchJson(url) {
  const res = await fetch(url);
  return await res.json();
}

async function getPostData(id) {
  const [post, comments, profile] = await Promise.all([
    fetchJson(`/api/posts/${id}`),
    fetchJson(`/api/posts/${id}/comments`),
    fetchJson(`/api/profile`),
  ]);
  return { post, comments, profile };
}

// Вариант без использования async и await
function fetchJson(url) {
  return fetch(url).then(res => res.json())
}

async function getPostData(id) {
  return Promise.all([
    fetchJson(`/api/posts/${id}`),
    fetchJson(`/api/posts/${id}/comments`),
    fetchJson(`/api/profile`),
  ]).then(([post, comments, profile]) => {
    return { post, comments, profile };
  });
}
