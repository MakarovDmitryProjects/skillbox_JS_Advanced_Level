export function render(data) {
  const container = document.createElement("div");
  container.classList.add("container", "py-4");
  container.innerHTML = `
    <h1>${data.title}</h1>
    <img scr="${data.images[0]}" alt="${data.title}">
    <p class="load">${data.description}</p>
    <p class="display-3">${data.price}</p>
  `;
  return container;
}
