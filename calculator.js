// 定义一个计算器类
class Calculator {
    constructor() {
      this.result = 0;
    }
  
    add(num) {
      this.result += num;
      return this; // 链式调用
    }
  
    subtract(num) {
      this.result -= num;
      return this;
    }
  
    getResult() {
      return this.result;
    }
  }
  
  // 导出整个类（默认导出）
  module.exports = Calculator;