export default class TimerDisplay {
  constructor(seconds) {
    if (typeof seconds !== "number" || seconds < 1) {
      throw new TypeError("Секунды должны быть числом больше либо равен 1");
    }
    this.startTime = seconds;
    this.currentTime = seconds;
  }

  // установка текущего времени
  set currentTime(time) {
    this._currentTime = time;
    if (this.displayElement) this.displayElement.textContent = time;
  }

  // получение текущего времени
  get currentTime() {
    return this._currentTime;
  }

  get elapsedTime() {
    return this.startTime - this.currentTime;
  }

  // запустить таймер
  start() {
    this.interval = setInterval(() => this.tick(), 1000);
  }

  // поставить на паузу
  pause() {
    clearInterval(this.interval);
  }

  // сбросить
  reset() {
    this.pause();
    this.currentTime = this.startTime;
  }

  // этот метод контролирует, что таймер доходит строго до 0
  // и останавливает его при необходимости
  tick() {
    if (this.currentTime <= 1) {
      this.currentTime = 0;
      this.pause();
      return;
    }
    --this.currentTime;
  }
}

console.log(typeof TimerDisplay); // => function
