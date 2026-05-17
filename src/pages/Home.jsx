import React, { useState, useEffect } from "react";
import { Button } from "../components/Button/Button";
import { ProductCard } from "../components/ProductCard/ProductCard";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", description: "", price: "" });

  useEffect(() => {
    fetchProducts();
  }, []);
  const [user, setUser] = useState(null);

useEffect(() => {
  const userData = localStorage.getItem("user");
  if (userData) {
    setUser(JSON.parse(userData));
  }
  fetchProducts();
}, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    alert(`Товар "${product.name}" добавлен в корзину!`);
  };

  const handleAddProduct = async () => {
    if (newProduct.name && newProduct.description && newProduct.price) {
      try {
        const response = await fetch("http://localhost:5000/api/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: newProduct.name,
            description: newProduct.description,
            price: Number(newProduct.price)
          })
        });
        
        const addedProduct = await response.json();
        setProducts([...products, addedProduct]);
        setShowForm(false);
        setNewProduct({ name: "", description: "", price: "" });
        alert("Товар добавлен!");
      } catch (error) {
        console.error("Ошибка добавления:", error);
        alert("Ошибка при добавлении товара");
      }
    } else {
      alert("Заполните все поля!");
    }
  };

  if (loading) {
    return <div style={{ padding: "32px", textAlign: "center" }}>Загрузка...</div>;
  }

  return (
    <div style={{ padding: "32px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#333" }}>Интернет-магазин</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          + Добавить товар
        </button>
      </div>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {showForm && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "24px",
            width: "450px",
            maxWidth: "90%",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
          }}>
            <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", color: "#333" }}>Добавить новый товар</h2>
            
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Название товара</label>
              <input
                type="text"
                placeholder="Введите название"
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  fontSize: "14px",
                  backgroundColor: "white",
                  color: "#333"
                }}
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
            </div>
            
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Описание</label>
              <textarea
                placeholder="Введите описание"
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  fontSize: "14px",
                  backgroundColor: "white",
                  color: "#333",
                  minHeight: "80px"
                }}
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              />
            </div>
            
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#333", fontWeight: "500" }}>Цена (₽)</label>
              <input
                type="number"
                placeholder="Введите цену"
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  fontSize: "14px",
                  backgroundColor: "white",
                  color: "#333"
                }}
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />
            </div>
            
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Отмена
              </button>
              <button
                onClick={handleAddProduct}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 