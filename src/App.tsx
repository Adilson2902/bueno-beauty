import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './cart'
import { CartDrawer } from './components/CartDrawer'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Sobre } from './pages/Sobre'
import { Servicos } from './pages/Servicos'
import { Profissionais } from './pages/Profissionais'
import { Agendamento } from './pages/Agendamento'
import { Contato } from './pages/Contato'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <CartProvider>
      <div className="flex min-h-svh flex-col">
        <ScrollToTop />
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/profissionais" element={<Profissionais />} />
            <Route path="/galeria" element={<Profissionais />} />
            <Route path="/agendamento" element={<Agendamento />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}
