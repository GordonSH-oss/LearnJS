# ImageAnnotation 组件使用说明

## 概述

`ImageAnnotation` 是一个只读的图片标注展示组件，通过代码配置标注数据，用户只能查看，无法编辑。

## 基本用法

```jsx
import ImageAnnotation from './components/ImageAnnotation';

// 定义标注数据
const annotations = [
  {
    id: 1,
    x: 200,        // X 坐标（像素）
    y: 150,        // Y 坐标（像素）
    text: '这是第一个标注点',
    link: 'https://docs.rongcloud.cn',  // 可选：超链接
    arrowDirection: 'down',         // 箭头方向
    showArrow: true                // 是否显示箭头
  }
];

// 使用组件
<ImageAnnotation 
  imageUrl="/path/to/image.jpg"
  annotations={annotations}
/>
```

## Props 说明

### imageUrl (string, 必需)
图片的 URL 地址，可以是：
- 本地图片路径：`"/images/example.jpg"`
- 网络图片 URL：`"https://docs.rongcloud.cn/image.jpg"`
- Base64 编码：`"data:image/png;base64,..."`

### annotations (Array, 可选，默认 [])
标注数据数组，每个标注对象包含以下属性：

#### id (必需)
- 类型：`string | number`
- 说明：标注的唯一标识符

#### x (必需)
- 类型：`number`
- 说明：标注的 X 坐标（像素），相对于图片左上角

#### y (必需)
- 类型：`number`
- 说明：标注的 Y 坐标（像素），相对于图片左上角

#### text (必需)
- 类型：`string`
- 说明：标注文字内容

#### link (可选)
- 类型：`string`
- 说明：超链接地址。如果提供，文字会变成可点击的链接，点击后在新标签页打开

#### arrowDirection (可选)
- 类型：`'up' | 'down' | 'left' | 'right'`
- 默认值：`'down'`
- 说明：箭头指向的方向
  - `'up'`: 箭头向上
  - `'down'`: 箭头向下（默认）
  - `'left'`: 箭头向左，文字在右侧
  - `'right'`: 箭头向右，文字在左侧

#### showArrow (可选)
- 类型：`boolean`
- 默认值：`true`
- 说明：是否显示箭头

#### lineTo (可选)
- 类型：`Object` - `{x: number, y: number}`
- 说明：线条指向的坐标。如果提供，箭头后会显示一条线条指向该坐标

#### lineType (可选)
- 类型：`'straight' | 'polyline'`
- 默认值：`'straight'`
- 说明：线条类型
  - `'straight'`: 直线，从箭头直接指向 lineTo 坐标
  - `'polyline'`: 折线，需要配合 `linePoints` 使用

#### showLine (可选)
- 类型：`boolean`
- 默认值：`true`（如果提供了 `lineTo`）
- 说明：是否显示线条

#### linePoints (可选)
- 类型：`Array<{x: number, y: number}>`
- 说明：折线的中间点数组，仅当 `lineType='polyline'` 时使用。线条会从箭头经过这些点，最后到达 `lineTo` 坐标

## 完整示例

```jsx
import ImageAnnotation from './components/ImageAnnotation';

function MyComponent() {
  // 图片 URL
  const imageUrl = '/images/my-image.png';
  
  // 标注数据
  const annotations = [
    {
      id: 1,
      x: 200,
      y: 150,
      text: '功能点 A（带直线）',
      link: 'https://docs.example.com/feature-a',
      arrowDirection: 'down',
      showArrow: true,
      lineTo: { x: 200, y: 300 },  // 线条指向的坐标
      lineType: 'straight',         // 直线
      showLine: true
    },
    {
      id: 2,
      x: 500,
      y: 300,
      text: '功能点 B（带折线）',
      link: 'https://docs.example.com/feature-b',
      arrowDirection: 'right',
      showArrow: true,
      lineTo: { x: 700, y: 500 },  // 线条终点
      lineType: 'polyline',         // 折线
      linePoints: [                 // 折线的中间点
        { x: 600, y: 300 },
        { x: 600, y: 500 }
      ],
      showLine: true
    },
    {
      id: 3,
      x: 100,
      y: 400,
      text: '说明文字（无线条）',
      arrowDirection: 'up',
      showArrow: true
      // 不设置 lineTo，则不显示线条
    },
    {
      id: 4,
      x: 700,
      y: 200,
      text: '不显示箭头',
      arrowDirection: 'down',
      showArrow: false
    }
  ];

  return (
    <div>
      <h1>我的图片标注</h1>
      <ImageAnnotation 
        imageUrl={imageUrl}
        annotations={annotations}
      />
    </div>
  );
}
```

## 如何确定坐标位置

标注的坐标 `(x, y)` 是相对于图片左上角的像素位置。

### 方法 1：使用浏览器开发者工具
1. 在浏览器中打开图片
2. 右键点击图片，选择"检查"
3. 将鼠标悬停在图片上，可以看到坐标信息
4. 点击想要标注的位置，记录坐标

### 方法 2：使用图片编辑软件
1. 在 Photoshop、GIMP 等软件中打开图片
2. 查看鼠标位置的坐标
3. 记录想要标注的位置坐标

### 方法 3：使用在线工具
可以使用在线图片标注工具先标注，然后导出坐标数据。

## 注意事项

1. **坐标系统**：坐标 `(x, y)` 是相对于图片左上角的像素位置
2. **响应式**：组件会根据图片大小自动调整，但坐标是固定的像素值
3. **图片路径**：确保图片路径正确，可以使用相对路径或绝对路径
4. **链接安全**：外部链接会自动添加 `target="_blank"` 和 `rel="noopener noreferrer"` 属性

## 样式自定义

如果需要自定义样式，可以修改 `ImageAnnotation.css` 文件中的以下类：

- `.annotation-marker`: 标注容器
- `.annotation-arrow`: 箭头样式
- `.annotation-content`: 文字容器
- `.annotation-link`: 链接样式

## 示例页面

查看 `ImageAnnotationExample.jsx` 可以看到完整的使用示例。

