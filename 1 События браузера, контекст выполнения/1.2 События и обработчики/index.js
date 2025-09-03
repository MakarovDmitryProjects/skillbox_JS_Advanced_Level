// обработчик click на кнопке
document.querySelector("button").addEventListener("click", () => {})

// обработчик resize на окне браузера (window)
window.addEventListener("resize", () => {})

// обработчик DOMContentLoaded на документе
document.addEventListener("DOMContentLoaded", () => {})

// чтобы убрать обработчики типа "on"
window.onscroll = null

// такое удаление EventListener не сработает, так как функции () => {} разные
document.querySelector("button").addEventListener("click", () => {})
document.querySelector("button").removeEventListener("click", () => {})
// надо делать так
const onClick = () => {}
document.querySelector("button").addEventListener("click", onClick)
document.querySelector("button").removeEventListener("click", onClick)