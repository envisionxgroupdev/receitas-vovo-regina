/* =========================================================
   CONFIGURAÇÃO RÁPIDA DA PÁGINA DE VENDAS — VOVÓ REGINA
   =========================================================
   Para ativar as vendas reais, cole abaixo o link do seu checkout
   (Kiwify, Cakto, Hotmart, Kirvano, Eduzz, Mercado Pago, etc.).
   Exemplo: const CHECKOUT_URL = 'https://pay.kiwify.com.br/SEU-CODIGO';
*/
const CHECKOUT_URL = 'https://pay.cakto.com.br/ft2ncme_1474375?sck=pagina-de-vendas';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Animação suave de entrada ao rolar (.surge -> .ok)
  const reveals = document.querySelectorAll('.surge');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ok');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('ok'));
  }

  // 2. Alternar sinal + / − nos cards do FAQ
  document.querySelectorAll('.faq details').forEach((det) => {
    const sinal = det.querySelector('.faq-mais');
    if (!sinal) return;
    const atualizar = () => {
      sinal.textContent = det.open ? '−' : '+';
    };
    det.addEventListener('toggle', atualizar);
    atualizar();
  });

  // 3. Barra fixa no mobile após rolar além da dobra inicial
  const barraFixa = document.getElementById('barraFixa');
  const hero = document.querySelector('.hero');
  if (barraFixa && hero) {
    const checarBarra = () => {
      const limite = hero.offsetTop + hero.offsetHeight * 0.72;
      if (window.scrollY > limite) {
        barraFixa.classList.add('visivel');
      } else {
        barraFixa.classList.remove('visivel');
      }
    };
    window.addEventListener('scroll', checarBarra, { passive: true });
    checarBarra();
  }

  // 4. Botões de Checkout
  const modal = document.getElementById('checkoutModal');
  const fecharModal = document.getElementById('fecharModal');

  document.querySelectorAll('.js-checkout').forEach((btn) => {
    if (CHECKOUT_URL) {
      btn.setAttribute('href', CHECKOUT_URL);
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    } else {
      btn.addEventListener('click', (e) => {
        const destino = btn.getAttribute('href');
        if (destino === '#oferta') {
          return; // Permite rolagem suave até a caixa da oferta
        }
        e.preventDefault();
        if (modal) modal.classList.add('ativo');
      });
    }
  });

  if (fecharModal && modal) {
    fecharModal.addEventListener('click', () => modal.classList.remove('ativo'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('ativo');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modal.classList.remove('ativo');
    });
  }
});
