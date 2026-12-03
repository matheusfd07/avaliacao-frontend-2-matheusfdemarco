const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const botoes = document.querySelectorAll(".botao-modo");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

botaoDesenvolvimento.addEventListener("click", () => {
  alterarModo("desenvolvimento");
  botaoDesenvolvimento.classList.add("ativo");
});

botaoProducao.addEventListener("click", () => {
  alterarModo("producao");
  botaoProducao.classList.add("ativo");
});

function alterarModo(modo) {
  botoes.forEach((botao) => {
    botao.classList.remove("ativo");
  });

  imagem.setAttribute("src", `./img/${modo}.svg`);

  switch (modo) {
    case "desenvolvimento":
      mensagem.textContent =
        "Desenvolvimento: experimente e teste alterações antes de publicar.";
      imagem.setAttribute(
        "alt",
        "Ilustração de uma estação de desenvolvimento com editor de código."
      );
      break;
    case "producao":
      mensagem.textContent =
        "Produção: disponibilize a versão aprovada para os usuários.";
      imagem.setAttribute(
        "alt",
        "Ilustração de um ambiente de produção com a aplicação publicada para os usuários."
      );
      break;
    default:
      return;
  }
}