import React from "react";
import { Button } from "../Button/Button";

export const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-2">{product.description}</p>
      <p className="text-xl font-bold text-amber-700 mb-4">{product.price} ₽</p>
      <Button
        size="small"
        color="primary"
        title="В корзину"
        onClick={() => onAddToCart(product)}
      />
    </div>
  );
};