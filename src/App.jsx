import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Livros from './pages/Livros'
import NovoLivro from './pages/NovoLivro'
import EditarLivro from './pages/EditarLivro'
import Leitores from './pages/Leitores'
import NovoLeitor from './pages/NovoLeitor'
import EditarLeitor from './pages/EditarLeitor'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '20px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/livros"
          element={
            <RotaProtegida sessao={sessao}>
              <Livros />
            </RotaProtegida>
          }
        />

        <Route
          path="/novolivro"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoLivro />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarlivro/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarLivro />
            </RotaProtegida>
          }
        />

        <Route
          path="/leitores"
          element={
            <RotaProtegida sessao={sessao}>
              <Leitores />
            </RotaProtegida>
          }
        />

        <Route
          path="/novoleitor"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoLeitor />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarleitor/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarLeitor />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
