import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarLeitor() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [matricula, setMatricula] = useState('')

  useEffect(() => {
    async function buscarLeitor() {
      const { data, error } = await supabase
        .from('leitores')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setNome(data.nome)
        setEmail(data.email)
        setTelefone(data.telefone || '')
        setMatricula(data.matricula || '')
      }
    }

    buscarLeitor()
  }, [id])

  async function atualizarLeitor(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('leitores')
      .update({
        nome: nome,
        email: email,
        telefone: telefone,
        matricula: matricula
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar leitor: ' + error.message)
    } else {
      alert('Leitor atualizado com sucesso!')
      navegar('/leitores')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Leitor</h1>
        <form onSubmit={atualizarLeitor}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Matrícula / Carteirinha"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/leitores')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarLeitor
