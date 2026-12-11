import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  const [totalLivros, setTotalLivros] = useState(0)
  const [totalLeitores, setTotalLeitores] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { count: qtdLivros } = await supabase
        .from('livros')
        .select('*', { count: 'exact', head: true })

      const { count: qtdLeitores } = await supabase
        .from('leitores')
        .select('*', { count: 'exact', head: true })

      setTotalLivros(qtdLivros || 0)
      setTotalLeitores(qtdLeitores || 0)
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2>Painel Geral da Biblioteca</h2>
      <p>Bem-vindo ao sistema de gerenciamento de acervo, leitores e empréstimos.</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Livros no Acervo" valor={totalLivros} />
        <CartaoIndicador titulo="Leitores Cadastrados" valor={totalLeitores} />
        <CartaoIndicador titulo="Empréstimos Ativos" valor="24" />
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
