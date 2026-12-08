//! Função para gerar um número aleatório de 1 a 6
function sortearDados() {
  return Math.floor(Math.random() * 6) + 1;
}

function jogarDados() {
  //? Sorteira o número dos dois jogadores
  const randomNumero1 = sortearDados();
  const randomNumero2 = sortearDados();

  //todo: Seleciona as imagens e atualiza o atributo src
  const imagens = document.querySelectorAll("img");
  imagens[0].src = `img/dice${randomNumero1}.png`;
  imagens[1].src = `img/dice${randomNumero2}.png`;

  //* Defini a mensagem do vencedor
  let mensagem = "";

  if (randomNumero1 > randomNumero2) {
    mensagem = "🏆 Jogador 1 ganhou!";
  } else if (randomNumero2 > randomNumero1) {
    mensagem = "🏆 Jogador 2 ganhou!";
  } else {
    mensagem = "🚩 Empate!!";
  }

  //! Exibi o resultado na tag h1
  document.querySelector("h1").textContent = mensagem;
}

//! executa a funcao assim que a pagina recarrega
jogarDados();

//todo: conecta o botão ao evento de clique
const btnSortear = document.querySelector("#btnSortear");
btnSortear.addEventListener("click", jogarDados);
