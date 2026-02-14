import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import {About} from "./pages/About";
import {Registration} from "./pages/Registration";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/About' element={<About/>}/>
          <Route path='/Registration' element={<Registration/>}/>
        </Routes>
      </BrowserRouter>
      <h1 class></h1>
    </>
  );
}

export default App;
