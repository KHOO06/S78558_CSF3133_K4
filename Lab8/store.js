document.addEventListener('DOMContentLoaded', () => {
  const cart = [];
  const cartBadge = document.getElementById('cartBadge');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotal = document.getElementById('cartTotal');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const toastEl = document.getElementById('cartToast');
  const toastMessage = document.getElementById('cartToastMessage');
  const cartToast = toastEl ? new bootstrap.Toast(toastEl) : null;

  // Update the navbar badge and modal contents
  function renderCart() {
    cartBadge.textContent = cart.length;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
      cartTotal.textContent = 'RM 0.00';
      return;
    }

    let total = 0;
    cartItemsList.innerHTML = '';

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
  }

  // Handle "Add to Cart" button clicks
  const addButtons = document.querySelectorAll('.add-to-cart-btn');
  addButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-name');
      const price = parseFloat(button.getAttribute('data-price'));

      cart.push({ name, price });
      renderCart();

      if (cartToast && toastMessage) {
        toastMessage.textContent = `${name} (RM ${price.toFixed(2)}) added to your cart!`;
        cartToast.show();
      }
    });
  });

  // Handle "Clear Cart" inside the modal
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Prevent page reload on Contact form submit
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cartToast && toastMessage) {
        toastMessage.textContent = 'Message sent! Thank you for contacting TechZone.';
        cartToast.show();
      }
      contactForm.reset();
    });
  }
});