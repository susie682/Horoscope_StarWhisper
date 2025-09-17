// src/pages/SignUp.jsx
import React, { useState } from 'react';
import styles from '../styles/SusieStyles/SignUp.module.css';
import { useNavigate } from 'react-router-dom';


const SignUp = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showAlert, setShowAlert] = useState(false); // 用于控制提示显示
  const navigate = useNavigate();

  // 处理输入框变化
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //提交表单
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 校验密码长度
    if (form.password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    //const hashedPassword = await bcrypt.hash(form.password, 10);
    const userData = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
    };

    try {
      const response = await fetch('/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        // 注册成功后，获取用户数据
        // 这里假设后端返回的用户数据中包含 email
        setShowAlert(true); // 显示注册成功提示
        const user = await response.json(); // 解析用户数据（如包含 email）
        // 延迟 1.5 秒后跳转登录页
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      // alert('Registration successful!');
       // 注册成功后，先跳转到登录页，等待用户登录后带着token进入create horoscope-profile
       // navigate('/create-horoscope-profile', { state: { email: user.email } });
        } else {
          const errorData = await response.json();
          alert(errorData.message || 'Registration failed.');
        }
    } catch (err) {
      console.error('Error:', err);
      alert('Network error. Please try again later.');
    }
  };

  return (
    <div className={styles.signupWrapper}>
      <div className={styles.left}>
        <h1>Sign Up</h1>
        <p>Listen, the stars are whispering to you.</p>

        {/* 注册成功提示 */}
        {showAlert && (
          <div className={styles.alert}>
            <svg className={styles.alertIcon} viewBox="0 0 24 24">
              <path d="M1 21h22L12 2 1 21zm12-2h-2v-2h2v2zm0-4h-2v-4h2v4z" />
            </svg>
            <span className={styles.alertText}>Registration successful! Redirecting...</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First Name" onChange={handleChange} required />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required />

          {/* 密码长度校验 */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            onBlur={() => setPasswordTouched(true)} // 标记用户已点击
            required
          />

          {passwordTouched && form.password.length > 0 && form.password.length < 6 && (
            <p style={{ color: 'red', fontSize: '0.9rem', marginTop: '-10px' }}>
              Password must be at least 6 characters long.
            </p>
          )}
         
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required />
          <button type="submit">Next →</button>
        </form>
        <div className={styles.divider}></div>
        <p className={styles.loginText}>
          Already have an account? <a href="/login">Log In</a>
        </p>
      </div>
      <div className={styles.rightPanel}>
        <h2>&lt;Astrology trivia&gt;</h2>
        <p>
          “ Did you know? Your rising sign (ascendant) changes every two hours, which means that even people born on the same day can have completely different personalities and life paths! <br /><br />
          This is why knowing your exact birth time is crucial for an accurate birth chart. ⏳✨ ”
        </p>
      </div>
    </div>
  );
};

export default SignUp;
