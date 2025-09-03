const target = {};

Object.defineProperty(target, "name", {
  value: "Тимофей",
  // либо геттер, либо сеттер, Но не оба вместе
  // get() {},
  // set(v) {},
  enumerable: false, // false по умолчанию, видимость данного свойства
  writable: false, // false по умолчанию, можно ли переопределять значения у данного свойства
  configurable: false, // false по умолчанию, разрешить или запретить переопределение мв-ва, с помощью повторного вызова Object.defineProperty
});

// enumerable: false
Object.keys(target); // []
// enumerable: true
Object.keys(target); // ["name"]

// writable: false
target.name = "Василий"
console.log(target.name); // Тимофей (не Василий)

// configurable: false
// TypeError: Cannot redefine property: name
Object.defineProperty(target, "name", {
  value: "Тимофей",
  enumerable: false,
});