const cssPromises = {};

function loadResource(scr) {
  // JS модуль
  if (scr.endsWith(".js")) {
    return import(scr);
  }
  // CSS файл
  if (scr.endsWith(".css")) {
    if (!cssPromises[scr]) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = scr;
      cssPromises[scr] = new Promise((resolve) => {
        link.addEventListener("load", () => resolve());
      });
      document.head.append(link);
    }
    return cssPromises[scr];
  }
  // Данные с сервера
  return fetch(scr).then((res) => res.json());
}

const appContainer = document.getElementById("app");
const searchParams = new URLSearchParams(location.search);

const productId = searchParams.get("productId");

function renderPage(moduleName, apiUrl, css) {
  Promise.all([moduleName, apiUrl, css].map((scr) => loadResource(scr))).then(
    ([pageModule, data]) => {
      appContainer.innerHTML = "";
      appContainer.append(pageModule.render(data));
    }
  );
}

if (productId) {
  renderPage(
    "./product-details.js",
    `https://api.escuelajs.co/api/v1/products/${productId}`,
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css",
  );
} else {
  renderPage(
    "./products-list.js",
    "https://api.escuelajs.co/api/v1/products",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css",
  );
}
