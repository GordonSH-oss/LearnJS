# const 函数引用 vs 函数调用

## 🤔 你的问题

```javascript
const [todos, setTodos] = useState([])
// setTodos 是 const，不能重新赋值

setTodos([...todos, newTodo])
// 但这里看起来是在"更新"值，这是怎么回事？
```

---

## 💡 答案：`setTodos` 是函数引用，不是值

### 关键理解

```javascript
const setTodos = ...  // setTodos 是一个函数引用（function reference）
```

**`const` 保护的是什么？**
- ✅ 保护**函数引用本身**不能被重新赋值
- ✅ **不阻止调用函数**

**调用函数 vs 重新赋值：**
- `setTodos(...)` → **调用函数** ✅ 允许
- `setTodos = ...` → **重新赋值** ❌ 不允许

---

## 📊 详细解释

### 1. `setTodos` 是什么？

```javascript
const [todos, setTodos] = useState([])
```

`setTodos` 是 **useState Hook 返回的函数引用**。

**等价于：**
```javascript
const stateArray = useState([])
const todos = stateArray[0]        // 状态值
const setTodos = stateArray[1]    // 更新函数（函数引用）
```

### 2. `const` 保护的是什么？

```javascript
const setTodos = useState([])[1]  // setTodos 是函数引用
```

**`const` 保护的是函数引用本身：**

```javascript
// ✅ 可以：调用函数
setTodos([...todos, newTodo])  // 调用函数，更新状态

// ❌ 不可以：重新赋值函数引用
setTodos = () => {}  // TypeError: Assignment to constant variable
```

---

## 🔍 对比说明

### 情况 1：调用函数（✅ 允许）

```javascript
const setTodos = useState([])[1]

// ✅ 调用函数 - 完全允许
setTodos([...todos, newTodo])
setTodos([])
setTodos(newArray)
```

**这是调用函数，不是重新赋值！**

### 情况 2：重新赋值函数引用（❌ 不允许）

```javascript
const setTodos = useState([])[1]

// ❌ 重新赋值 - 不允许
setTodos = () => {}  // TypeError!
setTodos = someOtherFunction  // TypeError!
```

**这会改变函数引用本身，`const` 会阻止！**

---

## 💡 类比理解

### 类比 1：遥控器

```javascript
const remoteControl = getTVRemote()  // 遥控器（函数引用）

// ✅ 可以：按按钮（调用函数）
remoteControl.changeChannel(5)  // 调用函数
remoteControl.turnOn()          // 调用函数

// ❌ 不可以：换遥控器（重新赋值）
remoteControl = getNewRemote()  // 错误！const 不允许
```

### 类比 2：电话号码

```javascript
const phoneNumber = '123-456-7890'  // 电话号码（函数引用）

// ✅ 可以：打电话（调用函数）
call(phoneNumber)  // 使用电话号码

// ❌ 不可以：改电话号码（重新赋值）
phoneNumber = '999-999-9999'  // 错误！const 不允许
```

---

## 🎯 实际例子

### 例子 1：React 状态更新

```javascript
function TodoList() {
  const [todos, setTodos] = useState([])
  
  // ✅ 调用函数 - 允许
  const addTodo = () => {
    setTodos([...todos, newTodo])  // 调用 setTodos 函数
  }
  
  // ❌ 重新赋值 - 不允许
  // setTodos = () => {}  // TypeError!
}
```

### 例子 2：普通函数

```javascript
// ✅ 定义函数引用
const myFunction = () => {
  console.log('Hello')
}

// ✅ 调用函数 - 允许
myFunction()  // 输出: Hello

// ❌ 重新赋值 - 不允许
// myFunction = () => {}  // TypeError!
```

### 例子 3：对象方法

```javascript
const obj = {
  name: 'John',
  greet: function() {
    console.log('Hello')
  }
}

// ✅ 调用方法 - 允许
obj.greet()  // 输出: Hello

// ❌ 重新赋值方法 - 不允许
// obj.greet = function() {}  // TypeError!（如果 obj 是 const）
```

---

## 📋 函数引用 vs 函数调用

### 函数引用（Function Reference）

```javascript
const myFunc = () => { console.log('Hello') }
// myFunc 是函数引用（指向函数的指针）
```

**特点：**
- 是一个值（函数对象的引用）
- `const` 保护这个引用不被改变

### 函数调用（Function Call）

```javascript
myFunc()  // 调用函数
// 这是执行函数，不是改变引用
```

**特点：**
- 是执行函数
- `const` 不阻止调用

---

## 🔧 内存中的情况

### 函数引用

```
内存地址 0x100: 函数对象 { ... }
                ↑
                setTodos 指向这里（const 保护这个引用）

setTodos([...todos, newTodo])
// 调用函数，执行函数内部的逻辑
// 不改变 setTodos 的引用（还是指向 0x100）
```

### 如果尝试重新赋值

```javascript
setTodos = () => {}  // 尝试改变引用

// 错误！const 不允许改变引用
// TypeError: Assignment to constant variable
```

---

## 💡 为什么 React 这样设计？

### React 的设计理念

```javascript
const [state, setState] = useState(initialValue)
```

**设计原因：**

1. **`setState` 函数引用不应该改变**
   - React 内部管理这个函数
   - 不应该被外部覆盖

2. **`const` 保护函数引用**
   - 防止意外覆盖 `setState`
   - 保证 React 正常工作

3. **调用函数更新状态**
   - `setState(newValue)` 调用函数
   - React 内部处理状态更新

---

## 🎓 总结

### 你的问题答案

**Q: `setTodos` 是 const，为什么可以 `setTodos(...)` 调用？**

**A:** 

**关键区别：**

1. **`const` 保护的是函数引用本身**
   ```javascript
   const setTodos = useState([])[1]  // 函数引用
   ```

2. **调用函数 ≠ 重新赋值**
   ```javascript
   setTodos([...todos, newTodo])  // ✅ 调用函数（允许）
   setTodos = () => {}            // ❌ 重新赋值（不允许）
   ```

3. **`const` 允许调用函数**
   - ✅ 可以调用：`setTodos(...)`
   - ❌ 不能重新赋值：`setTodos = ...`

### 核心理解

```
const setTodos = ...  // 函数引用（const 保护引用）
setTodos(...)         // 调用函数（const 不阻止调用）
setTodos = ...       // 重新赋值（const 会阻止）
```

### 类比记忆

```
const 遥控器 = 获取遥控器()
遥控器.按按钮()     // ✅ 可以：使用遥控器
遥控器 = 新遥控器   // ❌ 不可以：换遥控器
```

希望这个解释帮助你理解 `const` 和函数调用的区别！🎉

