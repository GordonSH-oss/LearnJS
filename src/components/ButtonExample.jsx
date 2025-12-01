// ButtonExample 组件 - 展示 Button 组件的各种用法
import Button from './Button';
import './ButtonExample.css';

function ButtonExample() {
  return (
    <div className="button-example">
      <h2>clsx 使用示例 - Button 组件</h2>
      
      <section className="example-section">
        <h3>1. 不同变体</h3>
        <div className="button-group">
          <Button variant="default">默认按钮</Button>
          <Button variant="primary">主要按钮</Button>
          <Button variant="danger">危险按钮</Button>
          <Button variant="success">成功按钮</Button>
        </div>
      </section>

      <section className="example-section">
        <h3>2. 不同尺寸</h3>
        <div className="button-group">
          <Button variant="primary" size="small">小按钮</Button>
          <Button variant="primary" size="medium">中等按钮</Button>
          <Button variant="primary" size="large">大按钮</Button>
        </div>
      </section>

      <section className="example-section">
        <h3>3. 不同状态</h3>
        <div className="button-group">
          <Button variant="primary">正常按钮</Button>
          <Button variant="primary" disabled>禁用按钮</Button>
          <Button variant="primary" loading>加载中</Button>
        </div>
      </section>

      <section className="example-section">
        <h3>4. 全宽按钮</h3>
        <div className="button-group">
          <Button variant="primary" fullWidth>全宽按钮</Button>
        </div>
      </section>

      <section className="example-section">
        <h3>5. 组合使用</h3>
        <div className="button-group">
          <Button variant="danger" size="large" disabled>
            大号禁用危险按钮
          </Button>
          <Button variant="success" size="small" loading>
            小号加载成功按钮
          </Button>
        </div>
      </section>

      <section className="example-section">
        <h3>6. 自定义类名</h3>
        <div className="button-group">
          <Button 
            variant="primary" 
            className="custom-button"
          >
            带自定义类名的按钮
          </Button>
        </div>
      </section>

      <section className="code-section">
        <h3>代码示例</h3>
        <pre className="code-block">
{`// 使用 clsx 的 Button 组件示例

import Button from './Button';

// 基础用法
<Button variant="primary">点击我</Button>

// 组合多个属性
<Button 
  variant="danger" 
  size="large" 
  disabled
>
  禁用按钮
</Button>

// 加载状态
<Button variant="primary" loading>
  提交中...
</Button>

// 全宽按钮
<Button variant="success" fullWidth>
  提交订单
</Button>

// 添加自定义类名
<Button 
  variant="primary" 
  className="my-custom-class"
>
  自定义样式
</Button>`}
        </pre>
      </section>
    </div>
  );
}

export default ButtonExample;

