// ImageAnnotationEditor 组件 - 可视化编辑工具
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Rnd } from 'react-rnd';
import ImageAnnotation from './ImageAnnotation';
import './ImageAnnotation.css';

function ImageAnnotationEditor({ 
  imageUrl, 
  initialAnnotations = [],
  onSave 
}) {
  const [annotations, setAnnotations] = useState(initialAnnotations);
  const [editingId, setEditingId] = useState(null);
  const [isSettingPointTo, setIsSettingPointTo] = useState(false);
  const [isSettingArrowStart, setIsSettingArrowStart] = useState(false);
  const [isSettingTextPosition, setIsSettingTextPosition] = useState(false);
  const [isAddingPolylinePoint, setIsAddingPolylinePoint] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);

  // 获取图片的位置和尺寸（相对于容器）
  const getImageRect = () => {
    if (!imageRef.current) return null;
    const container = imageContainerRef.current;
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

  // 将容器坐标转换为图片坐标（考虑图片缩放，返回基于原始尺寸的坐标）
  const containerToImageCoords = (containerX, containerY) => {
    const imageRect = getImageRect();
    if (!imageRect) return { x: containerX, y: containerY };
    
    // 计算缩放比例
    const scaleX = imageRect.naturalWidth / imageRect.width;
    const scaleY = imageRect.naturalHeight / imageRect.height;
    
    // 将容器坐标转换为相对于图片显示区域的坐标
    const relativeX = containerX - imageRect.left;
    const relativeY = containerY - imageRect.top;
    
    // 转换为基于图片原始尺寸的坐标
    return {
      x: relativeX * scaleX,
      y: relativeY * scaleY
    };
  };

  // 将图片坐标（基于原始尺寸）转换为容器坐标（考虑图片缩放）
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

  // 处理图片点击
  const handleImageClick = useCallback((e) => {
    if (previewMode) return;
    if (isDragging) return; // 如果正在拖拽，不处理点击
    
    // 检查是否点击在控制元素上
    if (e.target.closest('.annotation-control') || 
        e.target.closest('.line-end-control') ||
        e.target.closest('.annotation-content') ||
        e.target.closest('.annotation-marker')) {
      return;
    }
    
    const container = imageContainerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerX = e.clientX - containerRect.left;
    const containerY = e.clientY - containerRect.top;

    // 转换为图片坐标
    const imageCoords = containerToImageCoords(containerX, containerY);
    const { x, y } = imageCoords;

    // 如果正在设置箭头终点（pointTo）
    if (isSettingPointTo && editingId) {
      updateAnnotation(editingId, {
        pointTo: { x, y }, // 使用图片坐标
        showArrow: true
      });
      setIsSettingPointTo(false);
      return;
    }

    // 如果正在设置箭头起始点（arrowStart）
    if (isSettingArrowStart && editingId) {
      updateAnnotation(editingId, {
        arrowStart: { x, y } // 使用图片坐标
      });
      setIsSettingArrowStart(false);
      return;
    }

    // 如果正在设置文字位置
    if (isSettingTextPosition && editingId) {
      updateAnnotation(editingId, { textPosition: { x, y } }); // 使用图片坐标
      setIsSettingTextPosition(false);
      return;
    }

    // 如果正在添加折线中间点
    if (isAddingPolylinePoint && editingId) {
      const annotation = annotations.find(ann => ann.id === editingId);
      const currentPoints = annotation.linePoints || [];
      updateAnnotation(editingId, {
        linePoints: [...currentPoints, { x, y }],
        lineType: 'polyline'
      });
      setIsAddingPolylinePoint(false);
      return;
    }

    // 获取文字位置的辅助函数（支持新的 textPosition 和旧的 x, y）
    const getTextPosition = (ann) => {
      if (ann.textPosition) return ann.textPosition;
      if (ann.x !== undefined && ann.y !== undefined) return { x: ann.x, y: ann.y };
      return { x: 0, y: 0 };
    };

    // 检查是否点击在已有标注的文字上（需要转换为容器坐标来检查）
    const clickedAnnotation = annotations.find(ann => {
      const textPos = getTextPosition(ann);
      const textBoxWidth = Math.min(Math.max(ann.text.length * 10 + 40, 120), 300);
      const textBoxHeight = 28;
      const textContainerCoords = imageToContainerCoords(textPos.x, textPos.y);
      return (
        containerX >= textContainerCoords.x && 
        containerX <= textContainerCoords.x + textBoxWidth &&
        containerY >= textContainerCoords.y &&
        containerY <= textContainerCoords.y + textBoxHeight
      );
    });

    if (clickedAnnotation) {
      // 如果点击在文字上，选中该标注
      setEditingId(clickedAnnotation.id);
      return;
    }

    // 创建新标注：坐标使用图片坐标
    const newAnnotation = {
      id: Date.now(),
      textPosition: { x: x + 150, y: y }, // 默认文字在点击位置右侧（图片坐标）
      text: '点击编辑文字',
      pointTo: { x, y }, // 图片上的点（图片坐标）
      showArrow: true,
      lineType: 'straight'
    };
    
    setAnnotations([...annotations, newAnnotation]);
    setEditingId(newAnnotation.id);
  }, [annotations, previewMode, isSettingPointTo, isSettingArrowStart, isSettingTextPosition, isAddingPolylinePoint, editingId, isDragging]);

  // 开始设置箭头终点（pointTo）
  const handleStartSetPointTo = (annotationId, e) => {
    e.stopPropagation();
    setIsSettingPointTo(true);
    setEditingId(annotationId);
  };

  // 开始设置箭头起始点（arrowStart）
  const handleStartSetArrowStart = (annotationId, e) => {
    e.stopPropagation();
    setIsSettingArrowStart(true);
    setEditingId(annotationId);
  };

  // 开始设置文字位置
  const handleStartSetTextPosition = (annotationId, e) => {
    e.stopPropagation();
    setIsSettingTextPosition(true);
    setEditingId(annotationId);
  };

  // 更新标注
  const updateAnnotation = useCallback((id, updates) => {
    setAnnotations(prevAnnotations => {
      return prevAnnotations.map(ann => {
        if (ann.id === id) {
          // 只更新指定的字段，确保不会意外覆盖其他字段
          return { ...ann, ...updates };
        }
        return ann;
      });
    });
  }, []);

  // 删除标注
  const deleteAnnotation = (id) => {
    setAnnotations(annotations.filter(ann => ann.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  };

  // 获取文字位置的辅助函数（支持新的 textPosition 和旧的 x, y）
  const getTextPosition = (ann) => {
    if (ann.textPosition) return ann.textPosition;
    if (ann.x !== undefined && ann.y !== undefined) return { x: ann.x, y: ann.y };
    return { x: 0, y: 0 };
  };

  // 使用 react-rnd 处理文字框控制点拖拽
  const handleTextControlDragStop = useCallback((id, e, d) => {
    if (previewMode) return;
    
    // d.x, d.y 是控制点中心相对于容器的位置
    // 需要转换为文字框左上角的位置
    const annotation = annotations.find(a => a.id === id);
    if (!annotation) return;
    
    const textBoxWidth = Math.min(Math.max(annotation.text.length * 10 + 40 || 120, 120), 300);
    const textBoxHeight = 28;
    
    // 控制点中心位置
    const controlCenterX = d.x + 12; // Rnd 的 position 是左上角，加上宽度的一半
    const controlCenterY = d.y + 12;
    
    // 转换为文字框左上角位置
    const textBoxLeft = controlCenterX - textBoxWidth / 2;
    const textBoxTop = controlCenterY - textBoxHeight / 2;
    
    // 转换为图片坐标
    const newImageCoords = containerToImageCoords(textBoxLeft, textBoxTop);
    
    // 只更新文字位置（textPosition），不更新 pointTo
    updateAnnotation(id, {
      textPosition: { x: newImageCoords.x, y: newImageCoords.y }
    });
    
    setIsDragging(false);
  }, [previewMode, annotations, containerToImageCoords, updateAnnotation]);

  const handleTextControlDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  // 添加折线中间点
  const handleAddPolylinePoint = (annotationId, e) => {
    e.stopPropagation();
    setIsAddingPolylinePoint(true);
    setEditingId(annotationId);
  };

  // 删除折线中间点
  const handleDeletePolylinePoint = (annotationId, pointIndex, e) => {
    e.stopPropagation();
    const annotation = annotations.find(ann => ann.id === annotationId);
    const newPoints = (annotation.linePoints || []).filter((_, index) => index !== pointIndex);
    updateAnnotation(annotationId, {
      linePoints: newPoints.length > 0 ? newPoints : undefined
    });
  };

  // 拖拽折线中间点
  const handlePolylinePointMouseDown = (annotationId, pointIndex, e) => {
    if (previewMode) return;
    e.stopPropagation();
    e.preventDefault();
    
    setIsDragging(true);
    
    const container = imageContainerRef.current;
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const startContainerX = e.clientX - containerRect.left;
    const startContainerY = e.clientY - containerRect.top;
    
    const annotation = annotations.find(ann => ann.id === annotationId);
    const point = annotation.linePoints[pointIndex];
    
    // 将图片坐标转换为容器坐标作为起始点
    const startImageCoords = imageToContainerCoords(point.x, point.y);
    const startOffsetX = startContainerX - startImageCoords.x;
    const startOffsetY = startContainerY - startImageCoords.y;

    const handleMouseMove = (e) => {
      const containerRect = container.getBoundingClientRect();
      const currentContainerX = e.clientX - containerRect.left;
      const currentContainerY = e.clientY - containerRect.top;
      
      // 计算新的容器坐标
      const newContainerX = currentContainerX - startOffsetX;
      const newContainerY = currentContainerY - startOffsetY;
      
      // 转换为图片坐标
      const newImageCoords = containerToImageCoords(newContainerX, newContainerY);
      
      const newPoints = [...(annotation.linePoints || [])];
      newPoints[pointIndex] = { x: newImageCoords.x, y: newImageCoords.y };
      
      updateAnnotation(annotationId, {
        linePoints: newPoints
      });
    };

    const handleMouseUp = (e) => {
      e.stopPropagation();
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp, true);
  };

  // 使用 react-rnd 处理箭头起点拖拽
  const handlePointToDragStop = useCallback((id, e, d) => {
    if (previewMode) return;
    
    // d.x, d.y 是控制点左上角相对于容器的位置
    // 需要转换为控制点中心位置
    const controlCenterX = d.x + 12; // Rnd 的 position 是左上角，加上宽度的一半
    const controlCenterY = d.y + 12;
    
    // 转换为图片坐标
    const newImageCoords = containerToImageCoords(controlCenterX, controlCenterY);
    
      // 只更新箭头终点位置（pointTo），不更新文字位置（x, y）
    updateAnnotation(id, {
      pointTo: { x: newImageCoords.x, y: newImageCoords.y }
    });
    
    setIsDragging(false);
  }, [previewMode, containerToImageCoords, updateAnnotation]);

  const handlePointToDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  // 导出配置
  const handleExport = () => {
    const config = JSON.stringify(annotations, null, 2);
    console.log('标注配置:', config);
    navigator.clipboard.writeText(config).then(() => {
      alert('配置已复制到剪贴板！');
    });
  };

  // 保存
  const handleSave = () => {
    if (onSave) {
      onSave(annotations);
    } else {
      handleExport();
    }
  };

  // 取消设置操作
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsSettingPointTo(false);
        setIsSettingArrowStart(false);
        setIsSettingTextPosition(false);
        setIsAddingPolylinePoint(false);
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // 添加窗口大小变化监听，确保在缩放时重新计算坐标
  const [, forceUpdate] = useState(0);
  
  useEffect(() => {
    const handleResize = () => {
      forceUpdate(prev => prev + 1);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const editingAnnotation = annotations.find(ann => ann.id === editingId);

  return (
    <div className="image-annotation-editor">
      <div className="editor-toolbar">
        <div className="toolbar-left">
          <button 
            onClick={() => setPreviewMode(!previewMode)}
            className={`btn ${previewMode ? 'btn-secondary' : 'btn-primary'}`}
          >
            {previewMode ? '✏️ 编辑模式' : '👁️ 预览模式'}
          </button>
          <span className="annotation-count">
            标注数: {annotations.length}
          </span>
        </div>
        <div className="toolbar-right">
          <button onClick={handleExport} className="btn btn-secondary">
            📋 复制配置
          </button>
          <button onClick={handleSave} className="btn btn-success">
            💾 保存
          </button>
        </div>
      </div>

      {isSettingPointTo && (
        <div className="editing-line-hint">
          <p>💡 点击图片上的位置设置箭头终点（按 ESC 取消）</p>
        </div>
      )}
      
      {isSettingArrowStart && (
        <div className="editing-line-hint">
          <p>💡 点击图片上的位置设置箭头起始点（按 ESC 取消）</p>
        </div>
      )}
      
      {isSettingTextPosition && (
        <div className="editing-line-hint">
          <p>💡 点击图片上的位置设置文字位置（按 ESC 取消）</p>
        </div>
      )}
      
      {isAddingPolylinePoint && (
        <div className="editing-line-hint">
          <p>💡 点击图片上的位置添加折线中间点（按 ESC 取消）</p>
        </div>
      )}

      <div 
        ref={imageContainerRef}
        className={`image-container-editor ${isSettingPointTo || isSettingArrowStart || isSettingTextPosition || isAddingPolylinePoint ? 'editing-line' : ''}`}
        onClick={handleImageClick}
      >
        <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
          <ImageAnnotation 
            imageUrl={imageUrl}
            annotations={annotations}
            imageRef={imageRef}
          />

        {/* 编辑模式的额外控件 */}
        {!previewMode && (
          <>
            {/* 箭头起始点（arrowStart）- 使用 react-rnd */}
            {annotations.map(annotation => {
              if (!annotation.arrowStart || !annotation.showArrow) return null;
              
              // 将图片坐标转换为容器坐标用于显示
              const arrowStartContainer = imageToContainerCoords(annotation.arrowStart.x, annotation.arrowStart.y);
              
              return (
                <Rnd
                  key={`arrow-start-${annotation.id}`}
                  position={{ x: arrowStartContainer.x - 12, y: arrowStartContainer.y - 12 }}
                  size={{ width: 24, height: 24 }}
                  disableResizing
                  onDragStart={() => setIsDragging(true)}
                  onDragStop={(e, d) => {
                    if (previewMode) return;
                    const controlCenterX = d.x + 12;
                    const controlCenterY = d.y + 12;
                    const newImageCoords = containerToImageCoords(controlCenterX, controlCenterY);
                    updateAnnotation(annotation.id, {
                      arrowStart: { x: newImageCoords.x, y: newImageCoords.y }
                    });
                    setIsDragging(false);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingId(annotation.id);
                  }}
                  style={{ zIndex: 100, position: 'absolute' }}
                >
                  <div className="line-end-control" title="拖拽调整箭头起始位置" style={{ background: '#28a745' }}>
                    <div className="line-end-dot" style={{ background: '#28a745' }}></div>
                  </div>
                </Rnd>
              );
            })}

            {/* 箭头终点（pointTo）- 使用 react-rnd */}
            {annotations.map(annotation => {
              if (!annotation.pointTo || !annotation.showArrow) return null;
              
              // 将图片坐标转换为容器坐标用于显示
              const pointContainer = imageToContainerCoords(annotation.pointTo.x, annotation.pointTo.y);
              
              return (
                <Rnd
                  key={`point-to-${annotation.id}`}
                  position={{ x: pointContainer.x - 12, y: pointContainer.y - 12 }}
                  size={{ width: 24, height: 24 }}
                  disableResizing
                  onDragStart={handlePointToDragStart}
                  onDragStop={(e, d) => handlePointToDragStop(annotation.id, e, d)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingId(annotation.id);
                  }}
                  style={{ zIndex: 100, position: 'absolute' }}
                >
                  <div className="line-end-control" title="拖拽调整箭头终点位置">
                    <div className="line-end-dot"></div>
                  </div>
                </Rnd>
              );
            })}

            {/* 折线中间点 */}
            {annotations.map(annotation => {
              if (!annotation.linePoints || annotation.linePoints.length === 0) return null;
              
              return annotation.linePoints.map((point, index) => {
                const pointContainer = imageToContainerCoords(point.x, point.y);
                
                return (
                  <div
                    key={`polyline-point-${annotation.id}-${index}`}
                    className="polyline-point-control"
                    style={{
                      left: `${pointContainer.x}px`,
                      top: `${pointContainer.y}px`
                    }}
                    onMouseDown={(e) => handlePolylinePointMouseDown(annotation.id, index, e)}
                    onClick={(e) => e.stopPropagation()}
                    title={`拖拽调整折线中间点 ${index + 1}`}
                  >
                    <div className="polyline-point-dot"></div>
                    {editingId === annotation.id && (
                      <button
                        className="polyline-point-delete"
                        onClick={(e) => handleDeletePolylinePoint(annotation.id, index, e)}
                        title="删除此中间点"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              });
            })}

            {/* 文字位置控制点（显示在文字框中心）- 使用 react-rnd */}
            {annotations.map(annotation => {
              const textPos = getTextPosition(annotation);
              const textBoxWidth = Math.min(Math.max(annotation.text.length * 10 + 40, 120), 300);
              const textBoxHeight = 28; // 与 ImageAnnotation 组件保持一致
              const textCenterX = textPos.x + textBoxWidth / 2;
              const textCenterY = textPos.y + textBoxHeight / 2;
              
              // 将图片坐标转换为容器坐标用于显示
              const textCenterContainer = imageToContainerCoords(textCenterX, textCenterY);
              
              return (
                <Rnd
                  key={`control-${annotation.id}`}
                  position={{ x: textCenterContainer.x - 12, y: textCenterContainer.y - 12 }}
                  size={{ width: 24, height: 24 }}
                  disableResizing
                  onDragStart={handleTextControlDragStart}
                  onDragStop={(e, d) => handleTextControlDragStop(annotation.id, e, d)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingId(annotation.id);
                  }}
                  style={{ zIndex: 100, position: 'absolute' }}
                >
                  <div className={`annotation-control ${editingId === annotation.id ? 'active' : ''}`} title="拖拽调整文字位置">
                    <div className="control-dot"></div>
                  </div>
                </Rnd>
              );
            })}
          </>
        )}
        </div>
      </div>

      {/* 编辑面板 */}
      {editingAnnotation && !previewMode && (
        <div className="editor-panel">
          <div className="editor-panel-header">
            <h3>编辑标注</h3>
            <button 
              onClick={() => setEditingId(null)}
              className="close-btn"
            >
              ×
            </button>
          </div>
          
          <div className="editor-form">
            <div className="form-group">
              <label>文字内容：</label>
              <input
                type="text"
                value={editingAnnotation.text || ''}
                onChange={(e) => updateAnnotation(editingId, { text: e.target.value })}
                placeholder="输入标注文字"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>超链接（可选）：</label>
              <input
                type="url"
                value={editingAnnotation.link || ''}
                onChange={(e) => updateAnnotation(editingId, { link: e.target.value })}
                placeholder="https://docs.rongcloud.cn"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={editingAnnotation.showArrow === true && !!editingAnnotation.pointTo}
                  onChange={(e) => {
                    if (e.target.checked) {
                      // 启用箭头，如果没有pointTo，提示用户设置
                      if (!editingAnnotation.pointTo) {
                        setIsSettingPointTo(true);
                      } else {
                        updateAnnotation(editingId, { showArrow: true });
                      }
                    } else {
                      updateAnnotation(editingId, { showArrow: false });
                    }
                  }}
                />
                显示箭头和线条（箭头从文字指向图片上的点）
              </label>
            </div>
            
            {editingAnnotation.showArrow && editingAnnotation.pointTo && (
              <>
                <div className="form-group">
                  <label>线条类型：</label>
                  <select
                    value={editingAnnotation.lineType || 'straight'}
                    onChange={(e) => {
                      const newLineType = e.target.value;
                      updateAnnotation(editingId, { 
                        lineType: newLineType,
                        // 如果切换到直线，清除折线中间点
                        linePoints: newLineType === 'straight' ? undefined : editingAnnotation.linePoints
                      });
                    }}
                    className="form-input"
                  >
                    <option value="straight">直线</option>
                    <option value="polyline">折线</option>
                  </select>
                </div>
                
                {editingAnnotation.lineType === 'polyline' && (
                  <div className="form-group">
                    <label>折线中间点：</label>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={(e) => handleAddPolylinePoint(editingId, e)}
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                      >
                        ➕ 添加中间点
                      </button>
                      <small className="form-hint">
                        点击图片上的位置添加折线中间点
                      </small>
                    </div>
                    {editingAnnotation.linePoints && editingAnnotation.linePoints.length > 0 && (
                      <div className="polyline-points-list">
                        {editingAnnotation.linePoints.map((point, index) => (
                          <div key={index} className="polyline-point-item">
                            <span>中间点 {index + 1}: ({Math.round(point.x)}, {Math.round(point.y)})</span>
                            <button
                              type="button"
                              onClick={(e) => handleDeletePolylinePoint(editingId, index, e)}
                              className="btn btn-danger"
                              style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }}
                            >
                              删除
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                <div className="form-group">
                  <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                    <button
                      type="button"
                      onClick={(e) => handleStartSetArrowStart(editingId, e)}
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                    >
                      🟢 设置箭头起始点
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleStartSetPointTo(editingId, e)}
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                    >
                      🔵 设置箭头终点
                    </button>
                  </div>
                  <small className="form-hint">
                    可以分别设置箭头的起始点和终点，或拖拽对应的控制点（绿色=起始点，蓝色=终点）
                  </small>
                </div>
                
                <div className="form-group">
                  <button
                    type="button"
                    onClick={(e) => handleStartSetTextPosition(editingId, e)}
                    className="btn btn-secondary"
                  >
                    📝 重新设置文字位置
                  </button>
                  <small className="form-hint">
                    点击图片上的位置设置文字位置，或拖拽蓝色圆点
                  </small>
                </div>
                
                <div className="form-group">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm('确定要删除线条吗？')) {
                        updateAnnotation(editingId, {
                          pointTo: null,
                          showArrow: false
                        });
                      }
                    }}
                    className="btn btn-danger"
                    style={{ width: '100%' }}
                  >
                    🗑️ 删除线条
                  </button>
                  <small className="form-hint">
                    删除后只保留文字，不再显示箭头和线条
                  </small>
                </div>
              </>
            )}
            
            <div className="form-actions">
              <button 
                onClick={() => deleteAnnotation(editingId)}
                className="btn btn-danger"
              >
                🗑️ 删除标注
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageAnnotationEditor;

