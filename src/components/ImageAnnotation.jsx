// ImageAnnotation 组件 - 图片标注展示工具（只读模式）
import React, { useState, useEffect } from 'react';
import './ImageAnnotation.css';

/**
 * ImageAnnotation 组件 - 用于展示带标注的图片
 * 
 * @param {Object} props
 * @param {string} props.imageUrl - 图片 URL 或 base64
 * @param {Array} props.annotations - 标注数据数组
 * @param {string} props.annotations[].id - 标注唯一标识
 * @param {number} [props.annotations[].x] - 文字 X 坐标（相对于图片，已废弃，请使用 textPosition.x）
 * @param {number} [props.annotations[].y] - 文字 Y 坐标（相对于图片，已废弃，请使用 textPosition.y）
 * @param {Object} [props.annotations[].textPosition] - 文字位置 {x, y}（相对于图片）
 * @param {string} props.annotations[].text - 标注文字
 * @param {string} [props.annotations[].link] - 超链接（可选）
 * @param {Object} [props.annotations[].arrowStart] - 箭头起始位置 {x, y}（相对于图片，如果不设置则使用文字中心）
 * @param {Object} [props.annotations[].pointTo] - 箭头终点位置 {x, y}（相对于图片，箭头指向这个点）
 * @param {string} [props.annotations[].arrowColor] - 箭头和线条颜色（十六进制颜色值，如 '#667eea'，默认 '#667eea'）。此颜色会应用到箭头头部和连接线条
 * @param {string} [props.annotations[].textColor] - 文字颜色（十六进制颜色值，如 '#333'，默认 '#333'）
 * @param {string} [props.annotations[].fontSize] - 文字大小（CSS 字体大小值，如 '1rem' 或 '14px'，默认 '0.9rem'）
 * @param {string} [props.annotations[].fontFamily] - 文字字体（CSS 字体族，如 'Arial, sans-serif'，默认继承）
 * @param {string} [props.annotations[].fontWeight] - 文字粗细（CSS 字体粗细，如 'normal', 'bold', '500'，默认 'normal'）
 * @param {string} [props.annotations[].lineType] - 线条类型：'straight' | 'polyline'，默认 'straight'
 * @param {boolean} [props.annotations[].showArrow] - 是否显示箭头和线条，默认 true（如果提供了 pointTo）
 * @param {Array} [props.annotations[].linePoints] - 折线的中间点数组 [{x, y}, ...]（仅当 lineType='polyline' 时使用）
 * @param {Function} [props.onMarkerMouseDown] - 文字框鼠标按下事件（用于拖拽）
 */
function ImageAnnotation({ imageUrl, annotations = [], imageRef, onMarkerMouseDown }) {
  console.log('ImageAnnotation 渲染:', { imageUrl, annotationsCount: annotations.length });
  
  // 添加窗口大小变化监听，确保在缩放时重新计算坐标
  const [, forceUpdate] = useState(0);
  
  useEffect(() => {
    const handleResize = () => {
      forceUpdate(prev => prev + 1);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  if (!imageUrl) {
    return (
      <div className="image-annotation-container">
        <div className="empty-state">
          <p>📷 请提供图片 URL</p>
        </div>
      </div>
    );
  }

  // 获取图片的位置和尺寸（相对于容器）
  const getImageRect = () => {
    if (!imageRef?.current) {
      // 如果没有传入 ref，尝试查找图片元素
      const img = document.querySelector('.annotation-image');
      if (!img) return null;
      const container = img.closest('.image-container');
      if (!container) return null;
      
      const containerRect = container.getBoundingClientRect();
      const imageRect = img.getBoundingClientRect();
      
      return {
        left: imageRect.left - containerRect.left,
        top: imageRect.top - containerRect.top,
        width: imageRect.width,
        height: imageRect.height,
        naturalWidth: img.naturalWidth || imageRect.width,
        naturalHeight: img.naturalHeight || imageRect.height
      };
    }
    
    const container = imageRef.current.closest('.image-container');
    if (!container) return null;
    
    const containerRect = container.getBoundingClientRect();
    const imageRect = imageRef.current.getBoundingClientRect();
    
    return {
      left: imageRect.left - containerRect.left,
      top: imageRect.top - containerRect.top,
      width: imageRect.width,
      height: imageRect.height,
      naturalWidth: imageRef.current.naturalWidth || imageRect.width,
      naturalHeight: imageRef.current.naturalHeight || imageRect.height
    };
  };

  // 将图片坐标（像素）转换为容器坐标（考虑图片缩放）
  const imageToContainerCoords = (imageX, imageY) => {
    const imageRect = getImageRect();
    if (!imageRect) return { x: imageX, y: imageY };
    
    // 计算缩放比例
    const scaleX = imageRect.width / imageRect.naturalWidth;
    const scaleY = imageRect.height / imageRect.naturalHeight;
    
    // 将图片坐标（基于原始尺寸）转换为显示坐标（基于显示尺寸）
    const displayX = imageX * scaleX;
    const displayY = imageY * scaleY;
    
    return {
      x: displayX + imageRect.left,
      y: displayY + imageRect.top
    };
  };

  // 获取文字位置（支持新的 textPosition 和旧的 x, y）
  const getTextPosition = (annotation) => {
    // 优先使用新的 textPosition，如果没有则使用旧的 x, y（向后兼容）
    if (annotation.textPosition) {
      return annotation.textPosition;
    }
    // 向后兼容：如果没有 textPosition，使用 x, y
    if (annotation.x !== undefined && annotation.y !== undefined) {
      return { x: annotation.x, y: annotation.y };
    }
    return { x: 0, y: 0 };
  };

  // 计算文字框的中心位置（箭头指向文字中间）
  const getTextCenter = (annotation) => {
    const textPos = getTextPosition(annotation);
    // 文字框的默认尺寸（根据 CSS 中的 min-width: 120px, max-width: 300px）
    // 实际宽度会根据文字内容变化，这里使用一个合理的估算值
    const textBoxWidth = Math.min(Math.max(annotation.text.length * 10 + 40, 120), 300);
    // 根据 CSS: padding: 0.5rem 0.75rem, line-height: 1.4, font-size: 0.9rem
    // 实际高度约为：padding-top + line-height + padding-bottom = 8px + 12.6px + 8px ≈ 28-30px
    // 但考虑到文字可能换行，使用更准确的计算
    const textBoxHeight = 28; // 单行文字的实际高度（更准确）
    
    return {
      x: textPos.x + textBoxWidth / 2,
      y: textPos.y + textBoxHeight / 2  // 文字中心位置
    };
  };

  // 获取箭头起始位置（如果设置了 arrowStart 则使用，否则使用文字中心）
  const getArrowStart = (annotation) => {
    if (annotation.arrowStart) {
      return annotation.arrowStart;
    }
    // 如果没有设置 arrowStart，默认使用文字中心（向后兼容）
    return getTextCenter(annotation);
  };

  // 生成线条路径（从 arrowStart 指向 pointTo）
  const getLinePath = (annotation) => {
    if (!annotation.pointTo || annotation.showArrow === false) return null;
    
    // 获取箭头起始位置（优先使用 arrowStart，否则使用文字中心）
    const arrowStart = getArrowStart(annotation);
    const startPointContainer = imageToContainerCoords(arrowStart.x, arrowStart.y);
    const pointToContainer = imageToContainerCoords(annotation.pointTo.x, annotation.pointTo.y); // pointTo 是终点
    
    const lineType = annotation.lineType || 'straight';
    
    if (lineType === 'straight') {
      // 直线：从 arrowStart 指向 pointTo
      return `M ${startPointContainer.x} ${startPointContainer.y} L ${pointToContainer.x} ${pointToContainer.y}`;
    } else if (lineType === 'polyline' && annotation.linePoints && annotation.linePoints.length > 0) {
      // 折线：从 arrowStart 开始，经过中间点，最后到达 pointTo
      let path = `M ${startPointContainer.x} ${startPointContainer.y}`;
      annotation.linePoints.forEach(point => {
        const pointContainer = imageToContainerCoords(point.x, point.y);
        path += ` L ${pointContainer.x} ${pointContainer.y}`;
      });
      path += ` L ${pointToContainer.x} ${pointToContainer.y}`;
      return path;
    } else {
      // 默认直线
      return `M ${startPointContainer.x} ${startPointContainer.y} L ${pointToContainer.x} ${pointToContainer.y}`;
    }
  };

  return (
    <div className="image-annotation-container">
      <div className="image-container">
        <img 
          ref={imageRef}
          src={imageUrl} 
          alt="标注图片"
          className="annotation-image"
          onLoad={(e) => {
            // 图片加载完成后，可以获取实际尺寸
            console.log('图片加载完成，尺寸:', e.target.naturalWidth, 'x', e.target.naturalHeight);
          }}
          onError={(e) => {
            console.error('图片加载失败:', imageUrl);
          }}
        />
        
        {/* SVG 层用于绘制线条 */}
        <svg className="annotation-lines-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* 为每个标注定义独立的箭头标记（支持不同颜色） */}
            {annotations.map(annotation => {
              if (!annotation.pointTo || annotation.showArrow === false) return null;
              const arrowColor = annotation.arrowColor || '#667eea';
              return (
                <marker
                  key={`arrowhead-${annotation.id}`}
                  id={`annotation-arrowhead-${annotation.id}`}
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <polygon
                    points="0 0, 10 3, 0 6"
                    fill={arrowColor}
                  />
                </marker>
              );
            })}
          </defs>
          {annotations.map(annotation => {
            const path = getLinePath(annotation);
            if (!path) return null;
            
            const arrowColor = annotation.arrowColor || '#667eea';
            
            // 箭头指向 pointTo（终点），所以箭头在终点
            return (
              <path
                key={`line-${annotation.id}`}
                d={path}
                className="annotation-line"
                stroke={arrowColor}
                strokeWidth="2"
                fill="none"
                markerEnd={`url(#annotation-arrowhead-${annotation.id})`}
              />
            );
          })}
          
          {/* 显示箭头起始点（如果设置了 arrowStart） */}
          {annotations.map(annotation => {
            if (!annotation.pointTo || !annotation.showArrow || !annotation.arrowStart) return null;
            const arrowStartContainer = imageToContainerCoords(annotation.arrowStart.x, annotation.arrowStart.y);
            const arrowColor = annotation.arrowColor || '#667eea';
            return (
              <circle
                key={`arrow-start-${annotation.id}`}
                cx={arrowStartContainer.x}
                cy={arrowStartContainer.y}
                r="5"
                fill={arrowColor}
                stroke="white"
                strokeWidth="2"
                opacity="0.8"
              />
            );
          })}
          
          {/* 显示箭头终点（pointTo） */}
          {annotations.map(annotation => {
            if (!annotation.pointTo || !annotation.showArrow) return null;
            const pointContainer = imageToContainerCoords(annotation.pointTo.x, annotation.pointTo.y);
            const arrowColor = annotation.arrowColor || '#667eea';
            return (
              <circle
                key={`point-${annotation.id}`}
                cx={pointContainer.x}
                cy={pointContainer.y}
                r="5"
                fill={arrowColor}
                stroke="white"
                strokeWidth="2"
                opacity="0.8"
              />
            );
          })}
        </svg>
        
        {/* 渲染所有标注 */}
        {annotations.map(annotation => {
          // 获取文字位置
          const textPos = getTextPosition(annotation);
          // 将图片坐标转换为容器坐标
          const containerCoords = imageToContainerCoords(textPos.x, textPos.y);
          
          return (
            <div
              key={annotation.id}
              className="annotation-marker"
              style={{
                left: `${containerCoords.x}px`,
                top: `${containerCoords.y}px`,
                transform: 'translate(0, 0)', // 文字位置就是 (x, y)
                cursor: onMarkerMouseDown ? 'move' : 'default' // 编辑模式下显示移动光标
              }}
              onMouseDown={onMarkerMouseDown ? (e) => onMarkerMouseDown(annotation.id, e) : undefined}
            >
              {/* 文字内容 */}
              <div className="annotation-content">
                {annotation.link ? (
                  <a 
                    href={annotation.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="annotation-link"
                    style={{
                      color: annotation.textColor || '#667eea',
                      fontSize: annotation.fontSize,
                      fontFamily: annotation.fontFamily,
                      fontWeight: annotation.fontWeight || '500'
                    }}
                  >
                    {annotation.text}
                  </a>
                ) : (
                  <span
                    style={{
                      color: annotation.textColor || '#333',
                      fontSize: annotation.fontSize,
                      fontFamily: annotation.fontFamily,
                      fontWeight: annotation.fontWeight
                    }}
                  >
                    {annotation.text}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageAnnotation;

