// import React, { useState, useEffect } from "react";
// import "../index.css";
// import Login from "./login/login";
// import Produtos from "./Produtos/Produtos";

// type UsuarioType = {
//   nome: string;
// };

// function App() {
//   const [usuario, setUsuario] = useState<UsuarioType | null>(null);
//   const [mostrarLogin, setMostrarLogin] = useState(false);

//   useEffect(() => {
//     const nome = localStorage.getItem("nome");
//     const token = localStorage.getItem("token");
//     if (token && nome) {
//       setUsuario({ nome });
//     }
//   }, []);

//   function logout() {
//     localStorage.removeItem("token");
//     localStorage.removeItem("nome");
//     setUsuario(null);
//   }

//   return (
//     <div>
//       <h1>🍰 Confeitaria Delícia Caseira</h1>

//       {usuario ? (
//         <div>
//           <p>Bem-vindo(a), {usuario.nome}!</p>
//           <button onClick={logout}>Sair</button>
//           <Produtos logado={true} />
//         </div>
//       ) : (
//         <div>
//           <p>Veja nossos produtos deliciosos!</p>
//           <Produtos logado={false} />
//           <button onClick={() => setMostrarLogin(!mostrarLogin)}>
//             {mostrarLogin ? "Fechar login" : "Entrar para comprar"}
//           </button>

//           {mostrarLogin && <Login aoLogar={setUsuario} />}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
