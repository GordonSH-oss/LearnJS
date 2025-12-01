// ImageAnnotationEditorExample - 编辑器使用示例
import React, { useState } from 'react';
import ImageAnnotationEditor from './ImageAnnotationEditor';
import ImageAnnotation from './ImageAnnotation';
import './ImageAnnotation.css';
import annotationImage from './20251201-165458.jpeg';

function ImageAnnotationEditorExample() {
  const [mode, setMode] = useState('editor'); // 'editor' | 'preview'
  const [annotations, setAnnotations] = useState([]);

  const handleSave = (savedAnnotations) => {
    setAnnotations(savedAnnotations);
    console.log('保存的标注数据:', savedAnnotations);
    alert('标注已保存！可以切换到预览模式查看效果。');
  };

  return (
    <div className="image-annotation-example">
      <h2>📝 图片标注编辑器</h2>
      
      <div className="example-info">
        <h3>使用说明</h3>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button
            onClick={() => setMode('editor')}
            className={`btn ${mode === 'editor' ? 'btn-primary' : 'btn-secondary'}`}
          >
            ✏️ 编辑模式
          </button>
          <button
            onClick={() => setMode('preview')}
            className={`btn ${mode === 'preview' ? 'btn-primary' : 'btn-secondary'}`}
          >
            👁️ 预览模式
          </button>
        </div>
        <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '6px' }}>
          <p><strong>编辑模式操作：</strong></p>
          <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
            <li><strong>添加标注</strong>：点击图片任意位置，会自动创建标注（图片上的点 + 文字）</li>
            <li><strong>编辑文字</strong>：点击文字框可以编辑文字内容和添加链接</li>
            <li><strong>调整文字位置</strong>：拖拽蓝色圆点（文字中心）调整文字位置</li>
            <li><strong>设置图片上的点</strong>：点击"重新设置图片上的点"按钮，然后点击图片设置箭头指向的点</li>
            <li><strong>调整图片上的点</strong>：拖拽绿色圆点调整箭头指向的图片位置</li>
            <li><strong>箭头说明</strong>：箭头从图片上的点指向文字中心，用于说明图片上的某个位置</li>
            <li><strong>导出配置</strong>：点击"复制配置"可以复制标注数据到剪贴板，直接用于代码</li>
          </ul>
        </div>
      </div>

      {mode === 'editor' ? (
        <ImageAnnotationEditor
          imageUrl={annotationImage}
          initialAnnotations={annotations}
          onSave={handleSave}
        />
      ) : (
        <div>
          <div style={{ marginBottom: '1rem', padding: '1rem', background: '#e7f3ff', borderRadius: '6px' }}>
            <p>这是预览模式，显示最终效果。切换到编辑模式可以继续编辑。</p>
          </div>
          <ImageAnnotation
            imageUrl={annotationImage}
            annotations={annotations}
          />
        </div>
      )}

      {annotations.length > 0 && (
        <div className="code-example" style={{ marginTop: '2rem' }}>
          <h3>当前标注配置（可直接复制到代码中使用）</h3>
          <pre className="code-block">
{JSON.stringify(annotations, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ImageAnnotationEditorExample;

