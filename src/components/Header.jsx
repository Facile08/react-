import  React from  'react'
import { Link } from 'react-router-dom'

export const Header  = () => {
  return (
    <header class="bg-gray-900 text-white p-4 text-center text-xl font-bold">
        Добро пожаловать ! 
        <nav>
            <Link to ='/'>Главная </Link>
            <Link to ='/about'>о нас  </Link>
            <Link to ='/registration'>регистрация </Link>
        </nav>
    </header>
    
  )
}