import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Produtos from './Produtos.tsx'
import Login from './componentes/login/login.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Produtos />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
