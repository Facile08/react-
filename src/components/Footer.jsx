import  React from  'react'
import { Link } from 'react-router-dom'

export const Footer  = () => {
  return (
    <header>
        <nav>
            <Link to ='/'>Главная </Link>
            <Link to ='/about'>о нас  </Link>
            <Link to ='/registration'>регистрация </Link>
        </nav>
    </header>
    
  )
}