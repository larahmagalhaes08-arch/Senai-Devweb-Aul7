import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoLivro() {
  const [isbn, setIsbn] = useState('')
  const [titulo, setTitulo] = useState('')
  const [autor, setAutor] = useState('')
  const [categoria, setCategoria] = useState('')
  const [status, setStatus] = useState('Disponível')
  const navegar = useNavigate()

  async function cadastrarLivro(e) {
    e.preventDefault()

    if (!isbn || !titulo || !autor || !categoria) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('livros')
      .insert({
        isbn: isbn,
        titulo: titulo,
        autor: autor,
        categoria: categoria,
        status: status || 'Disponível'
      })

    if (error) {
      alert('Erro ao cadastrar livro: ' + error.message)
    } else {
      alert('Livro cadastrado com sucesso!')
      navegar('/livros')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Cadastrar Novo Livro</h1>
        <form onSubmit={cadastrarLivro}>
          <CampoTexto
            label="ISBN / Código"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            placeholder="Ex: 978-8535902778"
          />
          <CampoTexto
            label="Título da Obra"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Dom Casmurro"
          />
          <CampoTexto
            label="Autor"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Ex: Machado de Assis"
          />
          <CampoTexto
            label="Categoria / Gênero"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            placeholder="Ex: Romance, Ficção, Técnico"
          />
          <CampoTexto
            label="Situação"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="Ex: Disponível, Emprestado, Reservado"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/livros')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoLivro
