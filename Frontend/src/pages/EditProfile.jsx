// src/pages/EditProfile.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/SusieStyles/CreateHoroscopeProfile.module.css';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import timeZones from '../data/timezones.js'; // 时区选项
import cities from '../data/cities.js';        // 城市联想
import { useAuth } from '../context/AuthContext.jsx'; // 引入 AuthContext

const EditProfile = () => {
  const [form, setForm] = useState({
    email: '',
    nickName: '',
    gender: '',
    dateOfBirth: null,
    timeOfBirth: null,
    placeOfBirth: '',
    currentResidence: '',
    timeZone: '',
  });

  const [placeSuggestions, setPlaceSuggestions] = useState([]);

  const [showAlert, setShowAlert] = useState(false); // 用于控制提示显示

  const [residenceSuggestions, setResidenceSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const storedUser = JSON.parse(localStorage.getItem('user'));
  const email = storedUser?.email;

  // 解构 setUser 方法用于更新全局用户上下文
  const { setUser } = useAuth();

  useEffect(() => {
    if (!token || !email) return;

    // 获取已保存的个人资料
    fetch(`/api/user_profile/${email}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setForm({
          email: email,
          nickName: data.nickName || '',
          gender: data.gender || '',
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
          timeOfBirth: data.timeOfBirth ? new Date(`1970-01-01T${data.timeOfBirth}`) : null,
          placeOfBirth: data.placeOfBirth || '',
          currentResidence: data.currentResidence || '',
          timeZone: data.timeZone || '',
        });
        setLoading(false);
        console.log('📧 email from localStorage:', email);
      })
      .catch(err => {
        console.error('加载用户信息失败：', err);
        setLoading(false);
      });
  }, [email, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (name === 'placeOfBirth') {
      const suggestions = cities.filter((c) =>
        c.label.toLowerCase().includes(value.toLowerCase())
      );
      setPlaceSuggestions(suggestions.slice(0, 5));
    }

    if (name === 'currentResidence') {
      const suggestions = cities.filter((c) =>
        c.label.toLowerCase().includes(value.toLowerCase())
      );
      setResidenceSuggestions(suggestions.slice(0, 5));
    }
  };

  const handleSelect = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (field === 'placeOfBirth') setPlaceSuggestions([]);
    if (field === 'currentResidence') setResidenceSuggestions([]);
  };

  const handleTimeZoneChange = (option) => {
    setForm(prev => ({ ...prev, timeZone: option.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      dateOfBirth: form.dateOfBirth?.toISOString().split('T')[0],
      timeOfBirth: form.timeOfBirth?.toISOString().split('T')[1].substring(0, 5),
    };

    try {
      const res = await fetch(`/api/user_profile/${email}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,//携带token
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        
        const user = await res.json();

        // 提交成功后更新全局 nickName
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
        
        //alert('Profile updated successfully!');
      } else {
        alert('Update failed');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  if (loading) return <p style={{ color: 'white' }}>Loading...</p>;

  return (
    <div className={styles.wrapper}>
      <h1>Edit Horoscope Profile</h1>
      {/* 成功提示 */}
      {showAlert && (
        <div className={styles.alert}>
          <svg className={styles.alertIcon} viewBox="0 0 24 24">
            <path d="M1 21h22L12 2 1 21zm12-2h-2v-2h2v2zm0-4h-2v-4h2v4z" />
          </svg>
          <span className={styles.alertText}>Profile updated successfully!</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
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

        <DatePicker
          selected={form.dateOfBirth}
          onChange={(date) => setForm(prev => ({ ...prev, dateOfBirth: date }))}
          dateFormat="yyyy-MM-dd"
          placeholderText="Date of Birth"
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          className={styles.input}
        />
        {/* ✅ Date of Birth 下面增加 Solar Calendar 小注释 */}
        <p className={styles.hint}>Solar Calendar</p>
        
        <DatePicker
          selected={form.timeOfBirth}
          onChange={(time) => setForm(prev => ({ ...prev, timeOfBirth: time }))}
          showTimeSelect
          showTimeSelectOnly
          timeIntervals={15}
          dateFormat="HH:mm"
          placeholderText="Time of Birth"
          className={styles.input}
        />

        {/* 出生地 */}
        <div className={styles.autocompleteContainer}>
          <input
            name="placeOfBirth"
            placeholder="Place of Birth"
            value={form.placeOfBirth}
            onChange={handleChange}
            className={styles.input}
            required
          />
          {placeSuggestions.length > 0 && (
            <ul className={styles.suggestionList}>
              {placeSuggestions.map((c, i) => (
                <li key={i} onClick={() => handleSelect('placeOfBirth', c.label)}>
                  {c.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 居住地 */}
        <div className={styles.autocompleteContainer}>
          <input
            name="currentResidence"
            placeholder="Current Residence"
            value={form.currentResidence}
            onChange={handleChange}
            className={styles.input}
            required
          />
          {residenceSuggestions.length > 0 && (
            <ul className={styles.suggestionList}>
              {residenceSuggestions.map((c, i) => (
                <li key={i} onClick={() => handleSelect('currentResidence', c.label)}>
                  {c.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <Select
          options={timeZones}
          placeholder="Time Zone"
          value={timeZones.find((z) => z.value === form.timeZone)}
          onChange={handleTimeZoneChange}
          classNamePrefix="react-select"
          styles={{
            control: (provided) => ({
              ...provided,
              backgroundColor: '#2e1b47', // 深紫色背景
              color: 'white',
              border: '1px solid #ccc',
            }),
            singleValue: (provided) => ({
              ...provided,
              color: 'white',
            }),
            menu: (provided) => ({
              ...provided,
              backgroundColor: '#2e1b47',
              color: 'white',
            }),
            option: (provided, state) => ({
              ...provided,
              backgroundColor: state.isFocused ? '#472c70' : '#2e1b47',
              color: 'white',
            }),
          }}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default EditProfile;
