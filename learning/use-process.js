// greet.js

// 1. 从环境变量中获取用户名
//    我们通常用大写来命名环境变量，这是一个约定
const userNameFromEnv = process.env.USER_NAME;

// 2. 从命令行参数中获取用户名
//    process.argv 是一个数组，包含了所有的命令行参数
//    argv[0] 是 node 程序的路径
//    argv[1] 是当前脚本文件的路径
//    argv[2], argv[3], ... 是我们传递给脚本的参数
const userNameFromArg = process.argv[0];

console.log(userNameFromEnv);
console.log(userNameFromArg);
console.log(`当前进程的 PID 是: ${process.pid}`);

// 3. 确定最终的用户名
let userName;

if (userNameFromEnv) {
  // 如果环境变量中有，就使用环境变量的值
  userName = userNameFromEnv;
  console.log(`> 从环境变量中获取到用户名: ${userName}`);
} else if (userNameFromArg) {
  // 如果命令行参数中有，就使用参数的值
  userName = userNameFromArg;
  console.log(`> 从命令行参数中获取到用户名: ${userName}`);
} else {
  // 如果前两者都没有，就提示用户输入
  console.log("> 请输入你的名字:");
  
  // process.stdin 用于读取标准输入（通常是键盘）
  // 设置编码为 'utf8'，这样我们得到的就是字符串而不是 Buffer
  process.stdin.setEncoding('utf8');

  // 监听 'data' 事件，当用户输入并按回车后，这个事件就会被触发
  process.stdin.on('data', (input) => {
    // input 变量会包含用户输入的内容，包括最后的换行符 '\n'
    // 使用 .trim() 方法去除首尾的空白字符和换行符
    userName = input.trim();
    
    console.log(`> 从用户输入中获取到用户名: ${userName}`);
    
    // 问候用户
    greetUser(userName);
    
    // 4. 主动退出进程
    //    因为 'data' 事件是异步的，我们需要在完成所有操作后手动退出
    //    0 表示正常退出，非 0 通常表示有错误
    process.exit(0); 
  });
}

// 如果 userName 已经通过环境变量或命令行参数确定，就直接问候
if (userName) {
  greetUser(userName);
}

/**
 * 向用户输出问候信息
 * @param {string} name - 用户名
 */
function greetUser(name) {
  console.log("\n==============================");
  // process.stdout.write() 和 console.log() 类似，但它不会自动添加换行符
  process.stdout.write(`Hello, ${name}! `);
  console.log("欢迎学习 Node.js 的 process 对象！");
  console.log("==============================\n");
}