const botao = document.querySelector('#interesse');
const retorno = document.querySelector('#retorno');
const chave = 'conecta-interesse-caminhada';
let interesse = false;

try {
  interesse = localStorage.getItem(chave) === 'sim';
} catch {
  retorno.textContent = 'O registro ficará disponível nesta sessão.';
}

function atualizarBotao() {
  botao.textContent = interesse ? 'Retirar meu interesse' : 'Marcar interesse';
  botao.setAttribute('aria-pressed', String(interesse));
}

atualizarBotao();
if (interesse) {
  retorno.textContent = 'Interesse salvo neste navegador.';
}

botao.addEventListener('click', () => {
  interesse = !interesse;
  atualizarBotao();

  try {
    localStorage.setItem(chave, interesse ? 'sim' : 'não');
    retorno.textContent = interesse ? 'Interesse salvo neste navegador.' : 'Interesse retirado.';
  } catch {
    retorno.textContent = interesse ? 'Interesse marcado nesta sessão.' : 'Interesse retirado.';
  }
});
