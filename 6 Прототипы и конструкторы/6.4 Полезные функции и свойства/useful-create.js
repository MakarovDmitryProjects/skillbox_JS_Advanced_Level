const me = Object.create(
  {
    getFullName() {
      return `${this.name} ${this.surname}`;
    },
  },
  {
    name: {
      value: "Тимофей",
      enumerable: true,
      writable: true,
      configurable: true,
    },
    surname: {
      value: "Тиунов",
      enumerable: true,
      writable: true,
      configurable: true,
    },
  }
);

me.getFullName(); // Тимофей Тиунов
