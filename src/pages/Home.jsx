import React from "react";
import { Button } from "../components/Button/Button";

export const Home = () => {
  // Функция обработки клика
  const handleAddToCart = () => {
    console.log('Товар добавлен в корзину');
    // Здесь можно добавить другую логику
   alert('Товар добавлен!');
  };

  const handleBuyNow = () => {
    console.log('Переход к оформлению заказа');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Интернет-магазин</h1>
      
      <div className="space-y-4">
        {/* Кнопка с обработчиком */}
        <Button
          color="primary"
          size="small"
          title="Добавить товар"
          onClick={handleAddToCart}
        />

        {/* Можно передать функцию напрямую */}
        <Button
          color="secondary"
          size="middle"
          title="Купить сейчас"
          onClick={() => console.log('Куплено!')}
          
        >
          <span>Купить</span>
        </Button>

        {/* Кнопка с дополнительным контентом */}
        <Button
          color="primary"
          size="large"
          title="Оформить заказ"
          onClick={() => {
            console.log('Заказ оформлен');
            alert('Спасибо за покупку!');
          }}
        >
          {/* Дополнительный контент (иконка и т.д.) */}
          <span>Оформить заказ</span>
        </Button>

        {/* Кнопка с иконкой слева от текста */}
        <Button
          color="primary"
          size="middle"
          title="В корзину"
          onClick={() => console.log('В корзине')}
        >
          <span>Что в корзине</span>
        </Button>
      </div>
    </div>
  );
};