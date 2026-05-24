import React, { useState } from 'react';
import * as yup from 'yup';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const userSchema = yup.object().shape({
  username: yup.string().min(3).required(),
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

function UserForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userSchema.validate(formData, { abortEarly: false });
      
      toast.success('Пользователь успешно создан!');
      setFormData({ username: '', email: '', password: '' });
    } catch (error) {
      toast.error('Пользователь не создан вышла ошибка');
    }
  };

  return (
    <div className="section-box">
      <h2>Создание пользователя</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Имя пользователя"
          value={formData.username}
          onChange={handleChange}
          className="custom-input"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="custom-input"
        />
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
          className="custom-input"
        />
        <button type="submit" className="btn blue-btn">Создать</button>
      </form>
      <ToastContainer theme="dark" position="top-right" autoClose={3000} />
    </div>
  );
}

export default UserForm;