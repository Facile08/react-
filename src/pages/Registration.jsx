import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user"
  });
  
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!isLogin) {
      if (!formData.name.trim()) newErrors.name = "Введите имя";
      if (!formData.surname.trim()) newErrors.surname = "Введите фамилию";
      if (!formData.phone.trim()) newErrors.phone = "Введите телефон";
      else if (!/^\+?[0-9]{10,12}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = "Введите корректный телефон";
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Пароли не совпадают";
    }
    
    if (!formData.email.trim()) newErrors.email = "Введите email";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Введите корректный email";
    
    if (!formData.password) newErrors.password = "Введите пароль";
    else if (formData.password.length < 4) newErrors.password = "Пароль минимум 4 символа";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    const url = isLogin 
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";
    
    const data = isLogin 
      ? { email: formData.email, password: formData.password }
      : { 
          name: formData.name, 
          surname: formData.surname, 
          phone: formData.phone, 
          email: formData.email, 
          password: formData.password, 
          role: formData.role 
        };
    
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        if (result.user) {
          localStorage.setItem("user", JSON.stringify(result.user));
        }
        alert(isLogin ? "Добро пожаловать!" : "Регистрация успешна!");
        navigate("/");
      } else {
        setServerError(result.message);
      }
    } catch (error) {
      setServerError("Ошибка соединения с сервером");
    }
  };

  return (
    <div style={{ 
      maxWidth: "500px", 
      margin: "50px auto", 
      padding: "30px", 
      backgroundColor: "white", 
      borderRadius: "12px", 
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      color: "#333"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>{isLogin ? "Вход" : "Регистрация"}</h2>
      
      {serverError && <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "6px", marginBottom: "15px" }}>{serverError}</div>}
      
      {!isLogin && (
        <>
          <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Имя *</label>
          <input 
            type="text" 
            placeholder="Введите имя" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            style={inputStyle} 
          />
          {errors.name && <div style={errorStyle}>{errors.name}</div>}
          
          <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Фамилия *</label>
          <input 
            type="text" 
            placeholder="Введите фамилию" 
            value={formData.surname} 
            onChange={(e) => setFormData({...formData, surname: e.target.value})} 
            style={inputStyle} 
          />
          {errors.surname && <div style={errorStyle}>{errors.surname}</div>}
          
          <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Телефон *</label>
          <input 
            type="tel" 
            placeholder="+7XXX XXX XX XX" 
            value={formData.phone} 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
            style={inputStyle} 
          />
          {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
          
          <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Роль *</label>
          <select 
            value={formData.role} 
            onChange={(e) => setFormData({...formData, role: e.target.value})} 
            style={inputStyle}
          >
            <option value="user">Пользователь</option>
            <option value="admin">Администратор</option>
          </select>
        </>
      )}
      
      <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Email *</label>
      <input 
        type="email" 
        placeholder="example@mail.com" 
        value={formData.email} 
        onChange={(e) => setFormData({...formData, email: e.target.value})} 
        style={inputStyle} 
      />
      {errors.email && <div style={errorStyle}>{errors.email}</div>}
      
      <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Пароль *</label>
      <input 
        type="password" 
        placeholder="Минимум 4 символа" 
        value={formData.password} 
        onChange={(e) => setFormData({...formData, password: e.target.value})} 
        style={inputStyle} 
      />
      {errors.password && <div style={errorStyle}>{errors.password}</div>}
      
      {!isLogin && (
        <>
          <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Подтверждение пароля *</label>
          <input 
            type="password" 
            placeholder="Повторите пароль" 
            value={formData.confirmPassword} 
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
            style={inputStyle} 
          />
          {errors.confirmPassword && <div style={errorStyle}>{errors.confirmPassword}</div>}
        </>
      )}
      
      <button 
        onClick={handleSubmit} 
        style={{ 
          width: "100%", 
          padding: "12px", 
          backgroundColor: "#4CAF50", 
          color: "white", 
          border: "none", 
          borderRadius: "6px", 
          cursor: "pointer", 
          fontSize: "16px",
          marginTop: "10px"
        }}
      >
        {isLogin ? "Войти" : "Зарегистрироваться"}
      </button>
      
      <button 
        onClick={() => { setIsLogin(!isLogin); setServerError(""); setErrors({}); }} 
        style={{ 
          width: "100%", 
          marginTop: "10px", 
          padding: "10px", 
          backgroundColor: "transparent", 
          border: "none", 
          color: "#2196F3", 
          cursor: "pointer",
          fontSize: "14px"
        }}
      >
        {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
      </button>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
  boxSizing: "border-box",
  backgroundColor: "white",
  color: "#333"
};

const errorStyle = {
  color: "#f44336",
  fontSize: "12px",
  marginBottom: "10px",
  marginTop: "-8px"
};