<script setup lang="ts">
useHead({
  title: 'Carrinho • Mini App'
})

const { cart, subtotal, totalItems, updateQuantity, removeFromCart } = useCart()
const deliveryFee = computed(() => (subtotal.value > 0 ? 4.9 : 0))
const total = computed(() => subtotal.value + deliveryFee.value)
</script>

<template>
  <main class="page">
    <section class="card">
      <div class="page-header">
        <div>
          <p class="eyebrow">Seu pedido</p>
          <h1>Carrinho</h1>
        </div>
        <NuxtLink to="/" class="ghost-link">Voltar ao cardápio</NuxtLink>
      </div>

      <div v-if="cart.length === 0" class="empty-state">
        <p>Seu carrinho está vazio.</p>
        <NuxtLink to="/" class="primary-link">Escolher itens</NuxtLink>
      </div>

      <div v-else class="cart-content">
        <div class="cart-list">
          <article v-for="item in cart" :key="item.id" class="cart-item">
            <div>
              <h3>{{ item.emoji }} {{ item.name }}</h3>
              <p>R$ {{ item.price.toFixed(2) }}</p>
            </div>

            <div class="cart-actions">
              <div class="quantity-box">
                <button @click="updateQuantity(item.id, -1)">−</button>
                <span>{{ item.quantity }}</span>
                <button @click="updateQuantity(item.id, 1)">+</button>
              </div>
              <button class="text-btn" @click="removeFromCart(item.id)">Remover</button>
            </div>
          </article>
        </div>

        <aside class="summary-card">
          <h2>Resumo</h2>
          <div class="summary-row">
            <span>{{ totalItems }} itens</span>
            <strong>R$ {{ subtotal.toFixed(2) }}</strong>
          </div>
          <div class="summary-row">
            <span>Entrega</span>
            <strong>R$ {{ deliveryFee.toFixed(2) }}</strong>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <strong>R$ {{ total.toFixed(2) }}</strong>
          </div>
          <NuxtLink to="/pagamento" class="primary-btn">Finalizar pedido</NuxtLink>
        </aside>
      </div>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f7f3ff, #eef7ff);
  padding: 24px 16px;
  color: #1f2937;
}
.card {
  max-width: 960px;
  margin: 0 auto;
  background: white;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 14px 40px rgba(15, 23, 42, 0.08);
}
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.eyebrow {
  margin: 0 0 4px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.78rem;
  color: #7c3aed;
  font-weight: 700;
}
h1, h2, h3 {
  margin: 0;
}
.ghost-link, .primary-link, .primary-btn, .text-btn {
  text-decoration: none;
  border: 0;
  cursor: pointer;
  font-weight: 700;
}
.ghost-link {
  color: #6b7280;
}
.empty-state {
  padding: 24px;
  text-align: center;
  border: 1px dashed #d1d5db;
  border-radius: 16px;
}
.primary-link, .primary-btn {
  display: inline-block;
  margin-top: 12px;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: white;
  padding: 10px 16px;
  border-radius: 999px;
}
.cart-content {
  display: grid;
  gap: 18px;
  grid-template-columns: 1.5fr 0.9fr;
}
.cart-list {
  display: grid;
  gap: 12px;
}
.cart-item, .summary-card {
  border: 1px solid #ece7ff;
  background: #fcfbff;
  border-radius: 18px;
  padding: 16px;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.cart-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.quantity-box {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #ddd6fe;
  border-radius: 999px;
  padding: 6px 8px;
}
.quantity-box button {
  border: none;
  background: transparent;
  font-size: 1rem;
  cursor: pointer;
}
.text-btn {
  color: #dc2626;
  background: transparent;
  padding: 0;
}
.summary-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  color: #4b5563;
}
.total {
  font-size: 1.05rem;
  color: #111827;
  padding-top: 8px;
  border-top: 1px solid #e5e7eb;
}
@media (max-width: 780px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
