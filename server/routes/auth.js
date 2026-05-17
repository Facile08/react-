import express from "express";
const router = express.Router();

const users = [
  {
    id: 1,
    name: "Админ",
    surname: "Админов",
    phone: "+79990000000",
    email: "admin@example.com",
    password: "admin123",
    role: "admin"
  }
];

router.post("/register", (req, res) => {
  const { name, surname, phone, email, password, role } = req.body;
  
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: "Пользователь с таким email уже существует" });
  }
  
  const newUser = {
    id: Date.now(),
    name,
    surname,
    phone,
    email,
    password,
    role: role || "user"
  };
  
  users.push(newUser);
  res.json({ message: "Регистрация успешна", user: { id: newUser.id, name, surname, email, role: newUser.role } });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Неверный email или пароль" });
  }
  
  res.json({ 
    message: "Вход выполнен", 
    user: { id: user.id, name: user.name, surname: user.surname, email: user.email, role: user.role } 
  });
});

router.get("/users", (req, res) => {
  res.json(users.map(u => ({ id: u.id, name: u.name, surname: u.surname, phone: u.phone, email: u.email, role: u.role })));
});

export default router;