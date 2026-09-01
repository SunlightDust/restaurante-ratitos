function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch (e) {
    return [];
  }
}

function setCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function adicionarAoCarrinho(nome, preco) {
  const cart = getCart();
  cart.push({ nome: String(nome), preco: String(preco) });
  setCart(cart);
  alert(nome + ' adicionado ao carrinho. Preço: ' + preco);
}

function limparCarrinho() {
  localStorage.removeItem('cart');
  const list = document.getElementById('cart-list');
  if (list) list.innerHTML = '';
}

function renderCarrinho() {
  const list = document.getElementById('cart-list');
  if (!list) return;
  const cart = getCart();
  if (cart.length === 0) {
    list.innerHTML = '<li>O carrinho está vazio.</li>';
    return;
  }
  list.innerHTML = cart.map((item, idx) => '<li>' + (idx+1) + '. ' + item.nome + ' — ' + item.preco + '</li>').join('');
}

document.addEventListener('DOMContentLoaded', function() {
  renderCarrinho();
});

function confirmarPedido() {
  const cart = getCart();
  const msg = document.getElementById('order-message');
  if (!msg) return;
  if (!cart || cart.length === 0) {
    msg.textContent = 'O carrinho está vazio. Adicione itens antes de confirmar.';
    msg.className = 'order-warning';
    return;
  }

  // Gerar um id simples para o pedido
  const orderId = 'R' + Date.now().toString(36).slice(-6).toUpperCase();
  msg.innerHTML = '<strong>Pedido confirmado!</strong><br>Seu pedido <strong>#' + orderId + '</strong> foi registrado. Obrigado!';
  msg.className = 'order-success';

  // Limpar carrinho e atualizar a renderização
  limparCarrinho();
  renderCarrinho();

  // Remover a mensagem após alguns segundos
  setTimeout(() => { if (msg) msg.innerHTML = ''; }, 8000);
}
