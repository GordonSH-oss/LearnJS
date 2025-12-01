// ImageAnnotationExample - 展示如何使用 ImageAnnotation 组件
import React from 'react';
import ImageAnnotation from './ImageAnnotation';
import './ImageAnnotation.css';
import annotationImage from './20251201-165458.jpeg';

function ImageAnnotationExample() {
  // 使用本地图片
  const imageUrl = annotationImage;
  
  console.log('ImageAnnotationExample 渲染，图片 URL:', imageUrl);
  
  // 在代码中定义标注数据
  // 注意：箭头从文字中心指向图片上的点（pointTo）
  const annotations = [
    {
      id: 1,
      textPosition: { x: 150, y: 190 },  // 文字位置（相对于图片左上角）
      text: '融云文档',
      link: 'https://docs.rongcloud.cn',
      arrowStart: { x: 280, y: 264 },  // 箭头起始位置（独立于文字位置）
      pointTo: { x: 200, y: 200 },  // 箭头终点位置
      arrowColor: '#AAAAAA',  // 箭头和线条颜色（可选，默认 '#667eea'）
      textColor: '#333333',  // 文字颜色（可选，默认 '#333'，链接默认 '#667eea'）
      fontSize: '0.9rem',  // 文字大小（可选，默认 '0.9rem'）
      fontFamily: 'inherit',  // 文字字体（可选，默认继承）
      fontWeight: 'bold',  // 文字粗细（可选值：'normal'/'400', 'bold'/'700', 或 100-900 的数字，默认 'normal'，链接默认 '500'）
      lineType: 'straight',  // 直线
      showArrow: true
    },
    // {
    //   id: 2,
    //   textPosition: { x: 600, y: 150 },
    //   text: '带折线的标注',
    //   link: 'https://developer.mozilla.org',
    //   pointTo: { x: 500, y: 350 },  // 图片上的点，箭头从文字指向这里
    //   lineType: 'polyline',  // 折线
    //   linePoints: [  // 折线的中间点
    //     { x: 550, y: 200 },
    //     { x: 550, y: 350 }
    //   ],
    //   showArrow: true
    // },
    {
      id: 3,
      textPosition: { x: 300, y: 400 },
      text: '没有箭头和线条的标注',
      // 不设置 pointTo，则不显示箭头和线条
    },
    {
      id: 4,
      textPosition: { x: 100, y: 500 },
      text: '不显示箭头的标注',
      pointTo: { x: 150, y: 450 },
      showArrow: false  // 即使有 pointTo，也可以选择不显示
    }
  ];

  return (
    <div className="image-annotation-example">
      <h2>📝 图片标注展示示例</h2>
      
      <div className="example-info">
        <h3>使用说明</h3>
        <p>标注数据在代码中定义，用户只能查看，无法编辑。</p>
        <p>点击带链接的标注文字可以跳转到对应文档。</p>
      </div>

      {/* 使用 ImageAnnotation 组件 */}
      <ImageAnnotation 
        imageUrl={imageUrl}
        annotations={annotations}
      />

      <div className="code-example">
        <h3>代码示例</h3>
        <pre className="code-block">
{`import ImageAnnotation from './ImageAnnotation';

// 定义标注数据
// 箭头从文字中心指向图片上的点（pointTo）
const annotations = [
  {
    id: 1,
    textPosition: { x: 400, y: 100 },  // 文字位置（相对于图片左上角）
    text: '这是第一个标注点',
    link: 'https://docs.rongcloud.cn',  // 可选：超链接
    pointTo: { x: 200, y: 200 },  // 图片上的点，箭头从文字指向这里
    lineType: 'straight',          // 线条类型：'straight' | 'polyline'
    showArrow: true                // 是否显示箭头和线条
  },
  {
    id: 2,
    textPosition: { x: 600, y: 150 },
    text: '带折线的标注',
    pointTo: { x: 500, y: 350 },   // 图片上的点，箭头从文字指向这里
    lineType: 'polyline',          // 折线
    linePoints: [                  // 折线的中间点
      { x: 550, y: 200 },
      { x: 550, y: 350 }
    ],
    showArrow: true
  }
];

// 使用组件
<ImageAnnotation 
  imageUrl="/path/to/image.jpg"
  annotations={annotations}
/>`}
        </pre>
      </div>

      <div className="annotation-props">
        <h3>标注数据属性说明</h3>
        <ul>
          <li><strong>id</strong> (必需): 标注的唯一标识符</li>
          <li><strong>textPosition</strong> (必需): 文字位置 {'{x, y}'}，相对于图片左上角</li>
          <li><strong>x</strong> (已废弃): 文字的 X 坐标，请使用 textPosition.x</li>
          <li><strong>y</strong> (已废弃): 文字的 Y 坐标，请使用 textPosition.y</li>
          <li><strong>text</strong> (必需): 标注文字内容</li>
          <li><strong>link</strong> (可选): 超链接地址，如果提供，文字会变成可点击的链接</li>
          <li><strong>arrowStart</strong> (可选): 箭头起始位置 {'{x, y}'}，如果不设置则使用文字中心</li>
          <li><strong>pointTo</strong> (可选): 箭头终点位置 {'{x, y}'}，箭头指向这个点</li>
          <li><strong>arrowColor</strong> (可选): 箭头和线条颜色，十六进制颜色值（如 '#667eea'），默认 '#667eea'</li>
          <li><strong>textColor</strong> (可选): 文字颜色，十六进制颜色值（如 '#333'），默认 '#333'（链接默认 '#667eea'）</li>
          <li><strong>fontSize</strong> (可选): 文字大小，CSS 字体大小值（如 '1rem' 或 '14px'），默认 '0.9rem'</li>
          <li><strong>fontFamily</strong> (可选): 文字字体，CSS 字体族（如 'Arial, sans-serif'），默认继承</li>
          <li><strong>fontWeight</strong> (可选): 文字粗细，CSS 字体粗细（如 'normal', 'bold', '500'），默认 'normal'（链接默认 '500'）</li>
          <li><strong>lineType</strong> (可选): 线条类型，可选值：'straight'（直线）| 'polyline'（折线），默认 'straight'</li>
          <li><strong>showArrow</strong> (可选): 是否显示箭头和线条，默认 true（如果提供了 pointTo）</li>
          <li><strong>linePoints</strong> (可选): 折线的中间点数组 [{'{x, y}'}, ...]，仅当 lineType='polyline' 时使用</li>
        </ul>
      </div>
    </div>
  );
}

export default ImageAnnotationExample;

