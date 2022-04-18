class Counter {
  constructor(element, options = {}) {
    this.element = element;
    this.count = options.start || 0;
    this.step = options.step || 1;
    this.max = options.max || Infinity;
    this.min = options.min || -Infinity;
    this.onChange = options.onChange || (() => {});
    this.render();
  }
  render() { this.element.textContent = this.count; }
  increment() {
    if (this.count + this.step <= this.max) {
      this.count += this.step;
      this.render();
      this.onChange(this.count);
    }
  }
  decrement() {
    if (this.count - this.step >= this.min) {
      this.count -= this.step;
      this.render();
      this.onChange(this.count);
    }
  }
  reset() {
    this.count = 0;
    this.render();
    this.onChange(this.count);
  }
  set(value) {
    if (value >= this.min && value <= this.max) {
      this.count = value;
      this.render();
      this.onChange(this.count);
    }
  }
}
export default Counter;
