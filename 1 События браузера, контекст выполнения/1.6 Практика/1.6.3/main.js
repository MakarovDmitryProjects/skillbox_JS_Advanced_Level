document.addEventListener("DOMContentLoaded", event => {
  const input = document.getElementById("kb-input");
  const expectedString = "qwerty"

  input.addEventListener("keypress", event => {
    const nemValue = event.target.value + event.key;
    if (nemValue === expectedString) {
      alert("Вы закончили задание")
    } else if (!expectedString.startsWith(nemValue)) {
      event.preventDefault();
    }
  });
});