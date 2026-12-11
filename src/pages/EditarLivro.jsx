import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarLivro() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [isbn, setIsbn] = useState('')
  const [titulo, setTitulo] = useState('')
  const [autor, setAutor] = useState('')
  const [categoria, setCategoria] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    async function buscarLivro() {
      const { data, error } = await supabase
        .from('livros')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setIsbn(data.isbn)
        setTitulo(data.titulo)
        setAutor(data.autor)
        setCategoria(data.categoria)
        setStatus(data.status || 'Disponível')
      }
    }

    buscarLivro()
  }, [id])

  async function atualizarLivro(e) {
    e.preventDefault()

    if (!isbn || !titulo || !autor || !categoria) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('livros')
      .update({
        isbn: isbn,
        titulo: titulo,
        autor: autor,
        categoria: categoria,
        status: status
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar livro: ' + error.message)
    } else {
      alert('Livro atualizado com sucesso!')
      navegar('/livros')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Livro</h1>
        <form onSubmit={atualizarLivro}>
          <CampoTexto
            label="ISBN / Código"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
          />
          <CampoTexto
            label="Título da Obra"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <CampoTexto
            label="Autor"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
          />
          <CampoTexto
            label="Categoria / Gênero"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          />
          <CampoTexto
            label="Situação"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/livros')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarLivro
