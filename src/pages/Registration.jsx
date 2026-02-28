import React, { useState } from "react";
import { Button } from "../components/Button/Button";
import { Input } from "../components/Input/Input";
import { Text } from "../components/Text/Text";

export const Registration = () => {
  // Состояния для хранения значений полей
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Обработчик изменения полей ввода
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Очищаем ошибку при вводе
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  // Валидация формы
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Имя обязательно для заполнения";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email обязателен для заполнения";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Введите корректный email";
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = "Пароль обязателен для заполнения";
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Пароль должен быть не менее 6 символов";
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Пароли не совпадают";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Обработчик отправки формы
  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Форма отправлена:", formData);
      alert("Регистрация успешна!");
      // Здесь можно отправить данные на сервер
    }
  };

  // Обработчик сброса формы
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    setErrors({});
    console.log("Форма очищена");
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Text as="h1" size="3xl" weight="bold" color="amber-700">
        Добро пожаловать!
      </Text>
      
      <Text as="h2" size="xl" weight="semibold" className="mt-4">
        Форма регистрации
      </Text>
      
      <div className="max-w-md mt-6">
        <Input 
          name="name"
          label="Имя"
          placeholder="Введите ваше имя"
          value={formData.name}
          onChange={handleInputChange}
          required
          error={errors.name}
        />
        
        <Input 
          type="email"
          name="email"
          label="Email"
          placeholder="example@mail.com"
          value={formData.email}
          onChange={handleInputChange}
          required
          error={errors.email}
        />

        <Input 
          type="password"
          name="password"
          label="Пароль"
          placeholder="Введите пароль"
          value={formData.password}
          onChange={handleInputChange}
          required
          error={errors.password}
        />

        <Input 
          type="password"
          name="confirmPassword"
          label="Подтверждение пароля"
          placeholder="Повторите пароль"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          required
          error={errors.confirmPassword}
        />
        
        <div className="flex gap-4 mt-6">
          <Button 
            size="large" 
            color="primary" 
            title="Зарегистрироваться"
            onClick={handleSubmit}
          />
          <Button 
            size="large" 
            color="secondary" 
            title="Очистить"
            onClick={handleReset}
          />
        </div>

        {/* Отображение текущих данных (для отладки) */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <Text as="h3" size="lg" weight="semibold">
            Введенные данные:
          </Text>
          <pre className="mt-2 text-sm">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};