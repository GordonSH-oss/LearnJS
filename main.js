// 模块导入（main.js）
const math = require('./math.js');
console.log(math.add(2, 3)); // 5

const Calculator = require('./calculator.js');

// 创建计算器实例
const calc = new Calculator();

const result = calc.add(10).subtract(3).getResult();
console.log(result); // 输出: 7