// Button 组件 - clsx 实际应用示例
import clsx from 'clsx';
import './Button.css';

/**
 * Button 组件 - 展示如何使用 clsx 来管理条件类名
 * 
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 按钮内容
 * @param {string} props.variant - 按钮变体: 'default' | 'primary' | 'danger' | 'success'
 * @param {string} props.size - 按钮尺寸: 'small' | 'medium' | 'large'
 * @param {boolean} props.disabled - 是否禁用
 * @param {boolean} props.loading - 是否加载中
 * @param {boolean} props.fullWidth - 是否全宽
 * @param {string} props.className - 额外的类名
 */
function Button({ 
  children, 
  variant = 'default', 
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  className,
  ...props 
}) {
  // 使用 clsx 来组合类名
  // 这种方式比手动拼接字符串更清晰、更安全
  const buttonClasses = clsx(
    'btn',                              // 基础类名，总是添加
    {
      // 变体样式 - 根据 variant 属性添加对应的类名
      'btn-default': variant === 'default',
      'btn-primary': variant === 'primary',
      'btn-danger': variant === 'danger',
      'btn-success': variant === 'success',
      
      // 尺寸样式 - 根据 size 属性添加对应的类名
      'btn-small': size === 'small',
      'btn-medium': size === 'medium',
      'btn-large': size === 'large',
      
      // 状态样式 - 根据状态添加对应的类名
      'btn-disabled': disabled,
      'btn-loading': loading,
      'btn-full-width': fullWidth
    },
    className  // 允许外部传入额外的类名，提供灵活性
  );

  return (
    <button 
      className={buttonClasses}
      disabled={disabled || loading}  // 加载中时也禁用按钮
      {...props}
    >
      {loading ? (
        <>
          <span className="btn-spinner">⏳</span>
          <span>加载中...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;

