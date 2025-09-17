// src/pages/CreateHoroscopeProfile.jsx
import React, { useState } from 'react';
import styles from '../styles/SusieStyles/CreateHoroscopeProfile.module.css';
import { useLocation, useNavigate } from 'react-router-dom';//读取email信息

import cities from '../data/cities.js'; // 静态城市数据


import Select from 'react-select'; //  时区下拉选择器
import timeZones from '../data/timezones.js'; // 新建 timezones.js 存储所有可选时区

import DatePicker from 'react-datepicker';//  日期选择器
import 'react-datepicker/dist/react-datepicker.css';//  日期选择样式

import { useAuth } from '../context/AuthContext.jsx'; // 引入 AuthContext


const CreateHoroscopeProfile = () => {
  const { user, setUser } = useAuth(); // 添加 setUser
  const email = user?.email || ''; // 获取用户的 email
  const token = user?.token || ''; // 获取用户的 token

  const [form, setForm] = useState({
    nickName: '',
    gender: '',
    dateOfBirth: null,
    timeOfBirth: null,
    placeOfBirth: '',
    currentResidence: '',
    timeZone: '',
  });

  const [showAlert, setShowAlert] = useState(false); // 用于控制提示显示

  //const token = localStorage.getItem('token'); // 从 localStorage 获取 token
  const location = useLocation();
  const userEmail = location.state?.email || ''; // 从注册页传来的 email
  const navigate = useNavigate();

  const [placeSuggestions, setPlaceSuggestions] = useState([]);
  const [residenceSuggestions, setResidenceSuggestions] = useState([]);


  // 增加这两个状态变量用于提示
  const [placeWarning, setPlaceWarning] = useState('');
  const [residenceWarning, setResidenceWarning] = useState('');

  // 处理文字输入和自动补全联想
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // 处理出生地和居住地的自动补全
    if (name === 'placeOfBirth') {
      const suggestions = cities.filter((city) =>
        city.label.toLowerCase().includes(value.toLowerCase())
      );
      setPlaceSuggestions(suggestions.slice(0, 5));
      //  增加判断是否含有国家名
      const hasCountry = value.includes(',') && value.split(',')[1]?.trim().match(/^[A-Za-z]+$/);
      setPlaceWarning(hasCountry ? '' : 'Please include country name for accuracy.');
    }
    if (name === 'currentResidence') {
      const suggestions = cities.filter((city) =>
        city.label.toLowerCase().includes(value.toLowerCase())
      );
      setResidenceSuggestions(suggestions.slice(0, 5));
      const hasCountry = value.includes(',') && value.split(',')[1]?.trim().match(/^[A-Za-z]+$/);
      setResidenceWarning(hasCountry ? '' : 'Please include country name for accuracy.');
    }
  };

  // 城市联想选择处理
  const handleSelect = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

  if (field === 'placeOfBirth') {
    setPlaceSuggestions([]);
    const hasCountry = value.includes(',') && /^[A-Za-z\s]+$/.test(value.split(',')[1]?.trim())
    setPlaceWarning(hasCountry ? '' : 'Please include country name for accuracy.');
  }

  if (field === 'currentResidence') {
    setResidenceSuggestions([]);
    const hasCountry = value.includes(',') && /^[A-Za-z\s]+$/.test(value.split(',')[1]?.trim())
    setResidenceWarning(hasCountry ? '' : 'Please include country name for accuracy.');
  }
  };


  // 处理时区选择
  const handleTimeZoneChange = (selectedOption) => {
    setForm((prev) => ({ ...prev, timeZone: selectedOption.value }));
  };

  // 提交表单到后端
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 整理请求体（转换为字符串）
    const payload = {
      ...form,
      email: email, // 将注册时的 email 一并发给后端
      dateOfBirth: form.dateOfBirth?.toISOString().split('T')[0], // 转换为 yyyy-MM-dd 格式
      timeOfBirth: form.timeOfBirth?.toISOString().split('T')[1].substring(0, 5), // 只保留时:分
    };

    try {
      const res = await fetch('/api/user_profile', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`, // 添加 token
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        
        const user = await res.json();
        setUser(prev => ({ ...prev, nickName: form.nickName }));

        // 保存到 localStorage（推荐同步 nickName 到 user 对象一起存）
        const updatedUser = { ...JSON.parse(localStorage.getItem('user')), nickName: form.nickName };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        localStorage.setItem('nickName', form.nickName);


        setShowAlert(true); // 显示注册成功提示
        // 延迟 1.5 秒后跳转主页
        setTimeout(() => {
          navigate('/Home');
        }, 1500);
      } else {
        alert('Failed to save profile.');
      }
    } catch (err) {
      console.error('Error submitting profile:', err);
      alert('Something went wrong while saving.');
    }
  };

  return (
    <div className={styles.wrapper}>
      <h1>Create Your Horoscope Profile</h1>
      <p className="susie-p">Listen, the stars are whispering to you.</p>

      {/* 注册成功提示 */}
      {showAlert && (
        <div className={styles.alert}>
          <svg className={styles.alertIcon} viewBox="0 0 24 24">
            <path d="M1 21h22L12 2 1 21zm12-2h-2v-2h2v2zm0-4h-2v-4h2v4z" />
          </svg>
          <span className={styles.alertText}>Create horoscope profile successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* NickName */}
        <input
          name="nickName"
          placeholder="Nick Name"
          value={form.nickName}
          onChange={handleChange}
          required
          className={styles.input}
        />
        {/* Gender */}
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
          className={styles.input}
        >
          <option value="" disabled>
            Select Gender
          </option>
          <option value="girl">Girl</option>
          <option value="boy">Boy</option>
        </select>

        
        

        {/*  出生日期：英文格式 + 年份下拉 */}
        <DatePicker
          selected={form.dateOfBirth}
          onChange={(date) => setForm((prev) => ({ ...prev, dateOfBirth: date }))}
          dateFormat="yyyy-MM-dd"
          placeholderText="Date of Birth"
          showMonthDropdown
          showYearDropdown
          dropdownMode="select" // 只保留月份和年份选择
          className={styles.input}
        />
        {/* Date of Birth 下面增加 Solar Calendar 小注释 */}
        <p className={styles.hint}>Solar Calendar</p>

        {/*  出生时间选择：小时:分钟 */}
        <DatePicker
          selected={form.timeOfBirth}
          onChange={(time) => setForm((prev) => ({ ...prev, timeOfBirth: time }))}
          showTimeSelect
          showTimeSelectOnly
          timeIntervals={15}
          timeCaption="Time"
          dateFormat="HH:mm"
          placeholderText="Time of Birth"
          className={styles.input}
        />

        {/*  出生城市自动补全 */}
        <div className={styles.autocompleteContainer}>
          <input
            name="placeOfBirth"
            placeholder="Place of Birth"
            value={form.placeOfBirth}
            onChange={handleChange}
            required
            className={styles.input}
          />
          {placeWarning && <p className={styles.warning}>{placeWarning}</p>}
          {placeSuggestions.length > 0 && (
            <ul className={styles.suggestionList}>
              {placeSuggestions.map((city, index) => (
                <li key={index} onClick={() => handleSelect('placeOfBirth', city.label)}>
                {city.label}
              </li>
              ))}
            </ul>
          )}
        </div>

        {/*  当前居住地自动补全 */}
        <div className={styles.autocompleteContainer}>
          <input
            name="currentResidence"
            placeholder="Current Residence"
            value={form.currentResidence}
            onChange={handleChange}
            required
            className={styles.input}
          />
           {residenceWarning && <p className={styles.warning}>{residenceWarning}</p>}
          {residenceSuggestions.length > 0 && (
            <ul className={styles.suggestionList}>
              {residenceSuggestions.map((city, index) => (
                <li key={index} onClick={() => handleSelect('currentResidence', city.label)}>
                {city.label}
              </li>
              ))}
            </ul>
          )}
        </div>

        {/* 时区下拉列表选择 */}
        <div className={styles.selectWrapper}>
          <Select
            options={timeZones}
            placeholder="Time Zone"
            onChange={handleTimeZoneChange}
            classNamePrefix="react-select"
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default CreateHoroscopeProfile;