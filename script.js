function rolarCarrossel(direcao) {
  const carrossel = document.getElementById("carrossel-projetos");
  const larguraCartao = carrossel.clientWidth;

  let indiceAtual = Math.round(carrossel.scrollLeft / larguraCartao);
  let proximoIndice = indiceAtual + direcao;

  const totalCartoes = carrossel.querySelectorAll('.cartao').length;

  if (proximoIndice < 0) {
    proximoIndice = totalCartoes - 1;
  } else if (proximoIndice >= totalCartoes) {
    proximoIndice = 0;
  }

  carrossel.scrollTo({ left: proximoIndice * larguraCartao, behavior: 'smooth' });
}

// Efeito de luz radial do cursor
document.addEventListener("mousemove", (e) => {
  const refletor = document.querySelector('.refletor');
  if (refletor) {
    refletor.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
  }
});

// Atualizar menu ativo com base na seção visível no scroll (Scroll Spy fix for #contato)
const secoes = document.querySelectorAll('.secao');
const linksNavegacao = document.querySelectorAll('.menu-topo li a');

window.addEventListener('scroll', () => {
  let atual = '';

  secoes.forEach(secao => {
    const topoSecao = secao.offsetTop;
    // Pega a seção quando ela cruzar 250px do topo da tela
    if (window.scrollY >= topoSecao - 250) {
      atual = secao.getAttribute('id');
    }
  });

  // Verifica se o usuário chegou no final absoluto da página (ou bem perto)
  // Fix para que "Contato" seja marcado ativo mesmo que a tela não desça o suficiente 
  if ((window.innerHeight + Math.ceil(window.scrollY)) >= document.body.offsetHeight - 50) {
    atual = 'contato';
  }

  linksNavegacao.forEach(link => {
    link.classList.remove('ativo');
    if (link.getAttribute('href') === `#${atual}`) {
      link.classList.add('ativo');
    }
  });
});
