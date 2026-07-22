<script setup lang="ts">
import { menuItems } from '~/utils/menu'
import { useCart } from '~/composables/useCart'

useHead({
  title: 'Cardápio • Mini App'
})

const { addToCart, totalItems, subtotal } = useCart()
const selectedCategory = ref('Todos')
const categories = ['Todos', ...new Set(menuItems.map((item) => item.category))]

const filteredItems = computed(() => {
  if (selectedCategory.value === 'Todos') {
    return menuItems
  }

  return menuItems.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <main class="page">
    <section class="hero-card">
      <div>
        <p class="eyebrow">Mini App Telegram</p>
        <h1>Cardápio digital</h1>
        <p class="description">Escolha seus itens, acompanhe o carrinho e finalize a compra sem sair do chat.</p>
      </div>

      <div class="hero-actions">
        <NuxtLink to="/carrinho" class="cart-link">
          Carrinho · {{ totalItems }} itens
        </NuxtLink>
        <span class="subtotal">Total R$ {{ subtotal.toFixed(2) }}</span>
      </div>
    </section>

    <section class="filters">
      <button
        v-for="category in categories"
        :key="category"
        class="chip"
        :class="{ active: selectedCategory === category }"
        @click="selectedCategory = category"
      >
        {{ category }}
      </button>
    </section>

    <section class="menu-grid">
      <article v-for="item in filteredItems" :key="item.id" class="menu-card">
        <div class="menu-top">
          <span class="emoji">{{ item.emoji }}</span>
          <span class="badge">{{ item.category }}</span>
        </div>
        <h2>{{ item.name }}</h2>
        <p>{{ item.description }}</p>
        <div class="menu-bottom">
          <strong>R$ {{ item.price.toFixed(2) }}</strong>
          <button class="add-btn" @click="addToCart(item)">Adicionar</button>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f7f3ff, #eef7ff);
  padding: 24px 16px 40px;
  color: #111827;
}
.hero-card {
  max-width: 1100px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: white;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.eyebrow {
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.8rem;
  opacity: 0.9;
}
h1 {
  margin: 0 0 8px;
  font-size: 1.7rem;
}
.description {
  margin: 0;
  max-width: 560px;
  line-height: 1.5;
}
.hero-actions {
  display: grid;
  gap: 8px;
  justify-items: end;
}
.cart-link {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  text-decoration: none;
  padding: 10px 14px;
  border-radius: 999px;
  font-weight: 700;
}
.subtotal {
  font-weight: 600;
}
.filters {
  max-width: 1100px;
  margin: 0 auto 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.chip {
  border: 1px solid #d8b4fe;
  background: white;
  color: #6b21a8;
  border-radius: 999px;
  padding: 8px 12px;
  font-weight: 700;
  cursor: pointer;
}
.chip.active {
  background: #7c3aed;
  color: white;
  border-color: #7c3aed;
}
.menu-grid {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.menu-card {
  background: white;
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.menu-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.emoji {
  font-size: 1.4rem;
}
.badge {
  background: #ede9fe;
  color: #6d28d9;
  border-radius: 999px;
  padding: 4px 8px;
  font-size: 0.8rem;
  font-weight: 700;
}
.menu-card h2 {
  margin: 0;
  font-size: 1.1rem;
}
.menu-card p {
  margin: 0;
  color: #6b7280;
  line-height: 1.5;
}
.menu-bottom {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.add-btn {
  border: 0;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: white;
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
}
@media (max-width: 900px) {
  .menu-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 640px) {
  .hero-card {
    flex-direction: column;
    align-items: flex-start;
  }
  .hero-actions {
    justify-items: start;
  }
  .menu-grid {
    grid-template-columns: 1fr;
  }
}
</style>
