import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Leitores() {
  const [leitores, setLeitores] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarLeitores() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('leitores')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar leitores: ' + error.message)
    } else {
      setLeitores(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarLeitores()
  }, [])

  async function excluirLeitor(id) {
    if (!confirm('Deseja realmente excluir este leitor?')) return

    const { error } = await supabase
      .from('leitores')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir leitor: ' + error.message)
    } else {
      buscarLeitores()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Leitores Cadastrados</h1>
        <Botao onClick={() => navegar('/novoleitor')}>Novo Leitor</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Matrícula / Carteirinha</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="5">Carregando leitores...</td>
            </tr>
          ) : leitores.length === 0 ? (
            <tr>
              <td colSpan="5">Nenhum leitor cadastrado.</td>
            </tr>
          ) : (
            leitores.map((leitor) => (
              <tr key={leitor.id}>
                <td>{leitor.nome}</td>
                <td>{leitor.email}</td>
                <td>{leitor.telefone || '-'}</td>
                <td>{leitor.matricula || '-'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarleitor/${leitor.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirLeitor(leitor.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </PaginaLayout>
  )
}

export default Leitores
