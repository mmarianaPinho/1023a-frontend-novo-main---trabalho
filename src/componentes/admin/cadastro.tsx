import React from 'react'
import api from '../../api/api'
import '../../styles.css'

function Cadastro() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const nome = formData.get("nome")
    const preco = formData.get("preco")
    const descricao = formData.get("descricao")
    const urlfoto = formData.get("urlfoto")
    const produto = { nome, preco, descricao, urlfoto }

    api.post("/produtos", produto)
      .then((response) => {
        alert("Produto cadastrado com sucesso!")
      })
      .catch((error) => {
        if (error.response) {
          console.error(`Servidor respondeu mas com o erro:${error.response.data.mensagem ?? error.response.data}`)
          alert(`Servidor respondeu mas com o erro:${error.response.data.mensagem ?? " olhe o console do navegador para mais informações"}`)
        } else {
          console.error(`Erro Axios: ${error.message}`)
          alert(`Servidor não respondeu, você ligou o backend? Erro do Axios: ${error.message ?? "Erro desconhecido: Chame o TERE"}`)
        }
      })
  }

  return (
    <>
      <h1>Cadastro de Delícias 🍰</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Nome do doce' name="nome" />
        <input type="number" placeholder='Preço (R$)' name="preco" />
        <input type="text" placeholder='Descrição saborosa' name="descricao" />
        <input type="text" placeholder='URL da imagem do doce' name="urlfoto" />
        <button type='submit'>Cadastrar</button>
      </form>
    </>
  )
}

export default Cadastro
