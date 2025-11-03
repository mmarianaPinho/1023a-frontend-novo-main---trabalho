import React, { useState, useEffect } from 'react'
import './index.css'
import api from './api/api'
import { useNavigate } from 'react-router-dom'

type ProdutoType = {
  _id: string,
  nome: string,
  preco: number,
  descricao: string,
  urlfoto: string
}

function Produtos() {
  const [produtos, setProdutos] = useState<ProdutoType[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get("/produtos")
      .then((response) => setProdutos(response.data))
      .catch((error) => {
        if (error.response) {
          console.error(`Servidor respondeu mas com o erro:${error.response.data.mensagem ?? error.response.data}`)
          alert(`Servidor respondeu mas com o erro:${error.response.data.mensagem ?? " olhe o console do navegador para mais informações"}`)
        } else {
          console.error(`Erro Axios: ${error.message}`)
          alert(`Servidor não respondeu, você ligou o backend? Erro do Axios: ${error.message ?? "Erro desconhecido: Chame o TERE"}`)
        }
      })
  }, [])

  return (
    <>
      <h1>Vitrine de Doces 🍩</h1>
      <div className="botoes-navegacao">
        <button onClick={() => navigate("/login")}>Login</button>
        <button onClick={() => navigate("/admin")}>Admin</button>
      </div>
      <div className="container-produtos">
        {produtos.map((produto) => (
          <div key={produto._id}>
            <h2>{produto.nome}</h2>
            <img src={produto.urlfoto} alt='Imagem do doce' />
            <p>Preço: R$ {produto.preco}</p>
            <p>{produto.descricao}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default Produtos
