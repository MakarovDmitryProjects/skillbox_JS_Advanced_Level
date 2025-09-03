import 'babel-polyfill';

import { el, setChildren } from "redom";
import Navigo from "navigo";
import header from "./header.js"

const router = new Navigo('/');

function catalogList() {
  const body = el("div", "Загрузка...");

  fetch("https://fakestoreapi.com/products").then(async (res) => {
    const data = await res.json();    

    const ul = el("ul");

    setChildren(ul, data.map(product => el(
      "li",
      el("a", {
          href: `/product/${product.id}`,
          onClick(event) {
            event.preventDefault();
            router.navigate(event.target.getAttribute("href"));
          },
        }, product.title)
    )));

    body.innerHTML = "";
    setChildren(body, ul);
  });

  return el("div", [
    el("h1", "Каталог товаров"), 
    body,
  ]);
}

function catalogDetails(id) {
  const body = el("div", "Загрузка...");

  fetch(`https://fakestoreapi.com/products/${id}`).then(async (res) => {
    const data = await res.json();
    console.log(data);
    

    body.innerHTML = "";

    setChildren(body, [
      el("a", {
          href: `/`,
          onClick(event) {
            event.preventDefault();
            router.navigate(event.target.getAttribute("href"));
          },
        }, "Назад"),
      el("h2", data.title),
      el("img", {
        scr: data.image,
        alt: data.title,
      }),
      el("p", data.description)
    ]);
  });

  return el("div", [
    el("h1", `Описание товара ${id}`), 
    body,
  ]);
}

const main = el("main");
setChildren(window.document.body, [
  header,
  main,
])


router.on("/", () => {
  setChildren(main, catalogList());
})

router.on('/product/:id', ({ data: {id} }) => {
  setChildren(main, catalogDetails(id));
});

router.resolve()