import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoLeitor() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [matricula, setMatricula] = useState('')
  const navegar = useNavigate()

  async function cadastrarLeitor(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha nome e e-mail!')
      return
    }

    const { error } = await supabase
      .from('leitores')
      .insert({
        nome: nome,
        email: email,
        telefone: telefone,
        matricula: matricula
      })

    if (error) {
      alert('Erro ao cadastrar leitor: ' + error.message)
    } else {
      alert('Leitor cadastrado com sucesso!')
      navegar('/leitores')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Leitor</h1>
        <form onSubmit={cadastrarLeitor}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Ana Beatriz Lima"
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ana@email.com"
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(24) 99999-9999"
            required={false}
          />
          <CampoTexto
            label="Matrícula / Carteirinha"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            placeholder="Ex: BIB-2026-01"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/leitores')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoLeitor
