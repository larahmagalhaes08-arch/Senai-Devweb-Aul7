import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Livros() {
  const [livros, setLivros] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarLivros() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('livros')
      .select('*')
      .order('titulo')

    if (error) {
      alert('Erro ao consultar acervo: ' + error.message)
    } else {
      setLivros(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarLivros()
  }, [])

  async function excluirLivro(id) {
    if (!confirm('Deseja realmente excluir este livro?')) return

    const { error } = await supabase
      .from('livros')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir livro: ' + error.message)
    } else {
      buscarLivros()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Acervo de Livros</h1>
        <Botao onClick={() => navegar('/novolivro')}>Novo Livro</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>ISBN / Código</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoria</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando livros...</td>
            </tr>
          ) : livros.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhum livro cadastrado.</td>
            </tr>
          ) : (
            livros.map((livro) => (
              <tr key={livro.id}>
                <td>{livro.isbn}</td>
                <td>{livro.titulo}</td>
                <td>{livro.autor}</td>
                <td>{livro.categoria}</td>
                <td>{livro.status || 'Disponível'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarlivro/${livro.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirLivro(livro.id)}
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

export default Livros
