import React, { useState } from 'react'
import './FormExample.css'

/**
 * 表单示例组件 - 学习受控组件和表单处理
 * 
 * 这个组件演示了：
 * 1. 受控组件（Controlled Components）
 * 2. 表单验证
 * 3. 多种表单元素（input、textarea、select、checkbox）
 * 4. 表单提交处理
 */

function FormExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    bio: '',
    country: 'china',
    agree: false,
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // 处理输入变化
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // 清除该字段的错误
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // 表单验证
  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = '姓名不能为空'
    }

    if (!formData.email.trim()) {
      newErrors.email = '邮箱不能为空'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '邮箱格式不正确'
    }

    if (!formData.age) {
      newErrors.age = '年龄不能为空'
    } else if (formData.age < 1 || formData.age > 120) {
      newErrors.age = '年龄必须在 1-120 之间'
    }

    if (!formData.agree) {
      newErrors.agree = '必须同意条款'
    }

    return newErrors
  }

  // 提交表单
  const handleSubmit = (e) => {
    e.preventDefault() // 阻止默认提交行为

    const newErrors = validate()
    
    if (Object.keys(newErrors).length === 0) {
      // 验证通过
      console.log('提交的数据：', formData)
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          age: '',
          bio: '',
          country: 'china',
          agree: false,
        })
      }, 3000)
    } else {
      // 验证失败
      setErrors(newErrors)
    }
  }

  return (
    <div className="form-example">
      <h2>表单处理示例</h2>

      {submitted ? (
        <div className="success-message">
          <h3>✅ 提交成功！</h3>
          <p>表单数据已提交，3 秒后重置表单</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="name">姓名 *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
              placeholder="请输入姓名"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">邮箱 *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="example@email.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="age">年龄 *</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={errors.age ? 'error' : ''}
              placeholder="请输入年龄"
              min="1"
              max="120"
            />
            {errors.age && <span className="error-message">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="bio">个人简介</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              placeholder="介绍一下你自己..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="country">国家</label>
            <select
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
            >
              <option value="china">中国</option>
              <option value="usa">美国</option>
              <option value="uk">英国</option>
              <option value="japan">日本</option>
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className={errors.agree ? 'error' : ''}
              />
              <span>我同意服务条款 *</span>
            </label>
            {errors.agree && <span className="error-message">{errors.agree}</span>}
          </div>

          <button type="submit" className="btn-submit">
            提交表单
          </button>
        </form>
      )}

      <div className="form-info">
        <h3>💡 表单处理知识点：</h3>
        <ul>
          <li><strong>受控组件</strong>：表单元素的值由 React 状态控制</li>
          <li><strong>onChange 事件</strong>：每次输入都会更新状态</li>
          <li><strong>表单验证</strong>：在提交前验证数据</li>
          <li><strong>阻止默认行为</strong>：使用 e.preventDefault()</li>
          <li><strong>多种表单元素</strong>：input、textarea、select、checkbox</li>
        </ul>
      </div>
    </div>
  )
}

export default FormExample




