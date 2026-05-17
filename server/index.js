import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Товар 1", description: "Описание товара 1", price: 1000 },
  { id: 2, name: "Товар 2", description: "Описание товара 2", price: 2000 },
  { id: 3, name: "Товар 3", description: "Описание товара 3", price: 3000 }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    description: req.body.description,
    price: req.body.price
  };
  products.push(newProduct);
  res.json(newProduct);
});

app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});